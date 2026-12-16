#import <Foundation/Foundation.h>
#import <Capacitor/Capacitor.h>

CAP_PLUGIN(GameCenterPlugin, "GameCenter",
  CAP_PLUGIN_METHOD(signIn, CAPPluginReturnPromise);
  CAP_PLUGIN_METHOD(saveGame, CAPPluginReturnPromise);
  CAP_PLUGIN_METHOD(loadGame, CAPPluginReturnPromise);
  CAP_PLUGIN_METHOD(submitScore, CAPPluginReturnPromise);
  CAP_PLUGIN_METHOD(showLeaderboards, CAPPluginReturnPromise);
  CAP_PLUGIN_METHOD(loadScores, CAPPluginReturnPromise);
  CAP_PLUGIN_METHOD(firebaseSignIn, CAPPluginReturnPromise);
  CAP_PLUGIN_METHOD(firebaseToken, CAPPluginReturnPromise);
)
