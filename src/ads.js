// Ponte entre o jogo (HTML) e o Android: AdMob (só vídeo premiado, modo infantil), compartilhar e save nativo.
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

// Compartilhar: salva o card no cache e abre o menu de compartilhar do Android.
import { Share } from '@capacitor/share';
import { Filesystem, Directory } from '@capacitor/filesystem';
async function share(dataUrl, text, url, title) {
  const r = await Filesystem.writeFile({ path: 'colmeia-feliz.png', data: dataUrl.split(',')[1], directory: Directory.Cache });
  await Share.share({ title, text: text + ' ' + url, files: [r.uri], dialogTitle: title });
}
window.NativeShare = { share };

// Save durável: o jogo espelha o save nas Preferences (SharedPreferences no Android),
// que entram no Backup automático do Android e não somem se o WebView limpar os dados dele.
import { Preferences } from '@capacitor/preferences';
window.NativeSave = {
  get: (key) => Preferences.get({ key }).then(r => r.value).catch(() => null),
  set: (key, value) => Preferences.set({ key, value }).catch(() => {}),
  del: (key) => Preferences.remove({ key }).catch(() => {}),
};

// Avisos (notificações locais): começam desligados e só os pais ligam, na área protegida pela continha.
// O jogo agenda ao sair (visibilitychange/pagehide) e apaga tudo ao voltar. Alarmes não exatos:
// nunca abre a tela "Alarmes e lembretes" e não precisa de SCHEDULE_EXACT_ALARM (removida no manifest).
import { LocalNotifications } from '@capacitor/local-notifications';
const CH = 'colmeia';
let chan = null;
const channel = () => chan || (chan = LocalNotifications.createChannel({
  id: CH, name: 'Colmeia Feliz', description: 'Avisos que os pais ligaram na área dos pais', importance: 3, visibility: 1,
}).catch(() => {}));
async function perm() {
  try {
    let p = await LocalNotifications.checkPermissions();
    if (p.display !== 'granted') p = await LocalNotifications.requestPermissions();
    return p.display === 'granted';
  } catch (e) { return false; }
}
let queue = Promise.resolve();
function set(list) {
  queue = queue.then(async () => {
    const p = await LocalNotifications.getPending();
    if (p.notifications.length) await LocalNotifications.cancel({ notifications: p.notifications.map(n => ({ id: n.id })) });
    const now = Date.now(), L = (list || []).filter(n => n.at > now + 5000);
    if (!L.length) return;
    if ((await LocalNotifications.checkPermissions()).display !== 'granted') return;
    await channel();
    await LocalNotifications.schedule({ notifications: L.map(n => ({
      id: n.id, title: n.title, body: n.body, channelId: CH, isExactNotification: false,
      schedule: { at: new Date(n.at), allowWhileIdle: true },
    })) });
  }).catch(() => {});
  return queue;
}
window.NativeNotif = { perm, set };
