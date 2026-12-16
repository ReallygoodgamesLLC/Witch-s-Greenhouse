import Foundation
import Capacitor
import GameKit
import FirebaseCore
import FirebaseAuth

// Firebase sign-in for Witch's Greenhouse.
// The game passes its Firebase settings (from GoogleService-Info.plist) so no plist file has to be added to the Xcode project.
// Signed in to Game Center -> a Firebase account tied to that Game Center player.
// Not signed in -> an anonymous Firebase account, which is upgraded to the Game Center one later on the same device.
extension GameCenterPlugin {

    private func firebaseReady(_ call: CAPPluginCall) -> Bool {
        if FirebaseApp.app() != nil { return true }
        guard let appId = call.getString("appId"), let senderId = call.getString("senderId"),
              let apiKey = call.getString("apiKey"), let projectId = call.getString("projectId"),
              !appId.isEmpty, !apiKey.isEmpty else { return false }
        let o = FirebaseOptions(googleAppID: appId, gcmSenderID: senderId)
        o.apiKey = apiKey
        o.projectID = projectId
        o.bundleID = Bundle.main.bundleIdentifier ?? ""
        FirebaseApp.configure(options: o)
        return FirebaseApp.app() != nil
    }

    private func firebaseUserInfo(_ user: User?) -> [String: Any] {
        guard let u = user else { return ["signedIn": false] }
        let gc = u.providerData.contains { $0.providerID == "gc.apple.com" }
        return ["signedIn": true, "uid": u.uid, "anonymous": u.isAnonymous, "gameCenter": gc]
    }

    // A fresh ID token for the signed-in Firebase player, so the game can read and write its team data.
    @objc func firebaseToken(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard self.firebaseReady(call), let user = Auth.auth().currentUser else { call.reject("Not signed in to Firebase"); return }
            user.getIDTokenResult(forcingRefresh: call.getBool("force") ?? false) { result, error in
                guard let result = result else { call.reject(error?.localizedDescription ?? "No token"); return }
                call.resolve(["token": result.token, "uid": user.uid, "expires": result.expirationDate.timeIntervalSince1970 * 1000])
            }
        }
    }

    @objc func firebaseSignIn(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard self.firebaseReady(call) else { call.reject("Firebase settings are missing"); return }
            let auth = Auth.auth()
            let current = auth.currentUser
            let alreadyGC = current?.providerData.contains { $0.providerID == "gc.apple.com" } ?? false
            if !GKLocalPlayer.local.isAuthenticated || alreadyGC {
                if current != nil { call.resolve(self.firebaseUserInfo(current)); return }
                auth.signInAnonymously { result, error in
                    if let error = error { call.reject(error.localizedDescription); return }
                    call.resolve(self.firebaseUserInfo(result?.user))
                }
                return
            }
            GameCenterAuthProvider.getCredential { credential, error in
                guard let credential = credential else { call.reject(error?.localizedDescription ?? "No Game Center credential"); return }
                let signInWithGC = {
                    // A fresh credential is fetched, because one that failed to link may not be accepted again.
                    GameCenterAuthProvider.getCredential { cred2, err2 in
                        guard let cred2 = cred2 else { call.reject(err2?.localizedDescription ?? "No Game Center credential"); return }
                        auth.signIn(with: cred2) { result, err3 in
                            if let err3 = err3 { call.reject(err3.localizedDescription); return }
                            call.resolve(self.firebaseUserInfo(result?.user))
                        }
                    }
                }
                if let anon = current, anon.isAnonymous {
                    // Keep the same account: attach Game Center to the anonymous player.
                    anon.link(with: credential) { result, linkError in
                        if linkError != nil { signInWithGC(); return }   // this Game Center player already has an account
                        call.resolve(self.firebaseUserInfo(result?.user))
                    }
                } else {
                    auth.signIn(with: credential) { result, err in
                        if let err = err { call.reject(err.localizedDescription); return }
                        call.resolve(self.firebaseUserInfo(result?.user))
                    }
                }
            }
        }
    }
}
