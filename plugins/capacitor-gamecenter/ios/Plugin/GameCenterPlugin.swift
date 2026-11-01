import Foundation
import Capacitor
import GameKit

// Game Center for Witch's Greenhouse: sign in, cloud saves (Game Center saved games, stored in iCloud) and leaderboards.
@objc(GameCenterPlugin)
public class GameCenterPlugin: CAPPlugin, GKGameCenterControllerDelegate {
    private var pendingSignIn: [CAPPluginCall] = []
    private var handlerInstalled = false

    private func playerInfo() -> [String: Any] {
        let p = GKLocalPlayer.local
        return ["signedIn": p.isAuthenticated, "playerId": p.teamPlayerID, "gamePlayerId": p.gamePlayerID, "displayName": p.displayName, "alias": p.alias]
    }

    @objc func signIn(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let p = GKLocalPlayer.local
            if p.isAuthenticated { call.resolve(self.playerInfo()); return }
            self.pendingSignIn.append(call)
            if self.handlerInstalled { return }
            self.handlerInstalled = true
            // Game Center calls this handler again whenever sign-in state changes, so finish any waiting calls each time.
            p.authenticateHandler = { [weak self] vc, error in
                guard let self = self else { return }
                if let vc = vc {
                    self.bridge?.viewController?.present(vc, animated: true, completion: nil)
                    return
                }
                let calls = self.pendingSignIn; self.pendingSignIn = []
                for c in calls {
                    if GKLocalPlayer.local.isAuthenticated { c.resolve(self.playerInfo()) }
                    else { c.reject(error?.localizedDescription ?? "Not signed in to Game Center") }
                }
                self.notifyListeners("authChanged", data: self.playerInfo())
            }
        }
    }

    @objc func saveGame(_ call: CAPPluginCall) {
        guard GKLocalPlayer.local.isAuthenticated else { call.reject("Not signed in to Game Center"); return }
        guard let name = call.getString("name"), let text = call.getString("data"), let data = text.data(using: .utf8) else {
            call.reject("name and data are required"); return
        }
        GKLocalPlayer.local.saveGameData(data, withName: name) { saved, error in
            if let error = error { call.reject(error.localizedDescription); return }
            // Clean up any older copies left behind by saves from other devices.
            GKLocalPlayer.local.fetchSavedGames { games, _ in
                let dupes = (games ?? []).filter { $0.name == name }
                if dupes.count > 1, let data2 = text.data(using: .utf8) {
                    GKLocalPlayer.local.resolveConflictingSavedGames(dupes, with: data2) { _, _ in call.resolve() }
                } else { call.resolve() }
            }
        }
    }

    @objc func loadGame(_ call: CAPPluginCall) {
        guard GKLocalPlayer.local.isAuthenticated else { call.reject("Not signed in to Game Center"); return }
        guard let name = call.getString("name") else { call.reject("name is required"); return }
        GKLocalPlayer.local.fetchSavedGames { games, error in
            if let error = error { call.reject(error.localizedDescription); return }
            let matches = (games ?? []).filter { $0.name == name }
                .sorted { ($0.modificationDate ?? Date.distantPast) > ($1.modificationDate ?? Date.distantPast) }
            guard let newest = matches.first else { call.resolve(["found": false]); return }
            newest.loadData { data, err in
                if let err = err { call.reject(err.localizedDescription); return }
                guard let data = data, let text = String(data: data, encoding: .utf8) else { call.resolve(["found": false]); return }
                call.resolve(["found": true, "data": text, "modified": (newest.modificationDate?.timeIntervalSince1970 ?? 0) * 1000])
            }
        }
    }

    @objc func submitScore(_ call: CAPPluginCall) {
        guard GKLocalPlayer.local.isAuthenticated else { call.reject("Not signed in to Game Center"); return }
        guard let board = call.getString("leaderboardId"), let score = call.getInt("score") else { call.reject("leaderboardId and score are required"); return }
        // The game's own player name, packed into a number, travels with the score as its context.
        let context = Int(call.getString("context") ?? "0") ?? 0
        if #available(iOS 14.0, *) {
            GKLeaderboard.submitScore(score, context: context, player: GKLocalPlayer.local, leaderboardIDs: [board]) { error in
                if let error = error { call.reject(error.localizedDescription) } else { call.resolve() }
            }
        } else {
            let s = GKScore(leaderboardIdentifier: board); s.value = Int64(score); s.context = UInt64(max(0, context))
            GKScore.report([s]) { error in if let error = error { call.reject(error.localizedDescription) } else { call.resolve() } }
        }
    }

    // Loads the top scores (and the player's own entry) so the game can show the leaderboard in its own screen.
    @objc func loadScores(_ call: CAPPluginCall) {
        guard GKLocalPlayer.local.isAuthenticated else { call.reject("Not signed in to Game Center"); return }
        guard let board = call.getString("leaderboardId") else { call.reject("leaderboardId is required"); return }
        let friends = call.getBool("friends") ?? false
        let count = max(1, min(100, call.getInt("count") ?? 25))
        guard #available(iOS 14.0, *) else { call.reject("Leaderboards need iOS 14 or later"); return }
        GKLeaderboard.loadLeaderboards(IDs: [board]) { boards, error in
            if let error = error { call.reject(error.localizedDescription); return }
            guard let lb = boards?.first else { call.reject("Leaderboard not found"); return }
            lb.loadEntries(for: friends ? .friendsOnly : .global, timeScope: .allTime, range: NSRange(location: 1, length: count)) { local, entries, total, err in
                if let err = err { call.reject(err.localizedDescription); return }
                func row(_ e: GKLeaderboard.Entry) -> [String: Any] {
                    return ["rank": e.rank, "score": e.score, "name": e.player.alias, "id": e.player.gamePlayerID, "context": String(e.context), "me": e.player.gamePlayerID == GKLocalPlayer.local.gamePlayerID]
                }
                var out: [String: Any] = ["entries": (entries ?? []).map(row), "total": total]
                if let local = local { out["mine"] = row(local) }
                call.resolve(out)
            }
        }
    }

    @objc func showLeaderboards(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let vc = GKGameCenterViewController()
            vc.gameCenterDelegate = self
            if #available(iOS 14.0, *) { } else { vc.viewState = .leaderboards }
            self.bridge?.viewController?.present(vc, animated: true, completion: nil)
            call.resolve()
        }
    }

    public func gameCenterViewControllerDidFinish(_ gameCenterViewController: GKGameCenterViewController) {
        gameCenterViewController.dismiss(animated: true, completion: nil)
    }
}
