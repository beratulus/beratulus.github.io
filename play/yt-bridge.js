/*
 * UMBRA: Gölge Terzisi (UMBRA: Shadow Tailor)
 * Official YouTube Playables SDK v1 Bridge + Clean Web Demo Showcase Fallback
 */
(function () {
  'use strict';

  var inPlayables = (typeof ytgame !== 'undefined' && !!ytgame.IN_PLAYABLES_ENV);
  var firstFrameSent = false;
  var gameReadySent = false;

  if (inPlayables) {
    // Inside YouTube Playables: route all ads exclusively through YouTube's official Playables SDK!
    // (Off-platform AdMob is strictly absent, and Temple 1 Levels 1-30 never invoke UmbraAds.)
    window.UmbraAds = {
      showInterstitial: async function () {
        if (ytgame.ads && typeof ytgame.ads.requestInterstitialAd === 'function') {
          try {
            await ytgame.ads.requestInterstitialAd();
          } catch (err) {
            // Gracefully continue level transition if no ad fill or offline
          }
        }
      },
      showRewarded: async function (kind) {
        if (ytgame.ads && typeof ytgame.ads.requestRewardedAd === 'function') {
          var rewardId = (kind === 'cosmetic') ? 'umbra-cosmetic-theme-reward' : 'umbra-hint-step-reward';
          try {
            var earned = await ytgame.ads.requestRewardedAd(rewardId);
            return !!earned;
          } catch (err) {
            return false;
          }
        }
        return false;
      }
    };
  } else {
    // Outside YouTube (e.g. GitHub Pages playable demo for YouTube Playables Interest Form review):
    // Provide a 100% pure, distraction-free playable showcase with zero simulated ad popups!
    window.UmbraAds = {
      showInterstitial: async function () {},
      showRewarded: async function () { return true; }
    };
  }

  window.UmbraYT = {
    isPlayables: inPlayables,

    notifyFirstFrame: function () {
      if (!inPlayables || firstFrameSent) return;
      firstFrameSent = true;
      try {
        if (ytgame.game && typeof ytgame.game.firstFrameReady === 'function') {
          ytgame.game.firstFrameReady();
        }
      } catch (e) {}
    },

    notifyGameReady: function () {
      if (!inPlayables || gameReadySent) return;
      if (!firstFrameSent) this.notifyFirstFrame();
      gameReadySent = true;
      try {
        if (ytgame.game && typeof ytgame.game.gameReady === 'function') {
          ytgame.game.gameReady();
        }
      } catch (e) {}
    },

    bootstrap: async function (hooks) {
      if (!inPlayables) return;

      // 1. Sync initial & dynamic YouTube system audio mute state (mandatory Playables certification rule)
      try {
        if (ytgame.system && typeof ytgame.system.isAudioEnabled === 'function') {
          var initAudio = await Promise.resolve(ytgame.system.isAudioEnabled());
          if (hooks.onAudioAllowed) hooks.onAudioAllowed(initAudio !== false);
        }
        if (ytgame.system && typeof ytgame.system.onAudioEnabledChange === 'function') {
          ytgame.system.onAudioEnabledChange(function (enabled) {
            if (hooks.onAudioAllowed) hooks.onAudioAllowed(!!enabled);
          });
        }
      } catch (e) {}

      // 2. Sync YouTube pause & resume callbacks
      try {
        if (ytgame.system && typeof ytgame.system.onPause === 'function') {
          ytgame.system.onPause(function () { if (hooks.onPause) hooks.onPause(); });
        }
        if (ytgame.system && typeof ytgame.system.onResume === 'function') {
          ytgame.system.onResume(function () { if (hooks.onResume) hooks.onResume(); });
        }
      } catch (e) {}

      // 3. Load YouTube Cloud Save data (< 500 KiB JSON string)
      try {
        if (ytgame.game && typeof ytgame.game.loadData === 'function') {
          var rawData = await ytgame.game.loadData();
          if (rawData && typeof rawData === 'string' && rawData.trim().length > 2) {
            var parsed = JSON.parse(rawData);
            if (hooks.onCloudData) hooks.onCloudData(parsed);
          }
        }
      } catch (e) {}

      // 4. Detect YouTube user locale via ytgame.system.getLanguage() (do NOT store language in cloud save)
      try {
        if (ytgame.system && typeof ytgame.system.getLanguage === 'function') {
          var lang = await ytgame.system.getLanguage();
          if (lang && hooks.onLanguage) hooks.onLanguage(lang);
        }
      } catch (e) {}
    },

    saveCloud: function (fullSaveObj) {
      if (!inPlayables || !ytgame.game || typeof ytgame.game.saveData !== 'function') return;
      try {
        // Strip prefs.lang from cloud save per YouTube Playables SDK guideline!
        var safePrefs = Object.assign({}, fullSaveObj.prefs || {});
        delete safePrefs.lang;
        var payload = {
          schemaVersion: fullSaveObj.schemaVersion || 3,
          solved: fullSaveObj.solved || {},
          totalMoves: fullSaveObj.totalMoves || 0,
          dailyWins: fullSaveObj.dailyWins || 0,
          lastDailyDate: fullSaveObj.lastDailyDate || '',
          dailyHistory: fullSaveObj.dailyHistory || {},
          customSolved: fullSaveObj.customSolved || 0,
          adPostW1Counter: fullSaveObj.adPostW1Counter || 0,
          equippedCosmetic: fullSaveObj.equippedCosmetic || 'classic',
          unlockedCosmetics: fullSaveObj.unlockedCosmetics || { classic: true },
          cosmeticAdProgress: fullSaveObj.cosmeticAdProgress || {},
          prefs: safePrefs
        };
        ytgame.game.saveData(JSON.stringify(payload)).catch(function () {});
      } catch (e) {}
    },

    sendTotalOrbsScore: function (totalOrbs) {
      if (!inPlayables || !ytgame.engagement || typeof ytgame.engagement.sendScore !== 'function') return;
      if (typeof totalOrbs === 'number' && totalOrbs > 0) {
        try {
          ytgame.engagement.sendScore({ value: Math.floor(totalOrbs) }).catch(function () {});
        } catch (e) {}
      }
    }
  };
})();
