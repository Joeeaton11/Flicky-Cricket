// Dec 1 (sweep 7): one shared tick runs all of 2.2's always-on checks (was 14 separate timers), and rests while the app is in the background.
window.flickyPulse = window.flickyPulse || (function () { const jobs = []; setInterval(() => { if (document.hidden) return; const now = Date.now();
  for (const j of jobs) if (now - j.last >= j.ms) { j.last = now; try { j.fn(); } catch (e) {} } }, 250);
  return function (fn, ms) { jobs.push({ fn, ms: Math.max(250, ms || 250), last: Date.now() }); return jobs.length; }; })();
// ═══ Flicky 2.2 (Nov 22, Joe: "build the optimal version") ═══════════════════════════════════════════════
// League cards (Golf Clash style) · Rival Cup Finals · Trophy Cabinet · Choose-how-to-play · Pass bar · Album ·
// Sixes Weekend · win-streak flame · daily share · staged reveals. Everything here wraps the existing game.
(function () {
  if (typeof THEMED_LEAGUES === 'undefined') return;
  const LG = THEMED_LEAGUES, TEASER = !!window.TEASER_ON;
  const sec = n => SAVE.section(n), save = () => { try { SAVE.save(); } catch (e) {} };
  const tap = () => { try { playUiTap(); hapticTap(); } catch (e) {} };
  const snd = (n, o) => { try { FCSound.play(n, o || {}); } catch (e) {} };
  const trk = (n, d) => { try { track(n, d || {}); } catch (e) {} };
  const fmt = n => (n || 0).toLocaleString();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const ART = { coin: 'assets/inline/fa7858fcd3d5.webp', coinS: 'assets/inline/de3b6b337a19.webp', gem: 'assets/ui/ui_1014_e0c52b08.webp', gemS: 'assets/inline/9a8b8f21ed70.webp',
    trophy: 'assets/inline/7cae0f596ea0.webp', bag: t => (typeof CHEST_IMG_SRC !== 'undefined' && CHEST_IMG_SRC[t === 'elite' || t === 'legendary' ? 'platinum' : t]) || CHEST_IMG_SRC.bronze };
  const PAINT = i => (typeof PAINTED_LEAGUE !== 'undefined' && PAINTED_LEAGUE[LG[i].name]) || {};
  const matches = () => career.matchesPlayed || 0;

  // ── 1. RIVAL CAPTAINS: one per league, drawn with the game's own player art (bespoke portraits can replace `img` later)
  const SIG = { spin: 'turns sharply after pitching', pace: 'arrives much quicker than you expect', swing: 'swings late and wide', slow: 'floats up slower than it looks', yorker: 'lands right on your toes', bouncer: 'rears up short and fast' };
  const RIVALS = [null,
    { n: 'SKY SHAH', t: 'The back-street spin queen. Never lost at home.', look: { g: 'f', face: 2, shirt: 'teal', trim: 'gold', pants: 'navy', hair: 'black' }, ball: ['THE DOOSRA', 'spin'], img: 'assets/ui/rivals/r1', flag: '🇮🇳' },
    { n: 'DEX OKAFOR', t: 'Loves the lights. Bowls thunderbolts after dark.', look: { g: 'm', face: 1, shirt: 'black', trim: 'silver', pants: 'black', hair: 'black' }, ball: ['THE THUNDERBOLT', 'pace'], img: 'assets/ui/rivals/r2', flag: '🇿🇦' },
    { n: 'MARINA COLE', t: 'Reads the sea breeze like a map.', look: { g: 'f', face: 4, shirt: 'royal', trim: 'cream', pants: 'white', hair: 'blonde' }, ball: ['THE SEA BREEZE', 'swing'], img: 'assets/ui/rivals/r3', flag: '🇦🇺' },
    { n: 'BARNEY PRICE', t: 'The showman. Every ball is a trick.', look: { g: 'm', face: 3, shirt: 'purple', trim: 'gold', pants: 'black', hair: 'ginger' }, ball: ['THE BIG TOP', 'slow'], img: 'assets/ui/rivals/r4', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    { n: 'REX HARTLEY', t: 'Old-school captain. Never gives an inch.', look: { g: 'm', face: 0, shirt: 'maroon', trim: 'gold', pants: 'white', hair: 'brown' }, ball: ['THE TOE CRUSHER', 'yorker'], img: 'assets/ui/rivals/r5', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    { n: 'RAJ VERMA', t: 'Express pace. Fire in the run-up.', look: { g: 'm', face: 2, shirt: 'orange', trim: 'red', pants: 'navy', hair: 'black' }, ball: ['THE BLAZE', 'bouncer'], img: 'assets/ui/rivals/r6', flag: '🇮🇳' },
    { n: "ZAIN AL-RASHID", t: "Desert league captain. Cool as the night sand.", look: { g: 'm', face: 2, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE MIRAGE", 'slow'], img: 'assets/ui/rivals/r7', flag: "\ud83c\udde6\ud83c\uddea" },
    { n: "NILU PERERA", t: "Heritage Cup spin wizard. Smiles, then turns it a mile.", look: { g: 'f', face: 3, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE TEMPLE TWIST", 'spin'], img: 'assets/ui/rivals/r8', flag: "\ud83c\uddf1\ud83c\uddf0" },
    { n: "ARJUN MEHRA", t: "Champions Cup skipper. Plays to a full house every night.", look: { g: 'm', face: 4, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE SUPER OVER", 'pace'], img: 'assets/ui/rivals/r9', flag: "\ud83c\uddee\ud83c\uddf3" },
    { n: "DESMOND KING", t: "Calypso Cup legend. Bowls with a grin and a dance.", look: { g: 'm', face: 0, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE STEEL DRUM", 'swing'], img: 'assets/ui/rivals/r10', flag: "\ud83c\uddef\ud83c\uddf2" },
    { n: "ANNIKE DU TOIT", t: "Protea Cup quick. Fierce, fast, never smiles at batters.", look: { g: 'f', face: 1, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE PROTEA PACE", 'pace'], img: 'assets/ui/rivals/r11', flag: "\ud83c\uddff\ud83c\udde6" },
    { n: "RAFI HOSSAIN", t: "Tiger Cup captain. Prowls the crease like a tiger.", look: { g: 'm', face: 2, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE TIGER CLAW", 'spin'], img: 'assets/ui/rivals/r12', flag: "\ud83c\udde7\ud83c\udde9" },
    { n: "TAMA WIREMU", t: "Silver Fern Cup captain. Calm as a lake, hits like a storm.", look: { g: 'm', face: 3, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE LONG CLOUD", 'swing'], img: 'assets/ui/rivals/r13', flag: "\ud83c\uddf3\ud83c\uddff" },
    { n: "CAPTAIN RUBY BLACKWATER", t: "Buccaneer Cup pirate queen. Plays for treasure.", look: { g: 'f', face: 4, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE CANNONBALL", 'bouncer'], img: 'assets/ui/rivals/r14', flag: "\ud83c\udff4\u200d\u2620\ufe0f" },
    { n: "IMRAN QURESHI", t: "Markhor Cup express. Long run, longer stare.", look: { g: 'm', face: 0, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE MARKHOR HORN", 'pace'], img: 'assets/ui/rivals/r15', flag: "\ud83c\uddf5\ud83c\uddf0" },
    { n: "MORGANA HEX", t: "Witches' Ashes captain. Her deliveries are cursed.", look: { g: 'f', face: 1, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE HEX", 'spin'], img: 'assets/ui/rivals/r16', flag: "\ud83c\udf83" },
    { n: "DUSTY McGRAW", t: "Frontier Cup sheriff. Fastest arm in the west.", look: { g: 'm', face: 2, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE QUICK DRAW", 'yorker'], img: 'assets/ui/rivals/r17', flag: "\ud83e\udd20" },
    { n: "INGRID FROST", t: "Frozen Ashes captain. Ice in her veins.", look: { g: 'f', face: 3, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE BLIZZARD", 'swing'], img: 'assets/ui/rivals/r18', flag: "\u2744\ufe0f" },
    { n: "COMMANDER NOVA", t: "Cosmos Cup captain. Bowls from orbit.", look: { g: 'f', face: 4, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE METEOR", 'pace'], img: 'assets/ui/rivals/r19', flag: "\ud83d\ude80" },
    { n: "BLAZE VULCAN", t: "Inferno Cup captain. Bowls lava.", look: { g: 'm', face: 0, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE ERUPTION", 'bouncer'], img: 'assets/ui/rivals/r20', flag: "\ud83c\udf0b" },
    { n: "KIRA NEON", t: "Neon Series captain. Glitches the scoreboard.", look: { g: 'f', face: 1, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE GLITCH", 'slow'], img: 'assets/ui/rivals/r21', flag: "\ud83d\udc9c" },
    { n: "KOFI MENSAH", t: "Jungle Cup captain. Hears every rustle in the leaves.", look: { g: 'm', face: 2, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE VINE SWING", 'swing'], img: 'assets/ui/rivals/r22', flag: "\ud83c\udf3f" },
    { n: "SIR EDMUND STEEL", t: "Knight's Cup captain. Defends his castle like a fortress.", look: { g: 'm', face: 3, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE LANCE", 'yorker'], img: 'assets/ui/rivals/r23', flag: "\ud83d\udee1\ufe0f" },
    { n: "PROFESSOR COGSWORTH", t: "Brass Cup inventor. His bowling machine never misses.", look: { g: 'm', face: 4, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE CLOCKWORK", 'slow'], img: 'assets/ui/rivals/r24', flag: "\u2699\ufe0f" },
    { n: "ELARA MOONWHISPER", t: "Wizard's Cup captain. The ball goes where she wills it.", look: { g: 'f', face: 0, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE SPELL", 'spin'], img: 'assets/ui/rivals/r25', flag: "\ud83d\udd2e" },
    { n: "MARINO REEF", t: "Deep Cup captain. Bowls from the bottom of the sea.", look: { g: 'm', face: 1, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE RIPTIDE", 'swing'], img: 'assets/ui/rivals/r26', flag: "\ud83c\udf0a" },
    { n: "MAXIMUS AURELIUS", t: "Eternal Cup emperor. The last wall between you and immortality.", look: { g: 'm', face: 2, shirt: 'navy', trim: 'gold', pants: 'white', hair: 'black' }, ball: ["THE COLOSSEUM", 'pace'], img: 'assets/ui/rivals/r27', flag: "\ud83c\udfdb\ufe0f" }];
  const FN = ['ZARA', 'KOFI', 'NINA', 'LEO', 'AMARA', 'JONTY', 'PRIYA', 'MAX', 'TALIA', 'OMAR', 'ISLA', 'SAM', 'MEERA', 'FINN', 'ROSA', 'DEV', 'IVY', 'KAI', 'NOOR', 'BEN', 'LILA'];
  const SN = ['QUINN', 'MENSAH', 'FORDE', 'BAXTER', 'KHAN', 'RHODES', 'NAIR', 'COOPER', 'REID', 'MALIK', 'WEST', 'ORTIZ', 'DAS', 'HALE', 'MOORE', 'SINGH', 'LANE', 'PATEL', 'BLAKE', 'ROSS', 'GRANT'];
  const SH = ['green', 'navy', 'maroon', 'teal', 'purple', 'royal', 'orange', 'black'], TR = ['gold', 'cream', 'red', 'blue', 'green', 'silver'], BT = ['spin', 'pace', 'swing', 'slow', 'yorker', 'bouncer'];
  const BN = { spin: ['THE MYSTERY SPINNER', 'THE CARROM BALL', 'THE ARM BALL'], pace: ['THE ROCKET', 'THE EXPRESS', 'THE LIGHTNING'], swing: ['THE BANANA', 'THE LATE DIP', 'THE OUTSWINGER'], slow: ['THE FLOATER', 'THE KNUCKLE BALL', 'THE LOOPER'], yorker: ['THE SANDSHOE', 'THE TOE CRUSHER', 'THE SLINGER'], bouncer: ['THE SKULL RATTLER', 'THE BUMPER', 'THE RISER'] };
  function rival(i) {
    if (RIVALS[i]) return RIVALS[i];
    const k = i * 7, g = i % 2 ? 'f' : 'm', bt = BT[i % BT.length];
    return { n: FN[k % FN.length] + ' ' + SN[(k * 3 + 5) % SN.length], t: `Captain of the ${LG[i].name.replace(/ CUP| SERIES| LEAGUE/, '')} XI. The last wall before the cup.`,
      look: { g, face: i % 5, shirt: SH[i % SH.length], trim: TR[(i * 5) % TR.length], pants: i % 3 ? 'white' : 'navy', hair: ['black', 'brown', 'blonde', 'black', 'grey'][i % 5] },
      ball: [BN[bt][i % 3], bt], flag: '' };
  }
  const _face = {};
  function rivalFace(i, kind) {   // head (or upper body) crop of the rival's art, as a data URL
    const key = i + '|' + (kind || 'h'); if (_face[key]) return Promise.resolve(_face[key]);
    if (i !== 'me' && RIVALS[i] && RIVALS[i].img) return Promise.resolve(RIVALS[i].img + (kind === 'u' ? '' : 'h') + '.webp');
    const L = i === 'me' ? curLook() : Object.assign({ name: '', flag: '' }, rival(i).look);
    return renderPlayer(L).then(src => { const c = document.createElement('canvas'), up = kind === 'u';
      c.width = 240; c.height = up ? 300 : 240; const g = c.getContext('2d'), sw = src.width * (up ? 0.86 : 0.55), sx = src.width * (up ? 0.07 : 0.22);
      g.drawImage(src, sx, 0, sw, up ? sw * 1.25 : sw, 0, 0, c.width, c.height); return (_face[key] = c.toDataURL('image/webp', .9)); }).catch(() => '');
  }
  const fillFaces = root => (root || document).querySelectorAll('[data-face]').forEach(el => { const v = el.dataset.face, k = el.dataset.fk || 'h';
    rivalFace(v === 'me' ? 'me' : +v, k).then(u => { if (u) el.style.backgroundImage = `url(${u})`; }); });

  // ── 2. FINALS: a full league bar unlocks that league's Final; winning it lifts the cup and opens the next league
  const kfmt = n => n >= 1000 ? (Math.round(n / 100) / 10).toString().replace(/\.0$/, '') + 'K' : fmt(n);
  const FRAMES = new Set([]) /* borders parked: was [1, 2, 3, 4, 5] */, BADGES = new Set([...Array(27).keys()].map(i => i + 1)), FDIM = { 5: [0.31831, 0.25983, 0.00575], 7: [0.3271, 0.24], 8: [0.4686, 0.3886], 2: [0.37654, 0.37654, 0.00579], 3: [0.31323, 0.29163, 0.0063], 4: [0.58608, 0.27921, 0.00624], 1: [0.20184, 0.20553, 0.00645], 6: [0.289, 0.2475], 16: [0.2241, 0.2241], 18: [0.2, 0.1834], 21: [0.228, 0.2052] };
  function F() { const f = sec('finals'); if (!f.won) { f.won = {}; f.ready = {}; const hi = highestLeagueIdx(); for (let i = 1; i < hi; i++) f.won[i] = 1; save(); } return f; }
  const finalWon = i => !!F().won[i], finalReady = i => !!F().ready[i] && !F().won[i];
  const cupsWon = () => Object.keys(F().won).filter(k => +k >= 1).length;
  function finalReward(i) { const lg = LG[i]; return { coins: lg.winCoins * 10, gems: Math.max(50, 25 + i * 5), bag: i < 4 ? 'silver' : i < 12 ? 'gold' : 'platinum' }; }
  function finalTarget(i) { return Math.round(leagueTarget(LG[i]) * 1.25); }
  { const _tc = window.trophyChangeFor; window.trophyChangeFor = function (li, beat, by) {
      const d = _tc.apply(this, arguments);
      try { if (TEASER) return d; if (window.chase && window.chase.final != null) return 0;
        const i = currentLeagueIdx(), nx = LG[i + 1]; if (i < 1 || !nx || finalWon(i) || li < i) return d;
        if (finalReady(i)) return 0;
        const cap = nx.unlock - 1;
        if (d > 0 && trophyState.count + d >= nx.unlock) { F().ready[i] = 1; save(); window._finalJustReady = i; trk('final_ready', { league: i }); return Math.max(0, cap - trophyState.count); }
      } catch (e) {}
      return d; }; }
  // anyone already sitting at a full bar (from before 2.2) gets their Final straight away
  setTimeout(() => { try { const i = currentLeagueIdx(), nx = LG[i + 1]; if (i >= 1 && nx && !finalWon(i) && trophyState.count >= nx.unlock - 1) { F().ready[i] = 1; save(); } } catch (e) {} }, 500);

  function signatureBall() {   // every third ball in a Final is the rival's signature delivery
    const c = window.chase; if (!c || c.final == null) return; const R = rival(c.final), t = R.ball[1];
    try {
      if (t === 'spin') { ball.turn = (Math.random() < .5 ? -1 : 1) * (0.085 + Math.random() * 0.03); ballSpeed *= 0.78; }
      if (t === 'pace') ballSpeed *= 1.3;
      if (t === 'swing') ball.targetX = 0.5 + (Math.random() < .5 ? -1 : 1) * (0.16 + Math.random() * 0.05);
      if (t === 'slow') { ballSpeed *= 0.55; ball.zoneCenter = Math.min(1.02, ball.zoneCenter + 0.04); }
      if (t === 'yorker') ball.zoneCenter = Math.min(1.02, ball.zoneCenter + 0.08);
      if (t === 'bouncer') { ball.zoneCenter = Math.max(0.76, ball.zoneCenter - 0.08); ballSpeed *= 1.12; }
      ball.lineSide = (ball.targetX + (ball.turn || 0)) > 0.5 ? 1 : ((ball.targetX + (ball.turn || 0)) < 0.5 ? -1 : 0);
      showMessage(R.ball[0] + '!', '#ff8a65', 1100);
    } catch (e) {}
  }
  { const _sb = window.startBallSequence; if (typeof _sb === 'function') window.startBallSequence = function () {
      const r = _sb.apply(this, arguments); try { const c = window.chase; if (c && c.final != null && c.used % 3 === 2) signatureBall(); } catch (e) {} return r; }; }

  function playFinal(i) {
    const lg = LG[i]; if (!lg) return;
    window._freeEntry = true; setSelectedLeague(i); window._activeLeagueIdx = i;
    const tg = finalTarget(i); target = tg; window._leagueTargetFloor = tg;
    const c = setupChase('league', i); c.final = i; c.target = tg;
    try { boostersConsume(); } catch (e) {}
    closeAll(); try { leagueScreen.classList.add('hidden'); closeAllScreens(); } catch (e) {}
    trk('final_start', { league: i }); startGame();
  }
  { const _eg = window.endGame; window.endGame = function () {
      const c = window.chase, fi = c && c.final != null ? c.final : null, won = fi != null && runs >= c.target;
      const r = _eg.apply(this, arguments);
      if (fi != null) { trk(won ? 'final_won' : 'final_lost', { league: fi, runs });
        if (won) finalWin(fi); else setTimeout(() => { try { showMessage(`${rival(fi).n} WINS THIS ONE · NO TROPHIES LOST`, '#ff8a65', 2600); } catch (e) {} }, 2200); }
      return r; }; }
  function finalWin(i) {
    window._v2Quiet = Date.now() + 20000;
    const f = F(); f.won[i] = 1; delete f.ready[i]; save();
    const nx = LG[i + 1];
    if (nx) { trophyState.count = Math.max(trophyState.count, nx.unlock); trophyState.best = Math.max(trophyState.best || 0, trophyState.count); saveTrophies(); setSelectedLeague(i + 1); }
    const rw = finalReward(i); grantReward(rw);
    setTimeout(() => champions(i, rw), 2300);
  }

  // ── 3. STYLES ────────────────────────────────────────────────────────────────────────────────────────────
  const css = document.createElement('style');
  css.textContent = `
  .v2o{position:fixed;inset:0;z-index:9000;display:none;overflow:hidden;color:#fff;font-family:'Lilita One','Arial Black',Arial,sans-serif;background:#071022}
  .v2o.show{display:block}
  .v2o .bgx{position:absolute;inset:-20px;background:url(assets/ui/web/hero.webp) center/cover;filter:blur(5px) brightness(.5)}
  .v2top{position:relative;display:flex;align-items:center;gap:8px;padding:max(var(--insT),12px) 12px 0}
  .v2top .bk{width:42px;height:42px;border-radius:50%;border:3px solid #FFC93A;background:#14203a;color:#fff;font:30px/1 'Lilita One',sans-serif;cursor:pointer;flex:none}
  .v2top h1{flex:1;min-width:0;margin:0;font-weight:400;font-size:clamp(16px,5.2vw,24px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:.04em;text-shadow:0 3px 0 #050A14}
  .v2top .pill{display:flex;align-items:center;gap:4px;padding:4px 10px;border-radius:14px;border:3px solid #050A14;background:#14203a;font-size:16px}.v2top .pill img{height:20px}
  .v2rail{position:absolute;left:0;right:0;top:calc(max(var(--insT),12px) + 58px);bottom:calc(env(safe-area-inset-bottom,0px) + 34px);display:flex;gap:14px;overflow-x:auto;overflow-y:auto;scroll-snap-type:x mandatory;padding:14px 9vw 10px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
  .v2rail::-webkit-scrollbar{display:none}
  .v2dots{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);display:flex;justify-content:center;gap:6px}
  .v2dots i{width:7px;height:7px;border-radius:50%;background:#55607a}.v2dots i.on{width:18px;border-radius:4px;background:#FFC93A}
  .tcard{position:relative;flex:0 0 82vw;max-width:400px;scroll-snap-align:center;align-self:flex-start;border-radius:24px;border:4px solid #050A14;
    background:linear-gradient(color-mix(in srgb,var(--a) 55%,#14203a),#101a33 42%);box-shadow:0 0 0 3px color-mix(in srgb,var(--a) 70%,#fff) inset,0 8px 0 #050A14;
    padding:0 12px 14px;display:flex;flex-direction:column;gap:8px;align-items:center;overflow:hidden}
  .tcard .hero{position:relative;width:calc(100% + 24px);margin:0 -12px;height:clamp(150px,24vh,220px);background:center 45%/cover;border-bottom:4px solid #050A14}
  .tcard .hero::after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(5,10,20,0) 45%,rgba(5,10,20,.55))}
  .tcard .crest{position:relative;width:100%;margin-top:-62px;z-index:2;display:flex;flex-direction:column;align-items:center}
  .tcard .crest .cup{height:84px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.5));z-index:2}
  .tcard .ban{margin-top:-12px;max-width:94%;padding:5px 14px 3px;border-radius:12px;border:4px solid #050A14;background:linear-gradient(var(--a),color-mix(in srgb,var(--a) 60%,#000));font-size:clamp(17px,6vw,25px);letter-spacing:.03em;text-shadow:0 3px 0 #050A14;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .tcard .rib{margin-top:-3px;padding:1px 12px;border-radius:8px;border:3px solid #050A14;background:linear-gradient(#3b82f6,#1d4ed8);font-size:12px;letter-spacing:.08em}
  .tcard .post{display:none}
  .tcard.pt{background:none!important;border:0;border-radius:26px;--pad:29px;padding:0 var(--pad) 26px;box-shadow:none!important;--ins:9px}
  .tcard.pt::before{content:'';position:absolute;inset:var(--ins);border-radius:16px;pointer-events:none;z-index:0;background:linear-gradient(rgba(8,14,32,0) 28%,rgba(8,14,32,.3) 40%,rgba(8,14,32,.62) 58%,rgba(8,14,32,.8)),var(--pc) center calc(var(--u) * -60)/100% auto no-repeat,linear-gradient(color-mix(in srgb,var(--a) 40%,#14203a),#0b1226)}
  .tcard.pt::after{content:'';position:absolute;inset:0;border:30px solid transparent;border-image:url(assets/ui/card_frame.webp) 150 / 30px / 0 round;pointer-events:none;z-index:6}
  .tcard.pt>*{position:relative;z-index:1}
  .v2pager em{display:flex;align-items:center;gap:1px;font-size:13px;color:#ffd75a}.v2pager em img{height:20px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.5))}
  #v2deck .v2top::before{content:'';position:absolute;left:0;right:0;top:0;height:calc(var(--insT) + 22px);background:linear-gradient(rgba(6,34,80,.75),rgba(6,34,80,.35) 55%,rgba(6,34,80,0));pointer-events:none}
  #v2deck .v2pz2{min-width:0;width:100%;box-sizing:border-box}#v2deck .v2pz2 .g{min-width:0}#v2deck .v2pz2 .g:first-child h5{padding-right:0}#v2deck .v2pz2 .row span{min-width:0}#v2deck .tcard.pt .v2tgt{font-size:12px;white-space:normal;text-align:center}#v2deck .tcard.pt .v2tgt b{font-size:16px}
  #v2deck .v2pz2{padding:4px 2px 5px}#v2deck .v2pz2 .g{flex-basis:36%}#v2deck .v2pz2 .row{gap:3px;justify-content:space-evenly}#v2deck .v2pz2 .row img{height:23px}#v2deck .v2pz2 .row span{font-size:11px}#v2deck .v2pz2 h5{font-size:10.5px;padding-right:16px}#v2deck .v2info2{width:19px;height:19px;font-size:11px;top:3px;right:3px}
  #v2deck .tcard{flex-basis:73vw;max-width:350px;align-self:center}#v2deck .v2rail{padding-left:13.5vw;padding-right:13.5vw;padding-top:52px}
  .tcard.pt .crest::after{display:none}
  .tcard.pt .ban::after{animation-duration:9s}
  .tcard.pt .rib{display:none}
  .v2pz2{position:relative}.v2info2{position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;border:2px solid rgba(255,255,255,.85);background:#1d2c52;color:#fff;font:700 13px/1 Georgia,serif;font-style:italic;z-index:2}
  #v2deck .tcard{transform:scale(calc(1 - .08 * var(--f,0)));filter:brightness(calc(1 - .28 * var(--f,0))) drop-shadow(0 14px 9px rgba(8,30,8,.5));transform-origin:50% 60%}#v2deck .tcard>.v2rib,#v2deck .tcard>.v2stamp,#v2deck .tcard>.v2rv{transition:opacity .2s}#v2deck .tcard:not(.foc)>.v2rib,#v2deck .tcard:not(.foc)>.v2stamp,#v2deck .tcard:not(.foc)>.v2rv{opacity:0}
  #v2deck .tcard.land{animation:v2land .38s cubic-bezier(.3,1.6,.5,1)}@keyframes v2land{0%{transform:scale(.97)}60%{transform:scale(1.025)}100%{transform:scale(1)}}
  .tcard.pt .ptcup{animation:v2bob 3.2s ease-in-out infinite}@keyframes v2bob{50%{transform:translateX(-50%) translateY(-4px)}}
  .tcard.pt .ptcup{filter:drop-shadow(0 6px 6px rgba(0,0,0,.5)) drop-shadow(0 0 0 rgba(255,230,140,0));}
  .tcard.pt .crest::after{content:'';position:absolute;left:50%;width:70px;height:70px;margin-left:-35px;top:calc(var(--u) * (120 + var(--pp,270)) - 80px);background:radial-gradient(circle,rgba(255,250,210,.9) 0 2px,transparent 3px) 30% 30%/100% 100% no-repeat,radial-gradient(circle,rgba(255,250,210,.9) 0 1.5px,transparent 2.5px) 72% 55%/100% 100% no-repeat;animation:v2spark 2.6s ease-in-out infinite;pointer-events:none;z-index:3}
  @keyframes v2spark{0%,100%{opacity:0;transform:scale(.6)}50%{opacity:1;transform:scale(1.1)}}
  .tcard.pt .ban{position:relative;overflow:hidden}.tcard.pt .ban::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.65) 50%,transparent 65%) -160% 0/60% 100% no-repeat;animation:v2glint 4.5s ease-in-out infinite;pointer-events:none}
  .tcard.pt .ban.bimg{overflow:visible}.tcard.pt .ban.bimg::after{-webkit-mask:var(--bm) center/100% 100% no-repeat;mask:var(--bm) center/100% 100% no-repeat}
  @keyframes v2glint{0%,60%{background-position:-160% 0}100%{background-position:260% 0}}
  .tcard.fready{animation:v2ready 1.6s ease-in-out infinite}@keyframes v2ready{50%{box-shadow:0 0 34px 6px rgba(255,80,60,.85),0 8px 0 #050A14}}
  .tcard.pt>.v2info{position:absolute;z-index:9;top:38px;right:36px;width:28px;height:28px;border-radius:50%;border:2px solid #fff;background:rgba(10,20,40,.55);color:#fff;font:700 16px/1 Georgia,serif;font-style:italic;backdrop-filter:blur(4px)}
  .tcard.pt>.v2rv{position:absolute;z-index:9;top:36px;left:34px;display:flex;align-items:center;gap:5px;padding:3px 8px 3px 3px;border-radius:20px;background:rgba(10,20,40,.6);border:2px solid rgba(255,215,120,.7);backdrop-filter:blur(4px)}
  .v2rv .v2face{width:30px;height:30px;border-radius:50%;border:2px solid #FFC93A}.v2rv span{font:9px/1.1 'Lilita One',sans-serif;color:#ffd75a;letter-spacing:.04em}.v2rv b{display:block;font-weight:400;font-size:11px;color:#fff;letter-spacing:0;max-width:92px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .tcard.pt>.v2rib{position:absolute;z-index:10;top:72px;left:-8px;padding:4px 14px 4px 12px;font-size:13px;letter-spacing:.06em;border:3px solid #050A14;border-left:0;border-radius:0 12px 12px 0;box-shadow:0 3px 0 #050A14}
  .v2rib.here{background:linear-gradient(#5be0ff,#1f8fd6)}.v2rib.fin{background:linear-gradient(#ff7a59,#e0352b);animation:v2pulse 1.2s infinite}@keyframes v2pulse{50%{transform:scale(1.06)}}
  .tcard.pt>.v2stamp{position:absolute;z-index:10;top:44px;right:26px;transform:rotate(14deg);padding:4px 10px;border:4px solid #ffd75a;border-radius:10px;color:#ffd75a;font-size:20px;letter-spacing:.08em;background:rgba(40,20,0,.55);text-shadow:0 2px 0 #000;box-shadow:0 0 0 2px #050A14}
  .tcard.locked .ptcup{filter:drop-shadow(0 0 12px rgba(255,215,90,.95)) brightness(1.05)!important;animation:none}
  .tcard.locked .lockx.shake{animation:v2shake .45s}.tcard.locked .need.shake{animation:v2pulse .45s 2;color:#ffd75a}
  @keyframes v2shake{20%{transform:translateX(-7px) rotate(-2deg)}40%{transform:translateX(6px) rotate(2deg)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
  .v2go.gold img{height:22px}
  #v2deck .v2top .pill.tro{color:#fff}#v2deck .v2top .pill.tro~.pill+.pill{display:none}.tcard.pt .v2stk .v2bar.fin span::before,.tcard.pt .v2stk .v2bar.done span::before{content:''}
  .v2pager{z-index:6!important;position:absolute;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 98px);display:flex;align-items:center;gap:8px;padding:4px 10px;border-radius:14px;border:2px solid rgba(255,255,255,.7);background:rgba(10,30,20,.45);backdrop-filter:blur(6px);color:#fff;font:13px 'Lilita One',sans-serif;letter-spacing:.05em;z-index:5}
  .v2pager b{font-weight:400;white-space:nowrap}.v2pager .pbar{width:70px;height:8px;border-radius:4px;background:rgba(0,0,0,.4);overflow:hidden}.v2pager .pbar i{display:block;height:100%;background:linear-gradient(90deg,#ffd75a,#f0a21a)}.v2pager em{font-style:normal;font-size:16px}
  .v2grid,.v2sheet{position:absolute;inset:0;z-index:50;background:rgba(5,12,28,.7);backdrop-filter:blur(6px);opacity:0;transition:opacity .2s;display:flex;align-items:flex-end}
  .v2grid.on,.v2sheet.on{opacity:1}
  .v2grid .gin,.v2sheet .sin{width:100%;max-height:74%;overflow:auto;background:linear-gradient(#1b2b52,#0d1730);border-top:3px solid #FFC93A;border-radius:22px 22px 0 0;padding:12px 12px calc(env(safe-area-inset-bottom,0px) + 104px)}
  .gh{display:flex;justify-content:space-between;align-items:center;font-size:20px;margin-bottom:10px}.gh button{width:34px;height:34px;border-radius:50%;border:2px solid #fff;background:#0a1226;color:#fff;font-size:16px}
  .gg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.gt{position:relative;border:2px solid #2a3a60;border-radius:14px;background:#0a1226;color:#fff;padding:6px 4px;font:11px 'Lilita One',sans-serif;display:flex;flex-direction:column;align-items:center;gap:3px}
  .gt img{height:40px}.gt.lock{opacity:.55}.gt.won{border-color:#7CF29A}.gt.open{border-color:#FFC93A}.gt i{position:absolute;top:3px;right:6px;font-style:normal;font-size:11px;color:#ffd75a}
  .v2sheet .ln{display:flex;justify-content:space-between;gap:10px;padding:8px 2px;border-bottom:1px solid rgba(255,255,255,.1);font:13px 'Lilita One',sans-serif}.v2sheet .ln span{color:#9fb3e0}.v2sheet .ln b{font-weight:400;text-align:right}.v2sheet .ln b img{height:16px;vertical-align:-3px}
  body:has(#v2deck.show) #bottomNav{background:linear-gradient(rgba(255,255,255,0),rgba(30,90,40,.35) 35%,rgba(20,70,30,.6));backdrop-filter:blur(6px)}
  body:has(#v2deck.show) #bottomNav .navTile{background:linear-gradient(rgba(255,255,255,.38),rgba(255,255,255,.16));border-color:rgba(255,255,255,.6);box-shadow:0 3px 0 rgba(0,0,0,.25)}
  #v2deck .v2top .pill{background:rgba(255,255,255,.26);border:2px solid rgba(255,255,255,.7);backdrop-filter:blur(8px);text-shadow:0 2px 0 rgba(0,0,0,.45)}
  #v2deck .v2top .bk{background:linear-gradient(#ffd75a,#f0a21a);color:#3a2000;border-color:#fff;text-shadow:none}
  #v2deck .v2top h1{text-shadow:0 2px 0 #0b3a66,0 0 8px rgba(0,0,0,.35)}
  #v2deck .bgx{background:url(assets/ui/deck_sky.webp) center top/100% 100% no-repeat!important;overflow:hidden}#v2deck .bgx::before,#v2deck .bgx::after{content:'';position:absolute;left:0;right:0;top:0;bottom:0}#v2deck .bgx::before{left:calc(-1 * var(--cw,700px));width:calc(100% + 3 * var(--cw,700px));background:url(assets/ui/deck_clouds.webp) 0 var(--bgy,0px)/var(--cw,700px) auto repeat-x;animation:v2clouds 120s linear infinite}#v2deck .bgx::after{background:url(assets/ui/deck_ground.webp) center var(--bgy,0px)/auto 116% no-repeat}@keyframes v2clouds{to{transform:translateX(var(--cw,700px))}}
  .v2pz2 h5{font-size:11.5px}.v2pz2 .row span{font-size:12.5px}.v2pz2 .row img{height:26px}.v2pz2 em{font-size:12px}.v2pz2 em img{height:14px!important}.v2pz2 .row{gap:6px}
  .tcard.pt.tf.nopto .pto{background:var(--frb) bottom center/auto 34px no-repeat}
  .v2pz2{display:flex;gap:0;padding:4px 4px 5px}.v2pz2 .g{flex:0 0 38%;text-align:center}.v2pz2 .g.f{flex:1;border-left:2px solid rgba(255,215,120,.25)}
  .v2pz2 h5{margin:1px 0 3px;font-size:10px}.v2pz2 .row{gap:8px;margin:0}.v2pz2 .row span{font-size:10.5px;white-space:nowrap}.v2pz2 .row img{height:30px}
  .v2pz2 em{font-style:normal;display:flex;align-items:center;gap:1px;font-size:10px;color:#e6c8ff}.v2pz2 em img{height:13px!important}
  .tcard.pt .v2stk .v2bar{height:34px;border-color:#ffd75a}.tcard.pt .v2stk .v2bar span{line-height:30px;font-size:19px}
  .tcard.pt .v2stk .v2bar span::before{content:'🏆 ';font-size:15px}
  body:has(#v2deck.show) #bottomNav{z-index:9500}
  #v2deck .v2rail{bottom:calc(env(safe-area-inset-bottom,0px) + 128px)}#v2deck .v2dots{bottom:calc(env(safe-area-inset-bottom,0px) + 82px)}
  #v2deck .bgx{background:url(assets/ui/deck_sunny.webp) center bottom/cover;filter:none;inset:0}
  .tcard.pt .ban.bimg{background:none!important;border:0!important;padding:0;max-width:none;width:84%;height:auto;margin-top:0}.tcard.pt .ban.bimg img{width:100%;display:block;filter:drop-shadow(0 4px 4px rgba(0,0,0,.5))}
  .tcard.pt .lockx.ch .st,.tcard.pt .lockx.ch .bd{display:none}.tcard.pt .need{position:relative;z-index:9}.tcard.pt .lockx.ch{bottom:58px;top:6px;left:6px;right:6px;background:url(assets/ui/lock_chains.webp) center 38%/100% auto no-repeat;z-index:8}
  .tcard.pt.tf::after{border-width:34px;border-image:var(--fr) 170 / 34px / 0 stretch round}
  .tcard.pt.tf .pto{position:absolute;inset:0;z-index:7;pointer-events:none;background:var(--frt) top center/auto 34px no-repeat,var(--frb) bottom center/auto 34px no-repeat}
  .tcard.pt{container-type:inline-size}
  .tcard .ptcup{display:none}
  .tcard.pt{--u:calc((100cqw + 2 * var(--pad,22px) - 2 * var(--ins,9px)) / 768)}.tcard.pt .crest{position:static;margin-top:-10px}.tcard.pt .crest .cup{display:none}
  .tcard.pt .ptcup{display:block;position:absolute;z-index:2;left:50%;transform:translateX(-50%);height:84px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.5));top:calc(var(--ins,9px) + var(--u) * (60 + var(--pp,270)) - 84px + var(--sink,4px))}
  .tcard.pt .hero{background:none!important;border-bottom:0;width:calc(100% + 2 * var(--pad,22px));margin:0 calc(-1 * var(--pad,22px));height:calc(var(--ins,9px) + var(--u) * (60 + var(--pp,270) + var(--ph,100)))}.tcard.pt .hero::after{display:none}
  .tcard.pt .v2stk,.tcard.pt .v2prz,.tcard.pt .v2road{background:rgba(6,12,28,.6);backdrop-filter:blur(5px);border-color:rgba(255,215,120,.35)}
  .tcard.pt.locked::before{background:linear-gradient(rgba(8,14,32,.35),rgba(8,14,32,.9)),var(--pc) center calc(var(--u) * -60)/100% auto no-repeat,#0b1226;filter:saturate(.45)}
  .v2stk{width:100%;display:flex;align-items:center;gap:6px;padding:5px;border-radius:14px;background:#0a1226;border:2px solid #050A14}
  .v2stk .w,.v2stk .l{width:52px;text-align:center;font-size:11px;line-height:1.1}.v2stk b{display:block;font-weight:400;font-size:16px}
  .v2stk .w b{color:#7CF29A}.v2stk .l b{color:#ff8a80}
  .v2bar{position:relative;flex:1;height:28px;border-radius:12px;background:#050A14;border:2px solid #2a3a60;overflow:hidden}
  .v2bar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(#ffd75a,#f0a21a)}.v2bar.done i{background:linear-gradient(#7CF29A,#22a050)}.v2bar.fin i{background:linear-gradient(#ff8a65,#e0352b)}
  .v2bar span{position:relative;display:block;text-align:center;line-height:24px;font-size:16px;text-shadow:0 2px 0 #000}
  .v2prz{width:100%;border-radius:14px;background:rgba(5,10,20,.55);border:2px solid #050A14;padding:5px 8px 6px}
  .v2prz h5{margin:2px 0 3px;font-weight:400;font-size:11px;text-align:center;color:#9fb3e0;letter-spacing:.08em}
  .v2prz .row{display:flex;justify-content:center;gap:16px;margin-bottom:3px}.v2prz .row span{display:flex;flex-direction:column;align-items:center;font-size:11px}
  .v2prz .row img{height:32px}
  .v2road{width:100%;border-radius:14px;background:rgba(5,10,20,.55);border:2px solid #050A14;padding:6px 8px;display:flex;align-items:center;gap:8px}
  .v2road .tx{flex:1;font-size:13px;line-height:1.2}.v2road .tx small{display:block;font:600 11px Arial,sans-serif;color:#9fb3e0}
  .v2face{width:46px;height:46px;flex:none;border-radius:12px;border:3px solid #050A14;background:#24365c center/cover}
  .v2tgt{font-size:14px;color:#cfd9f2}.v2tgt b{font-weight:400;color:#FFC93A;font-size:19px}
  .v2go{width:88%;height:52px;border-radius:16px;border:3px solid #050A14;background:linear-gradient(#8ef06a,#33b34a);color:#fff;font:22px 'Lilita One',sans-serif;text-shadow:0 2px 0 #0a4a14;box-shadow:0 5px 0 #1a6a2a,0 8px 0 #050A14;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}
  .v2go img{height:24px}.v2go.red{background:linear-gradient(#ff7a59,#e0352b);box-shadow:0 5px 0 #8a1a10,0 8px 0 #050A14;text-shadow:0 2px 0 #5a0a00}
  .v2go.gold{background:linear-gradient(#FFD75A,#F5A915);color:#3a2000;text-shadow:none;box-shadow:0 5px 0 #a86a00,0 8px 0 #050A14}
  .v2go.dim{background:linear-gradient(#2a3d6b,#1a2a50);box-shadow:0 5px 0 #0b1530,0 8px 0 #050A14}
  .tcard.locked .hero,.tcard.locked .v2stk,.tcard.locked .v2prz{filter:saturate(.35) brightness(.72)}
  .tcard .lockx{position:absolute;left:0;right:0;top:0;bottom:70px;pointer-events:none;overflow:hidden}
  .tcard .lockx .st{position:absolute;left:50%;top:42%;width:150%;height:20px;margin-left:-75%;border-radius:10px;border:3px solid #050A14;background:repeating-linear-gradient(90deg,#e9d8a6 0 26px,#c9a96a 26px 30px);box-shadow:0 4px 8px rgba(0,0,0,.5)}
  .tcard .lockx .s1{transform:rotate(36deg)}.tcard .lockx .s2{transform:rotate(-36deg)}
  .tcard .lockx .bd{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);width:66px;height:66px;border-radius:18px;border:4px solid #050A14;background:linear-gradient(#ffd75a,#f0a21a);display:flex;align-items:center;justify-content:center;font-size:32px;box-shadow:0 6px 0 #050A14}
  .tcard .need{font-size:18px;text-align:center;text-shadow:0 3px 0 #050A14;padding:6px 4px 2px}.tcard .need b{font-weight:400;color:#FFC93A}
  .tcard .donepill{padding:3px 10px;border-radius:10px;background:#1e7a3c;border:2px solid #050A14;font-size:13px}
  /* finals: walk-out + champions */
  #v2vs .scr,#v2champ .scr{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;padding:calc(var(--insT) + 14px) 16px calc(env(safe-area-inset-bottom,0px) + 22px);box-sizing:border-box}
  .v2o h2{margin:6px 0 2px;font-weight:400;font-size:30px;text-align:center;color:#FFC93A;text-shadow:0 3px 0 #050A14;line-height:1}
  .v2o h3{margin:0;font-weight:400;font-size:15px;text-align:center;color:#cfd9f2}
  .v2o .tag{font-size:13px;color:#FFC93A;letter-spacing:.1em}
  .v2pan{width:100%;box-sizing:border-box;border-radius:16px;border:3px solid #050A14;background:rgba(10,18,38,.9);padding:10px;box-shadow:0 4px 0 #050A14}
  .v2vsrow{position:relative;width:100%;display:flex;justify-content:space-between;margin-top:10px}
  .v2vsrow .p{width:46%;text-align:center}.v2vsrow .p .pic{width:100%;aspect-ratio:.8;background-position:center top !important;border-radius:20px;border:4px solid #050A14;background:#24365c center top/cover;box-shadow:0 5px 0 #050A14}
  .v2vsrow .p.me .pic{background-color:#1d3a78}.v2vsrow .p.riv .pic{background-color:#7a1d1d}
  .v2vsrow .p b{display:block;font-weight:400;font-size:18px;margin-top:6px}.v2vsrow .p small{font-size:12px;color:#9fb3e0}
  .v2vsrow .vx{position:absolute;left:50%;top:34%;transform:translateX(-50%);width:70px;height:70px;border-radius:50%;border:4px solid #050A14;background:linear-gradient(#ff7a59,#c8261c);display:flex;align-items:center;justify-content:center;font-size:28px;box-shadow:0 5px 0 #050A14}
  .v2sig{display:flex;gap:10px;align-items:center}.v2sig .ic{font-size:28px}.v2sig b{font-weight:400;font-size:16px;color:#FFC93A;display:block}.v2sig small{font:600 12px/1.3 Arial,sans-serif;color:#cfd9f2}
  .v2rays{position:absolute;left:50%;top:32%;width:1300px;height:1300px;margin:-650px 0 0 -650px;background:repeating-conic-gradient(rgba(255,214,90,.16) 0 9deg,transparent 9deg 18deg);animation:v2spin 16s linear infinite}
  @keyframes v2spin{to{transform:rotate(360deg)}}
  .v2bigcup{position:relative;height:min(30vh,230px);margin-top:10px;filter:drop-shadow(0 12px 16px rgba(0,0,0,.6));animation:v2pop .7s cubic-bezier(.3,1.6,.5,1) both}
  @keyframes v2pop{from{transform:scale(.2);opacity:0}}
  .v2rw{display:flex;justify-content:center;gap:16px}.v2rw span{display:flex;flex-direction:column;align-items:center;font-size:13px}.v2rw img{height:42px}
  .v2cab{display:grid;grid-template-columns:repeat(9,1fr);gap:4px;width:100%}
  .v2cab i{aspect-ratio:1;border-radius:8px;background:#0a1226 center/80% no-repeat;border:2px solid #050A14;filter:grayscale(1) brightness(.35)}
  .v2cab i.on{filter:none;background-color:#2f4a7c;box-shadow:0 0 8px rgba(255,201,58,.6)}
  .v2row2{display:flex;gap:10px;width:100%;justify-content:center}.v2row2 .v2go{width:48%}
  .v2conf{position:absolute;top:-20px;width:9px;height:14px;border-radius:2px;animation:v2fall linear forwards}
  @keyframes v2fall{to{transform:translateY(110vh) rotate(720deg)}}
  /* mode cards */
  .mcard{position:relative;flex:0 0 78vw;max-width:380px;scroll-snap-align:center;align-self:flex-start;border-radius:24px;border:4px solid #050A14;background:linear-gradient(color-mix(in srgb,var(--a) 50%,#14203a),#101a33 48%);box-shadow:0 0 0 3px color-mix(in srgb,var(--a) 70%,#fff) inset,0 8px 0 #050A14;padding:12px;display:flex;flex-direction:column;gap:8px;align-items:center}
  .mcard .ico{height:86px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.5))}.mcard .ico.e{font-size:64px;height:auto;line-height:1}
  .mcard h4{margin:0;font-weight:400;font-size:32px;text-shadow:0 4px 0 #050A14;text-align:center;line-height:1}.mcard .sub{font-size:12px;color:#FFC93A;letter-spacing:.06em;text-align:center}
  .mcard .post{width:100%;height:clamp(110px,22vh,190px);border-radius:14px;border:3px solid #050A14;background:center/cover}
  .mcard .now{width:100%;box-sizing:border-box;text-align:center;border-radius:14px;background:rgba(5,10,20,.55);padding:8px;display:flex;flex-direction:column;gap:5px;font-size:14px}
  .mcard .now small{font:600 12px/1.3 Arial,sans-serif;color:#9fb3e0}
  .mcard.locked .post,.mcard.locked .ico{filter:grayscale(.8) brightness(.6)}
  .v2lbls{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 28px);display:flex;justify-content:center;gap:10px;font-size:12px;color:#9fb3e0}.v2lbls b{font-weight:400;color:#FFC93A}
  /* home bits */
  #v2pass{position:absolute;left:12px;right:12px;z-index:45;display:none;align-items:center;gap:8px;padding:5px 8px;border-radius:16px;border:3px solid #050A14;background:linear-gradient(#2f4a7c,#14203a);box-shadow:0 4px 0 #050A14;font-family:'Lilita One',sans-serif;color:#fff;cursor:pointer}
  #v2pass.on{display:flex}#v2pass .tg{font-size:12px;color:#FFC93A;white-space:nowrap}
  #v2pass .bar{position:relative;flex:1;height:18px;border-radius:9px;background:#050A14;overflow:hidden}#v2pass .bar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(#ffd75a,#f0a21a)}
  #v2pass .bar b{position:relative;display:block;text-align:center;font-weight:400;font-size:12px;line-height:18px;text-shadow:0 1px 0 #000}
  #v2pass .nx{display:flex;flex-direction:column;align-items:center;font-size:9px;color:#9fb3e0}#v2pass .nx img{height:22px}
  .v2badge{position:absolute;z-index:45;width:84px;border-radius:14px;border:3px solid #050A14;text-align:center;font:12px/1.15 'Lilita One',sans-serif;color:#fff;padding:5px 3px;box-shadow:0 4px 0 #050A14;cursor:pointer;display:none}
  .v2badge.on{display:block}.v2badge .e{font-size:20px;display:block}.v2badge small{display:block;color:#ffe27a;font-size:11px}
  #v2evB{left:10px;background:linear-gradient(#ff7a59,#c8261c)}#v2alB{left:10px;background:linear-gradient(#3ec7a0,#178a68)}
  .v2dot{position:absolute;top:-8px;right:-6px;min-width:20px;height:20px;border-radius:10px;background:#ff3b3b;border:2px solid #050A14;font-size:12px;line-height:16px}
  #v2flame{position:absolute;z-index:46;right:12px;display:none;padding:3px 9px;border-radius:12px;border:3px solid #050A14;background:linear-gradient(#ffb43c,#e2501a);font:13px 'Lilita One',sans-serif;color:#fff;box-shadow:0 3px 0 #050A14}
  #v2flame.on{display:block}
  @media (max-height:620px){.tcard.pt{--ph:84}.tcard.pt .v2prz .row:last-child{display:none}.tcard.pt .v2prz h5:nth-of-type(2){display:none}}
  #v2deck .v2pz2 .row span{font-size:12.5px}#v2deck .v2pz2 h5{font-size:11px;white-space:nowrap;letter-spacing:.03em}#v2deck .v2pz2 .row img{height:25px}#v2deck .v2pz2 em{font-size:12px}
  .tcard.pt.tf::after{border:0!important;border-image:none!important;--fw:calc(100cqw + 2 * var(--pad,22px));background:var(--ft) center top/100% auto no-repeat,var(--fb) center bottom/100% auto no-repeat,var(--fm) center calc(var(--fw) * (var(--fr1) - var(--fe,0)) - 2px * (1 - min(1, var(--fe,0) * 1000)))/100% calc(100% - var(--fw) * (var(--fr1) + var(--fr2) - 2 * var(--fe,0)) + 4px * (1 - min(1, var(--fe,0) * 1000))) no-repeat}
  .tcard.pt.tf{overflow:visible}.tcard.pt.tf::after{top:calc(var(--fw) * var(--ftop,-.06) + 3px);bottom:calc(var(--fw) * var(--fbot,-.06) + 3px)}.tcard.pt.tf{padding-bottom:34px}.tcard.pt.tf[data-lg="6"]{--pad:30px;--ftop:-.151;--fbot:-.038}.tcard.pt.tf[data-lg="16"]{--pad:31px;--ftop:-.102;--fbot:-.03}.tcard.pt.tf[data-lg="5"]{--pad:30px;--ftop:-0.129;--fbot:-0.094;--fside:0.0207}.tcard.pt.tf[data-lg="7"]{--pad:30px;--ftop:-0.146;--fbot:-0.103;--fside:0.0549}.tcard.pt.tf[data-lg="8"]{--pad:30px;--ftop:-0.187;--fbot:-0.127;--fside:0.0906}.tcard.pt.tf[data-lg="2"]{--pad:30px;--ftop:-0.196;--fbot:-0.164;--fside:0.0789}.tcard.pt.tf[data-lg="3"]{--pad:30px;--ftop:-0.200;--fbot:-0.130;--fside:0.0370}.tcard.pt.tf[data-lg="4"]{--pad:30px;--ftop:-0.164;--fbot:-0.061;--fside:0.0987}.tcard.pt.tf[data-lg="1"]{--pad:30px;--ftop:-0.141;--fbot:-0.069;--fside:0.0588}.tcard.pt.tf[data-lg="18"]{--pad:30px;--ftop:-0.099;--fbot:-0.118;--fside:0.0768}.tcard.pt.tf[data-lg="21"]{--pad:30px;--ftop:-0.112;--fbot:-0.151;--fside:0.0814}.v2go.gold{white-space:nowrap;font-size:clamp(14px,4.6vw,20px);padding:0 6px}.v2go.gold img{height:20px}
  .tcard .lockx.st{position:absolute;left:0;right:0;top:auto;bottom:64px;height:52%;align-items:flex-end;display:flex;justify-content:center;pointer-events:none;z-index:8}
  .tcard .lockx.st .stk{position:relative;height:100%;aspect-ratio:896/1200;filter:drop-shadow(0 6px 6px rgba(0,0,0,.45))}
  .tcard .lockx.st img{position:absolute;inset:0;width:100%;height:100%}
  .lockx.st .lock{transform-origin:50% 13%;animation:lkSway 3.4s ease-in-out infinite}
  .lockx.st .bail_l{transform-origin:8% 15%}.lockx.st .bail_r{transform-origin:92% 15%}
  .lockx.st .stump_l,.lockx.st .stump_m,.lockx.st .stump_r{transform-origin:50% 100%}
  @keyframes lkSway{0%,100%{transform:rotate(-1.2deg) scaleY(1)}50%{transform:rotate(1.2deg) scaleY(1.012)}}
  #v2deck .tcard.land .lockx.st .lock{animation:lkSwing 1.5s ease-out,lkSway 3.4s ease-in-out 1.5s infinite}
  @keyframes lkSwing{0%{transform:rotate(0)}15%{transform:rotate(6deg) scaleY(1.03)}35%{transform:rotate(-4.5deg) scaleY(.98)}55%{transform:rotate(2.5deg)}75%{transform:rotate(-1deg)}100%{transform:rotate(0)}}
  .lockx.st.shake{animation:none!important}.lockx.st.shake .lock{animation:lkJig .5s}.lockx.st.shake .bail_l{animation:blJig .4s}.lockx.st.shake .bail_r{animation:brJig .4s}
  @keyframes lkJig{20%{transform:translateY(3%) rotate(-4deg)}45%{transform:translateY(-1%) rotate(3deg)}70%{transform:translateY(1%) rotate(-1.5deg)}100%{transform:rotate(0)}}
  @keyframes blJig{30%{transform:translateY(-4%) rotate(-6deg)}60%{transform:translateY(0) rotate(3deg)}}@keyframes brJig{30%{transform:translateY(-4%) rotate(6deg)}60%{transform:translateY(0) rotate(-3deg)}}
  .lockx.st .ball{position:absolute;width:15%;aspect-ratio:1;left:42.5%;top:42%;border-radius:50%;opacity:0;background:radial-gradient(circle at 35% 30%,#ff8a7a,#c8161b 45%,#6e0508);box-shadow:inset 0 0 0 2px rgba(0,0,0,.15)}
  .lockx.st .ball::after{content:'';position:absolute;inset:0;border-radius:50%;border-left:2px dashed rgba(255,240,220,.9);transform:translateX(42%)}
  .lockx.st.open .ball{animation:bFly .45s cubic-bezier(.3,.1,.6,1) forwards}
  @keyframes bFly{0%{opacity:1;transform:translate(-320%,180%) scale(.6)}100%{opacity:1;transform:translate(0,0) scale(1)}}
  .lockx.st.open .stk>*{animation-fill-mode:forwards!important}
  .lockx.st.open .bail_l{animation:blOff .9s .42s cubic-bezier(.2,.6,.4,1) forwards}.lockx.st.open .bail_r{animation:brOff .9s .42s cubic-bezier(.2,.6,.4,1) forwards}
  @keyframes blOff{to{transform:translate(-55%,-35%) rotate(-280deg);opacity:0}}@keyframes brOff{to{transform:translate(55%,-40%) rotate(300deg);opacity:0}}
  .lockx.st.open .stump_m{animation:smOff .8s .42s ease-out forwards}.lockx.st.open .stump_l{animation:slOff .8s .46s ease-out forwards}.lockx.st.open .stump_r{animation:srOff .8s .46s ease-out forwards}
  @keyframes smOff{to{transform:translateY(6%) rotate(14deg);opacity:0}}@keyframes slOff{to{transform:rotate(-38deg) translateX(-20%);opacity:0}}@keyframes srOff{to{transform:rotate(38deg) translateX(20%);opacity:0}}
  .lockx.st.open .lock{animation:lkDrop .9s .42s cubic-bezier(.5,0,.8,.6) forwards}@keyframes lkDrop{30%{transform:rotate(-18deg) scale(1.1)}100%{transform:translateY(70%) rotate(25deg) scale(.8);opacity:0}}
  .lockx.st.open .ball{animation:bFly .45s cubic-bezier(.3,.1,.6,1) forwards,bOut .6s .45s ease-in forwards}@keyframes bOut{to{opacity:0;transform:translate(260%,-60%) scale(.8)}}
  .tcard.unlocking .need{transition:opacity .4s 1.2s}.tcard.unlocking .lockx.open~.need{opacity:0}
  .tcard.unlocking{filter:none}
  .tcard.pt.locked .lockx.st{top:calc(var(--ins,9px) + var(--u) * (60 + var(--pp,270) - 8));height:calc(var(--u) * 330);bottom:auto;align-items:flex-start;z-index:3}
  .tcard.pt.locked .lockx.st .stk{filter:drop-shadow(0 10px 6px rgba(0,0,0,.55))}
  .tcard.pt.locked .lockx.st::after{content:'';position:absolute;left:50%;bottom:-2%;width:52%;height:9%;margin-left:-26%;border-radius:50%;background:radial-gradient(rgba(0,0,0,.45),transparent 70%);z-index:-1}
  .tcard.pt.locked .hero,.tcard.pt.locked .v2stk,.tcard.pt.locked .v2prz{filter:none}
  .tcard.pt.locked::before{background:linear-gradient(rgba(8,14,32,0) 28%,rgba(8,14,32,.35) 40%,rgba(8,14,32,.7) 58%,rgba(8,14,32,.85)),var(--pc) center calc(var(--u) * -60)/100% auto no-repeat,#0b1226!important;filter:saturate(.6) brightness(.85)!important}
  .v2lockp{width:100%;border-radius:14px;background:rgba(10,18,38,.94);box-shadow:0 6px 14px rgba(0,0,0,.45);border:2px solid rgba(255,215,120,.35);padding:8px 8px 7px;text-align:center;display:flex;flex-direction:column;gap:6px}
  .v2lockp .need{font-size:17px;line-height:1.15;color:#fff;text-shadow:0 2px 0 #000}.v2lockp .need b{font-weight:400;color:#ffd75a}
  .v2lockp .v2bar{flex:none;height:26px}.v2lockp .v2bar span{line-height:22px;font-size:15px}
  .v2lockp h5{margin:2px 0 0;font-weight:400;font-size:11px;color:#9fb3e0;letter-spacing:.08em}.v2lockp .row{display:flex;justify-content:space-evenly}.v2lockp .row span{display:flex;flex-direction:column;align-items:center;font-size:11.5px}.v2lockp .row img{height:26px}
  .tcard.pt.locked .ptcup{filter:drop-shadow(0 0 14px rgba(255,215,90,.9)) drop-shadow(0 6px 6px rgba(0,0,0,.5))!important}
  .tcard.pt.locked .crest .ban{visibility:hidden}.v2lockp .lnm{font-size:13px;letter-spacing:.06em;color:#ffd75a;margin-bottom:-2px}
  .tcard.pt.locked{overflow:visible}.tcard.pt.locked .lockx.st{z-index:2}.tcard.pt.locked .v2lockp{position:relative;z-index:5}
  .tcard.pt.locked .lockx.st .stk{filter:drop-shadow(0 8px 5px rgba(0,0,0,.5))}
  .tcard.pt.locked{overflow:hidden!important}
  .tcard.pt.locked .lockx.st{top:calc(var(--ins,9px) + 2%)!important;bottom:auto!important;align-items:flex-start!important;z-index:3!important}
  .tcard.pt.locked .lockx.st .stk{aspect-ratio:auto!important;width:78%;filter:drop-shadow(0 8px 8px rgba(0,0,0,.55))}
  .tcard.pt.locked .lockx.st .lock{transform-origin:50% 14.5%!important;animation:lkSway1 3.4s ease-in-out infinite!important}
  .tcard.pt.locked .lockx.st .bail_l{transform-origin:12% 14%!important}.tcard.pt.locked .lockx.st .bail_r{transform-origin:88% 14%!important}
  @keyframes lkSway1{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
  #v2deck .tcard.pt.locked.land .lockx.st .lock{animation:lkSwing1 1.5s ease-out,lkSway1 3.4s ease-in-out 1.5s infinite!important}
  @keyframes lkSwing1{15%{transform:rotate(14deg)}35%{transform:rotate(-10deg)}55%{transform:rotate(6deg)}75%{transform:rotate(-3deg)}100%{transform:rotate(0)}}
  .tcard.pt.locked .lockx.st.shake .lock{animation:lkJig1 .5s!important}@keyframes lkJig1{20%{transform:rotate(-12deg)}45%{transform:rotate(10deg)}70%{transform:rotate(-5deg)}100%{transform:rotate(0)}}
  .tcard.pt.locked .lockx.st .ball{width:17%!important;left:41.5%!important;top:30%!important}
  .tcard.pt.locked .ptcup{opacity:.9}
  .tcard.pt.locked .lockx.st::after{display:none}
  .tcard.pt.locked .lockx.st .lock{left:28%!important;right:28%!important;width:44%!important}
  .tcard.pt.locked{overflow:visible!important}
  .tcard.pt.locked .lockx.st{top:var(--lt,calc(var(--ins,9px) + var(--u) * (60 + var(--pp,270) + 280)))!important;z-index:8!important}
  .tcard.pt.locked .lockx.st .stk{aspect-ratio:768/1376!important;width:auto!important}
  .tcard.pt.locked .lockx.st .lock{left:0!important;right:0!important;width:100%!important}
  .tcard.pt.locked .crest .ban{visibility:visible!important}
  .tcard.pt.locked .need{position:relative;z-index:9}
  .tcard.pt .v2stk.lkneed{justify-content:center;min-height:38px}.v2stk.lkneed .need{font-size:15px;line-height:1.1;text-align:center;color:#fff;text-shadow:0 2px 0 #000}.v2stk.lkneed .need b{font-weight:400;color:#ffd75a;display:inline;font-size:inherit}
  #v2deck .tcard.pt{translate:0 -46px}
  .tcard.pt.locked .lockx.st{z-index:50!important}
  #v2deck .tcard.pt .v2go{font-size:7.6cqw!important;white-space:nowrap}#v2deck .tcard.pt .v2go img{height:1.4em;width:auto}#v2deck .tcard.pt .v2pz2 .row span{font-size:min(12.5px,5.3cqw)!important}#v2deck .tcard.pt .v2pz2 h5{font-size:min(11px,4.7cqw)!important}
  #v2deck .tcard.pt{flex-basis:calc(73vw - min(26px, var(--insT) * .45));translate:0 calc(-46px + min(27px, var(--insT) * .46))}
  .tcard.pt.locked .lockx.st .stk{aspect-ratio:896/1200!important;width:auto!important}
  .tcard.pt.locked .lockx.st .lock{transform-origin:50% 13%!important;animation:lkSway 3.4s ease-in-out infinite!important;left:0!important;right:0!important;width:100%!important}
  .tcard.pt.locked .lockx.st .bail_l{transform-origin:8% 15%!important}.tcard.pt.locked .lockx.st .bail_r{transform-origin:92% 15%!important}
  #v2deck .tcard.pt.locked.land .lockx.st .lock{animation:lkSwing 1.5s ease-out,lkSway 3.4s ease-in-out 1.5s infinite!important}
  .tcard.pt.locked .lockx.st.shake .lock{animation:lkJig .5s!important}
  .tcard.pt.locked .lockx.st .ball{width:15%!important;left:42.5%!important;top:42%!important}
  .tcard.pt.locked .v2prz,.tcard.pt.locked .v2stk:not(.lkneed){filter:grayscale(1) brightness(.6)!important;opacity:.75}
  .tcard .lockx.st .ext{position:absolute;left:0;right:0;top:calc(100% - 2px);height:var(--ext,0px);background:url(assets/ui/lock/stump_ext.webp) center top/100% auto repeat-y}
  .lockx.st.open .ext{animation:smOff .8s .42s ease-out forwards}
  .tcard.pt.locked .lockx.st{overflow:visible}
  #v2deck .v2rail{bottom:0!important;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 128px)!important}
  
  .tcard.pt.locked .v2prz,.tcard.pt.locked .v2stk:not(.lkneed){filter:grayscale(1) brightness(.6) blur(2.5px)!important}
  #v2deck .tcard.pt{transition:translate .35s cubic-bezier(.3,1.3,.5,1),transform .15s,filter .15s}
  .tcard .lockx.st img.padb{inset:auto;left:36.3%;top:54.6%;width:28%;height:auto;transform-origin:50% 0;scale:1.3;animation:pbBob 3.4s ease-in-out infinite}
  @keyframes pbBob{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg) translateY(1%)}}
  #v2deck .tcard.land .lockx.st img.padb{animation:pbSwing 1.5s ease-out,pbBob 3.4s ease-in-out 1.5s infinite}
  @keyframes pbSwing{15%{transform:rotate(8deg)}35%{transform:rotate(-6deg)}55%{transform:rotate(3deg)}75%{transform:rotate(-1deg)}100%{transform:rotate(0)}}
  .lockx.st.shake img.padb{animation:pbJig .5s!important}@keyframes pbJig{20%{transform:translateY(3%) rotate(-7deg)}45%{transform:translateY(-1%) rotate(6deg)}70%{transform:rotate(-2deg)}}
  .lockx.st.open img.padb{animation:lkDrop .9s .42s cubic-bezier(.5,0,.8,.6) forwards!important}
  .tcard .lockx.st .chn{position:absolute;inset:0;transform-origin:50% 12%;animation:lkSway 3.4s ease-in-out infinite}
  .tcard .lockx.st .chn img{animation:none!important}
  #v2deck .tcard.land .lockx.st .chn{animation:lkSwing 1.5s ease-out,lkSway 3.4s ease-in-out 1.5s infinite}
  .lockx.st.shake .chn{animation:lkJig .5s!important}
  .tcard.pt.locked .lockx.st.open .chn,.lockx.st.open .chn{animation:chDrop .9s .42s cubic-bezier(.5,0,.8,.6) forwards!important}
  @keyframes chDrop{25%{transform:translateY(-3%) rotate(-6deg)}100%{transform:translateY(60%) rotate(18deg);opacity:0}}
  .tcard.pt.locked .lockx.st.open .bail_l{animation:blOff .9s .42s cubic-bezier(.2,.6,.4,1) forwards!important}.tcard.pt.locked .lockx.st.open .bail_r{animation:brOff .9s .42s cubic-bezier(.2,.6,.4,1) forwards!important}
  .tcard .lockx.st .ball,.tcard.pt.locked .lockx.st .ball{width:34%!important;left:33%!important;top:36%!important;background:radial-gradient(circle at 35% 30%,#fff,#f1efe6 45%,#b9b4a6)!important;box-shadow:0 3px 6px rgba(0,0,0,.35)}
  .tcard .lockx.st .ball::after{border-left-color:rgba(60,60,70,.55)!important}
  /* clean unlock sequence */
  .tcard .lockx.st.open .stk>*,.tcard .lockx.st.open .chn,.tcard .lockx.st.open .ext{animation:none!important}
  .tcard .lockx.st.open .ball{animation:bHit .38s cubic-bezier(.35,.05,.65,1) forwards,bDrop .5s .38s ease-in forwards!important}
  @keyframes bHit{0%{opacity:1;transform:translate(-300%,60%) scale(.7)}100%{opacity:1;transform:translate(0,0) scale(1)}}
  @keyframes bDrop{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(70%,160%)}}
  .tcard .lockx.st.open .bail_l{animation:uBl .55s .38s cubic-bezier(.2,.7,.4,1) forwards!important}
  .tcard .lockx.st.open .bail_r{animation:uBr .55s .38s cubic-bezier(.2,.7,.4,1) forwards!important}
  @keyframes uBl{100%{transform:translate(-22%,-18%) rotate(-160deg);opacity:0}}@keyframes uBr{100%{transform:translate(22%,-20%) rotate(170deg);opacity:0}}
  .tcard .lockx.st.open .stump_m{transform-origin:50% 100%!important;animation:uSm .5s .38s ease-out forwards!important}
  .tcard .lockx.st.open .stump_l{transform-origin:50% 100%!important;animation:uSl .5s .42s ease-out forwards!important}
  .tcard .lockx.st.open .stump_r{transform-origin:50% 100%!important;animation:uSr .5s .42s ease-out forwards!important}
  @keyframes uSm{100%{transform:rotate(9deg);opacity:0}}@keyframes uSl{100%{transform:rotate(-12deg);opacity:0}}@keyframes uSr{100%{transform:rotate(12deg);opacity:0}}
  .tcard .lockx.st.open .ext{animation:uFade .35s .4s ease-out forwards!important}@keyframes uFade{to{opacity:0}}
  .tcard .lockx.st.open .chn{animation:uCh .55s .38s ease-in forwards!important}@keyframes uCh{100%{transform:translateY(35%);opacity:0}}
  .tcard .lockx.st.open .stk{filter:none!important}
  .tcard .lockx.st.open .chn img.padb,.lockx.st.open img.padb{animation:none!important}
  .v2pz2 .g:not(.f){flex:0 0 40%!important}.v2pz2 .g:not(.f) .row{gap:4px;justify-content:space-around}.v2pz2 .g:not(.f) .row span{font-size:11.5px;letter-spacing:-.2px}.v2pz2 .g.f .row{gap:3px}.v2pz2 .g.f .row span{font-size:11.5px;letter-spacing:-.2px}
  .tcard.pt.tf:not([data-lg="6"]):not([data-lg="16"])::before{border-radius:28px}.tcard.pt.tf::after{z-index:40!important;pointer-events:none;--cw:calc(100cqw + 2 * var(--pad,22px));--fw:calc(var(--cw) * (1 + 2 * var(--fside,0)));left:calc(var(--cw) * var(--fside,0) * -1);right:calc(var(--cw) * var(--fside,0) * -1)}
  .tcard.pt.tf[data-lg="1"]{--hl:0.1005;--hr:0.894;--ht:0.0968;--hb:0.1005}.tcard.pt.tf[data-lg="2"]{--hl:0.1883;--hr:0.8117;--ht:0.1883;--hb:0.1883}.tcard.pt.tf[data-lg="3"]{--hl:0.1107;--hr:0.8857;--ht:0.1728;--hb:0.1512}.tcard.pt.tf[data-lg="4"]{--hl:0.1392;--hr:0.9072;--ht:0.1802;--hb:0.1401}.tcard.pt.tf[data-lg="5"]{--hl:0.0844;--hr:0.9099;--ht:0.1687;--hb:0.1103}.tcard.pt.tf[data-lg="6"]{--hl:0.088;--hr:0.912;--ht:0.2442;--hb:0.1346}.tcard.pt.tf[data-lg="7"]{--hl:0.1543;--hr:0.8443;--ht:0.2;--hb:0.1571}.tcard.pt.tf[data-lg="8"]{--hl:0.1557;--hr:0.8457;--ht:0.2514;--hb:0.1729}.tcard.pt.tf[data-lg="16"]{--hl:0.0833;--hr:0.9195;--ht:0.1609;--hb:0.1106}.tcard.pt.tf[data-lg="18"]{--hl:0.0539;--hr:0.9461;--ht:0.0705;--hb:0.0539}.tcard.pt.tf[data-lg="21"]{--hl:0.0539;--hr:0.9461;--ht:0.0984;--hb:0.0756}.tcard.pt.tf::after{--tw:calc(100cqw + 2 * var(--pad,22px));--fw:calc(var(--tw) / (var(--hr) - var(--hl)));left:calc(0px - var(--fw) * var(--hl))!important;right:auto!important;width:var(--fw)!important;top:calc(0px - var(--fw) * var(--ht))!important;bottom:calc(0px - var(--fw) * var(--hb))!important;z-index:40!important;pointer-events:none}
  #v2deck .v2rail{gap:90px!important}
  .tcard.pt:not(.tf)::after{border:0!important;border-image:none!important}.tcard.pt:not(.tf)::after{inset:calc(var(--ins) - 1px);border-radius:17px;border:2.5px solid color-mix(in srgb,var(--a) 55%,#fff6d8)!important;box-shadow:0 0 0 1.5px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.22),inset 0 2px 6px rgba(255,255,255,.18);z-index:41}#v2deck .tcard.pt.foc{filter:brightness(calc(1 - .28 * var(--f,0))) drop-shadow(0 30px 22px rgba(6,26,6,.62)) drop-shadow(0 10px 8px rgba(0,0,0,.32))}
  .tcard.pt.tf::before{inset:0!important;border-radius:4px!important}
  @media (max-height:760px){.tcard.pt{padding-bottom:20px}.tcard.pt .ban.bimg{width:60%}#v2deck .v2rail{padding-top:52px!important}.tcard.pt .rib{display:none}.tcard.pt .v2tgt{font-size:12px}.tcard.pt .v2prz .row img{height:24px}#v2deck .v2rail{padding-top:6px}.tcard.pt .crest{margin-top:-16px}.tcard.pt .v2road{display:none}.tcard{gap:6px}.tcard .hero{height:104px}.tcard .crest{margin-top:-50px}.tcard .v2road{padding:3px 8px}.tcard .v2road .tx small{display:none}.tcard .v2face{width:34px;height:34px}.v2prz h5{margin:0 0 2px}.v2prz .row img{height:26px}.v2go{height:46px;font-size:20px}.tcard .crest .cup{height:72px}.mcard .post{display:none}.mcard .ico{height:64px}.mcard h4{font-size:28px}.v2rail{padding-top:48px}}`;
  document.head.appendChild(css);

  // ── overlay helpers
  const OV = {};
  function ov(id) { if (OV[id]) return OV[id]; const o = document.createElement('div'); o.id = id; o.className = 'v2o'; document.body.appendChild(o); return (OV[id] = o); }
  function closeAll() { Object.values(OV).forEach(o => o.classList.remove('show')); }
  function goHome() { closeAll(); try { closeAllScreens(); document.getElementById('overlay').classList.remove('hidden'); showNav('league'); updateMenuHUD(); } catch (e) {} }
  const topBar = (title, back) => `<div class="v2top"><button class="bk" data-v2back="${back || 'home'}">‹</button><h1>${title}</h1><span class="pill"><img src="${ART.coinS}">${fmt(career.coins)}</span><span class="pill"><img src="${ART.gemS}">${fmt(gems)}</span></div>`;
  function railDots(o) { const rail = o.querySelector('.v2rail'), dots = o.querySelector('.v2dots'); if (!rail || !dots) return;
    const n = rail.children.length; dots.innerHTML = Array.from({ length: Math.min(n, 30) }, () => '<i></i>').join('');
    const upd = () => { const w = rail.children[0] ? rail.children[0].getBoundingClientRect().width + 14 : 1, k = Math.round(rail.scrollLeft / w);
      dots.querySelectorAll('i').forEach((d, j) => d.classList.toggle('on', j === k)); };
    rail.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); upd(); }
  function scrollTo(o, idx) { const rail = o.querySelector('.v2rail'); if (!rail || !rail.children[idx]) return; const c = rail.children[idx];
    rail.scrollLeft = c.offsetLeft - (rail.clientWidth - c.clientWidth) / 2; }

  // ── 4. LEAGUE CARDS ────────────────────────────────────────────────────────────────────────────────────
  function leagueCard(i) {
    const lg = LG[i], P = PAINT(i), nx = LG[i + 1], hi = highestLeagueIdx(), cur = currentLeagueIdx();
    const won = finalWon(i), ready = finalReady(i), open = i <= hi, live = open && !won;
    const band = matchBand(Math.max(1, i)), wT = (lg.winTrophy || 1) + 1, lossT = (won || ready || i < cur) ? 0 : trophyLossFor(i);
    let pct = 0, lbl = '', cls = '';
    if (won) { pct = 100; lbl = '✓ COMPLETE'; cls = 'done'; }
    else if (ready) { pct = 100; lbl = 'FINAL READY'; cls = 'fin'; }
    else if (open && nx) { pct = Math.max(0, Math.min(1, (trophyState.count - lg.unlock) / Math.max(1, nx.unlock - lg.unlock))) * 100; lbl = `${Math.min(trophyState.count, nx.unlock)} / ${nx.unlock}`; }   /* Dec 7 sweep: never show more than the target */
    else if (nx) { lbl = `0 / ${nx.unlock}`; } else lbl = 'TOP LEAGUE';
    const R = rival(i), fr = finalReward(i), wins = nx && open && !won && !ready ? Math.ceil(Math.max(0, nx.unlock - trophyState.count) / (wT + 1)) : 0;
    let body = `<div class="v2stk"><div class="w">WIN<b>+${won || ready ? 0 : wT}🏆</b></div><div class="v2bar ${cls}"><i style="width:${pct}%"></i><span>${lbl}</span></div><div class="l">LOSS<b>${lossT ? '−' + lossT : '0'}🏆</b></div></div>
      <div class="v2prz v2pz2"><button class="v2info2" data-info="${i}">i</button><div class="g"><h5>EVERY WIN</h5><div class="row"><span><img src="${ART.coin}">${kfmt(lg.winCoins)}</span><span><img src="${ART.bag(lg.winChest || 'bronze')}">${bagNm(lg.winChest || 'bronze')}</span></div></div>${nx ? `<div class="g f"><h5>WIN THE FINAL</h5><div class="row"><span><img src="${ART.coin}">${kfmt(fr.coins)}</span><span><img src="${ART.bag(fr.bag)}">${bagNm(fr.bag)}</span><span><img src="${ART.gem || ART.gemS}">${fr.gems}</span></div></div>` : ''}</div>`;
    if (false) body += `<div class="v2road"><div class="tx">${ready ? `<b style="font-weight:400;color:#ff8a65">THE FINAL IS ON!</b><small>Beat ${esc(R.n)} to lift the ${esc(lg.name)}</small>` : `THE ROAD TO THE FINAL<small>About ${wins} more win${wins === 1 ? '' : 's'} to face ${esc(R.n)}</small>`}</div><div class="v2face" data-face="${i}"></div></div>`;
    if (won) body += `<div class="v2road"><span class="donepill">🏆 CUP WON</span><div class="tx"><small>Beat ${esc(R.n)} · no trophies lost here · play any time for coins and bags</small></div></div>`;
    const isCur = open && !won && i === cur, short = open && !ready && (career.coins || 0) < (lg.entry || 0);
    let tags = '';
    if (nx && ready) tags += `<div class="v2rv"><div class="v2face" data-face="${i}"></div><span>FINAL vs<b>${esc(R.n)}</b></span></div>`;
    // Dec 6 (Joe): the FINAL READY ribbon stuck out of the card over the rival chip; the bar, chip and button already say it
    if (won) tags += `<div class="v2stamp">CHAMPIONS</div>`;
    let foot = '';
    if (!open) { const prevPending = i === hi + 1 && LG[hi + 1] && !finalWon(hi);
      const needTx = prevPending ? `WIN THE <b>${esc(LG[hi].name)}</b> FINAL TO UNLOCK` : `WIN <b>${Math.max(0, lg.unlock - trophyState.count)}</b> MORE 🏆 TO UNLOCK`;
      body = body.replace(/<div class="v2stk">[\s\S]*?<\/div><\/div>(?=\s*<div class="v2prz)/, `<div class="v2stk lkneed"><div class="need">${needTx}</div></div>`);
      foot = lockStumps(); }
    else if (ready) foot = `<div class="v2tgt">FINAL: CHASE <b>${finalTarget(i)}</b> OFF <b>${band.balls}</b> · FREE ENTRY</div><button class="v2go red" data-final="${i}">⚔ PLAY THE FINAL</button>`;
    else foot = `${short ? `<button class="v2go gold" data-short="${i}">NEED <img src="${ART.coinS}">${fmt(lg.entry - (career.coins || 0))} MORE</button>` : `<button class="v2go" data-play="${i}">PLAY · <img src="${ART.coinS}">${fmt(lg.entry)}</button>`}`;
    return `<div data-lg="${i}" class="tcard pt${FRAMES.has(i) ? ' tf' : ''}${i === 6 ? ' nopto' : ''}${ready ? ' fready' : ''}${isCur ? ' iscur' : ''} ${open ? (won ? 'done' : 'cur') : 'locked'}" style="--a:${lg.accentColor || '#f0a21a'};--pc:url(assets/ui/leagues/lg_${i}_tall.webp)${FRAMES.has(i) ? `;--ft:url(assets/ui/frames/f${i}t.webp);--fm:url(assets/ui/frames/f${i}m.webp);--fb:url(assets/ui/frames/f${i}b.webp);--fr1:${FDIM[i][0]};--fr2:${FDIM[i][1]};--fe:${FDIM[i][2] || 0}` : ''}${({2:279,3:298,4:303,7:286,8:300,9:287,11:315,12:276,13:311,14:276,17:276,18:288,21:287,22:265,24:282,25:287,26:280,27:273})[i] ? ';--pp:' + ({2:279,3:298,4:303,7:286,8:300,9:287,11:315,12:276,13:311,14:276,17:276,18:288,21:287,22:265,24:282,25:287,26:280,27:273})[i] : ''}">${tags}<div class="hero" style="background-image:url(${P.bg || ''})"></div><div class="crest"><img class="cup" src="${P.trophy || ART.trophy}" alt=""><img class="ptcup" src="${P.trophy || ART.trophy}" alt="">${BADGES.has(i) ? `<div class="ban bimg" style="--bm:url(assets/ui/badges/lb${i}.webp)"><img src="assets/ui/badges/lb${i}.webp" alt="${esc(lg.name)}"></div>` : `<div class="ban">${esc(lg.name)}</div>`}<div class="rib">LEAGUE ${i}</div></div>
      <div class="post" style="background-image:url(${P.bg || ''})"></div>${body}${foot}</div>`;
  }


  const LK = n => `<img class="${n}" src="assets/ui/lock/${n}.webp" alt="">`;
  const lockStumps = () => `<div class="lockx st"><div class="stk">${LK('stump_l')}${LK('stump_r')}${LK('stump_m')}${LK('bail_l')}${LK('bail_r')}<div class="chn">${LK('lock')}<img class="padb" src="assets/ui/lock/padbody.webp" alt=""></div><i class="ball"></i><i class="ext"></i></div></div>`;
  function unlockFx(card, done) {
    if (!card) return done && done();
    let lx = card.querySelector('.lockx.st'); if (!lx) { card.insertAdjacentHTML('beforeend', lockStumps()); lx = card.querySelector('.lockx.st'); card.classList.add('unlocking'); }
    snd('whoosh'); setTimeout(() => { snd('stumps'); try { hapticTap(); } catch (e) {} }, 420); setTimeout(() => snd('cheer'), 900);
    lx.classList.add('open'); setTimeout(() => { lx.remove(); card.classList.remove('unlocking', 'locked'); done && done(); }, 1050);
  }
  window.v2UnlockFx = i => { const c = document.querySelector(`#v2deck .tcard[data-lg="${i}"]`); unlockFx(c); };
  // focus effect, pager, landing sounds for the league cards
  function fitLocks(o) { o.querySelectorAll('.tcard.pt.locked').forEach(c => { const lx = c.querySelector('.lockx.st'); if (!lx) return; const nd = c.querySelector('.v2stk.lkneed'); if (nd) lx.style.setProperty('--lt', (nd.offsetTop + nd.offsetHeight + 4) + 'px');
      const pg = o.querySelector('.v2pager'), sc = c.getBoundingClientRect().height / c.offsetHeight || 1; requestAnimationFrame(() => { const lt = lx.getBoundingClientRect().top, pt = pg ? pg.getBoundingClientRect().top : lt + c.offsetHeight; const h = Math.min((pt - 6 - lt) / sc, c.offsetWidth * 0.95 / (896 / 1200)); if (h > 40) lx.style.height = Math.round(h) + 'px'; lx.style.setProperty('--ext', Math.max(0, Math.round((innerHeight - lt) / sc - h + 10)) + 'px'); }); }); }
  function deckFocus(o, n) { requestAnimationFrame(() => fitLocks(o)); setTimeout(() => fitLocks(o), 400);
    const rail = o.querySelector('.v2rail'), pg = o.querySelector('.v2pager'); let last = -1, settle = 0, ready = 0;
    const upd = () => { const mid = rail.scrollLeft + rail.clientWidth / 2; let best = 0, bd = 1e9;
      [...rail.children].forEach((c, k) => { const cx = c.offsetLeft + c.offsetWidth / 2, d = Math.min(1, Math.abs(cx - mid) / (c.offsetWidth + 14)); c.style.setProperty('--f', d.toFixed(3)); c.classList.toggle('foc', d < 0.35); if (Math.abs(cx - mid) < bd) { bd = Math.abs(cx - mid); best = k; } });
      if (pg) { pg.querySelector('.pn').textContent = best + 1; pg.querySelector('.pbar i').style.width = ((best + 1) / n * 100) + '%'; }
      if (best !== last) { if (ready && last >= 0) snd('whoosh'); last = best; }
      clearTimeout(settle); settle = setTimeout(() => { const c = rail.children[best]; if (!c || !ready) return; c.classList.remove('land'); void c.offsetWidth; c.classList.add('land');
        if (c.classList.contains('locked')) snd('gloves'); else if (c.classList.contains('iscur')) snd('cheer'); }, 160); };
    rail.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); requestAnimationFrame(upd); setTimeout(() => { ready = 1; }, 700);
  }
  function deckGrid(o) {
    const n = LG.length - 1, hi = highestLeagueIdx();
    const g = document.createElement('div'); g.className = 'v2grid';
    g.innerHTML = `<div class="gin"><div class="gh">ALL LEAGUES<button data-gridx="1">✕</button></div><div class="gg">${Array.from({ length: n }, (_, k) => { const i = k + 1, P = PAINT(i), st = finalWon(i) ? 'won' : i <= hi ? 'open' : 'lock';
      return `<button class="gt ${st}" data-jump="${k}"><img src="${P.trophy || ART.trophy}"><span>${esc(LG[i].name)}</span><i>${st === 'won' ? '✓' : st === 'lock' ? '🔒' : i}</i></button>`; }).join('')}</div></div>`;
    o.appendChild(g); requestAnimationFrame(() => g.classList.add('on'));
  }
  const BALLTXT = { spin: 'turns sharply after pitching', pace: 'comes at you extra fast', swing: 'swings late in the air', slow: 'a deceptive slower ball', yorker: 'aimed right at your toes', bouncer: 'rears up off a length' };
  function deckInfo(o, i) {
    const lg = LG[i], band = matchBand(Math.max(1, i)), R = rival(i), nx = LG[i + 1], wT = (lg.winTrophy || 1) + 1, lT = trophyLossFor(i), fr = finalReward(i), b = R.ball || ['Signature ball', 'spin'];
    const sh = document.createElement('div'); sh.className = 'v2sheet';
    sh.innerHTML = `<div class="sin"><div class="gh">${esc(lg.name)}<button data-gridx="1">✕</button></div>
      <div class="ln"><span>Entry</span><b><img src="${ART.coinS}">${fmt(lg.entry)}</b></div>
      <div class="ln"><span>Your chase</span><b>${leagueTarget(lg)} off ${band.balls} balls · ${band.wickets} wkt${band.wickets === 1 ? '' : 's'}</b></div>
      <div class="ln"><span>Trophies</span><b>Win +${wT} · Lose −${lT}</b></div>
      <div class="ln"><span>Every win</span><b>${fmt(lg.winCoins)} coins + ${bagNm(lg.winChest || 'bronze')} bag</b></div>
      ${nx ? `<div class="ln"><span>Reach the Final</span><b>${nx.unlock} 🏆</b></div>
      <div class="ln"><span>The Final</span><b>Beat ${esc(R.n)} · chase ${finalTarget(i)} · free entry</b></div>
      <div class="ln"><span>${esc(b[0])}</span><b>Every 3rd ball ${BALLTXT[b[1]] || 'is special'}</b></div>
      <div class="ln"><span>Win the Final</span><b>${fmt(fr.coins)} coins · ${fr.gems} gems · ${bagNm(fr.bag)} bag · the cup</b></div>` : ''}</div>`;
    o.appendChild(sh); requestAnimationFrame(() => sh.classList.add('on'));
  }
  function openDeck(focus) {
    const o = ov('v2deck'), n = LG.length - 1;
    o.innerHTML = `<div class="bgx"></div>${topBar('LEAGUES')}<div class="v2rail">${Array.from({ length: n }, (_, k) => leagueCard(k + 1)).join('')}</div><button class="v2pager" data-pager="1"><b>LEAGUE <span class="pn">1</span> OF ${n}</b><span class="pbar"><i></i></span><em><img src="${ART.trophy}" alt="">▸</em></button>`;
    { const pills = o.querySelector('.v2top .pill'); if (pills) pills.insertAdjacentHTML('beforebegin', `<span class="pill tro">🏆 ${fmt(trophyState.count)}</span>`); }
    o.classList.add('show'); fillFaces(o); deckFocus(o, n);
    { const v = sec('v2deck'), hi = highestLeagueIdx(); if (v.seenHi && hi > v.seenHi) { const c = o.querySelector(`.tcard[data-lg="${hi}"]`); if (c) { c.classList.add('locked'); c.insertAdjacentHTML('beforeend', lockStumps()); c.classList.add('unlocking'); setTimeout(() => unlockFx(c), 900); } } v.seenHi = hi; save(); }
    { const rail = o.querySelector('.v2rail'), bg = o.querySelector('.bgx'); const setBg = () => { const w = rail.children[0] ? rail.children[0].getBoundingClientRect().width + 14 : 1, c = rail.children[Math.round(rail.scrollLeft / w)]; if (c) { bg.style.setProperty('--dk', c.style.getPropertyValue('--pc')); const r = c.getBoundingClientRect(), bh = bg.clientHeight * 1.16, sc = bh / 1376, cr = 1047 * sc; bg.style.setProperty('--bgy', Math.round(Math.max(-0.16 * bg.clientHeight, Math.min(0, r.bottom - 6 - cr))) + 'px'); bg.style.setProperty('--cw', Math.round(608 * sc) + 'px'); } };
      rail.addEventListener('scroll', () => requestAnimationFrame(setBg), { passive: true }); setTimeout(setBg, 60); }
    if (!window._v2NavHook) { window._v2NavHook = 1; const bn = document.getElementById('bottomNav'); if (bn) bn.addEventListener('click', () => { const d = document.getElementById('v2deck'); if (d) d.classList.remove('show'); }, true); }
    const f = focus != null ? focus : selectedLeagueIdx(); requestAnimationFrame(() => scrollTo(o, Math.max(0, f - 1)));
    try { showNav('league'); } catch (e) {}
    trk('v2_deck', { focus: f });
  }
  window.openLeagueDeck = openDeck;
  // the old Leagues list now opens the cards (all callers go through renderLeagueScreen)
  { const _r = window.renderLeagueScreen; window.renderLeagueScreen = function () { const r = _r.apply(this, arguments);
      try { if (!leagueScreen.classList.contains('hidden') && !window._v2NoDeck) { leagueScreen.classList.add('hidden'); openDeck(); } } catch (e) {} return r; }; }

  // ── 5. WALK-OUT + CHAMPIONS ──────────────────────────────────────────────────────────────────────────────
  function openVs(i) {
    const lg = LG[i], R = rival(i), L = curLook(), band = matchBand(Math.max(1, i)), o = ov('v2vs');
    o.innerHTML = `<div class="bgx" style="background-image:url(${PAINT(i).bg || 'assets/ui/web/hero.webp'})"></div><div class="scr">
      <div class="tag">${esc(lg.name)} · FINAL</div><h2>YOU v ${esc(R.n)}</h2><h3>${esc(R.t)}</h3>
      <div class="v2vsrow"><div class="p me"><div class="pic" data-face="me" data-fk="u"></div><b>${esc(L.name || 'YOU')}</b><small>${L.flag || ''} 🏆 ${trophyState.count}</small></div><div class="vx">VS</div>
      <div class="p riv"><div class="pic" data-face="${i}" data-fk="u"></div><b>${esc(R.n)}</b><small>${R.flag || ''} CAPTAIN</small></div></div>
      <div class="v2pan v2sig" style="margin-top:12px"><span class="ic">${{ spin: '🌀', pace: '⚡', swing: '🌊', slow: '🎈', yorker: '🎯', bouncer: '🔥' }[R.ball[1]]}</span><div><b>SIGNATURE BALL: ${esc(R.ball[0])}</b><small>Every third ball ${SIG[R.ball[1]]}. Watch for the warning.</small></div></div>
      <div class="v2pan" style="margin-top:8px;text-align:center;font-size:17px">CHASE <b style="font-weight:400;color:#FFC93A;font-size:26px">${finalTarget(i)}</b> OFF <b style="font-weight:400;color:#FFC93A;font-size:26px">${band.balls}</b> · ${band.wickets} WICKET${band.wickets === 1 ? '' : 'S'}<br><small style="font:600 12px Arial;color:#9fb3e0">Free entry. Lose and you keep your trophies. Try again any time.</small></div>
      <div style="flex:1"></div><div class="v2row2"><button class="v2go dim" data-v2back="deck">NOT YET</button><button class="v2go red" data-walk="${i}">WALK OUT</button></div></div>`;
    o.classList.add('show'); fillFaces(o); snd('whoosh'); trk('final_vs', { league: i });
  }
  function champions(i, rw) {
    const lg = LG[i], nx = LG[i + 1], o = ov('v2champ');
    o.innerHTML = `<div class="v2rays"></div><div class="scr"><div class="tag">FINAL WON</div><h2 style="font-size:42px">CHAMPIONS!</h2><h3>You beat ${esc(rival(i).n)} and lifted the ${esc(lg.name)}</h3>
      <img class="v2bigcup" src="${PAINT(i).trophy || ART.trophy}" alt="">
      <div class="v2pan"><div class="v2rw"><span><img src="${ART.coin}">+${fmt(rw.coins)}</span><span><img src="${ART.gem}">+${rw.gems}</span><span><img src="${ART.bag(rw.bag)}">${bagNm(rw.bag)} BAG</span></div></div>
      <div class="v2pan" style="margin-top:8px"><div style="text-align:center;font-size:13px;color:#9fb3e0;margin-bottom:6px">TROPHY CABINET · ${cupsWon()} / ${LG.length - 1}</div><div class="v2cab">${LG.slice(1).map((l, k) => `<i class="${finalWon(k + 1) ? 'on' : ''}" style="background-image:url(${(PAINT(k + 1).trophy) || ''})"></i>`).join('')}</div></div>
      <div style="flex:1"></div><div class="v2row2"><button class="v2go gold" data-share="${i}">📣 SHARE</button><button class="v2go" data-v2back="result">${nx ? 'NEXT LEAGUE ›' : 'CONTINUE'}</button></div></div>`;
    for (let k = 0; k < 60; k++) { const c = document.createElement('i'); c.className = 'v2conf'; c.style.left = Math.random() * 100 + '%'; c.style.background = ['#FFC93A', '#7CF29A', '#ff6b5e', '#7fd0ff', '#fff'][k % 5]; c.style.animationDuration = (2 + Math.random() * 2) + 's'; c.style.animationDelay = Math.random() * .8 + 's'; o.appendChild(c); }
    o.classList.add('show'); snd('levelup'); snd('sting4', { delay: 300 }); snd('cheer_big', { delay: 200 });
  }
  // share card: your player lifting the cup, drawn to a picture
  async function shareCard(i) {
    const lg = LG[i], c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const g = c.getContext('2d');
    const img = src => new Promise(r => { if (!src) return r(null); const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; });
    const [bg, cup, me] = await Promise.all([img(PAINT(i).bg), img(PAINT(i).trophy), renderPlayer(curLook()).catch(() => null)]);
    g.fillStyle = '#071022'; g.fillRect(0, 0, 1080, 1350);
    if (bg) { const s = Math.max(1080 / bg.width, 1350 / bg.height); g.globalAlpha = .55; g.drawImage(bg, (1080 - bg.width * s) / 2, (1350 - bg.height * s) / 2, bg.width * s, bg.height * s); g.globalAlpha = 1; }
    const gr = g.createLinearGradient(0, 700, 0, 1350); gr.addColorStop(0, 'rgba(7,16,34,0)'); gr.addColorStop(1, 'rgba(7,16,34,.95)'); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1350);
    if (me) { const h = 980, w = me.width * h / me.height; g.drawImage(me, 60, 300, w, h); }
    if (cup) { const h = 520, w = cup.width * h / cup.height; g.drawImage(cup, 1080 - w - 40, 360, w, h); }
    g.textAlign = 'center'; g.lineJoin = 'round';
    const txt = (t, y, size, col) => { g.font = `${size}px 'Lilita One', 'Arial Black', sans-serif`; g.lineWidth = size / 5; g.strokeStyle = '#050A14'; g.strokeText(t, 540, y); g.fillStyle = col; g.fillText(t, 540, y); };
    txt('CHAMPIONS!', 170, 150, '#FFC93A'); txt(lg.name, 260, 80, '#fff'); txt(`BEAT ${rival(i).n} IN THE FINAL`, 330, 46, '#cfe0ff');
    txt('FLICKY CRICKET', 1230, 70, '#FFC93A'); txt('flickycricket.com', 1300, 40, '#cfe0ff');
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .9)); const file = new File([blob], 'flicky-champions.jpg', { type: 'image/jpeg' });
    const text = `I just won the ${lg.name} in Flicky Cricket 🏆 Think you can beat ${rival(i).n}? https://flickycricket.com`;
    trk('final_share', { league: i });
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); return; } } catch (e) { return; }
    try { if (navigator.share) { await navigator.share({ text }); return; } } catch (e) { return; }
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'flicky-champions.jpg'; a.click(); } catch (e) {}
  }

  // ── 6. CHOOSE HOW TO PLAY (the Home PLAY button) ─────────────────────────────────────────────────────────
  function modeCards() {
    const li = selectedLeagueIdx(), lg = LG[li], P = PAINT(li), nx = LG[li + 1], open = (() => { try { return featureOn('compete'); } catch (e) { return true; } })();
    const ready = finalReady(li), m4 = Math.min(4, matches());
    const lockNow = (txt) => `<div class="now"><b style="font-weight:400;font-size:18px">🔒 ${txt}</b><div class="v2bar" style="flex:none;height:22px"><i style="width:${m4 / 4 * 100}%"></i><span style="line-height:18px;font-size:13px">${m4} / 4 MATCHES</span></div></div>`;
    const cards = [
      { k: 'league', a: lg.accentColor || '#f0a21a', h: `<img class="ico" src="${P.trophy || ART.trophy}"><h4>LEAGUES</h4><div class="sub">${LG.length - 1} CUPS · 120+ GROUNDS</div><div class="post" style="background-image:url(${P.bg || ''})"></div>
        <div class="now"><small>YOU'RE IN</small><b style="font-weight:400;font-size:22px">${esc(lg.name)}</b>${nx ? `<div class="v2bar" style="flex:none"><i style="width:${ready ? 100 : Math.max(0, Math.min(1, (trophyState.count - lg.unlock) / Math.max(1, nx.unlock - lg.unlock))) * 100}%"></i><span>${ready ? '⚔ FINAL READY' : trophyState.count + ' / ' + nx.unlock}</span></div>` : ''}</div>
        ${ready ? `<button class="v2go red" data-final="${li}">⚔ PLAY THE FINAL</button>` : `<button class="v2go" data-play="${li}">PLAY · <img src="${ART.coinS}">${fmt(lg.entry)}</button>`}<button class="v2go dim" data-deck="1" style="height:42px;font-size:17px">VIEW ALL LEAGUES</button>` },
      { k: 'duel', a: '#e0352b', lock: !open, h: `<img class="ico" src="assets/ui/icon_duel.webp"><h4>DUELS</h4><div class="sub">LIVE 1V1 · SAME BALLS · WINNER TAKES THE POT</div><div class="post" style="background-image:url(assets/ui/ev_duels.webp);background-position:center 30%"></div>
        ${open ? `<div class="now">Face a real player's innings, ball for ball.<small>Win trophies for your duel tables</small></div><button class="v2go" data-mode="duel">DUEL</button>` : lockNow('UNLOCKS AFTER 4 MATCHES')}` },
      { k: 'cup', a: '#8A5CF6', lock: !open, h: `<img class="ico" src="assets/ui/cup_trophy.webp"><h4>THE CUP</h4><div class="sub">32 PLAYERS · KNOCKOUT · WEEKENDS</div><div class="post" style="background-image:url(assets/ui/cup_bg.webp)"></div>
        ${open ? `<div class="now">Win and go on. Lose and you're out.<small>5 rounds to the trophy</small></div><button class="v2go" data-mode="cup">ENTER THE CUP</button>` : lockNow('UNLOCKS AFTER 4 MATCHES')}` },
      { k: 'daily', a: '#2BB3A0', h: `<span class="ico e">📅</span><h4>DAILY</h4><div class="sub">ONE CHASE · THE SAME FOR EVERYONE TODAY</div><div class="post" style="background-image:url(${PAINT(Math.max(1, li)).bg || ''});background-position:center 60%"></div>
        <div class="now">Beat today's chase and share your score.<small>New chase at midnight</small></div><button class="v2go" data-mode="challenge">PLAY TODAY'S CHASE</button>` },
      { k: 'nets', a: '#3b82f6', h: `<span class="ico e">🏏</span><h4>NETS</h4><div class="sub">FREE PRACTICE · NO ENTRY</div><div class="post" style="background-image:url(${P.bg || ''});filter:saturate(.7)"></div>
        <div class="now">Hit as many as you like. No trophies, no pressure.<small>Great for learning your timing</small></div><button class="v2go dim" data-mode="nets">PRACTISE</button>` },
      { k: 'friends', a: '#22a050', h: `<span class="ico e">🤝</span><h4>FRIENDS</h4><div class="sub">CHALLENGE A MATE · BOTH GET REWARDS</div><div class="post" style="background-image:url(assets/ui/web/hero.webp)"></div>
        <div class="now">Send your best innings to a mate and see if they can beat it.<small>Your invite code gives you both a bag</small></div><button class="v2go" data-mode="friends">CHALLENGE A FRIEND</button>` }];
    return cards;
  }
  function openModes() {
    const o = ov('v2modes'), C = modeCards();
    o.innerHTML = `<div class="bgx"></div>${topBar('CHOOSE HOW TO PLAY')}<div class="v2rail">${C.map(c => `<div class="mcard ${c.lock ? 'locked' : ''}" style="--a:${c.a}">${c.h}</div>`).join('')}</div><div class="v2dots"></div>`;
    o.classList.add('show'); railDots(o); requestAnimationFrame(() => scrollTo(o, 0)); trk('v2_modes', {});
  }
  window.openModeDeck = openModes;
  function runMode(k) {
    closeAll();
    if (k === 'nets') { try { playNets(); } catch (e) {} return; }
    if (k === 'friends') { goHome(); try { Mates.render(); document.getElementById('matesPanel').classList.add('show'); } catch (e) {} return; }
    try { goHome(); playMode(k); } catch (e) {}
  }

  // ── click wiring ─────────────────────────────────────────────────────────────────────────────────────────
  document.addEventListener('click', e => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const inV2 = t.closest('.v2o'); if (!inV2) return;
    let b;
    if ((b = t.closest('[data-v2back]'))) { tap(); const w = b.dataset.v2back; if (w === 'deck') { closeAll(); openDeck(); } else if (w === 'result') { closeAll(); } else goHome(); return; }
    if ((b = t.closest('[data-gridx]'))) { tap(); const w = b.closest('.v2grid,.v2sheet'); if (w) w.remove(); return; }
    if ((b = t.closest('[data-jump]'))) { tap(); const d = b.closest('.v2o'), w = b.closest('.v2grid'); if (w) w.remove(); const rail = d.querySelector('.v2rail'), c = rail.children[+b.dataset.jump]; if (c) rail.scrollTo({ left: c.offsetLeft - (rail.clientWidth - c.clientWidth) / 2, behavior: 'smooth' }); return; }
    if ((b = t.closest('[data-pager]'))) { tap(); deckGrid(b.closest('.v2o')); return; }
    if ((b = t.closest('[data-info]'))) { tap(); deckInfo(b.closest('.v2o'), +b.dataset.info); return; }
    if ((b = t.closest('[data-short]'))) { tap(); closeAll(); try { const sb = document.getElementById('shopNavBtn'); if (sb) sb.click(); } catch (e) {} return; }
    if ((b = t.closest('.tcard.locked'))) { const lx = b.querySelector('.lockx'), nd = b.querySelector('.need'); [lx, nd].forEach(el => { if (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); } }); snd('gloves'); try { hapticTap(); } catch (e) {} return; }
    if ((b = t.closest('[data-play]'))) { tap(); const i = +b.dataset.play; closeAll(); window._v2NoDeck = true; try { playLeague(i); } finally { window._v2NoDeck = false; } return; }
    if ((b = t.closest('[data-final]'))) { tap(); openVs(+b.dataset.final); return; }
    if ((b = t.closest('[data-walk]'))) { tap(); playFinal(+b.dataset.walk); return; }
    if ((b = t.closest('[data-deck]'))) { tap(); closeAll(); openDeck(); return; }
    if ((b = t.closest('[data-mode]'))) { tap(); runMode(b.dataset.mode); return; }
    if ((b = t.closest('[data-share]'))) { tap(); shareCard(+b.dataset.share); return; }
    if ((b = t.closest('[data-album]'))) { tap(); albumNav(b.dataset.album); return; }
    if ((b = t.closest('[data-swap]'))) { tap(); albumSwap(b.dataset.swap); return; }
    if ((b = t.closest('[data-claimpage]'))) { tap(); albumClaim(+b.dataset.claimpage); return; }
  }, true);
  // Home PLAY → Choose how to play (the app); the web taster keeps one tap to play
  window.addEventListener('click', e => { const t = e.target && e.target.closest && e.target.closest('#startBtn'); if (!t || TEASER) return;
    if (matches() < 1) return;   // the very first match goes straight in
    // Nov 27 (Joe): PLAY goes straight to your league match; other modes live on the MODES screen
    e.stopImmediatePropagation(); e.preventDefault(); tap(); const li = selectedLeagueIdx();
    if (finalReady(li)) { openVs(li); return; } closeAll(); window._v2NoDeck = true; try { playLeague(li); } finally { window._v2NoDeck = false; } }, true);
  // the home league card opens the league cards
  window.addEventListener('click', e => { const t = e.target && e.target.closest && e.target.closest('#homeLeagueCard'); if (!t || TEASER) return;
    e.stopImmediatePropagation(); e.preventDefault(); tap(); openDeck(); }, true);

  // ── 7. HOME: Pass bar, badges, final-ready state, streak flame, staged reveals ───────────────────────────
  const home = document.getElementById('overlay');
  const passB = document.createElement('div'); passB.id = 'v2pass'; passB.innerHTML = '<span class="tg">⭐ FLICKY PASS</span><span class="bar"><i></i><b></b></span><span class="nx"><img alt=""><span>NEXT</span></span>';
  const evB = document.createElement('div'); evB.id = 'v2evB'; evB.className = 'v2badge';
  const alB = document.createElement('div'); alB.id = 'v2alB'; alB.className = 'v2badge';
  const flame = document.createElement('div'); flame.id = 'v2flame';
  if (home) [passB, evB, alB, flame].forEach(x => home.appendChild(x));
  passB.addEventListener('click', e => { e.stopPropagation(); tap(); try { renderPass(); document.getElementById('passPanel').classList.add('show'); } catch (err) {} });
  evB.addEventListener('click', e => { e.stopPropagation(); tap(); openSixes(); });
  alB.addEventListener('click', e => { e.stopPropagation(); tap(); openAlbum(); });
  function passNext() { try { const t = passTier(), P = GAME_CONFIG.season.pass; if (t >= P.tiers) return null; return passReward(t + 1, false); } catch (e) { return null; } }
  function rwIcon(r) { if (!r) return ART.trophy; if (r.bag) return ART.bag(r.bag); if (r.gems) return ART.gemS; return ART.coinS; }
  function layoutHome() {
    try {
      const top = document.querySelector('#overlay .menuTopBar, #menuTopBar, #homeTop') ; const logoB = Math.round(Math.min(190, innerHeight * 0.225));
      passB.style.top = logoB + 'px'; const showA = alB.classList.contains('on'); alB.style.top = (logoB + 56) + 'px'; evB.style.top = (logoB + (showA ? 140 : 56)) + 'px'; flame.style.top = (logoB + 56) + 'px';
    } catch (e) {}
  }
  function paintHome() {
    if (!home || home.classList.contains('hidden')) return;
    const m = matches();
    // Pass (from match 5)
    const showPass = !TEASER && m >= 5; passB.classList.toggle('on', showPass);
    if (showPass) { try { const P = GAME_CONFIG.season.pass, xp = passState().xp, t = passTier(); const inT = t >= P.tiers ? 1 : (xp % P.xpPerTier) / P.xpPerTier;
      passB.querySelector('.bar i').style.width = (inT * 100) + '%'; passB.querySelector('.bar b').textContent = t >= P.tiers ? 'MAXED' : `TIER ${t} · ${Math.round(inT * 100)}%`;
      passB.querySelector('.nx img').src = rwIcon(passNext()); } catch (e) {} }
    // Event badge
    const sw = sixesOn(), ae = (() => { try { return activeEvent(); } catch (e) { return null; } })();
    if (!TEASER && m >= 3 && (sw || ae)) { evB.classList.add('on'); evB.innerHTML = sw ? `<span class="e">💥</span>SIXES<br>WEEKEND<small>${sixesLeft()}</small>` : `<span class="e">🎄</span>${esc(ae.name.split(' ')[0])}<br>EVENT<small>ON NOW</small>`;
      evB.onclick = sw ? null : (ev => { ev.stopPropagation(); tap(); document.getElementById('eventsNavBtn').click(); }); } else evB.classList.remove('on');
    // Album badge (from match 10)
    const showAl = !TEASER && m >= 10; alB.classList.toggle('on', showAl);
    if (showAl) { const a = A(), li = Math.max(1, selectedLeagueIdx()), pg = page(li), have = pg.filter(s => a.have[s.id]).length, nw = a.fresh || 0;
      alB.innerHTML = `<span class="e"><img alt="" src="assets/ui/art/album.webp" style="width:1.6em;height:1.6em;object-fit:contain;vertical-align:middle"></span>ALBUM<br>${have} / ${pg.length}${nw ? `<small>+${nw} NEW</small>` : '<small>COLLECT</small>'}${nw ? `<span class="v2dot">${nw}</span>` : ''}`;
      if (!a.intro && !busyMoment()) { a.intro = 1; a.have = a.have || {}; save(); setTimeout(() => albumGift(), 900); } }
    layoutHome();
    // streak flame
    try { const n = sec('streak').current || 0; flame.classList.toggle('on', n >= 3); if (n >= 3) flame.textContent = `🔥 ${n} WIN STREAK`; } catch (e) { flame.classList.remove('on'); }
    // final-ready / road text on the home league card
    try { const li = currentLeagueIdx(), fill = document.getElementById('homeRoadFill'), txt = document.getElementById('homeRoadTxt');
      if (finalReady(li) && fill && txt) { fill.style.width = '100%'; fill.style.background = 'linear-gradient(#ff8a65,#e0352b)'; txt.textContent = '⚔ FINAL'; }
      else if (fill) fill.style.background = ''; } catch (e) {}
    // hide the old mode chips (the PLAY button now opens the mode cards)
    if (!TEASER) { const mc = document.getElementById('modeChips'); if (mc) mc.style.display = 'none'; try { localStorage.setItem('flickyPlayMode', 'league'); } catch (e) {} }
    // first Final: tell them once
    if (window._finalJustReady != null) { const i = window._finalJustReady; window._finalJustReady = null; setTimeout(() => { try { showMessage(`⚔ THE ${LG[i].name} FINAL IS ON!`, '#ff8a65', 2800); snd('horn'); } catch (e) {} }, 1600); }
  }
  flickyPulse(paintHome, 1200); setTimeout(paintHome, 300);
  window.v2PaintHome = paintHome;

  // nothing else pops up during a big moment (Finals, unlocks, packs)
  function busyMoment() { return (window._v2Quiet || 0) > Date.now() || !!document.querySelector('.v2o.show, #rdUnlock.show, #nkWow.show, #tzCard.show'); }
  window.v2BusyMoment = busyMoment;
  setTimeout(() => { try { ['maybeOfferCode', 'ask'].forEach(k => { const f = Mates[k]; if (typeof f !== 'function') return; Mates[k] = function () { if (busyMoment()) return; return f.apply(this, arguments); }; }); } catch (e) {} }, 0);

  // ── 8. TROPHY CABINET in the Profile (appears after your first Final) ────────────────────────────────────
  { const _rs = window.renderStatsScreen; if (typeof _rs === 'function') window.renderStatsScreen = function () { const r = _rs.apply(this, arguments);
      try { if (cupsWon() || matches() >= 1) { const body = document.getElementById('statsBody'); let el = document.getElementById('v2cabS'); if (!el) { el = document.createElement('div'); el.id = 'v2cabS'; body.insertBefore(el, body.firstChild); }
        el.innerHTML = `<div style="margin:4px 0 10px;padding:10px;border-radius:16px;border:3px solid #050A14;background:#14203a;font-family:'Lilita One',sans-serif;color:#fff"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><span>🏆 TROPHY CABINET</span><span style="color:#FFC93A">${cupsWon()} / ${LG.length - 1}</span></div>
          <div class="v2cab">${LG.slice(1).map((l, k) => `<i class="${finalWon(k + 1) ? 'on' : ''}" title="${esc(l.name)}" style="background-image:url(${PAINT(k + 1).trophy || ''})"></i>`).join('')}</div></div>`; } } catch (e) {} return r; }; }

  // ── 9. STICKER ALBUM ─────────────────────────────────────────────────────────────────────────────────────
  const KIT = (() => { try { return Object.keys(EQUIP_ART); } catch (e) { return []; } })();
  function A() { const a = sec('album'); a.have = a.have || {}; a.claimed = a.claimed || {}; return a; }
  const _pages = {};
  function page(li) {   // 9 stickers per league: its grounds, kit from that league, the cup
    if (_pages[li]) return _pages[li];
    const lg = LG[li], out = [];
    (lg.scenes || []).slice(0, 6).forEach(k => out.push({ id: `g${li}_${k}`, kind: 'g', name: (() => { try { return sceneName(k); } catch (e) { return k.toUpperCase(); } })(), img: (typeof RESULT_ART !== 'undefined' && RESULT_ART[k]) || PAINT(li).bg }));
    let n = 0; while (out.length < 8 && KIT.length && n < 200) { const id = KIT[(li * 5 + n * 7) % KIT.length]; n++; if (out.some(s => s.id === 'k' + li + '_' + id)) continue;
      const nm = (() => { try { const it = (typeof equipItemById === 'function') ? equipItemById(id) : null; return it ? it.name : id.split('_').slice(1).join(' ').toUpperCase(); } catch (e) { return id.toUpperCase(); } })(); if (out.some(s => s.name === nm)) continue;
      out.push({ id: `k${li}_${id}`, kind: 'k', name: (() => { try { const it = (typeof equipItemById === 'function') ? equipItemById(id) : null; return it ? it.name : id.split('_').slice(1).join(' ').toUpperCase(); } catch (e) { return id.toUpperCase(); } })(), img: EQUIP_ART[id] }); }
    out.push({ id: `c${li}`, kind: 'c', name: lg.name, img: PAINT(li).trophy, gold: 1 });
    return (_pages[li] = out);
  }
  function dropStickers(n, li, why) {   // n stickers, mostly from the given league's page
    const a = A(), got = []; li = Math.max(1, li || selectedLeagueIdx());
    for (let k = 0; k < n; k++) { const L = Math.random() < .75 ? li : Math.max(1, Math.floor(1 + Math.random() * Math.max(1, highestLeagueIdx())));
      const pg = page(L).filter(s => !s.gold || Math.random() < .12); const s = pg[Math.floor(Math.random() * pg.length)]; if (!s) continue;
      const isNew = !a.have[s.id]; a.have[s.id] = (a.have[s.id] || 0) + 1; if (isNew) a.fresh = (a.fresh || 0) + 1; got.push(Object.assign({ isNew, li: L }, s)); }
    save(); trk('album_drop', { n: got.length, why }); return got;
  }
  function stickerHTML(s, have, cls, k) {
    const miss = !have, tilt = k == null ? 0 : [-2.5, 1.5, -1, 2, -2, 1, -1.5, 2.5, -1][k % 9];
    return `<div class="stk3 ${s.kind === 'g' ? '' : 'k'} ${miss ? 'miss' : ''}${s.gold ? ' gold' : ''} ${cls || ''}" style="background-image:url(${s.img || ''});--tl:${miss ? 0 : tilt}deg${miss && s.gold ? ';border-color:#d4a017' : ''}">${s.gold ? '<b class="star">★</b>' : ''}${have > 1 ? `<b class="dup">×${have}</b>` : ''}${miss && k != null ? `<i class="num">${k + 1}</i>` : ''}<span>${miss ? (s.gold ? 'GOLD' : '') : esc(s.name)}</span></div>`;
  }
  const acss = document.createElement('style');
  acss.textContent = `.v2alb{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%}
  .stk3{position:relative;aspect-ratio:.8;border-radius:12px;border:3px solid #050A14;background:#0a1226 center/cover;box-shadow:0 3px 0 #050A14;overflow:hidden}
  .stk3.k{background-size:68%;background-repeat:no-repeat;background-color:#24365c}
  .stk3 span{position:absolute;left:0;right:0;bottom:0;padding:3px 2px;background:rgba(5,10,20,.82);font-size:10px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .stk3.miss{filter:grayscale(1) brightness(.22)}.stk3 .star{position:absolute;top:3px;left:4px;font-size:12px}
  .stk3 .dup{position:absolute;top:3px;right:4px;padding:0 5px;border-radius:7px;background:#3b82f6;border:2px solid #050A14;font-weight:400;font-size:11px}
  .stk3.pop{animation:v2pop .6s cubic-bezier(.3,1.6,.5,1) both}
  #v2album .scr,#v2pack .scr,#v2six .scr{position:relative;height:calc(100% - 60px);overflow:auto;display:flex;flex-direction:column;align-items:center;gap:8px;padding:6px 14px calc(env(safe-area-inset-bottom,0px) + 18px);box-sizing:border-box}
  .v2pgnav{display:flex;align-items:center;gap:8px;width:100%}.v2pgnav button{width:44px;height:44px;border-radius:12px;border:3px solid #050A14;background:#24365c;color:#fff;font:24px 'Lilita One',sans-serif}
  .v2pgnav .mid{flex:1;text-align:center}.v2pgnav .mid b{display:block;font-weight:400;font-size:20px}.v2pgnav .mid small{font-size:12px;color:#9fb3e0}
  .v2fan{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;width:100%;margin:10px 0}.v2fan .stk3{width:100%}
  .v2fan .tagn{position:absolute;top:4px;left:50%;transform:translateX(-50%);padding:1px 7px;border-radius:8px;border:2px solid #050A14;background:#ff4d4d;font-size:11px;z-index:2}
  .v2ms{position:relative;width:100%;height:16px;border-radius:8px;background:#050A14;margin:28px 0 34px}
  .v2ms>i{position:absolute;inset:0 auto 0 0;border-radius:8px;background:linear-gradient(#ffd75a,#f0a21a)}
  .v2ms em{position:absolute;top:-24px;transform:translateX(-50%);width:42px;height:42px;border-radius:10px;border:3px solid #050A14;background:#24365c center/78% no-repeat;font-style:normal}
  .v2ms em.got{background-color:#2f7a3c}.v2ms em span{position:absolute;top:44px;left:50%;transform:translateX(-50%);font-size:11px;color:#9fb3e0;white-space:nowrap}`;
  document.head.appendChild(acss);
  let alPage = null;
  function openAlbum(li) {
    const a = A(); a.fresh = 0; save(); alPage = li || alPage || Math.max(1, selectedLeagueIdx());
    const hi = Math.max(1, highestLeagueIdx()), pg = page(alPage), have = pg.filter(s => a.have[s.id]).length, done = have === pg.length, claimed = a.claimed[alPage];
    const dupes = Object.values(a.have).reduce((t, v) => t + Math.max(0, v - 1), 0), missing = pg.filter(s => !a.have[s.id]);
    const o = ov('v2album'), acc = LG[alPage].accentColor || '#2457D6', gemsR = 40 + alPage * 5, canSwap = dupes >= 5 && missing.length && alPage <= hi;
    o.innerHTML = `<div class="bgx"></div>${topBar('ALBUM')}<div class="scr">
      <div class="alBook" style="--acc:${acc};--pg:url(assets/ui/leagues/lg_${alPage}_bg.webp)">
        <div class="v2pgnav"><button data-album="prev" ${alPage <= 1 ? 'disabled' : ''}>‹</button><div class="mid"><img class="alBadge" alt="${esc(LG[alPage].name)}" src="assets/ui/badges/lb${alPage}.webp"><small>PAGE ${alPage} / ${LG.length - 1}${alPage > hi ? ' · 🔒 LOCKED' : ''}</small></div><button data-album="next" ${alPage >= LG.length - 1 ? 'disabled' : ''}>›</button></div>
        <div class="v2alb">${pg.map((s, k) => stickerHTML(s, a.have[s.id] || 0, a.have[s.id] && !(a.seen || {})[s.id] ? 'slap' : '', k)).join('')}</div></div>
      <div class="alRew${done && !claimed ? ' ready' : ''}${claimed ? ' got' : ''}"><div class="t"><b>${claimed ? 'PAGE COMPLETE ✓' : 'FINISH THE PAGE'}</b><span class="bar"><i style="width:${have / pg.length * 100}%"></i><em>${have} / ${pg.length}</em></span></div>
        <div class="pz"><img alt="" src="${ART.bag('gold')}"><span>+</span><span class="g"><img alt="" src="${ART.gem || ART.gemS}"><em>${gemsR}</em></span><span>+</span><img class="pzPk" alt="" src="assets/ui/art/pack_mini_blue.webp"></div>
        ${done && !claimed ? `<button class="v2go gold alClaim" data-claimpage="${alPage}">CLAIM</button>` : ''}</div>
      <button class="alSwap${canSwap ? ' on' : ''}" ${canSwap ? `data-swap="${alPage}"` : 'disabled'}><span class="ic"><img alt="" src="assets/ui/art/pack_mini_gold.webp"></span><span class="tx">SWAP 5 DUPLICATES<small>${dupes} / 5 · FOR A STICKER YOU NEED</small></span></button></div>`;
    { a.seen = a.seen || {}; let n = 0; o.querySelectorAll('.stk3.slap').forEach(el => { el.style.animationDelay = (0.25 + n++ * 0.18) + 's'; }); pg.forEach(s2 => { if (a.have[s2.id]) a.seen[s2.id] = 1; }); save(); if (n) setTimeout(() => { try { snd('sparkle'); } catch (e) {} }, 300); }
    o.classList.add('show'); trk('album_open', { page: alPage });
    requestAnimationFrame(() => { try { const bk = o.querySelector('.alBook'), cp = o.querySelector('.alCup'), d = {"1":[233,399],"2":[246,408],"3":[202,426],"4":[171,432],"5":[232,400],"6":[205,399],"7":[175,414],"8":[197,429],"9":[192,415],"10":[280,399],"11":[222,444],"12":[233,405],"13":[211,440],"14":[234,405],"15":[219,399],"16":[287,399],"17":[231,404],"18":[204,417],"19":[195,398],"20":[213,399],"21":[209,415],"22":[229,394],"23":[207,399],"24":[218,411],"25":[203,416],"26":[226,408],"27":[195,402]}[alPage] || [220, 405]; if (!bk || !cp) return; const k = bk.clientWidth / 768; cp.style.width = (d[0] * k) + 'px'; cp.style.top = (74 + d[1] * k) + 'px'; cp.style.transform = 'translate(-50%,-100%)'; } catch (e) {} });
  }
  window.openFlickyAlbum = openAlbum; window.v2AlbumPage = page;
  // Nov 29 (Joe): stickers you can buy, and a gold sticker on the Pass
  window.albumGive = function (kind, n) { const a = A(), li = Math.max(1, selectedLeagueIdx());
    if (kind === 'pack') { const got = dropStickers(n || 5, li, 'shop'); setTimeout(() => showPack(got, arguments[2] || 'STICKER PACK'), 200); return `${got.length} STICKERS`; }
    let want = kind === 'gold' ? page(li).filter(s => s.gold && !a.have[s.id]) : page(li).filter(s => !a.have[s.id]);
    if (!want.length && kind === 'gold') for (let L = 1; L <= Math.max(1, highestLeagueIdx()) && !want.length; L++) want = page(L).filter(s => s.gold && !a.have[s.id]);
    if (!want.length) { gems += 50; try { saveEquipmentState(); } catch (e) {} return '50 GEMS (PAGE ALREADY FULL)'; }
    const s = want[Math.floor(Math.random() * want.length)]; a.have[s.id] = 1; a.fresh = (a.fresh || 0) + 1; save(); trk('album_drop', { n: 1, why: kind });
    setTimeout(() => showFinish(Object.assign({ isNew: true, li: s.li || li }, s), kind === 'gold' ? 'GOLD STICKER' : 'PAGE FINISHER'), 200); return kind === 'gold' ? 'GOLD STICKER' : 'STICKER'; };
  window.albumMissing = () => { const a = A(), pg = page(Math.max(1, selectedLeagueIdx())); return pg.filter(s => !a.have[s.id]).length; };
  function albumNav(d) { alPage = Math.max(1, Math.min(LG.length - 1, alPage + (d === 'next' ? 1 : -1))); openAlbum(alPage); }
  function albumSwap(li) { li = +li; const a = A(); const miss = page(li).filter(s => !a.have[s.id]); if (!miss.length) return;
    let need = 5; for (const k of Object.keys(a.have)) { while (a.have[k] > 1 && need > 0) { a.have[k]--; need--; } if (!need) break; }
    if (need) return; const s = miss.find(x => !x.gold) || miss[0]; a.have[s.id] = 1; save(); snd('card'); trk('album_swap', { page: li }); showPack([Object.assign({ isNew: true }, s)], 'SWAPPED IN'); }
  function albumClaim(li) { const a = A(); if (a.claimed[li]) return; a.claimed[li] = Date.now(); save(); const lbl = grantReward({ bag: 'gold', gems: 40 + li * 5 }); snd('levelup'); try { showMessage('PAGE COMPLETE! ' + lbl, '#FFC93A', 2600); } catch (e) {} trk('album_page', { page: li }); openAlbum(li); }
  function showPack(got, title) {
    // Dec 2 (Joe): pack opening with feel. On the clubhouse table: swipe across the top of the pack to rip the foil
    // (or just tap), the torn strip comes away cleanly, then each sticker slides out face down and flips over, big, one at
    // a time (NEW!/SWAP, its name, gold ones shimmer). Then the album page, with confetti. SKIP jumps to the page.
    if (!got || !got.length) return; const o = ov('v2pack'), a = A(), li = got[0].li || selectedLeagueIdx(), pg = page(li), acc = LG[li].accentColor || '#2457D6';
    const have = pg.filter(x => a.have[x.id]).length, left = pg.length - have, ids = got.filter(x => (x.li || li) === li).map(x => x.id), nNew = got.filter(x => x.isNew).length;
    const PK = n => `assets/ui/pack/${n}.webp`;
    const summary = () => { o.innerHTML = `<div class="scr pfScr pkSum" style="justify-content:center;--acc:${acc}"><div class="pfGlow"></div>
      <div class="pfTag">${esc(title || 'STICKER PACK')}</div><h2 class="pfH">${got.length} STICKER${got.length > 1 ? 'S' : ''}!</h2>
      <div class="pkFan">${got.map((s, k) => `<div class="pkOne" style="--d:${k * .12}s;--r:${(k - (got.length - 1) / 2) * 7}deg">${stickerHTML(s, 1, 'pfFly')}<b class="tagn${s.isNew ? '' : ' sw'}">${s.isNew ? 'NEW!' : 'SWAP'}</b></div>`).join('')}</div>
      <div class="pfPage" style="--pg:url(assets/ui/leagues/lg_${li}_bg.webp)"><div class="pfHd"><img alt="" src="assets/ui/badges/lb${li}.webp"></div>
        <div class="pfGrid">${pg.map((x, k) => a.have[x.id] ? `<i class="pfSlot ${ids.includes(x.id) ? 'land' : 'got'}${x.kind === 'g' ? '' : ' k'}" style="background-image:url(${x.img || ''})"></i>` : `<i class="pfSlot miss${x.gold ? ' g' : ''}"><em>${k + 1}</em></i>`).join('')}</div></div>
      <div class="pkLine">${left ? `<b>${left} TO GO</b> <span>ON YOUR</span> <span data-noi18n>${esc(String(LG[li].name).toUpperCase())}</span> <span>PAGE</span>` : '<b>PAGE COMPLETE!</b> CLAIM IT IN YOUR ALBUM'}${nNew < got.length ? ` · ${got.length - nNew} SWAP${got.length - nNew > 1 ? 'S' : ''}` : ''}</div>
      <button class="v2go gold pfGo" data-v2back="result">CONTINUE</button><button class="pfLater" data-album="open">VIEW ALBUM ›</button>
      <button class="pfX" data-v2back="result" aria-label="Close">✕</button></div>`; snd('sparkle'); confetti(); };
    const confetti = () => { const sc = o.querySelector('.scr'); if (!sc) return; let h = '';
      for (let k = 0; k < 26; k++) h += `<img class="pkCf" alt="" src="${PK('pk_conf' + (k % 13))}" style="left:${Math.random() * 96}%;--dx:${(Math.random() * 80 - 40).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;animation-delay:${(Math.random() * .6).toFixed(2)}s;animation-duration:${(1.8 + Math.random() * 1.2).toFixed(2)}s">`;
      sc.insertAdjacentHTML('beforeend', `<div class="pkCfL">${h}</div>`); setTimeout(() => { const l = o.querySelector('.pkCfL'); if (l) l.remove(); }, 3600); };
    if (got.length < 2 || title === 'SWAPPED IN') { summary(); o.classList.add('show'); return; }
    const T_ = String(title || ''), gold = /GOLD|FINISHER/.test(T_), myth = /MYTHIC/.test(T_), surp = /SURPRISE/.test(T_);
    const body = `assets/ui/art/${myth ? 'pack_v_mythic' : surp ? 'pack_v_red' : gold ? 'pack_gold' : 'pack_blue'}.webp`;   // blue and gold have the logo painted on (Dec 2)
    if (myth && window._mythPending) { const m = window._mythPending; window._mythPending = null; got = [{ id: 'myth_' + m.id, name: m.name, img: m.img, kind: 'k', gold: 1, isNew: true }].concat(got); }
    let i = -1, phase = 'pack', busy = false, ripAt = 0;
    const card = x => `<div class="pkCard${x.gold ? ' gold' : ''}"><div class="pkFlip"><div class="pkF">${stickerHTML(x, 1, '')}${x.gold ? '<i class="pkShine"></i>' : ''}<b class="tagn${x.isNew ? '' : ' sw'}">${x.isNew ? 'NEW!' : 'SWAP'}</b></div><img class="pkB" alt="" src="${PK('pk_back')}"></div></div>`;
    o.innerHTML = `<div class="scr pkStage" style="--acc:${acc}">${/ALBUM IS OPEN/.test(T_) ? '<img class="pkAlb" alt="" src="assets/ui/art/album_open.webp">' : ''}<div class="pfTag">${esc(title || 'STICKER PACK')}</div>
      <div class="pkArena"><div class="pkBig"><div class="pkGap"></div><img class="pkBody" alt="" draggable="false" src="${body}">${(myth || surp) ? '<img class="pkLogo" alt="" draggable="false" src="assets/ui/ui_1003_54394be0.webp">' : ''}<img class="pkTopB" alt="" draggable="false" src="${body}"><img class="pkTopA" alt="" draggable="false" src="${body}"><img class="pkWhole" alt="" draggable="false" src="${body}">${(myth || surp) ? '<img class="pkLogo pkLogoW" alt="" draggable="false" src="assets/ui/ui_1003_54394be0.webp">' : ''}</div></div>
      <div class="pkName">${got.length} STICKERS</div><div class="pkHint">SWIPE ACROSS THE TOP TO RIP IT OPEN</div><button class="pkSkip">SKIP ›</button></div>`;
    o.classList.add('show');
    const st = () => o.querySelector('.pkStage'), q = c => o.querySelector(c);
    // the tear: the crimped top strip comes away along the zig-zag seam, starting where the finger starts. The torn part
    // swings UP around the point the tear has reached; the rest stays attached until the tear reaches the far side.
    // a fresh, irregular tear line for every pack: wanders a little along its length, with small uneven nicks
    const T = []; { let x = 0, w = Math.random() * 6.28; while (x < 100) { const base = 14.6 + Math.sin(x / 17 + w) * 1.1 + Math.sin(x / 6.3 + w * 2) * .45;
      T.push([x, base + (Math.random() - .5) * 1.8]); x += .9 + Math.random() * 2.6; } T.push([100, 14.6 + (Math.random() - .5) * 1.6]); }
    const yAt = x => { let k = 0; while (k < T.length - 2 && T[k + 1][0] < x) k++; const [x0, y0] = T[k], [x1, y1] = T[k + 1]; return y0 + (y1 - y0) * ((x - x0) / Math.max(.001, x1 - x0)); };
    const topPoly = (x0, x1) => { const pts = [`${x0}% -40%`, `${x1}% -40%`, `${x1}% ${yAt(x1)}%`]; for (let k = T.length - 1; k >= 0; k--) if (T[k][0] > x0 && T[k][0] < x1) pts.push(`${T[k][0]}% ${T[k][1]}%`); pts.push(`${x0}% ${yAt(x0)}%`); return `polygon(${pts.join(',')})`; };
    { const big = q('.pkBig'), bodyEl = q('.pkBody'), B = q('.pkTopB'), gap = q('.pkGap'), edge = q('.pkEdge polyline');
      if (bodyEl) bodyEl.style.clipPath = `polygon(${T.map(([x, y]) => `${x}% ${y}%`).join(',')},100% 100%,0 100%)`;
      if (B) B.style.clipPath = topPoly(0, 100);
      if (gap) gap.style.clipPath = 'polygon(0 0,0 0,0 0)';
    }
    let dir = 1, prog = 0;
    const tear = pr => { prog = pr; const A = q('.pkTopA'), B = q('.pkTopB'); if (!A) return; const bg = q('.pkBig'); if (bg) bg.classList.toggle('torn', pr > 0.005); const X = pr * 100, lo = dir > 0 ? 0 : 100 - X, hi = dir > 0 ? X : 100, piv = dir > 0 ? X : 100 - X;
      A.style.clipPath = topPoly(lo, hi); B.style.clipPath = dir > 0 ? topPoly(X, 100) : topPoly(0, 100 - X);
      A.style.transformOrigin = `${piv}% ${yAt(piv)}%`; const gp = q('.pkGap'); if (gp) gp.style.clipPath = hi - lo < .5 ? 'polygon(0 0,0 0,0 0)' : `polygon(${Math.max(3, lo)}% 7%,${Math.min(97, hi)}% 7%,${T.filter(t => t[0] > Math.max(3, lo) && t[0] < Math.min(97, hi)).reverse().map(([x, y]) => `${x}% ${y + .4}%`).join(',') || `${Math.min(97, hi)}% ${yAt(hi)}%`},${Math.max(3, lo)}% ${yAt(lo)}%)`; A.style.transform = `translateY(${-pr * 3}%) rotate(${dir * (3 + 26 * pr)}deg)`; };
    const deal = () => { i++; if (i >= got.length) { phase = 'done'; return summary(); } const x = got[i], ar = q('.pkArena'); if (!ar) return;
      const old = ar.querySelector('.pkCard'); if (old) { old.classList.add('out'); setTimeout(() => old.remove(), 420); }
      ar.insertAdjacentHTML('beforeend', card(x)); const c = ar.lastElementChild, first = i === 0;
      if (first) { requestAnimationFrame(() => c.classList.add('rise')); setTimeout(() => { const big = q('.pkBig'); if (big) big.classList.add('drop'); c.classList.add('up'); }, 380); }
      else requestAnimationFrame(() => c.classList.add('up'));
      setTimeout(() => { c.classList.add('flip'); snd(x.gold ? 'levelup' : 'card'); const nm = q('.pkName'), h = q('.pkHint'), tg = q('.pfTag');
        if (tg) tg.textContent = `${i + 1} / ${got.length}`; if (nm) nm.textContent = ''; if (h) h.textContent = '';
        setTimeout(() => { if (nm) nm.textContent = String(x.name || '').toUpperCase(); if (h) h.textContent = i + 1 < got.length ? 'TAP FOR NEXT' : 'TAP TO SEE YOUR PAGE'; busy = false; }, 320); }, first ? 820 : 520); };
    const rip = () => { if (phase !== 'pack') return; phase = 'cards'; busy = true; ripAt = Date.now() - 400; const A = q('.pkTopA'), B = q('.pkTopB'); if (!A) return;
      tear(1); B.style.visibility = 'hidden'; snd('chest'); const nm = q('.pkName'), h = q('.pkHint'); if (nm) nm.textContent = ''; if (h) h.textContent = '';
      requestAnimationFrame(() => { A.style.transition = 'transform .32s cubic-bezier(.3,.7,.4,1),opacity .3s .08s'; A.style.transform = `translate(${dir * 18}%,-70%) rotate(${dir * 48}deg)`; A.style.opacity = '0'; });
      setTimeout(deal, 140); };
    const autoTear = () => { busy = true; dir = 1; const t0 = performance.now(), D = 200; const f = t => { const k = Math.min(1, (t - t0) / D); tear(k * k * (3 - 2 * k)); if (k < 1) requestAnimationFrame(f); else { busy = false; rip(); } }; requestAnimationFrame(f); };
    let sx = null, dragged = false;
    o.onpointerdown = e => { if (phase !== 'pack' || busy || e.target.closest('.pkSkip')) return; sx = e.clientX; dragged = false; try { o.setPointerCapture(e.pointerId); } catch (er) {} };
    o.ondragstart = e => e.preventDefault();
    o.onpointermove = e => { if (sx == null || phase !== 'pack') return; const big = q('.pkBig'); if (!big) return; const r = big.getBoundingClientRect(), dx = e.clientX - sx;
      if (Math.abs(dx) > 10) dragged = true; if (!dragged) return; if (prog === 0) dir = dx > 0 ? 1 : -1;
      const reach = dir > 0 ? (e.clientX - r.left) / r.width : (r.right - e.clientX) / r.width; tear(Math.max(prog, Math.min(1, reach * 1.35)));
      if (prog >= .97) { sx = null; rip(); } };
    o.onpointerup = () => { if (sx == null) return; sx = null; if (phase !== 'pack') return; if (prog > .35) { busy = true; const p0 = prog, t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / 90); tear(p0 + (1 - p0) * k); if (k < 1) requestAnimationFrame(f); else { busy = false; rip(); } }; requestAnimationFrame(f); }
      else if (prog > 0) { const p0 = prog, t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / 200); tear(p0 * (1 - k)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); } };
    o.onclick = e => { if (!st()) return; e.stopPropagation(); if (dragged) { dragged = false; return; } if (busy || Date.now() - ripAt < 900) return;
      if (e.target.closest('.pkSkip')) { phase = 'done'; o.onclick = o.onpointerdown = o.onpointermove = o.onpointerup = o.ondragstart = null; return summary(); }
      if (phase === 'pack') { if (prog < .05) autoTear(); return; }
      if (phase === 'cards') { busy = true; deal(); if (phase === 'done') o.onclick = o.onpointerdown = o.onpointermove = o.onpointerup = null; } };
  }

  { const st = document.createElement('style'); st.textContent = `
  #v2pack .pkFan{display:flex;justify-content:center;gap:4px;width:min(320px,86vw);margin-top:14px}
  #v2pack .pkOne{position:relative;flex:0 1 30%;max-width:104px;transform:rotate(var(--r))}
  #v2pack .pkOne .stk3{border:5px solid #fff;border-radius:10px;box-shadow:0 8px 14px rgba(0,0,0,.45);animation-delay:var(--d)!important}
  #v2pack .pkOne .stk3.gold{border-color:#ffd24a}
  #v2pack .pkOne .stk3.k{background-color:color-mix(in srgb,var(--acc) 55%,#fff)!important;background-size:72%!important;background-repeat:no-repeat!important}
  #v2pack .pkOne .tagn{position:absolute;top:-8px;left:50%;right:auto;z-index:3;padding:1px 6px;white-space:nowrap;font-size:10px!important;transform:translateX(-50%) rotate(4deg)!important;border-radius:9px;background:#e0352b;border:2px solid #050A14;color:#fff;font:12px 'Lilita One';transform:rotate(8deg)}
  #v2pack .pkOne .tagn.sw{background:#3b82f6}
  #v2pack .pkLine{font:14px 'Lilita One',sans-serif;color:#cfe0ff;letter-spacing:.04em;text-align:center}#v2pack .pkLine b{font-weight:400;color:#ffd24a}`;
    document.head.appendChild(st); }
  // Nov 29 (Joe): Page Finisher / gold sticker reveal — the sticker flies into its spot on a mini album page
  function showFinish(st, title) { const o = ov('v2pack'), a = A(), li = st.li || selectedLeagueIdx(), pg = page(li), slot = pg.findIndex(x => x.id === st.id), acc = LG[li].accentColor || '#2457D6';
    const have = pg.filter(x => a.have[x.id]).length, left = pg.length - have, done = left === 0, gemsR = 40 + li * 5;
    o.innerHTML = `<div class="scr pfScr" style="justify-content:center;--acc:${acc}"><div class="pfGlow"></div>
      <div class="pfTag">${esc(title)}</div><h2 class="pfH">${done ? 'PAGE COMPLETE!' : `${left} TO GO!`}</h2>
      <div class="pfBig">${stickerHTML(st, 1, 'pfFly')}<b class="tagn">NEW!</b></div>
      <div class="pfPage" style="--pg:url(assets/ui/leagues/lg_${li}_bg.webp)"><div class="pfHd"><img alt="" src="assets/ui/badges/lb${li}.webp"></div>
        <div class="pfGrid">${pg.map((x, k) => k === slot ? `<i class="pfSlot land${x.kind === 'g' ? '' : ' k'}" style="background-image:url(${x.img || ''})"></i>` : a.have[x.id] ? `<i class="pfSlot got${x.kind === 'g' ? '' : ' k'}" style="background-image:url(${x.img || ''})"></i>` : `<i class="pfSlot miss${x.gold ? ' g' : ''}"><em>${k + 1}</em></i>`).join('')}</div></div>
      ${done && !a.claimed[li] ? `<div class="pfRew"><img alt="" src="${ART.bag('gold')}"><span>+</span><img alt="" src="${ART.gem || ART.gemS}"><span>${gemsR}</span></div>
        <button class="v2go gold pfGo" data-pfclaim="${li}">CLAIM REWARD</button>` : `<button class="v2go gold pfGo" data-v2back="result">CONTINUE</button><button class="pfLater" data-album="open">VIEW ALBUM ›</button>`}
      <button class="pfX" data-v2back="result" aria-label="Close">✕</button></div>`;
    o.classList.add('show'); snd('sparkle'); }
  document.addEventListener('click', e => { const b = e.target && e.target.closest && e.target.closest('[data-pfclaim]'); if (!b) return; e.stopImmediatePropagation(); tap();
    const li = +b.dataset.pfclaim, a = A(); if (a.claimed[li]) return; a.claimed[li] = Date.now(); save(); grantReward({ bag: 'gold', gems: 40 + li * 5 }); snd('levelup'); trk('album_page', { page: li, from: 'finisher' });
    const rw = b.parentElement.querySelector('.pfRew'); if (rw) { rw.classList.add('got'); rw.insertAdjacentHTML('beforeend', '<b class="ok">COLLECTED!</b>'); }
    b.removeAttribute('data-pfclaim'); b.dataset.v2back = 'result'; b.textContent = 'CONTINUE'; }, true);
  window.__showFinish = showFinish;
  { const st = document.createElement('style'); st.textContent = `
  #v2pack .pfScr{gap:10px;position:relative}
  #v2pack .pfGlow{position:absolute;left:50%;top:30%;width:520px;height:520px;margin:-260px 0 0 -260px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--acc) 70%,transparent),transparent 62%);pointer-events:none;z-index:0}
  #v2pack .pfScr > *:not(.pfGlow){position:relative;z-index:1}
  #v2pack .pfGo{width:min(290px,76vw)!important;height:60px!important;min-height:60px;font-size:22px!important;flex:none}
  #v2pack .pfScr{padding-top:calc(max(var(--insT,0px),6px) + 10px)!important;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 10px)!important;justify-content:flex-start!important;gap:8px!important;overflow:hidden}
  #v2pack .pfH{font-size:34px!important;line-height:1!important}
  #v2pack .pfScr .pfTag{margin-bottom:-6px}
  #v2pack .pfGrid{gap:4px!important}
  #v2pack .pfSlot{aspect-ratio:.86!important}
  #v2pack .pfRew{margin:-2px 0}
  #v2pack .pfX{position:fixed!important;right:14px;top:calc(max(var(--insT,0px),6px) + 8px);z-index:5!important;width:40px;height:40px;border-radius:50%;border:3px solid #050A14;background:linear-gradient(#3a4a6a,#1d2a44);box-shadow:0 3px 0 #050A14;color:#fff;font:20px/1 'Lilita One',sans-serif;display:grid;place-items:center}
  #v2pack .pfLater{background:none;border:0;color:#9fb3e0;font:15px 'Lilita One',sans-serif;letter-spacing:.06em;padding:6px 14px}
  #v2pack .pfRew.got img{animation:pfPop .5s cubic-bezier(.2,1.6,.4,1)}
  #v2pack .pfRew .ok{font-weight:400;color:#7CE07C;margin-left:6px}
  @keyframes pfPop{50%{transform:scale(1.5)}}
  #v2pack .pfTag{font:15px 'Lilita One';letter-spacing:.1em;color:#ffd24a}
  #v2pack .pfH{margin:0;font-size:40px}
  #v2pack .pfBig{position:relative;width:32%;max-width:min(128px,calc(100dvh * .13))}
  #v2pack .pfBig .stk3{border:6px solid #fff;border-radius:12px;transform:rotate(-4deg);box-shadow:0 10px 18px rgba(0,0,0,.5)}
  #v2pack .pfBig .stk3.gold{border-color:#ffd24a}
  #v2pack .pfBig .tagn{position:absolute;top:-10px;right:-10px;z-index:3;padding:3px 10px;border-radius:10px;background:#e0352b;border:2px solid #050A14;box-shadow:0 2px 0 #050A14;color:#fff;font:14px 'Lilita One';transform:rotate(8deg)}
  #v2pack .pfBig .stk3.k{background-color:color-mix(in srgb,var(--acc) 55%,#fff)!important;background-size:72%!important;background-repeat:no-repeat!important}
  #v2pack .pfFly{animation:pfIn .6s cubic-bezier(.2,1.5,.4,1) both}
  @keyframes pfIn{0%{opacity:0;transform:translateY(-60px) scale(1.4) rotate(14deg)}100%{opacity:1;transform:rotate(-4deg)}}
  #v2pack .pfPage{width:min(290px,76vw,calc((100dvh - 470px) * .78));border-radius:12px;border:3px solid #050A14;box-shadow:inset 0 0 0 3px #6b3d1e,0 5px 0 #050A14;background:linear-gradient(var(--acc),color-mix(in srgb,var(--acc) 70%,#000)) top/100% 34px no-repeat,linear-gradient(rgba(240,228,198,.4),rgba(232,216,180,.62)) 0 34px/100% 100% no-repeat,var(--pg) center 34px/cover no-repeat,#e6d6ae;padding:4px 8px 8px}
  #v2pack .pfHd{height:30px;display:grid;place-items:center}#v2pack .pfHd img{height:34px;margin-top:-4px}
  #v2pack .pfGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:4px}
  #v2pack .pfSlot{aspect-ratio:.75;border-radius:5px;background:center/cover;font-style:normal}
  #v2pack .pfSlot.got{border:2px solid #fff;box-shadow:0 1px 2px rgba(0,0,0,.3)}
  #v2pack .pfSlot.k{background-size:70%;background-repeat:no-repeat;background-color:color-mix(in srgb,var(--acc) 55%,#fff)}
  #v2pack .pfSlot.miss{border:2px dashed rgba(120,90,40,.5);background:rgba(250,244,228,.6);display:grid;place-items:center}
  #v2pack .pfSlot.miss.g{border-color:#d4a017}
  #v2pack .pfSlot.miss em{font:16px 'Lilita One';font-style:normal;color:rgba(120,90,40,.45)}
  #v2pack .pfSlot.land{border:2px solid #fff;box-shadow:0 0 0 3px #ffd24a,0 0 14px rgba(255,210,74,.9);animation:pfLand .5s .55s cubic-bezier(.2,1.6,.4,1) both}
  @keyframes pfLand{0%{opacity:0;transform:scale(2.2)}100%{opacity:1;transform:scale(1)}}
  #v2pack .pfBar{position:relative;width:min(250px,64vw);height:20px;border-radius:10px;background:#1b2a4d;border:2px solid #050A14;overflow:hidden}
  #v2pack .pfBar i{display:block;height:100%;background:linear-gradient(#ffd34d,#f0a21a)}
  #v2pack .pfBar em{position:absolute;inset:0;text-align:center;font:13px/16px 'Lilita One';font-style:normal;color:#fff;text-shadow:0 1px 0 #050A14}
  #v2pack .pfRew{display:flex;align-items:center;gap:6px;font:20px 'Lilita One';color:#fff}#v2pack .pfRew img{height:44px}#v2pack .pfRew b{font-weight:400;color:#ffd24a;margin-left:6px;font-size:13px}`;
    document.head.appendChild(st); }
  { const _an = albumNav; window.__albumNav = _an; }
  function albumGift() { const got = dropStickers(3, selectedLeagueIdx(), 'intro'); showPack(got, 'YOUR ALBUM IS OPEN · FREE PACK'); }
  // bags drop stickers; league wins sometimes do
  { const _oc = window.openChestRewards; if (typeof _oc === 'function') window.openChestRewards = function (type) { const r = _oc.apply(this, arguments);
      try { if (!TEASER && matches() >= 10) { const n = { wooden: 1, bronze: 1, silver: 2, gold: 2, platinum: 3, elite: 3, legendary: 3 }[type] || 1; window._v2PackAfter = dropStickers(n, selectedLeagueIdx(), 'bag'); } } catch (e) {} return r; }; }
  { const _sa = window.showChestOpenAnimation; if (typeof _sa === 'function') window.showChestOpenAnimation = function (t, r, done) { return _sa.call(this, t, r, function () {
        try { done && done.apply(this, arguments); } catch (e) {}
        const got = window._v2PackAfter; window._v2PackAfter = null; if (got && got.length) { let n = 0; const w = () => { const nk = document.getElementById('nkWow'); if (nk && nk.classList.contains('show') && n++ < 400) return setTimeout(w, 300); setTimeout(() => showPack(got, 'STICKERS FROM YOUR BAG'), 300); }; setTimeout(w, 400); } }); }; }
  { const _eg2 = window.endGame; window.endGame = function () { const c = window.chase, li = c && c.leagueIdx, won = c && c.mode === 'league' && runs >= c.target;
      const r = _eg2.apply(this, arguments); try { if (won && !TEASER && matches() >= 10 && Math.random() < .25) { const got = dropStickers(1, li, 'win'); if (got.length) setTimeout(() => { try { showMessage(`📒 STICKER: ${got[0].name}${got[0].isNew ? ' · NEW!' : ''}`, '#7CF29A', 2200); } catch (e) {} }, 3200); } } catch (e) {} return r; }; }
  // album open button inside the pack screen
  document.addEventListener('click', e => { const b = e.target && e.target.closest && e.target.closest('[data-album="open"]'); if (!b) return; e.stopImmediatePropagation(); tap(); closeAll(); openAlbum(); }, true);

  // ── 10. SIXES WEEKEND (every Sat-Sun): every six in any match scores a point towards milestone rewards ─────
  const SIXM = [[10, { coins: 500 }], [20, { bag: 'bronze' }], [35, { gems: 50 }], [50, { bag: 'gold' }], [75, { gems: 150, bag: 'platinum' }]];
  function wkKey() { const d = _nowDate(); const day = d.getDay(); const sat = new Date(d); sat.setDate(d.getDate() - ((day + 1) % 7)); return sat.toISOString().slice(0, 10); }
  function sixesOn() { try { const d = _nowDate().getDay(); return d === 6 || d === 0; } catch (e) { return false; } }
  function sixesLeft() { const d = _nowDate(), end = new Date(d); end.setDate(d.getDate() + (d.getDay() === 6 ? 2 : 1)); end.setHours(0, 0, 0, 0); const h = Math.max(0, Math.round((end - d) / 36e5)); return h > 24 ? `${Math.floor(h / 24)}d ${h % 24}h` : `${h}h`; }
  function SX() { const s = sec('sixes'); const k = wkKey(); if (s.wk !== k) { s.wk = k; s.n = 0; s.got = []; } return s; }
  { const _cb = window.chaseBall; if (typeof _cb === 'function') window.chaseBall = function (rs) { const r = _cb.apply(this, arguments);
      try { if (!TEASER && rs >= 6 && sixesOn() && window.chase && window.chase.mode !== 'nets') { const s = SX(); s.n++; SIXM.forEach(([v, rw], k) => { if (s.n >= v && !s.got.includes(k)) { s.got.push(k); const l = grantReward(rw); setTimeout(() => { try { showMessage(`💥 SIXES WEEKEND: ${v} SIXES! ${l}`, '#FFC93A', 2600); } catch (e) {} }, 1200); trk('sixes_ms', { v }); } }); save(); } } catch (e) {}
      return r; }; }
  function openSixes() {
    const s = SX(), o = ov('v2six'), max = SIXM[SIXM.length - 1][0] + 5;
    o.innerHTML = `<div class="bgx"></div>${topBar('EVENT')}<div class="scr">
      <div class="v2pan" style="height:140px;display:flex;flex-direction:column;justify-content:flex-end;background:linear-gradient(rgba(5,10,20,.1),rgba(5,10,20,.8)),url(${PAINT(2).bg || ''}) center/cover"><small style="color:#FFC93A;font-size:13px">WEEKEND EVENT · ENDS IN ${sixesLeft()}</small><b style="font-weight:400;font-size:32px;text-shadow:0 3px 0 #050A14">💥 SIXES WEEKEND</b></div>
      <h3>Every six you hit in any match scores a point</h3>
      <div class="v2pan"><div style="font-size:16px;text-align:center">YOUR SIXES: <b style="font-weight:400;color:#FFC93A;font-size:24px">${s.n}</b></div>
      <div class="v2ms"><i style="width:${Math.min(100, s.n / max * 100)}%"></i>${SIXM.map(([v, rw], k) => `<em class="${s.got.includes(k) ? 'got' : ''}" style="left:${v / max * 100}%;background-image:url(${rwIcon(rw)})"><span>${v}</span></em>`).join('')}</div></div>
      <div class="v2pan" style="font:600 13px/1.45 Arial,sans-serif;color:#d6e2ff">Rewards drop straight into your bags and wallet as you pass each milestone. Leagues, duels, the cup and the daily chase all count. Nets don't.</div>
      <div style="flex:1"></div><button class="v2go" data-v2back="home" style="flex:none">PLAY ›</button></div>`;
    o.classList.add('show'); trk('sixes_open', { n: s.n });
  }
  window.openSixesWeekend = openSixes;
  // "PLAY ›" on the event screen goes to the mode cards
  document.addEventListener('click', e => { const b = e.target && e.target.closest && e.target.closest('#v2six [data-v2back="home"]'); if (!b) return; e.stopImmediatePropagation(); tap(); closeAll(); goHome(); setTimeout(openModes, 50); }, true);

  // ── 11. DAILY CHALLENGE share: an emoji grid of your innings, Wordle style ───────────────────────────────
  function dailyShareText(log, runs, tgt, won) {
    const em = v => v === 'W' || v === -1 ? '🟥' : v >= 6 ? '🟪' : v >= 4 ? '🟩' : v > 0 ? '🟨' : '⬜';
    const d = _nowDate(), day = `${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]}`;
    return `Flicky Cricket · Daily ${day}\n${won ? '✅' : '❌'} ${runs}/${tgt}\n${(log || []).map(em).join('')}\nhttps://flickycricket.com/play`;
  }
  window.flickyDailyShare = async function () { try { const c = window._v2LastDaily; if (!c) return; const text = dailyShareText(c.log, c.runs, c.target, c.won);
      trk('daily_share', {}); if (navigator.share) { await navigator.share({ text }); return; } await navigator.clipboard.writeText(text); showMessage('COPIED · PASTE IT ANYWHERE', '#22c55e', 1800); } catch (e) {} };
  { const _me = window.modeEnd; if (typeof _me === 'function') window.modeEnd = function () { const c = window.chase;
      if (c && c.mode === 'challenge') window._v2LastDaily = { log: (c.log || []).slice(), runs, target: c.target, won: runs >= c.target };
      const r = _me.apply(this, arguments);
      if (c && c.mode === 'challenge') setTimeout(() => { try { let b = document.getElementById('v2dshare'); if (!b) { b = document.createElement('button'); b.id = 'v2dshare'; b.className = 'v2go gold';
          b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 110px);z-index:8500;width:min(80vw,320px)'; b.onclick = e => { e.stopPropagation(); window.flickyDailyShare(); }; document.body.appendChild(b); }
          b.textContent = '📣 SHARE TODAY\'S SCORE'; b.style.display = 'flex'; const hide = () => { if (document.getElementById('overlay') && !document.getElementById('overlay').classList.contains('hidden')) b.style.display = 'none'; }; const iv = setInterval(() => { hide(); if (b.style.display === 'none') clearInterval(iv); }, 800); } catch (e) {} }, 1600);
      return r; }; }

  // ── 12. NOTIFICATIONS tied to the loop (app only): Final ready · stickers waiting · event ending ───────────
  async function loopNotices() { try { const LN = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.LocalNotifications; if (!LN) return;
      const now = Date.now(), list = [], li = currentLeagueIdx();
      if (finalReady(li)) list.push({ id: 7101, title: `⚔ The ${LG[li].name} Final is on`, body: `${rival(li).n} is waiting. Free entry, no trophies to lose.`, at: now + 3 * 36e5 });
      if (sixesOn()) { const s = SX(); const nx = SIXM.find(([v], k) => !s.got.includes(k)); if (nx) list.push({ id: 7102, title: '💥 Sixes Weekend ends soon', body: `${s.n} sixes so far. ${nx[0]} gets the next reward.`, at: now + 5 * 36e5 }); }
      await LN.cancel({ notifications: [{ id: 7101 }, { id: 7102 }] }).catch(() => {});
      if (list.length) await LN.schedule({ notifications: list.map(n => ({ id: n.id, title: n.title, body: n.body, schedule: { at: new Date(n.at) } })) }); } catch (e) {} }
  document.addEventListener('visibilitychange', () => { if (document.hidden) loopNotices(); });
})();

/* ===== 2.2 home screen (option 1): trophies in the top bar, smaller logo, side rails, painted league panel ===== */
(function homeV22() {
  const css = document.createElement('style');
  css.textContent = `
  #homeWordmark{width:204px!important;height:auto!important;left:50%!important;transform:translateX(-50%)!important}
  #homePlayer::after{display:none!important}
  @keyframes hv2flash{0%,100%{box-shadow:0 0 0 0 rgba(255,210,74,0)}40%{box-shadow:0 0 0 5px rgba(255,210,74,.9)}}
  .hv2flash{animation:hv2flash .7s ease 2;border-radius:16px}
  #homeTop{left:62px!important;right:8px!important;width:auto!important;display:flex!important;gap:5px!important}
  #homeTop .hPill{flex:1 1 0!important;min-width:0!important;width:auto!important;padding-right:4px!important}
  #homeTop .hPill .hNum{font-size:15px!important;min-width:0!important}
  #homeTroPill{border-color:#ffd24a!important}
  #homeTroPill .hNum{color:#fff}
  body:not(:has(#v2deck.show)) #bottomNav .navTile{border:2.5px solid rgba(255,255,255,.85);border-radius:16px;background:linear-gradient(#3a64b8,#1a3270);box-shadow:inset 0 2px 0 rgba(255,255,255,.28),0 3px 0 rgba(0,0,0,.45)}
  body:not(:has(#v2deck.show)) #bottomNav .navBtn.active .navTile{border-color:#ffd24a;background:linear-gradient(#4a78d0,#1f3c86)}
  body:not(:has(#v2deck.show)) #bottomNav .navBtn.navPlay .navTile{border:3px solid #ffd24a;background:linear-gradient(#4a78d0,#1a3270);box-shadow:inset 0 2px 0 rgba(255,255,255,.3),0 4px 0 #050A14,0 0 14px rgba(255,201,58,.45)}
  #homePlayer{height:max(200px, min(calc(100vh - var(--navH) - 206px - var(--hdrTop) - 138px), 390px))!important;bottom:calc(var(--navH) + 206px)!important}
  .hv2rail{position:absolute;top:calc(var(--hdrTop,6px) + 184px);display:flex;flex-direction:column;gap:16px;z-index:4}
  .hv2rail.l{left:10px}.hv2rail.r{right:10px}
  .hv2b{width:62px;background:none;border:0;padding:0;color:#fff;font:400 11.5px/1 'Lilita One',sans-serif;letter-spacing:.02em;text-align:center;text-shadow:0 2px 0 rgba(0,0,0,.6);cursor:pointer;-webkit-tap-highlight-color:transparent}
  .hv2b .ic{display:block;width:56px;height:56px;margin:0 auto 5px;border-radius:15px;background:center/cover no-repeat;border:2.5px solid #fff;box-shadow:0 3px 0 rgba(0,0,0,.45);position:relative}
  .hv2b:active .ic{transform:scale(.94)}
  .hv2b .tg{position:absolute;right:-9px;top:-9px;background:#e8243a;border-radius:9px;padding:2px 6px 1px;font-size:10.5px;line-height:1.1;white-space:nowrap;border:2px solid #fff;box-shadow:0 2px 0 rgba(0,0,0,.35)}
  .hv2b .tg:empty{display:none}
  .hv2b .tg.g{background:#2bb24c}
  .hv2b .dt{position:absolute;right:-6px;top:-6px;min-width:19px;height:19px;border-radius:10px;background:#e8243a;border:2px solid #fff;font-size:11px;display:grid;place-items:center;padding:0 3px}
  .hv2b.off .ic{filter:grayscale(.7) brightness(.75)}
  @media (max-height:720px){.hv2rail{top:calc(var(--hdrTop,6px) + 124px)!important;gap:11px!important}.hv2b{width:52px!important;font-size:10px!important}.hv2b .ic{width:46px!important;height:46px!important;border-radius:12px!important;margin-bottom:4px!important}#homeWordmark{width:132px!important;top:calc(var(--safeT,0px) + 50px)!important}#homePlayer{height:calc(100vh - var(--navH) - 200px - var(--hdrTop) - 112px)!important;bottom:calc(var(--navH) + 200px)!important}}
  #homeLeagueCard{border-radius:18px!important;overflow:hidden!important;border:2.5px solid #ffd98a!important;box-shadow:0 0 0 1.5px rgba(0,0,0,.5),0 8px 14px rgba(0,0,0,.45)!important;background:#2a1a10 var(--hv2art) var(--hv2x,0px) var(--hv2y,0px)/var(--hv2w,260px) auto no-repeat!important;height:88px!important}
  #homeLeagueCard>canvas,#homeLeagueCard>.lcShade,#homeLeagueCard>.lcTag,#homeLeagueCard>.lcBody{display:none!important}
  #homeLeagueCard .hv2s{position:absolute;inset:0;border-radius:15.5px;background:linear-gradient(90deg,rgb(8,14,32) 0%,rgb(8,14,32) var(--hv2a0,52%),rgba(8,14,32,0) var(--hv2a1,74%));pointer-events:none}
  #homeLeagueCard .hv2bd{position:absolute;left:2px;top:-22px;height:80px;width:auto;max-width:56%;filter:drop-shadow(0 4px 4px rgba(0,0,0,.55));object-fit:contain;object-position:0 50%;pointer-events:none}
  #homeLeagueCard .hv2c{position:static;flex:none;margin-right:-2px;font-size:13px!important;padding:1px 7px 1px 3px!important;background:rgba(0,0,0,.5);border-radius:12px;padding:2px 9px 2px 4px;font:400 15px 'Lilita One',sans-serif;color:#fff;display:flex;align-items:center;gap:3px;text-shadow:0 2px 0 rgba(0,0,0,.5)}
  #homeLeagueCard .hv2c i{width:20px;height:20px}
  #homeLeagueCard .hv2p{position:absolute;left:12px;right:26%;bottom:5px;display:flex;align-items:center;gap:7px;font:400 12px 'Lilita One',sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.6);white-space:nowrap}
  #homeLeagueCard .hv2p i.hIco{width:16px;height:16px;flex:none}
  #homeLeagueCard .hv2bar{flex:1;height:10px;border-radius:6px;background:rgba(0,0,0,.55);overflow:hidden;box-shadow:inset 0 1px 2px rgba(0,0,0,.6)}
  #homeLeagueCard .hv2bar b{display:block;height:100%;border-radius:6px;background:linear-gradient(#ffe27a,#f5a11a);box-shadow:inset 0 2px 0 rgba(255,255,255,.5);transition:width .6s}
  #homeLeagueCard .hv2n{color:#ffd24a}
  #homeLeagueCard{overflow:visible!important}#homeLeagueCard .hv2nc{position:absolute;left:var(--hv2cx,76%);top:calc(var(--hv2cb,52px) - var(--hv2ch,74px));width:var(--hv2cw,74px);height:var(--hv2ch,74px);transform:translateX(-50%);object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 4px 4px rgba(0,0,0,.55));pointer-events:none}
  #homeLeagueCard .hv2g:empty{display:none}
  `;
  document.head.appendChild(css);
  const $ = id => document.getElementById(id), ov = $('overlay');
  if (!ov || !$('homeTop')) return;
  // trophies pill, first in the top bar
  const coin = $('homeCoinPill');
  if (coin && !$('homeTroPill')) {
    const t = document.createElement('button'); t.id = 'homeTroPill'; t.className = 'hPill menuCurrencyPill';
    t.innerHTML = '<i class="hIco hi-trophy"></i><span class="hNum" id="homeTroCount">0</span>';
    t.addEventListener('click', () => { try { hapticTap(); } catch (e) {} $('homeLeagueCard').click(); });
    coin.parentNode.insertBefore(t, coin);
  }
  // side rails
  const btn = (cls, art, label, extra) => `<button class="hv2b ${cls}"><span class="ic" style="background:${art}">${extra || ''}</span>${label}</button>`;
  const L = document.createElement('div'); L.className = 'hv2rail l'; L.id = 'hv2L';
  L.innerHTML = btn('gift', `url(assets/ui/daily_gift.webp) center/84% no-repeat,linear-gradient(#ffcf4a,#f08a1a)`, 'DAILY', '<span class="tg g">FREE</span>')
    + btn('inbox', `url(assets/ui/icon_inbox.webp) center/70% no-repeat,linear-gradient(#3f6ac8,#22408a)`, 'INBOX', '<span class="dt" hidden></span>')
    + btn('kit', `url(assets/ui/home_edit_kit.webp) center/80% no-repeat,radial-gradient(circle at 50% 35%,#3a63ad,#13284f 70%)`, 'MY KIT');
  const R = document.createElement('div'); R.className = 'hv2rail r'; R.id = 'hv2R';
  R.innerHTML = btn('ev" data-hv2ev="cup', 'url(assets/ui/ev_cup.webp) center/cover no-repeat', 'CUP', '<span class="tg"></span>') + btn('ev" data-hv2ev="duel', 'url(assets/ui/ev_duels.webp) center/cover no-repeat', 'DUELS', '<span class="tg"></span>') + btn('ev" data-hv2ev="tourney', 'url(assets/ui/ev_weekly.webp) center/cover no-repeat', 'WEEKLY', '<span class="tg"></span>');
  ov.appendChild(L); ov.appendChild(R);
  L.querySelector('.gift').addEventListener('click', () => {
    try { hapticTap(); } catch (e) {}
    // Nov 27 (Joe): the tile is DAILY: it still hands over today's gift, then opens Today (daily reward + missions)
    try { if (giftReady()) { const l = claimGift(); if (l) showMessage('+ ' + l, '#FFC93A', 2000); } } catch (e) {}
    try { openToday(); } catch (e) {}
    refresh();
  });
  L.querySelector('.inbox').addEventListener('click', () => { try { $('inboxBtn').click(); } catch (e) {} });
  L.querySelector('.kit').addEventListener('click', () => { try { $('homePlayer').click(); } catch (e) {} });
  R.querySelectorAll('.ev').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.hv2ev; try { $('eventsNavBtn').click(); } catch (e) {}
    setTimeout(() => { try {
      let t = k === 'cup' ? [...document.querySelectorAll('h2,h3,b,strong,div,span')].find(e => e.children.length < 3 && /FLICKY CUP/.test(e.textContent) && e.getBoundingClientRect().width > 0) : document.querySelector(`button[data-mode="${k}"]`);
      if (!t) return; const card = t.closest('.evCard,.gcCard,section,article') || t.parentElement || t;
      card.scrollIntoView({ block: 'center', behavior: 'smooth' }); card.classList.add('hv2flash'); setTimeout(() => card.classList.remove('hv2flash'), 1600);
    } catch (e) {} }, 350);
  }));
  // league panel
  const card = $('homeLeagueCard');
  if (card && !card.querySelector('.hv2s')) {
    card.insertAdjacentHTML('beforeend', '<span class="hv2s"></span><img class="hv2bd" alt=""><span class="hv2p"><i class="hIco hi-trophy"></i><span class="hv2t"></span><span class="hv2bar"><b></b></span><span class="hv2g"></span><span class="hv2c"><i class="hIco hi-coin"></i><span class="hv2e">75</span></span></span><img class="hv2nc" alt="">');
  }
  function refresh() {
    try {
      const n = selectedLeagueIdx(), troph = (typeof trophyState !== 'undefined' ? trophyState.count : 0) || 0;
      const tc = $('homeTroCount'); if (tc) tc.textContent = troph.toLocaleString('en-GB');
      if (card) {
        card.style.setProperty('--hv2art', `url(assets/ui/leagues/lg_${n}_tall.webp)`);
        { const PL = {"1":[233,399],"2":[246,408],"3":[202,426],"4":[171,432],"5":[232,400],"6":[205,399],"7":[175,414],"8":[197,429],"9":[192,415],"10":[280,399],"11":[222,444],"12":[233,405],"13":[211,440],"14":[234,405],"15":[219,399],"16":[287,399],"17":[231,404],"18":[204,417],"19":[195,398],"20":[213,399],"21":[209,415],"22":[229,394],"23":[207,399],"24":[218,411],"25":[203,416],"26":[226,408],"27":[195,402]}, d = PL[n] || [225, 405], W = card.clientWidth || 363, cw = 84, k = cw / d[0], cx = W * 0.81, cb = 61;
          card.style.setProperty('--hv2w', (768 * k).toFixed(1) + 'px');
          card.style.setProperty('--hv2x', (cx - 384 * k).toFixed(1) + 'px');
          card.style.setProperty('--hv2y', (cb - d[1] * k).toFixed(1) + 'px');
          card.style.setProperty('--hv2cx', cx.toFixed(1) + 'px'); card.style.setProperty('--hv2cb', cb + 'px');
          card.style.setProperty('--hv2cw', cw + 'px'); { const a0 = Math.max(0, cx - 384 * k) / W * 100; card.style.setProperty('--hv2a0', (a0 + 0.5).toFixed(1) + '%'); card.style.setProperty('--hv2a1', Math.min(86, a0 + 11).toFixed(1) + '%'); } card.style.setProperty('--hv2ch', (cw * 1.03).toFixed(1) + 'px'); }
        const bd = card.querySelector('.hv2bd'), src = `assets/ui/badges/lb${n}.webp`; if (bd.getAttribute('src') !== src) bd.src = src;
        card.querySelector('.hv2e').textContent = ($('homeLeagueEntry') || {}).textContent || '';
        const m = (($('homeRoadTxt') || {}).textContent || '').match(/([\d,]+)\s*\/\s*([\d,]+)/);
        const nx = (typeof THEMED_LEAGUES !== 'undefined') && THEMED_LEAGUES[n + 1];
        const nc = card.querySelector('.hv2nc');
        if (m && nx) {
          const a = +m[1].replace(/,/g, ''), z = +m[2].replace(/,/g, '');
          card.querySelector('.hv2t').textContent = a.toLocaleString('en-GB') + '/' + z.toLocaleString('en-GB');
          card.querySelector('.hv2bar b').style.width = Math.max(4, Math.min(100, a / z * 100)) + '%';
          card.querySelector('.hv2g').innerHTML = '';
          nc.src = `assets/ui/leagues/lg_${n}_cup.webp`; nc.hidden = false;
        } else {
          card.querySelector('.hv2t').textContent = troph.toLocaleString('en-GB');
          card.querySelector('.hv2bar b').style.width = '100%'; card.querySelector('.hv2g').innerHTML = ''; nc.src = `assets/ui/leagues/lg_${n}_cup.webp`; nc.hidden = false;
        }
      }
      const g = L.querySelector('.gift'), ready = (typeof giftReady === 'function' && giftReady()) || (typeof calendarReady === 'function' && calendarReady());
      g.classList.toggle('off', !ready); g.querySelector('.tg').hidden = !ready;
      const ib = $('inboxBadge'), dt = L.querySelector('.inbox .dt');
      const cnt = ib && getComputedStyle(ib).display !== 'none' ? ib.textContent.trim() : '';
      dt.textContent = cnt; dt.hidden = !cnt;
      try { const tg = R.querySelector('[data-hv2ev=cup] .tg'), open = typeof cupOpenNow === 'function' && cupOpenNow();
        if (open) { tg.textContent = 'OPEN'; tg.className = 'tg g'; } else { const ms = cupOpensIn(); tg.textContent = ms >= 864e5 ? Math.ceil(ms / 864e5) + 'd' : fmtLeft(ms).replace(/ \d+m$/, ''); tg.className = 'tg'; } } catch (e) {}
      try { const tg = R.querySelector('[data-hv2ev=duel] .tg'), f = duelFreeLeft() > 0; tg.textContent = f ? 'FREE' : ''; tg.className = 'tg g'; tg.hidden = !f; } catch (e) {}
      try { const tg = R.querySelector('[data-hv2ev=tourney] .tg'), dl = passDaysLeftWeek(); tg.textContent = dl + 'd'; tg.className = 'tg'; } catch (e) {}
      const hidden = ov.classList.contains('hidden'); L.style.display = R.style.display = hidden ? 'none' : '';
    } catch (e) {}
  }
  const _u = window.updateMenuHUD;
  if (typeof _u === 'function') window.updateMenuHUD = function () { const r = _u.apply(this, arguments); refresh(); return r; };
  new MutationObserver(refresh).observe(ov, { attributes: true, attributeFilter: ['class'] });
  ['homeRoadTxt', 'homeLeagueName', 'inboxBadge'].forEach(id => { const e = $(id); if (e) new MutationObserver(refresh).observe(e, { childList: true, characterData: true, subtree: true, attributes: true }); });
  flickyPulse(refresh, 4000); refresh();
})();


/* ===== 2.2 duel tables: painted league scenes, cup on plinth, league badge, rim + shadow ===== */
(function duelV22() {
  const PL = {"1":[233,399],"2":[246,408],"3":[202,426],"4":[171,432],"5":[232,400],"6":[205,399],"7":[175,414],"8":[197,429],"9":[192,415],"10":[280,399],"11":[222,444],"12":[233,405],"13":[211,440],"14":[234,405],"15":[219,399],"16":[287,399],"17":[231,404],"18":[204,417],"19":[195,398],"20":[213,399],"21":[209,415],"22":[229,394],"23":[207,399],"24":[218,411],"25":[203,416],"26":[226,408],"27":[195,402]};
  const css = document.createElement('style');
  css.textContent = `
  #duelRes .drScore em{font-size:0!important;flex:none}
  #duelRes .drScore em::after{content:'VS';font-size:30px;line-height:1;color:#ffd24a;text-shadow:0 3px 0 #7a3a00,0 0 8px rgba(0,0,0,.5);-webkit-text-stroke:1px #7a3a00}
  #duelRes .drChat{gap:8px!important}
  #duelRes .drChat button{font-size:14px!important;padding:8px 14px!important;min-height:38px;border-radius:14px!important}
  #duelTables .dtTop{padding-bottom:2px}
  #duelTables .dtTop>b{font-size:22px}
  #duelTables .dtSub{font-size:12.5px;line-height:1.35;padding:2px 16px 0 66px;margin-top:-4px}
  #duelTables .dtCard{border:0!important;border-radius:22px!important;overflow:hidden;background:linear-gradient(#14234a,#0a1430)!important;box-shadow:0 0 0 2.5px color-mix(in srgb,var(--a) 55%,#fff6d8),0 0 0 4px rgba(0,0,0,.45),0 22px 24px rgba(4,10,24,.6),0 8px 8px rgba(0,0,0,.3)!important}
  #duelTables .dtCard.cur{box-shadow:0 0 0 3px #ffd24a,0 0 0 4.5px rgba(0,0,0,.45),0 24px 26px rgba(4,10,24,.65),0 8px 8px rgba(0,0,0,.3)!important}
  #duelTables .dtHero{background:#0b1226 var(--dart) var(--dx,0) var(--dy,0)/var(--dw,100%) auto no-repeat!important;border-bottom:0!important;overflow:hidden}
  #duelTables .dtHero::after{background:linear-gradient(rgba(8,14,32,0) 55%,rgba(8,14,32,.9))!important}
  #duelTables .dtCrest{display:none}
  #duelTables .dtCup{position:absolute;z-index:1;left:50%;transform:translateX(-50%);object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 6px 6px rgba(0,0,0,.5))}
  #duelTables .dtBadge{position:absolute;z-index:2;left:50%;bottom:-2px;transform:translateX(-50%);width:72%;filter:drop-shadow(0 4px 4px rgba(0,0,0,.55))}
  #duelTables .dtName{padding-top:4px}#duelTables .dtName b{display:none}
  #duelTables .dtName small{font-size:12px;color:#c9d6f2}
  #duelTables .dtCard.locked .dtHero{filter:grayscale(.7) brightness(.55)}
  #duelTables .dtLock{z-index:3}
  `;
  document.head.appendChild(css);
  const decorate = () => {
    const el = document.getElementById('duelTables'); if (!el) return;
    const sub = el.querySelector('.dtSub'); if (sub && !sub.dataset.v22) { sub.dataset.v22 = 1; sub.innerHTML = sub.innerHTML.replace(/\s*Bigger tables, bigger pots\s*(·\s*)?/, ' ').replace(/·\s*$/, ''); }
    el.querySelectorAll('.dtCard').forEach(c => {
      const li = +c.dataset.dtli, h = c.querySelector('.dtHero'); if (!h || h.querySelector('.dtCup')) return;
      const d = PL[li] || [225, 405], W = h.clientWidth || 300, H = h.clientHeight || 230, cupW = W * 0.4, k = cupW / d[0], cb = H * 0.62;
      h.style.setProperty('--dart', `url(assets/ui/leagues/lg_${li}_tall.webp)`);
      h.style.setProperty('--dw', (768 * k).toFixed(1) + 'px'); h.style.setProperty('--dx', (W / 2 - 384 * k).toFixed(1) + 'px'); h.style.setProperty('--dy', (cb - d[1] * k).toFixed(1) + 'px');
      h.insertAdjacentHTML('beforeend', `<img class="dtCup" alt="" src="assets/ui/leagues/lg_${li}_cup.webp" style="width:${cupW.toFixed(0)}px;height:${(cupW * 1.03).toFixed(0)}px;top:${(cb - cupW * 1.03).toFixed(0)}px"><img class="dtBadge" alt="" src="assets/ui/badges/lb${li}.webp">`);
    });
  };
  const _o = window.openDuelTables;
  if (typeof _o === 'function') window.openDuelTables = function () { const r = _o.apply(this, arguments); requestAnimationFrame(decorate); return r; };
})();

/* ===== 2.2 cup results use the duel result card (with cup titles), not the plain end screen ===== */
(function cupResultV22() {
  if (typeof window.cupAfterDuel !== 'function' || typeof window.showDuelResult !== 'function') return;
  const _c = window.cupAfterDuel;
  window.cupAfterDuel = function (c, res, line) {
    const c0 = career.coins, run = cupState().run, li = run ? run.li : (c.leagueIdx || 1);
    const r = _c.apply(this, arguments);
    try {
      const got = Math.max(0, career.coins - c0), champ = run && run.champ;
      r.ui = { res: r.res, me: (typeof runs !== 'undefined' ? runs : 0), them: c.rv, myWk: Math.min(c.wkLost, c.wickets), rvWk: c.rvWk, sd: !!c.sd,
        rv: c.rival, coins: got, bag: '', troph: 0, tg: 0, li, streak: 0, cup: true, champ, title: r.title, extra: r.extra, again: r.again };
      window._duelUi = r.ui;
    } catch (e) {}
    return r;
  };
  const _s = window.showDuelResult;
  window.showDuelResult = function (u) {
    _s.apply(this, arguments);
    if (!u || !u.cup) return;
    const el = document.getElementById('duelRes'); if (!el) return;
    const t = el.querySelector('.drTitle'); if (t) { t.textContent = u.title || t.textContent; t.classList.add('cupT'); }
    el.querySelectorAll('.drTile.tro,.drTile.neg').forEach(x => x.remove());
    const rew = el.querySelector('.drRew'), C = GAME_CONFIG.season.cup;
    if (rew && !rew.children.length) {
      const run = cupState().run, done = run ? run.path.filter(p => p.res === 'win').length : 0, total = C.rounds.length;
      rew.innerHTML = `<div class="drPath">${C.rounds.map((n, i) => `<span class="${i < done ? 'w' : i === done && u.res === 'win' && !u.champ ? 'n' : u.res !== 'win' && i === done ? 'x' : ''}"><i></i>${String(n).replace('ROUND OF ', 'LAST ').replace('QUARTER-FINAL', 'QF').replace('SEMI-FINAL', 'SF')}</span>`).join('')}</div>`;
    }
    if (u.extra) { const s = el.querySelector('.drSub'); if (s) s.insertAdjacentHTML('afterend', `<div class="drNote cupX">${u.extra}</div>`); }
    if (u.res !== 'win') el.querySelectorAll('.drNote').forEach(n => { if (/fresh balls/.test(n.textContent)) n.textContent = 'A new cup draw is ready whenever you are'; });
  };
  const css = document.createElement('style');
  css.textContent = `
  #duelRes .drTitle.cupT{font-size:clamp(26px,8vw,40px);line-height:1.05}
  #duelRes .drNote.cupX{color:#ffd24a;font-size:14px;margin:2px 0 4px}
  #duelRes .drPath{display:flex;gap:4px;justify-content:center;flex-wrap:nowrap;width:100%}
  #duelRes .drPath span{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10px;color:#9fb0d6;min-width:46px}
  #duelRes .drPath i{width:26px;height:26px;border-radius:50%;border:2.5px solid #3a4f86;background:#132247}
  #duelRes .drPath span.w{color:#7CF29A}#duelRes .drPath span.w i{background:#2bb24c;border-color:#bff5c8}
  #duelRes .drPath span.n{color:#ffd24a}#duelRes .drPath span.n i{background:#ffd24a;border-color:#fff3c4;box-shadow:0 0 10px rgba(255,210,74,.7)}
  #duelRes .drPath span.x{color:#ff8a7a}#duelRes .drPath span.x i{background:#c42a2a;border-color:#ffc2b8}
  `;
  document.head.appendChild(css);
})();

/* ===== 2.2 Flicky Cup gets its own versus + result look (purple and gold), so it never reads as a normal duel ===== */
(function cupLookV22() {
  const css = document.createElement('style');
  css.textContent = `
  #duelVs.cupVs .vsHead{background:linear-gradient(#7b3fe4,#4a1ea8)!important;border:3px solid #ffd24a!important;color:#fff!important;font-size:17px!important;padding:8px 20px!important;box-shadow:0 4px 0 rgba(0,0,0,.4)}
  #duelVs.cupVs .vsSide.me b,#duelVs.cupVs .vsSide.them b{background:linear-gradient(#8a4cf0,#4a1ea8)!important}
  #duelVs.cupVs .vsSide.me b{border-color:#ffd24a!important}
  #duelVs.cupVs .vsSide.them b{border-color:#c9b6ff!important}
  #duelVs.cupVs .vsMid img{display:none!important}
  #duelVs.cupVs{grid-template-rows:auto 1fr auto auto!important;padding-top:calc(max(var(--hdrTop,6px), 50px) + 20px)!important}
  #duelVs.cupVs .vsSide,#duelVs.cupVs .vsMid{align-self:end;margin-bottom:2vh}
  #duelVs.cupVs .vsSide canvas{max-width:200px!important}
  #duelVs.cupVs .vsSide.me{transform:translateX(16px)}#duelVs.cupVs .vsSide.them{transform:translateX(-16px)}
  #duelVs.cupVs .vsMid{align-self:end!important;margin:0 0 calc(2vh + 96px)!important}
  #duelVs.cupVs .vsSide.them b{background:linear-gradient(#5b5577,#2c2846)!important;border-color:#d8d4ea!important}
  #duelVs.cupVs .vsMid span{font-size:64px}
  #duelVs .cupStake{grid-column:1/-1;display:flex;flex-direction:column;align-items:center;gap:8px;margin:6px 0 16px;animation:vsDrop .5s .3s cubic-bezier(.3,1.5,.5,1) both}
  #duelVs .cupStake b{font-size:17px;letter-spacing:.06em;color:#ff8a7a;text-shadow:0 2px 0 #2a0c1a}
  #duelVs .cupStake .dots{display:flex;gap:6px;padding:7px 12px;border-radius:16px;background:rgba(20,6,50,.7);border:2px solid rgba(255,210,74,.5)}
  #duelVs .cupStake .dots span{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10px;color:#9fb0d6;min-width:44px}
  #duelVs .cupStake .dots i{width:22px;height:22px;border-radius:50%;border:2.5px solid #3a4f86;background:#132247}
  #duelVs .cupStake .dots span.w{color:#7CF29A}#duelVs .cupStake .dots span.w i{background:#2bb24c;border-color:#bff5c8}
  #duelVs .cupStake .dots span.n{color:#ffd24a}#duelVs .cupStake .dots span.n i{background:#ffd24a;border-color:#fff3c4;box-shadow:0 0 10px rgba(255,210,74,.7)}

  #duelVs.cupVs .vsFoot span{background:linear-gradient(#a56cff,#5a24c8)!important;color:#fff!important;box-shadow:0 6px 0 #2a0c6a!important;border-color:#ffd24a!important;text-shadow:0 2px 0 #2a0c6a}
  #duelVs.cupVs .vsFlash{background:radial-gradient(circle,rgba(255,210,74,.55),transparent 60%)!important}
  #duelRes.cupRes .drCard{border-color:#b48cff!important;box-shadow:0 0 0 3px #2a0c6a,0 0 30px rgba(140,90,255,.45)!important;background:linear-gradient(#3a1e7a,#1c0f44)!important}
  #duelRes.cupRes .drP.me{background:linear-gradient(#8a4cf0,#4a1ea8)!important}
  #duelRes.cupRes .drP.them{background:linear-gradient(#5b4a8a,#2c2050)!important}
  #duelRes.cupRes .drTitle::before{content:'';display:block;width:64px;height:64px;margin:-6px auto 2px;background:url(assets/ui/cup_trophy.webp) center/contain no-repeat;filter:drop-shadow(0 4px 4px rgba(0,0,0,.5))}
  `;
  document.head.appendChild(css);
  const _v = window.duelVersus;
  if (typeof _v === 'function') window.duelVersus = function (rival, extra) {
    const r = _v.apply(this, arguments);
    try { const el = document.getElementById('duelVs'); if (!el) return r;
      el.classList.toggle('cupVs', !!(extra && extra.cup));
      if (extra && extra.cup) {
        const li = window._activeLeagueIdx || 1, art = (typeof sceneArt === 'function') ? sceneArt('cup', li) : 'assets/ui/cup_bg.webp';
        el.style.backgroundImage = `linear-gradient(#1a0a40 0%,#1a0a40 calc(max(var(--hdrTop,6px),50px) + 96px),rgba(26,10,64,0) calc(max(var(--hdrTop,6px),50px) + 122px)),linear-gradient(rgba(20,6,50,0) 60%,rgba(20,6,50,.9) 88%),url(${art})`;
        el.style.backgroundSize = '100% 100%,100% 100%,100% auto'; el.style.backgroundPosition = '0 0,0 0,center calc(max(var(--hdrTop,6px),50px) + 96px)'; el.style.backgroundColor = '#1a0a40'; el.style.backgroundRepeat = 'no-repeat';
        if (!el.querySelector('.cupStake')) { const C = GAME_CONFIG.season.cup, run = cupState().run, rd = extra.cupRound || 0, fin = rd === C.rounds.length - 1;
          const dots = C.rounds.map((n, i) => `<span class="${i < rd ? 'w' : i === rd ? 'n' : ''}"><i></i>${String(n).replace('ROUND OF ', 'LAST ').replace('QUARTER-FINAL', 'QF').replace('SEMI-FINAL', 'SF')}</span>`).join('');
          const foot = el.querySelector('.vsFoot'); if (foot) foot.insertAdjacentHTML('beforebegin', `<div class="cupStake"><b>${fin ? 'WIN AND LIFT THE CUP' : 'LOSE AND YOU\'RE OUT'}</b><div class="dots">${dots}</div></div>`); } el.style.backgroundColor = '#1a0a40'; el.style.backgroundRepeat = 'no-repeat';
      } } catch (e) {}
    return r;
  };
  const _s = window.showDuelResult;
  if (typeof _s === 'function') window.showDuelResult = function (u) {
    const r = _s.apply(this, arguments);
    try { const el = document.getElementById('duelRes'); if (el) { el.classList.toggle('cupRes', !!(u && u.cup));
      if (u && u.cup) { const li = u.li || 1, art = (typeof sceneArt === 'function') ? sceneArt('cup', li) : 'assets/ui/cup_bg.webp';
        el.style.backgroundImage = `linear-gradient(rgba(30,10,70,.5),rgba(20,6,50,.92) 70%),url(${art})`; } } } catch (e) {}
    return r;
  };
})();


/* ===== 2.2 match result: painted league scene, league panel instead of trophy road, bigger bag, clearer loss coins, one hero button ===== */
(function resultV22() {
  const PL = {"1":[233,399],"2":[246,408],"3":[202,426],"4":[171,432],"5":[232,400],"6":[205,399],"7":[175,414],"8":[197,429],"9":[192,415],"10":[280,399],"11":[222,444],"12":[233,405],"13":[211,440],"14":[234,405],"15":[219,399],"16":[287,399],"17":[231,404],"18":[204,417],"19":[195,398],"20":[213,399],"21":[209,415],"22":[229,394],"23":[207,399],"24":[218,411],"25":[203,416],"26":[226,408],"27":[195,402]};
  const css = document.createElement('style');
  css.textContent = `
  #resultScreen.r2 #r2ArtCanvas{opacity:0}
  #resultScreen.r2 #r2Art{height:max(280px, calc(100dvh - 404px - env(safe-area-inset-bottom,0px)))!important}
  #resultScreen.r2 #r2Road.v22{margin-top:26px!important;margin-bottom:6px}
  #resultScreen.r2{background:linear-gradient(rgba(18,48,99,0) 0,rgba(18,48,99,0) 30%,rgba(18,48,99,.18) 36%,rgba(18,48,99,.5) 42%,rgba(18,48,99,.82) 48%,#123063 55%,#0a1d3d 74%,#01162C 100%),#123063 var(--r2art) center top/100% auto no-repeat!important}
  #resultScreen.r2 #r2Art{background:none!important}
  html body #resultScreen.r2 #r2Art::after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(6,12,30,.35),rgba(6,12,30,0) 30%)!important;pointer-events:none;z-index:1}
  #resultScreen.r2 #r2Player{height:min(330px, calc(100dvh - 404px - env(safe-area-inset-bottom,0px) - max(var(--insT),6px) - 78px))!important;left:12px!important;bottom:14px!important}
  #resultScreen.r2 #r2HeroR{width:58%!important;z-index:3}
  #resultScreen.r2 .r2Rew img#r2BagImg{width:58px!important;height:52px!important;margin-top:-6px;filter:drop-shadow(0 3px 3px rgba(0,0,0,.5))}
  #r2Road.v22{position:relative;height:86px;margin-top:22px;border-radius:18px!important;border:2.5px solid #ffd98a!important;box-shadow:0 0 0 1.5px rgba(0,0,0,.5),0 8px 14px rgba(0,0,0,.45)!important;background:#0b1226 var(--rart) var(--rx,0) var(--ry,0)/var(--rw,260px) auto no-repeat!important;padding:0!important;overflow:visible}
  #r2Road.v22::before{content:'';position:absolute;inset:0;border-radius:15.5px;background:linear-gradient(90deg,rgb(8,14,32) 0%,rgb(8,14,32) var(--ra0,50%),rgba(8,14,32,0) var(--ra1,70%));pointer-events:none}
  #r2Road.v22 #r2RoadHead{display:none}
  #r2Road.v22 .rbd{position:absolute;left:2px;top:-20px;height:74px;max-width:56%;object-fit:contain;object-position:0 50%;filter:drop-shadow(0 4px 4px rgba(0,0,0,.55));z-index:2}
  #r2Road.v22 .rcup{position:absolute;transform:translateX(-50%);object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 4px 4px rgba(0,0,0,.55));z-index:2}
  #r2Road.v22 .rrow{position:absolute;left:12px;right:24%;bottom:7px;display:flex;align-items:center;gap:7px;z-index:2;font:400 12px 'Lilita One',sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.6);white-space:nowrap}
  #r2Road.v22 .rrow i.hIco{width:16px;height:16px;flex:none}
  #r2Road.v22 #r2RoadBar{flex:1;height:10px!important;border:0!important;border-radius:6px!important;background:rgba(0,0,0,.55)!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.6)}
  #r2Road.v22 #r2RoadFill{border-radius:6px;box-shadow:inset 0 2px 0 rgba(255,255,255,.5)}
  #r2Road.v22 .rnx{color:#ffd24a}
  #resultScreen.r2 #r2Btns{display:grid!important;grid-template-columns:1fr 2.1fr 54px!important;gap:8px!important;align-items:center;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 10px)!important}
  html body #resultScreen.r2 #rs-menuBtn,html body.rsTight #resultScreen.r2 #rs-menuBtn{order:1;width:auto!important;height:58px!important;font-size:17px!important}
  html body #resultScreen.r2 .r2Rew{height:104px!important}
  html body #r2Wrap{gap:10px!important}
  #resultScreen.r2 #r2Road.v22{margin-top:22px!important}
  #resultScreen.r2 #rs-playAgainBtn{order:2;height:66px!important;width:auto!important}
  #resultScreen.r2 #r2Share{order:3;height:58px!important;width:54px!important}
  #resultScreen.r2 .rs-playLabel{font-size:24px!important}
  #resultScreen.r2 .rs-playCost{font-size:18px!important;opacity:1!important;margin-top:2px!important}
  #resultScreen.r2 .rs-playCost .hIco{width:21px!important;height:21px!important}
  #resultScreen.r2 .r2Rew .hIco{width:46px!important;height:46px!important}
  #resultScreen.r2 .r2Rew img#r2BagImg{width:70px!important;height:56px!important;margin-top:-6px}
  #resultScreen.r2 .r2Rew b{font-size:28px!important}
  #resultScreen.r2 .r2Rew small{font-size:11px!important}
  #resultScreen.r2 #r2HeroR{top:calc(max(var(--insT),6px) + 72px)!important;gap:6px!important}
  #resultScreen.r2 #r2HeroR #r2Ribbon{font-size:44px!important;padding:6px 18px!important}
  #resultScreen.r2 #r2Pills{top:calc(max(var(--insT),6px) + 12px)!important}
  #resultScreen.r2 #r2Team{top:calc(max(var(--insT),6px) + 13px)!important}
  #resultScreen.r2 #r2HeroR #r2Runs{font-size:88px!important}
  #resultScreen.r2 #r2HeroR #r2ScoreTop{margin-right:22px}
  #resultScreen.r2 #r2HeroR::before{content:'';position:absolute;z-index:-1;left:-14%;right:-8%;top:-6%;bottom:-8%;background:radial-gradient(closest-side,rgba(6,12,30,.62),rgba(6,12,30,.35) 60%,rgba(6,12,30,0));pointer-events:none}
  #resultScreen.r2 .r2cup{position:absolute;z-index:0;transform:translateX(-50%);object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 6px 6px rgba(0,0,0,.5));pointer-events:none;animation:r2cupIn .6s cubic-bezier(.3,1.5,.5,1) .5s both}
  #resultScreen.r2.cupWin #r2HeroR{top:var(--hrTop)!important;width:62%!important;gap:3px!important}
  #resultScreen.r2.cupWin #r2HeroR #r2Ribbon{font-size:40px!important;padding:2px 10px!important}
  #resultScreen.r2.cupWin #r2HeroR #r2Runs{font-size:74px!important}
  #resultScreen.r2.cupWin #r2HeroR #r2Stars{transform:scale(.85);transform-origin:100% 0;margin:-4px 0 -8px}
  #resultScreen.r2 #r2Stars i.on{animation:r2starPop .5s cubic-bezier(.3,1.8,.5,1) both}
  #resultScreen.r2 #r2Stars i.on:nth-child(2){animation-delay:.15s}#resultScreen.r2 #r2Stars i.on:nth-child(3){animation-delay:.3s}
  @keyframes r2starPop{0%{transform:scale(0) rotate(-40deg)}100%{transform:scale(1) rotate(0)}}
  #resultScreen.r2 .r2best{display:inline-block;margin:0 0 2px;padding:3px 10px;border-radius:10px;background:linear-gradient(#ffe066,#f7a81b);color:#5a2a00;font-size:14px;letter-spacing:.04em;border:2px solid #fff3c4;box-shadow:0 3px 0 #a5560a;animation:r2starPop .5s .6s cubic-bezier(.3,1.8,.5,1) both}
  html body #resultScreen.r2 #r2Double{height:44px!important;font-size:15px!important;background:linear-gradient(#3fae5a,#27863f)!important;border-width:2px!important;box-shadow:0 3px 0 #155a26!important;opacity:.95}
  #resultScreen.r2 .r2trofly{position:fixed;z-index:20000;width:30px;height:30px;left:0;top:0;transition:transform .7s cubic-bezier(.4,0,.2,1),opacity .2s .65s;pointer-events:none}
  #r2Road.v22{transition:transform .12s}#r2Road.v22.bump{transform:scale(1.03)}
  #resultScreen.r2 #r2Extras .r2Badge.gold{display:none}
  #resultScreen.r2 #r2ScoreTop{position:relative}
  #resultScreen.r2 #r2ScoreTop .r2best{position:absolute;right:calc(100% + 6px);top:18px;white-space:nowrap}
  #resultScreen.r2.cupWin.tight #r2StatLine{display:none}
  @keyframes r2cupIn{0%{opacity:0;transform:translateX(-50%) translateY(-30px) scale(.7)}100%{opacity:1;transform:translateX(-50%)}}
  `;
  document.head.appendChild(css);
  const _s = window.showResultScreen;
  if (typeof _s !== 'function') return;
  window.showResultScreen = function (d) {
    const r = _s.apply(this, arguments);
    try {
      const $ = id => document.getElementById(id);
      const li = (d && d.activeLgIdx) || selectedLeagueIdx() || 1;
      const art = $('resultScreen'); if (art) art.style.setProperty('--r2art', `url(assets/ui/leagues/lg_${li}_tall.webp)`);
      // the cup sits on its plinth when you win; the plinth stays bare when you lose
      { const host = $('r2Art'), old = host && host.querySelector('.r2cup'); if (old) old.remove();
        if (host && d && d.beatTarget) { const W = document.getElementById('resultScreen').clientWidth || 393, k = W / 768, dd = PL[li] || [225, 405];
          const cw = dd[0] * k, im = document.createElement('img'); im.className = 'r2cup'; im.alt = ''; im.src = `assets/ui/leagues/lg_${li}_cup.webp`;
          Object.assign(im.style, { left: (W / 2) + 'px', width: cw + 'px', height: (cw * 1.03) + 'px', top: (dd[1] * k - cw * 1.03) + 'px' }); host.appendChild(im); }
        const rs = $('resultScreen'); rs.classList.toggle('cupWin', !!(d && d.beatTarget));
        if (d && d.beatTarget) { const dd = PL[li] || [225, 405], W = rs.clientWidth || 393, k = W / 768; rs.style.setProperty('--hrTop', (dd[1] * k + 2).toFixed(0) + 'px');
          requestAnimationFrame(() => { const rw = $('r2Rewards').getBoundingClientRect().top, need = dd[1] * k + 232; rs.classList.toggle("tight", rw < need + 34); }); } }
      // NEW BEST tag
      { const sc = $('r2ScoreTop'), old = document.querySelector('#resultScreen .r2best'); if (old) old.remove();
        if (d && d.isNewBest && sc) sc.insertAdjacentHTML('afterbegin', '<span class="r2best">NEW BEST!</span>'); }
      if (d && d.isNewBest && d.beatTarget) { try { track('review_best_win', { runs: d.runs }); } catch (e) {} }   // Dec 7: review ask on a winning new best
      // trophies fly into the league panel
      if (d && d.trophyDelta > 0) setTimeout(() => { try {
        const a = $('r2Trophy'), b = document.querySelector('#r2Road.v22 .rrow .hIco'); if (!a || !b) return;
        const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(), n = Math.min(6, d.trophyDelta + 2);
        for (let i = 0; i < n; i++) { const f = document.createElement('i'); f.className = 'hIco hi-trophy r2trofly';
          f.style.transform = `translate(${ra.left + ra.width / 2 - 15 + (Math.random() * 30 - 15)}px,${ra.top + 20}px)`; $('resultScreen').appendChild(f);
          setTimeout(() => { f.style.transform = `translate(${rb.left - 7}px,${rb.top - 7}px) scale(.6)`; f.style.opacity = '0'; }, 40 + i * 80);
          setTimeout(() => { f.remove(); if (i === n - 1) { const r = $('r2Road'); r.classList.add('bump'); setTimeout(() => r.classList.remove('bump'), 260); try { playTone({ freq: 1100, duration: .08, volume: .08 }); } catch (e) {} } }, 800 + i * 80); }
      } catch (e) {} }, 2300);
      // loss coin label
      if (d && !d.beatTarget && d.entryPaid) { $('r2CoinsSub').textContent = d.coinsEarned >= d.entryPaid ? 'ENTRY REFUNDED' : d.coinsEarned ? `ENTRY · ${d.coinsEarned.toLocaleString()} BACK` : 'ENTRY'; }   // Dec 7 sweep: "+0 · ENTRY · 75 BACK" read oddly
      // league panel in place of the trophy road
      const road = $('r2Road');
      if (road) {
        road.classList.add('v22');
        const ci = currentLeagueIdx(), cur = THEMED_LEAGUES[ci], nx = THEMED_LEAGUES[ci + 1];
        if (!road.querySelector('.rrow')) {
          road.insertAdjacentHTML('afterbegin', '<img class="rbd" alt=""><img class="rcup" alt=""><div class="rrow"><i class="hIco hi-trophy"></i><span class="rt"></span></div>');
          road.querySelector('.rrow').appendChild($('r2RoadBar'));
          road.querySelector('.rrow').insertAdjacentHTML('beforeend', '<span class="rn"></span>');
        }
        road.querySelector('.rbd').src = `assets/ui/badges/lb${ci}.webp`;
        road.querySelector('.rt').textContent = nx ? `${trophyState.count.toLocaleString('en-GB')}/${nx.unlock.toLocaleString('en-GB')}` : trophyState.count.toLocaleString('en-GB');
        road.querySelector('.rn').innerHTML = nx ? `NEXT <span class="rnx">${String(nx.name).split(' ')[0]}</span>` : '<span class="rnx">TOP LEAGUE</span>';
        const W = road.clientWidth || 360, dd = PL[ci] || [225, 405], cw = 80, k = cw / dd[0], cx = W * 0.84, cb = 60;
        road.style.setProperty('--rart', `url(assets/ui/leagues/lg_${ci}_tall.webp)`);
        road.style.setProperty('--rw', (768 * k).toFixed(1) + 'px'); road.style.setProperty('--rx', (cx - 384 * k).toFixed(1) + 'px'); road.style.setProperty('--ry', (cb - dd[1] * k).toFixed(1) + 'px');
        const a0 = Math.max(0, cx - 384 * k) / W * 100; road.style.setProperty('--ra0', (a0 + .5).toFixed(1) + '%'); road.style.setProperty('--ra1', (a0 + 11).toFixed(1) + '%');
        const cup = road.querySelector('.rcup'); cup.src = `assets/ui/leagues/lg_${ci}_cup.webp`;
        Object.assign(cup.style, { left: cx + 'px', width: cw + 'px', height: (cw * 1.03) + 'px', top: (cb - cw * 1.03) + 'px' });
      }
    } catch (e) {}
    return r;
  };
})();

// ── MODES (Nov 27, Joe): the Events screen becomes MODES. A slim "Just play" row (Nets, Friends) sits above
// the "Compete" posters; "i HOW IT WORKS" loses the i; the nav button reads MODES (trophy icon stays).
(function modesV22() {
  if (window.__modesV22) return; window.__modesV22 = 1;
  const css = document.createElement('style'); css.textContent = `
  .jpLbl{font-family:'Lilita One',sans-serif;color:#9fb4dc;font-size:15px;letter-spacing:.08em;margin:4px 4px 8px;display:flex;align-items:center;gap:8px}
  .jpLbl:after{content:'';flex:1;height:2px;background:linear-gradient(90deg,rgba(159,180,220,.45),transparent)}
  .jpRow{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 12px}
  .jpT{position:relative;height:80px;border-radius:18px;border:3px solid #050A14;box-shadow:0 5px 0 rgba(0,0,0,.45);overflow:hidden;background:#101a33 center/cover no-repeat;display:flex;flex-direction:column;justify-content:flex-end;padding:0 40px 9px 12px;text-align:left;font-family:'Lilita One',sans-serif;cursor:pointer}
  .jpT:before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,16,36,.92) 0,rgba(8,16,36,.7) 48%,rgba(8,16,36,.05) 100%)}
  .jpT:after{content:'';position:absolute;inset:0;border-radius:15px;box-shadow:0 0 0 2px var(--c) inset;pointer-events:none}
  .jpT:active{transform:translateY(2px)}
  .jpT b{position:relative;font-size:23px;line-height:1;font-weight:400;color:#fff;text-shadow:0 2px 0 #050A14}
  .jpT small{position:relative;font-size:11px;color:#c8d6f0;letter-spacing:.03em;margin-top:3px;white-space:nowrap}
  .jpT .go{position:absolute;right:8px;bottom:8px;width:30px;height:30px;border-radius:50%;background:var(--c);border:2px solid #050A14;box-shadow:0 2px 0 #050A14;display:grid;place-items:center}
  .jpT .go:before{content:'';width:8px;height:8px;border:solid #fff;border-width:3px 3px 0 0;transform:translateX(-2px) rotate(45deg)}
  .jpT .tag{position:absolute;top:7px;right:8px;background:var(--c);color:#fff;font-size:12px;padding:1px 8px;border-radius:9px;border:2px solid #050A14}`;
  document.head.appendChild(css);
  const label = () => { try { const nb = document.getElementById('eventsNavBtn'); if (!nb) return;
      const s = [...nb.querySelectorAll('*')].find(y => y.children.length === 0 && /EVENTS/.test(y.textContent)); if (s) s.textContent = 'MODES';
      else for (const n of nb.childNodes) if (n.nodeType === 3 && /EVENTS/.test(n.textContent)) n.textContent = n.textContent.replace('EVENTS', 'MODES'); } catch (e) {} };
  label(); setTimeout(label, 500); setTimeout(label, 2500);
  const _r = window.renderCompeteV2; if (typeof _r !== 'function') return;
  window.renderCompeteV2 = function () { const r = _r.apply(this, arguments);
    try { const pn = document.getElementById('competePanel'), sh = pn && pn.querySelector('.sh3'), car = sh && sh.querySelector('.evCarousel'); if (!car) return r;
      const tl = pn.querySelector('.evTop'); if (tl) { const t = [...tl.querySelectorAll('*')].find(x => x.children.length === 0 && /EVENTS/.test(x.textContent)); if (t) t.textContent = 'MODES'; }
      sh.querySelectorAll('.evHow').forEach(x => { x.textContent = x.textContent.replace(/^\s*i\s+/, ''); });
      if (!sh.querySelector('.jpRow')) { const w = document.createElement('div');
        w.innerHTML = `<div class="jpLbl">JUST PLAY</div><div class="jpRow">
          <button class="jpT" data-jp="nets" style="--c:#3b82f6;background-image:url(assets/ui/deck_ground.webp)"><span class="tag">FREE PLAY</span><b>NETS</b><small>PRACTICE · NO ENTRY</small><i class="go"></i></button>
          <button class="jpT" data-jp="friends" style="--c:#22a050;background-image:url(assets/ui/web/hero.webp)"><b>FRIENDS</b><small>CHALLENGE A MATE</small><i class="go"></i></button>
        </div><div class="jpLbl">COMPETE</div>`;
        car.parentNode.insertBefore(w, car); }
    } catch (e) {}
    label(); return r; };
  document.addEventListener('click', e => { const b = e.target && e.target.closest && e.target.closest('[data-jp]'); if (!b) return;
    e.stopImmediatePropagation(); e.preventDefault(); try { playUiTap(); hapticTap(); } catch (er) {}
    try { document.getElementById('competePanel').classList.remove('show'); } catch (er) {}
    if (b.dataset.jp === 'nets') { try { closeAllScreens(); } catch (er) {} try { playNets(); } catch (er) {} }
    else { try { Mates.render(); const m = document.getElementById('matesPanel'); if (m) m.classList.add('show'); } catch (er) {} } }, true);
})();
// Nov 27: the old home badges (Pass bar, Album, event badge, Missions) from the earlier layout appeared over the new side rails a few
// seconds after the home opened. The new home doesn't use them; the Pass lives on MODES.
(function () { const s = document.createElement('style');
  s.textContent = '#overlay #v2pass,#overlay #v2alB,#overlay #v2evB,#overlay #todayBtn{display:none!important}';
  document.head.appendChild(s); })();
// Nov 27: coin pill clipped "5,000" to "5,00" — give coins more room than the trophy pill
(function () { const s = document.createElement('style');
  s.textContent = '#homeTop #homeCoinPill{flex:1.35 1 0!important}#homeTop #homeTroPill{flex:.8 1 0!important}';
  document.head.appendChild(s); })();

// Nov 27 (Joe): the sticker album lives on the Bags screen (stickers come from bags) — a pill left of the free-bags timer
(function () {
  const css = document.createElement('style'); css.textContent = `
  .albPill{position:absolute;left:10px;z-index:3;height:38px;box-sizing:border-box;display:flex;align-items:center;gap:5px;padding:0 10px 0 6px;border-radius:19px;border:2px solid #2a1606;background:linear-gradient(#fdf4dc,#e8d09b);box-shadow:0 3px 0 rgba(42,22,6,.55);color:#4a2a0c;font:14px/1 'Lilita One',sans-serif;cursor:pointer}
  .albPill b{font-weight:400;color:#b3261e}
  #chestSlotsGrid ~ .oddsBtn, .bagFreeBar ~ .oddsBtn, .oddsBtn{box-sizing:border-box}
  .bagFreeBar{margin-top:8px!important;box-shadow:0 3px 0 rgba(42,22,6,.55)!important;white-space:nowrap!important;height:38px!important;box-sizing:border-box!important;padding-left:5px!important;padding-right:10px!important;gap:4px!important;font-size:14px!important}
  .bagFreeBar .bIcon{width:26px!important;height:26px!important}
  .albPill i{position:relative;margin-right:2px;width:26px!important;height:26px!important;background:none!important;border:0!important;box-shadow:none!important}
  .albPill i:before,.albPill i:after{content:'';position:absolute;top:2px;width:14px;height:20px;border-radius:3px;border:2px solid #fff;outline:1.5px solid #2a1606;background:center/cover}
  .albPill i:before{left:0;transform:rotate(-12deg);background-image:url(assets/ui/leagues/lg_2_bg.webp)}
  .albPill i:after{left:8px;transform:rotate(10deg);background-image:url(assets/ui/leagues/lg_1_bg.webp)}
  .albPill i{width:22px;height:26px;border-radius:4px;border:2px solid #050A14;background:linear-gradient(90deg,#c0392b 0 22%,#FFC93A 22% 30%,#e9573f 30%);box-shadow:inset -2px 0 0 rgba(0,0,0,.2)}
  .albPill .n{position:absolute;top:-8px;right:-6px;min-width:18px;height:18px;border-radius:9px;background:#e0352b;border:2px solid #050A14;font-size:11px;display:grid;place-items:center;padding:0 3px}`;
  document.head.appendChild(css);
  const _rf = window.renderFreeBar; if (typeof _rf !== 'function') return;
  window.renderFreeBar = function (el) { const r = _rf.apply(this, arguments);
    try { if (!el || !el.parentElement) return r;
      const mp = (typeof career !== 'undefined' && career.matchesPlayed) || 0; let b = el.parentElement.querySelector(':scope > .albPill');
      if (mp < 10 || typeof window.openFlickyAlbum !== 'function') { if (b) b.remove(); el.style.transform = ''; return r; }
      if (!b) { b = document.createElement('button'); b.className = 'albPill'; b.addEventListener('click', e => { e.stopPropagation(); try { playUiTap(); } catch (er) {} window.openFlickyAlbum(); }); el.parentElement.insertBefore(b, el.nextSibling);
        if (getComputedStyle(el.parentElement).position === 'static') el.parentElement.style.position = 'relative'; }
      const a = SAVE.section('album'), have = a.have || {}, li = Math.max(1, selectedLeagueIdx()), pg = window.v2AlbumPage ? window.v2AlbumPage(li) : [], got = pg.filter(x => have[x.id]).length, nw = a.fresh || 0;
      b.innerHTML = `<i></i>ALBUM <b>${got}/${pg.length}</b>${nw ? `<span class="n">${nw}</span>` : ''}`;
      b.style.top = (el.offsetTop + (el.offsetHeight - 38) / 2) + 'px';
      // one row, equal 8px gaps: [ALBUM] [free bags timer] [i]
      requestAnimationFrame(() => { try { el.style.transform = ''; const pr = el.parentElement.getBoundingClientRect(), ar = b.getBoundingClientRect(), er = el.getBoundingClientRect();
        const ob = el.parentElement.querySelector('.oddsBtn'); if (ob) { ob.style.width = ob.style.height = '38px'; ob.style.boxShadow = '0 3px 0 rgba(42,22,6,.55)'; ob.style.top = (el.offsetTop) + 'px'; }
        const ir = ob ? ob.getBoundingClientRect() : { left: pr.right - 12 }; const room = ir.left - 8 - (ar.right + 8);
        
        const sp = el.querySelector('span'); if (sp && /Free bags in /.test(sp.innerHTML)) sp.innerHTML = sp.innerHTML.replace('Free bags in ', 'Free bags ');
        const er2 = el.getBoundingClientRect(), gap = (ir.left - ar.right - er2.width) / 2; el.style.transform = `translateX(${Math.round(ar.right + gap - er2.left)}px)`; } catch (e) {} });
    } catch (e) {}
    return r; };
})();

// ── ONE OVER (Nov 27, Joe): a weekend event like Golf Clash's Golden Shot. One over (6 balls, 1 wicket) at your ground.
// Your runs pick ONE bag from the ladder; each bag can only be won once a weekend. First go each weekend is free; more goes
// are real money (£0.99 one / £4.99 six — placeholders). Home tile sits bottom left beside PLAY on Fri–Sun.
(function oneOver() {
  if (window.__oneOver) return; window.__oneOver = 1;
  const TIERS = [{ t: 30, bag: 'platinum', c: '#8A5CF6' }, { t: 25, bag: 'gold', c: '#e0a01a' }, { t: 20, bag: 'silver', c: '#7d8aa3' }, { t: 15, bag: 'bronze', c: '#b0652a' }, { t: 10, bag: 'wooden', c: '#7a5233' }];
  const DAYS = [5, 6, 0], MIN_MATCHES = 3;
  // Nov 27 (Joe): a different special ground each weekend until bespoke One Over grounds are painted
  const GROUNDS = [{ k: 'te_evening', n: 'EVENING SPECIAL' }, { k: 'te_twilight', n: 'PIER AT TWILIGHT' }, { k: 'te_dusk', n: 'CARNIVAL BEACH' }, { k: 'te_bigground', n: 'FESTIVAL NIGHT' }, { k: 'te_afterglow', n: 'FORT AT SUNSET' }];
  const ooGround = () => { const w = wkKey().split('-').map(Number), n = Math.floor(Date.UTC(w[0], w[1] - 1, w[2]) / 6048e5); return GROUNDS[((n % GROUNDS.length) + GROUNDS.length) % GROUNDS.length]; };
  const $ = id => document.getElementById(id);
  const tapS = () => { try { playUiTap(); hapticTap(); } catch (e) {} };
  const now = () => (typeof _nowDate === 'function' ? _nowDate() : new Date());
  const wkKey = () => { const d = now(), back = (d.getDay() + 2) % 7, f = new Date(d.getFullYear(), d.getMonth(), d.getDate() - back); return `${f.getFullYear()}-${f.getMonth() + 1}-${f.getDate()}`; };
  const st = () => { const o = SAVE.section('oneover'); if (o.wk !== wkKey()) { o.wk = wkKey(); o.free = 1; o.won = {}; o.best = 0; } o.paid = o.paid || 0; o.won = o.won || {}; return o; };
  const save = () => { try { SAVE.save(); } catch (e) {} };
  const mp = () => (typeof career !== 'undefined' && career.matchesPlayed) || 0;
  const isOn = () => (window.OO_ALWAYS || DAYS.includes(now().getDay())) && mp() >= MIN_MATCHES && !(typeof TEASER !== 'undefined' && TEASER);
  const left = () => { const d = now(), add = (8 - d.getDay()) % 7 || 7, m = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (d.getDay() === 1 ? 7 : add)); return Math.max(0, m - d); };
  const fmtL = ms => { const h = Math.floor(ms / 36e5), dd = Math.floor(h / 24); return dd ? `${dd}D ${h % 24}H` : `${h}H ${Math.floor(ms / 6e4) % 60}M`; };
  const img = b => (typeof CHEST_IMG_SRC !== 'undefined' && CHEST_IMG_SRC[b]) || '';
  const nm = b => (typeof bagNm === 'function' ? bagNm(b) : b.toUpperCase());
  const allWon = o => TIERS.every(x => o.won[x.bag]);
  const price = (id, g) => (typeof storePrice === 'function' ? storePrice(id, g) : '£' + g);

  const css = document.createElement('style'); css.textContent = `
  #ooTile{position:fixed;left:12px;z-index:40;width:96px;border-radius:18px;border:3px solid #050A14;background:radial-gradient(circle at 50% 30%,#2b5fb8,#0f2550 70%);box-shadow:0 0 0 2px #FFC93A inset,0 5px 0 #050A14;display:none;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 0 6px;box-sizing:border-box;font-family:'Lilita One',sans-serif;color:#fff;cursor:pointer}
  body.ooOn #ooTile{display:flex}
  #ooTile .ball{position:absolute;top:-24px;left:-12px;width:34px;filter:drop-shadow(0 3px 0 #050A14)}
  #ooTile b{font-weight:400;font-size:19px;line-height:.92;color:#FFC93A;text-shadow:0 2px 0 #050A14;text-align:center}
  #ooTile .rb{margin-top:4px;background:linear-gradient(#45c24a,#23912a);border:2px solid #050A14;border-radius:8px;font-size:12px;padding:1px 7px;white-space:nowrap}
  #ooTile .rb.gold{background:linear-gradient(#ffd34d,#f0a21a)}#ooTile .rb.dim{background:#46556f}
  #ooTile .tm{position:absolute;top:-10px;right:-8px;background:#e0352b;border:2px solid #050A14;border-radius:9px;font-size:11px;padding:1px 6px;white-space:nowrap}
  #ooScr,#ooRes{position:fixed;inset:0;z-index:400;display:none;font-family:'Lilita One',sans-serif;color:#fff;overflow:hidden;background:#0a1b3c}
  #ooScr.show,#ooRes.show{display:block}
  .ooBg{position:absolute;inset:-10px;background:url(assets/ui/home_bg_v5.webp) center/cover;filter:blur(3px) brightness(.5)}
  .ooLogo{position:absolute;left:0;right:0;text-align:center;font-size:46px;line-height:.9;background:linear-gradient(#fff3a8,#FFC93A 45%,#e88a10);-webkit-background-clip:background;-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 #5a2a00) drop-shadow(0 0 2px #5a2a00) drop-shadow(0 6px 6px rgba(0,0,0,.5))}
  .ooHdr{position:absolute;left:22px;right:22px;border-radius:20px;border:3px solid #050A14;background:linear-gradient(#1c3a78,#132a58);box-shadow:0 0 0 2px #FFC93A inset,0 5px 0 #050A14;text-align:center;padding:40px 8px 12px}
  .ooHdr b{font-weight:400;font-size:23px;display:block}.ooHdr small{font-size:13px;color:#9fb4dc;letter-spacing:.03em}
  .ooCall{position:absolute;left:0;right:0;text-align:center;font-size:20px;text-shadow:0 3px 0 #050A14}
  .ooLad{position:absolute;left:22px;right:22px;border-radius:20px;border:3px solid #050A14;background:linear-gradient(#0f2550,#0a1b3c);box-shadow:0 5px 0 #050A14;padding:10px 10px 6px;display:flex;flex-direction:column;gap:7px}
  .ooRow{position:relative;height:50px;display:flex;align-items:center;gap:8px}
  .ooRow img{width:56px;height:44px;object-fit:contain;filter:drop-shadow(0 3px 0 rgba(0,0,0,.5))}
  .ooRow .nm{flex:1;height:38px;border-radius:12px;border:3px solid #050A14;background:#e9f0ff;color:#0a1b3c;font-size:18px;display:flex;align-items:center;padding-left:12px;box-sizing:border-box}
  .ooRow .rn{width:70px;height:42px;border-radius:12px;border:3px solid #050A14;background:var(--c);display:flex;align-items:center;justify-content:center;font-size:22px;text-shadow:0 2px 0 rgba(0,0,0,.45);box-sizing:border-box}
  .ooRow.got .nm{background:#b9c4da;color:#5a6a8c}.ooRow.got img{filter:grayscale(.8) brightness(.8)}
  .ooRow .tick{position:absolute;left:24px;top:24px;background:#23912a;border:2px solid #050A14;border-radius:8px;font-size:11px;padding:0 5px}
  .ooBtns{position:absolute;left:22px;right:22px;display:flex;gap:10px}
  .ooBtn{flex:1;height:68px;border-radius:16px;border:3px solid #050A14;box-shadow:0 5px 0 #050A14;display:flex;flex-direction:column;align-items:center;justify-content:center;font:22px/1 'Lilita One',sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.4);cursor:pointer}
  .ooBtn small{font-size:19px;margin-top:3px}.ooBtn:active{transform:translateY(3px);box-shadow:0 2px 0 #050A14}
  .ooBtn.g{background:linear-gradient(#5fd35f,#23912a)}.ooBtn.bl{background:linear-gradient(#4b8ef0,#2a62c4)}.ooBtn.gd{background:linear-gradient(#ffd34d,#f0a21a)}.ooBtn[disabled]{filter:grayscale(.7);opacity:.7}
  .ooFoot{position:absolute;left:0;right:0;text-align:center;font-size:14px;color:#c8d6f0}
  #ooStrip{position:fixed;left:10px;right:10px;bottom:calc(env(safe-area-inset-bottom,0px) + 10px);z-index:60;height:58px;border-radius:16px;border:3px solid #050A14;background:rgba(10,27,60,.86);box-shadow:0 4px 0 #050A14;display:none;pointer-events:none;font-family:'Lilita One',sans-serif;color:#fff}
  #ooStrip.on{display:block}
  #ooStrip .bar{position:absolute;left:16px;right:16px;top:36px;height:8px;border-radius:4px;background:#26375a}
  #ooStrip .bar i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:linear-gradient(90deg,#ffd34d,#f0a21a);transition:width .4s}
  #ooStrip .s{position:absolute;top:2px;width:40px;margin-left:-20px;text-align:center}
  #ooStrip .s img{width:34px;height:26px;object-fit:contain;filter:drop-shadow(0 2px 0 #050A14) grayscale(.6) brightness(.75)}
  #ooStrip .s.hit img{filter:drop-shadow(0 0 6px #ffd34d)}#ooStrip .s.got img{filter:grayscale(1) brightness(.5)}
  #ooStrip .s span{display:block;font-size:11px;margin-top:12px;text-shadow:0 2px 0 #050A14}
  #ooStrip .me{position:absolute;top:28px;width:30px;margin-left:-15px;height:22px;border-radius:8px;border:2px solid #050A14;background:#fff;color:#0a1b3c;font-size:14px;display:flex;align-items:center;justify-content:center;transition:left .4s}
  .ooRays{position:absolute;left:50%;top:38%;width:760px;height:760px;margin:-380px 0 0 -380px;border-radius:50%;background:repeating-conic-gradient(rgba(255,201,58,.15) 0 10deg,transparent 10deg 20deg)}
  .ooWon{position:absolute;left:0;right:0;text-align:center}
  .ooWon .h{font-size:38px;line-height:1;color:#FFC93A;text-shadow:0 3px 0 #5a2a00,0 0 2px #5a2a00;padding:0 16px}
  .ooWon img{width:190px;margin-top:16px;filter:drop-shadow(0 10px 10px rgba(0,0,0,.5))}
  .ooWon .runs{font-size:60px;line-height:1;margin-top:8px;text-shadow:0 4px 0 #050A14}.ooWon .runs small{font-size:20px;color:#9fb4dc}
  .ooBalls{display:flex;gap:6px;justify-content:center;margin-top:8px}
  .ooBalls i{width:36px;height:30px;border-radius:9px;border:3px solid #050A14;font-style:normal;font-size:17px;display:flex;align-items:center;justify-content:center;background:#0a1b3c;box-sizing:border-box}
  .ooNxt{position:absolute;left:28px;right:28px;border-radius:16px;border:3px solid #050A14;background:#0f2550;padding:10px 12px;display:flex;align-items:center;gap:10px}
  .ooNxt img{width:50px}.ooNxt div{font-size:16px;line-height:1.15}.ooNxt small{display:block;font-size:13px;color:#9fb4dc}
  /* art pass: painted ground, gold rims, red ribbon, glossy rows */
  .ooArt{position:absolute;inset:0;background-position:center top;background-size:cover}
  .ooArt:after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(10,27,60,.35) 0,rgba(10,27,60,.55) 30%,#0f2550 52%,#0a1b3c 78%,#061226 100%)}
  .ooTop{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;z-index:3}
  .ooTop .lg{display:flex;align-items:center;gap:6px}
  .ooTop .lg img{width:46px;transform:rotate(-14deg);filter:drop-shadow(0 4px 0 #050A14)}
  .ooTop .lg b{font-weight:400;font-size:50px;line-height:.9;background:linear-gradient(#fff3a8,#FFC93A 45%,#e88a10);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 #5a2a00) drop-shadow(0 0 2px #5a2a00) drop-shadow(0 6px 6px rgba(0,0,0,.5))}
  .ooTop .wk{margin-top:4px;font-size:14px;color:#fff;background:linear-gradient(#e0352b,#a3161a);border:3px solid #050A14;border-radius:11px;padding:2px 12px;box-shadow:0 3px 0 #050A14;letter-spacing:.04em}
  .ooCard{position:absolute;left:22px;right:22px;height:122px;border-radius:20px;border:4px solid #050A14;box-shadow:0 0 0 3px #FFC93A inset,0 6px 0 #050A14;background:center 40%/cover;overflow:hidden}
  .ooCard:after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(5,10,20,0) 40%,rgba(5,10,20,.85))}
  .ooCard .gn{position:absolute;left:14px;bottom:10px;z-index:2;font-size:24px;line-height:1;text-shadow:0 3px 0 #050A14}
  .ooCard .ch{position:absolute;right:10px;bottom:10px;z-index:2;display:flex;gap:6px}
  .ooCard .ch span{font-size:13px;background:rgba(5,10,20,.8);border:2px solid #FFC93A;border-radius:10px;padding:2px 8px}
  .ooRib{position:absolute;left:34px;right:34px;height:46px;z-index:3;display:flex;align-items:center;justify-content:center;font-size:21px;color:#FFE27A;text-shadow:0 3px 0 #5a0a0a;background:linear-gradient(#ef4136,#b31b1f);border:3px solid #050A14;border-radius:6px;box-shadow:0 4px 0 #050A14}
  .ooRib:before,.ooRib:after{content:'';position:absolute;top:10px;width:28px;height:36px;background:#8e1418;border:3px solid #050A14;z-index:-1}
  .ooRib:before{left:-22px;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,30% 50%)}.ooRib:after{right:-22px;clip-path:polygon(0 0,100% 0,70% 50%,100% 100%,0 100%)}
  .ooLad.v2{background:linear-gradient(#152d63,#0c1d42);box-shadow:0 0 0 2px #2d4f94 inset,0 5px 0 #050A14;padding:20px 10px 8px;gap:8px}
  .ooLad.v2 .ooRow{height:52px;border-radius:14px;border:3px solid #050A14;background:linear-gradient(#2c4f93,#1a336b);box-shadow:inset 0 2px 0 rgba(255,255,255,.18);padding-right:5px;gap:4px}
  .ooLad.v2 .ooRow img{width:64px;height:50px;margin:-6px -4px 0 -6px}
  .ooLad.v2 .ooRow .nm{background:none;border:0;color:#fff;font-size:19px;padding-left:12px;text-shadow:0 2px 0 #050A14;height:auto}
  .ooLad.v2 .ooRow .rn{width:auto;min-width:70px;height:38px;padding:0 8px;border-radius:11px;background:linear-gradient(color-mix(in srgb,var(--c) 70%,#fff),var(--c) 55%,color-mix(in srgb,var(--c) 70%,#000));gap:3px;font-size:21px}
  .ooLad.v2 .ooRow .rn small{font-size:10px;opacity:.9;margin-top:5px}
  .ooLad.v2 .ooRow.got{background:linear-gradient(#273450,#1b2640)}
  .ooLad.v2 .ooRow.got .nm{color:#8090b0;background:none}
  .ooLad.v2 .ooRow .tick{z-index:3;left:6px;right:auto;top:auto;bottom:-6px;transform:rotate(-8deg);font-size:13px;padding:1px 8px;border-radius:9px;background:linear-gradient(#5fd35f,#23912a)}
  .ooGlow{position:absolute;left:50%;width:250px;height:250px;margin-left:-125px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,90,.55),rgba(255,214,90,0) 65%)}
  .ooRib.dim{background:linear-gradient(#3a5590,#22386b);color:#fff;text-shadow:0 3px 0 #050A14}.ooRib.dim:before,.ooRib.dim:after{background:#18294f}
  /* round 2 (Joe): One Over has its own floodlit look; bags bigger than their rows; real over summary; result in one card */
  .ooArt.sp{background-image:url(assets/ui/web/hero.webp)!important;background-position:center top}
  .ooArt.sp:after{background:linear-gradient(rgba(6,14,34,.15) 0,rgba(6,14,34,.35) 28%,rgba(8,20,48,.9) 50%,#081430 75%,#050d20 100%)}
  .ooLad.v2 .ooRow{overflow:visible}
  .ooLad.v2 .ooRow img{width:84px!important;height:64px!important;margin:-14px -10px -10px -14px!important;object-fit:contain;position:relative;z-index:2;filter:drop-shadow(0 4px 0 rgba(0,0,0,.55))!important}
  .ooLad.v2 .ooRow.got img{filter:grayscale(.85) brightness(.75) drop-shadow(0 4px 0 rgba(0,0,0,.55))!important}
  .ooLad.v2{gap:12px;padding-top:24px}
  .ooRC{position:absolute;left:22px;right:22px;border-radius:24px;border:4px solid #050A14;background:linear-gradient(#1d3b7c,#0f2452 60%,#0b1b40);box-shadow:0 0 0 3px #FFC93A inset,0 7px 0 #050A14;display:flex;flex-direction:column;align-items:center;padding:44px 14px 16px}
  .ooRC .ooRib{position:absolute;top:-24px;left:12px;right:12px}
  .ooRC .bagw{position:relative;width:210px;height:170px;display:grid;place-items:center}
  .ooRC .bagw:before{content:'';position:absolute;inset:-10px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,90,.5),rgba(255,214,90,0) 66%)}
  .ooRC .bagw img{position:relative;width:200px;filter:drop-shadow(0 10px 8px rgba(0,0,0,.55))}
  .ooRC .bagw.none img{width:130px;filter:grayscale(1) brightness(.6) drop-shadow(0 8px 6px rgba(0,0,0,.5));opacity:.75}
  .ooRC .rr{font-size:64px;line-height:1;text-shadow:0 4px 0 #050A14;margin-top:2px}.ooRC .rr small{font-size:20px;color:#9fb4dc}
  .ooRC .ol{margin-top:12px;font-size:13px;color:#9fb4dc;letter-spacing:.1em}
  .ooOver{display:flex;gap:8px;margin-top:6px}
  .ooOver .b{display:flex;flex-direction:column;align-items:center;gap:3px}
  .ooOver .b i{width:38px;height:38px;border-radius:50%;border:3px solid #050A14;box-shadow:inset -4px -5px 0 rgba(0,0,0,.25),inset 3px 3px 0 rgba(255,255,255,.35),0 3px 0 #050A14;display:grid;place-items:center;font:18px/1 'Lilita One';font-style:normal;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.5);background:#e9eef7;color:#0a1b3c;text-shadow:none}
  .ooOver .b i.six{background:radial-gradient(circle at 35% 30%,#ff6a5e,#c8191d 60%,#8a0f12);color:#fff;text-shadow:0 2px 0 #5a0a0a}
  .ooOver .b i.four{background:radial-gradient(circle at 35% 30%,#7fb2ff,#2a62c4 60%,#183f86);color:#fff}
  .ooOver .b i.dot{background:radial-gradient(circle at 35% 30%,#7c889e,#46556f 65%);color:#c8d0e0}
  .ooOver .b i.wk{background:radial-gradient(circle at 35% 30%,#3a1a1a,#140808);color:#ff6b6b}
  .ooOver .b i.no{background:transparent;border-style:dashed;border-color:#3a4f7a;box-shadow:none}
  .ooOver .b span{font-size:10px;color:#6f84ad}`;
  document.head.appendChild(css);

  // ── home tile ──
  const tile = document.createElement('div'); tile.id = 'ooTile';
  (document.getElementById('overlay') || document.body).appendChild(tile);
  function paintTile() {
    const on = isOn(); document.body.classList.toggle('ooOn', on); if (!on) return;
    const o = st(), sb = $('startBtn');
    if (sb) { const r = sb.getBoundingClientRect(); if (r.height) { tile.style.top = r.top + 'px'; tile.style.height = r.height + 'px'; } }
    const rb = o.free ? '<span class="rb">FREE OVER</span>' : allWon(o) ? '<span class="rb dim">ALL WON</span>' : o.paid ? `<span class="rb">${o.paid} LEFT</span>` : '<span class="rb gold">GO AGAIN</span>';
    tile.innerHTML = `<img class="ball" alt="" src="assets/ui/comet_ball.webp"><b>ONE<br>OVER</b>${rb}<span class="tm">${fmtL(left())}</span>`;
  }
  const css2 = document.createElement('style'); css2.textContent = `body.ooOn #startBtn{margin-left:96px!important;width:calc(100% - 96px)!important;max-width:none!important}`; document.head.appendChild(css2);
  tile.addEventListener('click', e => { e.stopPropagation(); tapS(); openScr(); });
  { const _u = window.updateMenuHUD; if (typeof _u === 'function') window.updateMenuHUD = function () { const r = _u.apply(this, arguments); try { paintTile(); } catch (e) {} return r; }; }
  flickyPulse(() => { try { const ov = $('overlay'); if (ov && !ov.classList.contains('hidden')) paintTile(); } catch (e) {} }, 15000);
  addEventListener('resize', () => { try { paintTile(); } catch (e) {} });
  setTimeout(() => { try { paintTile(); } catch (e) {} }, 800);

  // ── prize ladder screen ──
  const scr = document.createElement('div'); scr.id = 'ooScr'; document.body.appendChild(scr);
  const T = () => `(max(var(--insT,0px),6px) + 16px)`;
  function ladder(o, hit) { const g = x => o.won[x.bag]; return TIERS.map(x => `<div class="ooRow${g(x) ? ' got' : ''}"><img alt="" src="${img(x.bag)}">${g(x) ? '<b class="tick">WON ✓</b>' : ''}<span class="nm">${nm(x.bag)} BAG</span><span class="rn" style="--c:${x.c}">${x.t}${x.t === 30 ? '+' : ''}<small>RUNS</small></span></div>`).join(''); }
  function openScr() {
    const o = st(), li = Math.max(1, typeof selectedLeagueIdx === 'function' ? selectedLeagueIdx() : 1), ground = (THEMED_LEAGUES[li] && THEMED_LEAGUES[li].name) || '';
    let btns;
    if (allWon(o)) btns = `<button class="ooBtn bl" data-oo="x">BACK</button><button class="ooBtn g" disabled>ALL BAGS WON<small>BACK NEXT WEEKEND</small></button>`;
    else if (o.free) btns = `<button class="ooBtn bl" data-oo="x">EXIT</button><button class="ooBtn g" data-oo="go">FREE OVER<small>× 1</small></button>`;
    else if (o.paid) btns = `<button class="ooBtn bl" data-oo="x">EXIT</button><button class="ooBtn g" data-oo="go">PLAY<small>${o.paid} LEFT</small></button>`;
    else btns = `<button class="ooBtn bl" data-oo="x" style="flex:.8">EXIT</button><button class="ooBtn g" data-oo="b1">1 OVER<small>${price('one_over_1', 0.99)}</small></button><button class="ooBtn g" data-oo="b6">6 OVERS<small>${price('one_over_6', 4.99)}</small></button>`;
    scr.innerHTML = `<div class="ooArt sp"></div>
      <div class="ooTop" style="top:calc(${T()} + 6px)"><div class="lg"><img alt="" src="assets/ui/art/oo_emblem.webp"><b>ONE OVER</b></div><span class="wk">WEEKEND · ENDS IN ${fmtL(left())}</span></div>
      <div class="ooCard" style="top:calc(${T()} + 96px);background-image:url(assets/themes/${ooGround().k}.webp);background-position:center 6%"><span class="ch" style="top:10px;bottom:auto"><span>6 BALLS</span><span>1 WICKET</span></span><span class="gn">${ooGround().n}</span></div>
      <div class="ooRib" style="top:calc(${T()} + 232px)">SCORE BIG FOR TOP PRIZES!</div>
      <div class="ooLad v2" style="top:calc(${T()} + 256px)">${ladder(o)}</div>
      <div class="ooBtns" style="top:calc(${T()} + 614px)">${btns}</div>
      <div class="ooFoot" style="top:calc(${T()} + 696px)">ONE BAG A GO · 10+ RUNS ALWAYS WINS A BAG</div>`;
    scr.classList.add('show');
  }
  function closeScr() { scr.classList.remove('show'); }
  function start() {
    const o = st(); if (allWon(o)) return;
    if (o.free) o.free = 0; else if (o.paid > 0) o.paid--; else return; save();
    closeScr(); $('ooRes').classList.remove('show');
    const li = Math.max(1, selectedLeagueIdx());
    window._activeLeagueIdx = li; window._leagueTargetFloor = 0;
    setupChase('league', li); Object.assign(window.chase, { mode: 'tourney', oo: true, target: 0, balls: 6, wickets: 1, board: null }); window._modeScene = ooGround().k;
    try { track('match_start', { mode: 'one_over' }); } catch (e) {}
    closeAllScreens(); startGame();
  }
  function buy(n) { const id = n === 6 ? 'one_over_6' : 'one_over_1', g = n === 6 ? 4.99 : 0.99;
    buyRealMoney(id, g, () => { const o = st(); o.paid += n; save(); setTimeout(() => { if (scr.classList.contains('show')) openScr(); if ($('ooRes').classList.contains('show')) start(); paintTile(); }, 50); return `${n} ONE OVER GO${n > 1 ? 'ES' : ''}`; }); }
  document.addEventListener('click', e => { const b = e.target && e.target.closest && e.target.closest('[data-oo]'); if (!b) return; e.stopImmediatePropagation(); tapS();
    const k = b.dataset.oo;
    if (k === 'x') { closeScr(); return; }
    if (k === 'go') { start(); return; }
    if (k === 'b1') { buy(1); return; } if (k === 'b6') { buy(6); return; }
    if (k === 'home') { $('ooRes').classList.remove('show'); try { closeAllScreens(); $('overlay').classList.remove('hidden'); showNav('league'); updateMenuHUD(); } catch (er) {} return; }
    if (k === 'again') { const o = st(); if (o.paid > 0) start(); else buy(1); return; }
  }, true);

  // ── in-game prize strip along the bottom ──
  const strip = document.createElement('div'); strip.id = 'ooStrip'; document.body.appendChild(strip);
  const MAX = 32, pos = t => 16 + (t / MAX) * 100;
  function paintStrip() {
    const c = window.chase; if (!c || !c.oo || (typeof state !== 'undefined' && state === 'menu')) { strip.classList.remove('on'); strip.dataset.k = ''; return; }
    strip.classList.add('on');
    const o = st(), r = typeof runs === 'number' ? runs : 0, w = (strip.clientWidth || 373) - 32, px = t => 16 + Math.min(1, t / MAX) * w;
    if (!strip.dataset.k) { strip.innerHTML = '<div class="bar"><i></i></div>' + TIERS.slice().reverse().map(x => `<div class="s" data-t="${x.t}"><img alt="" src="${img(x.bag)}"><span>${x.t}</span></div>`).join('') + '<div class="me"></div>'; strip.dataset.k = '1'; }
    strip.querySelectorAll('.s').forEach(s => { s.style.left = px(+s.dataset.t) + 'px'; });
    strip.querySelector('.bar i').style.width = Math.min(100, r / MAX * 100) + '%';
    const top = TIERS.find(y => r >= y.t && !o.won[y.bag]);
    strip.querySelectorAll('.s').forEach(s => { const t = +s.dataset.t, x = TIERS.find(y => y.t === t); s.classList.toggle('got', !!o.won[x.bag]); s.classList.toggle('hit', !!top && top.t === t); });
    const me = strip.querySelector('.me'); me.textContent = r; me.style.left = px(r) + 'px';
    strip.classList.add('on');
  }
  flickyPulse(paintStrip, 250);

  // ── result ──
  const res = document.createElement('div'); res.id = 'ooRes'; document.body.appendChild(res);
  const _me = window.modeEnd;
  window.modeEnd = function () { const c = window.chase; if (!c || !c.oo) return _me.apply(this, arguments);
    try { if (typeof _fxBigEl !== 'undefined' && _fxBigEl) { _fxBigEl.remove(); } } catch (e) {}
    state = 'menu'; try { hideMoment(); } catch (e) {}
    // Nov 27 (Joe): you win the best bag your score reaches that you haven't won yet (a repeat score drops to the next one down)
    const o = st(), r = runs, tier = TIERS.find(x => r >= x.t && !o.won[x.bag]);
    let title, bag = null, sub = '';
    if (tier) { bag = tier.bag; o.won[bag] = Date.now(); try { grantReward({ bag }); } catch (e) {} title = `${nm(bag)} BAG WON!`; }
    // Joe: 10+ always earns at least a canvas bag, even when every bag you reached is already won
    else if (r >= 10) { bag = 'wooden'; try { grantReward({ bag }); } catch (e) {} title = `${nm(bag)} BAG WON!`; }
    else title = 'NO BAG THIS TIME';
    o.best = Math.max(o.best || 0, r); save();
    const nx = TIERS.slice().reverse().find(x => x.t > r && !o.won[x.bag]);
    try { track('match_end', { mode: 'one_over', runs: r, bag: bag || '' }); } catch (e) {}
    const log = (c.log || []).slice(0, 6), balls = log.map(v => typeof v !== 'number' ? '<i style="background:#7a1d1d">W</i>' : `<i style="background:${v >= 6 ? '#e0352b' : v >= 4 ? '#2a62c4' : v === 0 ? '#46556f' : '#0a1b3c'}">${v}</i>`).join('') + (c.wkLost && !log.some(v => typeof v !== 'number') ? '<i style="background:#7a1d1d">W</i>' : '');
    window.chase = null; window._modeScene = null; window._activeLeagueIdx = null; window._modeEndAt = Date.now();
    const again = allWon(o) ? '' : o.paid ? `<button class="ooBtn gd" data-oo="again">GO AGAIN<small>${o.paid} LEFT</small></button>` : `<button class="ooBtn gd" data-oo="again">GO AGAIN<small>${price('one_over_1', 0.99)}</small></button>`;
    const chip = (v, k) => v === undefined ? `<div class="b"><i class="no"></i><span>${k + 1}</span></div>` : typeof v !== 'number' ? `<div class="b"><i class="wk">W</i><span>${k + 1}</span></div>`
      : `<div class="b"><i class="${v >= 6 ? 'six' : v >= 4 ? 'four' : v === 0 ? 'dot' : ''}">${v === 0 ? '•' : v}</i><span>${k + 1}</span></div>`;
    const lg2 = log.slice(); if (c.wkLost && !lg2.some(v => typeof v !== 'number') && lg2.length < 6) lg2.push('W');
    const over = [0, 1, 2, 3, 4, 5].map(k => chip(lg2[k], k)).join('');
    const showBag = bag || (tier && tier.bag);
    res.innerHTML = `<div class="ooArt sp"></div>
      <div class="ooTop" style="top:calc(${T()} + 6px)"><div class="lg"><img alt="" src="assets/ui/art/oo_emblem.webp"><b>ONE OVER</b></div></div>
      <div class="ooRC" style="top:calc(${T()} + 104px)"><div class="ooRib${bag ? '' : ' dim'}">${title}</div>
        <div class="bagw${bag ? '' : ' none'}"><img alt="" src="${img(showBag || 'wooden')}"></div>
        <div class="rr">${r}<small> RUNS</small></div><div class="ol">THE OVER</div><div class="ooOver">${over}</div></div>
      ${nx ? `<div class="ooNxt" style="top:calc(${T()} + 520px)"><img alt="" src="${img(nx.bag)}"><div>${nx.t - r} RUN${nx.t - r === 1 ? '' : 'S'} FROM THE ${nm(nx.bag)} BAG<small>Face the over again to go for it</small></div></div>` : ''}
      <div class="ooBtns" style="top:calc(${T()} + 610px)"><button class="ooBtn bl" data-oo="home">CONTINUE</button>${again}</div>`;
    res.classList.add('show'); strip.classList.remove('on'); strip.dataset.k = '';
    try { hapticBig(); playAchievementChime(); } catch (e) {}
  };
  window.openOneOver = openScr;
})();
// Nov 27 (Joe): league card a bit bigger and the next/previous leagues poke in from the sides
(function () { const s = document.createElement('style');
  s.textContent = `#v2deck .v2rail{gap:10px!important}
  #v2deck .tcard.pt{flex-basis:calc(77vw - min(26px, var(--insT) * .45))!important;max-width:380px!important}`;
  document.head.appendChild(s); })();

// Nov 27 (Joe): Leagues — bigger centred card, next league peeking, bigger prize icons
(function () { const st = document.createElement('style');
  st.textContent = `
  #v2deck .v2rail{gap:-6px!important;column-gap:0!important;padding-left:calc(8vw + min(13px, var(--insT) * .225))!important;padding-right:calc(8vw + min(13px, var(--insT) * .225))!important}
  #v2deck .v2rail > .tcard + .tcard{margin-left:-8px!important}
  #v2deck .tcard.pt{flex-basis:calc(84vw - min(26px, var(--insT) * .45))!important;max-width:400px!important}
  #v2deck .v2pz2 .g:not(.f){flex:0 0 38%!important}#v2deck .v2pz2 .g.f{flex:1 1 0!important}
  #v2deck .v2pz2{padding:6px 4px 8px!important}
  #v2deck .v2pz2 h5{font-size:13px!important}
  #v2deck .v2pz2 .row img{height:36px!important}
  #v2deck .v2pz2 .row span{font-size:13px!important;display:flex;flex-direction:column;align-items:center;gap:1px}`;
  document.head.appendChild(st); })();
// Nov 27 (Joe): Duel VS gets the 2.2 treatment — bigger players standing lower, big gold VS, a proper prize plate
(function duelVsV22() {
  const st = document.createElement('style'); st.textContent = `
  #duelVs:not(.cupVs){grid-template-rows:auto 1fr auto!important;padding-top:calc(max(var(--insT,6px), 50px) + 14px)!important}
  #duelVs:not(.cupVs) .vsSide,#duelVs:not(.cupVs) .vsMid{align-self:end;margin-bottom:1vh}
  #duelVs:not(.cupVs){align-content:stretch!important}#duelVs:not(.cupVs) .dvPrize{margin-bottom:0!important}#duelVs:not(.cupVs){padding-bottom:calc(env(safe-area-inset-bottom,0px) + 22px)!important}#duelVs:not(.cupVs) .dvPrize{margin-top:24px!important}#duelVs:not(.cupVs) .vsSide canvas{max-width:225px!important}
  #duelVs:not(.cupVs) .vsSide canvas{max-width:205px!important}
  #duelVs:not(.cupVs) .vsSide.me{transform:translateX(16px)}
  #duelVs:not(.cupVs) .vsSide.them{transform:translateX(-16px)}
  #duelVs:not(.cupVs) .vsMid{align-self:end!important;margin:0 0 calc(1vh + 104px)!important;position:relative;z-index:3}
  #duelVs:not(.cupVs) .vsMid span{font-size:66px}
  #duelVs:not(.cupVs) .vsHead{font-size:17px!important;padding:8px 20px!important}
  .dvPrize{grid-column:1/-1;justify-self:center;margin:10px 0 calc(env(safe-area-inset-bottom,0px) + 18px);display:flex;flex-direction:column;align-items:center;animation:vsDrop .5s .35s cubic-bezier(.3,1.5,.5,1) both;font-family:'Lilita One',sans-serif}
  .dvPrize .hd{position:relative;z-index:2;margin-bottom:-14px;padding:4px 18px;border-radius:12px;background:linear-gradient(#ef4136,#b31b1f);border:3px solid #050A14;box-shadow:0 3px 0 #050A14;color:#FFE27A;font-size:15px;letter-spacing:.06em;text-shadow:0 2px 0 #5a0a0a}
  .dvPrize .pl{display:flex;align-items:center;gap:14px;padding:18px 22px 10px;border-radius:20px;background:linear-gradient(#ffe08a,#ffb020);border:3px solid #050A14;box-shadow:0 6px 0 #8a5a00,0 10px 16px rgba(0,0,0,.4)}
  .dvPrize .it{display:flex;flex-direction:column;align-items:center;color:#2a1600;font-size:20px;line-height:1}
  .dvPrize .it img{height:54px;filter:drop-shadow(0 3px 0 rgba(0,0,0,.35))}
  .dvPrize .plus{font-size:26px;color:#8a5a00}
  #duelVs:not(.cupVs) .vsMid img{display:none!important}
  #duelVs:not(.cupVs) .vsSide b{margin-top:16px!important}
  .dvTro{margin-top:8px;display:flex;gap:14px;font-size:15px;text-shadow:0 2px 0 #050A14}
  .dvTro .w{color:#7CE07C}.dvTro .l{color:#ff9a8a}
  #duelVs .vsSide.them{position:relative}.dvForm{position:absolute;left:0;right:0;bottom:-22px;transform:scale(.9);display:flex;gap:4px;justify-content:center}
  .dvForm i{width:20px;height:20px;border-radius:50%;border:2px solid #050A14;font:11px/16px 'Lilita One';font-style:normal;text-align:center;color:#fff}
  .dvForm i.W{background:#2bb24c}.dvForm i.L{background:#c8191d}
  .dvTap{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 2px);text-align:center;font:12px 'Lilita One';color:rgba(255,255,255,.6);letter-spacing:.08em}
  .dvPrize em{margin-top:6px;font-style:normal;font-size:13px;color:#cfe0ff;letter-spacing:.06em;text-shadow:0 2px 0 #050A14}`;
  document.head.appendChild(st);
  const _dv = window.duelVersus; if (typeof _dv !== 'function') return;
  window.duelVersus = function (rival, extra) { const r = _dv.apply(this, arguments);
    try { if (!extra || extra.cup) return r; const el = document.getElementById('duelVs'), f = el && el.querySelector('.vsFoot'); if (!f) return r;
      const D = GAME_CONFIG.season.duel, li = window._activeLeagueIdx || 1, bag = duelBag(li), A = (typeof ART !== 'undefined' && ART) || {};
      const coin = (typeof REWARD_HEAP_ART !== 'undefined' && REWARD_HEAP_ART.coins_s) || A.coin || '', bimg = (typeof CHEST_IMG_SRC !== 'undefined' && CHEST_IMG_SRC[bag]) || '';
      const w = document.createElement('div'); w.className = 'dvPrize';
      w.innerHTML = `<span class="hd">WINNER TAKES</span><div class="pl"><span class="it"><img alt="" src="${coin}">${(extra.pot || 0).toLocaleString()}</span><span class="plus">+</span><span class="it"><img alt="" src="${bimg}">${bagNm(bag)}</span></div><div class="dvTro"><b class="w">WIN +${D.win} 🏆</b><b class="l">LOSE −${D.lose} 🏆</b></div><em>${D.balls} BALLS EACH · SAME BALLS</em>`;
      f.replaceWith(w);
      { let h = 0; for (const ch of String(rival.name || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
        const fm = [0, 1, 2].map(k => ((h >> (k * 3)) % 5) < 3 ? 'W' : 'L'), t = el.querySelector('.vsSide.them');
        if (t) { const d = document.createElement('div'); d.className = 'dvForm'; d.innerHTML = fm.map(x => `<i class="${x}">${x}</i>`).join(''); t.appendChild(d); } }
      { const tp = document.createElement('div'); tp.className = 'dvTap'; tp.textContent = 'TAP TO START'; el.appendChild(tp); } } catch (e) {}
    return r; };
})();
// Nov 27 (Joe): Duel result in the 2.2 match-result style — painted scene with your player on top, the scores as two
// plates, big rewards, duel-rank progress, one row of chat, CONTINUE | DUEL AGAIN side by side.
(function duelResV22() {
  const st = document.createElement('style'); st.textContent = `
  #duelRes.dr2:not(.cupRes){justify-content:flex-start!important;gap:0!important;padding:0 0 calc(env(safe-area-inset-bottom,0px) + 14px)!important;background-size:100% auto!important;background-position:center top!important;background-repeat:no-repeat!important;background-color:#0a1d3d!important}
  #duelRes.dr2 .dr2Hero{position:relative;width:100%;height:max(290px,calc(100dvh - 462px - env(safe-area-inset-bottom,0px)));flex:none}
  #duelRes.dr2 .dr2Hero canvas{position:absolute;left:8px;bottom:-6px;height:calc(100% - max(var(--insT,0px),6px) - 40px);filter:drop-shadow(0 10px 8px rgba(0,0,0,.55))}
  #duelRes.dr2 .dr2Hero .rb{position:absolute;right:14px;bottom:34%;transform:rotate(-4deg);white-space:nowrap;padding:8px 18px;font:32px/1 'Lilita One',sans-serif;color:#FFE27A;text-shadow:0 3px 0 #5a0a0a;background:linear-gradient(#ef4136,#b31b1f);border:3px solid #050A14;border-radius:8px;box-shadow:0 5px 0 #050A14;z-index:2}
  #duelRes.dr2.lose .dr2Hero .rb{background:linear-gradient(#3a5590,#22386b);color:#fff;text-shadow:0 3px 0 #050A14}
  #duelRes.dr2 .drCard{background:none!important;border:0!important;box-shadow:none!important;padding:0 14px!important;gap:10px!important;margin-top:-8px}
  #duelRes.dr2 .drTitle{display:none!important}
  #duelRes.dr2 .drScore{width:100%}
  #duelRes.dr2 .drSub{margin-top:-4px}
  #duelRes.dr2 .drRew{width:100%;gap:8px}
  #duelRes.dr2 .drTile{padding-top:6px!important}
  #duelRes.dr2 .drTile img{height:60px!important}
  .dr2Rank{width:100%;max-width:400px;display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:14px;background:rgba(6,12,28,.7);border:2px solid #050A14;font:13px 'Lilita One',sans-serif;color:#cfe0ff}
  .dr2Rank b{font-weight:400;color:#FFC93A;white-space:nowrap}
  .dr2Rank .bar{flex:1;height:14px;border-radius:7px;background:#1b2a4d;border:2px solid #050A14;overflow:hidden}
  .dr2Rank .bar i{display:block;height:100%;background:linear-gradient(#ffd34d,#f0a21a)}
  #duelRes.dr2 .drChat{flex-wrap:nowrap!important;overflow-x:auto;justify-content:flex-start!important;width:100%;max-width:400px;scrollbar-width:none;margin-top:2px!important}
  #duelRes.dr2 .drChat button{flex:none;font-size:13px!important;min-height:32px;padding:5px 12px!important}
  .dr2Btns{display:flex;gap:10px;width:calc(100% - 28px);max-width:400px;margin-top:10px}
  .dr2Btns button{flex:1;height:64px;border-radius:16px!important;border:3px solid #050A14!important;font:22px/1 'Lilita One',sans-serif!important;color:#fff!important;text-shadow:0 2px 0 rgba(0,0,0,.4)}
  .dr2Btns .drBack{background:linear-gradient(#4b8ef0,#2a62c4)!important;box-shadow:0 5px 0 #050A14!important;opacity:1!important}
  .dr2Btns .drAgain{flex:1.3;margin:0!important;width:auto!important}
  #duelRes.dr2 .drStreak{margin-top:8px}
  #duelRes.dr2 .drConf{bottom:auto!important;height:max(290px,calc(100dvh - 462px - env(safe-area-inset-bottom,0px)));overflow:hidden}
  #duelRes.dr2 .dr2Hero canvas.rv{left:auto;right:6px;height:62%;bottom:16%;opacity:.95;filter:brightness(.88) saturate(.9) drop-shadow(0 8px 6px rgba(0,0,0,.5))}
  #duelRes.dr2 .dr2Hero .rb{z-index:3}
  #duelRes.dr2 .drChatW{position:relative;width:100%;max-width:400px}
  #duelRes.dr2 .drChatW:after{content:'';position:absolute;right:0;top:0;bottom:0;width:46px;background:linear-gradient(90deg,rgba(10,29,61,0),#0a1d3d);pointer-events:none}
  #duelRes.dr2 .drChat{padding-right:40px}
  .dr2Btns .drAgain{display:flex;align-items:center;justify-content:center;gap:4px;font-size:19px!important}
  .dr2Btns .drAgain{white-space:nowrap}.dr2Btns .drAgain .hIco{width:24px;height:24px;flex:none}
  .dr2Rank .bar i{transition:width 1s cubic-bezier(.3,1,.5,1)}`;
  document.head.appendChild(st);
  const _s = window.showDuelResult; if (typeof _s !== 'function') return;
  window.showDuelResult = function (u) { const r = _s.apply(this, arguments);
    try { const el = document.getElementById('duelRes'); if (!el || (u && u.cup)) return r;
      el.classList.add('dr2'); const win = u.res === 'win', li = u.li || 1;
      el.style.backgroundImage = `linear-gradient(rgba(10,29,61,0) 0,rgba(10,29,61,0) 26%,rgba(10,29,61,.6) 36%,#0a1d3d 46%,#071530 100%),url(${sceneArt('vs', li)})`;
      const hero = document.createElement('div'); hero.className = 'dr2Hero';
      hero.innerHTML = `<canvas class="rv" width="10" height="10"></canvas><div class="rb">${win ? 'DUEL WON!' : u.res === 'lose' ? 'DUEL LOST' : 'DUEL TIED'}</div><canvas class="mn" width="10" height="10"></canvas>`;
      el.insertBefore(hero, el.querySelector('.drCard'));
      try { const me = curLook(), them = Object.assign({}, me, { shirt: u.rv.shirt || 'maroon', g: u.rv.g || 'm', name: u.rv.name });
        paintPlayerTo(hero.querySelector('canvas.mn'), win ? me : them); paintPlayerTo(hero.querySelector('canvas.rv'), win ? them : me); } catch (e) {}
      { const c = el.querySelector('.drChat'); if (c && !c.parentElement.classList.contains('drChatW')) { const w = document.createElement('div'); w.className = 'drChatW'; c.parentNode.insertBefore(w, c); w.appendChild(c); } }
      // duel rank progress
      try { const D = GAME_CONFIG.season.duel, t = duelState().trophies, k = duelRank(t), R = D.ranks, nx = R[k + 1];
        const rk = document.createElement('div'); rk.className = 'dr2Rank';
        const pc = v => Math.max(3, Math.min(100, (v - R[k].at) / (nx.at - R[k].at) * 100)), t0 = Math.max(R[k].at, t - (u.tg || 0));
        rk.innerHTML = nx ? `<b>${R[k].name}</b><span class="bar"><i style="width:${pc(t0)}%"></i></span><span class="n">${t0} / ${nx.at}</span><b>${nx.name}</b>` : `<b>${R[k].name}</b><span class="bar"><i style="width:100%"></i></span><span>${t}</span>`;
        el.querySelector('.drCard').appendChild(rk);
        if (nx && t !== t0) setTimeout(() => { const i = rk.querySelector('.bar i'), n = rk.querySelector('.n'); if (i) i.style.width = pc(t) + '%'; const a = performance.now(), step = q => { const f = Math.min(1, (q - a) / 1000); if (n) n.textContent = `${Math.round(t0 + (t - t0) * f)} / ${nx.at}`; if (f < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, 1300); } catch (e) {}
      // buttons side by side
      const ag = el.querySelector('.drAgain'), bk = el.querySelector('.drBack');
      if (ag && bk) { const w = document.createElement('div'); w.className = 'dr2Btns'; bk.textContent = 'CONTINUE'; { const m = String(ag.textContent).match(/^(.*?)\s*·\s*([\d,]+)\s*$/); if (m) ag.innerHTML = `${m[1]} · <i class="hIco hi-coin"></i>${m[2]}`; }
        ag.parentNode.insertBefore(w, ag); w.appendChild(bk); w.appendChild(ag); }
    } catch (e) {}
    return r; };
})();

// Nov 27 (Joe): Cup draw — a PLAY bar at the bottom (who you face, what winning this round gets you), tighter rounds
(function cupDrawV22() {
  const st = document.createElement('style'); st.textContent = `
  #cupDraw .cdPages{padding-bottom:118px}
  .cdGo{position:absolute;left:0;right:0;bottom:0;z-index:20;padding:10px 14px calc(env(safe-area-inset-bottom,0px) + 12px);background:linear-gradient(rgba(18,10,46,0),#120a2e 22%);display:flex;flex-direction:column;align-items:center;gap:8px;font-family:'Lilita One',sans-serif}
  .cdGo .vs{display:flex;align-items:center;gap:8px;font-size:15px;color:#cfc4ff}
  .cdGo .vs b{font-weight:400;color:#fff}
  .cdGo .vs em{font-style:normal;color:#FFC93A}
  .cdGo button{width:100%;max-width:400px;height:62px;border-radius:16px;border:3px solid #050A14;background:linear-gradient(#a56cff,#5a24c8);box-shadow:0 0 0 2px #ffd24a inset,0 5px 0 #050A14;color:#fff;font:24px/1 'Lilita One',sans-serif;text-shadow:0 2px 0 #2a0c6a}
  #cupDraw .cdPage{flex:0 0 100%!important;padding-right:16px!important}
  #cupDraw .cdSlot{margin-top:-6px}
  #cupDraw .cdPage{overflow-x:clip!important}
  #cupDraw .cdR{height:40px;gap:7px}
  #cupDraw .cdR span{display:flex;flex-direction:column;line-height:1.05;white-space:normal}
  #cupDraw .cdR span small{font-size:10px;color:#a79bd8;letter-spacing:.04em}
  #cupDraw .cdR .av{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid #050A14;display:grid;place-items:center;font-size:13px;font-style:normal;color:#fff;text-shadow:0 1px 0 rgba(0,0,0,.5);box-shadow:inset 0 2px 0 rgba(255,255,255,.25)}
  #cupDraw .cdR.you .av{background:linear-gradient(#ffd34d,#f0a21a)!important;color:#4a2a0c;text-shadow:none}
  #cupDraw .cdM.now{position:relative;overflow:visible}
  #cupDraw .cdR .av{position:relative;overflow:hidden;background:radial-gradient(circle at 50% 30%,#3a5aa8,#1a2a5a)!important}
  #cupDraw .cdR .av{width:32px!important;height:32px!important;overflow:visible!important;clip-path:inset(-12px -2px 0 -2px round 0 0 18px 18px);background:none!important;border:0!important;box-shadow:none!important}
  #cupDraw .cdR .av:before{content:'';position:absolute;inset:0;border-radius:50%;border:2px solid #050A14;background:radial-gradient(circle at 50% 30%,#3a5aa8,#1a2a5a);box-shadow:inset 0 2px 0 rgba(255,255,255,.25)}
  #cupDraw .cdR.you .av:before{background:linear-gradient(#ffd34d,#f0a21a)}
  #cupDraw .cdR .av canvas{position:absolute;left:50%;top:-8%;height:400%;transform:translateX(-50%)}
  #cupDraw .cdM.now:before{content:'YOUR MATCH';position:absolute;left:10px;top:-12px;z-index:2;padding:1px 9px;border-radius:8px;background:linear-gradient(#ffd34d,#f0a21a);border:2px solid #050A14;font:11px 'Lilita One';color:#4a2a0c;letter-spacing:.06em}
  #cupDraw .cdDot.cupFin{position:relative}
  #cupDraw .cdDot.cupFin img{display:block;height:30px;width:auto;margin:0 auto -2px;filter:drop-shadow(0 2px 0 #050A14)}
  #cupDraw .cdDot.cupFin i{display:none!important}
  .cdShareB{position:absolute;left:50%;transform:translateX(-50%);bottom:130px;padding:8px 18px;border-radius:14px;border:3px solid #050A14;background:linear-gradient(#4b8ef0,#2a62c4);box-shadow:0 4px 0 #050A14;color:#fff;font:15px 'Lilita One',sans-serif}
  #cupDraw .cdPage.cdGrow .cdSlot:not(.cdCupTop){margin-top:calc(-6px - 42px * (var(--ck) - 1))}
  #cupDraw .cdPage.cdGrow .cdM{zoom:var(--ck);width:100%!important;box-sizing:border-box}
  #cupDraw .cdPage.fin{display:flex!important;flex-direction:column;align-items:stretch;padding-right:16px!important;height:auto!important;min-height:100%}
  #cupDraw .cdPage.fin > *{order:5}
  #cupDraw .cdPage.fin .cdNav{order:0}
  #cupDraw .cdPage.fin .cdSlot{position:relative!important;top:auto!important;left:auto!important;right:auto!important;margin:0 0 14px!important}
  #cupDraw .cdPage.fin .cdSlot.cdCupTop{order:1;display:flex;flex-direction:column;align-items:center;margin:4px 0 6px!important}
  #cupDraw .cdPage.fin .cdSlot.cdCupTop .cdCup{width:112px!important;height:auto!important}
  #cupDraw .cdPage.fin .cdSlot:not(.cdCupTop):nth-of-type(2){order:2}
  #cupDraw .cdPage.fin .cdM{zoom:1!important;width:100%!important}
  #cupDraw .cdPage.fin .cdR{height:54px!important;font-size:21px!important}
  #cupDraw .cdPage.fin .cdR .av{zoom:1.4}
  #cupDraw .cdPage.fin .cdShareB{position:relative;order:9;left:auto;bottom:auto;transform:none;align-self:center;margin:4px 0 120px}
  #cupDraw .cdPrizes{display:flex!important;gap:8px!important}
  #cupDraw .cdNav{position:relative}
  #cupDraw .cdShareI{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:34px;height:34px;border-radius:50%;border:2px solid #050A14;background:linear-gradient(#4b8ef0,#2a62c4);box-shadow:0 2px 0 #050A14;display:grid;place-items:center}
  #cupDraw .cdR .av.q{display:grid;place-items:center;font:18px 'Lilita One',sans-serif;color:#ffd24a;clip-path:none}
  #cupDraw .cdR .av.q:before{background:radial-gradient(circle at 50% 35%,#4a2a8a,#22104a)!important;border-color:#ffd24a!important}
  #cupDraw .cdR .av.q:after{content:'?';position:relative;z-index:1}
  .cdGo .here{font-size:12px;color:#a79bd8;letter-spacing:.06em;display:none;margin-bottom:-4px}
  .cdGo.away .here{display:block}
  #cupDraw .pzBox{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 6px 8px;border-radius:14px;background:rgba(20,8,52,.8);border:2px solid rgba(255,210,74,.45)}
  #cupDraw .pzBox.w{flex:1.35;border-color:#ffd24a;box-shadow:0 0 12px rgba(255,210,74,.3)}
  #cupDraw .pzBox small{font:12px 'Lilita One',sans-serif;color:#ffd24a;letter-spacing:.06em}
  #cupDraw .pzBox.r small{color:#c9b6ff}
  #cupDraw .pzRow{display:flex;gap:6px;justify-content:center}
  #cupDraw .cdPrizes .pzBox{min-width:0}
  #cupDraw .cdPrizes span.pzI{all:unset;display:flex;flex-direction:column;align-items:center;font:13px 'Lilita One',sans-serif;color:#fff}
  #cupDraw .cdPrizes span.pzI b{font-weight:400}
  #cupDraw .pzI img{height:40px;filter:drop-shadow(0 3px 0 rgba(0,0,0,.4))}
  #cupDraw .pzBox.r .pzI img{height:32px}
  #cupDraw .cdPage.fin{padding-bottom:0!important;overflow:hidden!important}
  #cupDraw .cdPage.fin .cdAll,#cupDraw .cdPage.fin .cdMyRoad{display:none!important}
  .cdGo button:active{transform:translateY(3px);box-shadow:0 0 0 2px #ffd24a inset,0 2px 0 #050A14}`;
  document.head.appendChild(st);
  const _o = window.openCupDraw; if (typeof _o !== 'function') return;
  window.openCupDraw = function () { const r = _o.apply(this, arguments);
    try { const el = document.getElementById('cupDraw'), run = cupState().run; if (!el || !run) return r;
      el.querySelectorAll('.cdGo').forEach(x => x.remove());
      // Joe: final prizes as pictures (coins, bag, gems) instead of text
      try { const pz = el.querySelector('.cdPage.fin .cdPrizes'); if (pz && !pz.dataset.art) { pz.dataset.art = 1;
          const C = GAME_CONFIG.season.cup, E = cupEntry(run.li), coin = (typeof REWARD_HEAP_ART !== 'undefined' && (REWARD_HEAP_ART.coins_m || REWARD_HEAP_ART.coins_s)) || '', gem = (typeof REWARD_HEAP_ART !== 'undefined' && REWARD_HEAP_ART.gems_s) || '';
          const it = (src, v) => `<span class="pzI"><img alt="" src="${src}"><b>${v}</b></span>`;
          const box = (lbl, p, cls) => `<div class="pzBox ${cls}"><small>${lbl}</small><div class="pzRow">${p.e ? it(coin, (E * p.e) >= 1000 ? (E * p.e / 1000).toFixed(E * p.e % 1000 ? 1 : 0) + 'K' : E * p.e) : ''}${p.bag ? it(CHEST_IMG_SRC[p.bag] || '', bagNm(p.bag)) : ''}${p.gems ? it(gem, p.gems) : ''}</div></div>`;
          pz.innerHTML = box('WINNER', C.champion, 'w') + box('RUNNER-UP', C.prize[4], 'r'); } } catch (e) {}
      // Joe: cards grow as the rounds go on (fewer matches, bigger moment)
      try { const K = [1, 1, 1.1, 1.25, 1.45]; el.querySelectorAll('.cdPage:not(.full)').forEach((pg, r) => { const k = K[r] || 1; if (k === 1) return; pg.style.setProperty('--ck', k); pg.classList.add('cdGrow'); }); } catch (e) {}
      // Joe: no DRAW tab — the trophy goes on the FINAL step, share lives on the final's page
      try { const cupTab = el.querySelector('.cdRoad .cdDot.cup'), full = el.querySelector('.cdPage.full');
        if (cupTab) { const img = cupTab.querySelector('img'); cupTab.remove();
          const fd = el.querySelector(`.cdRoad .cdDot[data-cdpage="${GAME_CONFIG.season.cup.rounds.length - 1}"]`);
          if (fd && img && !fd.querySelector('img')) { fd.classList.add('cupFin'); fd.insertBefore(img, fd.firstChild); } }
        if (full) full.remove();
        const fp = el.querySelector('.cdPage.fin'); if (fp && !fp.querySelector('[data-cdshare]')) { const b = document.createElement('button'); b.className = 'cdShareI'; b.dataset.cdshare = '1'; b.setAttribute('aria-label', 'Share the draw');
          b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 3v12M7 8l5-5 5 5M5 14v5h14v-5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
          const nv = fp.querySelector('.cdNav'); (nv || fp).appendChild(b); }
        if (fp) fp.querySelectorAll('.cdR.tbd').forEach(row => { if (row.querySelector('.av')) return; const av = document.createElement('i'); av.className = 'av q'; row.insertBefore(av, row.firstChild); }); } catch (e) {}
      // personal touch: each player's own face (painted from a look seeded on their name; yours is your own)
      { const SH = ['navy', 'maroon', 'green', 'sky', 'black', 'orange', 'purple', 'red'], HR = ['black', 'brown', 'blonde', 'red'];
        el.querySelectorAll('#cupDraw .cdR:not(.tbd)').forEach(row => { if (row.querySelector('.av')) return; const sp = row.querySelector('span'); if (!sp) return;
          const n = sp.textContent.trim(), you = row.classList.contains('you'); let h = 0; for (const ch of n) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
          const av = document.createElement('i'); av.className = 'av'; const cv = document.createElement('canvas'); cv.width = 10; cv.height = 10; av.appendChild(cv);
          row.insertBefore(av, row.firstChild);
          try { paintPlayerTo(cv, you ? curLook() : window.rivalLook(n)); } catch (e) {}
          if (you) { const em = row.querySelector('em'); if (em) em.textContent = ''; } }); }
      if (run.out || run.champ) return r;
      const C = GAME_CONFIG.season.cup, R = cupBracket(run), m = R[run.round] && R[run.round].find(x => x.a === 0 || x.b === 0);
      const opp = m ? (m.a === 0 ? m.b : m.a) : null, oName = opp == null ? 'TBD' : run.names[opp], E = cupEntry(run.li);
      const fin = run.round === C.rounds.length - 1, nx = fin ? C.champion : C.prize[run.round + 1];
      const win = fin ? 'THE CUP' : nx ? [nx.e ? (E * nx.e).toLocaleString() + ' COINS' : '', nx.bag ? bagNm(nx.bag) + ' BAG' : ''].filter(Boolean).join(' + ') : 'A PLACE IN THE ' + cupShort(run.round + 1);
      const g = document.createElement('div'); g.className = 'cdGo';
      g.innerHTML = `<div class="here">YOU'RE IN THE ${C.rounds[run.round]}</div><div class="vs">NEXT: <b></b> · WIN: <em></em></div><button>PLAY ${fin ? 'THE FINAL' : C.rounds[run.round]}</button>`;
      { const bx = el.querySelector('.cdPages'), upd = () => { const i = Math.round(bx.scrollLeft / Math.max(1, bx.children[0].offsetWidth)); g.classList.toggle('away', i !== run.round); };
        bx.addEventListener('scroll', upd, { passive: true }); setTimeout(upd, 300); }
      g.querySelector('b').textContent = oName; g.querySelector('em').textContent = win;
      g.querySelector('button').onclick = () => { try { playUiTap(); } catch (e) {} el.classList.remove('show'); try { playCup(); } catch (e) {} };
      el.appendChild(g);
    } catch (e) {}
    return r; };
})();

// Nov 27 (Joe): rivals look different from each other — kit, cap colour or helmet, hair, face, male/female, all seeded on the name
(function () {
  const SH = ['navy', 'maroon', 'green', 'black', 'purple', 'orange', 'teal', 'royal', 'pink', 'sky', 'gold', 'red', 'blue', 'silver', 'cream', 'white'];
  const HR = ['natural', 'black', 'brown', 'blonde', 'ginger', 'grey', 'black', 'brown'];
  const HT = ['cap', 'helmet', 'navy', 'black', 'maroon', 'green', 'royal', 'red', 'sky', 'orange', 'gold', 'white', 'cream', 'grey'];
  const TR = ['gold', 'white', 'silver', 'gold'];
  window.rivalLook = function (name) { let h = 2166136261; for (const ch of String(name || '?')) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
    const pick = (a, k) => a[(h >>> k) % a.length], base = curLook();
    const L = Object.assign({}, base, { g: (h & 3) === 0 ? 'f' : 'm', face: (h >>> 2) % 5, shirt: pick(SH, 5), hair: pick(HR, 9), trim: pick(TR, 13), name: String(name || '') });
    const hat = pick(HT, 16); L.hat = (typeof plHatOk === 'function' && plHatOk(L, hat)) ? hat : 'cap'; if (L.hat === 'cap' && L.shirt === base.shirt) L.shirt = pick(SH, 21);
    return L; };
  // VS screens and the duel result paint rivals with it
  const _dv = window.duelVersus; if (typeof _dv === 'function') window.duelVersus = function (rival) { const r = _dv.apply(this, arguments);
    try { const cv = document.querySelectorAll('#duelVs canvas'); if (cv[1] && rival && rival.name) paintPlayerTo(cv[1], window.rivalLook(rival.name)); } catch (e) {} return r; };
  const _dr = window.showDuelResult; if (typeof _dr === 'function') window.showDuelResult = function (u) { const r = _dr.apply(this, arguments);
    try { if (u && u.rv && u.rv.name) { const win = u.res === 'win', rl = window.rivalLook(u.rv.name), me = curLook();
        const mn = document.querySelector('#duelRes .dr2Hero canvas.mn'), rv = document.querySelector('#duelRes .dr2Hero canvas.rv');
        if (mn) paintPlayerTo(mn, win ? me : rl); if (rv) paintPlayerTo(rv, win ? rl : me); } } catch (e) {} return r; };
})();

// Nov 27 (Joe): knocked out of the Cup? Buy back in once per cup (£1.99 from Dec 1) and replay the round you lost
(function cupReentry() {
  const st = document.createElement('style'); st.textContent = `
  .cupBack{display:flex;flex-direction:column;align-items:center;gap:2px;width:calc(100% - 28px);max-width:400px;height:66px;margin-top:8px;border-radius:16px;border:3px solid #050A14;background:linear-gradient(#ffd34d,#f0a21a);box-shadow:0 0 0 2px #fff3c4 inset,0 5px 0 #050A14;color:#4a2a0c;font:22px/1 'Lilita One',sans-serif;justify-content:center}
  .cupBack small{font-size:12px;color:#7a4a00;letter-spacing:.04em}
  #duelRes .cupBack.hero{position:relative;height:76px!important;font-size:25px!important;overflow:hidden;transition:opacity .35s,transform .35s}
  #duelRes .cupBack.hero.gone{opacity:0;transform:scale(.9)}
  #duelRes .cupBack .cbT{position:absolute;left:10px;right:10px;bottom:6px;height:5px;border-radius:3px;background:rgba(122,74,0,.3)}
  #duelRes .cupBack .cbT i{display:block;height:100%;border-radius:3px;background:#c8191d}
  #duelRes.hasBack .drAgain{height:46px!important;font-size:16px!important;opacity:.85;max-width:260px}
  #duelRes .cupBack,.cdGo .cupBack{height:66px!important;background:linear-gradient(#ffd34d,#f0a21a)!important;box-shadow:0 0 0 2px #fff3c4 inset,0 5px 0 #050A14!important;color:#4a2a0c!important;text-shadow:none!important;font:22px/1 'Lilita One',sans-serif!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:3px}`;
  document.head.appendChild(st);
  const can = () => { const run = cupState().run; return run && run.out && !run.champ && !run.revived; };
  { const _ca = window.cupAfterDuel; if (typeof _ca === 'function') window.cupAfterDuel = function () { const before = career.coins; const r = _ca.apply(this, arguments);
      try { const run = cupState().run; if (run && run.out) { run.outCoins = Math.max(0, career.coins - before); SAVE.save(); } } catch (e) {} return r; }; }
  function buyBack() {
    const price = typeof storePrice === 'function' ? storePrice('cup_reentry', 1.99) : '£1.99';
    buyRealMoney('cup_reentry', 1.99, () => { const cs = cupState(), run = cs.run; if (!run || !run.out) return '';
      const lost = run.path.pop(); run.out = false; run.revived = Date.now(); if (run.outCoins) { career.coins = Math.max(0, career.coins - run.outCoins); run.outCoins = 0; try { saveCareerStats(); } catch (e) {} } if (lost) run.round = lost.round; SAVE.save();
      try { track('cup_reentry', { round: run.round }); } catch (e) {}
      setTimeout(() => { try { document.getElementById('duelRes').className = ''; document.getElementById('cupDraw') && document.getElementById('cupDraw').classList.remove('show'); playCup(); } catch (e) {} }, 400);
      return 'BACK IN THE CUP!'; });
    return price; }
  window.cupBuyBack = buyBack;
  const label = () => `BACK IN THE CUP · ${typeof storePrice === 'function' ? storePrice('cup_reentry', 1.99) : '£1.99'}<small>REPLAY THE ROUND · ONCE PER CUP</small>`;
  const _dr = window.showDuelResult; if (typeof _dr === 'function') window.showDuelResult = function (u) { const r = _dr.apply(this, arguments);
    try { if (u && u.cup && u.res === 'lose' && can()) { const el = document.getElementById('duelRes'), ag = el.querySelector('.drAgain');
        if (ag && !el.querySelector('.cupBack')) { const b = document.createElement('button'); b.className = 'cupBack hero'; b.innerHTML = label() + '<i class="cbT"><i></i></i>'; b.onclick = e => { e.stopPropagation(); try { playUiTap(); } catch (er) {} buyBack(); }; ag.parentNode.insertBefore(b, ag);
          el.classList.add('hasBack'); el.querySelectorAll('.drNote').forEach(n => n.remove());
          const t0 = performance.now(), bar = b.querySelector('.cbT i'), tick = () => { if (!b.isConnected) return; const k = Math.min(1, (performance.now() - t0) / 10000); bar.style.width = (100 - k * 100) + '%';
            if (k < 1) requestAnimationFrame(tick); else { b.classList.add('gone'); setTimeout(() => { b.remove(); el.classList.remove('hasBack'); }, 400); } }; requestAnimationFrame(tick); } } } catch (e) {}
    return r; };
  const so = document.createElement('style'); so.textContent = `
  #cupDraw.cdOut .cdBr2{opacity:.25!important;filter:grayscale(1)!important}
  #cupDraw.cdOut .cdM:not(.mine){opacity:.6}
  #cupDraw .cdM.outMe{position:relative;overflow:visible!important;border-color:#c8191d!important;filter:saturate(.6)}
  #cupDraw .cdM.outMe:after{content:'OUT';position:absolute;right:46px;top:50%;transform:translateY(-50%) rotate(-12deg);padding:2px 12px;border:3px solid #ff4a3a;border-radius:8px;color:#ff4a3a;font:22px 'Lilita One',sans-serif;letter-spacing:.08em;background:rgba(40,6,10,.55)}
  #cupDraw .cdM.outMe:before{display:none!important}`; document.head.appendChild(so);
  const _od = window.openCupDraw; if (typeof _od === 'function') window.openCupDraw = function () { const r = _od.apply(this, arguments);
    try { const el0 = document.getElementById('cupDraw'), run0 = cupState().run; if (el0) { const out = !!(run0 && run0.out); el0.classList.toggle('cdOut', out);
        if (out) el0.querySelectorAll('.cdM.mine').forEach(m => { if (m.querySelector('.cdR.you.l')) m.classList.add('outMe'); }); } } catch (e) {}
    try { const el = document.getElementById('cupDraw'); if (el && can() && !el.querySelector('.cdGo')) { const g = document.createElement('div'); g.className = 'cdGo';
        const lost = cupState().run.path.slice(-1)[0], rn = lost ? GAME_CONFIG.season.cup.rounds[lost.round] : '';
        g.innerHTML = `<div class="vs">KNOCKED OUT IN THE <em>${rn}</em></div><button class="cupBack" style="width:100%;margin:0">${label()}</button>`;
        g.querySelector('button').onclick = () => { try { playUiTap(); } catch (e) {} buyBack(); }; el.appendChild(g); } } catch (e) {}
    return r; };
})();

// Nov 28 (Joe): one header style across Shop, Bags, Locker, Player and Profile; Profile hides empty sections
(function hdrV22() {
  const st = document.createElement('style'); st.textContent = `
  #equipTitle,#statsTitle{font-family:'Lilita One',sans-serif!important;font-size:26px!important;letter-spacing:.04em!important;color:#fff!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;text-shadow:0 3px 0 #050A14,0 0 2px #050A14!important;-webkit-text-stroke:0!important;filter:none!important;width:auto!important;height:auto!important}
  #equipTitle::before,#equipTitle::after{display:none!important}
  #equipHeader,#statsHeader,#plTop{background:linear-gradient(rgba(5,10,24,.55),rgba(5,10,24,0))!important}
  #statsHeader{position:relative}
  #profileCog{position:absolute!important;left:10px!important;top:calc(var(--hdrTop,6px) + 8px)!important;margin:0!important;width:36px!important;height:36px!important}`;
  document.head.appendChild(st);
  // Profile: hide sections that are still empty
  const hideEmpty = () => { try { document.querySelectorAll('#statsPanel *, #statsScreen *').forEach(e => { if (e.children.length > 2) return; if (/PLAY A MATCH TO START YOUR FORM GUIDE/.test(e.textContent || '')) { const box = e.closest('.stCard,.stBox,section,.card') || e.parentElement; if (box) box.style.display = 'none'; } }); } catch (e) {} };
  document.addEventListener('click', e => { if (e.target && e.target.closest && e.target.closest('#statsBtn,.stTab')) setTimeout(hideEmpty, 120); }, true);
})();

// Nov 28 (Joe): a ninth, mythic piece per kit type is coming (art needs credits) — a teaser card fills the 3x3 grid until then
(function () {
  const st = document.createElement('style'); st.textContent = `
  .kbItem.kbMyth{transform:none!important;rotate:none!important;opacity:1!important;filter:none!important;animation:none!important;border-radius:16px!important;border:3px solid #050A14!important;box-shadow:0 4px 0 #050A14!important;display:flex!important;flex-direction:column;justify-content:center;position:relative;cursor:default;border-color:#050A14!important;background:radial-gradient(circle at 50% 38%,#3a1450,#14061f 72%) padding-box,linear-gradient(135deg,#ff4a6a,#ffb43a,#ffe14a,#4aff9a,#4ac8ff,#a44aff) border-box!important;border:3px solid transparent!important;outline:2px solid #050A14;overflow:hidden}
  .kbItem.kbMyth:before,.kbItem.kbMyth:after{display:none!important;content:none!important}
  .kbMyth .in{position:absolute;inset:3px;border-radius:11px;background:radial-gradient(circle at 50% 38%,#4a1a66,#14061f 72%);display:flex;flex-direction:column;justify-content:center}
  .kbItem.kbMyth{box-shadow:0 4px 8px rgba(0,0,0,.45),0 0 14px rgba(200,90,255,.45)!important}
  .kbMyth .sil{display:block;width:58%;aspect-ratio:1;margin:12% auto 4%;background:linear-gradient(#2a0f3a,#05020a);opacity:1;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat;filter:drop-shadow(0 0 6px rgba(255,120,255,.6))}
  .kbMyth .q{position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);font:30px 'Lilita One',sans-serif;color:#ffd6ff;text-shadow:0 0 10px #ff4aff,0 2px 0 #050A14}
  .kbMyth b{display:block;text-align:center;font:12px 'Lilita One',sans-serif;background:linear-gradient(90deg,#ff6a8a,#ffd24a,#6affb0,#6ac8ff,#c46aff);-webkit-background-clip:text;color:transparent;letter-spacing:.08em}
  .kbMyth small{display:block;text-align:center;font:10px 'Lilita One',sans-serif;color:#c9a6e8;margin:1px 0 6px;letter-spacing:.06em}
  @keyframes kbMythSpin{to{transform:rotate(1turn)}}`;
  document.head.appendChild(st);
  const ICON = { bat: 'bat_classic', gloves: 'gloves_classic', pads: 'pads_standard', helmet: 'helmet_basic', shoes: 'shoes_trainer' };
  window.kbMythicSoon = slot => `<div class="kbItem kbMyth" aria-label="Mythic ${slot}, coming soon" style="--kbFrame:linear-gradient(135deg,#ff4a6a,#ffb43a,#ffe14a,#4aff9a,#4ac8ff,#a44aff);border-radius:14px"><span class="in"><i class="sil" style="--m:url(${(typeof EQUIP_ART !== 'undefined' && EQUIP_ART[ICON[slot]]) || ''})"></i><span class="q">?</span><b>MYTHIC</b><small>COMING SOON</small></span></div>`;
})();

// Nov 28 (Joe): Sticker album as a real sticker book
(function () { const st = document.createElement('style'); st.textContent = `
  #v2album .alBook{width:100%;box-sizing:border-box;border-radius:18px;border:3px solid #050A14;box-shadow:inset 0 0 0 5px #6b3d1e,inset 0 0 0 7px #3a1f0c,0 6px 0 #050A14,0 10px 20px rgba(0,0,0,.4);background:linear-gradient(var(--acc),color-mix(in srgb,var(--acc) 70%,#000)) top/100% 74px no-repeat,linear-gradient(rgba(240,228,198,.38),rgba(232,216,180,.6)) 0 74px/100% 100% no-repeat,var(--pg) center 74px/cover no-repeat,#e6d6ae;padding:12px 14px 16px}
  #v2album .stk3.miss{background:rgba(250,244,228,.6)!important;backdrop-filter:blur(1.5px)}
  #v2album .alBook{position:relative}
  #v2album .v2alb,#v2album .v2pgnav{position:relative;z-index:1}
  #v2album .alCup{position:absolute;z-index:0;left:50%;transform:translateX(-50%);opacity:.75;filter:drop-shadow(0 4px 4px rgba(0,0,0,.3));pointer-events:none}
  #v2album .stk3.gold.miss{background:radial-gradient(circle,rgba(255,225,120,.55),rgba(250,244,228,.75) 70%)!important}
  #v2album .v2pgnav{margin-bottom:10px}
  #v2album .v2pgnav .mid{display:flex;flex-direction:column;align-items:center;gap:0;text-align:center}
  #v2album .v2pgnav .mid{min-width:0;flex:1;justify-content:center}
  #v2album .v2pgnav .mid > div{min-width:0}
  #v2album .v2pgnav .mid b{display:block;color:#fff;text-shadow:0 2px 0 #050A14;font-size:19px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #v2album .v2pgnav .mid small{display:block;color:rgba(255,255,255,.85);white-space:nowrap}
  #v2album .alBadge{height:52px;flex:none;margin-top:-6px;filter:drop-shadow(0 3px 0 rgba(0,0,0,.4))}
  #v2album .v2alb{gap:10px}
  #v2album .stk3{border:5px solid #fff;border-radius:10px;box-shadow:0 3px 6px rgba(70,45,10,.35);transform:rotate(var(--tl,0deg))}
  #v2album .stk3.k{background-color:color-mix(in srgb,var(--acc) 55%,#ffffff)!important;background-size:72%}
  #v2album .stk3{aspect-ratio:.7}
  #v2album .v2alb{gap:12px}
  #v2album .stk3.slap{animation:alSlap .55s cubic-bezier(.2,1.6,.4,1) both}
  @keyframes alSlap{0%{opacity:0;transform:scale(1.8) rotate(18deg)}60%{opacity:1}100%{opacity:1;transform:scale(1) rotate(var(--tl,0deg))}}
  #v2album .stk3 span{background:linear-gradient(rgba(5,10,20,0),rgba(5,10,20,.85));color:#fff}
  #v2album .stk3.miss{filter:none!important;background:none!important;border:3px dashed rgba(120,90,40,.45);box-shadow:none;transform:none}
  #v2album .stk3.miss span{background:none;color:#b08a3a}
  #v2album .stk3 .num{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font:34px 'Lilita One',sans-serif;font-style:normal;color:rgba(120,90,40,.35)}
  #v2album .stk3.gold{border-color:#ffd24a;box-shadow:0 0 0 2px #b8860b,0 0 14px rgba(255,200,60,.65)}
  #v2album .stk3.gold:after{content:'';position:absolute;inset:-30%;background:linear-gradient(110deg,transparent 40%,rgba(255,255,255,.55) 50%,transparent 60%);animation:alShine 3s ease-in-out infinite}
  #v2album .stk3.gold.miss{border:3px dashed #d4a017!important;box-shadow:0 0 10px rgba(255,200,60,.35);background:radial-gradient(circle,rgba(255,215,90,.25),transparent 70%)!important}
  #v2album .stk3.gold.miss span{color:#b8860b}
  #v2album .stk3 .star{position:absolute;right:4px;top:2px;z-index:2;font:18px 'Lilita One';font-style:normal;color:#ffd24a;text-shadow:0 2px 0 #7a4a00}
  @keyframes alShine{0%,60%{transform:translateX(-60%)}100%{transform:translateX(60%)}}
  #v2album .alRew{width:100%;box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:rgba(10,18,38,.85);border:2px solid rgba(255,215,90,.35);font-family:'Lilita One',sans-serif;color:#fff}
  #v2album .alRew .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
  #v2album .alRew .t b{font-weight:400;font-size:14px;color:#ffd24a;letter-spacing:.04em}
  #v2album .alRew .bar{position:relative;height:20px;border-radius:9px;background:#1b2a4d;border:2px solid #050A14;overflow:hidden}
  #v2album .alRew .bar i{display:block;height:100%;background:linear-gradient(#ffd34d,#f0a21a)}
  #v2album .alRew .bar em{position:absolute;inset:0;text-align:center;font:13px/16px 'Lilita One';font-style:normal;color:#fff;text-shadow:0 1px 0 #050A14,0 0 3px #050A14}
  #v2album .alRew .pz{display:flex;align-items:center;gap:2px}
  #v2album .alRew .pz img{height:40px;filter:drop-shadow(0 2px 0 rgba(0,0,0,.4))}
  #v2album .alRew .pz span{font-size:16px;color:#9fb3e0}
  #v2album .alRew .pz .g{display:flex;flex-direction:column;align-items:center;color:#fff}
  #v2album .alRew .pz .g img{height:30px}#v2album .alRew .pz .g em{font-style:normal;font-size:13px;color:#fff}
  #v2album .alRew.got{opacity:.7}
  #v2album .alClaim{width:auto!important;padding:0 14px;height:44px}
  #v2album .alSwap{width:100%;display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:16px;border:3px solid #050A14;background:#2a3550;box-shadow:0 4px 0 #050A14;font-family:'Lilita One',sans-serif;color:#9fb3e0;text-align:left;opacity:.75}
  #v2album .alSwap .ic{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#1b2a4d;color:#fff;font-size:20px}
  #v2album .alSwap .tx{display:flex;flex-direction:column;font-size:15px}#v2album .alSwap small{font-size:11px;letter-spacing:.03em}
  #v2album .alSwap.on{opacity:1;background:linear-gradient(#4b8ef0,#2a62c4);color:#fff}#v2album .alSwap.on .ic{background:#ffd24a;color:#4a2a0c}`;
  document.head.appendChild(st); })();

// Nov 29 (Joe): Shop sticker packs (gems) and a gold sticker reward on the premium Pass
(function stickerShop() {
  const PACK = { n: 5, gems: 60 }, FIN = { gems: 120 };
  const on = () => (typeof career !== 'undefined' && (career.matchesPlayed || 0) >= 10) && typeof window.albumGive === 'function';
  // code-drawn foil sticker pack (no pack art exists yet)
  window.stickerPackSVG = (c1, c2, band, badge, id) => `<svg viewBox="0 0 120 160" width="100%" height="100%" style="overflow:visible;filter:drop-shadow(0 6px 5px rgba(0,0,0,.45))">
    <defs><linearGradient id="pf${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset=".42" stop-color="${c1}"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset=".58" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
    <linearGradient id="ph${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff7ab0" stop-opacity=".35"/><stop offset=".33" stop-color="#7affd8" stop-opacity=".25"/><stop offset=".66" stop-color="#7ab4ff" stop-opacity=".3"/><stop offset="1" stop-color="#ffe07a" stop-opacity=".35"/></linearGradient>
    <clipPath id="pc${id}"><path d="M14 18 L106 18 L104 142 L16 142 Z"/></clipPath></defs>
    <g transform="rotate(-6 60 80)">
      <path d="M14 18 L106 18 L104 142 L16 142 Z" fill="${c1}"/><path d="M14 18 L106 18 L104 142 L16 142 Z" fill="url(#pf${id})" stroke="#050A14" stroke-width="4" stroke-linejoin="round"/>
      <rect x="10" y="4" width="100" height="18" rx="2" fill="${c2}" stroke="#050A14" stroke-width="3.5"/>
      <path d="M12 8h96M12 12h96M12 16h96" stroke="rgba(0,0,0,.28)" stroke-width="1.4"/>
      <rect x="12" y="138" width="96" height="18" rx="2" fill="${c2}" stroke="#050A14" stroke-width="3.5"/>
      <path d="M14 143h92M14 147h92M14 151h92" stroke="rgba(0,0,0,.28)" stroke-width="1.4"/>
      <g clip-path="url(#pc${id})"><rect x="0" y="18" width="120" height="124" fill="url(#ph${id})" opacity=".45"/><path d="M-10 70 L130 30 L130 44 L-10 84 Z" fill="#fff" opacity=".22"/></g>
      <image href="${badge}" x="22" y="30" width="76" height="62" preserveAspectRatio="xMidYMid meet"/>
      <rect x="20" y="98" width="80" height="26" rx="7" fill="#fff" stroke="#050A14" stroke-width="3"/>
      <text x="60" y="14.5" text-anchor="middle" font-family="Lilita One,Arial Black,sans-serif" font-size="10" fill="#fff" stroke="#050A14" stroke-width="2.5" paint-order="stroke" letter-spacing="1">FLICKY STICKERS</text><text x="60" y="117" text-anchor="middle" font-family="Lilita One,Arial Black,sans-serif" font-size="15" fill="#14284a">${band}</text>
    </g></svg>`;
  window.stickerShelves = wide => { if (!on()) return ''; const lg = THEMED_LEAGUES[Math.max(1, selectedLeagueIdx())], miss = window.albumMissing();
    const li0 = Math.max(1, selectedLeagueIdx()), acc = lg.accentColor || '#2457D6', bd = `assets/ui/badges/lb${li0}.webp`;
    const wrap = svg => `<span style="display:grid;place-items:center;width:100%;height:100%;padding:8px 14px;box-sizing:border-box;background:radial-gradient(circle at 50% 45%,rgba(255,255,255,.22),transparent 65%)">${svg}</span>`;
    const dk = (h, k) => { const n = parseInt(String(h).replace('#', ''), 16); if (isNaN(n)) return h; const f = c => Math.max(0, Math.round(c * k)); return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(c => f(c).toString(16).padStart(2, '0')).join(''); };
    const art = wrap(window.stickerPackSVG(acc, dk(acc, .55), '5 STICKERS', bd, 'a'));
    const artF = wrap(window.stickerPackSVG('#ffd34d', '#b8860b', 'NEW ONE', bd, 'f'));
    let h = wide({ attr: ' data-shelf="stkpack"', tint: '#2a62d6', art, name: 'STICKER PACK', sub: `${PACK.n} stickers · mostly ${lg.name}`, btn: `<i class="hIco hi-gem"></i>${PACK.gems}`, btnAttr: ' data-act="stkpack"' });
    if (miss > 0 && miss <= 3) h += wide({ attr: ' data-shelf="stkfin"', tint: '#7b3fe4', art: artF, name: 'PAGE FINISHER', timer: `<b>${miss} TO GO</b> <span>ON YOUR</span> <span data-noi18n>${String(lg.name).toUpperCase()}</span> <span>PAGE</span>`, mid: '<div class="pfGuar">GUARANTEED NEW STICKER</div>', sub: 'Gold sticker included in the draw', btn: `<i class="hIco hi-gem"></i>${FIN.gems}`, btnAttr: ' data-act="stkfin"' });
    return h; };
  document.addEventListener('click', e => { const b = e.target && e.target.closest && e.target.closest('[data-act="stkpack"],[data-act="stkfin"]'); if (!b) return;
    e.stopImmediatePropagation(); e.preventDefault(); const fin = b.dataset.act === 'stkfin', cost = fin ? FIN.gems : PACK.gems;
    if (gems < cost) { showMessage('Not enough gems!', '#ff6b6b', 1500); return; }
    const go = () => { gems -= cost; try { saveEquipmentState(); updateMenuHUD(); updateEquipTopBar(); } catch (er) {} const l = window.albumGive(fin ? 'one' : 'pack', PACK.n);
      try { track('offer_bought', { offer: fin ? 'sticker_finisher' : 'sticker_pack', price: cost, currency: 'gems' }); } catch (er) {} try { openEquipTab('shop'); } catch (er) {} };
    if (typeof bagConfirm === 'function') bagConfirm(cost, fin ? 'Buy a sticker you\'re missing?' : `Buy ${PACK.n} stickers?`, go); else go(); }, true);
  // Pass: premium tier 21 is a gold sticker of the page you're on
  const GT = 21, _pr = window.passReward; if (typeof _pr === 'function') window.passReward = function (tier, premium) {
    if (premium && tier === GT) return { sticker: 'gold', img: (() => { try { return `assets/ui/leagues/lg_${Math.max(1, selectedLeagueIdx())}_cup.webp`; } catch (e) { return ''; } })(), label: 'GOLD STICKER' };
    return _pr.apply(this, arguments); };
  const _gr = window.grantReward; if (typeof _gr === 'function') window.grantReward = function (r) {
    if (r && r.sticker) { const rest = Object.assign({}, r); delete rest.sticker; delete rest.img; delete rest.label; const l1 = window.albumGive ? window.albumGive('gold') : ''; const l2 = Object.keys(rest).length ? _gr.call(this, rest) : ''; return [l1, l2].filter(Boolean).join(' + '); }
    return _gr.apply(this, arguments); };
  const _rl = window.rewardLabel; if (typeof _rl === 'function') window.rewardLabel = function (r) { if (r && r.sticker) return 'GOLD STICKER'; return _rl.apply(this, arguments); };
})();

(function () { const st = document.createElement('style'); st.textContent = `
  .pfGuar{display:inline-block;margin:2px 0;padding:3px 10px;border-radius:9px;background:linear-gradient(#ffd34d,#f0a21a);border:2px solid #050A14;color:#4a2a0c;font:12px 'Lilita One',sans-serif;letter-spacing:.04em;transform:rotate(-2deg)}
  #v2pack .v2rays{display:none!important}
  [data-shelf="stkpack"] .gcArt::before,[data-shelf="stkpack"] .gcArt::after,[data-shelf="stkfin"] .gcArt::before,[data-shelf="stkfin"] .gcArt::after{display:none!important}
  [data-shelf="stkpack"] .gcArt span,[data-shelf="stkfin"] .gcArt span{padding:4px 10px!important}
  #v2pack{background:radial-gradient(circle at 50% 38%,#1f3f86,#0a1838 70%)!important}`; document.head.appendChild(st); })();

(function () { const st = document.createElement('style'); st.textContent = `.prT .pa .psStk,.psStk{display:block!important;width:40px!important;height:50px!important;min-width:40px;margin:-4px auto 0;border:4px solid #ffd24a;border-radius:7px;background:color-mix(in srgb,#ffd24a 30%,#fff) center/72% no-repeat;box-shadow:0 0 0 2px #b8860b,0 0 12px rgba(255,200,60,.7);transform:rotate(-5deg)}`; document.head.appendChild(st); })();

// ── FLICKY PASS v3 (Nov 30, Joe): Clash-style sideways road on the outfield. Premium cards on top (gold cap = pass),
// cricket balls as tiers (gold = passed, red = to come, current circled in red pen), free cards below, red pen ticks on
// claimed rewards, Claim all, big-moment tiers, a £4.99 = kit + platinum + gems deal strip with the perks, tier-up pop-up.
(function passV3() {
  const CAP = `<i class="p3cap"><svg viewBox="0 0 48 34" width="30" height="21"><defs><linearGradient id="p3cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1a8"/><stop offset=".55" stop-color="#f0b428"/><stop offset="1" stop-color="#b8780a"/></linearGradient></defs><path d="M6 22 C6 8 16 3 26 3 C37 3 42 11 42 22 Z" fill="url(#p3cg)" stroke="#5a3300" stroke-width="2.6" stroke-linejoin="round"/><path d="M4 22 H46 C46 27 40 30 30 30 H8 C5 30 4 27 4 22 Z" fill="#e0a01a" stroke="#5a3300" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 3 V22" stroke="#b8780a" stroke-width="1.6"/><circle cx="24" cy="4" r="2" fill="#5a3300"/><path d="M24 11 l1.4 3 3.2.4-2.4 2.2.7 3.2-2.9-1.7-2.9 1.7.7-3.2-2.4-2.2 3.2-.4z" fill="#fff6c8"/></svg></i>`;
  const BALL = 'assets/ui/comet_ball.webp';
  const goldBall = () => { try { const e = document.createElement('i'); e.className = 'bIco bo-golden_ball'; document.body.appendChild(e); const u = getComputedStyle(e).backgroundImage; e.remove(); return u && u !== 'none' ? u : ''; } catch (er) { return ''; } };
  let GB = 'url(assets/inline/d927ecd90898.webp)';
  const st = document.createElement('style'); st.textContent = `
  #passPanel.p3{padding:0!important}#passPanel.p3 .sheet{padding:0!important;display:block!important;background:radial-gradient(ellipse 120% 60% at 50% 0%,#14306a,#0a1b3c 55%,#01162C)!important;overflow:hidden!important;height:100%!important;max-height:none!important;border:0!important;border-radius:0!important}
  .p3{position:relative;height:100%;display:flex;flex-direction:column;font-family:'Lilita One',sans-serif;color:#fff;padding:calc(max(var(--insT,0px),6px) + 14px) 0 calc(env(safe-area-inset-bottom,0px) + 6px);box-sizing:border-box}
  .p3 .evTop{padding:0 12px;position:relative;display:flex;align-items:center;gap:8px;min-height:44px}.p3 .evTop .evTitle{position:static;flex:1;transform:none;margin:0;font-size:22px;text-align:left}
  .p3deal small{font-size:11px;letter-spacing:.06em;color:#7a3a00}
  .p3road{position:relative;flex:1;min-height:300px;max-height:480px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;border-top:3px solid #050A14;border-bottom:3px solid #050A14;background:repeating-linear-gradient(90deg,#4f9a3a 0 48px,#5aa843 48px 96px)}
  .p3road::-webkit-scrollbar{display:none}
  .p3lane{position:relative;height:100%;background:linear-gradient(rgba(255,214,90,.22),rgba(255,214,90,0) 42%,rgba(0,0,0,0) 60%,rgba(40,90,200,.22))}
  .p3strip{position:absolute;left:0;right:0;top:50%;height:50px;margin-top:-25px;background:linear-gradient(#d9bf86,#c8a868);border-top:3px solid #8a6a30;border-bottom:3px solid #8a6a30}
  .p3strip i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(#f2dca2,#e2c684);box-shadow:inset 0 0 12px rgba(255,230,150,.9)}
  .p3col{position:absolute;top:0;bottom:0;width:96px;margin-left:-48px}
  .p3c{position:absolute;left:8px;right:8px;display:flex;flex-direction:column;align-items:center}
  .p3c.pt{bottom:calc(50% + 40px)}.p3c.ft{top:calc(50% + 40px)}
  .p3c b{font-weight:400;font-size:11px;text-shadow:0 2px 0 #050A14,0 0 3px #050A14;white-space:nowrap;margin-top:3px}
  .p3card{position:relative;width:80px;height:88px;border-radius:14px;border:3px solid #050A14;display:grid;place-items:center;box-shadow:0 4px 0 rgba(0,0,0,.35)}
  .p3c.pt .p3card{background:linear-gradient(110deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.6) 42%,rgba(255,255,255,0) 54%),linear-gradient(#ffe08a,#e0a01a)}
  .p3c.ft .p3card{background:linear-gradient(#3a6ad0,#1d3f8a)}
  .p3card img,.p3card canvas,.p3card .bIco,.p3card i.ico{max-height:58px;max-width:64px;width:auto;filter:drop-shadow(0 3px 0 rgba(0,0,0,.3))}
  .p3card .bIco{width:46px;height:46px}
  .p3cap{position:absolute;left:50%;bottom:-11px;margin-left:-15px;filter:drop-shadow(0 2px 0 rgba(0,0,0,.4))}
  .p3c.got .p3card > :not(.p3tick){opacity:.4;filter:grayscale(.6)}
  .p3tick{position:absolute;inset:0;display:grid;place-items:center;font:52px 'FlickyHand',cursive;font-weight:700;color:#c0262e;text-shadow:0 1px 0 #fff;pointer-events:none}
  .p3c.can .p3card{box-shadow:0 0 0 3px #7CE07C,0 0 14px rgba(124,224,124,.8)}
  .p3cl{margin-top:4px;padding:3px 12px;border-radius:9px;border:2px solid #050A14;background:linear-gradient(#5fd35f,#23912a);color:#fff;font:13px 'Lilita One';box-shadow:0 2px 0 #050A14}
  .p3c.nx .p3card{transform:scale(1.12);animation:p3b 1.6s ease-in-out infinite;box-shadow:0 0 0 3px #fff,0 0 16px rgba(255,255,255,.7)}
  @keyframes p3b{50%{transform:scale(1.12) translateY(-4px)}}
  .p3c.ms .p3card{box-shadow:0 0 0 3px #fff,0 0 16px rgba(255,210,74,.95)}
  .p3rib{position:absolute;left:50%;top:50%;margin:-33px 0 0 2px;transform:rotate(-6deg);padding:1px 7px;border-radius:6px;background:#e0352b;border:2px solid #050A14;font-size:9px;white-space:nowrap;z-index:4;box-shadow:0 2px 0 rgba(0,0,0,.35)}.p3nx{font-style:normal;color:#7CE07C}
  .p3ball{position:absolute;left:50%;top:50%;width:42px;height:42px;margin:-21px 0 0 -21px;border-radius:50%;background:url(${BALL}) center/contain no-repeat;display:grid;place-items:center;font-size:15px;color:#fff;text-shadow:0 0 3px #3a0000,0 2px 0 #3a0000;z-index:3;filter:drop-shadow(0 3px 0 rgba(0,0,0,.35))}
  .p3ball.on{background-image:var(--gb);background-size:118%;color:#4a2a0c;text-shadow:0 1px 0 #fff6c0}
  .p3ball.now{width:50px;height:50px;margin:-25px 0 0 -25px;font-size:18px}
  .p3ball.now:after{content:'';position:absolute;inset:-7px;border:3px solid #c0262e;border-radius:50% 46% 52% 44%;transform:rotate(-8deg);opacity:.9}
  .p3rw{position:relative;flex:1;display:flex;min-height:300px;max-height:480px}.p3rw .p3road{flex:1}
  .p3end{position:absolute;top:50%;width:62px;height:44px;margin:-22px 0 0 -31px;border-radius:10px;background:#fff;border:2px solid #050A14;display:grid;place-items:center;z-index:4}.p3end img{height:30px}
  /* tier-up pop-up */
  #p3tu{position:fixed;inset:0;z-index:9700;display:none;place-items:center;background:rgba(5,10,24,.78);font-family:'Lilita One',sans-serif;color:#fff}
  #p3tu.show{display:grid}
  #p3tu .c{width:min(330px,88vw);border-radius:22px;border:4px solid #050A14;background:radial-gradient(circle at 50% 20%,#2b5fb8,#0f2550 70%);box-shadow:0 0 0 3px #FFC93A inset,0 8px 0 #050A14;padding:16px 14px;text-align:center}
  #p3tu small{font-size:13px;color:#FFC93A;letter-spacing:.1em}#p3tu h2{margin:0;font-weight:400;font-size:44px;color:#FFC93A;text-shadow:0 3px 0 #5a2a00}
  #p3tu .r{display:flex;gap:10px;justify-content:center;margin:10px 0}
  #p3tu .t{position:relative;flex:1;height:130px;border-radius:14px;border:3px solid #050A14;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:13px}
  #p3tu .t img,#p3tu .t canvas,#p3tu .t .bIco{max-height:62px;max-width:80px}#p3tu .t .bIco{width:56px;height:56px}#p3tu .t span{font-size:10px;letter-spacing:.08em}
  #p3tu .t.f{background:linear-gradient(#3a6ad0,#1d3f8a)}#p3tu .t.p{background:linear-gradient(#ffe08a,#e0a01a);color:#4a2a0c}
  #p3tu .n{font-size:13px;color:#cfe0ff;margin:10px 0}
  #p3tu .g{width:100%;height:54px;border-radius:14px;border:3px solid #050A14;background:linear-gradient(#5fd35f,#23912a);box-shadow:0 4px 0 #050A14;color:#fff;font:19px 'Lilita One'}
  #p3tu .l{margin-top:10px;background:none;border:0;color:#ffd24a;font:13px 'Lilita One'}
  .p3.v4 .evTitle{display:flex;flex-direction:column;line-height:1}.p3.v4 .evTitle small{font-size:11px;color:#ffd24a;margin-top:3px}
  .p3deal2{display:flex;align-items:center;gap:10px;margin:8px 12px 0;padding:6px 8px 6px 12px;border-radius:14px;border:3px solid #050A14;background:linear-gradient(110deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.5) 42%,rgba(255,255,255,0) 54%),linear-gradient(#ffe08a,#f0a21a);box-shadow:0 4px 0 #050A14;color:#4a2a0c;text-align:left;font-family:'Lilita One',sans-serif}
  .p3deal2 .p3cap{position:static;margin:0}.p3deal2 .p3cap svg{width:40px;height:28px}
  .p3deal2 .tx{flex:1;min-width:0}.p3deal2 .tx b{display:block;font-weight:400;font-size:17px}.p3deal2 .tx small{font-size:11px;color:#7a3a00}
  .p3deal2 .pr{background:linear-gradient(#5fd35f,#23912a);color:#fff;border:2px solid #050A14;border-radius:10px;padding:6px 10px;font-size:18px;box-shadow:0 2px 0 #050A14}
  .p3.v4 .p3rw{margin:10px 0;flex:1;max-height:none}.p3.v4 .p3road{max-height:none}.p3.v4 .p3c.pt{bottom:calc(50% + 58px)}.p3.v4 .p3task{margin-top:0}
  .p3c.can{cursor:pointer}.p3c.can .p3card{background:linear-gradient(110deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.45) 42%,rgba(255,255,255,0) 54%),linear-gradient(#7CE07C,#23912a)!important;box-shadow:0 0 0 3px #fff,0 0 16px rgba(124,224,124,.9)}
  .p3claim{position:absolute;left:-6px;right:-6px;top:50%;transform:translateY(-50%) rotate(-6deg);font:20px 'Lilita One';font-style:normal;color:#fff;text-align:center;-webkit-text-stroke:1.4px #0d4a12;text-shadow:0 3px 0 #0d4a12;pointer-events:none}
  .p3flag{position:absolute;top:50%;margin:-50px 0 0 0;transform:translateX(-50%);padding:2px 8px;border-radius:8px;font-size:10px!important;background:#132a58;border:2px solid #050A14;font-size:11px;white-space:nowrap;z-index:5;box-shadow:0 2px 0 rgba(0,0,0,.4)}.p3flag:after{content:'';position:absolute;left:50%;top:100%;margin-left:-5px;border:5px solid transparent;border-top-color:#050A14}
  .p3task{margin:auto 12px 0;border-radius:16px;border:3px solid #050A14;background:#e9dcc0;box-shadow:0 4px 0 #050A14;padding:7px 10px 9px;color:#3a2a14;font-family:'Lilita One',sans-serif;text-align:left;width:calc(100% - 24px)}
  .p3task .hd{display:flex;align-items:center;gap:6px;font-size:15px}.p3task em{font-style:normal;font-size:12px;color:#7a5a30}.p3task em.rd{background:#23912a;color:#fff;border-radius:8px;padding:1px 7px}.p3task .ar{margin-left:auto;font-size:22px}
  .p3task .dots{display:flex;gap:6px;margin-top:6px}
  .p3task .dt{flex:1;aspect-ratio:1;max-width:52px;border-radius:50%;background:conic-gradient(#23912a var(--p),#c9b48c 0);display:grid;place-items:center;position:relative}
  .p3task .dt i{display:none}.p3task .dt b{width:78%;height:78%;border-radius:50%;background:#d8c7a2;display:grid;place-items:center;font-weight:400;font-size:12px;color:#3a2a14}
  .p3task .dt.rd b{background:#7CE07C;color:#0d4a12}.p3task .dt.ok b{background:#23912a;color:#fff;font-size:18px}
  #p3pop{position:fixed;inset:0;z-index:9650;display:none;place-items:center;background:rgba(5,10,24,.72);font-family:'Lilita One',sans-serif;color:#fff}
  #p3pop.show{display:grid}
  #p3pop .c{position:relative;width:min(340px,90vw);max-height:80dvh;overflow:auto;border-radius:22px;border:4px solid #050A14;background:radial-gradient(circle at 50% 0%,#2b5fb8,#0f2550 70%);box-shadow:0 0 0 3px #FFC93A inset,0 8px 0 #050A14;padding:16px 14px;text-align:center}
  #p3pop .x{position:absolute;right:8px;top:8px;width:36px;height:36px;border-radius:10px;border:2px solid #050A14;background:linear-gradient(#ff6a5a,#d42a1e);color:#fff;font:18px 'Lilita One';box-shadow:0 2px 0 #050A14}
  #p3pop h3{margin:2px 0 4px;font-weight:400;font-size:28px;color:#FFC93A;text-shadow:0 3px 0 #5a2a00}#p3pop p{margin:0 0 10px;font-size:13px;color:#cfe0ff;font-family:system-ui,sans-serif;font-weight:700}
  #p3pop .pk{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
  #p3pop .k{position:relative;border-radius:14px;border:3px solid #050A14;background:linear-gradient(#ffe08a,#e0a01a);color:#4a2a0c;padding:10px 6px 14px;display:flex;flex-direction:column;align-items:center}
  #p3pop .k i{font-style:normal;position:relative;height:44px;display:grid;place-items:center}#p3pop .k i img{max-height:44px;max-width:60px}#p3pop .k i u{position:absolute;right:-8px;bottom:-2px;text-decoration:none;background:#e0352b;color:#fff;border:2px solid #050A14;border-radius:8px;font-size:11px;padding:0 4px}#p3pop .k i.p3cap{position:absolute;display:block;height:auto;left:auto;right:6px;top:6px;bottom:auto;margin:0}#p3pop .k b{font-weight:400;font-size:14px}#p3pop .k small{font-size:10px;color:#7a3a00}#p3pop .k em{position:absolute;right:6px;top:4px;font-style:normal;color:#23912a;font-size:18px}
  #p3pop .pk.sm .k{padding:6px 4px}#p3pop .pk.sm .k i{height:32px}#p3pop .pk.sm .k i img{max-height:32px}#p3pop .pk.sm .k b{font-size:12px}
  #p3pop .by{display:flex;gap:8px;margin-bottom:10px}#p3pop .by span{flex:1;border-radius:14px;border:3px solid #050A14;background:linear-gradient(#ffe08a,#e0a01a);color:#4a2a0c;font-size:12px;padding:6px 2px;display:flex;flex-direction:column;align-items:center}
  #p3pop .by img,#p3pop .by canvas{height:56px!important;width:auto!important;max-width:90%;object-fit:contain}
  #p3pop .ea{background:#e0352b;border:2px solid #050A14;border-radius:10px;padding:4px 8px;font-size:12px;margin-bottom:10px}
  #p3pop .g{width:100%;height:54px;border-radius:14px;border:3px solid #050A14;background:linear-gradient(#5fd35f,#23912a);box-shadow:0 4px 0 #050A14;color:#fff;font:20px 'Lilita One'}#p3pop .g[disabled]{filter:grayscale(1);opacity:.6}
  #p3pop .l{margin-top:10px;background:none;border:0;color:#ffd24a;font:13px 'Lilita One'}
  #p3pop .bk{height:90px}#p3pop .big{font-size:36px;color:#FFC93A;margin:4px 0 6px}#p3pop .big small{font-size:16px;color:#cfe0ff}
  #p3pop .tl{display:flex;flex-direction:column;gap:6px;text-align:left}
  #p3pop .tr{display:flex;align-items:center;gap:8px;border-radius:12px;border:2px solid #050A14;background:#e9dcc0;color:#3a2a14;padding:6px 8px}
  #p3pop .tr.ok{opacity:.55}#p3pop .tg{font-size:9px;background:#3a2a14;color:#fff;border-radius:6px;padding:2px 5px}
  #p3pop .tt{flex:1;font-size:13px;min-width:0}#p3pop .tt i{display:block;height:7px;border-radius:4px;background:#c9b48c;margin:3px 0 1px;overflow:hidden}#p3pop .tt u{display:block;height:100%;background:#23912a}#p3pop .tt small{font-size:10px;color:#7a5a30}
  #p3pop .tr b{font-weight:400;font-size:12px;color:#7a5a30;white-space:nowrap}#p3pop .tr em{font-style:normal;color:#23912a;font-size:20px}
  #p3pop .tr button{border:2px solid #050A14;border-radius:9px;background:linear-gradient(#5fd35f,#23912a);color:#fff;font:12px 'Lilita One';padding:5px 8px;box-shadow:0 2px 0 #050A14;white-space:nowrap}
  #passPanel.p3 .sheet{position:relative}
  .p3bg{position:absolute;inset:0;background:center/cover no-repeat;filter:blur(6px) brightness(.45) saturate(1.1);transform:scale(1.08);pointer-events:none}
  .p3.v4{position:relative;z-index:1}
  .p3.v4 .p3road{background:repeating-linear-gradient(90deg,rgba(79,154,58,.93) 0 59px,rgba(90,168,67,.93) 59px 118px)}
  .p3.v4 .p3col{width:118px;margin-left:-59px}
  .p3.v4 .p3c{left:5px;right:5px}
  .p3.v4 .p3c.pt{bottom:calc(50% + 40px)}.p3.v4 .p3c.ft{top:calc(50% + 34px)}
  .p3.v4 .p3card{width:106px;height:118px;border-radius:16px;border:3px solid #050A14;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 4px 0;box-sizing:border-box}
  .p3.v4 .p3c.pt .p3card{box-shadow:inset 0 3px 0 rgba(255,255,255,.55),inset 0 -14px 0 #c07c0e,0 6px 0 #7a4a06,0 8px 0 #050A14}
  .p3.v4 .p3c.ft .p3card{background:linear-gradient(#4a7ee0,#2450a8);box-shadow:inset 0 3px 0 rgba(255,255,255,.35),inset 0 -14px 0 #1a3a80,0 6px 0 #0e2456,0 8px 0 #050A14}
  .p3.v4 .p3c.can .p3card{box-shadow:inset 0 3px 0 rgba(255,255,255,.5),inset 0 -14px 0 #17701d,0 6px 0 #0d4a12,0 8px 0 #050A14,0 0 18px rgba(124,224,124,.9)!important}
  .p3.v4 .p3card .ar{flex:1;display:grid;place-items:center;min-height:0}
  .p3.v4 .p3card .ar img,.p3.v4 .p3card .ar canvas,.p3.v4 .p3card .ar .bIco,.p3.v4 .p3card .ar i.ico{max-height:66px;max-width:84px}
  .p3.v4 .p3card .ar .bIco{width:60px;height:60px}
  .p3.v4 .p3card .nm{display:block;width:100%;text-align:center;font-weight:400;font-size:11px;line-height:1.05;color:#fff;text-shadow:0 2px 0 #050A14,0 0 3px #050A14;margin:2px 0 14px;white-space:normal}
  .p3.v4 .p3c.got .p3card{background:linear-gradient(#8a93a6,#5c6578)!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.3),inset 0 -14px 0 #454c5c,0 6px 0 #2c313c,0 8px 0 #050A14!important}.p3.v4 .p3c.got .p3card .ar{opacity:.5;filter:grayscale(.7)}.p3.v4 .p3c.got .p3tick{color:#e0262e;text-shadow:0 2px 0 #fff,0 0 6px rgba(255,255,255,.8)}
  .p3.v4 .p3tick{font-size:70px;filter:none}
  .p3.v4 .p3cap{left:auto;right:-10px;top:-12px;bottom:auto;margin:0;z-index:3}.p3.v4 .p3cap svg{width:40px;height:28px}
  .p3.v4 .p3c.nx .p3card{transform:scale(1.06)}
  @keyframes p3b4{50%{transform:scale(1.06) translateY(-4px)}}.p3.v4 .p3c.nx .p3card{animation:p3b4 1.6s ease-in-out infinite}
  .p3.v4 .p3claim{font-size:24px;top:40%}
  .p3.v4 .p3flag{font-size:12px!important;padding:3px 10px;margin-top:-44px;background:#FFC93A;color:#4a2a0c;border-color:#050A14}
  .p3.v4 .p3rib{margin:-36px 0 0 0;transform:translateX(-50%) rotate(-5deg);left:50%}
  .p3.v4 .p3col:has(.p3flag) .p3rib{display:none}
  .p3task .tm{margin-left:auto}.p3task .ar{margin-left:4px!important}
  .p3.v4 .p3task .dots{gap:4px}
  .p3.v4 .p3task .dt{aspect-ratio:auto;max-width:none;background:none;border-radius:0;display:flex;flex-direction:column;align-items:center;gap:2px}
  .p3.v4 .p3task .dt .ring{width:100%;max-width:42px;aspect-ratio:1;border-radius:50%;background:conic-gradient(#23912a var(--p),#c9b48c 0);display:grid;place-items:center}
  .p3.v4 .p3task .dt .ic{width:80%;height:80%;border-radius:50%;background:#f6ecd6;display:grid;place-items:center;overflow:hidden}
  .p3.v4 .p3task .dt .ic img{width:76%;height:76%;object-fit:contain}.p3.v4 .p3task .dt .ic .hIco,.p3.v4 .p3task .dt .ic .bIco{width:70%;height:70%}.p3.v4 .p3task .dt .ic em{font-style:normal;color:#e0a01a;font-size:20px}
  .p3.v4 .p3task .dt b{width:auto;height:auto;background:none;font-size:11px;color:#3a2a14}
  .p3.v4 .p3task .dt.rd .ic{background:#7CE07C;box-shadow:0 0 10px #7CE07C}.p3.v4 .p3task .dt.ok .ic{background:#23912a}.p3.v4 .p3task .dt .tk{color:#fff!important;font-size:20px}
  #p3rv{position:fixed;inset:0;z-index:9800;display:none;font-family:'Lilita One',sans-serif;color:#fff;text-align:center}
  #p3rv.show{display:block}
  #p3rv .bg{position:absolute;inset:0;background:center/cover;filter:blur(3px) brightness(.55)}
  #p3rv .gl{position:absolute;left:50%;top:44%;width:150vw;height:150vw;max-width:700px;max-height:700px;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(255,236,170,.75),rgba(255,200,80,.25) 30%,rgba(0,0,0,0) 60%)}
  #p3rv .in{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(max(var(--insT,0px),6px) + 20px) 20px calc(env(safe-area-inset-bottom,0px) + 30px);box-sizing:border-box}
  #p3rv small{font-size:13px;letter-spacing:.12em;color:#FFC93A}
  #p3rv h2{margin:4px 0 0;font-weight:400;font-size:34px;text-shadow:0 3px 0 #050A14;animation:p3rvT .4s ease-out both}
  #p3rv .it{margin:18px 0 6px;height:200px;display:grid;place-items:center;animation:p3rvP .55s cubic-bezier(.2,1.6,.4,1) both,p3rvB 2.2s .6s ease-in-out infinite}
  #p3rv .it img,#p3rv .it canvas{max-height:190px;max-width:240px;filter:drop-shadow(0 10px 10px rgba(0,0,0,.5))}#p3rv .it .bIco{width:170px;height:170px}
  #p3rv .rvPl{display:block;width:220px;height:40px;margin-top:-26px;border-radius:50%;background:radial-gradient(ellipse at 50% 40%,#5a7ac8,#203c80 60%,#0a1a40);border:3px solid #050A14;box-shadow:0 0 30px rgba(255,214,90,.6),inset 0 4px 0 rgba(255,255,255,.25);animation:p3rvT .4s .1s ease-out both}
  #p3rv .it{position:relative;z-index:1}
  #p3rv .am{font-size:44px;text-shadow:0 4px 0 #050A14;animation:p3rvT .4s .25s ease-out both}
  #p3rv .go{margin-top:28px;width:220px;height:62px;border-radius:16px;border:3px solid #050A14;background:linear-gradient(#5fd35f,#23912a);box-shadow:0 5px 0 #050A14;color:#fff;font:24px 'Lilita One'}
  #p3rv .sk{margin-top:12px;background:none;border:0;color:#cfe0ff;font:14px 'Lilita One'}
  #p3rv.isBag .it{height:240px;margin-top:22px;animation:p3rvDrop .6s cubic-bezier(.3,0,.5,1) both,p3rvB 2.4s 1s ease-in-out infinite}
  #p3rv.isBag .it img{max-height:230px;max-width:290px;filter:drop-shadow(0 8px 0 rgba(5,10,20,.55))}
  #p3rv.isBag .rvPl{width:230px;height:30px;margin-top:-30px;border:0;background:radial-gradient(ellipse,rgba(5,10,20,.65),rgba(5,10,20,.25) 55%,rgba(0,0,0,0) 72%);box-shadow:none;animation:p3rvSh .6s cubic-bezier(.3,0,.5,1) both}
  #p3rv.isBag .gl{animation:p3rvGl .5s .45s ease-out both}
  #p3rv .rvTo{display:flex;align-items:center;gap:8px;margin-top:16px;padding:7px 14px 7px 8px;border-radius:999px;border:2.5px solid #050A14;background:linear-gradient(#24427a,#142a52);box-shadow:0 3px 0 #050A14;font-size:15px;letter-spacing:.05em;animation:p3rvT .4s .55s ease-out both}
  #p3rv .rvTo .bIcon{width:30px;height:30px;flex:none}
  #p3rv.fly .in > *:not(.go),#p3rv.fly .gl{opacity:0;transition:opacity .2s}#p3rv.fly .it{visibility:hidden}
  #p3rv.gone{transition:opacity .25s;opacity:0}
  body.rvNav #bottomNav{display:grid!important;z-index:9850;pointer-events:none;animation:rvNavUp .3s cubic-bezier(.2,1.2,.4,1) both}
  @keyframes rvNavUp{0%{transform:translateY(110%)}100%{transform:none}}
  #p3rv.isBag .bg{bottom:0}
  .rvFly{position:fixed;z-index:9900;object-fit:contain;pointer-events:none;filter:drop-shadow(0 6px 6px rgba(0,0,0,.5))}
  .navBtn.rvBump .navTile{animation:rvBump .55s cubic-bezier(.2,1.8,.4,1)}
  @keyframes rvBump{0%{transform:scale(1)}35%{transform:scale(1.28)}100%{transform:scale(1)}}
  @keyframes p3rvDrop{0%{transform:translateY(-150%) scale(.9);opacity:0}55%{transform:translateY(0) scale(1.06,.9);opacity:1}72%{transform:translateY(-14px) scale(.97,1.04)}100%{transform:none}}
  @keyframes p3rvSh{0%{transform:scale(.3);opacity:0}55%{transform:scale(1.1);opacity:1}100%{transform:none}}
  @keyframes p3rvGl{0%{opacity:0;transform:translate(-50%,-50%) scale(.6)}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
  @keyframes p3rvP{0%{transform:scale(.2);opacity:0}100%{transform:scale(1);opacity:1}}
  @keyframes p3rvB{50%{transform:translateY(-8px)}}
  @keyframes p3rvT{0%{transform:translateY(12px);opacity:0}100%{transform:none;opacity:1}}
  .p3.v4 .p3strip i{background:linear-gradient(#9cf06a,#4fc43a 55%,#2f9a26);box-shadow:inset 0 3px 0 rgba(255,255,255,.55),inset 0 -3px 0 rgba(0,0,0,.18),0 0 12px rgba(140,255,110,.7);border-right:3px solid #fff}
  .p3.v4 .p3strip i s{position:absolute;right:-9px;top:50%;width:16px;height:16px;margin-top:-8px;border-radius:50%;background:#fff;box-shadow:0 0 12px 4px rgba(200,255,170,.95)}
  .p3.v4 .p3ball.pop{animation:p3pop .5s cubic-bezier(.2,1.8,.4,1)}@keyframes p3pop{0%{transform:scale(.6)}60%{transform:scale(1.35)}100%{transform:scale(1)}}
  .p3.v4 .p3flag.pop{animation:p3fl .45s ease-out}@keyframes p3fl{50%{transform:translateX(-50%) scale(1.2)}}
  .p3.v4 .evTop{gap:6px}
  .p3rb{position:relative;width:58px;height:50px;border-radius:14px;border:3px solid #050A14;background:linear-gradient(#3a63b0,#1a3878);box-shadow:inset 0 0 0 2px rgba(255,255,255,.18),0 3px 0 #050A14;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 0 3px;color:#fff;font-family:'Lilita One',sans-serif}
  .p3rb img,.p3rb .pki{position:absolute;left:50%;top:-10px;transform:translateX(-50%);width:44px;height:36px;object-fit:contain;filter:drop-shadow(0 2px 0 rgba(0,0,0,.4))}
  .p3rb .pki{display:grid;place-items:center;background:none;border:0}.p3rb .pki .p3cap{position:static;margin:0}.p3rb .pki svg{width:40px;height:28px}
  .p3rb b{display:block!important;position:absolute!important;left:0;right:0;bottom:4px;text-align:center;z-index:2;font-weight:400;font-size:11px!important;line-height:1;color:#fff!important;text-shadow:0 1px 0 #050A14;visibility:visible!important;opacity:1!important}
  .p3rb u{position:absolute;right:-8px;top:-8px;text-decoration:none;background:#e0352b;border:2px solid #050A14;border-radius:8px;font-size:10px;padding:0 4px;color:#fff}.p3rb u.on{background:#23912a}
  .p3rb.lk img{filter:grayscale(.8) brightness(.8)}.p3rb.lk u{background:#5c6578}
  .p3.v4 .p3rw{position:relative}
  .p3.v4 .p3strip{height:62px;margin-top:-31px}
  .p3.v4 .p3ball{width:56px;height:56px;margin:-28px 0 0 -28px;font-size:18px}
  .p3.v4 .p3ball.now{width:64px;height:64px;margin:-32px 0 0 -32px;font-size:21px}
  .p3.v4 .p3c.pt{bottom:calc(50% + 46px)}.p3.v4 .p3c.ft{top:calc(50% + 40px)}
  .p3.v4 .p3flag{margin-top:-52px}
  .p3.v4 .p3rib{margin-top:-44px}
  .p3bg{filter:blur(5px) brightness(.62) saturate(1.15)}
  .p3.v4 .p3road{background:repeating-linear-gradient(90deg,rgba(79,154,58,.8) 0 59px,rgba(90,168,67,.8) 59px 118px)}
  .p3.v4 .p3deal2{margin-top:12px}
  .p3.v4 .p3c.pt{bottom:calc(50% + 62px)}.p3.v4 .p3c.ft{top:calc(50% + 70px)}
  .p3.v4 .p3c.pt .p3card{transform-origin:50% 100%}.p3.v4 .p3c.ft .p3card{transform-origin:50% 0}
  .p3.v4 .p3c.pt.nx .p3card{animation:p3bU 1.6s ease-in-out infinite}.p3.v4 .p3c.ft.nx .p3card{animation:p3bD 1.6s ease-in-out infinite}
  @keyframes p3bU{0%,100%{transform:scale(1.06)}50%{transform:scale(1.06) translateY(-4px)}}
  @keyframes p3bD{0%,100%{transform:scale(1.06)}50%{transform:scale(1.06) translateY(4px)}}
  .p3.v4 .p3card{height:104px;overflow:visible;justify-content:flex-end}
  .p3.v4 .p3card .ar{position:absolute;left:0;right:0;top:-34px;height:96px;display:flex;align-items:flex-end;justify-content:center;flex:none}
  .p3.v4 .p3card .ar img,.p3.v4 .p3card .ar canvas{max-height:92px!important;max-width:100px!important;filter:drop-shadow(0 4px 0 rgba(0,0,0,.35))}
  .p3.v4 .p3card .ar .bIco{width:84px!important;height:84px!important}
  .p3.v4 .p3card .nm{margin:0 0 16px;position:relative;z-index:2}
  .p3.v4 .p3claim{top:58%}
  .p3.v4 .p3tick{z-index:3}
  .p3.v4 .p3cap{z-index:4}
  .p3.v4 .p3flag{margin-top:-58px}
  .p3.v4 .p3card .ar.bg{top:-50px;height:110px;left:-12px;right:-12px}
  .p3.v4 .p3card .ar.bg img{max-height:96px!important;max-width:128px!important;width:128px;object-fit:contain}
  .p3.v4 .p3c[data-p3rw]{cursor:pointer}
  .p3.v4 .p3c.ms .p3card{width:112px;margin:0 -3px;border-color:#5a3300;background:linear-gradient(115deg,rgba(255,255,255,0) 25%,rgba(255,255,255,.75) 38%,rgba(255,255,255,0) 50%) 0 0/250% 100%,linear-gradient(#fff1a8,#f5c030 45%,#d48a10)!important;animation:p3shine 2.8s linear infinite;box-shadow:inset 0 3px 0 rgba(255,255,255,.7),inset 0 -14px 0 #b06a08,0 6px 0 #6a3c00,0 8px 0 #050A14,0 0 0 3px #fff3b0,0 0 22px 4px rgba(255,214,90,.85)!important}
  .p3.v4 .p3c.ms.got .p3card{animation:none}
  @keyframes p3shine{0%{background-position:150% 0,0 0}100%{background-position:-100% 0,0 0}}
  .p3pin{position:absolute;right:6px;top:50%;transform:translateY(-50%);z-index:8;width:64px;height:70px;border-radius:14px;border:3px solid #050A14;background:linear-gradient(#fff,#dfe6f2);box-shadow:0 4px 0 #050A14,0 0 14px rgba(255,214,90,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:0;transition:opacity .2s,transform .2s}
  .p3pin img{width:56px;height:42px;object-fit:contain}.p3pin b{font:400 10px 'Lilita One',sans-serif;color:#14284a}
  .p3pin.hid{opacity:0;pointer-events:none;transform:translateY(-50%) scale(.7)}
  #p3pop .tg{display:inline-block;font-size:12px;border-radius:8px;padding:2px 9px;border:2px solid #050A14;margin-bottom:2px}#p3pop .tg.p{background:#FFC93A;color:#4a2a0c}#p3pop .tg.f{background:#3a6ad0}
  #p3pop .rwA{height:150px;display:grid;place-items:center;margin:4px 0 8px}#p3pop .rwA img,#p3pop .rwA canvas{max-height:140px;max-width:200px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.45))}#p3pop .rwA .bIco{width:120px;height:120px}
  #p3pop .rwA.kt{height:200px}#p3pop .rwA.kt canvas{height:190px!important;width:auto!important;max-height:none}
  #p3pop .fx{display:flex;gap:6px;margin-bottom:10px}#p3pop .fx span{flex:1;border-radius:10px;background:rgba(0,0,0,.3);padding:5px 2px;font-size:15px}#p3pop .fx span{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px 6px}#p3pop .fx .hIco{width:40px;height:40px;filter:drop-shadow(0 2px 0 rgba(0,0,0,.4))}#p3pop .fx small{display:block;font-size:10px;color:#9fb3e0}
  #p3pop .st{margin:2px 0 10px;font-size:13px;color:#cfe0ff}#p3pop .st.ok{color:#7CE07C}#p3pop .st.pr{color:#FFC93A}`;
  document.head.appendChild(st);

  const P = () => GAME_CONFIG.season.pass;
  const art = r => { try { if (r.pack) return `<img alt="" src="${r.img}">`; if (r.sticker) return `<img alt="" src="${r.img || ''}">`; if (r.cos) return `<canvas class="kitCrop" data-kitcrop="${r.kind === 'trim' ? 'trim' : 'shirt'}" data-shirt="${'pass' + passSeasonKey().replace('-', '')}"></canvas>`; return t3RewardArt(r); } catch (e) { return ''; } };
  const label = r => r.pack ? (r.pack > 1 ? `${r.pack} STICKER PACKS` : 'STICKER PACK') : r.sticker ? 'GOLD STICKER' : r.cos ? (r.kind === 'trim' ? 'GOLD TRIM' : 'MONTH KIT') : r.bag ? `${bagNm(r.bag)} BAG` : r.gems ? `${r.gems} GEMS` : r.coins ? `${r.coins.toLocaleString()} COINS` : r.booster ? `×${r.boosterCount || 1} ${BOOSTER_INFO[r.booster] ? BOOSTER_INFO[r.booster].short : 'BOOST'}` : '';
  const matchesTo = () => { const p = passState(), c = P(), t = passTier(); if (t >= c.tiers) return 0; const need = (t + 1) * c.xpPerTier - p.xp; return Math.max(1, Math.round(need / ((c.xp.match + c.xp.win * 0.5) || 20))); };
  const W = 118, X0 = 68;
  function card(tier, prem, p, t, nxTier) {
    const r = passReward(tier, prem), list = prem ? p.claimedPrem : p.claimedFree, got = list.includes(tier), reached = tier <= t;
    const locked = prem && (!p.premium || (r.plus && !p.plus)), can = reached && !got && !locked;
    const ms = prem && (r.milestone || tier === P().tiers);
    return `<div class="p3c ${prem ? 'pt' : 'ft'}${got ? ' got' : ''}${can ? ' can' : ''}${ms ? ' ms' : ''}${tier === nxTier && !got ? ' nx' : ''}"${can ? ` data-pass="${tier}:${prem ? 1 : 0}"` : ` data-p3rw="${tier}:${prem ? 1 : 0}"`}>
      <div class="p3card"><span class="ar${r.bag ? ' bg' : ''}">${art(r)}</span><b class="nm">${label(r)}</b>${got ? '<i class="p3tick">✓</i>' : ''}${can ? '<i class="p3claim">CLAIM!</i>' : ''}${prem && !got && locked ? CAP : ''}</div></div>`;
  }
  const bankCoins = () => { const c = P(), p = passState(); return Math.min(5000, Math.floor(Math.max(0, p.xp - c.tiers * c.xpPerTier) / 100) * 100) - (p.bankTaken || 0); };
  function render() {
    const sh = document.querySelector('#passPanel .sheet'); if (!sh) return; const pp = document.getElementById('passPanel'); pp.classList.add('fs', 'p3'); pp.classList.remove('ps-road', 'ps-ball', 'ps-book');
    const c = P(), p = passState(), t = passTier(), m = _nowDate().getMonth(), fin = passReward(c.tiers, true), nxTier = Math.min(c.tiers, t + 1);
    let seen = p.seenXp == null || p.seenXp > p.xp || window._p3keep != null ? p.xp : p.seenXp; const seenT = Math.min(c.tiers, Math.floor(seen / c.xpPerTier));
    let cols = '', canN = 0;
    for (let i = 1; i <= c.tiers; i++) { const x = X0 + (i - 1) * W, ms = passReward(i, true).milestone || i === c.tiers;
      cols += `<div class="p3col" style="left:${x}px">${card(i, true, p, t, nxTier)}${ms ? '<span class="p3rib">BIG MOMENT</span>' : ''}<span data-b="${i}" class="p3ball${i <= seenT ? ' on' : ''}${i === nxTier && t < c.tiers ? ' now' : ''}">${i}</span>${card(i, false, p, t, nxTier)}</div>`;
      if (i <= t) { if (!p.claimedFree.includes(i)) canN++; const pr = passReward(i, true); if (p.premium && !p.claimedPrem.includes(i) && !(pr.plus && !p.plus)) canN++; } }
    const laneW = X0 + c.tiers * W + 40;
    const posOf = xp => { const tt = Math.min(c.tiers, Math.floor(xp / c.xpPerTier)); if (tt >= c.tiers) return laneW; const f = (xp - tt * c.xpPerTier) / c.xpPerTier; return tt ? X0 + (tt - 1) * W + f * W : 14 + f * (X0 - 14); };
    const inOf = xp => Math.min(c.tiers, Math.floor(xp / c.xpPerTier)) >= c.tiers ? c.xpPerTier : Math.round(xp % c.xpPerTier);
    const fillW = posOf(seen), inTier = inOf(seen);
    const days = passDaysLeft();
    const deal = p.premium ? '' : `<button class="p3deal2" data-p3pop="buy">${CAP}<span class="tx"><b>PREMIUM PASS</b><small>${PASS_MONTH_NAMES[m].slice(0, 3)} kit · platinum bag · 600 gems</small></span><span class="pr">${storePrice('pass_premium', c.premium)}</span></button>`;
    // tasks: this week's missions as dots
    let tasks = []; try { const ms = missionsState(); tasks = [...ms.weekly.map(x => ({ x, d: _mDef(x.id), xp: c.xp.weeklyMission })), ...ms.daily.map(x => ({ x, d: _mDef(x.id), xp: c.xp.dailyMission }))].filter(o => o.d); } catch (e) {}
    const tDone = tasks.filter(o => o.x.claimed).length, tReady = tasks.filter(o => !o.x.claimed && o.x.p >= o.d.goal).length;
    const dots = tasks.map(o => `<span class="dt${o.x.claimed ? ' ok' : o.x.p >= o.d.goal ? ' rd' : ''}" style="--p:${Math.round(Math.min(1, o.x.p / o.d.goal) * 100)}%"><span class="ring"><span class="ic">${o.x.claimed ? '<em class="tk">✓</em>' : taskIco(o.d.ev)}</span></span><b>+${o.xp}</b></span>`).join('');
    let wkLeft = 7; try { wkLeft = passDaysLeftWeek(); } catch (e) {}
    sh.innerHTML = `<div class="p3bg" style="background-image:url(${bgArt()})"></div><div class="p3 v4"><div class="evTop"><button class="evBack" id="passClose" aria-label="Back"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <span class="evTitle">FLICKY PASS<small>⏱ ${days} DAY${days === 1 ? '' : 'S'} LEFT</small></span>
        ${p.premium ? `<button class="p3rb" data-p3pop="perks"><i class="pki">${CAP}</i><b>PERKS</b><u class="on">4/4</u></button>` : ''}<button class="p3rb${t >= c.tiers ? '' : ' lk'}" data-p3pop="bank"><img alt="" src="${REWARD_HEAP_ART.coins_m || REWARD_HEAP_ART.coins_s}"><b>BANK</b>${t >= c.tiers ? `<u>${bankCoins().toLocaleString()}</u>` : `<u>T${c.tiers}</u>`}</button></div>
      ${deal}
      <div class="p3rw"><div class="p3road"><div class="p3lane" style="width:${laneW}px;--gb:${GB}"><div class="p3strip"><i style="width:${fillW}px"><s></s></i></div>${cols}${t < c.tiers ? `<span class="p3flag" style="left:${fillW}px">${inTier}/${c.xpPerTier} XP</span>` : ''}<div class="p3end" style="left:${X0 + c.tiers * W - 30}px"><img alt="" src="${CHEST_IMG_SRC[fin.bag]}"></div></div></div><button class="p3pin" data-p3pin><img alt="" src="${CHEST_IMG_SRC[fin.bag]}"><b>TIER ${c.tiers}</b></button></div>
      <button class="p3task" data-p3pop="tasks"><span class="hd">PASS TASKS <em>${tDone}/${tasks.length}</em>${tReady ? `<em class="rd">${tReady} READY</em>` : ''}<em class="tm">⏱ ${wkLeft}D</em><span class="ar">›</span></span><span class="dots">${dots}</span></button></div>`;
    const road = sh.querySelector('.p3road');
    const pin = sh.querySelector('.p3pin'); const pinChk = () => { if (pin) pin.classList.toggle('hid', road.scrollLeft + road.clientWidth > laneW - 160); }; road.addEventListener('scroll', pinChk, { passive: true }); setTimeout(pinChk, 60);
    const anim = p.xp > seen;
    requestAnimationFrame(() => { const x = X0 + (nxTier - 1) * W; road.scrollLeft = window._p3keep != null ? window._p3keep : Math.max(0, (anim ? posOf(seen) : x) - W * 1.55); window._p3keep = null;
      if (!anim) { if (p.seenXp !== p.xp) { p.seenXp = p.xp; SAVE.save(); } return; }
      const fi = sh.querySelector('.p3strip i'), fl = sh.querySelector('.p3flag'), from = seen, to = p.xp, dur = Math.min(2600, 900 + (to - from) * 1.2), t0 = performance.now(); let lastT = seenT;
      p.seenXp = to; SAVE.save();
      const step = now => { if (!fi.isConnected) return; const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3), cur = from + (to - from) * e, w = posOf(cur);
        fi.style.width = w + 'px'; if (fl) { fl.style.left = w + 'px'; fl.textContent = `${inOf(cur)}/${c.xpPerTier} XP`; }
        const ct = Math.min(c.tiers, Math.floor(cur / c.xpPerTier)); while (lastT < ct) { lastT++; const b = sh.querySelector(`.p3ball[data-b="${lastT}"]`); if (b) { b.classList.add('on', 'pop'); try { playUiTap(); } catch (er) {} } }
        road.scrollLeft = Math.max(road.scrollLeft, w - road.clientWidth * 0.6);
        if (k < 1) requestAnimationFrame(step); else { fi.classList.add('done'); if (fl) fl.classList.add('pop'); } };
      setTimeout(() => requestAnimationFrame(step), 450); });
    try { updatePassBtn(); } catch (e) {}
  }
  // pop-ups (✕ top right)
  const pop = document.createElement('div'); pop.id = 'p3pop'; document.body.appendChild(pop);
  function openPop(kind) { const c = P(), p = passState(), m = _nowDate().getMonth(), fin = passReward(c.tiers, true); let h = '';
    const im = u => `<img alt="" src="${u}">`, perks = [[im(REWARD_HEAP_ART.coins_s), '+10% COINS', 'on every match'], [im(CHEST_IMG_SRC.silver) + '<u>⏱</u>', 'BAGS 20% FASTER', 'every bag you open'], [im('assets/ui/icon_duel.webp'), '+1 FREE DUEL', 'every day'], [im(CHEST_IMG_SRC.bronze) + '<u>+1</u>', '+1 BAG SLOT', 'hold one more bag']];
    if (kind === 'perks') h = `<h3>PERKS</h3><p>${p.premium ? 'All four are on for this season.' : 'Unlock premium to switch all four on.'}</p><div class="pk">${perks.map(k => `<div class="k${p.premium ? ' on' : ''}"><i>${k[0]}</i><b>${k[1]}</b><small>${k[2]}</small>${p.premium ? '<em>✓</em>' : CAP}</div>`).join('')}</div>${p.premium ? '' : `<button class="g" data-buypass="prem">UNLOCK · ${storePrice('pass_premium', c.premium)}</button>`}`;
    if (kind === 'bank' && passTier() < c.tiers) { h = `<h3>SEASON BANK</h3><img class="bk" alt="" src="${REWARD_HEAP_ART.coins_m || REWARD_HEAP_ART.coins_s}"><div class="big">UNLOCKS AT TIER ${c.tiers}</div><p>Finish the road, then every 100 XP you earn adds 100 coins here, up to 5,000.${p.premium ? '' : ' Premium players collect it.'}</p><button class="g" data-p3x>OK</button>`; }
    else if (kind === 'bank') { const b = bankCoins(); h = `<h3>SEASON BANK</h3><img class="bk" alt="" src="${REWARD_HEAP_ART.coins_m || REWARD_HEAP_ART.coins_s}"><div class="big">${b.toLocaleString()} <small>/ 5,000</small></div><p>Finish the road, then every 100 XP adds 100 coins here.${p.premium ? '' : ' Premium players collect it.'}</p>${p.premium ? `<button class="g" data-p3bank ${b > 0 ? '' : 'disabled'}>COLLECT</button>` : `<button class="g" data-buypass="prem">UNLOCK · ${storePrice('pass_premium', c.premium)}</button>`}`; }
    if (kind === 'buy') { let earned = 0; for (let i = 1; i <= passTier(); i++) if (!passReward(i, true).plus) earned++;
      h = `<h3>PREMIUM PASS</h3><p>${PASS_MONTH_NAMES[m]} · ${passDaysLeft()} day${passDaysLeft() === 1 ? '' : 's'} left</p><div class="by"><span><canvas id="p3kit" width="10" height="10"></canvas>${PASS_MONTH_NAMES[m].slice(0, 3)} KIT</span><span><img alt="" src="${CHEST_IMG_SRC[fin.bag]}">${bagNm(fin.bag)} BAG</span><span><img alt="" src="${REWARD_HEAP_ART.gems_m || REWARD_HEAP_ART.gems_s}">600 GEMS</span></div>
        <div class="pk sm">${perks.map(k => `<div class="k"><i>${k[0]}</i><b>${k[1]}</b></div>`).join('')}</div>${earned ? `<div class="ea">${earned} premium reward${earned === 1 ? '' : 's'} already earned — you get them straight away</div>` : ''}
        <button class="g" data-buypass="prem">UNLOCK · ${storePrice('pass_premium', c.premium)}</button><button class="l" data-buypass="plus">or Pass+ · jump 10 tiers + gold trim · ${storePrice('pass_plus', c.plus)} ›</button>`; }
    if (kind === 'tasks') { let rows = ''; try { const ms = missionsState(); const L = (arr, xp, tag) => arr.map(x => { const d = _mDef(x.id); if (!d) return ''; const done = x.p >= d.goal;
        return `<div class="tr${x.claimed ? ' ok' : ''}"><span class="tg">${tag}</span><span class="tt">${d.text}<i><u style="width:${Math.round(Math.min(1, x.p / d.goal) * 100)}%"></u></i><small>${Math.min(x.p, d.goal)}/${d.goal}</small></span>${x.claimed ? '<em>✓</em>' : done ? `<button data-p3mis="${x.id}">+${xp} XP</button>` : `<b>+${xp} XP</b>`}</div>`; }).join('');
        rows = L(ms.weekly, c.xp.weeklyMission, 'WEEK') + L(ms.daily, c.xp.dailyMission, 'TODAY'); } catch (e) {}
      h = `<h3>PASS TASKS</h3><p>Finish tasks to move up the road. Matches earn XP too: +${c.xp.match}, or +${c.xp.match + c.xp.win} for a win.</p><div class="tl">${rows}</div>`; }
    if (kind === 'rw') { const [tier, pr] = String(arguments[1]).split(':').map(Number), r = passReward(tier, !!pr), cur = passTier(), got = (pr ? p.claimedPrem : p.claimedFree).includes(tier);
      let body = '';
      if (r.bag) { const ct = CHEST_TYPES[r.bag]; body = `<div class="fx"><span><i class="hIco hi-kit"></i>${ct.cards.min}–${ct.cards.max}<small>KIT CARDS</small></span><span><i class="hIco hi-coin"></i>${ct.coins.min}–${ct.coins.max}<small>COINS</small></span><span><i class="hIco hi-gem"></i>${ct.gems.min}–${ct.gems.max}<small>GEMS</small></span></div>`; }
      else if (r.cos) body = `<p>${r.kind === 'trim' ? 'Gold trim for this month\'s kit.' : 'This month\'s Pass kit, only available this season.'}</p>`;
      else if (r.pack) body = `<p>${r.pack > 1 ? r.pack + ' sticker packs' : 'A sticker pack'} for your album · 5 stickers each.</p>`;
      else if (r.sticker) body = '<p>A gold sticker for your album.</p>';
      else if (r.booster) { const bi = BOOSTER_INFO[r.booster]; body = `<p>${bi ? bi.desc : 'A random booster'} · use it before a match.</p>`; }
      else if (r.gems) body = '<p>Spend gems in the shop on bags, sticker packs and more.</p>';
      else if (r.coins) body = '<p>Spend coins upgrading your kit.</p>';
      const st = got ? '<div class="st ok">✓ CLAIMED</div>' : tier > cur ? `<div class="st">REACH TIER ${tier} TO EARN</div>` : pr && !p.premium ? '<div class="st pr">EARNED · UNLOCK PREMIUM TO CLAIM</div>' : '';
      h = `<div class="tg ${pr ? 'p' : 'f'}">${pr ? '★ PREMIUM' : 'FREE'} · TIER ${tier}</div><h3>${label(r)}</h3><div class="rwA${r.cos ? ' kt' : ''}">${r.cos ? '<canvas id="p3kit2" width="10" height="10"></canvas>' : art(r)}</div>${body}${st}${pr && !p.premium ? `<button class="g" data-p3pop2="buy">UNLOCK PREMIUM · ${storePrice('pass_premium', c.premium)}</button>` : ''}`; }
    pop.innerHTML = `<div class="c k-${kind}"><button class="x" data-p3x aria-label="Close">✕</button>${h}</div>`; pop.classList.add('show');
    try { ['#p3kit', '#p3kit2'].forEach(q => { const kc = pop.querySelector(q); if (kc) paintPlayerTo(kc, Object.assign({}, curLook(), { shirt: 'pass' + passSeasonKey().replace('-', '') })); }); } catch (e) {}
    try { pop.querySelectorAll('canvas[data-kitcrop]').forEach(paintKitCrop); } catch (e) {}
    try { playUiTap(); } catch (e) {} }
  window.p3OpenPop = openPop;
  pop.addEventListener('click', e => { const t = e.target;
    if (t === pop || t.closest('[data-p3x]')) { pop.classList.remove('show'); return; }
    if (t.closest('[data-buypass]')) { pop.classList.remove('show'); return; }
    const p2 = t.closest('[data-p3pop2]'); if (p2) { openPop(p2.dataset.p3pop2); return; }
    const mi = t.closest('[data-p3mis]'); if (mi) { const l = claimMission(mi.dataset.p3mis); if (l) showMessage('+ PASS XP', '#7CE07C', 1600); render(); openPop('tasks'); return; }
    if (t.closest('[data-p3bank]')) { const b = bankCoins(); if (b > 0) { const p = passState(); p.bankTaken = (p.bankTaken || 0) + b; grantReward({ coins: b }); SAVE.save(); showMessage('+ ' + b + ' COINS', '#FFC93A', 2000); } pop.classList.remove('show'); render(); return; } });
  // full-screen reward reveal (soft glow, no rays)
  const rv = document.createElement('div'); rv.id = 'p3rv'; document.body.appendChild(rv);
  let rq = [], ri = 0;
  function showRv() { const r = rq[ri]; if (!r) { rv.classList.remove('show'); setTimeout(() => { if (!rv.classList.contains('show') || rv.classList.contains('fly')) document.body.classList.remove('rvNav'); }, 400); if (rvDone) { const d = rvDone; rvDone = null; d(); } return; }
    const big = r.gems || r.coins ? (r.gems ? `${r.gems.toLocaleString()}` : `${r.coins.toLocaleString()}`) : r.boosterCount ? `×${r.boosterCount}` : '';
    rv.innerHTML = `<div class="bg" style="background-image:url(${rvBg || bgArt()})"></div><div class="gl"></div><div class="in"><small>${rvHead ? rvHead + (rq.length > 1 ? ` · ${ri + 1} OF ${rq.length}` : '') : rq.length > 1 ? `REWARD ${ri + 1} OF ${rq.length}` : 'FLICKY PASS'}</small><h2>${label(r).replace(/^[\d,]+ |^×\d+ /, '')}</h2><div class="it">${art(r)}</div><span class="rvPl"></span>${big ? `<div class="am">${big}</div>` : ''}
      <button class="go">${ri < rq.length - 1 ? 'NEXT' : 'CONTINUE'}</button>${rq.length > 2 && ri < rq.length - 1 ? '<button class="sk">Skip all</button>' : ''}</div>`;
    try { rv.querySelectorAll('canvas[data-kitcrop]').forEach(paintKitCrop); } catch (e) {}
    rv.classList.toggle('isBag', !!r.bag); document.body.classList.remove('rvNav'); rv.classList.remove('show', 'fly', 'gone'); void rv.offsetWidth; rv.classList.add('show'); try { playAchievementChime(); } catch (e) {} if (r.bag) setTimeout(() => { try { hapticBig(); } catch (e) {} }, 380); }
  let rvHead = '', rvBg = '', rvDone = null;
  function reveal(list, head, bg, done) { rq = list.filter(Boolean); ri = 0; rvHead = head || ''; rvBg = bg || ''; rvDone = done || null; showRv(); }
  rv.addEventListener('click', e => { if (e.target.closest('.sk')) { rv.classList.remove('show'); document.body.classList.remove('rvNav'); if (rvDone) { const d = rvDone; rvDone = null; d(); } return; } if (e.target.closest('.go')) { if (rv.classList.contains('fly')) return; const r = rq[ri]; if (r && r.bag && flyToBags(() => { ri++; showRv(); })) return; ri++; showRv(); } });
  // Dec 7 (Joe): "it wasn't obvious where it went" - the bag shrinks into the BAGS button, which bumps
  function flyToBags(next) { try { const im = rv.querySelector('.it img'), nb = document.getElementById('chestsMenuBtn'); if (!im || !nb) return false;
      const wasNav = document.body.classList.contains('rvNav'); document.body.classList.add('rvNav'); const a = im.getBoundingClientRect(), nt = nb.querySelector('.navTile') || nb, b0 = nt.getBoundingClientRect(), nav = document.getElementById('bottomNav'), b = { left: b0.left, width: b0.width, height: b0.height, top: b0.top - (nav ? nav.getBoundingClientRect().top - (innerHeight - nav.offsetHeight) : 0) }; if (!wasNav) document.body.classList.remove('rvNav'); if (!b.width) return false;
      const f = im.cloneNode(); f.className = 'rvFly'; Object.assign(f.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' }); document.body.appendChild(f);
      rv.classList.add('fly'); document.body.classList.add('rvNav'); try { playUiTap(); } catch (e) {}   /* Dec 7 (Joe): on Continue the menu bar pops up and the bag drops into BAGS */
      const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2), k = Math.max(.12, b.width / a.width * .8);
      f.animate([{ transform: 'none' }, { transform: `translate(${dx * .35}px,${dy * .2 - 60}px) scale(.7) rotate(-8deg)`, offset: .4 }, { transform: `translate(${dx}px,${dy}px) scale(${k}) rotate(6deg)`, opacity: 1 }],
        { duration: 620, delay: 180, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'both' }).onfinish = () => { f.remove(); rv.classList.add('gone'); setTimeout(() => { next(); if (!rv.classList.contains('show') || !rv.classList.contains('isBag')) document.body.classList.remove('rvNav'); }, 260);
        nb.classList.remove('rvBump'); void nb.offsetWidth; nb.classList.add('rvBump'); try { hapticTap(); playUiTap(); } catch (e) {} setTimeout(() => nb.classList.remove('rvBump'), 600); };
      return true; } catch (e) { return false; } }
  window.p3Reveal = reveal;
  const bgArt = () => { let n = 1; try { n = Math.max(1, Math.min(20, currentLeagueIdx() + 1)); } catch (e) {} return `assets/ui/leagues/lg_${n}_tall.webp`; };
  const TASK_ICO = { six: 'ball', four: 'ball', boundary: 'ball', nets_ball: 'ball', perfect: 'ball', win: 'trophy', win_clean: 'trophy', win_spare: 'trophy', streak3: 'trophy', play: 'duel', runs: 'bat', runs30: 'bat', runs50: 'bat', upgrade: 'kit', bag: 'bag', booster: 'boost', star: 'star' };
  const taskIco = ev => { const k = TASK_ICO[ev] || 'ball';
    return k === 'ball' ? `<img alt="" src="${BALL}">` : k === 'trophy' ? '<img alt="" src="assets/inline/7cae0f596ea0.webp">' : k === 'duel' || k === 'bat' ? '<img alt="" src="assets/ui/icon_duel.webp">' : k === 'kit' ? '<img alt="" src="assets/inline/aec7d945b01b.webp">' : k === 'bag' ? `<img alt="" src="${CHEST_IMG_SRC.bronze}">` : k === 'boost' ? '<i class="bIco bo-power_bat"></i>' : '<em>★</em>'; };
  window.renderPassV3 = render;
  const _rp = window.renderPass; window.renderPass = function () { if (window.PASS_V3 === false) return _rp.apply(this, arguments); return render(); };
  document.addEventListener('click', e => { const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const cp = t.closest('#passPanel.p3 [data-pass]'); if (cp) { e.stopImmediatePropagation(); const road = document.querySelector('#passPanel .p3road'); window._p3keep = road ? road.scrollLeft : null;
      const [tier, prem] = cp.dataset.pass.split(':').map(Number), r = passReward(tier, !!prem); if (claimPassTier(tier, !!prem)) { try { hapticBig(); } catch (er) {} reveal([r]); } render(); return; }
    const pq = t.closest('#passPanel [data-p3pop]'); if (pq) { e.stopImmediatePropagation(); openPop(pq.dataset.p3pop); return; }
    const rw = t.closest('#passPanel [data-p3rw]'); if (rw) { e.stopImmediatePropagation(); openPop('rw', rw.dataset.p3rw); return; }
    if (t.closest('#passPanel [data-p3pin]')) { e.stopImmediatePropagation(); const road = document.querySelector('#passPanel .p3road'); if (road) road.scrollTo({ left: road.scrollWidth, behavior: 'smooth' }); return; }
  }, true);

  // tier-up pop-up after a match
  const tu = document.createElement('div'); tu.id = 'p3tu'; document.body.appendChild(tu);
  let lastTier = null;
  function showTierUp(tier) { const p = passState(), fr = passReward(tier, false), pr = passReward(tier, true), nx = tier < P().tiers ? passReward(tier + 1, true) : null;
    tu.innerHTML = `<div class="c"><small>FLICKY PASS</small><h2>TIER ${tier}!</h2><div class="r"><div class="t f">${art(fr)}<b>${label(fr)}</b><span>FREE</span></div><div class="t p">${art(pr)}<b>${label(pr)}</b><span>PREMIUM</span>${p.premium ? '' : CAP}</div></div>
      ${nx ? `<div class="n">Next: <b>${label(nx)}</b> at tier ${tier + 1} · about ${matchesTo()} matches</div>` : ''}
      <button class="g" data-p3tuclaim>${p.premium ? 'CLAIM BOTH' : `CLAIM ${label(fr)}`}</button>${p.premium ? '' : '<button class="l" data-p3tuopen>Unlock premium to get both ›</button>'}</div>`;
    tu.classList.add('show'); try { playAchievementChime(); } catch (e) {}
    tu.querySelector('[data-p3tuclaim]').onclick = () => { claimPassTier(tier, false); if (p.premium) claimPassTier(tier, true); tu.classList.remove('show'); try { playUiTap(); } catch (e) {} };
    const o = tu.querySelector('[data-p3tuopen]'); if (o) o.onclick = () => { tu.classList.remove('show'); render(); document.getElementById('passPanel').classList.add('show'); }; }
  const _add = window.addPassXP; if (typeof _add === 'function') window.addPassXP = function () { const b = passTier(); const r = _add.apply(this, arguments); const a = passTier(); if (a > b) window._p3tierUp = a; return r; };
  flickyPulse(() => { try { const tier = window._p3tierUp; if (!tier) return; const ov = document.getElementById('overlay'); if (!ov || ov.classList.contains('hidden') || typeof state !== 'undefined' && state === 'playing') return;
      if (document.querySelector('#resultScreen.show, #duelRes.show, #netsEnd.show, #ooRes.show, .v2o.show')) return; window._p3tierUp = null; showTierUp(tier); } catch (e) {} }, 1500);
  window.p3ShowTierUp = showTierUp;
})();

// ── Home PASS tile (Nov 30, Joe): 4th tile on the left rail · mini XP bar, green CLAIM tag when rewards are ready
(function homePassTile() {
  const st = document.createElement('style'); st.textContent = `
  #hv2L .hv2b.kit{display:none!important}
  .hv2b.pass .ic{background:radial-gradient(circle at 50% 35%,#ffe7a0,#f0a21a 70%)!important;display:grid;place-items:center;overflow:visible}
  .hv2b.pass .ic svg,.hv2b.pass .ic .pcap{width:50px;height:41px;margin-top:-6px;object-fit:contain;filter:drop-shadow(0 2px 0 rgba(0,0,0,.35))}
  .hv2b.pass .xb{position:absolute;left:5px;right:5px;bottom:5px;height:7px;border-radius:4px;background:rgba(5,10,20,.65);overflow:hidden}
  .hv2b.pass .xb i{display:block;height:100%;background:linear-gradient(#9cf06a,#2f9a26)}`;
  document.head.appendChild(st);
  const CAPS = '<img class="pcap" alt="" src="assets/ui/pass/cap.webp">';   // Dec 8 (Joe): use the Pass's own golden cap art, not the old drawn one
  function add() { const L = document.getElementById('hv2L'); if (!L) return setTimeout(add, 500); if (L.querySelector('.pass')) return;
    const b = document.createElement('button'); b.className = 'hv2b pass'; b.innerHTML = `<span class="ic">${CAPS}<span class="xb"><i></i></span><span class="tg"></span></span>PASS`; L.appendChild(b);
    b.addEventListener('click', () => { try { hapticTap(); } catch (e) {} try { renderPass(); document.getElementById('passPanel').classList.add('show'); } catch (e) {} });
    const upd = () => { try { if (typeof featureOn === 'function' && !featureOn('pass')) { b.style.display = 'none'; return; } b.style.display = '';
      const c = GAME_CONFIG.season.pass, p = passState(), t = passTier(), f = t >= c.tiers ? 1 : (p.xp - t * c.xpPerTier) / c.xpPerTier, n = passClaimable();
      b.querySelector('.xb i').style.width = Math.round(f * 100) + '%'; const tg = b.querySelector('.tg'); tg.textContent = n ? 'CLAIM' : 'T' + t; tg.classList.toggle('g', !!n); } catch (e) {} };
    upd(); flickyPulse(upd, 2000); }
  add();
})();

// ── Tournament + Endless results (Nov 30, Joe): proper card · your player + score · rank in your group of 100 · next prize bar ·
// the five players around you · Endless bags as pictures · Play again shows its cost · "<" back · small PRACTICE tag while offline.
(function modeResV22() {
  const st = document.createElement('style'); st.textContent = `
  #meRes{position:fixed;inset:0;z-index:9400;display:none;font-family:'Lilita One',sans-serif;color:#fff;overflow:hidden}
  #meRes.show{display:block}
  #meRes .bg{position:absolute;inset:0;background:center/cover no-repeat;filter:blur(4px) brightness(.5);transform:scale(1.06)}
  #meRes .sh{position:absolute;inset:0;background:linear-gradient(rgba(1,22,44,.1),rgba(1,22,44,.55) 40%,#01162C 72%)}
  #meRes .in{position:relative;height:100%;display:flex;flex-direction:column;padding:calc(max(var(--insT,0px),6px) + 14px) 14px calc(env(safe-area-inset-bottom,0px) + 12px);box-sizing:border-box}
  #meRes .top{display:flex;align-items:center;gap:10px;min-height:44px}
  #meRes .top .evBack{flex:none}
  #meRes .rib{flex:1;text-align:center}#meRes .meSh{flex:none;width:44px;height:44px;border-radius:50%;border:3px solid #050A14;background:linear-gradient(#3a63b0,#1a3878);box-shadow:0 3px 0 #050A14;display:grid;place-items:center}
  #meRes .rib b{display:inline-block;font-weight:400;font-size:19px;padding:5px 18px;border-radius:10px;border:3px solid #050A14;background:linear-gradient(#ffe08a,#f0a21a);color:#4a2a0c;box-shadow:0 4px 0 #050A14;transform:rotate(-1.5deg)}
  #meRes .rib.e b{background:linear-gradient(#ffb0ec,#d04ab0);color:#fff;text-shadow:0 2px 0 #5a0a48}
  #meRes .prc{display:block;margin-top:6px;font-size:10px;letter-spacing:.1em;color:#9fb3e0}
  #meRes .hero{position:relative;display:flex;align-items:flex-end;height:210px;margin-top:6px}
  #meRes .hero canvas{height:220px;width:auto;filter:drop-shadow(0 10px 10px rgba(0,0,0,.5));margin-left:-6px}
  #meRes .sc{flex:1;text-align:center;padding-bottom:26px}
  #meRes .sc .n{font-size:72px;line-height:.9;text-shadow:0 5px 0 #050A14}
  #meRes .sc .u{font-size:20px;color:#cfe0ff}
  #meRes .sc .nb{display:inline-block;margin-top:8px;padding:2px 10px;border-radius:9px;background:#23912a;border:2px solid #050A14;font-size:13px}
  #meRes .sc .bs{display:block;margin-top:6px;font-size:13px;color:#9fb3e0}#meRes .sc .nb.at{background:linear-gradient(#ffe08a,#f0a21a);color:#4a2a0c}
  #meRes .rk{margin-top:6px;text-align:center;font-size:24px}#meRes .rk em{font-style:normal;color:#FFC93A}#meRes .rk small{display:block;font-size:12px;color:#9fb3e0;margin-top:2px}
  #meRes .nx{margin:10px 0 0;padding:9px 12px;border-radius:14px;background:rgba(10,24,52,.85);border:2px solid #050A14}
  #meRes .nx .l{display:flex;align-items:center;gap:8px;font-size:13px}#meRes .nx .l img{height:34px}#meRes .nx .l span{flex:1}#meRes .nx .l b{font-weight:400;color:#FFC93A}
  #meRes .nx .bar{position:relative;height:18px;border-radius:9px;background:#050A14;margin-top:6px;overflow:hidden}#meRes .nx .bar em{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;font-size:12px;text-shadow:0 1px 0 #050A14}#meRes .nx .bar i{display:block;height:100%;border-radius:9px;border-radius:7px;background:linear-gradient(#9cf06a,#2f9a26)}
  #meRes .bd{margin-top:10px;border-radius:14px;background:rgba(10,24,52,.85);border:2px solid #050A14;overflow:hidden}
  #meRes .bd div{display:flex;align-items:center;gap:10px;padding:6px 12px;font-size:14px;border-top:1px solid rgba(255,255,255,.07)}
  #meRes .bd div:first-child{border-top:0}#meRes .bd div span:first-child{width:36px;color:#9fb3e0}#meRes .bd div > span:nth-of-type(2){flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#meRes .bd small{font-size:11px;opacity:.7}#meRes .bd div.zu{box-shadow:inset 4px 0 0 #4fd46a}#meRes .bd div.zd{box-shadow:inset 4px 0 0 #e0352b}#meRes .rk .zn{display:inline-block;vertical-align:middle;margin-left:8px;font-size:11px;padding:2px 8px;border-radius:8px;border:2px solid #050A14;background:#3a4a6a}#meRes .rk .zn.up{background:#23912a}#meRes .rk .zn.down{background:#c0262e}#meRes .sc .u small{font-size:13px;color:#9fb3e0}
  #meRes .bd div.me{background:linear-gradient(90deg,#FFC93A,#f0a21a);color:#4a2a0c}#meRes .bd div.me span:first-child{color:#4a2a0c}
  #meRes .won{margin-top:6px;text-align:center}#meRes.hasWon .hero{height:170px}#meRes.hasWon .hero canvas{height:180px}#meRes.hasWon .won .bags img{height:58px}#meRes .won small{font-size:12px;color:#FFC93A;letter-spacing:.1em}
  #meRes .won .bags{display:flex;justify-content:center;gap:14px;margin-top:4px}#meRes .won .bags span{display:flex;flex-direction:column;align-items:center;font-size:12px}#meRes .won .bags img{height:70px;animation:meBag .6s cubic-bezier(.2,1.7,.4,1) both}
  @keyframes meBag{0%{transform:scale(.2);opacity:0}100%{transform:none;opacity:1}}
  #meRes .bt{margin-top:auto;padding-top:12px}
  #meRes .bt button{width:100%;height:62px;border-radius:16px;border:3px solid #050A14;box-shadow:0 5px 0 #050A14;font:23px 'Lilita One',sans-serif;display:flex;align-items:center;justify-content:center;gap:6px}
  #meRes .bt .ag{background:linear-gradient(#fff27f,#ffc61a 55%,#f0a000);color:#5a3300}#meRes .bt .ag.gem{background:linear-gradient(#d98fff,#a748f0 55%,#7e23d6);color:#fff}
  #meRes .bt .hIco{width:24px;height:24px}#meRes .bt .shb{height:54px;margin-bottom:10px;background:linear-gradient(#5aa8ff,#2f6fe0 55%,#1d4fb0);color:#fff;font-size:19px;gap:8px;animation:meShb 1.8s ease-in-out infinite}@keyframes meShb{0%,100%{transform:none}50%{transform:scale(1.03)}}
  #meRes .bt small{display:block;text-align:center;margin-top:8px;font-size:12px;color:#9fb3e0}
  #meRes.hold .in{visibility:hidden}
  #meRes .hero .plinth{position:absolute;left:4px;bottom:-4px;width:150px;height:30px;border-radius:50%;background:radial-gradient(ellipse at 50% 40%,#5a7ac8,#203c80 60%,#0a1a40);border:3px solid #050A14;box-shadow:0 0 22px rgba(255,214,90,.55),inset 0 4px 0 rgba(255,255,255,.25)}
  #meRes .hero .spot{position:absolute;left:-20px;bottom:0;width:200px;height:240px;background:radial-gradient(ellipse at 50% 100%,rgba(255,236,170,.45),rgba(255,236,170,0) 65%);pointer-events:none}
  #meRes .hero canvas{position:relative;z-index:1;margin-left:2px;margin-bottom:6px}
  #meRes .sc .n.pop{animation:meNp .45s cubic-bezier(.2,1.8,.4,1)}@keyframes meNp{50%{transform:scale(1.15)}}
  #meRes .cf{position:absolute;left:0;right:0;top:0;height:50%;pointer-events:none;overflow:hidden;z-index:5}
  #meRes .cf i{position:absolute;top:-12px;width:8px;height:12px;border-radius:2px;animation:meCf linear forwards}
  @keyframes meCf{to{top:105%;transform:rotate(540deg) translateX(30px)}}
  #meRes .bd .av,#mbPop .av{position:relative;flex:none;width:30px;height:30px;overflow:visible;clip-path:inset(-14px -4px 0 -4px round 0 0 17px 17px)}
  #meRes .bd .av:before,#mbPop .av:before{content:'';position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 50% 30%,#3a5aa8,#1a2a5a);border:2px solid #050A14;box-sizing:border-box}
  #meRes .bd .av.me:before,#mbPop .av.me:before{background:linear-gradient(#ffd34d,#f0a21a)}
  #meRes .bd .av canvas,#mbPop .av canvas{position:absolute;left:50%;top:-8%;height:400%;width:auto;transform:translateX(-50%)}
  #meRes .bd div{padding:4px 12px}`;
  document.head.appendChild(st);
  const el = document.createElement('div'); el.id = 'meRes'; document.body.appendChild(el);
  const nm = i => BOARD_NAMES[(i * 7 + 5) % BOARD_NAMES.length];
  const _me = window.modeEnd;
  window.modeEnd = function () {
    const c = window.chase || {}, mode = c.mode, board = c.board, li = c.leagueIdx || Math.max(1, currentLeagueIdx()), r0 = runs; window._meBalls = c.used || 0;
    let prevBest = 0, prevBadges = {}; try { prevBest = ((SAVE.section('season').boards || {})[board] || {}).best || 0; prevBadges = Object.assign({}, seasonState().endlessBadges || {}); } catch (e) {}
    const out = _me.apply(this, arguments);
    if (mode !== 'tourney' || c.oo) { if (mode !== 'endless') return out; }
    let atNew = false; try { const a = SAVE.section('allTime'), cur = a[mode], b = window._meBalls || 0; if (!cur || r0 > cur.s || (r0 === cur.s && b && b < cur.b)) { atNew = !!cur || r0 > 0; a[mode] = { s: r0, b, at: Date.now() }; SAVE.save(); } window._meAtNew = atNew && !!cur; } catch (e) {}
    try { show(mode, board, li, r0, prevBest, prevBadges); } catch (e) { console.log(e); }
    try { const O = window.FlickyOnline, t0 = Date.now(); if (O && O.on) { const iv = setInterval(() => { const o = O.ranks[board]; if (o && o.at > t0) { clearInterval(iv); const el = document.getElementById('meRes'); if (el && el.classList.contains('show') && !el.classList.contains('hold')) show(mode, board, li, r0, prevBest, prevBadges, true); } else if (Date.now() - t0 > 6000) clearInterval(iv); }, 400); } } catch (e) {}
    return out;
  };
  function show(mode, board, li, sc, prevBest, prevBadges, quiet) {
    const T = mode === 'tourney', stt = boardStats(board), rk = BACKEND.rank(board, stt.mean, stt.sd); if (!rk) return;
    const others = rk.online && rk.list ? rk.list.filter(x => !x.me) : null, rb = others ? others.map(x => ({ s: x.s, b: x.b })) : BACKEND.rivalsB ? BACKEND.rivalsB(board, stt.mean, stt.sd) : [], rv = rb.map(x => x.s), of = rk.of || 100, pct = Math.max(1, Math.ceil((rk.pct != null ? rk.pct : rk.rank / of) * 100));
    const S = GAME_CONFIG.season, DV = tdiv(), R = DV.rew, tw = T ? tourneyWeek(li) : null, art = T ? `assets/ui/leagues/lg_${leagueOfScene(tw.scene)}_tall.webp` : `assets/ui/leagues/lg_${leagueOfScene(endlessScene())}_tall.webp`, at = allTimeBest(mode);
    // next prize (tournament) or next milestone (endless)
    let nxHTML = '', wonHTML = '';
    if (T) { const tiers = [[50, R.top50, 'TOP 50'], [10, R.top10, 'TOP 10'], [1, R.top1, 'WINNER']], nx = tiers.find(t => pct > t[0]);
      if (nx) { const needRank = Math.max(1, Math.floor(nx[0] / 100 * of)), need = (rv[needRank - 1] || 0) + 1, from = Math.max(0, (rv[Math.min(rv.length - 1, Math.floor(0.5 * of))] || 0)), fill = Math.max(4, Math.min(100, rk.best / need * 100));
        nxHTML = `<div class="nx"><div class="l"><img alt="" src="${CHEST_IMG_SRC[nx[1].bag]}"><span>${nx[2]} · <b>${bagNm(nx[1].bag)} BAG${nx[1].gems ? ' + ' + nx[1].gems + ' GEMS' : ''}</b></span><span style="flex:none">BEAT <b>${need - 1}</b></span></div><div class="bar"><i style="width:${fill}%"></i><em>${rk.best} / ${need}</em></div></div>`; }
      else nxHTML = `<div class="nx"><div class="l"><img alt="" src="${CHEST_IMG_SRC[R.top1.bag]}"><span>You're <b>TOP OF THE GROUP</b> · hold on till Monday</span></div></div>`; }
    else { const ms = S.endless.milestones, fresh = ms.filter(m => sc >= m && !prevBadges[m]), nx = ms.find(m => rk.best < m);
      if (fresh.length) window._meFresh = fresh.map(m => ({ bag: ENDLESS_BAGS[m], _m: m }));
      if (nx) nxHTML = `<div class="nx"><div class="l"><img alt="" src="${CHEST_IMG_SRC[ENDLESS_BAGS[nx]]}"><span>${nx} RUNS · <b>${bagNm(ENDLESS_BAGS[nx])} BAG</b></span><span style="flex:none"><b>${nx - rk.best}</b> TO GO</span></div><div class="bar"><i style="width:${Math.max(4, rk.best / nx * 100)}%"></i><em>${rk.best} / ${nx}</em></div></div>`; }
    // five players around you, each with a face and flag
    const av = (n, me) => `<i class="av${me ? ' me' : ''}"><canvas data-av="${me ? '' : String(n).replace(/"/g, '')}" width="10" height="10"></canvas></i>`;
    const fl = n => { const o = others && others.find(x => x.name === n); if (o && o.flag) return o.flag; return DUEL_FLAGS[[...String(n)].reduce((a, ch) => a + ch.charCodeAt(0), 0) % DUEL_FLAGS.length]; };
    const rows = []; const a = Math.max(1, Math.min(of - 4, rk.rank - 2));
    for (let pos = a; pos < a + 5; pos++) { if (pos === rk.rank) rows.push(`<div class="me${T && pos <= TDIV_UP ? ' zu' : T && pos >= TDIV_DOWN ? ' zd' : ''}"><span>#${pos}</span>${av('', 1)}<span>${curLook().flag || ''} ${curLook().name || 'YOU'} (YOU)</span><span>${rk.best}${rk.balls ? ` <small>(${rk.balls})</small>` : ''}</span></div>`); else { const ix = pos < rk.rank ? pos - 1 : pos - 2; rows.push(`<div class="${T && pos <= TDIV_UP ? 'zu' : T && pos >= TDIV_DOWN ? 'zd' : ''}"><span>#${pos}</span>${av(others ? ((others[ix] || {}).name || nm(ix)) : nm(ix))}<span>${fl(others ? ((others[ix] || {}).name || nm(ix)) : nm(ix))} ${others ? ((others[ix] || {}).name || nm(ix)) : nm(ix)}</span><span>${rv[ix] != null ? rv[ix] : '-'}${rb[ix] ? ` <small>(${rb[ix].b})</small>` : ''}</span></div>`); } }
    // play again cost
    const tk = ticketsToday(), free = tk[mode] < 1, cost = T ? `${(2 * THEMED_LEAGUES[Math.max(1, currentLeagueIdx())].entry).toLocaleString()} <i class="hIco hi-coin"></i>` : `${S.endless.ticketGems} <i class="hIco hi-gem"></i>`;
    const newBest = sc > prevBest && prevBest > 0, isAT = !!(at && sc > 0 && at.s === sc && (at.b || 0) === (window._meBalls || 0));
    el.innerHTML = `<div class="bg" style="background-image:url(${art})"></div><div class="sh"></div><div class="in">
      <div class="top"><button class="evBack" data-mex aria-label="Back"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <div class="rib${T ? '' : ' e'}"><b>${T ? tw.name : 'ENDLESS INNINGS'}</b><span class="prc">${T ? 'WEEKLY TOURNAMENT' : 'ONE WICKET'}${rk.online ? '' : ' · PRACTICE'}</span></div><button class="meSh" data-mesh aria-label="Share"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
      <div class="hero"><span class="spot"></span><span class="plinth"></span><canvas id="meP" width="10" height="10"></canvas><div class="sc"><div class="n" data-to="${sc}">0</div><div class="u">RUNS${window._meBalls ? ` <small>(${window._meBalls} BALLS)</small>` : ''}</div>${isAT ? '<span class="nb at">ALL-TIME BEST!</span>' : newBest ? '<span class="nb">NEW BEST!</span>' : ''}<span class="bs">${newBest || !prevBest ? '' : `Best this week: ${rk.best}${rk.balls ? ` (${rk.balls})` : ''}`}</span>${!isAT && at ? `<span class="bs">All-time best: ${at.s} (${at.b})</span>` : ''}</div></div>
      <div class="rk">#<em>${rk.rank}</em> ${T ? `IN ${DV.name} DIVISION` : 'IN YOUR GROUP'}${T ? (() => { const z = tdivZone(rk.rank); return `<span class="zn ${z}">${z === 'up' ? '▲ PROMOTION ZONE' : z === 'down' ? '▼ RELEGATION ZONE' : 'SAFE'}</span>`; })() : ''}<small>${T ? `Ends in ${passDaysLeftWeek()} day${passDaysLeftWeek() === 1 ? '' : 's'}` : 'New ground every Monday'}</small></div>
      ${wonHTML}${nxHTML}<div class="bd">${rows.join('')}</div>
      <div class="bt">${(newBest || isAT) ? `<button class="shb" data-mesh><svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>SHARE YOUR ${isAT ? 'ALL-TIME BEST' : 'NEW BEST'}</button>` : ''}<button class="ag${!free && !T ? ' gem' : ''}" data-mea>PLAY AGAIN · ${free ? 'FREE' : cost}</button></div></div>`;
    try { paintPlayerTo(el.querySelector('#meP'), curLook()); } catch (e) {}
    try { el.querySelectorAll('canvas[data-av]').forEach(cv => paintPlayerTo(cv, cv.dataset.av ? rivalLook(cv.dataset.av) : curLook())); } catch (e) {}
    const big = newBest || isAT;
    const countUp = () => { const n = el.querySelector('.sc .n'); if (!n) return; if (quiet) { n.textContent = n.dataset.to; return; } const to = +n.dataset.to, t0 = performance.now(), dur = Math.min(1400, 400 + to * 8);
      const st2 = now => { const k = Math.min(1, (now - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3))); n.textContent = v; if (k < 1) requestAnimationFrame(st2); else { n.classList.add('pop'); if (big) confetti(); } }; requestAnimationFrame(st2); };
    const confetti = () => { const box = document.createElement('div'); box.className = 'cf'; const cols = ['#FFC93A', '#4fd46a', '#5aa8ff', '#ff7ad9', '#fff'];
      for (let i = 0; i < 46; i++) { const c = document.createElement('i'); c.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % cols.length]};animation-delay:${Math.random() * .5}s;animation-duration:${1.6 + Math.random() * 1.2}s;transform:rotate(${Math.random() * 360}deg)`; box.appendChild(c); }
      el.appendChild(box); setTimeout(() => box.remove(), 3600); };
    el._share = { T, sc, b: window._meBalls || 0, name: T ? tw.name : 'ENDLESS INNINGS', rank: rk.rank, pb: newBest || isAT, at: isAT };
    const fr = quiet ? null : window._meFresh; if (!quiet) window._meFresh = null;
    if (fr && fr.length && window.p3Reveal) { el.classList.add('hold'); p3Reveal(fr.map(x => ({ bag: x.bag })), `${fr.map(x => x._m).join(' & ')} RUNS REACHED`, art, () => { el.classList.remove('hold'); setTimeout(countUp, 150); }); } else setTimeout(countUp, quiet ? 0 : 250);
    el.classList.toggle('hasWon', !!wonHTML); el.classList.add('show');
  }
  el.addEventListener('click', e => { const t = e.target;
    if (t.closest('[data-mex]')) { el.classList.remove('show'); try { document.getElementById('netsBack').click(); } catch (er) {} return; }
    if (t.closest('[data-mea]')) { el.classList.remove('show'); try { document.getElementById('netsAgain').click(); } catch (er) {} return; }
    if (t.closest('[data-mesh]')) { const d = el._share || {}; const text = (d.pb ? (d.at ? 'NEW ALL-TIME BEST! ' : 'NEW PB! ') : '') + (d.T ? `I scored ${d.sc}${d.b ? ` (${d.b} balls)` : ''} in the ${d.name} on Flicky Cricket. #${d.rank} in my group. Beat that! 🏏` : `I hit ${d.sc}${d.b ? ` off ${d.b} balls` : ''} in Endless Innings on Flicky Cricket. How far can you go? 🏏`) + (() => { try { return ' ' + Mates.link(); } catch (e) { return ''; } })();
      try { track('result_share', { mode: d.T ? 'tourney' : 'endless' }); } catch (er) {}
      (async () => { try { if (navigator.share) { await navigator.share({ text }); return; } await navigator.clipboard.writeText(text); showMessage('COPIED · PASTE IT ANYWHERE', '#22c55e', 1800); } catch (er) {} })(); } });
})();
(function () { const st = document.createElement('style'); st.textContent = `.duPot.tz.up{color:#7CE07C}.duPot.tz.down{color:#ff7a6a}.duPot.tz.safe{color:#cfe0ff}`; document.head.appendChild(st); })();

// ── Mates boards (Nov 30, Joe): Endless (and the tournament) against your actual mates: people you invited, the mate who
// invited you, the others they invited, and your club. Board entries carry your invite code (code), the code you joined
// with (mc) and balls faced. Needs backend/firestore.rules published; until then the extra fields are dropped and the
// board says "coming soon" rather than breaking your score.
(function matesBoards() {
  const O = window.FlickyOnline; if (!O) return;
  O.submit = async function (key, score) {
    if (!O.on) return; const F = O.F, ref = F.doc(O.db, 'boards', key, 'scores', O.uid);
    try { const cur = await F.getDoc(ref); score = Math.round(score);
      if (!cur.exists() || score > (cur.data().score || 0)) { const L = curLook(), e = (SAVE.section('season').boards || {})[key] || {};
        const base = { name: O.cleanName(L.name), flag: String(L.flag || '').slice(0, 16), shirt: String(L.shirt || '').slice(0, 20), g: L.g === 'f' ? 'f' : 'm', uid: O.uid, score, at: F.serverTimestamp() };
        let ext = {}; try { ext = { code: Mates.code(), mc: Mates.st().used || '', balls: Math.round(e.balls || 0) }; } catch (er) {}
        try { await F.setDoc(ref, Object.assign({}, base, ext)); O.matesOk = true; } catch (er) { O.matesOk = false; await F.setDoc(ref, base); } }
      await O.rankOf(key); } catch (e) { track('online_error', { where: 'submit', msg: String(e && e.message || e).slice(0, 80) }); }
  };
  O.matesBoard = async function (key) {
    if (window._matesMock) return window._matesMock;
    if (!O.on) return null; const F = O.F, col = F.collection(O.db, 'boards', key, 'scores'), got = new Map(), add = d => { const x = d.data && d.data(); if (x && x.uid) got.set(x.uid, x); };
    let my = '', used = ''; try { my = Mates.code(); used = Mates.st().used || ''; } catch (e) {}
    const qs = []; if (my) qs.push(F.getDocs(F.query(col, F.where('mc', '==', my), F.limit(50))));
    if (used) { qs.push(F.getDocs(F.query(col, F.where('code', '==', used), F.limit(1)))); qs.push(F.getDocs(F.query(col, F.where('mc', '==', used), F.limit(50)))); }
    (await Promise.allSettled(qs)).forEach(r => { if (r.status === 'fulfilled') r.value.docs.forEach(add); });
    try { if (window.FlickyClub && FlickyClub.mine()) { if (!FlickyClub.members || !FlickyClub.members.length) await FlickyClub.load();
        const ds = await Promise.allSettled((FlickyClub.members || []).map(m => m.uid).filter(Boolean).slice(0, 30).map(u => F.getDoc(F.doc(O.db, 'boards', key, 'scores', u))));
        ds.forEach(r => { if (r.status === 'fulfilled' && r.value.exists()) add(r.value); }); } } catch (e) {}
    got.delete(O.uid); const blk = (SAVE.section('online').blocked || []);
    return [...got.values()].filter(x => !blk.includes(x.uid)).map(x => ({ name: O.cleanName(x.name), s: x.score || 0, b: x.balls || 0, flag: x.flag || '' }));
  };
  // pop-up: you + your mates, best first, ties to fewer balls
  const st = document.createElement('style'); st.textContent = `
  #mbPop{position:fixed;inset:0;z-index:9700;display:none;place-items:center;background:rgba(5,10,24,.75);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-family:'Lilita One',sans-serif;color:#fff}
  #mbPop.show{display:grid}#mbPop .bgA{position:absolute;inset:0;background:center/cover no-repeat;filter:blur(6px) brightness(.4) saturate(1.1);transform:scale(1.08);z-index:-1}#mbPop{isolation:isolate}
  #mbPop .c{position:relative;width:min(340px,90vw);max-height:78dvh;display:flex;flex-direction:column;border-radius:22px;border:4px solid #050A14;background:radial-gradient(circle at 50% 0%,#2b5fb8,#0f2550 70%);box-shadow:0 0 0 3px #FFC93A inset,0 8px 0 #050A14;padding:16px 14px}
  #mbPop .x{position:absolute;right:8px;top:8px;width:36px;height:36px;border-radius:10px;border:2px solid #050A14;background:linear-gradient(#ff6a5a,#d42a1e);color:#fff;font:18px 'Lilita One';box-shadow:0 2px 0 #050A14}
  #mbPop h3{margin:0;text-align:center;font-weight:400;font-size:26px;color:#FFC93A;text-shadow:0 3px 0 #5a2a00}#mbPop p{margin:2px 0 10px;text-align:center;font:700 12px system-ui,sans-serif;color:#cfe0ff}
  #mbPop .ls{overflow:auto;border-radius:14px;background:rgba(5,10,24,.55);border:2px solid #050A14}
  #mbPop .ls div{display:flex;align-items:center;gap:10px;padding:8px 12px;font-size:15px;border-top:1px solid rgba(255,255,255,.07)}#mbPop .ls div:first-child{border-top:0}
  #mbPop .ls span:first-child{width:28px;color:#9fb3e0}#mbPop .ls div > span:nth-of-type(2){flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#mbPop .ls small{font-size:11px;opacity:.7}
  #mbPop .ls div.me{background:linear-gradient(90deg,#FFC93A,#f0a21a);color:#4a2a0c}#mbPop .ls div.me span:first-child{color:#4a2a0c}
  #mbPop .ls div.top span:first-child{color:#FFC93A}#mbPop .ls span:first-child{display:grid;place-items:center}.ch{flex:none;margin-left:2px;width:30px;height:30px;padding:0;display:grid;place-items:center;border-radius:50%;border:2px solid #050A14;background:linear-gradient(#5fd35f,#23912a);color:#fff;font:11px 'Lilita One',sans-serif;box-shadow:0 2px 0 #050A14}#mbPop .ls div{padding:6px 10px;gap:8px}
  #mbPop .em{padding:16px 8px;text-align:center;font-size:14px;color:#cfe0ff}
  #mbPop .g small{display:block;font-size:11px;opacity:.9}#mbPop .g{margin-top:12px;width:100%;height:56px;border-radius:14px;border:3px solid #050A14;background:linear-gradient(#5fd35f,#23912a);box-shadow:0 4px 0 #050A14;color:#fff;font:18px 'Lilita One'}
  #meRes .tabs{display:flex;gap:6px;margin-top:10px}#meRes .tabs button{flex:1;height:34px;border-radius:10px;border:2px solid #050A14;background:#132a58;color:#9fb3e0;font:14px 'Lilita One'}#meRes .tabs button.on{background:#FFC93A;color:#4a2a0c}
  #meRes .tabs + .bd{margin-top:6px;max-height:212px;overflow:auto}#meRes .bd div span:first-child,#mbPop .ls span:first-child{line-height:1}
  .evGoal .duDraw.mb{display:table;margin:6px auto 0}
  #mbPop .c{width:min(370px,94vw)}
  .mr{display:grid!important;grid-template-columns:26px 34px 1fr auto;grid-template-rows:auto auto;column-gap:8px;row-gap:3px;align-items:center}
  .mr .rk{grid-row:1/3;grid-column:1;display:grid;place-items:center;width:auto!important}
  .mr .av{grid-row:1/3;grid-column:2}
  .mr .nm{grid-row:1;grid-column:3;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .mr .sc{grid-row:1;grid-column:4;text-align:right;font-size:17px;white-space:nowrap}.mr .sc small{font:700 10px system-ui,sans-serif;opacity:.7;margin-left:3px}
  .mr .gp{grid-row:2;grid-column:3;font:700 11px system-ui,sans-serif;opacity:.75;white-space:nowrap}
  .mr .ch{background:linear-gradient(#5aa8ff,#2f6fe0 55%,#1d4fb0)!important;grid-row:2;grid-column:4;justify-self:end;width:auto!important;height:28px!important;border-radius:9px!important;padding:0 9px!important;display:flex!important;align-items:center;gap:4px;font:12px 'Lilita One',sans-serif!important;margin:0!important}
  #mbPop .ls .mr{padding:8px 10px}
  #mbPop p .hint{display:inline-block;margin-top:6px;padding:3px 10px;border-radius:9px;background:rgba(90,168,255,.18);color:#cfe0ff;font-size:12px}#mbPop p .hint b{color:#8cc4ff}`;
  document.head.appendChild(st);
  const pop = document.createElement('div'); pop.id = 'mbPop'; document.body.appendChild(pop);
  async function rowsFor(key, mine, title) {
    const list = (await O.matesBoard(key).catch(() => null));
    if (list == null) return { html: `<div class="em">Mates boards switch on with online play.<br>Invite a mate now and you'll both get a bag.</div>`, n: 0 };
    const all = list.concat(mine && mine.s ? [{ name: (curLook().name || 'YOU') + ' (YOU)', s: mine.s, b: mine.b, me: 1 }] : []).sort((a, b) => b.s - a.s || (a.b || 999) - (b.b || 999));
    if (!list.length) return { html: `<div class="em">No mates on this board yet.<br>Invite a mate and you'll both get a bag.</div>`, n: 0 };
    const meI = all.findIndex(x => x.me), mine2 = meI >= 0 ? all[meI] : null, CROWN = '<svg viewBox="0 0 24 18" width="22" height="17"><path d="M2 15 L3 5 L8 9 L12 2 L16 9 L21 5 L22 15 Z" fill="#FFC93A" stroke="#5a3300" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="2.5" r="1.6" fill="#fff6c8"/></svg>';
    window._mbBoard = title || '';
    const gapTxt = x => { const g = x.s - mine2.s; return g > 0 ? `${g} ahead of you` : g < 0 ? `${-g} behind you` : 'level with you'; };
    return { html: all.slice(0, 50).map((x, i) => `<div class="mr${x.me ? ' me' : ''}${i === 0 ? ' top' : ''}"><span class="rk">${i === 0 ? CROWN : '#' + (i + 1)}</span><i class="av${x.me ? ' me' : ''}"><canvas data-av="${x.me ? '' : String(x.name).replace(/"/g, '')}" width="10" height="10"></canvas></i><span class="nm">${x.flag || (x.me ? curLook().flag || '' : '')} ${x.name}</span><span class="sc">${x.s}${x.b ? `<small>(${x.b})</small>` : ''}</span><span class="gp">${x.me ? 'you' : mine2 ? gapTxt(x) : ''}</span>${!x.me && mine2 ? `<button class="ch" data-mbch="${String(x.name).replace(/"/g, '')}" data-gap="${x.s - mine2.s}" data-mine="${mine2.s}"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M4 4l9 9M4 4h4M4 4v4M20 4l-9 9M20 4h-4M20 4v4M9 15l-4 4M15 15l4 4" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>CHALLENGE</button>` : ''}</div>`).join(''), n: list.length, pos: meI + 1 };
  }
  const paintAv = root => { try { root.querySelectorAll('canvas[data-av]').forEach(cv => paintPlayerTo(cv, cv.dataset.av ? rivalLook(cv.dataset.av) : curLook())); } catch (e) {} };
  const challenge = function (name, gap) { const b = window._mbBoard || 'ENDLESS INNINGS';
    const gg = +gap || 0, mine = arguments[2] || 0; let link = ''; try { link = ' ' + Mates.link(); } catch (e) {}
    const text = (gg > 0 ? `${name}, I'm ${gg} run${gg === 1 ? '' : 's'} behind you in the ${b} on Flicky Cricket. Watch out 🏏` : gg < 0 ? `${name}, I've got ${mine} in the ${b} on Flicky Cricket. You're ${-gg} short. Beat that 🏏` : `${name}, we're level in the ${b} on Flicky Cricket. Not for long 🏏`) + link;
    try { track('mates_challenge', {}); } catch (e) {} (async () => { try { if (navigator.share) { await navigator.share({ text }); return; } await navigator.clipboard.writeText(text); showMessage('COPIED · SEND IT TO ' + name, '#22c55e', 1800); } catch (e) {} })(); };
  document.addEventListener('click', ev => { const c = ev.target.closest && ev.target.closest('[data-mbch]'); if (!c) return; ev.stopPropagation(); challenge(c.dataset.mbch, c.dataset.gap, c.dataset.mine); }, true);
  window.showMatesBoard = async function (key, title) {
    const e = (SAVE.section('season').boards || {})[key] || {};
    let bgu = ''; try { bgu = `assets/ui/leagues/lg_${key[0] === 't' ? leagueOfScene(tourneyWeek(Math.max(1, currentLeagueIdx())).scene) : leagueOfScene(endlessScene())}_tall.webp`; } catch (e) {}
    pop.innerHTML = `${bgu ? `<div class="bgA" style="background-image:url(${bgu})"></div>` : ''}<div class="c"><button class="x" data-mbx aria-label="Close">✕</button><h3>MATES</h3><p>${title} · this week<br><span class="hint">Tap <b>CHALLENGE</b> to send a mate your score</span></p><div class="ls"><div class="em">Loading…</div></div></div>`; pop.classList.add('show');
    const r = await rowsFor(key, { s: e.best, b: e.balls }, title);
    pop.querySelector('.ls').innerHTML = r.html; paintAv(pop); pop.querySelector('.c').insertAdjacentHTML('beforeend', '<button class="g" data-mbinv>INVITE A MATE<small>YOU BOTH GET A BAG</small></button>');
  };
  pop.addEventListener('click', ev => { const t = ev.target; if (t === pop || t.closest('[data-mbx]')) { pop.classList.remove('show'); return; }
    if (t.closest('[data-mbinv]')) { pop.classList.remove('show'); document.getElementById('meRes') && document.getElementById('meRes').classList.remove('show'); try { Mates.render(); document.getElementById('matesPanel').classList.add('show'); } catch (er) {} } });
  // result screen: GROUP | MATES tabs over the board
  const mo = new MutationObserver(() => { const el = document.getElementById('meRes'); if (!el || !el.classList.contains('show') || el.querySelector('.tabs')) return; const bd = el.querySelector('.bd'); if (!bd) return;
    bd.insertAdjacentHTML('beforebegin', '<div class="tabs"><button class="on" data-mbt="g">YOUR GROUP</button><button data-mbt="m">MATES</button></div>'); bd.dataset.g = bd.innerHTML; });
  const hook = () => { const el = document.getElementById('meRes'); if (!el) return setTimeout(hook, 500); mo.observe(el, { attributes: true, attributeFilter: ['class'], childList: true });
    el.addEventListener('click', async ev => { const b = ev.target.closest('[data-mbt]'); if (!b) return; ev.stopPropagation(); const bd = el.querySelector('.bd'); el.querySelectorAll('[data-mbt]').forEach(x => x.classList.toggle('on', x === b));
      if (b.dataset.mbt === 'g') { bd.innerHTML = bd.dataset.g; return; }
      const sh = el._share || {}, key = sh.T ? tourneyKey(Math.max(1, currentLeagueIdx())) : endlessKey(), e = (SAVE.section('season').boards || {})[key] || {};
      bd.innerHTML = '<div><span></span><span>Loading…</span><span></span></div>'; const r = await rowsFor(key, { s: e.best, b: e.balls }, sh.T ? sh.name : 'ENDLESS INNINGS');
      bd.innerHTML = r.html + '<div style="justify-content:center"><button class="duDraw" data-mbinv2>+ INVITE A MATE · YOU BOTH GET A BAG</button></div>'; paintAv(bd); }, true);
    el.addEventListener('click', ev => { if (ev.target.closest('[data-mbinv2]')) { el.classList.remove('show'); try { document.getElementById('netsBack').click(); Mates.render(); document.getElementById('matesPanel').classList.add('show'); } catch (er) {} } }); };
  hook();
  // Modes cards: a MATES BOARD link on Endless and the tournament
  document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('[data-mboard]'); if (!b) return; ev.stopPropagation(); ev.preventDefault();
    const k = b.dataset.mboard; showMatesBoard(k === 't' ? tourneyKey(Math.max(1, currentLeagueIdx())) : endlessKey(), k === 't' ? tourneyWeek(Math.max(1, currentLeagueIdx())).name : 'ENDLESS INNINGS'); }, true);
})();

// ── Online boards v3 (Nov 30, Joe): real groups of 100, fewer-balls tie-break online, basic cheat checks,
// Monday results screen with promotion/relegation, mate overtake alerts, division badges, season honours.
(function boardsV3() {
  const O = window.FlickyOnline; if (!O) return;
  const S = () => { const s = SAVE.section('online'); s.groups = s.groups || {}; return s; };
  const okScore = (sc, b) => sc >= 0 && sc <= 2000 && (!b || sc <= b * 6);
  // ---------- groups of 100: the first 100 players into a board make group 0, the next 100 group 1, ...
  O.groupOf = async function (base) { const st = S(); if (st.groups[base] != null) return st.groups[base];
    const F = O.F, ref = F.doc(O.db, 'groups', base);
    const g = await F.runTransaction(O.db, async tx => { const d = await tx.get(ref); let n = 0, c = 0; if (d.exists()) { n = d.data().n || 0; c = d.data().c || 0; }
      if (c >= 100) { n++; c = 0; } c++; if (d.exists()) tx.update(ref, { n, c }); else tx.set(ref, { n, c }); return n; });
    st.groups[base] = g; SAVE.save(); return g; };
  const gkey = (base, g) => `${base}:g${g}`;
  // ---------- submit: your group's board (ranks) + the base board (mates search across groups)
  O.submit = async function (key, score) {
    if (!O.on) return; const e = (SAVE.section('season').boards || {})[key] || {}, balls = Math.round(e.balls || 0); score = Math.round(score);
    if (!okScore(score, balls)) { track('board_reject', { key: key[0], score, balls }); return; }
    try { const F = O.F, g = await O.groupOf(key), L = curLook();
      const base = { name: O.cleanName(L.name), flag: String(L.flag || '').slice(0, 16), shirt: String(L.shirt || '').slice(0, 20), g: L.g === 'f' ? 'f' : 'm', uid: O.uid, score: e.best || score, at: F.serverTimestamp() };
      let ext = {}; try { ext = { code: Mates.code(), mc: Mates.st().used || '', balls, dv: key[0] === 't' ? tdivState().d : 0 }; } catch (er) {}
      for (const k of [gkey(key, g), key]) { const ref = F.doc(O.db, 'boards', k, 'scores', O.uid);
        try { const cur = await F.getDoc(ref), c = cur.exists() ? cur.data() : null;
          if (!c || base.score > (c.score || 0) || (base.score === c.score && balls && c.balls && balls < c.balls)) {
            try { await F.setDoc(ref, Object.assign({}, base, ext)); O.matesOk = true; } catch (er) { O.matesOk = false; if (!c || base.score > (c.score || 0)) await F.setDoc(ref, base); } } } catch (er) {} }
      await O.rankOf(key); } catch (er) { track('online_error', { where: 'submit3', msg: String(er && er.message || er).slice(0, 80) }); }
  };
  // ---------- rank inside your group, ties to fewer balls; keeps the whole sorted group for the result screen
  O.rankOf = async function (key) {
    if (!O.on) return null; const e = (SAVE.section('season').boards || {})[key]; if (!e) return null; const g = S().groups[key]; if (g == null) return null;
    try { const F = O.F, snap = await F.getDocs(F.query(F.collection(O.db, 'boards', gkey(key, g), 'scores'), F.limit(100)));
      const blk = (SAVE.section('online').blocked || []), mb = e.balls || 0;
      const list = snap.docs.map(d => d.data()).filter(x => x.uid !== O.uid && !blk.includes(x.uid) && okScore(x.score || 0, x.balls || 0))
        .map(x => ({ name: O.cleanName(x.name), s: x.score || 0, b: x.balls || 0, flag: x.flag || '', dv: x.dv || 0, uid: x.uid }));
      list.push({ me: 1, name: curLook().name || 'YOU', s: e.best, b: mb, flag: curLook().flag || '' });
      list.sort((a, b) => b.s - a.s || (a.b || 999) - (b.b || 999)); const rank = list.findIndex(x => x.me) + 1;
      O.ranks[key] = { rank, of: 100, size: list.length, pct: rank / 100, best: e.best, balls: mb, top: list.slice(0, 5).map(x => x.s), topB: list.slice(0, 5).map(x => x.b), names: list.slice(0, 5).map(x => x.me ? null : x.name), list, online: true, at: Date.now() };
      return O.ranks[key];
    } catch (err) { track('online_error', { where: 'rank3', msg: String(err && err.message || err).slice(0, 80) }); return null; }
  };
  // ---------- Monday payout waits for real ranks when online play is configured
  const _pay = window.payWeeklyBoards; let payWaiting = false;
  window.payWeeklyBoards = function () {
    const cfg = (GAME_CONFIG.online || {}).firebase || {};
    if (cfg.apiKey && !O.on && !O._payReady && (window._payGiveUp || 0) < Date.now()) { if (!payWaiting) { payWaiting = true; const t0 = Date.now();
        const iv = setInterval(async () => { if (O.on) { clearInterval(iv); try { const s = seasonState(), wk = weekKey(); await Promise.all(Object.keys(s.boards || {}).filter(k => k.split(':')[1] !== wk && !(s.boards[k] || {}).paid).map(k => O.rankOf(k))); } catch (e) {} O._payReady = true; payWaiting = false; _pay(); }
          else if (Date.now() - t0 > 20000) { clearInterval(iv); window._payGiveUp = Date.now() + 864e5; payWaiting = false; _pay(); } }, 1000); }
      return []; }
    return _pay.apply(this, arguments); };
  // ---------- division badge
  const DVC = ['#c8834a', '#c9d3e6', '#FFC93A', '#5aa8ff', '#c77dff'];
  const DIV_ART = ['club', 'county', 'state', 'intl', 'legends'];   // Dec 7 (Joe): glossy crests replace the flat letter shield
  window.divBadge = (d, size) => { d = Math.max(0, Math.min(4, d | 0)); const z = Math.round((size || 22) * 1.2), nm = TDIVS[d].name;
    return `<i class="dvB" title="${nm}" style="width:${z}px;height:${z}px"><img alt="${nm}" src="assets/ui/art/div_${DIV_ART[d]}.webp" width="${z}" height="${z}" style="width:100%;height:100%;object-fit:contain;display:block"></i>`; };
  const st = document.createElement('style'); st.textContent = `
  .dvB{display:inline-grid;place-items:center;vertical-align:middle;flex:none;filter:drop-shadow(0 1px 0 rgba(0,0,0,.4))}
  #wkRes{position:fixed;inset:0;z-index:9750;display:none;font-family:'Lilita One',sans-serif;color:#fff;text-align:center}
  #wkRes.show{display:block}
  #wkRes .bg{position:absolute;inset:0;background:center/cover;filter:blur(4px) brightness(.45);transform:scale(1.06)}
  #wkRes .in{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;padding:calc(max(var(--insT,0px),6px) + 26px) 18px calc(env(safe-area-inset-bottom,0px) + 20px);box-sizing:border-box}
  #wkRes small.k{font-size:13px;letter-spacing:.14em;color:#FFC93A}
  #wkRes h2{margin:4px 0 0;font-weight:400;font-size:32px;text-shadow:0 3px 0 #050A14}
  #wkRes .tn{font-size:15px;color:#cfe0ff;margin-top:2px}
  #wkRes .pos{margin-top:18px;font-size:64px;line-height:1;text-shadow:0 5px 0 #050A14}#wkRes .pos em{font-style:normal;font-size:28px;color:#FFC93A}
  #wkRes .sub{font-size:16px;color:#cfe0ff;margin-top:6px}
  #wkRes .mv{margin-top:22px;display:flex;align-items:center;justify-content:center;gap:14px}
  #wkRes .mv .dvB{transform:scale(1)}#wkRes .mv .ar{font-size:34px;color:#4fd46a;animation:wkAr 1s ease-in-out infinite}#wkRes .mv .ar.dn{color:#ff7a6a}
  #wkRes .mv .to{animation:wkUp .8s .5s cubic-bezier(.2,1.7,.4,1) both}
  @keyframes wkUp{0%{transform:scale(.3) translateY(30px);opacity:0}100%{transform:none;opacity:1}}@keyframes wkAr{50%{transform:translateX(5px)}}
  #wkRes .mvT{margin-top:10px;font-size:24px}#wkRes .mvT.up{color:#7CE07C}#wkRes .mvT.dn{color:#ff9a8a}#wkRes .mvT small{display:block;font-size:13px;color:#cfe0ff;margin-top:2px}
  #wkRes .rows{margin-top:16px;width:100%;max-width:360px;display:flex;flex-direction:column;gap:8px}
  #wkRes .rw{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;background:rgba(10,24,52,.85);border:2px solid #050A14;text-align:left;font-size:15px}#wkRes .rw span{flex:1}#wkRes .rw b{font-weight:400;color:#FFC93A}#wkRes .rw img{height:34px}
  #wkRes .go{margin-top:auto;width:100%;max-width:360px;height:62px;border-radius:16px;border:3px solid #050A14;background:linear-gradient(#5fd35f,#23912a);box-shadow:0 5px 0 #050A14;color:#fff;font:22px 'Lilita One'}
  #ovT{position:fixed;left:12px;right:12px;top:calc(max(var(--insT,0px),6px) + 58px);z-index:9600;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;border:3px solid #050A14;background:linear-gradient(#2b5fb8,#173168);box-shadow:0 0 0 2px #FFC93A inset,0 5px 0 #050A14;font-family:'Lilita One',sans-serif;color:#fff;transform:translateY(calc(-100% - 220px));transition:transform .45s cubic-bezier(.2,1.4,.4,1)}
  #ovT:not(.show){visibility:hidden;transition:transform .45s,visibility 0s .45s}#ovT.show{transform:none}#ovT .t{flex:1;font-size:14px;line-height:1.2}#ovT .t small{display:block;font:700 11px system-ui,sans-serif;color:#cfe0ff}
  #ovT button{border:2px solid #050A14;border-radius:10px;background:linear-gradient(#5aa8ff,#2f6fe0);color:#fff;font:13px 'Lilita One';padding:6px 10px;box-shadow:0 2px 0 #050A14}#ovT .x{background:none;border:0;box-shadow:none;font-size:18px;padding:4px}
  #ovT .av{position:relative;flex:none;width:36px;height:36px;overflow:visible;clip-path:inset(-14px -4px 0 -4px round 0 0 20px 20px)}#ovT .av:before{content:'';position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 50% 30%,#3a5aa8,#1a2a5a);border:2px solid #050A14;box-sizing:border-box}#ovT .av canvas{position:absolute;left:50%;top:-8%;height:400%;width:auto;transform:translateX(-50%)}
  #v2honS .hn{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#v2honS .hn span{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:12px;background:rgba(0,0,0,.3);font-size:20px}#v2honS .hn small{font-size:10px;color:#9fb3e0;letter-spacing:.06em}`;
  document.head.appendChild(st);
  // ---------- honours (season trophy cabinet)
  const H = () => { const h = SAVE.section('honours'); h.bestDiv = h.bestDiv || 0; h.wins = h.wins || 0; h.top10 = h.top10 || 0; h.promos = h.promos || 0; h.weeks = h.weeks || 0; h.eWins = h.eWins || 0; return h; };
  // ---------- Monday results screen
  const wk = document.createElement('div'); wk.id = 'wkRes'; document.body.appendChild(wk);
  const rwL = r => [r.bag ? `${bagNm(r.bag)} BAG` : '', r.gems ? `${r.gems} GEMS` : '', r.coins ? `${r.coins} COINS` : ''].filter(Boolean).join(' + ');
  window.showWeeklyResults = function (res) {
    const t = res.find(x => x.kind === 't'), e = res.find(x => x.kind === 'e'), mv = res.move, h = H(), li = Math.max(1, currentLeagueIdx());
    try { res.forEach(x => { if (x.kind === 't') { h.weeks++; if (x.rank === 1) h.wins++; if (x.rank <= 10) h.top10++; } else if (x.rank === 1) h.eWins++; }); if (mv && mv.move > 0) h.promos++; h.bestDiv = Math.max(h.bestDiv, tdivState().d); SAVE.save(); } catch (er) {}
    const tw = t ? tourneyWeek(li, t.wk) : null, art = tw ? `assets/ui/leagues/lg_${leagueOfScene(tw.scene)}_tall.webp` : `assets/ui/leagues/lg_${li}_tall.webp`;
    const dvFrom = mv ? mv.from : (t && t.div != null ? t.div : tdivState().d), dvTo = mv ? mv.to : dvFrom;
    const mvHTML = mv && mv.move ? `<div class="mv">${divBadge(dvFrom, 62)}<span class="ar${mv.move < 0 ? ' dn' : ''}">${mv.move > 0 ? '▶' : '▶'}</span><span class="to">${divBadge(dvTo, 96)}</span></div>
      <div class="mvT ${mv.move > 0 ? 'up' : 'dn'}">${mv.move > 0 ? `PROMOTED TO ${TDIVS[dvTo].name}!` : `DOWN TO ${TDIVS[dvTo].name}`}<small>${mv.move > 0 ? 'Bigger prizes this week' : mv.played ? 'Finish in the top 10 to go back up' : "You didn't play last week · top 10 go back up"}</small></div>`
      : `<div class="mv"><span class="to">${divBadge(dvTo, 96)}</span></div><div class="mvT">STAYING IN ${TDIVS[dvTo].name}<small>Top 10 go up next Monday</small></div>`;
    const rows = [t ? `<div class="rw"><img alt="" src="${CHEST_IMG_SRC[t.rew.bag] || CHEST_IMG_SRC.bronze}"><span>TOURNAMENT · <b>#${t.rank}</b></span>${rwL(t.rew)}</div>` : '', e ? `<div class="rw"><img alt="" src="${CHEST_IMG_SRC[e.rew.bag] || CHEST_IMG_SRC.bronze}"><span>ENDLESS · <b>#${e.rank}</b></span>${rwL(e.rew)}</div>` : ''].join('');
    wk.innerHTML = `<div class="bg" style="background-image:url(${art})"></div><div class="in"><small class="k">LAST WEEK'S RESULTS</small><h2>${tw ? tw.name : 'WEEKLY RESULTS'}</h2><div class="tn">${TDIVS[dvFrom].name} DIVISION</div>
      ${t ? `<div class="pos"><em>#</em>${t.rank}</div><div class="sub">${t.best} runs${t.balls ? ` (${t.balls} balls)` : ''} · in your group of 100</div>` : '<div class="pos" style="font-size:40px">DIDN\'T PLAY</div>'}
      ${mvHTML}<div class="rows">${rows}</div><button class="go">${t || e ? 'COLLECT PRIZES' : 'CONTINUE'}</button></div>`;
    wk.classList.add('show'); try { playAchievementChime(); } catch (er) {}
    wk.querySelector('.go').onclick = () => { wk.classList.remove('show'); const rw = res.map(x => x.rew).filter(Boolean);
      if (rw.length && window.p3Reveal) { const flat = []; rw.forEach(r => { if (r.bag) flat.push({ bag: r.bag }); if (r.gems) flat.push({ gems: r.gems }); if (r.coins) flat.push({ coins: r.coins }); }); p3Reveal(flat, "LAST WEEK'S PRIZES", art); } };
  };
  // ---------- division badge beside names on the Mates board, and yours on the result
  const _mb = O.matesBoard; O.matesBoard = async function (key) { const r = await _mb.apply(this, arguments); return r; };
  const mo = new MutationObserver(() => { document.querySelectorAll('#mbPop .mr .nm:not([data-dv]), #meRes .bd .mr .nm:not([data-dv])').forEach(n => { n.dataset.dv = 1; const row = n.closest('.mr'), nmTxt = n.textContent.trim();
      let d = null; if (row.classList.contains('me')) d = tdivState().d; else { const L = window._lastMates || []; const m = L.find(x => nmTxt.endsWith(x.name)); if (m && m.dv != null) d = m.dv; }
      if (d != null) n.insertAdjacentHTML('afterbegin', divBadge(d, 16) + ' '); }); });
  mo.observe(document.body, { childList: true, subtree: true });
  const _mb2 = O.matesBoard; O.matesBoard = async function (key) { const r = await _mb2.apply(this, arguments); window._lastMates = r || []; return r; };
  // ---------- mate overtake alerts: when you open the game (and the Modes screen), tell you who passed you since last time
  const ov = document.createElement('div'); ov.id = 'ovT'; document.body.appendChild(ov);
  async function checkOvertakes() { try { const seen = SAVE.section('mateSeen'), out = [];
      for (const [key, title] of [[endlessKey(), 'Endless'], [tourneyKey(Math.max(1, currentLeagueIdx())), 'the tournament']]) {
        const e = (SAVE.section('season').boards || {})[key]; if (!e || !e.best) continue; const L = await O.matesBoard(key); if (!L) continue;
        const prev = seen[key] || {}; L.forEach(m => { const before = prev[m.name]; if (m.s > e.best && (before == null || before <= e.best)) out.push({ m, title, key, gap: m.s - e.best }); });
        seen[key] = Object.fromEntries(L.map(m => [m.name, m.s])); }
      SAVE.save(); if (!out.length) return; const o = out[0];
      ov.innerHTML = `<i class="av"><canvas data-av="${String(o.m.name).replace(/"/g, '')}" width="10" height="10"></canvas></i><span class="t">${o.m.name} just passed you in ${o.title}!<small>${o.m.s} runs · you need ${o.gap + 1} more${out.length > 1 ? ` · +${out.length - 1} more` : ''}</small></span><button data-ovs>SEE BOARD</button><button class="x" data-ovx aria-label="Close">✕</button>`;
      try { paintPlayerTo(ov.querySelector('canvas'), rivalLook(o.m.name)); } catch (er) {}
      ov.dataset.key = o.key; ov.dataset.t = o.title; ov.classList.add('show'); setTimeout(() => ov.classList.remove('show'), 9000);
    } catch (e) {} }
  window.checkOvertakes = checkOvertakes;
  ov.addEventListener('click', e => { if (e.target.closest('[data-ovx]')) { ov.classList.remove('show'); return; } if (e.target.closest('[data-ovs]')) { ov.classList.remove('show'); try { showMatesBoard(ov.dataset.key, ov.dataset.t === 'Endless' ? 'ENDLESS INNINGS' : tourneyWeek(Math.max(1, currentLeagueIdx())).name); } catch (er) {} } });
  const kick = () => { if (O.on || window._matesMock) checkOvertakes(); else setTimeout(kick, 3000); }; setTimeout(kick, 9000);
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#eventsNavBtn')) setTimeout(checkOvertakes, 1500); }, true);
  // ---------- season honours card on the Profile, under the trophy cabinet
  const _rs = window.renderStatsScreen; if (typeof _rs === 'function') window.renderStatsScreen = function () { const r = _rs.apply(this, arguments);
    try { const h = H(), d = Math.max(h.bestDiv, tdivState().d), body = document.getElementById('statsBody'); if (!body || (typeof statsTab !== 'undefined' && statsTab !== 'career')) return r;
      let el = document.getElementById('v2honS'); if (!el) { el = document.createElement('div'); el.id = 'v2honS'; const cab = document.getElementById('v2cabS'); if (cab && cab.nextSibling) body.insertBefore(el, cab.nextSibling); else body.insertBefore(el, body.firstChild); }
      const aT = allTimeBest('tourney'), aE = allTimeBest('endless');
      el.innerHTML = `<div style="margin:4px 0 10px;padding:10px;border-radius:16px;border:3px solid #050A14;background:#14203a;font-family:'Lilita One',sans-serif;color:#fff"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">${divBadge(d, 24)}<span style="flex:1">WEEKLY HONOURS</span><span style="color:#FFC93A">BEST: ${TDIVS[d].name}</span></div>
        <div class="hn"><span>${h.wins}<small>WEEKLY WINS</small></span><span>${h.top10}<small>TOP 10s</small></span><span>${h.promos}<small>PROMOTIONS</small></span><span>${aT ? aT.s : '-'}<small>TOURNEY BEST</small></span><span>${aE ? aE.s : '-'}<small>ENDLESS BEST</small></span><span>${h.weeks}<small>WEEKS PLAYED</small></span></div></div>`;
    } catch (e) {} return r; };
})();

// ── First-time run fixes (Nov 30): Cup / Duels / Weekly tiles stay hidden until those modes unlock (4 matches),
// so a new player isn't sent to a locked Modes screen.
(function ftueRail() {
  const st = document.createElement('style'); st.textContent = `body.noCompete #hv2R{display:none!important}`; document.head.appendChild(st);
  const upd = () => { try { document.body.classList.toggle('noCompete', !featureOn('compete')); } catch (e) {} };
  upd(); flickyPulse(upd, 1500);
})();

// ── FTUE timing (Nov 30, research-led): locked-mode peek cards on Modes; the "challenge your mates" prompt after a new
// best sits at the top of the screen so it never covers the result buttons (still once per 20 h).
(function ftueTiming() {
  const st = document.createElement('style'); st.textContent = `
  .evPeek{display:flex;align-items:center;gap:10px;margin:8px 0 0;padding:8px;border-radius:14px;border:2px solid #050A14;background:#132a58;opacity:.75;filter:saturate(.55)}
  .evPeek i{flex:none;width:74px;height:50px;border-radius:10px;background:center/cover;filter:grayscale(.4) brightness(.8)}
  .evPeek span{flex:1;display:flex;flex-direction:column;font-family:'Lilita One',sans-serif;color:#fff;font-size:16px;text-align:left}.evPeek small{font:700 11px system-ui,sans-serif;color:#9fb3e0}
  .evPeek em{font-style:normal;font:12px 'Lilita One',sans-serif;color:#FFC93A;white-space:nowrap}
  #matesAsk{top:calc(max(var(--insT,0px),6px) + 2px)!important;bottom:auto!important;width:calc(100% - 16px)!important;max-width:420px;transform:translate(-50%,-14px)!important;opacity:0;visibility:hidden;
    transition:transform .3s cubic-bezier(.3,1.4,.5,1),opacity .2s,visibility 0s .3s!important;display:grid!important;grid-template-columns:1fr auto;align-items:center;column-gap:8px;row-gap:0!important;padding:7px 8px 7px 12px!important;border-radius:16px!important}
  #matesAsk.show{transform:translate(-50%,0)!important;opacity:1;visibility:visible;transition:transform .3s cubic-bezier(.3,1.4,.5,1),opacity .2s!important}
  #matesAsk b{grid-column:1;font-size:17px!important;line-height:1.05}#matesAsk span{grid-column:1;font-size:12px!important;line-height:1.25!important}
  #matesAsk div{grid-column:2;grid-row:1/3;margin:0!important;gap:6px!important}#matesAsk .maWa{flex:none!important;padding:0 12px;height:38px!important;font-size:14px!important}#matesAsk .maX{width:38px!important;height:38px!important}`;
  document.head.appendChild(st);
  // Dec 1 (Joe): the slim mates card sits over the coin bar only, and goes the moment the player taps anything else
  document.addEventListener('pointerdown', e => { const el = document.getElementById('matesAsk'); if (el && !el.contains(e.target)) { el.classList.remove('show'); setTimeout(() => el.remove(), 350); } }, true);
})();

// Dec 1 (Joe): pop-ups that arrive a few seconds after a match (mates code, mates ask, socials nudge) only show if the
// player is still on the result or Home — never over One Over, Modes, the Cup or any other screen they've moved to.
window.calmSpot = function () {
  try { if (document.querySelector('#bagConfirmOv.show, #offerPop.show, #p3pop.show, #p3rv.show, #wkRes.show')) return false;
    let h = document.elementFromPoint(innerWidth / 2, innerHeight / 2); while (h && h.parentElement && h.parentElement !== document.body) h = h.parentElement;
    return !!h && ['overlay', 'resultScreen', 'meRes', 'duelRes'].includes(h.id); } catch (e) { return true; } };
setTimeout(() => { try { ['maybeOfferCode', 'ask'].forEach(k => { const f = Mates[k]; if (typeof f !== 'function') return; Mates[k] = function () { if (!window.calmSpot()) return; return f.apply(this, arguments); }; }); } catch (e) {} }, 0);
(function () { const st = document.createElement('style'); st.textContent = `.bagConfirmCard{position:relative}.bagConfirmCard .bcX{position:absolute;right:8px;top:8px;width:34px;height:34px;border-radius:10px;border:2px solid #050A14;background:linear-gradient(#ff6a5a,#d42a1e);color:#fff;font:17px 'Lilita One',sans-serif;box-shadow:0 2px 0 #050A14;z-index:2}.bagConfirmCard:has(.bcX) .bagConfirmQ{padding:0 34px}`; document.head.appendChild(st); })();

// ── Psychology pass (Dec 1, Joe): one clear next step everywhere a new player stalls.
// Home: for the first 3 matches PLAY is the only thing asking for attention (no red/free badges, + pills dimmed), bigger PLAY
// with a "beat N" line. Result: one big NEXT MATCH, Continue becomes "<" top-left, extras smaller, day-one invite line.
// First ball: a moving finger shows the swipe beside the batter.
(function psychPass() {
  const st = document.createElement('style'); st.textContent = `
  body.newbie #hv2L .tg, body.newbie #hv2L .dt, body.newbie #inboxBtn .dt, body.newbie #menuChestBadge, body.newbie #homeCoinPill .hPlus, body.newbie #homeGemPill .hPlus, body.newbie #matesBtn{display:none!important}
  body.newbie #hv2L{opacity:.75}
  body.newbie #startBtn{animation:npPulse 1.8s ease-in-out infinite}
  @keyframes npPulse{0%,100%{box-shadow:0 6px 0 #8a5a00,0 0 0 0 rgba(255,214,90,.0)}50%{box-shadow:0 6px 0 #8a5a00,0 0 0 12px rgba(255,214,90,.35)}}
  #homePlayBtns{position:relative}#npBeat{position:absolute;left:50%;transform:translateX(-50%);top:calc(100% - 10px);z-index:3;white-space:nowrap;padding:2px 12px;border-radius:10px;background:#14203a;border:2px solid #050A14;font-size:13px!important;display:block;text-align:center;pointer-events:none;font:15px 'Lilita One',sans-serif;color:#fff;text-shadow:0 2px 0 #050A14;letter-spacing:.04em}#npBeat b{color:#FFC93A;font-weight:400}
  #resultScreen.npOne #rs-menuBtn{position:fixed!important;left:12px!important;top:calc(max(var(--insT,0px),6px) + 8px)!important;width:44px!important;height:44px!important;min-width:0!important;padding:0!important;border-radius:50%!important;font-size:0!important;color:transparent!important;overflow:hidden;z-index:50;display:grid!important;place-items:center;flex:none!important}
  #resultScreen.npOne #rs-menuBtn *{display:none!important}#resultScreen.npOne #rs-menuBtn,#resultScreen #r2Btns #rs-menuBtn.np{max-width:44px!important;min-width:44px!important;text-indent:-999px!important;white-space:nowrap!important}
  #resultScreen.npOne #r2Btns{grid-template-columns:1fr auto!important}
  body.npRes #homeProfileBtn{display:none!important}#resultScreen.npOne #r2Team{left:64px!important}#resultScreen.npOne #rs-menuBtn{max-height:44px!important;min-height:44px!important;box-sizing:border-box!important}
  #resultScreen.npOne #rs-menuBtn::after{content:'';width:12px;height:12px;border-left:3.5px solid #fff;border-bottom:3.5px solid #fff;transform:translateX(2px) rotate(45deg)}
  #resultScreen.npOne #rs-playAgainBtn{flex:1!important;width:auto!important;min-width:0!important;height:66px!important;font-size:26px!important;grid-column:1!important}
  #resultScreen.npOne #r2Double{height:36px!important;font-size:13px!important;opacity:.9}
  #npInvite{grid-column:1/-1;display:block;margin:4px auto 0;background:none;border:0;color:#9fd4ff;font:14px 'Lilita One',sans-serif;text-decoration:underline;text-underline-offset:3px}
  #npHand{position:fixed;left:50%;top:60%;z-index:60;width:64px;height:64px;margin-left:12px;transform-origin:32px 4px;pointer-events:none;display:none;filter:drop-shadow(0 4px 4px rgba(0,0,0,.5))}
  #npHand.on{display:block;animation:npSwipe 1.1s cubic-bezier(.3,.1,.3,1) infinite}
  @keyframes npSwipe{0%{transform:translate(-14px,40px) rotate(-12deg);opacity:0}15%{opacity:1}70%{transform:translate(26px,-70px) rotate(-12deg);opacity:1}100%{transform:translate(33px,-90px) rotate(-12deg);opacity:0}}
  #npHand i{position:absolute;left:24px;top:-2px;width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,.55);box-shadow:0 0 12px #fff}
  #npTrail{position:fixed;left:50%;top:60%;z-index:59;width:14px;height:130px;margin:4px 0 0 38px;border-radius:6px 6px 50% 50%/6px 6px 100% 100%;pointer-events:none;display:none;transform-origin:50% 0;
    background:linear-gradient(to bottom,rgba(255,255,255,.95),rgba(255,246,200,.8) 35%,rgba(255,214,120,.35) 70%,rgba(255,214,120,0));box-shadow:0 0 8px 1px rgba(255,240,190,.55);filter:blur(.8px)}
  #npTrail.on{display:block;animation:npTrail 1.1s cubic-bezier(.3,.1,.3,1) infinite}
  @keyframes npTrail{0%{transform:translate(-14px,40px) rotate(20deg) scaleY(0);opacity:0}15%{opacity:1}70%{transform:translate(26px,-70px) rotate(20deg) scaleY(1);opacity:1}100%{transform:translate(33px,-90px) rotate(20deg) scaleY(.6);opacity:0}}
  #npRing{position:fixed;z-index:58;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;border:4px solid #fff;pointer-events:none;display:none;box-shadow:0 0 14px rgba(255,214,90,.9)}
  #npRing.on{display:block;animation:npRing 1s ease-out infinite}
  @keyframes npRing{0%{transform:scale(.6);opacity:1}100%{transform:scale(1.8);opacity:0}}
  #npTip{position:fixed;left:50%;z-index:61;transform:translateX(-50%);padding:6px 14px;border-radius:12px;border:3px solid #050A14;background:#FFC93A;color:#4a2a0c;font:16px 'Lilita One',sans-serif;white-space:nowrap;pointer-events:none;display:none;box-shadow:0 4px 0 #050A14}
  #npTip.on{display:block;animation:npTipIn .3s ease-out}@keyframes npTipIn{0%{transform:translateX(-50%) scale(.7);opacity:0}100%{transform:translateX(-50%) scale(1);opacity:1}}
  #npNice{position:fixed;left:50%;z-index:62;transform:translateX(-50%);font:52px 'Lilita One',sans-serif;color:#FFC93A;-webkit-text-stroke:3px #5a2a00;text-shadow:0 6px 0 #5a2a00;pointer-events:none;opacity:0}
  #npNice.on{animation:npNice 1.4s cubic-bezier(.2,1.6,.4,1) forwards}
  @keyframes npNice{0%{transform:translateX(-50%) scale(.2);opacity:0}25%{transform:translateX(-50%) scale(1.15);opacity:1}70%{transform:translateX(-50%) scale(1);opacity:1}100%{transform:translateX(-50%) scale(1) translateY(-30px);opacity:0}}`;
  document.head.appendChild(st);
  const newbie = () => (career.matchesPlayed || 0) < 3;
  // home
  const tick = () => { try { const nb = newbie(); document.body.classList.toggle('newbie', nb);
      const btn = document.getElementById('startBtn'); if (!btn) return; let line = document.getElementById('npBeat');
      if (nb) { if (!line) { line = document.createElement('span'); line.id = 'npBeat'; (document.getElementById('homePlayBtns') || btn.parentElement).appendChild(line); }
        let tgt = 34; try { tgt = leagueTarget(THEMED_LEAGUES[selectedLeagueIdx()]); } catch (e) {} line.innerHTML = `NEXT MATCH · <b>BEAT ${tgt}</b>`; }
      else if (line) line.remove(); } catch (e) {} };
  tick(); flickyPulse(tick, 1200);
  // result
  const rsTick = () => { try { const rs = document.getElementById('resultScreen'); if (!rs) return; const vis = rs.classList.contains('rs-visible');
      const pa = document.getElementById('rs-playAgainBtn'); document.body.classList.toggle('npRes', !!vis); if (!vis || !pa) return; rs.classList.add('npOne'); const mb = document.getElementById('rs-menuBtn'); if (mb) { mb.classList.add('np'); mb.setAttribute('aria-label', 'Back'); }
      const lab = pa.firstChild && pa.firstChild.nodeType === 3 ? pa.firstChild : null; if (lab && /PLAY AGAIN/.test(lab.textContent)) lab.textContent = 'NEXT MATCH ';
      [...pa.childNodes].forEach(n => { if (n.nodeType === 3 && /PLAY AGAIN/.test(n.textContent)) n.textContent = n.textContent.replace('PLAY AGAIN', 'NEXT MATCH'); });
      pa.querySelectorAll('span,b').forEach(n => { if (n.children.length === 0 && /PLAY AGAIN/.test(n.textContent)) n.textContent = n.textContent.replace('PLAY AGAIN', 'NEXT MATCH'); });
      if ((career.matchesPlayed || 0) <= 2 && !document.getElementById('npInvite')) { const b = document.createElement('button'); b.id = 'npInvite'; b.textContent = 'Invite a mate · you both get a bag ›';
        const row = pa.parentElement; row.appendChild(b); b.onclick = e => { e.stopPropagation(); try { Mates.render(); document.getElementById('matesPanel').classList.add('show'); } catch (er) {} }; }
      if ((career.matchesPlayed || 0) > 2) { const b = document.getElementById('npInvite'); if (b) b.remove(); } } catch (e) {} };
  flickyPulse(rsTick, 300);
  // first-ball finger
  const hand = document.createElement('div'); hand.id = 'npHand'; hand.innerHTML = '<svg viewBox="0 0 64 64" width="64" height="64"><path d="M26 30V10a5 5 0 0 1 10 0v16l12 3c4 1 6 4 5 8l-3 16c-1 4-4 7-8 7H30c-3 0-5-1-7-4L13 40c-2-3-1-6 2-7 2-1 5 0 6 2l5 6z" fill="#fff" stroke="#050A14" stroke-width="3" stroke-linejoin="round"/></svg><i></i>';
  document.body.appendChild(hand); const trail = document.createElement('div'); trail.id = 'npTrail'; document.body.appendChild(trail);
  // ── first-match coach (Dec 1): hand on balls 1-2, back after two misses in a row; ring on the hitting spot; NICE! on the first hit; timing explained on ball 3
  const ring = document.createElement('div'); ring.id = 'npRing'; document.body.appendChild(ring);
  const tip = document.createElement('div'); tip.id = 'npTip'; document.body.appendChild(tip);
  const pop = document.createElement('div'); pop.id = 'npNice'; pop.textContent = 'NICE!'; document.body.appendChild(pop);
  let firstHit = false, explained = false, lastWord = null;
  const zonePx = () => { const cv = document.querySelector('canvas'); const r = cv.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + (PITCH_BOTTOM() - 30) / H * r.height }; };
  flickyPulse(() => { try {
      if ((career.matchesPlayed || 0) > 0 && !hand.classList.contains('on') && !tip.classList.contains('on')) return;   // Dec 1: idle after the first match
      const firstMatch = (career.matchesPlayed || 0) === 0 && window.chase && window.chase.mode === 'league';
      const log = (window.chase && window.chase.log) || [], n = log.length, missed2 = n >= 2 && [log[n - 1], log[n - 2]].every(v => v === 'W' || v === 0);
      const approaching = (state === 'ballcoming' && ball && ball.z >= (ball.zoneCenter || .92) - 0.3) || (typeof tutorialActive !== 'undefined' && tutorialActive && /SWIPE/.test(tutorialPrompt || ''));
      const inMenus = (() => { const ov = document.getElementById('overlay'), bn = document.getElementById('bottomNav'); return (ov && !ov.classList.contains('hidden')) || (bn && !bn.classList.contains('hidden')) || !!document.querySelector('#gameOverScreen.show, #resultScreen.rs-visible, #pauseMenu.show'); })();   // Dec 7 sweep: the swipe hand showed over menus after quitting the first match
      const coach = firstMatch && approaching && !inMenus && (n < 2 || missed2);
      const z = zonePx(), hx = window._gapBall ? 12 : 52; hand.style.left = (z.x + hx) + 'px'; hand.style.top = (z.y - 22) + 'px'; hand.style.marginLeft = '0'; trail.style.left = (z.x + hx + 20) + 'px'; trail.style.top = (z.y - 18) + 'px'; trail.style.marginLeft = '0'; trail.style.marginTop = '0';
      ring.style.left = z.x + 'px'; ring.style.top = z.y + 'px';
      hand.classList.toggle('on', !!coach); trail.classList.toggle('on', !!coach); ring.classList.remove('on'); window._npZonePulse = !!(firstMatch && n < 3);
      tip.classList.toggle('on', !!(coach && missed2 && n >= 2)); if (coach && missed2) { tip.textContent = 'SWIPE FASTER FOR A SIX!'; tip.style.top = (z.y + 52) + 'px'; }
      const tw = window._timingWord;
      if (firstMatch && tw && tw !== lastWord) { lastWord = tw;
        if (!firstHit) { firstHit = true; pop.style.top = (z.y + 40) + 'px'; pop.classList.remove('on'); void pop.offsetWidth; pop.classList.add('on'); try { hapticBig(); } catch (e) {} }
        else if (!explained && n >= 2) { explained = true; const m = { PERFECT: 'PERFECT TIMING = BIGGER HITS', GOOD: 'GOOD! SWIPE A FRACTION LATER FOR PERFECT', EARLY: 'EARLY · WAIT FOR THE BALL TO REACH THE CIRCLE', LATE: 'LATE · SWIPE A FRACTION SOONER' }[tw.text];
          if (m) { tip.textContent = m; tip.style.top = (z.y + 52) + 'px'; tip.classList.add('on', 'ex'); setTimeout(() => tip.classList.remove('on', 'ex'), 2600); } } }
      if (!firstMatch) { firstHit = false; explained = false; }
    } catch (e) {} }, 100);
})();

// ── First match, ball 2 (Dec 1, Joe): teach the gap. Short ball outside off, point left open, glowing wedge
// "HIT THE GAP FOR A FOUR", the hand demonstrates a cut. Off side = screen right (the bat side of our right-hander).
(function gapLesson() {
  const GAP = [72, 122];   // screen angles (0 = straight back past the bowler, + = right)
  const isBall2 = () => (career.matchesPlayed || 0) === 0 && window.chase && window.chase.mode === 'league' && ((window.chase.log || []).length === 1);
  const _sbs = window.startBallSequence;
  if (typeof _sbs === 'function') window.startBallSequence = function () {
    const r = _sbs.apply(this, arguments);
    try { if (isBall2()) {
      // short and wide outside off, a touch slower so there's time to see it
      ball.targetX = 0.6; ball.lineSide = 1; ball.turn = 0; ball.zoneCenter = 0.86; ballSpeed *= 0.8;
      // field: clear the right side between cover and third man, so point is open
      const right = fielders.filter(f => f.slotPool !== 'keeper' && Math.sin(f.angle * Math.PI / 180) > 0.25);
      right.forEach(f => { const a = f.angle; if (a > GAP[0] - 18 && a < GAP[1] + 18) f.angle = a < 97 ? GAP[0] - 28 : GAP[1] + 26; });
      layoutFielders(false); window._gapBall = true;
    } else { window._gapBall = false;
} } catch (e) {}
    return r; };
  const st = document.createElement('style'); st.textContent = `
  #gapW{position:fixed;inset:0;z-index:57;pointer-events:none;display:none}#gapW.on{display:block}
  #gapW .gl{animation:gapP 1.6s ease-in-out infinite}@keyframes gapP{50%{opacity:.75}}
  #gapW text{font:20px 'Lilita One',sans-serif;fill:#fff;stroke:#0d4a12;stroke-width:4px;paint-order:stroke}
  #npHand.gap.on{animation:npCut 1.1s cubic-bezier(.3,.1,.3,1) infinite}
  #npTrail.gap.on{animation:npCutT 1.1s cubic-bezier(.3,.1,.3,1) infinite}
  @keyframes npCut{0%{transform:translate(-30px,30px) rotate(-60deg);opacity:0}15%{opacity:1}70%{transform:translate(70px,20px) rotate(-60deg);opacity:1}100%{transform:translate(85px,18px) rotate(-60deg);opacity:0}}
  @keyframes npCutT{0%{transform:translate(-30px,30px) rotate(94deg) scaleY(0);opacity:0}15%{opacity:1}70%{transform:translate(70px,20px) rotate(94deg) scaleY(1);opacity:1}100%{transform:translate(85px,18px) rotate(94deg) scaleY(.6);opacity:0}}
  #gapNice{position:fixed;left:50%;z-index:62;transform:translateX(-50%);font:34px 'Lilita One',sans-serif;color:#7CE07C;-webkit-text-stroke:2px #0d4a12;text-shadow:0 4px 0 #0d4a12;pointer-events:none;opacity:0;white-space:nowrap}
  #gapNice.on{animation:npNice 1.6s cubic-bezier(.2,1.6,.4,1) forwards}`;
  document.head.appendChild(st);
  const w = document.createElement('div'); w.id = 'gapW'; document.body.appendChild(w);
  const nice = document.createElement('div'); nice.id = 'gapNice'; nice.textContent = 'THROUGH THE GAP!'; document.body.appendChild(nice);
  let drawnFor = -1, shown = false;
  flickyPulse(() => { try {
      if (!window._gapBall && !w.classList.contains('on')) { shown = false; return; }
      const cv = document.querySelector('canvas'), rc = cv.getBoundingClientRect(), sx = rc.width / W, sy = rc.height / H;
      const bx = rc.left + rc.width / 2, by = rc.top + (PITCH_BOTTOM() - 30) * sy;
      const on = !!window._gapBall && (state === 'ready' || state === 'ballcoming');
      if (on && drawnFor !== innerWidth) { drawnFor = innerWidth; const R = Math.min(rc.width * .5, 200);
        const pt = a => [bx + Math.sin(a * Math.PI / 180) * R, by - Math.cos(a * Math.PI / 180) * R * .8];
        const [x1, y1] = pt(GAP[0]), [x2, y2] = pt(GAP[1]), [lx, ly] = pt((GAP[0] + GAP[1]) / 2);
        const d = `M${bx + 20},${by} L${x1},${y1} A${R},${R * .8} 0 0 1 ${x2},${y2} Z`;
        w.innerHTML = `<svg width="100%" height="100%"><defs>
          <radialGradient id="gapG" gradientUnits="userSpaceOnUse" cx="${bx}" cy="${by}" r="${R}"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset=".3" stop-color="#b8f58a" stop-opacity=".8"/><stop offset=".7" stop-color="#7CE07C" stop-opacity=".45"/><stop offset="1" stop-color="#4fc43a" stop-opacity="0"/></radialGradient>
          <radialGradient id="gapS" gradientUnits="userSpaceOnUse" cx="${bx}" cy="${by}" r="${R}"><stop offset="0" stop-color="#fff" stop-opacity="0"><animate attributeName="offset" values="0;.75" dur="1.3s" repeatCount="indefinite"/></stop><stop offset=".12" stop-color="#fff" stop-opacity=".7"><animate attributeName="offset" values=".12;.9" dur="1.3s" repeatCount="indefinite"/></stop><stop offset=".24" stop-color="#fff" stop-opacity="0"><animate attributeName="offset" values=".24;1" dur="1.3s" repeatCount="indefinite"/></stop></radialGradient>
          <filter id="gapB" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter></defs>
          <g filter="url(#gapB)"><path class="gl" d="${d}" fill="url(#gapG)"/><path d="${d}" fill="url(#gapS)"/></g>
          <text x="${Math.min(lx - 6, innerWidth - 70)}" y="${ly + 58}" text-anchor="middle">HIT THE GAP</text></svg>`; }
      w.classList.toggle('on', on);
      const h = document.getElementById('npHand'), t = document.getElementById('npTrail'); if (h) h.classList.toggle('gap', !!window._gapBall); if (t) t.classList.toggle('gap', !!window._gapBall);
      if (window._gapBall && state === 'hit' && !shown) { shown = true; const a = shotHistory[shotHistory.length - 1];
        if (a != null && a > GAP[0] - 8 && a < GAP[1] + 8) { nice.style.top = (by + 40) + 'px'; nice.classList.remove('on'); void nice.offsetWidth; nice.classList.add('on'); try { hapticBig(); } catch (e) {} } }
      if (!window._gapBall) shown = false;
    } catch (e) {} }, 80);
})();

// game's own yellow hitting zone pulses for the first 3 balls of the first match (replaces the extra white ring)
(function () { const _dz = window.drawZoneIndicator; if (typeof _dz !== 'function') return;
  window.drawZoneIndicator = function () { if (!window._npZonePulse || state !== 'ballcoming' || tutorialActive) return _dz.apply(this, arguments);
    const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 150), r = 35 + 6 * pulse;
    ctx.fillStyle = `rgba(244,208,63,${0.4 + 0.25 * pulse})`; ctx.beginPath(); ctx.arc(W / 2, PITCH_BOTTOM() - 30, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(244,208,63,${0.8 + 0.2 * pulse})`; ctx.lineWidth = 2; ctx.stroke(); }; })();

// ── First match is an exhibition at Melbourne (Dec 1, Joe): show the big stage first, then the climb starts in the gully.
(function showcaseFirst() {
  const _r = window.rollStadiumConditions; if (typeof _r !== 'function') return;
  window.rollStadiumConditions = function () {
    const first = (career.matchesPlayed || 0) === 0 && !window._modeScene && !new URLSearchParams(location.search).get('scene');
    window._showcase = first;
    if (first) { window._modeScene = 'ta_mcg'; try { return _r.apply(this, arguments); } finally { window._modeScene = null; } }
    return _r.apply(this, arguments); };
  // after the exhibition: point them at where the real climb starts
  flickyPulse(() => { try { if (!window._showcase || (career.matchesPlayed || 0) !== 1) return; const rs = document.getElementById('resultScreen'); if (!rs || !rs.classList.contains('rs-visible')) return;
      if (document.getElementById('scJourney')) return; const b = document.createElement('div'); b.id = 'scJourney';
      b.innerHTML = '<b>EXHIBITION OVER!</b><span>Now your career starts in the gully. Win to climb the leagues</span>';
      rs.appendChild(b); setTimeout(() => { b.classList.add('off'); setTimeout(() => b.remove(), 600); }, 4200); } catch (e) {} }, 400);
  const st = document.createElement('style'); st.textContent = `#scJourney{position:fixed;left:50%;top:calc(max(var(--insT,0px),6px) + 62px);transform:translateX(-50%);z-index:70;width:min(340px,88vw);padding:10px 14px;border-radius:16px;border:3px solid #050A14;background:linear-gradient(#2b5fb8,#173168);box-shadow:0 0 0 2px #FFC93A inset,0 5px 0 #050A14;color:#fff;font-family:'Lilita One',sans-serif;text-align:center;animation:scIn .45s cubic-bezier(.2,1.6,.4,1);transition:opacity .5s}
  #scJourney b{display:block;font-weight:400;font-size:20px;color:#FFC93A}#scJourney span{font-size:13px}#scJourney.off{opacity:0}@keyframes scIn{0%{transform:translateX(-50%) scale(.6);opacity:0}100%{transform:translateX(-50%) scale(1);opacity:1}}`;
  document.head.appendChild(st);
})();

// ── Analytics check (Dec 1): the events we need to replace the simulations with real numbers. All go through track().
(function analyticsV22() {
  const once = (k, data) => { try { const s = SAVE.section('funnel'); if (s[k]) return; s[k] = Date.now(); SAVE.save(); track('funnel_' + k, Object.assign({ m: career.matchesPlayed || 0, s: (SAVE.section('match').sessions || 0) }, data || {})); } catch (e) {} };
  window.funnelOnce = once;
  flickyPulse(() => { try { const n = career.matchesPlayed || 0; [1, 2, 3, 5, 10, 20, 50].forEach(k => { if (n >= k) once('match' + k + '_end', { won: window._lastWon ? 1 : 0 }); }); } catch (e) {} }, 2000);
  once('first_open');
  // milestone funnel from existing events
  const _t = window.track;
  window.track = function (name, data) { const r = _t.apply(this, arguments);
    try { const n = career.matchesPlayed || 0;
      if (name === 'match_start') { if (n === 0) once('match1_start'); if (n === 1) once('match2_start'); }
      if (name === 'match_end') window._lastWon = !!(data && data.won);
      if (name === 'bag_open') once('first_bag_open');
      if (name === 'purchase' || name === 'offer_bought') once('first_purchase', { what: (data && (data.offer || data.product)) || '' });
      if (name === 'feature_unlocked' && /compete/.test((data && data.features) || '')) once('modes_unlocked');
      if (name === 'duel_end') once('first_duel');
      if (name === 'creator_skip') once('player_skipped');
    } catch (e) {}
    return r; };
  // where each reward video came from (last thing tapped)
  let lastTap = '';
  document.addEventListener('pointerdown', e => { try { const el = e.target.closest('button,[data-mode],[data-pass],[data-act],[data-shelf],.hv2b'); if (!el) return;
      lastTap = el.id || (el.dataset && (el.dataset.mode || el.dataset.act || el.dataset.shelf)) || String(el.className || '').split(' ')[0] || el.tagName; } catch (er) {} }, true);
  const _rv = window.showRewardedVideo;
  if (typeof _rv === 'function') window.showRewardedVideo = function (ok, fail) { const place = lastTap || 'unknown', t0 = Date.now(); track('ad_rewarded_start', { place, m: career.matchesPlayed || 0 });
    return _rv.call(this, function () { track('ad_rewarded_done', { place, secs: Math.round((Date.now() - t0) / 1000) }); return ok && ok.apply(this, arguments); }, function () { track('ad_rewarded_fail', { place }); return fail && fail.apply(this, arguments); }); };
  // full-screen ads
  const hookI = () => { const A = window._admob; if (!A || !A.showInterstitial) return setTimeout(hookI, 3000); if (A._fcHooked) return; A._fcHooked = 1; const _si = A.showInterstitial.bind(A);
    A.showInterstitial = function () { track('ad_interstitial', { m: career.matchesPlayed || 0 }); return _si.apply(this, arguments); }; };
  hookI();
  // first-match coaching: first swipe timing, gap lesson, leaving mid-match
  let lastTW = null, firstSwipeDone = false;
  flickyPulse(() => { try { if ((career.matchesPlayed || 0) > 0) return; const tw = window._timingWord; if (!tw || tw === lastTW) return; lastTW = tw;
      const n = ((window.chase && window.chase.log) || []).length;
      if (!firstSwipeDone) { firstSwipeDone = true; once('first_swipe', { word: tw.text }); }
      if (window._gapBall) setTimeout(() => { const a = shotHistory[shotHistory.length - 1]; once('gap_lesson', { hit_gap: a != null && a > 64 && a < 130 ? 1 : 0, angle: Math.round(a || 0) }); }, 300);
    } catch (e) {} }, 150);
  document.addEventListener('visibilitychange', () => { try { if (document.visibilityState !== 'hidden' || (career.matchesPlayed || 0) > 0) return; if (!window.chase || typeof state === 'undefined' || state === 'menu') return;
      track('ftue_left_mid_match', { ball: ((window.chase.log) || []).length, runs: typeof runs !== 'undefined' ? runs : 0 }); } catch (e) {} });
  // first 3 matches: what they tap on the result screen and first tap on Home
  document.addEventListener('click', e => { try { const n = career.matchesPlayed || 0; if (n < 1 || n > 3) return; const el = e.target.closest('button,.hv2b,#homeLeagueCard,#homePlayer'); if (!el) return;
      const rs = document.getElementById('resultScreen'); const id = el.id || String(el.className || '').split(' ')[0];
      if (rs && rs.classList.contains('rs-visible') && el.closest('#resultScreen, #npInvite')) { once('result_tap_m' + n, { tap: id }); return; }
      if (typeof onHomeOnly === 'function' && onHomeOnly()) once('home_tap_m' + n, { tap: id }); } catch (er) {} }, true);
  // Pass, mates, starter
  document.addEventListener('click', e => { try { const t = e.target;
      if (t.closest('[data-p3pop]')) track('pass_popup', { which: t.closest('[data-p3pop]').dataset.p3pop });
      if (t.closest('[data-p3rw]')) track('pass_preview', { tier: t.closest('[data-p3rw]').dataset.p3rw });
      if (t.closest('#passPanel [data-pass]')) track('pass_claim', { tier: t.closest('[data-pass]').dataset.pass });
      if (t.closest('[data-buypass]')) track('pass_buy_tap', { plus: t.closest('[data-buypass]').dataset.buypass === 'plus' ? 1 : 0 });
      if (t.closest('[data-mboard]')) track('mates_board_open', { from: 'modes', board: t.closest('[data-mboard]').dataset.mboard });
      if (t.closest('[data-mbt="m"]')) track('mates_board_open', { from: 'result' });
      if (t.closest('[data-mbinv],[data-mbinv2],#npInvite')) track('mates_invite_tap', { from: t.closest('#npInvite') ? 'first_result' : 'mates_board' });
      if (t.closest('#ofNo')) track('offer_dismissed', {});
    } catch (er) {} }, true);
  const _rp = window.renderPass; if (typeof _rp === 'function') window.renderPass = function () { try { const pp = document.getElementById('passPanel'); if (!(pp && pp.classList.contains('show'))) track('pass_open', { tier: passTier(), premium: passState().premium ? 1 : 0 }); once('first_pass_open'); } catch (e) {} return _rp.apply(this, arguments); };
})();
(function () { const st = document.createElement('style'); st.textContent = `.sgRoad{display:block;margin-top:8px;padding:3px 12px;border-radius:10px;background:rgba(255,201,58,.14);border:1.5px solid rgba(255,201,58,.6);color:#FFC93A;font:12px 'Lilita One',sans-serif;letter-spacing:.06em}`; document.head.appendChild(st); })();

// Dec 1 (Joe, sweep 5 + 6): full-screen Modes and Settings scroll under a soft strip at the top (nothing shows behind
// the Dynamic Island) and fade out above the home bar at the bottom (nothing sits in the swipe-up zone).
(function islandStrips() {
  const st = document.createElement('style'); st.textContent = `
  #competePanel.fs::before,#settingsPanel.fs::before{content:'';position:absolute;left:0;right:0;top:0;height:calc(var(--hdrTop,8px) + 6px);background:linear-gradient(#10275a 75%,rgba(16,39,90,0));z-index:5;pointer-events:none}
  #competePanel.fs::after,#settingsPanel.fs::after{content:'';position:absolute;left:0;right:0;bottom:0;height:calc(env(safe-area-inset-bottom,0px) + 10px);background:linear-gradient(rgba(1,22,44,0),#01162C 55%);z-index:5;pointer-events:none}
  #competePanel.fs .sheet,#settingsPanel.fs .sheet{padding-bottom:calc(24px + env(safe-area-inset-bottom,0px))!important}`;
  document.head.appendChild(st);
})();

// Dec 1 (Joe, sweep 2): gold/info messages never get cut off. A message too wide for the phone first gets smaller
// text, then wraps onto two centred lines.
(function fitMessages() {
  const st = document.createElement('style'); st.textContent = `
  #fxLayer .fxToast.fxSm{font-size:15px;letter-spacing:.02em}
  #fxLayer .fxToast.fxWrap{white-space:normal;text-overflow:clip;text-align:center;line-height:1.15;padding-top:7px;padding-bottom:7px;border-radius:18px}
  #fxLayer .fxPill.fxSm{font-size:18px}#fxLayer .fxPill.fxWrap{white-space:normal;text-align:center;line-height:1.1;max-width:calc(100vw - 32px);box-sizing:border-box}`;
  document.head.appendChild(st);
  const over = el => el.classList.contains('fxPill') ? el.scrollWidth > innerWidth - 28 : el.scrollWidth > el.clientWidth + 1;
  function fit() { try { document.querySelectorAll('#fxLayer .fxToast:not([data-fit]), #fxLayer .fxPill:not([data-fit])').forEach(el => { el.dataset.fit = 1;
    if (!over(el)) return; el.classList.add('fxSm'); if (over(el)) el.classList.add('fxWrap'); }); } catch (e) {} }
  const _sm = window.showMessage; if (typeof _sm === 'function') window.showMessage = function () { const r = _sm.apply(this, arguments); fit(); return r; };
})();

// Dec 1 (Joe, sweep 3): compact layout for short phones (iPhone SE and similar, under 700px tall). Bigger phones are untouched.
// Result: the cup steps aside so the score isn't covered. Duel / One Over / Tournament / Endless: tighter art and rows so
// every button fits on screen.
(function shortPhones() {
  const st = document.createElement('style'); st.textContent = `@media (max-height:700px){
  #resultScreen.r2.cupWin .r2cup{display:none!important}
  #resultScreen.r2.cupWin #r2HeroR{top:calc(max(var(--insT,0px),6px) + 62px)!important}
  #resultScreen.r2 #r2HeroR #r2Ribbon{font-size:34px!important;padding:2px 12px!important}
  #resultScreen.r2 #r2HeroR #r2Runs{font-size:64px!important}
  #resultScreen.r2 #r2StatLine{display:none}
  #resultScreen.r2 #r2Prog{display:none}
  #resultScreen.r2 .r2Rew{height:86px!important}#resultScreen.r2 .r2Rew .hIco{width:34px!important;height:34px!important}
  #resultScreen.r2 .r2Rew img#r2BagImg{width:54px!important;height:42px!important}#resultScreen.r2 .r2Rew b{font-size:22px!important}
  #duelRes{padding-top:calc(var(--insT,0px) + 6px)!important;gap:8px!important}
  .dr2Hero{height:200px!important}
  .drCard{gap:7px!important;padding:12px 10px 10px!important}
  .drTile{padding:5px 4px 6px!important}.drTile img{height:40px!important}.drTile .hIco{width:36px!important;height:36px!important;margin:1px 0!important}.drTile b{font-size:19px!important}
  .drChatW{display:none!important}
  #ooScr .ooRow{height:40px}#ooScr .ooRow img{width:46px;height:34px}#ooScr .ooRow .nm{height:32px;font-size:16px}#ooScr .ooRow .rn{height:34px;font-size:19px}
  #ooScr .ooLad{gap:5px}
  #ooScr .ooBtns,#ooRes .ooBtns{top:auto!important;bottom:calc(env(safe-area-inset-bottom,0px) + 28px)}
  #ooScr .ooBtn,#ooRes .ooBtn{height:60px}
  #ooScr .ooFoot{top:auto!important;bottom:calc(env(safe-area-inset-bottom,0px) + 6px);font-size:12px}
  #ooRes .ooNxt{top:auto!important;bottom:calc(env(safe-area-inset-bottom,0px) + 100px)}
  #meRes .hero{height:140px!important}#meRes .hero canvas{height:150px!important}#meRes .hero .spot{height:170px}
  #meRes .sc{padding-bottom:10px!important}#meRes .sc .n{font-size:54px!important}
  #meRes .nx{padding:6px 10px!important;margin-top:6px!important}#meRes .nx .l img{height:26px}
  #meRes .bd{flex:1 1 auto;min-height:112px;overflow-y:auto!important}
  #meRes .bt{padding-top:8px!important}#meRes .bt .shb{height:46px!important;margin-bottom:8px!important}#meRes .bt button.ag{height:52px!important}
  }`;
  document.head.appendChild(st);
})();

// Dec 1: a Home message never follows the player onto another screen (e.g. "Free bag waiting" over One Over).
(function toastStaysPut() {
  const where = () => { try { let h = document.elementFromPoint(innerWidth / 2, innerHeight / 2); while (h && h.parentElement && h.parentElement !== document.body) h = h.parentElement; return h && h.id === 'fxLayer' ? '' : (h && h.id) || ''; } catch (e) { return ''; } };
  const _sm = window.showMessage; if (typeof _sm === 'function') window.showMessage = function () { const r = _sm.apply(this, arguments);
    try { const w = where(); document.querySelectorAll('#fxLayer .fxToast:not([data-scr])').forEach(t => t.dataset.scr = w || '?'); } catch (e) {} return r; };
  flickyPulse(() => { const ts = document.querySelectorAll('#fxLayer .fxToast[data-scr]'); if (!ts.length) return; const w = where(); if (!w) return;
    ts.forEach(t => { if (t.dataset.scr !== '?' && t.dataset.scr !== w) t.remove(); }); }, 300);
})();

// Dec 2 (Joe): Pass skin — painted mowed-outfield background, wicket-strip road (loops), tier balls (gold/red/grey),
// tick, XP pill, back button, task icons. Reward boxes, cap, tier-30 pin, premium bar, bank and tasks panel stay the game's own UI.
(function passSkin() {
  const U = n => `url(assets/ui/pass/${n}.webp)`;
  const st = document.createElement('style'); st.textContent = `
  #passPanel .p3bg{background:${U('grass')} center/cover no-repeat,#3f7d2c!important;filter:none!important;transform:none!important;inset:0!important}
  #passPanel .p3road{background:transparent!important;border-color:transparent!important}
  #passPanel .p3lane{background:none!important}
  #passPanel .p3c.pt{transform:translateY(-24px)}#passPanel .p3c.ft{transform:translateY(14px)}
  #passPanel .p3card{width:100px!important}#passPanel .p3c.ms .p3card{width:100px!important;margin:0!important}
  #passPanel .p3deal2 .tx small{display:none!important}#passPanel .p3deal2 .tx b{font-size:22px!important}#passPanel.p3 .p3deal2 .tx b{font-size:22px!important}
  #passPanel .p3.v4{padding-top:calc(max(var(--insT,0px),6px))!important}
  @media (max-height:760px){#passPanel.p3 .p3task{margin-bottom:0!important}#passPanel .p3lane,#passPanel .p3pin{zoom:.88}#passPanel.p3 .p3c.pt{transform:translateY(-4px)}#passPanel.p3 .p3deal2 .tx small{font-size:10.5px!important}#passPanel.p3 .p3deal2 .tx b{font-size:18px!important}#passPanel .p3deal2 small{font-size:10px}#passPanel .p3task{padding:6px 12px 8px!important}#passPanel .p3task .dt .ring{max-width:36px}}
  #passPanel .p3strip{background:${U('wicket')} 0 50%/auto 100% repeat-x!important;border:0!important;height:62px!important;margin-top:-31px!important;box-shadow:0 6px 10px rgba(0,0,0,.25)!important}
  #passPanel .p3strip::before{content:'';position:absolute;left:0;right:0;top:4px;bottom:4px;pointer-events:none;z-index:1;background:repeating-linear-gradient(90deg,rgba(255,255,255,.9) 0 4px,transparent 4px 118px)}
  #passPanel .p3strip i{background:linear-gradient(#9cf06a,#4fc43a 55%,#2f9a26)!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.55),inset 0 -3px 0 rgba(0,0,0,.18),0 0 12px rgba(140,255,110,.7)!important;border-right:3px solid #fff!important}
  /* tier balls */
  #passPanel .p3ball{background:${U('ball_grey')} center/100% 100% no-repeat!important;border:0!important;box-shadow:none!important;color:#fff;text-shadow:0 2px 0 #050A14,0 0 3px #050A14}
  #passPanel .p3ball.on{background-image:${U('ball_gold')}!important;color:#4a2a0c;text-shadow:0 1px 0 #fff6c0}
  #passPanel .p3ball.now{background-image:${U('ball_red')}!important}
  /* reward tiles */
  #passPanel .p3tick{font-size:0!important;background:${U('tick')} center/58% auto no-repeat!important;text-shadow:none!important}
  /* road bits */
  /* header + panels */
  #passPanel .p3cap{background:${U('cap')} center/contain no-repeat!important}#passPanel .p3cap svg{visibility:hidden}
  #passPanel .p3deal2{position:relative;overflow:visible!important;padding-left:92px!important}#passPanel .p3deal2 .tx small{display:block;font-size:12.5px!important;line-height:1.15;white-space:nowrap}#passPanel .p3deal2 .tx b{font-size:20px!important}@media (max-height:760px){#passPanel .p3deal2 .p3cap{width:88px!important;height:76px!important;transform:translateY(-50%) rotate(-12deg)!important;left:-12px!important}#passPanel .p3deal2{padding-left:94px!important}}
  #passPanel .p3deal2 .p3cap{position:absolute!important;left:-16px!important;top:50%!important;right:auto!important;width:104px!important;height:90px!important;transform:translateY(-50%) rotate(-12deg)!important;margin:0!important;filter:drop-shadow(0 4px 0 rgba(0,0,0,.35))!important;z-index:2}
  #passPanel .p3rib{display:none!important}#passPanel .p3strip i s{display:none!important}
  #passPanel .p3ball{z-index:2}
  #passPanel .p3col:has(.p3c.ms)::after{content:'';position:absolute;left:50%;top:50%;width:32px;height:54px;margin:-62px 0 0 -16px;background:${U('stumps')} center bottom/contain no-repeat;z-index:1;pointer-events:none;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))}
  #passPanel .p3pin{display:none!important}
  #passPanel .p3end{display:none!important}
  #passPanel .p3task{margin-bottom:18px!important}
  #passPanel .p3claim{font-family:'Lilita One',sans-serif!important;color:#fff6df!important;-webkit-text-stroke:6px #0b0f24!important;paint-order:stroke fill;text-shadow:0 3px 0 #0b0f24!important;transform:translateY(-50%)!important}
  #passPanel .p3task{background:linear-gradient(#243a78,#14224a)!important;border:3px solid #0b0f24!important;box-shadow:inset 0 0 0 3px #d9a63a,inset 0 0 0 5px #0b0f24,inset 0 8px 0 5px rgba(255,255,255,.08),0 4px 0 #050A14!important;color:#fff!important;padding:10px 14px 12px!important}
  #passPanel .p3task .hd,#passPanel .p3task .hd *{color:#fff}#passPanel .p3task .hd em{color:#ffd34d}
  #passPanel .p3task .dt b{color:#ffd34d!important;-webkit-text-stroke:2px #0b0f24;paint-order:stroke fill}
  #passPanel .p3task .dt .ring{background:conic-gradient(#1fa64a var(--p),#0b0f24 0)!important}
  #passPanel .p3task .dt .ic.pskin{background-color:transparent!important;background-size:100% 100%!important;background-repeat:no-repeat!important}
  #passPanel .p3task .dt .ic.pskin img{display:none}`;
  document.head.appendChild(st);
  // task icons: swap the game icon for the matching painted Pass icon
  const MAP = [['icon_duel', 'ti_bats'], ['7cae0f596ea0', 'ti_trophy'], ['comet_ball', 'ti_ball'], ['ball', 'ti_ball'], ['d33fb6cc1e7a', 'ti_bag'], ['8e3391b73307', 'ti_bag'], ['bat', 'ti_bat']];
  const skin = () => document.querySelectorAll('#passPanel .p3task .dt .ic:not(.pskin)').forEach(ic => { const im = ic.querySelector('img'); const src = im ? im.getAttribute('src') || '' : '';
    let k = (MAP.find(m => src.includes(m[0])) || [])[1]; if (!k && ic.querySelector('em')) k = 'ti_star'; if (!k) return;
    ic.classList.add('pskin'); ic.style.backgroundImage = U(k); const em = ic.querySelector('em'); if (em) em.style.visibility = 'hidden'; });
  flickyPulse(skin, 250);
})();

// Dec 2: on short phones the road is zoomed down, so re-centre on the current tier after the Pass opens.
(function passZoomCentre() {
  const _r = window.renderPass; if (typeof _r !== 'function') return;
  window.renderPass = function () { const keep = window._p3keep != null; const out = _r.apply(this, arguments);
    if (!keep && matchMedia('(max-height:760px)').matches) setTimeout(() => { try { const road = document.querySelector('#passPanel .p3road'), b = road && road.querySelector('.p3ball.now');
      if (b) { const rr = road.getBoundingClientRect(), br = b.getBoundingClientRect(); road.scrollLeft += (br.left + br.width / 2) - (rr.left + rr.width * 0.4); } } catch (e) {} }, 60);
    return out; };
})();

// Dec 2 (Joe, art pass): painted mythic kit teasers, sticker packs, album icon, One Over emblem + ground, Cup VS arena.
(function artPassDec2() {
  const A = n => `assets/ui/art/${n}.webp`;
  const st = document.createElement('style'); st.textContent = `
  .kbMyth .sil{-webkit-mask:none!important;mask:none!important;background:var(--mi) center/contain no-repeat!important;filter:brightness(.55) saturate(.8) drop-shadow(0 0 8px rgba(200,120,255,.6))}
  .kbMyth .q{top:32%}
  .kbItem.kbMyth{border:0!important;border-radius:0!important;box-shadow:none!important;filter:drop-shadow(0 0 8px rgba(200,90,255,.5))!important}
  .kbMyth .in{background:none!important;inset:12% 17% 11%!important}.kbMyth .in b{font-size:10px!important;letter-spacing:0!important}.kbMyth .in small{font-size:8px!important;letter-spacing:0!important}
  #ooScr .ooArt,#ooRes .ooArt,#ooScr .ooArt.sp,#ooRes .ooArt.sp{background-image:url(${A('oo_bg')})!important;background-position:center top!important}
  #ooScr .ooArt:after,#ooRes .ooArt:after{background:linear-gradient(rgba(6,14,34,.05) 0,rgba(6,14,34,.2) 30%,rgba(8,20,48,.55) 55%,rgba(5,13,32,.85) 100%)!important}
  .ooTop .lg img{width:34px!important;height:34px!important;object-fit:contain}
  .albPill i{width:34px!important;height:34px!important;margin:-6px 0 -6px -4px;background:var(--albIco,url(${A('album_v_blue')})) center/contain no-repeat!important}.albPill i:before,.albPill i:after{display:none!important}
  .spImg{position:relative;width:100%;height:100%;filter:drop-shadow(0 6px 5px rgba(0,0,0,.45))}
  .spImg>img.pk{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transform:rotate(-6deg)}
  .spImg>img.bd{position:absolute;left:6%;top:24%;width:88%;height:44%;filter:drop-shadow(0 2px 0 #050A14) drop-shadow(0 0 3px rgba(255,255,255,.6));object-fit:contain;transform:rotate(-6deg)}
  .spImg>b{position:absolute;left:0;right:0;bottom:14%;text-align:center;font:400 11px 'Lilita One',sans-serif;color:#fff;-webkit-text-stroke:3px #050A14;paint-order:stroke fill;transform:rotate(-6deg)}`;
  document.head.appendChild(st);
  // mythic teaser: show the painted mythic piece for that slot, darkened, behind the "?"
  const _m = window.kbMythicSoon; if (typeof _m === 'function') window.kbMythicSoon = slot => _m(slot).replace(/--kbFrame:[^;"]*/, `--kbFrame:url(${A('myth_frame')})`).replace('<i class="sil" style="', `<i class="sil" style="--mi:url(${A('myth_' + slot)});`);
  // sticker packs: painted foil pack (gold for the gold/finale pack, blue otherwise) with the league badge on the front
  if (typeof window.stickerPackSVG === 'function') window.stickerPackSVG = (c1, c2, band, badge) => { const gold = /ffd34d|ffc93a|gold/i.test(String(c1)) || /NEW ONE|GOLD/i.test(String(band));
    return `<div class="spImg"><img class="pk" alt="" src="${A(gold ? 'pack_gold' : 'pack_blue')}"></div>`; };
  // Cup VS arena: the face-off before a Cup match uses its own purple-gold arena
  const cupVs = () => { const el = document.querySelector('#duelVs.cupVs'); if (el && !/cup_vs/.test(el.style.backgroundImage))
    el.style.backgroundImage = `linear-gradient(rgba(5,10,20,.15) 0%,rgba(5,10,20,0) 30%,rgba(5,10,20,.2) 62%,rgba(5,10,20,.85) 88%),url(${A('cup_vs')})`; };
  flickyPulse(cupVs, 250);
})();

// Dec 2 (Joe): sticker packs as rewards — Pass road, shop bundles, album page bonus, and a rare surprise pack after a win.
(function packRewards() {
  const A = n => `assets/ui/art/${n}.webp`, PER = 5;
  // several packs open one after another (5 stickers each), not all at once
  let queue = 0, qTitle = '', qTot = 0;
  const openOne = () => { if (queue <= 0 || !window.albumGive) return; const n = qTot - queue + 1; queue--; window.albumGive('pack', PER, qTitle.replace('#', n)); };
  const give = (packs, title) => { if (!window.albumGive) return ''; queue = packs; qTot = packs; qTitle = packs > 1 ? `PACK # OF ${packs}` : (title || 'STICKER PACK'); if (packs > 1) qTitle = `${title || 'STICKER PACKS'} · ` + qTitle; openOne(); return `${packs * PER} STICKERS`; };
  document.addEventListener('click', e => { if (queue > 0 && e.target && e.target.closest && e.target.closest('#v2pack [data-v2back], #v2pack .v2x, #v2pack [aria-label="Close"]')) setTimeout(openOne, 450); }, true);
  // reward type { pack: n, img }
  const _gr = window.grantReward; if (typeof _gr === 'function') window.grantReward = function (r) {
    if (r && r.pack) { const rest = Object.assign({}, r); ['pack', 'img', 'title'].forEach(k => delete rest[k]); const l1 = give(r.pack, r.title || (r.pack > 1 ? `${r.pack} STICKER PACKS` : 'STICKER PACK'));
      const l2 = Object.keys(rest).length ? _gr.call(this, rest) : ''; return [l1, l2].filter(Boolean).join(' + '); }
    return _gr.apply(this, arguments); };
  const _rl = window.rewardLabel; if (typeof _rl === 'function') window.rewardLabel = function (r) { if (r && r.pack) return r.pack > 1 ? `${r.pack} STICKER PACKS` : 'STICKER PACK'; return _rl.apply(this, arguments); };
  // 1. Pass road: free tiers 8 and 20 give a pack; premium 12 gives 3 gold packs, premium 26 gives 5
  const on = () => { try { return (career.matchesPlayed || 0) >= 10; } catch (e) { return false; } };
  const _pr = window.passReward; if (typeof _pr === 'function') window.passReward = function (tier, premium) {
    if (on()) { if (!premium && (tier === 8 || tier === 20)) return { pack: 1, img: A('pack_mini_blue') };
      if (premium && tier === 12) return { pack: 3, img: A('pack_multi3') };
      if (premium && tier === 26) return { pack: 5, img: A('pack_multi5') }; }
    return _pr.apply(this, arguments); };
  // 2. Shop bundles under the single pack: 3 for 160, 5 for 250, 10 for 450 gems
  const B = [{ n: 3, gems: 160, img: 'pack_multi3', name: '3 STICKER PACKS', tag: 'SAVE 11%' }, { n: 5, gems: 250, img: 'pack_multi5', name: '5 STICKER PACKS', tag: 'SAVE 17%' }, { n: 10, gems: 450, img: 'pack_box10', name: 'BOX OF 10 PACKS', tag: 'BEST VALUE' }];
  const st = document.createElement('style'); st.textContent = `.pkBun{display:flex;align-items:center;gap:10px;margin:8px 0 0;padding:8px 10px;border-radius:16px;border:3px solid #050A14;background:linear-gradient(#1c3466,#122450);box-shadow:0 4px 0 #050A14;font-family:'Lilita One',sans-serif;color:#fff}
  .pkBun img{width:64px;height:64px;object-fit:contain;filter:drop-shadow(0 4px 3px rgba(0,0,0,.45))}.pkBun .t{flex:1;min-width:0}.pkBun .t b{display:block;font-size:16px;font-weight:400}.pkBun .t small{display:inline-block;margin-top:2px;padding:1px 7px;border-radius:7px;background:#FFC93A;color:#4a2a0c;font-size:11px}
  .pkBun button .hIco{width:22px!important;height:22px!important;display:inline-block!important}.pkBun button{flex:none;height:44px;padding:0 14px;border-radius:12px;border:3px solid #050A14;background:linear-gradient(#7CE07C,#23912a);color:#fff;font:18px 'Lilita One',sans-serif;box-shadow:0 3px 0 #050A14;display:flex;align-items:center;gap:4px}`;
  document.head.appendChild(st);
  const paint = () => { const one = document.querySelector('[data-shelf="stkpack"]'); if (!one || one.parentElement.querySelector('.pkBun')) return;
    one.insertAdjacentHTML('afterend', B.map((b, i) => `<div class="pkBun"><img alt="" src="${A(b.img)}"><span class="t"><b>${b.name}</b><small>${b.tag}</small></span><button data-pkbun="${i}"><i class="hIco hi-gem"></i>${b.gems}</button></div>`).join('')); };
  flickyPulse(paint, 300);
  document.addEventListener('click', e => { const b = e.target && e.target.closest && e.target.closest('[data-pkbun]'); if (!b) return; e.stopImmediatePropagation(); e.preventDefault();
    const o = B[+b.dataset.pkbun]; if (gems < o.gems) { showMessage('Not enough gems!', '#ff6b6b', 1500); return; }
    gems -= o.gems; try { saveEquipmentState(); updateMenuHUD(); updateEquipTopBar(); } catch (er) {} give(o.n, o.name);
    try { track('offer_bought', { offer: 'sticker_bundle_' + o.n, price: o.gems, currency: 'gems' }); } catch (er) {} }, true);
  // 3. Album page complete: a bonus mythic pack on top of the gold bag + gems
  document.addEventListener('click', e => { const b = e.target && e.target.closest && e.target.closest('[data-pfclaim]'); if (!b) return;
    setTimeout(() => { give(1, 'PAGE COMPLETE · MYTHIC PACK'); }, 2200); }, true);
  // 4. Surprise pack: after a win, a 6% chance of a free pack (at most once a day, from match 10)
  const _sr = window.showResultScreen; if (typeof _sr === 'function') window.showResultScreen = function () { const out = _sr.apply(this, arguments);
    try { const won = /WON|WIN/i.test((document.getElementById('resultScreen') || {}).textContent || ''); const today = new Date().toDateString(), d = { day: (SAVE.getItem && SAVE.getItem('flickyStkSurprise')) || '' };
      if (on() && won && d.day !== today && Math.random() < 0.06) { d.day = today; try { SAVE.setItem('flickyStkSurprise', today); } catch (e) {} setTimeout(() => { if (window.calmSpot && !window.calmSpot()) return; give(1, 'SURPRISE! FREE STICKER PACK'); try { track('sticker_surprise'); } catch (e) {} }, 3500); } } catch (e) {}
    return out; };
})();

// Dec 2 (Joe): MYTHIC kit — one per slot, above the best legendary. Not for sale: a rare drop from platinum bags (3%),
// and every 3rd completed album page awards the next one. Painted frame + art in assets/ui/art.
(function mythicKit() {
  if (typeof EQUIPMENT === 'undefined') return;
  const A = n => `assets/ui/art/${n}.webp`;
  const M = [
    ['bat', { id: 'bat_mythic', name: 'THE SUPERNOVA', stats: { power: 94, timing: 88, control: 84 }, gains: [{ power: 3, timing: 3, control: 3 }, { power: 3, timing: 4, control: 3 }, { power: 4, timing: 3, control: 3 }], color: '#c46aff', desc: 'Born in a dying star. Every hit lights up the sky.' }],
    ['gloves', { id: 'gloves_mythic', name: 'STARCATCHERS', stats: { grip: 90, cushion: 86 }, gains: [{ grip: 3, cushion: 3 }, { grip: 3, cushion: 4 }, { grip: 4, cushion: 3 }], color: '#6ac8ff', desc: 'They could catch a falling star. The bat never slips.' }],
    ['pads', { id: 'pads_mythic', name: 'THE ECLIPSE', stats: { footwork: 86, protection: 92 }, gains: [{ footwork: 3, protection: 3 }, { footwork: 4, protection: 3 }, { footwork: 3, protection: 4 }], color: '#7b3fe4', desc: 'Blots out the bowling. Nothing gets past.' }],
    ['helmet', { id: 'helmet_mythic', name: 'THE ORACLE', stats: { composure: 94, vision: 86 }, gains: [{ composure: 3, vision: 3 }, { composure: 3, vision: 4 }, { composure: 4, vision: 3 }], color: '#ff6ad5', desc: 'Sees the ball before it leaves the hand.' }],
    ['shoes', { id: 'shoes_mythic', name: 'THE STARDUST', stats: { agility: 92, stability: 88 }, gains: [{ agility: 3, stability: 3 }, { agility: 4, stability: 3 }, { agility: 3, stability: 4 }], color: '#ffd24a', desc: 'Leaves a trail of light between the creases.' }]];
  const IDS = M.map(m => m[1].id);
  M.forEach(([slot, it]) => { if (EQUIPMENT[slot].some(x => x.id === it.id)) return;
    EQUIPMENT[slot].push(Object.assign({ emoji: '🌌', rarity: 'legendary', mythic: true, gemOnly: true, gemPrice: 0, cardsToLevel: [25, 55, 100] }, it));
    try { EQUIP_ART[it.id] = A('myth_' + slot); } catch (e) {} try { if (typeof EQUIP_EMBLEM !== 'undefined') EQUIP_EMBLEM[it.id] = A('myth_em_' + slot); } catch (e) {} });   /* Dec 6: proper card icons */
  const st = document.createElement('style'); st.textContent = M.map(([slot, it]) => `.ka-${it.id}{background-image:url(${A('myth_' + slot)})}.em-${it.id}{background-image:url(${A('myth_em_' + slot)})}`).join('\n') + '\n' +
    IDS.map(id => `.kbItem:has(.ka-${id}),.kbRvCard:has(.ka-${id})`).join(',') + `{--kbFrame:url(${A('myth_frame')})!important;--pl:12.4%!important;--pt:10.6%!important;--pb:10.7%!important;filter:drop-shadow(0 0 6px rgba(200,110,255,.55))}\n` + IDS.map(id=>`.kb.v3 .kbItem.lk:has(.ka-${id})::after`).join(',') + `{background:rgba(6,10,22,.38)!important}` + IDS.map(id=>`.kb.v3 .kbItem.lk:has(.ka-${id})::before`).join(',') + `{opacity:.45!important}\n.kbArt.locked[class*="_mythic"]{filter:brightness(.8) saturate(.75)!important;opacity:1!important}`;
  document.head.appendChild(st);
  window.kbMythicSoon = () => '';   // the real mythic cards replace the teaser
  const unowned = () => M.map(m => m[1]).filter(it => !(itemLevels[it.id] > 0));
  const award = (it, why) => { itemLevels[it.id] = 1; itemCards[it.id] = 0; try { saveEquipmentState(); } catch (e) {}
    try { showMessage(`MYTHIC! ${it.name}`, '#c46aff', 3200); hapticBig(); track('mythic_drop', { id: it.id, why }); } catch (e) {} };
  window.mythicAward = why => { const u = unowned(); if (!u.length) return null; const it = u[Math.floor(Math.random() * u.length)];
    if (why === 'album') { itemLevels[it.id] = 1; itemCards[it.id] = 0; try { saveEquipmentState(); track('mythic_drop', { id: it.id, why }); } catch (e) {}   // revealed inside the page's MYTHIC PACK
      const slot = (M.find(m => m[1].id === it.id) || [''])[0]; window._mythPending = { id: it.id, name: it.name, img: A('myth_' + slot) }; return it; }
    award(it, why); return it; };
  // platinum bags: 3% chance
  const _oc = window.openChestRewards; if (typeof _oc === 'function') window.openChestRewards = function (type) { const r = _oc.apply(this, arguments);
    try { if (String(type).toLowerCase() === 'platinum' && Math.random() < 0.03) { const it = window.mythicAward('platinum'); if (it && r && r.cards) r.cards.unshift({ id: it.id, rarity: 'legendary', isNew: true, mythic: true }); } } catch (e) {}
    return r; };
  // album: every 3rd completed page claim
  document.addEventListener('click', e => { const b = e.target && e.target.closest && e.target.closest('[data-pfclaim]'); if (!b) return;
    setTimeout(() => { try { const n = +(SAVE.getItem('flickyPagesDone') || 0) + 1; SAVE.setItem('flickyPagesDone', String(n)); if (n % 3 === 0) window.mythicAward('album'); } catch (er) {} }, 300); }, true);
})();

// Dec 2 (Joe): "Free bag waiting" showed over Modes. Home only counts as on screen when no full-screen panel
// (Modes, Pass, Shop, any other *Panel/*Screen) covers it, and the bag message re-checks at the moment it shows.
(function homeReallyOnly() {
  const _h = window.onHomeOnly; if (typeof _h !== 'function') return;
  const covered = () => { try { return [...document.querySelectorAll('body > [id$="Panel"], body > [id$="Screen"], #overlay [id$="Panel"]')].some(e => {
      if (e.classList.contains('hidden')) return false; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05) return false;
      const r = e.getBoundingClientRect(); return r.width >= innerWidth * .8 && r.height >= innerHeight * .6 && r.top < innerHeight / 2 && r.bottom > innerHeight / 2; }); } catch (e) { return false; } };
  window.onHomeOnly = function () { return _h.apply(this, arguments) && !covered(); };
  try { onHomeOnly = window.onHomeOnly; } catch (e) {}
  const _sm = window.showMessage; if (typeof _sm === 'function') {
    window.showMessage = function (t) { if (/FREE BAG WAITING/i.test(String(t)) && !window.onHomeOnly()) return; return _sm.apply(this, arguments); };
    try { showMessage = window.showMessage; } catch (e) {} }
})();

// Dec 2 (Joe): Modes cards (tournament, Endless, Daily, Duels, Cup) draw the league's painted master scene — the league
// picture extended, no plinth or trophy (assets/ui/scenes/master_N.webp, 2048 square) — cut at the card's real shape,
// a quarter of the way down (sea and shore in view). Card canvases are never stretched: they fill with object-fit:cover.
(function modesMasterScenes() {
  const st = document.createElement('style');
  st.textContent = '.evHero canvas[data-lgart]{left:0!important;top:0!important;width:100%!important;height:100%!important;min-width:0!important;transform:none!important;object-fit:cover}';
  document.head.appendChild(st);
  const cache = {}, Y = .25;
  const src = idx => { try { const L = THEMED_LEAGUES[idx], P = L && PAINTED_LEAGUE[L.name], m = P && /lg_(\d+)_bg/.exec(P.bg); return m ? `assets/ui/scenes/master_${m[1]}.webp` : ''; } catch (e) { return ''; } };
  const img = s => cache[s] || (cache[s] = new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = s; }));
  const _p = window.paintLeagueStill; if (typeof _p !== 'function') return;
  window.paintLeagueStill = function (cv, idx) {
    const s = src(idx); if (!s || !cv) return _p.apply(this, arguments);
    img(s).then(im => { if (!im) return _p(cv, idx);
      const r = cv.getBoundingClientRect(), ratio = r.width > 10 && r.height > 10 ? r.width / r.height : 2.52;
      const W = 1240, H = Math.round(W / ratio); cv.width = W; cv.height = H;
      const sh = im.width / ratio, y0 = Math.max(0, Math.min(im.height - sh, im.height * Y));
      cv.getContext('2d').drawImage(im, 0, y0, im.width, sh, 0, 0, W, H); });
  };
  try { paintLeagueStill = window.paintLeagueStill; } catch (e) {}
})();

// Dec 2 (Joe): pack opening — rip, flip, confetti (see showPack)
{ const st = document.createElement('style'); st.textContent = `
  #v2pack .pkStage,#v2pack .pkSum{background:linear-gradient(rgba(5,10,20,.25),rgba(5,10,20,.05) 30%,rgba(5,10,20,.45)),url(assets/ui/pack/pk_table.webp) center/cover!important}
  #v2pack .pkStage{position:absolute!important;inset:0;height:auto!important;justify-content:center!important;gap:10px;cursor:pointer;user-select:none;touch-action:none;overflow:hidden!important}
  #v2pack .pkSum{position:absolute!important;inset:0;height:auto!important;overflow:hidden!important}
  #v2pack .pkStage .pfTag{margin-bottom:6px}
  #v2pack .pkArena{position:relative;width:100%;height:min(430px,56vh);display:flex;align-items:center;justify-content:center}
  #v2pack .pkBig{position:absolute;width:min(270px,64vw);aspect-ratio:255/360;z-index:2;transition:transform .55s cubic-bezier(.5,0,.8,.4),opacity .55s}
  #v2pack .pkBig.drop{animation:none;transform:translateY(120%) rotate(6deg);opacity:0}
  #v2pack .pkBig img{pointer-events:none;-webkit-user-drag:none;user-select:none;position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 12px 12px rgba(0,0,0,.45))}
  #v2pack .pkTopA,#v2pack .pkTopB{filter:none!important;will-change:transform}
  #v2pack .pkTopA{clip-path:polygon(0 0,0 0,0 0);filter:drop-shadow(0 6px 6px rgba(0,0,0,.35))!important}
  #v2pack .pkGap{position:absolute;inset:0;background:linear-gradient(rgba(8,18,42,0) 7%,rgba(8,18,42,.8) 12%,#081228 16%)}
  #v2pack .pkWhole,#v2pack .pkLogoW{transition:opacity .05s}
  #v2pack .pkBig.torn .pkWhole,#v2pack .pkBig.torn .pkLogoW{opacity:0}
  #v2pack .pkBig .pkLogo{inset:auto;left:8%;top:30%;width:84%;height:36%;filter:drop-shadow(0 2px 0 #050A14)!important}
  @keyframes pkWob{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg) scale(1.03)}}
  #v2pack .pkCard{position:absolute;width:min(260px,64vw);aspect-ratio:.8;perspective:900px;z-index:1;transform:translateY(70%) scale(.8);opacity:0;transition:transform .5s cubic-bezier(.2,1.3,.4,1),opacity .2s}
  #v2pack .pkCard.rise{transform:translateY(-58%) scale(.78);opacity:1;z-index:1;transition:transform .5s cubic-bezier(.3,.8,.4,1)}
  #v2pack .pkCard.up{transform:none;opacity:1;z-index:3}
  #v2pack .pkCard.out{transform:translateX(-140%) rotate(-16deg)!important;opacity:0;transition:transform .4s ease-in,opacity .4s}
  #v2pack .pkFlip{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .55s cubic-bezier(.3,1.2,.5,1)}
  #v2pack .pkCard.flip .pkFlip{transform:rotateY(180deg)}
  #v2pack .pkF,#v2pack .pkB{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}
  #v2pack .pkB{width:100%;height:100%;object-fit:fill;border-radius:18px;filter:drop-shadow(0 14px 18px rgba(0,0,0,.5))}
  #v2pack .pkF{transform:rotateY(180deg)}
  #v2pack .pkF .stk3{width:100%;height:100%;aspect-ratio:auto;border:8px solid #fff;border-radius:18px;box-shadow:0 16px 28px rgba(0,0,0,.5)}
  #v2pack .pkCard.gold .pkF .stk3{border-color:#ffd24a}
  #v2pack .pkF .stk3.k{background-color:color-mix(in srgb,var(--acc) 55%,#fff)!important;background-size:72%!important;background-repeat:no-repeat!important}
  #v2pack .pkShine{position:absolute;inset:8px;border-radius:12px;overflow:hidden;pointer-events:none;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.55) 45%,rgba(255,230,140,.35) 52%,transparent 66%) -200% 0/250% 100% no-repeat;animation:pkShine 1.8s ease-in-out .6s infinite}
  @keyframes pkShine{to{background-position:200% 0}}
  #v2pack .pkF .tagn{position:absolute;top:-14px;left:50%;z-index:3;padding:3px 14px;white-space:nowrap;font:18px 'Lilita One',sans-serif;color:#fff;transform:translateX(-50%) rotate(4deg);border-radius:12px;background:#e0352b;border:3px solid #050A14;box-shadow:0 3px 0 #050A14}
  #v2pack .pkF .tagn.sw{background:#3b82f6}
  #v2pack .pkName{min-height:32px;font:28px 'Lilita One',sans-serif;color:#fff;text-shadow:0 3px 0 #050A14,0 0 10px rgba(0,0,0,.6);text-align:center;line-height:1.05;padding:0 20px}
  #v2pack .pkHint{min-height:20px;font:16px 'Lilita One',sans-serif;color:#fff;letter-spacing:.08em;text-shadow:0 2px 0 #050A14;animation:pkBl 1.2s ease-in-out infinite}
  @keyframes pkBl{50%{opacity:.5}}
  #v2pack .pkSkip{position:absolute!important;top:calc(max(var(--insT,0px),6px) + 8px);right:14px;z-index:6;background:rgba(5,10,20,.6);color:#fff;border:2px solid rgba(255,255,255,.25);border-radius:14px;padding:6px 14px;font:15px 'Lilita One',sans-serif;letter-spacing:.04em}
  #v2pack .pkSum .pkFan{width:min(370px,94vw);margin-top:18px}
  #v2pack .pkSum .pkOne{max-width:120px}
  #v2pack .pkSum .pfPage{width:min(390px,92vw,calc((100dvh - 400px) * .86))}
  #v2pack .pkSum{justify-content:center!important}
  #v2pack .pkSum .pfTag,#v2pack .pkSum .pkLine{text-shadow:0 2px 0 #050A14}
  #v2pack .pkCfL{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:8}
  #v2pack .pkCf{position:absolute;top:-30px;width:22px;height:auto;animation:pkCf 2.4s linear forwards}
  @keyframes pkCf{to{transform:translate(var(--dx),110vh) rotate(var(--r))}}
  `; document.head.appendChild(st); }

// Dec 2 (Joe): homes for the spare pack/album art — album stack on the Bags album button once 3+ pages are done,
// little pack on the page reward, gold mini pack on the swap button, open album on the first free pack.
(function packArtHomes() {
  const st = document.createElement('style'); st.textContent = `
  #v2album .pz .pzPk{width:30px;height:auto;filter:drop-shadow(0 2px 2px rgba(0,0,0,.4))}
  #v2album .alSwap .ic img{width:26px;height:auto;display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.4))}
  #v2pack .pkAlb{width:min(150px,40vw);height:auto;filter:drop-shadow(0 8px 10px rgba(0,0,0,.45));margin-bottom:-4px}`;
  document.head.appendChild(st);
  flickyPulse(() => { let n = 0; try { n = +(SAVE.getItem('flickyPagesDone') || 0); } catch (e) {}
    const v = n >= 3 ? 'url(assets/ui/art/album_stack.webp)' : ''; if (document.documentElement.style.getPropertyValue('--albIco') !== v) document.documentElement.style.setProperty('--albIco', v); }, 2000);
})();

// Dec 6 (Joe, on his phone): four fixes.
(function dec6Fixes() {
  const st = document.createElement('style'); st.textContent = `
  html,body{overscroll-behavior:none}
  #equipContent,#clubPanel .sheet{overscroll-behavior:contain}
  #clubPanel .sheet{padding-bottom:calc(var(--navH,94px) + 22px)!important}
  #msHead{font-size:22px!important;letter-spacing:.06em!important;gap:8px}
  #msTitle{white-space:nowrap;min-width:0}
  #msRecord{flex:none;white-space:nowrap}`;
  document.head.appendChild(st);
  // the milestone card said KEEP BATTING on the ball that ended the innings, then the match just stopped
  const _ms = window.showMilestonePause; if (typeof _ms !== 'function') return;
  window.showMilestonePause = function (score, onContinue) {
    const r = _ms.apply(this, arguments);
    let end = '', c = window.chase;
    try { if (c && c.mode !== 'nets' && c.mode !== 'endless' && c.mode !== 'duel') {
      if (c.mode !== 'tourney' && runs >= c.target) end = 'won'; else if (c.used >= c.balls) end = 'last'; } } catch (e) {}
    const go = document.getElementById('msGo'), ln = document.getElementById('msLine'), T = s => (window.FlickyLang ? FlickyLang.tr(s) : s);
    if (go) go.textContent = T(end ? 'SEE RESULT' : 'KEEP BATTING');
    if (end && ln) ln.textContent = T(end === 'won' ? 'And that wins it!' : 'That was the last ball.');
    return r;
  };
  try { showMilestonePause = window.showMilestonePause; } catch (e) {}
})();

(function dec6BackTidy() {
  // Dec 6 (Joe): the results "<" sat low-left in a heavy dropped ring; centre it and match the header pills
  const st = document.createElement('style'); st.textContent = `
  #resultScreen.npOne #rs-menuBtn{position:fixed!important;text-indent:0!important;border:3px solid #050A14!important;background:linear-gradient(#3a63ad,#13284f)!important;box-shadow:0 3px 0 rgba(0,0,0,.45),inset 0 2px 0 rgba(140,180,255,.35)!important}
  #resultScreen.npOne #rs-menuBtn::after{content:''!important;position:absolute!important;left:50%!important;top:50%!important;width:11px!important;height:11px!important;margin:0!important;border:0!important;border-left:3.5px solid #fff!important;border-bottom:3.5px solid #fff!important;border-radius:1px;box-sizing:content-box;transform:translate(-30%,-50%) rotate(45deg)!important;filter:drop-shadow(0 1.5px 0 rgba(0,0,0,.5))}`;
  document.head.appendChild(st);
})();

(function dec6KeyboardScroll() {
  // Dec 6 (Joe): typing a name opened the iOS keyboard, which pushed the whole page up and left it there,
  // showing the parked results screen in the bottom half. Hide the parked screen and put the page back when the keyboard closes.
  const st = document.createElement('style'); st.textContent = `
  #resultScreen:not(.rs-visible){visibility:hidden;transition:transform .45s cubic-bezier(.22,1,.36,1),visibility 0s linear .45s}
  #resultScreen.rs-visible{visibility:visible}`;
  document.head.appendChild(st);
  const reset = () => { try { if (window.scrollY || window.scrollX) window.scrollTo(0, 0);
    const se = document.scrollingElement || document.documentElement; if (se.scrollTop) se.scrollTop = 0; if (document.body.scrollTop) document.body.scrollTop = 0; } catch (e) {} };
  const typing = () => { const a = document.activeElement; return a && /^(INPUT|TEXTAREA)$/.test(a.tagName); };
  document.addEventListener('focusout', () => [60, 250, 600, 1200].forEach(t => setTimeout(() => { if (!typing()) reset(); }, t)), true);   // Dec 7: retry while the keyboard animates away
  if (window.visualViewport) window.visualViewport.addEventListener('resize', () => { if (!typing()) setTimeout(reset, 60); });
  if (window.visualViewport) window.visualViewport.addEventListener('scroll', () => { if (!typing()) setTimeout(reset, 60); });
  document.addEventListener('click', () => { if (!typing() && (window.scrollY || (document.scrollingElement || {}).scrollTop)) reset(); }, true);
  window.addEventListener('scroll', () => { if (!typing()) reset(); }, { passive: true });
})();


(function dec7NarrowHeaders() {
  // Dec 7 sweep: on 375-wide phones (SE, mini) the gem pill in the Locker / Player header ran off the right edge with big balances
  const st = document.createElement('style'); st.textContent = `
  @media (max-width:400px){#plPills,#equipTopBar{gap:6px!important;padding-left:2px!important}#plPills .lgPill,#equipTopBar .lgPill,#equipCoinBalance,#equipGemBalance{padding:0 8px 0 27px!important;font-size:15px!important}}`;
  document.head.appendChild(st);
  const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M' : (n / 1e3).toFixed(n >= 1e5 ? 0 : 1).replace(/\.0$/, '') + 'K';
  const squeeze = el => { if (innerWidth > 400 || !el) return; const tn = [...el.childNodes].reverse().find(n => n.nodeType === 3 && /\d/.test(n.textContent)); if (!tn) return;
    const v = +tn.textContent.replace(/[^\d]/g, ''); if (v >= 10000) { const t = fmt(v); if (tn.textContent.trim() !== t) tn.textContent = t; } };
  const ids = ['plCoinVal', 'plGemVal', 'equipCoinBalance', 'equipGemBalance'];
  const mo = new MutationObserver(ms => ms.forEach(m => { const el = m.target.nodeType === 3 ? m.target.parentElement : m.target; const host = ids.map(i => document.getElementById(i)).find(h => h && (h === el || h.contains(el))); if (host) squeeze(host); }));
  const hook = () => ids.forEach(i => { const el = document.getElementById(i); if (el && !el._sq) { el._sq = 1; mo.observe(el, { childList: true, characterData: true, subtree: true }); squeeze(el); } });
  hook(); setTimeout(hook, 2000);
})();

(function dec7ShortPlayer() {
  // Dec 7 sweep: on short phones the open options sheet covered the name tag and the dice sat on the tabs
  const st = document.createElement('style'); st.textContent = `
  @media (max-height:760px){#playerScreen:not(.mini):not(.create) #plTag{opacity:0;pointer-events:none}
  #playerScreen:not(.mini):not(.create) #plRand{bottom:auto!important;top:8px!important;right:12px!important;width:46px!important;height:46px!important}}`;
  document.head.appendChild(st);
})();

(function dec7MuteUnderMenu() {
  // Dec 7 sweep: the old speaker button sat underneath the BAGS button; Settings has the sound switches
  const st = document.createElement('style'); st.textContent = `body:has(#bottomNav:not(.hidden)) #muteBtn{display:none!important}body:has(#bottomNav:not(.hidden)) #matchMoment{display:none!important}.rdConf,.v2conf,.fxConf,.confetti,.bagFly,.rvFly,.r2trofly{pointer-events:none!important}body:not(.rvNav):has(#meRes.show) #bottomNav{display:none!important}`;
  document.head.appendChild(st);
})();

(function dec7TapTargets() {
  // Dec 7 sweep: a few controls were smaller than a fingertip (the league "i", RE-ROLL, sort and stat-help buttons, the sheet grabber)
  const st = document.createElement('style'); st.textContent = `
  .gcLink,.kbStatName,.kbSortB,.kbBest{position:relative}
  .v2info2::after,.gcLink::after,.kbStatName::after,.kbSortB::after,.kbBest::after{content:'';position:absolute;inset:-9px}
  #plGrab{position:relative}#plGrab::after{content:'';position:absolute;left:0;right:0;top:-10px;bottom:-10px}`;
  document.head.appendChild(st);
})();

(function dec8StreakTab() {
  // Dec 8 (Joe): the WIN STREAK pill sat on top of the CUP button (the right rail came later). It now sits as a tab on the
  // left side, under DAILY / INBOX / PASS, clear of the rails, the player and the next-match card.
  const st = document.createElement('style'); st.textContent = `#v2flame.tab{right:auto!important;padding:4px 11px;font-size:13px;z-index:47;white-space:nowrap}`;
  document.head.appendChild(st);
  const place = () => { const f = document.getElementById('v2flame'), card = document.getElementById('homeLeagueCard'); if (!f || !card || !f.classList.contains('on')) return;
    const host = f.offsetParent || f.parentElement; if (!host) return; const h = host.getBoundingClientRect(), c = card.getBoundingClientRect(); if (!c.width) return;
    // under the left-hand buttons (DAILY / INBOX / PASS), on the grass beside the player; never into the card
    let rb = 0; document.querySelectorAll('.hv2b').forEach(b => { const r = b.getBoundingClientRect(); if (r.width && r.left < innerWidth / 2 && getComputedStyle(b).display !== 'none') rb = Math.max(rb, r.bottom + 18); });
    const fh = f.offsetHeight || 26, y = Math.min(rb || (c.top - fh - 40), c.top - fh - 30);
    f.classList.add('tab'); f.style.left = Math.round(12 - h.left + 2) + 'px'; f.style.top = Math.round(y - h.top) + 'px'; };
  const f = document.getElementById('v2flame');
  if (f) new MutationObserver(() => requestAnimationFrame(place)).observe(f, { attributes: true, attributeFilter: ['class'], childList: true });
  addEventListener('resize', () => setTimeout(place, 50)); setInterval(() => { const x = document.getElementById('v2flame'); if (x && x.classList.contains('on')) place(); }, 1500);
})();
