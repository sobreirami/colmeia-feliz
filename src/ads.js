// Ponte entre o jogo (HTML) e o AdMob nativo. Só vídeo premiado, modo infantil.
import { AdMob, RewardAdPluginEvents } from '@capacitor-community/admob';
const CFG = window.ADCFG || {};
let inited = null;
function init() {
  if (!inited) inited = AdMob.initialize({
    tagForChildDirectedTreatment: true,
    tagForUnderAgeOfConsent: true,
    maxAdContentRating: 'General',
  }).catch(() => {});
  return inited;
}
async function show() {
  await init();
  return new Promise(async (resolve) => {
    let got = false, done = false;
    const hs = [];
    const finish = (v) => { if (done) return; done = true; hs.forEach(h => h.remove && h.remove()); resolve(v); };
    try {
      hs.push(await AdMob.addListener(RewardAdPluginEvents.Rewarded, () => { got = true; }));
      hs.push(await AdMob.addListener(RewardAdPluginEvents.Dismissed, () => finish(got)));
      hs.push(await AdMob.addListener(RewardAdPluginEvents.FailedToShow, () => finish(false)));
      await AdMob.prepareRewardVideoAd({ adId: CFG.unit, isTesting: !!CFG.test, npa: true, immersiveMode: true });
      await AdMob.showRewardVideoAd();
      setTimeout(() => finish(got), 120000);
    } catch (e) { finish(false); }
  });
}
window.NativeAds = { init, show };
init();
