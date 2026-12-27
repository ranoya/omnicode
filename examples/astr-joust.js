// Battle Ostrichs: cavaleiros montados em aves duelam sobre um lago de lava. Uma versão vetorial do clássico Joust, num mundo
// maior que a tela, feita com o Asteroids Engine.
//
// A e D andam ou inclinam o voo; cada toque no espaço é uma batida de asas. No choque, vence a lança mais alta. O vencido
// vira um ovo: recolha-o antes que choque, porque dele sai um cavaleiro pior que o anterior.
//
// O mundo dá a volta: tem LARGURA unidades, e o lado direito se liga ao esquerdo. Tudo é guardado uma vez só e desenhado
// tantas vezes quantas couberem na tela (veja "copias").

// ---- para experimentar ----
const FASE_INICIAL = 1;
const VIDAS = 4, VIDA_EXTRA = 20000;      // uma vida a mais a cada tantos pontos
const LARGURA = 2640;                     // distância até o mundo se repetir
const TETO = -1450;                       // daqui para cima não há mais plataformas nem inimigos
const VISTA_ALTURA = 1120, VISTA_LARGURA = 1060;      // quanto do mundo cabe na tela, no mínimo. Aumente para personagens menores
const MARGEM = 0.4;                       // a tela só anda quando o herói chega a esta fração da borda
const GRAVIDADE = 0.12, BATIDA = 2.35, QUEDA = 10, SUBIDA = 5;      // por quadro. QUEDA e SUBIDA: o máximo que se ganha caindo e batendo asas
const REBOTE = 0.95;                      // quanto da queda volta para cima ao acertar um inimigo
const CORRIDA = 7.4, IMPULSO = 0.125;     // a velocidade máxima do herói para os lados, e quanto ele ganha por quadro no ar
const FASE_PTERO = 7;                     // o pterodáctilo aparece depois de cada 7 fases concluídas
const FASE_OVOS = 5;                      // a cada 5 fases, uma só de ovos
const PONTES_QUEIMAM = 3, SERPENTE_ACORDA = 4;      // em que fase
const DEMORA = 110;                       // segundos numa mesma fase até o pterodáctilo vir apressar o jogo

// ---- opções e temas ----
let opcoes = { som: true, tema: "medieval" };
try { Object.assign(opcoes, JSON.parse(localStorage.getItem("battleostrichs:ajustes")) || {}); } catch (e) {}
const PRETO = "#141517", COR = {};
// Doodle ("vetorial"): plataformas em ciano translúcido, com linhas e hachuras em ciano escuro. PixelJunk ("solido"): rochas preenchidas.
// Cada tema tem uma versão para fundo claro e outra para fundo escuro. ave e cavaleiro: [corpo, quem monta]
const TEMAS = {
  vetorial: { nome: "Doodle", solido: false,
    claro: { tinta: "#3f8f8b", traco: "#1c4a48", terra: "rgba(52,108,105,0.8)", vao: "#ffffff", sombra: "rgba(38,40,43,0.22)", lava: "#dc3b2a", brasa: "#f08a1d", heroi: [PRETO, "#e88a00"], aprendiz: ["#d8392a", "#7d1a10"], cacador: ["#8b8f99", "#3a3d45"], lorde: ["#2f55d8", "#14245f"], ovo: "#26282b", serpente: "#1c7a45", ptero: "#ffc400", ceu: "#9a9ca4" },
    escuro: { tinta: "#b9e6e3", traco: "#123a38", terra: "rgba(82,146,142,0.72)", vao: "#141519", sombra: "rgba(0,0,0,0.55)", lava: "#f04a35", brasa: "#ffa53d", heroi: ["#f4f4f6", "#f0a020"], aprendiz: ["#f0503c", "#ffc9a8"], cacador: ["#9a9eaa", "#e8e9ee"], lorde: ["#5b80ff", "#cdd8ff"], ovo: "#f4f4f6", serpente: "#4fc07c", ptero: "#ffd62e", ceu: "#6b6e78" } },
  solido: { nome: "PixelJunk", solido: true,
    claro: { rocha: "#f0a24c", fenda: "#ab511f", pedestal: "#dfe0e4", tinta: "#4a2410", vao: "#ffffff", sombra: "rgba(60,30,10,0.22)", lava: "#df251c", brasa: "#ff8a2a", heroi: ["#dba500", "#26282b"], aprendiz: ["#d8392a", "#7d1a10"], cacador: ["#8b8f99", "#3a3d45"], lorde: ["#2f55d8", "#14245f"], ovo: "#141517", serpente: "#1c7a45", ptero: "#ffc400", ceu: "#9a9ca4" },
    escuro: { rocha: "#f9ad58", fenda: "#ab511f", pedestal: "#e6e6e6", tinta: "#5b2a10", vao: "#141519", sombra: "rgba(0,0,0,0.55)", lava: "#df251c", brasa: "#ff9a3a", heroi: ["#ffe14a", "#ffffff"], aprendiz: ["#f0402c", "#ffc9a8"], cacador: ["#a7abb5", "#f0f1f4"], lorde: ["#4c74ff", "#cdd8ff"], ovo: "#fff3cf", serpente: "#43b970", ptero: "#ffd62e", ceu: "#6b6e78" } },
  // no medieval, as cores de cada ave são: corpo, sobreveste, penas compridas, curtas, elmo, pernas e a segunda cor das compridas
  medieval: { nome: "Medieval", solido: true, medieval: true, claro: { rocha: "#b06a45", fenda: "#8f4f33", relva: "#d9b44a", pedestal: "#3f63b0", tinta: "#2b1f19", vao: "#fffaf0", sombra: "rgba(80,50,25,0.28)", lava: "#d9502c", brasa: "#e8862f", heroi: ["#f7efdc", "#e06a25", "#3f63b0", "#c8392b", "#cfd3da", "#e8a13a", "#7f9ad6"], aprendiz: ["#c9584a", "#a3261a", "#8f2f25", "#e8a13a", "#aab0ba", "#d8a878", "#c9584a"], cacador: ["#a59f97", "#4f8a55", "#6f6a64", "#4f8a55", "#aab0ba", "#d8a878", "#8d877f"], lorde: ["#5d7fc4", "#24386f", "#2f4f96", "#dfa23a", "#4f6db5", "#d8a878", "#5d7fc4"], ovo: "#2b1f19", serpente: "#5f9a78", ptero: "#e9b92f", ceu: "#6b4a34" }, escuro: null },
  // no pixel, a terceira cor de cada ave é a da asa
  pixel: { nome: "Pixel Art", solido: true, pixel: true,
    claro: { rocha: "#b9743f", fenda: "#7d4522", relva: "#f2b469", pedestal: "#8f939e", tinta: "#4a2410", vao: "#ffffff", sombra: "rgba(60,30,10,0.22)", lava: "#e0281e", brasa: "#ff8a2a", heroi: ["#141517", "#f08c00", "#5d616c"], aprendiz: ["#e03a2b", "#6e150d", "#a3261a"], cacador: ["#9094a0", "#2f323a", "#646874"], lorde: ["#3560e8", "#101f55", "#1f3fae"], ovo: "#141517", serpente: "#1f8a4e", escama: "#125c33", ptero: "#ffc400", membrana: "#e39a00", ceu: "#9a9ca4" },
    escuro: { rocha: "#c07b45", fenda: "#7d4522", relva: "#ffc47a", pedestal: "#c9ccd6", tinta: "#d9dae0", vao: "#141519", sombra: "rgba(0,0,0,0.55)", lava: "#ea3325", brasa: "#ff9a3a", heroi: ["#f4f4f6", "#f79a14", "#aeb2bf"], aprendiz: ["#f0503c", "#ffc9a8", "#b5301f"], cacador: ["#a7abb5", "#f0f1f4", "#737784"], lorde: ["#5b80ff", "#cdd8ff", "#3553c4"], ovo: "#fff3cf", serpente: "#43b970", escama: "#2a8a4e", ptero: "#ffd62e", membrana: "#e8a200", ceu: "#6b6e78" } }
};
TEMAS.medieval.escuro = TEMAS.medieval.claro;      // o pergaminho cobre o fundo, claro ou escuro
if (!TEMAS[opcoes.tema]) opcoes.tema = "medieval";
let escuro = false;
function aplicarCores() { let t = TEMAS[opcoes.tema]; Object.assign(COR, { solido: t.solido, pixel: !!t.pixel, medieval: !!t.medieval }, escuro ? t.escuro : t.claro); }
aplicarCores();

// ---- contas de uso geral ----
function entre(a, b) { return a + Math.random() * (b - a); }
function um(v) { return v[Math.floor(Math.random() * v.length)]; }
function limite(v, a, b) { return Math.max(a, Math.min(b, v)); }
function sinal(v) { return v < 0 ? -1 : 1; }
function dist(a, b) { let d = (a - b) % LARGURA; return d > LARGURA / 2 ? d - LARGURA : d < -LARGURA / 2 ? d + LARGURA : d; }   // o caminho mais curto de b até a

// ---- o Stage e as camadas, de baixo para cima ----
let mundo = newAstrObj(), palco = null;
mundo.materialState = "gaseous";          // a física deste jogo é própria: o engine só desenha, toca e lê o teclado
let vista = { l: 0, r: 0, t: 0, b: 0 };   // a parte do mundo que aparece agora
function camada(desenho) { let c = newAstrObj(); c.draw = desenho; mundo.addChild(c); return c; }
function copias(x, folga, f) {            // chama f(x) para cada repetição de x que aparece na tela
  let k = Math.ceil((vista.l - folga - x) / LARGURA);
  for (x += k * LARGURA; x <= vista.r + folga; x += LARGURA) f(x);
}
const noCanvas = !!document.getElementById("viewport");
let estado = "inicio", relogio = 0, tempo = 0;       // estado: inicio, jogando, fim
let pontos = 0, recorde = 0, vidas = VIDAS, fase = 0;
try { recorde = +localStorage.getItem("battleostrichs:recorde") || +localStorage.getItem("justa:recorde") || 0; } catch (e) {}
let cam = newAstrObj();                   // o ponto que a tela acompanha

// ======================================================================== PLATAFORMAS
// As de baixo seguem o arranjo da tela do Atari, bem mais espaçado; as de cima são novas.
const LAVA = 198;                         // a altura da superfície da lava
let plataformas = [];
// quanto a plataforma desce, a dx do meio dela: fina nas pontas, grossa no centro
function espessura(p, dx) { return p.arcos || p.h < 10 ? p.h : p.h * (0.27 + 0.73 * Math.pow(Math.cos(Math.PI / 2 * Math.min(1, Math.abs(dx) / (p.w / 2))), 1.1)); }
function novaPlataforma(nome, x, w, y, grossa, pedestal) {      // x: o meio; pedestal: a distância dele até o meio
  let p = { nome: nome, x: x, y: y, w: w, h: grossa, viva: true, some: 0, espera: 0, surge: 0, pedestal: pedestal === undefined ? null : pedestal, borda: [], fendas: [], riscos: [] };
  let m = p.w / 2, n = Math.max(5, Math.round(p.w / 26)), baixo = [];
  if (nome === "chao") {                  // o chão desce em raízes até dentro da lava
    let arcos = p.arcos = Math.round(p.w / 100), w = p.w / arcos, fundo = []; for (let i = 0; i <= arcos; i++) fundo.push(entre(110, 330));
    for (let i = arcos - 1; i >= 0; i--) { let l = -m + i * w + (i ? entre(7, 13) : 16), r = -m + (i + 1) * w - (i < arcos - 1 ? entre(7, 13) : 16), c = (l + r) / 2, t = entre(24, 34); baixo.push([r + 7, fundo[i + 1]], [r, 62], [r - 7, t + 14], [c + 12, t + 3], [c - 8, t], [l + 9, t + 11], [l, 58], [l - 7, fundo[i]]); }
    p.borda = [[-m, 0], [m, 0], [m - 5, 11], [m - 13, 18]].concat(baixo, [[-m + 13, 18], [-m + 5, 11]]);
  } else {
    for (let i = n - 1; i > 0; i--) { let x = -m + i / n * p.w; baixo.push([x + entre(-6, 6), espessura(p, x) * entre(0.84, 1.08)]); }
    p.borda = [[-m, 0], [m, 0], [m - 3, 7]].concat(baixo, [[-m + 3, 7]]);
  }
  for (let x = -m + 26; x < m - 26; x += entre(22, 54)) {
    let h = entre(4, Math.max(5, espessura(p, Math.max(Math.abs(x), Math.abs(x + 24))) * 0.62 - 4)), w = entre(9, 24); p.fendas.push([[x, 6 + entre(0, 4)], [x + w * 0.5, 5], [x + w, 8], [x + w * 0.8, 8 + h * 0.6], [x + w * 0.45, 8 + h], [x + w * 0.2, 8 + h * 0.5]]);
  }
  // as hachuras do Doodle: grupos de traços inclinados, mais fundos onde a plataforma é mais grossa
  for (let x = -m + 16; x < m - 26; x += entre(20, 44)) for (let y = 6; y < (p.arcos ? 20 : Math.min(espessura(p, x), espessura(p, x + 20)) - 9); y += entre(10, 14)) if (Math.random() < 0.72) p.riscos.push([x + entre(-6, 6), y, Math.floor(entre(3, 6))]);
  // a mesma plataforma em degraus, para o pixel
  let n2 = Math.round(p.w / 10), q = p.w / n2, fundo2 = []; p.degraus = [[-m, 0], [m, 0]]; p.escuros = [];
  for (let i = 0, d = 10, resta = 0; i < n2; i++) {
    if (nome === "chao") { let a = (i + 0.5) * q / (p.w / p.arcos), v = Math.min(a % 1, 1 - a % 1) * p.w / p.arcos; if (v < 10) { d = fundo2[i - 1] > 90 ? fundo2[i - 1] - 30 : Math.round(entre(11, 32)) * 10; } else d = v < 20 ? 60 : v < 30 ? 40 : 30; }
    else if (--resta <= 0) { resta = um([1, 2, 2, 3, 4]); d = 10 * Math.max(1, Math.round(espessura(p, -m + (i + 0.5) * q) * entre(0.72, 1.12) / 10)); }
    fundo2.push(nome === "ponte" ? 10 : d); for (let k = 1; k * 10 < d; k++) if (Math.random() < (k * 10 + 10 >= d ? 0.5 : 0.16)) p.escuros.push([-m + i * q, k * 10, q]);
  }
  for (let i = n2 - 1; i >= 0; i--) p.degraus.push([-m + (i + 1) * q, fundo2[i]], [-m + i * q, fundo2[i]]);
  plantarHera(p); plataformas.push(p); return p;
}
function forma(p) { return COR.pixel ? p.degraus : p.borda; }
const CHAO = novaPlataforma("chao", 0, 1560, 159, 24, -60);
const PONTE = novaPlataforma("ponte", 1320, 1080, 159, 8);
PONTE.borda = [[-PONTE.w / 2 - 6, 0], [PONTE.w / 2 + 6, 0], [PONTE.w / 2 + 6, 7], [-PONTE.w / 2 - 6, 7]]; PONTE.fendas = [];
// As outras são sorteadas. A cada fase, algumas ficam, a maioria some e outras aparecem, sem repetir um arranjo.
function arranjar(tudo) {
  if (tudo) plataformas = [CHAO, PONTE]; else plataformas.forEach(function (p) { if (p !== CHAO && p !== PONTE && !p.some && Math.random() < 0.65) p.some = Math.round(entre(80, 130)); });
  let ficam = plataformas.filter(function (p) { return p !== PONTE && !p.some; }), faltam = Math.round(entre(11, 16)) - ficam.length, fundadas = ficam.filter(function (p) { return p.pedestal !== null; }).length;
  for (let i = 0; i < faltam; i++) for (let k = 0; k < 80; k++) {
    let x = entre(-LARGURA / 2, LARGURA / 2), w = entre(240, 470), y = -70 + (i + Math.random()) / faltam * (TETO + 150);      // espalhadas por toda a altura
    if (ficam.some(function (p) { return Math.abs(dist(x, p.x)) < (w + p.w) / 2 + 80 && Math.abs(y - p.y) < 195; })) continue;      // com espaço para voar entre elas
    let p = novaPlataforma("", x, w, y, entre(36, 50), fundadas < 4 || Math.random() < 0.35 ? entre(-0.25, 0.25) * w : undefined); if (p.pedestal !== null) fundadas++;
    if (!tudo) { p.viva = false; p.espera = 140 + i * 7; p.surge = SURGIR; } ficam.push(p); break;
  }
}
const SURGIR = 40;
arranjar(true);
function contorno(ctx, p, x, y) { p.forEach(function (q, i) { if (i) ctx.lineTo(x + q[0], y + q[1]); else ctx.moveTo(x + q[0], y + q[1]); }); ctx.closePath(); }

camada(function (ctx) {                   // o céu: quanto mais alto, mais estrelas. Elas são a única referência de quem sobe demais
  if (palco) medirVista();
  let texto = parseInt(String(ctx.fillStyle).slice(1, 7), 16), noite = ((texto >> 8) & 255) > 128;      // letra clara: fundo escuro
  if (noite !== escuro) { escuro = noite; aplicarCores(); }
  if (COR.medieval) pintarPergaminho(ctx);
  let dy = cam.y * 0.45, dx = cam.x * 0.45, casa = 88; ctx.fillStyle = COR.ceu;
  for (let j = Math.floor((vista.t - dy) / casa); j * casa + dy < Math.min(vista.b, -60); j++) for (let i = Math.floor((vista.l - dx) / casa); i * casa + dx < vista.r; i++) {
    let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); h = ((h ^ (h >>> 16)) >>> 0) / 4294967296;
    let x = i * casa + dx + h * casa, y = j * casa + dy + ((h * 97) % 1) * casa, s = 1 + ((h * 31) % 1) * 2.6; ctx.globalAlpha = limite((-60 - y) / 500, 0, 0.8) * (0.55 + 0.45 * Math.sin(tempo * 0.04 + h * 60));
    if (h < 0.6) quadrado(ctx, x, y, s, 0);
  }
  ctx.globalAlpha = 1;
});
camada(function (ctx) {                   // as sombras das plataformas, coladas nelas. Dentro das plataformas vetoriais, elas são apagadas
  if (COR.medieval) return; ctx.fillStyle = COR.sombra; ctx.beginPath();
  plataformas.forEach(function (p) { if (p.viva && !p.some && !p.surge) copias(p.x, p.w / 2 + 40, function (x) { contorno(ctx, forma(p), x + 5, p.y + 7); }); }); ctx.fill();
  if (!COR.solido) {
    ctx.save(); ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "#000"; ctx.beginPath();
    plataformas.forEach(function (p) { if (p.viva && !p.some && !p.surge) copias(p.x, p.w / 2 + 40, function (x) { contorno(ctx, p.borda, x, p.y); }); }); ctx.fill(); ctx.restore();
  }
});

// ======================================================================== LAVA E SERPENTE
function onda(x) { return LAVA + Math.sin(x * 0.0333 + tempo * 0.035) * 2.6 + Math.sin(x * 0.0714 - tempo * 0.05) * 1.6; }
// Tema sólido: retângulos de ponta a ponta, mais finos e mais afastados quanto mais fundo, mas sem ritmo regular
const FUNDO = 680;                        // até onde a lava vai
let faixas = [];
for (let y = 24 + entre(3, 9); y < FUNDO;) { let u = y / FUNDO, h = Math.max(1.5, 62 * Math.pow(1 - u, 1.4) * um([0.08, 0.18, 0.35, 0.6, 1, 1.3])); faixas.push([y, h]); y += h + 3 + Math.pow(Math.random(), 2) * (16 + 95 * u); }
// Pixel: a mesma lava em quadrados, que vão faltando
const BLOCO = 20;
let brasas = [];
for (let j = 0; j < 30; j++) for (let i = 0, n = LARGURA / BLOCO, a = -1; i <= n; i++) { let tem = i < n && Math.random() > Math.pow(j / 30, 0.75) * 1.05; if (tem && a < 0) a = i; if (!tem && a >= 0) { brasas.push([(a + i) / 2 * BLOCO, 20 + j * BLOCO, (i - a) * BLOCO]); a = -1; } }
function pintarLava(ctx, frente) {        // atrás: toda a lava. Na frente: só a superfície, que cobre o corpo da serpente
  if (COR.medieval) { pintarFogo(ctx, frente); return; }
  let passo = 12, l = Math.floor(vista.l / passo) * passo, topo = function () { ctx.beginPath(); for (let x = l; x <= vista.r + passo; x += passo) ctx.lineTo(x, onda(x)); };
  if (COR.pixel) {
    ctx.beginPath(); for (let x = Math.floor(l / 10) * 10; x < vista.r; x += 10) { let y = LAVA + Math.round((onda(x) - LAVA) / 2.2) * 5; ctx.rect(x, y, 10.3, LAVA + 20.3 - y); } ctx.fillStyle = COR.lava; ctx.fill(); if (frente) return;
    ctx.beginPath(); brasas.forEach(function (b) { copias(b[0], b[2] / 2, function (x) { ctx.rect(x - b[2] / 2, LAVA + b[1], b[2], BLOCO + 0.3); }); }); ctx.fill();
    ctx.fillStyle = COR.brasa; for (let i = Math.floor(l / 70); i * 70 < vista.r + 70; i++) if ((Math.floor(tempo / 20) + i * 7) % 5 < 2) ctx.fillRect(i * 70 + (i % 3) * 10, LAVA + 10, 10, 10);
  } else if (COR.solido) {
    ctx.fillStyle = COR.lava; topo(); ctx.lineTo(vista.r + passo, LAVA + 24); ctx.lineTo(l, LAVA + 24); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = COR.brasa; ctx.lineWidth = 3; topo(); ctx.stroke(); if (frente) return;
    faixas.forEach(function (f) { ctx.fillRect(l, LAVA + f[0], vista.r - l + passo, f[1]); });
    ctx.fillStyle = COR.brasa;
    for (let i = Math.floor(l / 70); i * 70 < vista.r + 70; i++) { let u = (tempo * 0.004 + ((i * 7) % 11) / 11) % 1; ctx.globalAlpha = Math.sin(u * Math.PI) * 0.7; ctx.fillRect(i * 70 + u * 14, LAVA + 11 + ((i * 5) % 7), 20, 2.4); } ctx.globalAlpha = 1;
  } else {                                // vetorial: uma linha, e a lava em retícula de losangos, que respira
    let m = 20; ctx.fillStyle = COR.lava;
    for (let k = 0; k < 13; k++) {
      let y = LAVA + 11 + k * m / 2, x0 = Math.floor(vista.l / (m * 0.78)) - 1; if (frente && k > 1) break; ctx.beginPath();
      for (let i = x0; i * m * 0.78 < vista.r + m; i++) { let x = (i + (k % 2) / 2) * m * 0.78, s = m * 0.46 * (1 - k / 14) * (0.8 + 0.25 * Math.sin(x * 0.0381 + k + tempo * 0.045)), a = s * 0.78; ctx.moveTo(x, y - s); ctx.lineTo(x + a, y); ctx.lineTo(x, y + s); ctx.lineTo(x - a, y); ctx.closePath(); }
      ctx.fill();
    }
    ctx.strokeStyle = COR.lava; ctx.lineWidth = 2.2; topo(); ctx.stroke();
  }
}
// A serpente vive no trecho de lava aberta, que aparece quando a ponte queima. Quem voa baixo ali leva um bote.
const TOCA = PONTE.x, MEIA_TOCA = PONTE.w / 2 - 34;
let serpente = { x: TOCA, base: TOCA, alto: 0, boca: 0, modo: "nada", t: 0, lado: 1, presa: null, folga: 120 };
function serpenteAcordada() { return !PONTE.viva && fase >= SERPENTE_ACORDA; }
function moverSerpente() {
  let s = serpente; s.t++;
  let alvo = null, perto = 1e9; aves().forEach(function (a) { if (a.solta || a.nasce || a.imune || a.y < LAVA - 150 || Math.abs(dist(a.x, TOCA)) > MEIA_TOCA + 26) return; let d = LAVA - a.y; if (d < perto) { perto = d; alvo = a; } });
  if (s.modo === "nada") {                // nada de um lado para o outro, com as costas de fora
    s.alto = Math.max(0, s.alto - 3); s.boca *= 0.9; if (!serpenteAcordada()) return;
    let vai = alvo ? TOCA + dist(alvo.x, TOCA) : TOCA + Math.sin(tempo * 0.004) * MEIA_TOCA; s.base += limite(vai - s.base, -3.6, 3.6); s.base = limite(s.base, TOCA - MEIA_TOCA, TOCA + MEIA_TOCA); s.x = s.base; if (Math.abs(vai - s.base) > 3) s.lado = sinal(vai - s.base);
    if (--s.folga <= 0 && alvo && Math.abs(dist(alvo.x, s.base)) < 70) { s.modo = "avisa"; s.t = 0; s.alvo = alvo; tocar("serpente"); }
  } else if (s.modo === "avisa") {        // a cabeça desponta e abre a boca
    s.alto += (26 - s.alto) * 0.15; s.boca = Math.min(0.5, s.boca + 0.03); if (s.t % 6 === 0) borbulhar(s.x + entre(-18, 18)); if (s.t > 30) { s.modo = "bote"; s.t = 0; }
  } else if (s.modo === "bote") {
    let a = s.alvo, dx = dist(a.x, s.x); s.lado = Math.abs(dx) > 6 ? sinal(dx) : s.lado; s.x = limite(s.x + limite(dx, -4.5, 4.5), s.base - 60, s.base + 60); s.alto += (138 - s.alto) * 0.13; s.boca = Math.min(1, s.boca + 0.1);
    let m = bocaDaSerpente(); if (!a.fora && !a.nasce && !a.imune && Math.abs(dist(a.x, m.x)) < 30 && Math.abs(a.y + 6 - m.y) < 32) { s.modo = "puxa"; s.t = 0; s.presa = a; a.preso = 0; tocar("mordida"); }
    else if (s.t > 26) { s.modo = "volta"; s.t = 0; }
  } else if (s.modo === "puxa") {         // quem foi mordido ainda pode escapar, batendo as asas sem parar
    let a = s.presa; s.boca = 0.35; if (!a || a.fora || a.preso === null) { s.presa = null; s.modo = "volta"; s.t = 0; return; }
    a.vx *= 0.8; a.vy = 1.15; let m = bocaDaSerpente(); s.x += limite(dist(a.x, m.x), -3, 3); s.alto = Math.max(0, LAVA - a.y + 2);
    if (a.preso >= 7) { a.preso = null; a.vy = -4.2; s.presa = null; s.modo = "volta"; s.t = 0; }
  } else { s.alto -= 3.4; s.boca *= 0.92; if (s.alto <= 0) { s.modo = "nada"; s.folga = entre(70, 190) / (1 + fase * 0.03); } }
}
function bocaDaSerpente() { return { x: serpente.x + serpente.lado * 16, y: LAVA - serpente.alto - 4 }; }
function pintarSerpente(ctx, x0) {
  if (COR.medieval) { pintarSerpenteMedieval(ctx, x0); return; }
  if (COR.pixel) { pintarSerpentePixel(ctx, x0); return; }
  let s = serpente, cor = COR.serpente, d = x0 - s.base; ctx.fillStyle = cor;
  if (serpenteAcordada() || s.alto > 0) for (let i = 0; i < 3; i++) {                        // as costas, em arcos que somem e voltam
    let X = x0 - s.lado * (46 + i * 34), h = 13 - i * 2.5 + 5 * Math.sin(tempo * 0.07 - i * 1.3); if (Math.abs(X - d - TOCA) > MEIA_TOCA + 22 || h < 2) continue;
    ctx.beginPath(); ctx.moveTo(X - 17, LAVA + 8); ctx.quadraticCurveTo(X - 12, LAVA - h, X, LAVA - h); ctx.lineTo(X + s.lado * 3, LAVA - h - 6); ctx.lineTo(X + 7, LAVA - h + 2); ctx.quadraticCurveTo(X + 14, LAVA - h + 4, X + 17, LAVA + 8); ctx.closePath(); ctx.fill();
  }
  if (s.alto <= 1) return;
  let hx = s.x + d, hy = LAVA - s.alto, L = s.lado, n = 12, esq = [], dir = [], bx = x0 - L * 26;
  for (let i = 0; i <= n; i++) {          // o pescoço: uma curva em S, mais fina perto da cabeça, com espinhos nas costas
    let u = i / n, v = 1 - u, y0 = LAVA + 34, cx = [bx, bx - L * 34, hx - L * 40, hx - L * 6], cy = [y0, y0 - s.alto * 0.55, hy + s.alto * 0.1 - 12, hy], b = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u];
    let px = 0, py = 0, tx = 0, ty = 0, db = [-3 * v * v, 3 * v * v - 6 * v * u, 6 * v * u - 3 * u * u, 3 * u * u]; for (let k = 0; k < 4; k++) { px += cx[k] * b[k]; py += cy[k] * b[k]; tx += cx[k] * db[k]; ty += cy[k] * db[k]; }
    let c = Math.hypot(tx, ty) || 1, g = 14 - 6.5 * u, ex = -ty / c * g, ey = tx / c * g, q = i % 2 && i < n ? 1.55 : 1; if (L > 0) { esq.push([px - ex, py - ey]); dir.push([px + ex * q * 0 + ex, py + ey]); } else { esq.push([px - ex, py - ey]); dir.push([px + ex, py + ey]); }
    let costas = L > 0 ? esq : dir, z = costas[costas.length - 1], w = L > 0 ? -1 : 1; if (q > 1) { z[0] = px + w * ex * q; z[1] = py + w * ey * q; }
  }
  ctx.beginPath(); contorno(ctx, esq.concat(dir.reverse()), 0, 0); ctx.fill();
  let a = s.boca * 0.62, parte = function (p, g, c) { ctx.save(); ctx.translate(hx, hy); ctx.scale(L, 1); ctx.rotate(g); ctx.fillStyle = c; ctx.beginPath(); for (let i = 0; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]); ctx.closePath(); ctx.fill(); ctx.restore(); };
  parte([-6, 2, 14, 2, 31, -1, 36, 0, 30, 5, 12, 10, -7, 9], a, cor); parte([12, 2, 16, -4, 19, 2, 25, 1, 28, -4, 30, 0], a, COR.vao);
  parte([-9, 6, -11, -6, -20, -13, -8, -13, -3, -17, 10, -14, 30, -7, 38, -2, 37, 2, 12, 2, 0, 4], -a * 0.8, cor); parte([13, 2, 16, 8, 19, 2, 27, 2, 31, 8, 34, 1], -a * 0.8, COR.vao); parte([4, -10, 12, -9, 9, -6, 4, -6], -a * 0.8, COR.brasa);
}
camada(function (ctx) {
  pintarLava(ctx, false);
  if (serpenteAcordada() || serpente.alto > 0) { ctx.save(); ctx.beginPath(); ctx.rect(vista.l, vista.t, vista.r - vista.l, LAVA + 3 - vista.t); ctx.clip(); copias(serpente.base, 160, function (x) { pintarSerpente(ctx, x); }); ctx.restore(); pintarLava(ctx, true); }
});
camada(function (ctx) {                   // as plataformas
  plataformas.forEach(function (p) { if (p.viva) copias(p.x, p.w / 2 + 20, function (x) {
    ctx.globalAlpha = p.some ? limite(p.some / 90, 0, 1) * (tempo % 8 < 4 ? 1 : 0.45) : 1;
    if (p.surge) { let u = 1 - p.surge / SURGIR; ctx.save(); ctx.beginPath(); ctx.rect(x - p.w / 2 * u - 6, p.y - 10, p.w * u + 12, 80); ctx.clip(); }      // surge do meio para as pontas
    if (COR.medieval) carimbar(ctx, p, x);
    else if (COR.pixel) {
      ctx.fillStyle = COR.rocha; ctx.beginPath(); contorno(ctx, p.degraus, x, p.y); ctx.fill();
      if (p !== PONTE) { ctx.fillStyle = COR.fenda; ctx.beginPath(); p.escuros.forEach(function (e) { ctx.rect(x + e[0], p.y + e[1], e[2], 10); }); ctx.fill(); ctx.fillStyle = COR.relva; ctx.fillRect(x - p.w / 2, p.y, p.w, 5); }
      else { ctx.fillStyle = COR.fenda; ctx.beginPath(); for (let i = 0; i < p.w / 20; i += 2) ctx.rect(x - p.w / 2 + i * 20, p.y, 20, 10); ctx.fill(); }
    } else if (COR.solido) {
      ctx.fillStyle = COR.rocha; ctx.beginPath(); contorno(ctx, p.borda, x, p.y); ctx.fill();
      ctx.fillStyle = COR.fenda; ctx.beginPath(); p.fendas.forEach(function (f) { contorno(ctx, f, x, p.y); }); ctx.fill();
      if (p === CHAO) { ctx.fillStyle = COR.fenda; for (let i = 0; i < p.arcos; i++) { let c = x - p.w / 2 + (i + 0.5) * p.w / p.arcos; ctx.fillRect(c - 24, p.y + 17, 48, 3); } }
    } else {
      if (p === CHAO) { ctx.save(); ctx.globalCompositeOperation = "destination-out"; ctx.beginPath(); contorno(ctx, p.borda, x, p.y); ctx.fill(); ctx.restore(); }      // o chão tapa a lava que passa atrás
      ctx.strokeStyle = COR.traco; ctx.fillStyle = COR.terra; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.beginPath(); contorno(ctx, p.borda, x, p.y); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 1.3; ctx.beginPath(); p.riscos.forEach(function (q) { for (let k = 0; k < q[2]; k++) { ctx.moveTo(x + q[0] + k * 5, p.y + q[1] + 7); ctx.lineTo(x + q[0] + k * 5 + 6, p.y + q[1]); } });
      if (p === PONTE) for (let i = -20; i <= 20; i++) { ctx.moveTo(x + i * 26, p.y + 1); ctx.lineTo(x + i * 26, p.y + 7); } ctx.stroke();
      ctx.lineWidth = 4.4; ctx.beginPath(); ctx.moveTo(x - p.w / 2 - 1, p.y); ctx.lineTo(x + p.w / 2 + 1, p.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (p === PONTE && COR.solido && !COR.pixel && !COR.medieval) { ctx.strokeStyle = COR.fenda; ctx.lineWidth = 1; for (let i = -20; i <= 20; i++) { ctx.beginPath(); ctx.moveTo(x + i * 26, p.y + 1); ctx.lineTo(x + i * 26, p.y + 7); ctx.stroke(); } }
    if (p.pedestal !== null) {            // de onde os cavaleiros surgem
      let c = x + p.pedestal; ctx.beginPath(); contorno(ctx, COR.pixel ? [[-40, -5], [40, -5], [40, 5], [-40, 5]] : [[-46, -3], [46, -3], [40, 6], [-40, 6]], c, p.y); ctx.fillStyle = COR.solido ? COR.pedestal : COR.traco; ctx.fill(); if (COR.medieval) { ctx.strokeStyle = COR.tinta; ctx.lineWidth = 2.2; ctx.stroke(); risco(ctx, [c - 38, p.y, c + 38, p.y], "#e3b23c", 1.8); }
      if (!COR.solido) { ctx.fillStyle = COR.vao; ctx.fillRect(c - 36, p.y - 0.6, 72, 2.4); }
    }
    if (p.surge) ctx.restore();
  }); });
});

// ======================================================================== AS MONTARIAS
// Desenhadas de perfil, viradas para a direita, com o (0, 0) no centro do corpo e os pés em y = 25.
const AVE = {                             // a do herói: pescoço comprido, cauda de plumas
  corpo: [-18, 0, -13, -8, -3, -11, 8, -10, 15, -5, 15, 3, 7, 9, -5, 10, -15, 7],
  cauda: [-13, -6, -23, -16, -23, -9, -33, -11, -28, -3, -36, 2, -26, 3, -29, 10, -14, 6],
  pescoco: [8, -8, 13, -15, 13, -24, 17, -30, 24, -30, 22, -24, 19, -20, 20, -12, 17, 0, 10, 3],
  cabeca: [15, -28, 19, -34, 26, -34, 30, -30, 27, -26, 20, -25],
  bico: [28, -33, 40, -29, 28, -26], olho: [25, -30.5]
};
const ABUTRE = {                          // a dos inimigos: curvada, com gola e bico em gancho
  corpo: [-19, 0, -12, -9, 0, -11, 10, -9, 16, -3, 13, 5, 3, 9, -9, 9],
  cauda: [-14, -6, -31, -10, -36, -4, -30, -1, -36, 4, -29, 8, -14, 6],
  pescoco: [9, -9, 18, -12, 23, -19, 30, -19, 29, -10, 22, -2, 13, 3],
  cabeca: [22, -19, 24, -25, 31, -26, 36, -22, 33, -17, 27, -15],
  bico: [33, -25, 43, -22, 43, -13, 38, -17, 32, -17], olho: [30, -21.5]
};
const CAVALEIRO = {
  tronco: [-9, -9, -8, -23, -3, -27, 4, -26, 7, -19, 5, -9], braco: [-1, -23, 10, -20, 12, -16, -1, -17],
  perna: [-6, -11, 3, -12, 8, -3, 5, 5, 11, 7, 11, 10, 2, 10, 1, 1, -6, -4],
  elmo: [-6, -27, -6, -35, -2, -40, 4, -39, 8, -34, 7, -27], viseira: [1, -35, 8.5, -34.5, 8.5, -32, 1, -32],
  lanca: [-18, -15, 8, -17.6, 8, -21.4, 13, -19.2, 52, -22, 13, -16.8, 8, -14, 8, -16, -18, -13],
  pluma: [-1, -39, -8, -47, -18, -45, -13, -41, -19, -38, -10, -36, -5, -35], chifres: [-5, -36, -12, -39, -13, -48, -6, -43, -1, -40, 3, -39, 6, -44, 13, -48, 13, -40, 7, -35]
};
// a asa, no alto, aberta e embaixo: os mesmos pontos, para uma posição passar à outra
const ASA = [[8, -5, -2, -20, -13, -39, -20, -38, -17, -29, -26, -31, -21, -21, -28, -20, -17, -9, -9, 0], [8, -6, -6, -11, -28, -14, -38, -10, -28, -7, -37, -3, -26, -1, -30, 5, -15, 4, -5, 3], [8, -5, 2, 7, -2, 24, -8, 30, -9, 21, -16, 26, -15, 15, -22, 18, -17, 6, -12, -3]];

function poligono(ctx, p, x, y, lado, e) { for (let i = 0; i < p.length; i += 2) { let a = x + p[i] * lado * e, b = y + p[i + 1] * e; if (i) ctx.lineTo(a, b); else ctx.moveTo(a, b); } ctx.closePath(); }
function elipse(ctx, x, y, a, b, g) { ctx.beginPath(); ctx.ellipse(x, y, a, b, g, 0, 6.2832); ctx.fill(); }
function quadrado(ctx, x, y, r, g) { if (COR.medieval) { elipse(ctx, x, y, r, r * 0.6, g); return; } if (COR.pixel) { ctx.fillRect(x - r * 0.85, y - r * 0.85, r * 1.7, r * 1.7); return; } ctx.beginPath(); for (let i = 0; i < 4; i++) ctx.lineTo(x + Math.cos(g + i * Math.PI / 2) * r, y + Math.sin(g + i * Math.PI / 2) * r); ctx.closePath(); ctx.fill(); }
function pernas(ctx, a, x, y, e) {        // no chão, correm ou freiam; no ar, vão recolhidas
  ctx.lineWidth = 3.4 * e; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath();
  [0, Math.PI].forEach(function (f, i) {
    let jx, jy, px, py, qx = -5 + i * 6, k = -a.passo - f;
    if (!a.chao) { jx = qx - 6; jy = 14; px = qx - 17; py = 17 + i * 3; }
    else if (a.freia) { jx = qx + 7; jy = 14; px = qx + 15; py = 25; }
    else { let c = Math.min(1, Math.abs(a.vx) / 2.5); px = qx + Math.cos(k) * 13 * c; py = 25 - Math.max(0, Math.sin(k)) * 9 * c; jx = (qx + px) / 2 - 5; jy = 15 - Math.max(0, Math.sin(k)) * 3 * c; }
    let l = a.lado * e; ctx.moveTo(x + qx * l, y + 6 * e); ctx.lineTo(x + jx * l, y + jy * e); ctx.lineTo(x + px * l, y + (py - 1.5) * e); ctx.lineTo(x + (px + (a.chao ? 7 : -5)) * l, y + (py - (a.chao ? 1.5 : -3)) * e);
  });
  ctx.stroke();
}
// ---- as mesmas figuras em blocos quadrados, para o tema Pixel Art ----
// Cada letra é um bloco: a ave, w asa, c cavaleiro, l lança, o vão (olho e viseira), t dente, s serpente, e escama, p pterodáctilo, m membrana, k preto
const PIXEL = {
  heroi: ["......aa...........", ".......accc........", "........cco..aaa...", "........ccc..aoacc.", ".......ccc...aa....", ".......cccc..aa....", ".......cccllllllll.", "..a....ccc..aa.....", "aaa.aaaccaaaaa.....", ".aaaaaaaccaaaa.....", "aaa.aaaaccaaa......", ".....aaaacaa......."],
  inimigo: ["...................", "........ccc........", "........cco........", "........ccc...aaa..", ".......ccc...aaoacc", ".......cccc..aaaa.c", ".......cccllllllll.", "a......ccc..aaaa...", "aaaaaaaccaaaaa.....", ".aaaaaaaccaaa......", "aaaaaaaaccaa.......", ".....aaaacaa......."],
  cacador: ["......cc", ".......c"], lorde: [".......c...c", ".......c...c"],
  asas: [[".", "..ww", "..www", "...www", "...wwww", "....wwww", "....wwwww", ".....wwwww", "......wwww"], [".", ".", ".", ".", ".", ".", ".", ".www", "wwwwwwwwww", ".wwwwwwwww", "...wwwwww"], [".", ".", ".", ".", ".", ".", ".", ".", "......wwww", ".....wwwww", ".....wwww", "....wwww", "....www", "...www", "...ww"]],
  pernas: { voa: ["......aa", "....aa"], freia: [".........aa", "..........aa", "...........aaa"], abre: [".......a..a", "......a....a", "......aa...aa"], junta: ["........aa", "........a.a", "........aa"] },
  aPe: [".ccc", ".cco", "ccccc", ".ccc", ".c.c"], ovo: [".aa.", "awaa", "aaaw", ".aa."],
  ptero: ["", "", "", "", ".........pp", "..........ppp", "...........ppkp", ".....pppppppppp", "..ppppppppppppp", "pp.pppppppppp", ".....ppppp"],
  fechado: ["", "", "", "", "", "", "", "...............pppppp"], aberto: ["", "", "", "", "", "", "...............pppppp", "", "...............pp", "................pppp"],
  voo: [["....mm", "....mmm", "....mmmm", ".....mmmm", ".....mmmm", "......mmmm", "......mmmmm", ".......mmmmm"], ["", "", "", "", "", "", "m.mmmmmmmm", "mmmmmmmmmmm", ".mmmmmmmmmm", "...mmmmmmm"], ["", "", "", "", "", "", "", ".......mmmmm", "......mmmmm", "......mmmmm", ".....mmmmm", ".....mmmm", "....mmmm", "....mmm", "....mm"]],
  cabeca: ["..........", ".ss.sss...", "ssskssss..", "ssssssssss", "sssssssss.", "..........."], bote: ["......sssss", ".ssskssss..", "sssssst.t..", "ssss.......", "sssssst.t..", ".sssssssss."]
};
[PIXEL.ptero, PIXEL.fechado, PIXEL.aberto].concat(PIXEL.voo).forEach(function (f) { f.forEach(function (l, j) { f[j] = l.split("").map(function (c, i) { return c.repeat([1, 4, 8, 12, 16, 17, 18, 19].indexOf(i) >= 0 ? 2 : 1); }).join(""); }); });      // o pterodáctilo, esticado
function blocos(ctx, linhas, x, y, lado, b, cores) {      // um traçado por cor, com os blocos vizinhos emendados
  Object.keys(cores).forEach(function (k) {
    ctx.beginPath(); let tem = false;
    linhas.forEach(function (l, j) { for (let i = 0; i < l.length; i++) if (l[i] === k) { let a = i; while (l[i + 1] === k) i++; let w = (i - a + 1) * b; tem = true; ctx.rect(lado > 0 ? x + a * b : x - a * b - w, y + j * b, w + b * 0.04, b * 1.04); } });
    if (tem) { ctx.fillStyle = cores[k]; ctx.fill(); }
  });
}
let semCavaleiro = PIXEL.inimigo.map(function (l, j) { return l.split("").map(function (c, i) { return j > 7 ? (c === "c" ? "a" : c) : i > 11 && c !== "l" ? c : j === 6 && i > 11 && i < 16 ? "a" : "."; }).join(""); });
function pintarAvePixel(ctx, a, x, y, e) {
  let C = COR[a.tipo], b = 5 * e, l = a.lado, X = x - 45 * e * l, Y = y - 50 * e, cores = { a: C[0], c: C[1], o: COR.vao, l: COR.tinta, w: C[2] };
  let p = PIXEL.pernas[!a.chao ? "voa" : a.freia ? "freia" : Math.abs(a.vx) > 0.3 && Math.cos(a.passo * 2) > 0 ? "abre" : "junta"];
  blocos(ctx, p, X, y + 10 * e, l, b, cores); blocos(ctx, a.solta ? semCavaleiro : a.tipo === "heroi" ? PIXEL.heroi : PIXEL.inimigo, X, Y, l, b, cores);
  if (!a.solta && PIXEL[a.tipo] && a.tipo !== "heroi") blocos(ctx, PIXEL[a.tipo], X, Y, l, b, cores);
  blocos(ctx, PIXEL.asas[a.asa < -0.4 ? 0 : a.asa > 0.45 ? 2 : 1], X, Y, l, b, cores);
}
function pintarPteroPixel(ctx, p, x, y) {
  let q = Math.sin(p.t * 0.17), l = p.lado, X = x - 78 * l, cores = { p: COR.ptero, m: COR.membrana, k: PRETO };
  [PIXEL.ptero, p.boca > 0.45 ? PIXEL.aberto : PIXEL.fechado, PIXEL.voo[q < -0.35 ? 0 : q > 0.35 ? 2 : 1]].forEach(function (f) { blocos(ctx, f, X, y - 48, l, 6, cores); });
}
function pintarSerpentePixel(ctx, x0) {   // uma pilha de quadrados ao longo da mesma curva
  let s = serpente, L = s.lado, d = x0 - s.base, g = 6, casa = function (v) { return Math.round(v / g) * g; }, quadra = function (x, y, w, c) { ctx.fillStyle = c; ctx.fillRect(x0 + casa(x - x0 - w / 2), LAVA + casa(y - LAVA - w / 2), w, w); };
  if (serpenteAcordada() || s.alto > 0) for (let i = 0; i < 3; i++) {
    let X = x0 - L * (50 + i * 42), h = casa(15 - i * 2 + 6 * Math.sin(tempo * 0.07 - i * 1.3)); if (Math.abs(X - d - TOCA) > MEIA_TOCA + 22 || h < 6) continue;
    ctx.fillStyle = COR.serpente; ctx.fillRect(X - 18, LAVA - h + 6, 36, h + 6); ctx.fillRect(X - 12, LAVA - h, 24, 12); ctx.fillStyle = COR.escama; ctx.fillRect(X - 6, LAVA - h - 6, 12, 12);
  }
  if (s.alto <= 1) return;
  let hx = s.x + d, hy = LAVA - s.alto, bx = x0 - L * 26, y0 = LAVA + 34, n = 11;
  for (let i = 0; i <= n; i++) { let u = i / n, v = 1 - u, X = bx * v * v * v + 3 * (bx - L * 34) * v * v * u + 3 * (hx - L * 40) * v * u * u + (hx - L * 6) * u * u * u, Yy = y0 * v * v * v + 3 * (y0 - s.alto * 0.55) * v * v * u + 3 * (hy + s.alto * 0.1 - 12) * v * u * u + hy * u * u * u; quadra(X, Yy, u < 0.45 ? 30 : u < 0.8 ? 24 : 18, i % 2 ? COR.escama : COR.serpente); }
  blocos(ctx, s.boca > 0.3 ? PIXEL.bote : PIXEL.cabeca, x0 + casa(hx - x0) - L * 12, LAVA + casa(hy - LAVA) - 18, L, g, { s: COR.serpente, k: COR.brasa, t: COR.vao });
}
function pintarAve(ctx, a, x, y, e) {
  if (COR.medieval) { pintarAveMedieval(ctx, a, x, y, e); return; }
  if (COR.pixel) { pintarAvePixel(ctx, a, x, y, e); return; }
  let D = a.tipo === "heroi" ? AVE : ABUTRE, C = COR[a.tipo], l = a.lado, ave = C[0], cav = C[1], q = a.asa, A = q < 0 ? ASA[0] : ASA[2], B = ASA[1], k = Math.abs(q), asa = B.map(function (v, i) { return v + (A[i] - v) * k; });
  let cheio = function (lista, cor) { ctx.fillStyle = cor; ctx.beginPath(); lista.forEach(function (p) { poligono(ctx, p, x, y, l, e); }); ctx.fill(); };
  let com = function (p, cor) { cheio([p], cor); ctx.strokeStyle = COR.vao; ctx.lineWidth = 2.2 * e; ctx.lineJoin = "round"; ctx.stroke(); ctx.fill(); };      // com um vão em volta, para as peças não se confundirem
  ctx.strokeStyle = ave; pernas(ctx, a, x, y, e);
  cheio([D.cauda, D.corpo, D.pescoco, D.cabeca], ave); cheio([D.bico], cav); ctx.fillStyle = COR.vao; elipse(ctx, x + D.olho[0] * l * e, y + D.olho[1] * e, 1.7 * e, 1.7 * e, 0);
  if (!a.solta) {
    if (a.tipo === "lorde") cheio([CAVALEIRO.chifres], cav); else if (a.tipo !== "aprendiz") cheio([CAVALEIRO.pluma], a.tipo === "heroi" ? ave : cav);
    com(CAVALEIRO.tronco, cav); cheio([CAVALEIRO.elmo], cav); cheio([CAVALEIRO.viseira], COR.vao); com(CAVALEIRO.lanca, COR.tinta); com(CAVALEIRO.braco, cav); com(CAVALEIRO.perna, cav);
  }
  com(asa, ave);
}
const PTERO = {
  corpo: [-30, 2, -16, -6, 6, -9, 24, -6, 30, 0, 18, 6, -6, 8, -22, 7, -44, 12], crista: [24, -6, 20, -20, 4, -30, 26, -24, 40, -14, 36, -2, 28, 2],
  cima: [36, -13, 70, -8, 76, -5, 36, -4], baixo: [34, -4, 68, -3, 40, 3, 30, 3], olho: [35, -11],
  asa: [[14, -5, 2, -40, -14, -72, -20, -52, -34, -54, -32, -34, -46, -30, -34, -14, -18, -2], [14, -5, -6, -16, -58, -22, -46, -10, -64, -4, -44, 0, -50, 10, -28, 6, -12, 4], [14, -4, 6, 26, -8, 56, -16, 38, -30, 42, -28, 24, -42, 20, -30, 8, -16, 0]]
};
// mais comprido: o corpo e o bico esticados na horizontal
["corpo", "crista", "cima", "baixo", "olho"].forEach(function (k) { PTERO[k] = PTERO[k].map(function (v, i) { return i % 2 ? v : v * 1.38; }); });
function pintarPtero(ctx, p, x, y) {
  if (COR.medieval) { pintarDragao(ctx, p, x, y); return; }
  if (COR.pixel) { pintarPteroPixel(ctx, p, x, y); return; }
  let l = p.lado, q = Math.sin(p.t * 0.17), A = q < 0 ? PTERO.asa[0] : PTERO.asa[2], asa = PTERO.asa[1].map(function (v, i) { return v + (A[i] - v) * Math.abs(q); }), b = p.boca * 0.42, gira = function (v, g) { let r = []; for (let i = 0; i < v.length; i += 2) { let X = v[i] - 47, Y = v[i + 1] + 5; r.push(47 + X * Math.cos(g) - Y * Math.sin(g), -5 + X * Math.sin(g) + Y * Math.cos(g)); } return r; };
  [PTERO.corpo, PTERO.crista, gira(PTERO.cima, -b * 0.5), gira(PTERO.baixo, b), asa].forEach(function (v, i) { ctx.fillStyle = COR.ptero; ctx.beginPath(); poligono(ctx, v, x, y, l, 1); ctx.fill(); if (i === 4) { ctx.strokeStyle = COR.vao; ctx.lineWidth = 1.6; ctx.stroke(); ctx.fill(); } });
  ctx.fillStyle = PRETO; elipse(ctx, x + PTERO.olho[0] * l, y + PTERO.olho[1], 2.4, 2.4, 0);
}

// ======================================================================== O TEMA MEDIEVAL
// Como nas margens dos manuscritos: contorno a nanquim, cores chapadas e um toque de branco. Tudo desenhado em código.
const NANQUIM = "#2b1f19";
function suave(ctx, p) {                  // uma forma fechada, com as pontas do polígono arredondadas. Ponto repetido: canto vivo
  let n = p.length / 2, X = function (i) { return p[(i % n) * 2]; }, Yy = function (i) { return p[(i % n) * 2 + 1]; };
  ctx.beginPath(); ctx.moveTo((X(n - 1) + X(0)) / 2, (Yy(n - 1) + Yy(0)) / 2); for (let i = 0; i < n; i++) ctx.quadraticCurveTo(X(i), Yy(i), (X(i) + X(i + 1)) / 2, (Yy(i) + Yy(i + 1)) / 2); ctx.closePath();
}
function linha(ctx, p) { ctx.beginPath(); ctx.moveTo(p[0], p[1]); for (let i = 2; i < p.length - 2; i += 2) ctx.quadraticCurveTo(p[i], p[i + 1], i < p.length - 4 ? (p[i] + p[i + 2]) / 2 : p[i + 2], i < p.length - 4 ? (p[i + 1] + p[i + 3]) / 2 : p[i + 3]); if (p.length === 4) ctx.lineTo(p[2], p[3]); }
function pinta(ctx, cor, g) { ctx.fillStyle = cor; ctx.fill(); ctx.strokeStyle = NANQUIM; ctx.lineWidth = g || 2.1; ctx.stroke(); }
function tubo(ctx, p, g, cor) { linha(ctx, p); ctx.strokeStyle = NANQUIM; ctx.lineWidth = g + 3.8; ctx.stroke(); ctx.strokeStyle = cor; ctx.lineWidth = g; ctx.stroke(); }      // pescoço, perna, braço
function risco(ctx, p, cor, g) { linha(ctx, p); ctx.strokeStyle = cor || NANQUIM; ctx.lineWidth = g || 1.3; ctx.stroke(); }
function folha(ctx, x, y, ang, c, w, cor, g) {      // folha, pena ou labareda: nasce em (x, y) e aponta para ang
  let a = Math.cos(ang), b = Math.sin(ang), P = function (u, v) { return [x + a * u - b * v, y + b * u + a * v]; }, p = P(c * 0.35, -w), q = P(c * 0.95, -w * 0.75), r = P(c, 0), s = P(c * 0.9, w * 0.7), t = P(c * 0.35, w);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(p[0], p[1], q[0], q[1], r[0], r[1]); ctx.bezierCurveTo(s[0], s[1], t[0], t[1], x, y); pinta(ctx, cor, g || 1.7);
}
function bola(ctx, x, y, a, b) { ctx.beginPath(); ctx.ellipse(x, y, a, b === undefined ? a : b, 0, 0, 6.2832); }
function olhoBravo(ctx, x, y, r) { bola(ctx, x, y, r); pinta(ctx, "#fffaf0", 1.3); ctx.fillStyle = NANQUIM; bola(ctx, x + r * 0.3, y + 0.2, r * 0.45); ctx.fill(); risco(ctx, [x - r * 1.3, y - r * 1.5, x + r * 1.2, y - r * 0.7], NANQUIM, 1.7); }

// cores de cada um: [ave, sobreveste, penas compridas, penas curtas, elmo, pernas]
function elmo(ctx, tipo, C) {
  if (tipo === "heroi" || tipo === "lorde") {        // elmo fechado, com cruz de ouro
    if (tipo === "heroi") { folha(ctx, -1, -39, 3.7, 19, 6, "#c8392b"); folha(ctx, 0, -39, 4.15, 15, 5, "#fffaf0"); }
    else [[-5, 3.9], [6, 5.5]].forEach(function (q) { folha(ctx, q[0], -38, q[1], 14, 3.4, "#f3e6c3"); });
    suave(ctx, [-7, -25, -7, -25, -7, -37, -5, -41, 5, -41, 9, -35, 8, -25, 8, -25]); pinta(ctx, C[4]);
    risco(ctx, [-6, -33.5, 8.5, -33.5], "#d9a82e", 3); risco(ctx, [3.5, -40, 3.5, -26], "#d9a82e", 2.4); risco(ctx, [0, -33.5, 8.5, -33.5], NANQUIM, 1.4);
    if (tipo === "lorde") { ctx.beginPath(); [-8, -37, -9, -45, -4, -41, 1, -47, 5, -41, 10, -45, 9, -37].forEach(function (v, i, p) { if (i % 2) ctx.lineTo(p[i - 1], v); }); ctx.closePath(); pinta(ctx, "#e3b23c", 1.7); }
  } else {                                // rosto à mostra
    suave(ctx, [-5, -33, 7, -33, 8, -28, 5, -23, -3, -23]); pinta(ctx, "#f0c9a0", 1.7); ctx.fillStyle = NANQUIM; bola(ctx, 4.4, -30, 1.1); ctx.fill(); risco(ctx, [2, -26, 5, -27, 8.5, -25.5], tipo === "aprendiz" ? "#8a4a1c" : NANQUIM, 2);
    if (tipo === "aprendiz") { suave(ctx, [-7, -31, -7, -31, -5, -39, 0, -47, 0, -47, 6, -39, 9, -31, 9, -31]); pinta(ctx, C[4]); risco(ctx, [6.5, -32, 7, -26], NANQUIM, 2); risco(ctx, [-2, -36, 0, -42], "#ffffff", 1.4); }
    else { suave(ctx, [-6, -32, -6, -42, 7, -42, 8, -32]); pinta(ctx, C[4]); suave(ctx, [-13, -31, -8, -35, 9, -35, 15, -31, 9, -30, -8, -30]); pinta(ctx, C[4]); folha(ctx, -4, -39, 3.8, 15, 5, "#c8392b"); }
  }
}
function pintarAveMedieval(ctx, a, x, y, e) {
  let C = COR[a.tipo], heroi = a.tipo === "heroi"; ctx.save(); ctx.translate(x, y); ctx.scale(a.lado * e, e); ctx.lineCap = ctx.lineJoin = "round";
  [3.5, 2.8, 3.15].forEach(function (g, i) { folha(ctx, -13, -1, g, 25 - i, 6.5, i === 2 ? C[3] : C[2]); });      // a cauda
  [0, Math.PI].forEach(function (f, i) {  // as pernas
    let qx = -5 + i * 7, k = -a.passo - f, jx = qx - 6, jy = 15, px = qx - 17, py = 18 + i * 3, c = Math.min(1, Math.abs(a.vx) / 2.5);
    if (a.chao && a.freia) { jx = qx + 8; jy = 14; px = qx + 16; py = 23.5; } else if (a.chao) { px = qx + Math.cos(k) * 13 * c; py = 23.5 - Math.max(0, Math.sin(k)) * 9 * c; jx = (qx + px) / 2 - 6; jy = 15 - Math.max(0, Math.sin(k)) * 3 * c; }
    tubo(ctx, [qx, 6, jx, jy, px, py], 2.4, C[5]); let d = a.chao ? 1 : -0.6; risco(ctx, [px, py, px + 8 * d, py + (a.chao ? 0.6 : 3)], NANQUIM, 3.2); risco(ctx, [px, py, px - 4 * d, py + 1], NANQUIM, 2.4);
  });
  if (heroi) {                            // o avestruz
    tubo(ctx, [9, -3, 19, -10, 11, -21, 20, -31], 6, C[0]); suave(ctx, [27, -36, 40, -31, 40, -31, 29, -27, 25, -29]); pinta(ctx, "#eaa12f", 1.8); risco(ctx, [28, -31, 37, -31]);
    suave(ctx, [15, -28, 15, -36, 24, -39, 30, -34, 28, -27, 20, -25]); pinta(ctx, C[0]); [[17, -36, 13, -43], [20, -37, 18, -44], [23, -38, 23, -44]].forEach(function (q) { risco(ctx, q, NANQUIM, 1.4); }); olhoBravo(ctx, 24.5, -32.5, 2.7);
  } else {                                // o abutre
    [2.5, 3.1, 3.7].forEach(function (g) { folha(ctx, 13, -9, g + 1.2, 10, 3.6, "#fffaf0", 1.4); }); tubo(ctx, [8, -3, 20, -6, 22, -14, 27, -20], 7, C[0]);
    suave(ctx, [33, -27, 46, -26, 45, -12, 45, -12, 40, -18, 32, -16]); pinta(ctx, "#eaa12f", 1.8); suave(ctx, [21, -17, 22, -26, 30, -29, 36, -24, 34, -16, 27, -13]); pinta(ctx, C[0]); olhoBravo(ctx, 31, -22, 2.7);
  }
  suave(ctx, [-21, 0, -15, -12, 0, -14, 14, -10, 18, 0, 9, 12, -6, 13, -17, 9]); pinta(ctx, C[0]); risco(ctx, [-4, 9, 5, 9, 12, 3], "rgba(255,255,255,0.75)", 2);
  if (!a.solta) {
    risco(ctx, [-20, -13.5, 50, -21], NANQUIM, 4.6); risco(ctx, [-20, -13.5, 46, -20.6], "#b98546", 1.8);      // a lança, com flâmula
    ctx.beginPath(); ctx.moveTo(47, -24); ctx.lineTo(60, -22); ctx.lineTo(48, -17.6); ctx.closePath(); pinta(ctx, "#e6e8ec", 1.6);
    suave(ctx, [-9, -5, -10, -5, -9, -20, -5, -27, 5, -27, 8, -20, 11, -5, 11, -5, 0, -2]); pinta(ctx, C[1]); risco(ctx, [-3, -9, -4, -4]); risco(ctx, [4, -10, 5, -4]);
    risco(ctx, [-6, -15, 2, -15], "#fffaf0", 2.4); risco(ctx, [-2, -20, -2, -10], "#fffaf0", 2.4);      // a cruz na sobreveste
    tubo(ctx, [1, -7, 9, -3, 6, 6], 4.4, "#8d929c"); risco(ctx, [6, 7, 12, 7.5], NANQUIM, 4); tubo(ctx, [2, -21, 7, -14, 13, -17.5], 3.8, "#8d929c"); elmo(ctx, a.tipo, C);
  }
  let g = (180 - (a.asa < 0 ? 44 : 64) * a.asa) * Math.PI / 180;      // a asa: três fileiras de penas em leque
  for (let i = 0; i < 6; i++) folha(ctx, 2, -4, g + (i - 2.2) * 0.17, 43 - Math.abs(i - 2) * 3.5, 5, i % 2 ? C[2] : C[6]);
  for (let i = 0; i < 4; i++) folha(ctx, 4, -4, g + (i - 1.5) * 0.25, 26, 5, "#fffaf0"); for (let i = 0; i < 3; i++) folha(ctx, 5, -4, g + (i - 1) * 0.36, 17, 5, C[3]);
  bola(ctx, 5, -4, 5); pinta(ctx, C[0], 1.8); ctx.restore();
}
function pintarOvoMedieval(ctx, o, x) {
  ctx.lineCap = ctx.lineJoin = "round"; let C = COR[o.tipo];
  if (o.pe) { let v = Math.sin(tempo * 0.2) * 1.2; ctx.save(); ctx.translate(x, o.y + 14 + v); ctx.scale(0.85, 0.85); tubo(ctx, [-3, -8, -3, -7 - v], 3.4, "#8d929c"); tubo(ctx, [4, -8, 4, -7 - v], 3.4, "#8d929c"); suave(ctx, [-8, -8, -9, -8, -6, -26, 6, -26, 10, -8, 10, -8]); pinta(ctx, C[1]); elmo(ctx, o.tipo, C); ctx.restore(); return; }
  let falta = o.choca - o.t; ctx.save(); ctx.translate(x, o.y - 1); ctx.rotate(falta < 170 ? Math.sin(tempo * 0.55) * 0.35 * (1 - falta / 170) : o.x * 0.05 * (Math.abs(o.vx) > 0.1 ? 1 : 0));
  bola(ctx, 0, 0, 9.5, 11.5); pinta(ctx, "#fffaf0", 2.4); ctx.fillStyle = C[1]; [[-3.5, -4.5, 2.2], [3.5, -1, 2.8], [-2.5, 5, 2.4]].forEach(function (q) { bola(ctx, q[0], q[1], q[2]); ctx.fill(); }); ctx.restore();
}
function pintarDragao(ctx, p, x, y) {     // no lugar do pterodáctilo, um dragão amarelo
  let q = Math.sin(p.t * 0.17), A = q < 0 ? PTERO.asa[0] : PTERO.asa[2], w = PTERO.asa[1].map(function (v, i) { return v + (A[i] - v) * Math.abs(q); }), b = p.boca * 0.5, c = COR.ptero, s = Math.sin(p.t * 0.1) * 4;
  ctx.save(); ctx.translate(x, y); ctx.scale(p.lado, 1); ctx.lineCap = ctx.lineJoin = "round";
  tubo(ctx, [-26, 2, -52, 8 + s, -66, -4 - s, -86, 4], 5, c); folha(ctx, -84, 4, 3.0, 17, 6, "#c8392b"); [[-30, 9], [-14, 11]].forEach(function (r) { tubo(ctx, [r[0], 5, r[0] - 8, r[1] + 2, r[0] - 15, r[1]], 3, c); risco(ctx, [r[0] - 15, r[1], r[0] - 21, r[1] + 3], NANQUIM, 2.4); });
  suave(ctx, [-42, 2, -24, -11, 10, -12, 34, -8, 38, 3, 16, 10, -18, 11]); pinta(ctx, c, 2.4); for (let i = 0; i < 7; i++) risco(ctx, [-16 + i * 7, 9 - i * 0.5, -13 + i * 7, 4 - i * 0.5], NANQUIM, 1.3);
  [[36, -14, 4.1], [32, -12, 3.6]].forEach(function (r) { folha(ctx, r[0], r[1], r[2], 19, 4, "#fffaf0"); });
  let mand = function (v, g, cor) { ctx.save(); ctx.translate(42, -4); ctx.rotate(g); suave(ctx, v); pinta(ctx, cor, 2.2); ctx.restore(); };
  if (b > 0.1) { ctx.save(); ctx.translate(46, -3); tubo(ctx, [0, 0, 18, 2, 28, -4 + s, 38, 2], 1.8, "#c8392b"); ctx.restore(); }
  mand([-8, 0, 14, 1, 44, -1, 44, -1, 40, 5, 10, 9, -8, 7], b, c); mand([-12, 6, -12, -10, 2, -15, 22, -9, 47, -8, 47, 1, 47, 1, 12, 1], -b * 0.6, c);
  if (b > 0.1) { ctx.save(); ctx.translate(42, -4); ctx.rotate(-b * 0.6); ctx.beginPath(); [14, 23, 32, 40].forEach(function (v) { ctx.moveTo(v, 0); ctx.lineTo(v + 3, 6); ctx.lineTo(v + 6, -0.5); }); pinta(ctx, "#fffaf0", 1.2); ctx.restore(); }
  olhoBravo(ctx, 47, -13, 3.4);
  ctx.beginPath(); for (let i = 0; i < w.length; i += 2) ctx.lineTo(w[i], w[i + 1]); ctx.closePath(); pinta(ctx, "#c8392b", 2.4); [4, 8, 12].forEach(function (i) { risco(ctx, [w[0] - 6, w[1] + 1, w[i], w[i + 1]], NANQUIM, 1.6); risco(ctx, [w[0] - 9, w[1] + 1, (w[i] + w[0] - 9) / 2 - 2, (w[i + 1] + w[1]) / 2 + 2], "rgba(255,255,255,0.6)", 1.3); });
  bola(ctx, 10, -5, 5); pinta(ctx, c, 1.8); ctx.restore();
}
function pintarSerpenteMedieval(ctx, x0) {
  let s = serpente, L = s.lado, d = x0 - s.base, cor = COR.serpente; ctx.save(); ctx.lineCap = ctx.lineJoin = "round";
  if (serpenteAcordada() || s.alto > 0) for (let i = 0; i < 3; i++) {
    let X = x0 - L * (54 + i * 44), h = 20 - i * 3 + 6 * Math.sin(tempo * 0.07 - i * 1.3); if (Math.abs(X - d - TOCA) > MEIA_TOCA + 22 || h < 5) continue;
    for (let k = -1; k < 2; k++) folha(ctx, X + k * 10, LAVA - h + Math.abs(k) * 5 + 3, -1.57 - L * 0.4, 12, 4, "#c8392b"); ctx.beginPath(); ctx.moveTo(X - 21, LAVA + 12); ctx.bezierCurveTo(X - 19, LAVA - h * 1.3, X + 19, LAVA - h * 1.3, X + 21, LAVA + 12); pinta(ctx, cor, 2.4); [-9, 0, 9].forEach(function (k) { risco(ctx, [X + k, LAVA - h * 0.55, X + k * 1.3, LAVA + 8]); });
  }
  if (s.alto > 1) {
    let hx = s.x + d, hy = LAVA - s.alto, bx = x0 - L * 26, y0 = LAVA + 34, n = 16, pt = [];
    for (let i = 0; i <= n; i++) { let u = i / n, v = 1 - u; pt.push([bx * v * v * v + 3 * (bx - L * 34) * v * v * u + 3 * (hx - L * 40) * v * u * u + (hx - L * 6) * u * u * u, y0 * v * v * v + 3 * (y0 - s.alto * 0.55) * v * v * u + 3 * (hy + s.alto * 0.1 - 12) * v * u * u + hy * u * u * u, 15 - 6 * u]); }
    let lado = function (k, i) { let p = pt[Math.max(0, i - 1)], q = pt[Math.min(n, i + 1)], c = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [pt[i][0] - (q[1] - p[1]) / c * pt[i][2] * k * L, pt[i][1] + (q[0] - p[0]) / c * pt[i][2] * k * L]; };
    for (let i = 1; i < n; i += 2) { let a = lado(-0.8, i), p = pt[i]; folha(ctx, a[0], a[1], Math.atan2(a[1] - p[1], a[0] - p[0]), 13, 4.5, "#c8392b"); }      // a crista nas costas
    ctx.beginPath(); for (let i = 0; i <= n; i++) { let a = lado(1, i); ctx.lineTo(a[0], a[1]); } for (let i = n; i >= 0; i--) { let a = lado(-1, i); ctx.lineTo(a[0], a[1]); } ctx.closePath(); pinta(ctx, cor, 2.6);
    for (let i = 1; i < n; i++) { let a = lado(1, i), b = lado(0.15, i); risco(ctx, [a[0], a[1], b[0], b[1]], NANQUIM, 1.4); } ctx.beginPath(); for (let i = 1; i < n; i++) { let a = lado(-0.55, i); ctx.lineTo(a[0], a[1]); } ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.lineWidth = 2; ctx.stroke();
    let a = s.boca * 0.6, peca = function (g, f) { ctx.save(); ctx.translate(hx, hy); ctx.scale(L, 1); ctx.rotate(g); f(); ctx.restore(); }, dentes = function (v, h) { ctx.beginPath(); v.forEach(function (q) { ctx.moveTo(q, 2); ctx.lineTo(q + 2.5, 2 + h); ctx.lineTo(q + 5, 2); }); pinta(ctx, "#fffaf0", 1.2); };
    if (a > 0.1) peca(0, function () { tubo(ctx, [8, 3, 22, 6, 32, -1, 42, 5], 2, "#c8392b"); });
    peca(a, function () { dentes([14, 22, 29], -6); suave(ctx, [-8, 1, 14, 2, 36, 0, 38, 5, 26, 11, 6, 13, -8, 11]); pinta(ctx, cor, 2.3); });
    peca(-a * 0.8, function () { folha(ctx, -4, -9, 3.6, 19, 6, cor); folha(ctx, 0, -11, 4.1, 16, 5, cor); dentes([15, 23, 31], 7); suave(ctx, [-12, 6, -12, -10, 2, -17, 16, -10, 30, -13, 41, -7, 40, 3, 12, 3]); pinta(ctx, cor, 2.3); olhoBravo(ctx, 8, -9, 3.6); ctx.fillStyle = NANQUIM; bola(ctx, 34, -7, 1.5); ctx.fill(); });
  }
  ctx.restore();
}
// ---- o pergaminho ----
let pergaminho = null, moldePergaminho = null;
function pintarPergaminho(ctx) {
  if (!pergaminho) {                      // um ladrilho que se repete sem emenda: manchas grandes, fibras e pingos
    let N = 512, c = document.createElement("canvas"); c.width = c.height = N; let g = c.getContext("2d"), im = g.createImageData(N, N), ruido = function (n) { let v = []; for (let i = 0; i < n * n; i++) v.push(Math.random()); return function (x, y) { let a = x / N * n, b = y / N * n, i = Math.floor(a), j = Math.floor(b), u = a - i, w = b - j; u = u * u * (3 - 2 * u); w = w * w * (3 - 2 * w); let q = function (i, j) { return v[(j % n) * n + i % n]; }; return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - w) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * w; }; }, r1 = ruido(4), r2 = ruido(13), r3 = ruido(64);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = (r1(x, y) - 0.5) * 22 + (r2(x, y) - 0.5) * 12 + (r3(x, y) - 0.5) * 9 + (Math.random() - 0.5) * 9, k = (y * N + x) * 4; im.data[k] = 238 + v * 0.7; im.data[k + 1] = 222 + v; im.data[k + 2] = 184 + v * 1.5; im.data[k + 3] = 255; }
    g.putImageData(im, 0, 0); g.fillStyle = "rgba(120,80,40,0.35)"; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(8 + Math.random() * 496, 8 + Math.random() * 496, Math.random() * 1.6 + 0.3, 0, 6.3); g.fill(); } pergaminho = c;
  }
  ctx.imageSmoothingEnabled = false; ctx.fillStyle = moldePergaminho = moldePergaminho || ctx.createPattern(pergaminho, "repeat"); ctx.fillRect(vista.l - 2, vista.t - 2, vista.r - vista.l + 4, vista.b - vista.t + 4); ctx.imageSmoothingEnabled = true;
  ctx.strokeStyle = "rgba(150,95,60,0.16)"; ctx.lineWidth = 1.5; ctx.beginPath(); for (let y = Math.ceil(vista.t / 180) * 180; y < Math.min(vista.b, 130); y += 180) { ctx.moveTo(vista.l, y); ctx.lineTo(vista.r, y); ctx.moveTo(vista.l, y + 9); ctx.lineTo(vista.r, y + 9); } for (let x = Math.ceil(vista.l / 660) * 660; x < vista.r; x += 660) { ctx.moveTo(x, vista.t); ctx.lineTo(x, vista.b); } ctx.stroke();      // as pautas do copista
}
// ---- plataformas: réguas douradas com hera, como as que separam as cenas nas margens ----
function plantarHera(p) {
  p.hera = []; let m = p.w / 2; for (let x = -m + 14, k = 0; x < m - 10; x += entre(20, 40), k++) p.hera.push([x, Math.max(13, espessura(p, x) - 1), k % 2 ? entre(0.3, 1.2) : entre(1.9, 2.8), entre(12, 18), um(["#c8392b", "#3f63b0", "#5f9a5a", "#5f9a5a", "#dfa23a"])]);
}
function carimbar(ctx, p, x) {            // o desenho é o mesmo em todos os quadros: fica guardado, na nitidez da tela
  let k = Math.abs(ctx.getTransform().a), m = p.w / 2 + 34, alto = p.arcos ? 350 : 86, c = p.carimbo;
  if (!c || (Math.abs(c.k / k - 1) > 0.02 && tempo - c.em > 12)) {
    let tela = c ? c.tela : document.createElement("canvas"); tela.width = Math.ceil(m * 2 * k); tela.height = Math.ceil(alto * k); let g = tela.getContext("2d"); g.scale(k, k); g.translate(m, 14 - p.y); pintarPlataformaMedieval(g, p, 0); c = p.carimbo = { tela: tela, k: k, em: tempo };
  }
  ctx.drawImage(c.tela, x - m, p.y - 14, c.tela.width / c.k, c.tela.height / c.k);
}
function pintarPlataformaMedieval(ctx, p, x) {
  let m = p.w / 2, y = p.y; ctx.save(); ctx.translate(x, y); ctx.lineCap = ctx.lineJoin = "round";
  if (p === CHAO) {                       // terra em camadas onduladas
    ctx.beginPath(); contorno(ctx, p.borda, 0, 0); ctx.fillStyle = COR.rocha; ctx.fill(); ctx.save(); ctx.clip();
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-m, 400); for (let X = -m; X < m; X += 52) { let q = X + (k % 2) * 26, Q = 9 + k * 11; ctx.lineTo(q - 26, Q + 5); ctx.quadraticCurveTo(q, Q - 6, q + 26, Q + 5); } ctx.lineTo(m, 400); ctx.closePath(); pinta(ctx, k % 2 ? COR.fenda : COR.rocha, 1.6); }
    ctx.restore(); ctx.beginPath(); contorno(ctx, p.borda, 0, 0); ctx.strokeStyle = NANQUIM; ctx.lineWidth = 2.6; ctx.stroke();
  } else if (p === PONTE) { ctx.beginPath(); ctx.rect(-m - 4, 0, p.w + 8, 11); pinta(ctx, "#b98546", 2.4); ctx.beginPath(); for (let X = -m + 30; X < m; X += 36) { ctx.moveTo(X, 1); ctx.lineTo(X + 1.5, 10); } ctx.lineWidth = 1.6; ctx.stroke(); }
  else {
    suave(ctx, p.borda.reduce(function (v, b) { v.push(b[0], b[1]); return v; }, [])); ctx.fillStyle = COR.rocha; ctx.fill(); ctx.save(); ctx.clip();
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-m, 70); for (let X = -m; X < m + 26; X += 52) { let q = X + (k % 2) * 26, Q = 14 + k * 10; ctx.lineTo(q - 26, Q + 5); ctx.quadraticCurveTo(q, Q - 6, q + 26, Q + 5); } ctx.lineTo(m, 70); ctx.closePath(); pinta(ctx, k % 2 ? COR.rocha : COR.fenda, 1.6); }
    ctx.restore(); suave(ctx, p.borda.reduce(function (v, b) { v.push(b[0], b[1]); return v; }, [])); ctx.strokeStyle = NANQUIM; ctx.lineWidth = 2.4; ctx.stroke();
    p.hera.forEach(function (h) { folha(ctx, h[0], h[1], h[2], h[3], 5.5, h[4], 1.6); });
    [-1, 1].forEach(function (s) { tubo(ctx, [s * (m - 6), 5, s * (m + 13), 5, s * (m + 15), -8, s * (m + 5), -9], 2.2, COR.relva); folha(ctx, s * (m + 10), 5, s > 0 ? 0.6 : 2.5, 15, 6, s > 0 ? "#3f63b0" : "#c8392b", 1.7); });
  }
  if (p !== PONTE) { ctx.beginPath(); ctx.rect(-m, 0, p.w, 9); pinta(ctx, COR.relva, 2.6); risco(ctx, [-m + 3, 3, m - 3, 3], "rgba(255,255,255,0.7)", 1.6); risco(ctx, [-m + 1, 6, m - 1, 6], NANQUIM, 1); }
  ctx.restore();
}
// ---- o fogo: fileiras de labaredas, que lá embaixo se soltam em línguas de fogo ----
let linguas = [];
for (let y = 150; y < 690; y += 46) for (let x = 0; x < LARGURA; x += 66) if (Math.random() > Math.pow((y - 100) / 600, 0.7)) linguas.push([x + entre(-20, 20), y + entre(-14, 14), entre(0.7, 1.15) * (19 - y / 58), entre(0, 6), um(["#d9502c", "#d9502c", "#e8862f"])]);
function pintarFogo(ctx, frente) {
  ctx.lineCap = ctx.lineJoin = "round"; let cores = ["#e8862f", "#d9502c", "#c23b26", "#d9502c"];
  if (!frente) linguas.forEach(function (f) { copias(f[0], 30, function (x) { let s = f[2], y = LAVA + f[1] + Math.sin(tempo * 0.05 + f[3]) * 4, t = Math.sin(tempo * 0.09 + f[3]) * s * 0.3; ctx.beginPath(); ctx.moveTo(x + t, y - s * 1.7); ctx.bezierCurveTo(x - s * 0.2, y - s * 0.8, x - s * 1.1, y + s * 0.8, x, y + s); ctx.bezierCurveTo(x + s, y + s * 0.8, x + s * 0.6, y - s * 0.3, x + t, y - s * 1.7); pinta(ctx, f[4], 1.8); }); });
  for (let k = 0; k < 4; k++) {
    let w = 60 + k * 8, y = LAVA + 7 + k * 27, a = Math.floor(vista.l / w) * w - w, fio = [];
    ctx.beginPath(); ctx.moveTo(a, y + 44); ctx.lineTo(a, y);
    for (let x = a; x < vista.r + w; x += w) { let i = Math.round(x / w), h = 17 + ((i * 7 + k * 3) % 5 + 5) % 5 * 2.5 + Math.sin(tempo * 0.06 + i * 2.1 + k) * 5, t = Math.sin(tempo * 0.045 + i * 1.3 + k * 2) * 6; ctx.bezierCurveTo(x + w * 0.3, y + 4, x + w * 0.3 + t, y - h * 0.5, x + w * 0.62 + t, y - h); ctx.bezierCurveTo(x + w * 0.5 + t, y - h * 0.3, x + w * 0.72, y + 3, x + w, y); fio.push([x + w * 0.36, y + 5, x + w * 0.42 + t * 0.7, y - h * 0.4]); }
    if (k < 3) ctx.lineTo(vista.r + w * 2, y + 44); else for (let x = a + Math.ceil((vista.r + w - a) / w) * w; x > a; x -= w) { let i = Math.round(x / w), h = 26 + ((i * 11) % 7 + 7) % 7 * 7; ctx.lineTo(x, y + 14); ctx.quadraticCurveTo(x - w * 0.42, y + 18, x - w * 0.5, y + 14 + h); ctx.quadraticCurveTo(x - w * 0.62, y + 18, x - w, y + 14); }
    ctx.closePath(); pinta(ctx, cores[k], 2.2); ctx.beginPath(); fio.forEach(function (f) { ctx.moveTo(f[0], f[1]); ctx.quadraticCurveTo(f[0] + 5, f[1] - 8, f[2], f[3]); }); ctx.strokeStyle = "rgba(255,240,210,0.75)"; ctx.lineWidth = 2; ctx.stroke();
  }
}
// ---- as letras ----
let desenhoDaLetra = {};
function gotico(ctx, texto, x, y, tam, alinha, cores, fonte) {      // cores: uma, ou uma função que dá a cor de cada letra
  let F = LETRAS[fonte || "gotica"], k = tam / F.em, v = String(texto).split(""), larg = function (c) { return F.l[c] ? F.l[c][0] : F.em * 0.3; }, total = v.reduce(function (s, c) { return s + larg(c); }, 0) * k; if (cores === undefined) return total;
  x -= alinha === "center" ? total / 2 : alinha === "right" ? total : 0;
  v.forEach(function (c, i) { if (F.l[c] && F.l[c][1]) { let id = (fonte || "") + c; if (!desenhoDaLetra[id]) desenhoDaLetra[id] = new Path2D(F.l[c][1]); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = typeof cores === "function" ? cores(i, c) : cores; ctx.fill(desenhoDaLetra[id]); ctx.restore(); } x += larg(c) * k; });
  return total;
}
function capitular(t) { return t.toLowerCase().replace(/(^|\s)(\S)/g, function (m, a, b) { return a + b.toUpperCase(); }); }
function moldura(ctx, x, y, w, h) { ctx.fillStyle = "#f6eacb"; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.strokeStyle = NANQUIM; ctx.lineWidth = 2.4; ctx.strokeRect(x - w / 2, y - h / 2, w, h); ctx.lineWidth = 1; ctx.strokeRect(x - w / 2 + 5, y - h / 2 + 5, w - 10, h - 10); }

// ======================================================================== QUEM ESTÁ EM CENA
let heroi = null, inimigos = [], soltas = [], ovos = [], ptero = null, fila = [];
let penas = [], bolhas = [], avisos = [], mensagem = null;
function novaAve(tipo, x, y) { return { tipo: tipo, x: x, y: y, vx: 0, vy: 0, lado: Math.random() < 0.5 ? -1 : 1, chao: false, asa: 0, bate: 99, passo: 0, freia: false, nasce: 0, preso: null, fora: false, trava: 0, alvoY: 0, pensa: 0, cansa: 0 }; }
// quem acabou de nascer pisca e não pode ser ferido, até se mexer
function aves() { return (heroi && !heroi.fora ? [heroi] : []).concat(inimigos, soltas); }
function bater(a) {                       // uma batida de asas
  a.bate = 0; if (a.preso !== null) { a.preso++; a.y -= 9; return; }
  a.vy = Math.min(a.vy, Math.max(-SUBIDA, (a.vy > 0 ? a.vy * 0.65 : a.vy) - BATIDA - (a.chao ? 0.5 : 0))); a.chao = false;      // a queda não some de uma vez, e um rebote não é freado
}
function fisica(a) {
  a.vy = Math.min(QUEDA, a.vy + (a.chao ? 0 : GRAVIDADE)); a.x += a.vx; a.y += a.vy; if (a.trava > 0) a.trava--;
  let apoio = false;
  plataformas.forEach(function (p) {
    if (!p.viva || a.t > 600) return; let dx = dist(a.x, p.x), folga = p.w / 2 - Math.abs(dx);
    if (folga < -15 || a.y + 25 < p.y - 0.01 || a.y - 36 > p.y + espessura(p, dx)) return;
    let cima = a.y + 25 - p.y, baixo = p.y + espessura(p, dx) - (a.y - 36), lado = folga + 15;
    if (a.vy >= 0 && cima < 13 && folga > -9) { a.y = p.y - 25; a.vy = 0; apoio = true; }
    else if (a.chao && cima < 13) return;
    else if (baixo < lado && baixo < cima) { a.y += baixo; if (a.vy < 0) { a.vy = -a.vy * 0.45 + 0.3; ricochetear(a); } }
    else { a.x += sinal(dx) * lado; if (a.vx * dx < 0) { a.vx *= -0.88; ricochetear(a); } }
  });
  a.chao = apoio;
  a.bate++; let q = a.bate < 5 ? 1 : a.bate < 13 ? 1 - (a.bate - 5) / 4 : a.chao ? 0.35 : a.vy > 1.2 ? -0.75 : -0.25; a.asa += (q - a.asa) * 0.45;      // bateu: desce, volta e plana
  if (a.chao) { a.passo += Math.abs(a.vx) * 0.1 * (a.vx * a.lado > 0 ? 1 : -1); }
}
function dirigirAve(a, dir, acel, max) {  // dir: -1, 0 ou 1
  a.freia = a.chao && dir && a.vx * dir < -0.6; if (a.freia) cantarPneu(a); else if (a.guincho) { a.guincho.stop(); a.guincho = null; }
  if (dir) { a.lado = a.freia ? -dir : dir; a.vx = limite(a.vx + dir * acel * (a.freia ? 1.35 : 1), -Math.max(max, Math.abs(a.vx)), Math.max(max, Math.abs(a.vx))); if (Math.abs(a.vx) > max) a.vx *= 0.97; }
  else if (a.chao) a.vx *= 0.978; else a.vx *= 0.999;
}

// ---- o que cada inimigo sabe fazer ----
const SABER = {
  aprendiz: { max: 3.3, acel: 0.065, ritmo: 11, vale: 500, vira: "cacador" },     // voa sem rumo
  cacador: { max: 4.5, acel: 0.095, ritmo: 9, vale: 750, vira: "lorde" },        // procura a sua altura
  lorde: { max: 6, acel: 0.14, ritmo: 7, vale: 1500, vira: "lorde" }           // fica acima e desce na hora certa
};
function pensar(e) {
  let S = SABER[e.tipo], h = heroi && !heroi.fora && !heroi.nasce && !heroi.imune && heroi.y > TETO - 150 ? heroi : null, dx = h ? dist(h.x, e.x) : 0;
  if (--e.pensa <= 0) {
    e.pensa = entre(50, 170); e.alvoY = limite((heroi ? heroi.y : 0) + entre(-420, 420), TETO + 60, 95); if (Math.random() < 0.25) e.rumo = -e.rumo; if (Math.abs(dx) > 850) e.rumo = sinal(dx);      // não se afasta demais do herói
    e.caca = h && (e.tipo === "lorde" || (e.tipo === "cacador" && Math.random() < 0.75) || Math.random() < 0.18);
  }
  if (e.caca && h) { e.rumo = Math.abs(dx) > 30 ? sinal(dx) : e.rumo; e.alvoY = e.tipo === "lorde" && Math.abs(dx) > 200 ? h.y - 85 : h.y - (e.tipo === "aprendiz" ? 4 : 24); }
  if (Math.abs(dist(e.x, TOCA)) < PONTE.w / 2 + 40 && !PONTE.viva) e.alvoY = Math.min(e.alvoY, e.tipo === "aprendiz" ? 105 : 62);      // cuidado com a lava
  let max = S.max * (1 + Math.min(0.35, fase * 0.012)); dirigirAve(e, e.rumo, S.acel, max);
  if (e.preso !== null) { if (Math.random() < 0.065) bater(e); return; }
  if (e.chao) { if (++e.andou > entre(20, 160)) { e.andou = 0; bater(e); } } else if (--e.cansa <= 0 && e.y > e.alvoY && e.vy > -1.6) { bater(e); e.cansa = S.ritmo * entre(0.8, 1.5); }
}

// ======================================================================== O DUELO
function pontuar(n, x, y) {
  let antes = Math.floor(pontos / VIDA_EXTRA); pontos += n; if (x !== undefined) avisos.push({ x: x, y: y, t: 0, texto: n });
  if (Math.floor(pontos / VIDA_EXTRA) > antes) { vidas++; tocar("vida"); }
}
function soltarPenas(x, y, cor, n) { for (let i = 0; i < n; i++) penas.push({ x: x, y: y, vx: entre(-3, 3), vy: entre(-3.4, 1), t: 0, vida: entre(35, 80), r: entre(3, 7), g: entre(0, 6), cor: cor }); }
// as plumas do avestruz: o estouro as joga para os lados; depois elas descem balançando, como um pêndulo
let plumas = [];
function espalharPlumas(a) {
  let C = COR[a.tipo], cores = COR.medieval ? [C[0], C[2], C[3], C[6]] : COR.pixel ? [C[0], C[2], C[1]] : [C[0], C[0], C[1]];
  for (let i = 0; i < 22; i++) { let l = i % 2 ? 1 : -1; plumas.push({ x: a.x + entre(-12, 12), y: a.y + entre(-22, 8), vx: l * entre(1.5, 9.5), vy: entre(-4.5, 0.8), giro: entre(0, 6.28), fase: entre(0, 6.28), ritmo: entre(0.042, 0.066), arco: entre(16, 34), cai: entre(0.7, 1.25), c: entre(17, 29), cor: um(cores), t: 0, vida: entre(230, 340) }); }
}
function moverPlumas() {
  plumas = plumas.filter(function (p) {
    p.t++; p.vx *= 0.925; p.vy = p.vy * 0.93 + p.cai * 0.07; p.fase += p.ritmo; let solta = Math.min(1, p.t / 45);      // o balanço cresce conforme o impulso acaba
    let s = Math.sin(p.fase); p.bx = s * p.arco * solta; p.by = -s * s * p.arco * 0.42 * solta;      // nas pontas do balanço, ela sobe um pouco
    p.x += p.vx; p.y += p.vy; p.ang = p.giro * (1 - solta) - s * 0.75 * solta; return p.t < p.vida;
  });
}
function pintarPluma(ctx, p, x, y) {
  let a = Math.cos(p.ang), b = Math.sin(p.ang), c = p.c / 2;
  if (COR.pixel) { ctx.fillStyle = p.cor; for (let i = -2; i < 3; i++) ctx.fillRect(Math.round((x + a * i * 5) / 5) * 5, Math.round((y + b * i * 5) / 5) * 5, 5, Math.abs(i) < 2 ? 10 : 5); return; }
  if (COR.medieval) { ctx.lineCap = ctx.lineJoin = "round"; folha(ctx, x - a * c, y - b * c, p.ang, p.c, 5, p.cor, 1.7); risco(ctx, [x - a * c * 1.4, y - b * c * 1.4, x + a * c * 0.5, y + b * c * 0.5], NANQUIM, 1.3); return; }
  ctx.fillStyle = p.cor; ctx.beginPath(); [[-1.3, 0], [-0.5, -0.36], [0.6, -0.3], [1, 0], [0.45, 0.32], [0.3, 0.12], [0.05, 0.36], [-0.6, 0.2]].forEach(function (q) { ctx.lineTo(x + (a * q[0] - b * q[1]) * c, y + (b * q[0] + a * q[1]) * c); }); ctx.closePath(); ctx.fill();
}
function borbulhar(x, n) { for (let i = 0; i < (n || 1); i++) bolhas.push({ x: x + entre(-8, 8), y: LAVA, vx: entre(-1.3, 1.3), vy: entre(-3.6, -1.2), r: entre(2.5, 6) }); }
function vencer(e) {                      // o cavaleiro vira ovo, e a ave foge sozinha
  tirar(inimigos, e); pontuar(SABER[e.tipo].vale, e.x, e.y - 40); soltarPenas(e.x, e.y - 12, COR[e.tipo][0], 14); tocar("vence");
  ovos.push({ x: e.x, y: e.y - 8, vx: e.vx * 0.7, vy: -1.4, tipo: SABER[e.tipo].vira, t: 0, choca: 620 - Math.min(260, fase * 14), ar: true, pe: false });
  let s = Object.assign(novaAve(e.tipo, e.x, e.y), { solta: true, vx: e.vx, vy: 2.5, lado: e.lado, foge: true, rumo: e.lado }); soltas.push(s);
}
function tirar(lista, o) { let i = lista.indexOf(o); if (i >= 0) lista.splice(i, 1); }
function cairNaLava(a) {
  if (a.fora) return; borbulhar(a.x, 22); tocar("lava"); a.preso = null;
  if (a === heroi) { a.fora = true; perderVida(); } else { a.fora = true; tirar(inimigos, a); tirar(soltas, a); }
}
function morrer() { if (heroi.fora || heroi.nasce || heroi.imune) return; heroi.fora = true; heroi.preso = null; espalharPlumas(heroi); tocar("perde"); perderVida(); }
let espera = 0, seguidos = 0, semMorrer = true, inicioDaFase = 0, passou = 0, chocou = 0;
function perderVida() { vidas--; seguidos = 0; semMorrer = false; espera = 130; if (vidas <= 0) { estado = "fim"; relogio = 0; guardar(); } }
function guardar() { if (pontos > recorde) { recorde = pontos; try { localStorage.setItem("battleostrichs:recorde", recorde); } catch (e) {} } }
function chocar(a, b, dx) { let s = sinal(dx), v = Math.max(1.6, (Math.abs(a.vx) + Math.abs(b.vx)) * 0.5); a.vx = -s * v; b.vx = s * v; a.trava = b.trava = 14; }      // empate: cada um para um lado
function duelos() {
  if (heroi && !heroi.fora && !heroi.nasce) {
    inimigos.slice().forEach(function (e) {
      if (e.nasce || heroi.fora || heroi.imune || e.trava || heroi.trava) return; let dx = dist(e.x, heroi.x), dy = e.y - heroi.y; if (Math.abs(dx) > 40 || Math.abs(dy) > 46) return;
      if (dy > 6) { let v = heroi.vy - e.vy; vencer(e); heroi.vy = -limite(Math.max(v, heroi.vy) * REBOTE, 3, QUEDA); heroi.bate = 0; } else if (dy < -6) morrer(); else { chocar(heroi, e, dx); if (heroi.vy > 0) heroi.vy *= -0.7; soltarPenas(heroi.x + dx / 2, heroi.y - 20, COR.tinta, 3); ricochetear(heroi); }
    });
    if (ptero && !heroi.fora && !heroi.imune) {           // só a lança dentro da boca aberta derruba o pterodáctilo
      let dx = dist(ptero.x, heroi.x), dy = ptero.y - heroi.y;
      if (Math.abs(dx) < 96 && Math.abs(dy + 14) < 34) {
        if (heroi.lado === sinal(dx) && ptero.lado === -heroi.lado && ptero.boca > 0.45 && Math.abs(dy + 15) < 15) { pontuar(1000, ptero.x, ptero.y - 40); soltarPenas(ptero.x, ptero.y, COR.ptero, 34); tocar("ptero"); tocar("vence"); heroi.vx = -sinal(dx) * Math.max(4, Math.abs(heroi.vx)); heroi.vy = -4; ptero = null; }
        else if (Math.abs(dx) < 70) morrer();
      }
    }
    ovos.slice().forEach(function (o) {
      if (heroi.fora || o.t < 14 || Math.abs(dist(o.x, heroi.x)) > 32 || Math.abs(o.y - heroi.y - 4) > 40) return;
      tirar(ovos, o); if (o.dono) { o.dono.foge = true; o.dono = null; } seguidos = Math.min(4, seguidos + 1); pontuar(seguidos * 250 + (o.ar && !o.pe ? 500 : 0), o.x, o.y - 30); tocar("ovo");      // no ar, vale 500 a mais
    });
  }
  for (let i = 0; i < inimigos.length; i++) for (let j = i + 1; j < inimigos.length; j++) { let a = inimigos[i], b = inimigos[j]; if (a.nasce || b.nasce || a.trava || b.trava) continue; let dx = dist(b.x, a.x); if (Math.abs(dx) < 36 && Math.abs(a.y - b.y) < 40) { chocar(a, b, dx); ricochetear(a); a.rumo = -sinal(dx); b.rumo = sinal(dx); } }
}
function moverOvos() {
  ovos.slice().forEach(function (o) {
    o.t++; o.vy = Math.min(QUEDA, o.vy + GRAVIDADE); o.x += o.vx; o.y += o.vy; let solo = false;
    plataformas.forEach(function (p) { if (!p.viva || Math.abs(dist(o.x, p.x)) > p.w / 2 + 3) return; let c = o.y + 8 - p.y; if (o.vy >= 0 && c >= 0 && c < 12) { o.y = p.y - 8; solo = true; if (o.vy > 1.4) { o.vy *= -0.42; if (o.vy < -0.9) tocar("quica"); } else o.vy = 0; } });
    if (solo) { o.vx *= 0.972; o.ar = false; if (Math.abs(o.vx) < 0.05) o.vx = 0; }
    if (o.y > LAVA) { borbulhar(o.x, 8); tocar("lava"); tirar(ovos, o); if (o.dono) o.dono.foge = true; return; }
    if (!o.pe && o.t > o.choca && solo) { o.pe = true; o.vx = 0; o.t = 20; chocou++; tocar("choca"); soltarPenas(o.x, o.y, COR.ovo, 8); }      // chocou: um cavaleiro a pé, à espera de montaria
    if (o.pe && !o.dono && o.t > 70) { let l = Math.random() < 0.5 ? -1 : 1; o.dono = Object.assign(novaAve(o.tipo, o.x - l * 1250, o.y - 120), { solta: true, rumo: l, lado: l, busca: o }); soltas.push(o.dono); }
  });
}
function moverSoltas() {
  soltas.slice().forEach(function (s) {
    let o = s.busca; s.t = (s.t || 0) + 1; if (o && ovos.indexOf(o) < 0) { s.busca = null; s.foge = true; }
    if (o && !s.foge) {
      let dx = dist(o.x, s.x); s.rumo = Math.abs(dx) > 14 ? sinal(dx) : s.rumo; dirigirAve(s, s.rumo, 0.11, limite(Math.abs(dx) * 0.03, 0.7, 3.6)); s.alvoY = Math.abs(dx) < 130 ? o.y - 18 : o.y - 90;
      if (Math.abs(dx) < 20 && Math.abs(o.y - 16 - s.y) < 26) { tirar(ovos, o); tirar(soltas, s); let e = novaAve(o.tipo, s.x, s.y); e.lado = e.rumo = s.lado; e.andou = 0; e.trava = 25; inimigos.push(e); return; }
    } else { dirigirAve(s, s.rumo || s.lado, 0.1, 4.6); s.alvoY = -9999; if ((s.some = (s.some || 0) + 1) > 900 || (s.some > 90 && (s.y < vista.t - 80 || Math.abs(dist(s.x, cam.x)) > (vista.r - vista.l) / 2 + 80))) { tirar(soltas, s); return; } }
    if (--s.cansa <= 0 && s.y > s.alvoY && s.vy > -2) { bater(s); s.cansa = 8; }
    if (o && !s.foge) fisica(s); else { let v = s.vy; fisica(s); if (s.foge && s.chao) bater(s); }
    if (s.y + 20 > LAVA) cairNaLava(s);
  });
}
const PTERO_X = 62, PTERO_Y = 17;         // meia largura e meia altura do corpo, para bater nas plataformas
function moverPtero() {
  if (!ptero) return; let p = ptero, h = heroi && !heroi.fora ? heroi : null; p.t++;
  let dx = h ? dist(h.x, p.x) : 0, vai = (h ? limite(h.y + 14, TETO - 300, CHAO.y - 42) : -150) + Math.sin(p.t * 0.05) * 30, livre = true, perto = 1e9, barra = null, frente = null, solidas = plataformas.filter(function (q) { return q.viva && !q.surge; });
  solidas.forEach(function (q) {          // há uma plataforma entre ele e a altura aonde quer ir?
    let folga = q.w / 2 + PTERO_X + 14, meio = q.y + q.h / 2, d = Math.abs(meio - p.y); if (Math.abs(dist(p.x, q.x)) < folga && (meio - p.y) * (meio - vai) < 0 && d < perto) { perto = d; barra = q; }
    let ate = dist(q.x, p.x) * p.lado - q.w / 2 - PTERO_X; if (ate > -q.w - 2 * PTERO_X && ate < 420 && p.y > q.y - 52 && p.y < q.y + q.h + 52 && (!frente || ate < frente.ate)) frente = { q: q, ate: ate };      // ou uma logo à frente?
  });
  let quer = vai; if (barra) { let c = barra.y + barra.h / 2; vai = p.y < c ? barra.y - 46 : barra.y + barra.h + 46; livre = false; }      // então segue em frente até a ponta, e só aí muda de altura
  if (frente) { let q = frente.q, c = q.y + q.h / 2; let cima = p.y < c, querCima = quer < c; if (cima !== querCima && Math.max(0, frente.ate) / 7 > Math.abs(p.y - (querCima ? q.y - 40 : q.y + q.h + 40)) / 4) cima = querCima;      // se der tempo, passa pelo lado que lhe interessa
    if (q !== barra) vai = (q === CHAO || q === PONTE || cima) ? Math.min(vai, q.y - 46) : Math.max(vai, q.y + q.h + 46); }
  if (livre && (dx * p.lado < -330 - Math.min(420, Math.abs(quer - p.y)) || (h && Math.abs(dx) < 420 && dx * p.lado < 0 && Math.random() < 0.012))) p.lado *= -1;
  p.vx += (p.lado * (7 + Math.min(1.5, fase * 0.03)) - p.vx) * 0.045; p.vy = (p.vy || 0) + (limite((vai - p.y) * 0.045, -5, 5) - (p.vy || 0)) * 0.12; p.x += p.vx; p.y += p.vy;
  solidas.forEach(function (q) {          // e, se bater, é barrado
    let d = dist(p.x, q.x), lado = q.w / 2 + PTERO_X - Math.abs(d), cima = p.y + PTERO_Y - q.y, baixo = q.y + q.h - (p.y - PTERO_Y); if (lado <= 0 || cima <= 0 || baixo <= 0) return;
    if (q === CHAO || q === PONTE || (cima <= baixo && cima < lado + 20)) { p.y -= cima; p.vy = Math.min(0, p.vy); } else if (baixo < lado + 20) { p.y += baixo; p.vy = Math.max(0, p.vy); } else { p.x += sinal(d) * lado; p.vx *= -0.5; }
  });
  p.boca += ((p.t % 84 < 50 ? 1 : 0) - p.boca) * 0.2; if (p.t % 150 === 20) tocar("ptero");
}

// ======================================================================== AS FASES
function tipoDaFase(n) { return n > 1 && n % FASE_PTERO === 1 ? "ptero" : n % FASE_OVOS === 0 ? "ovos" : n % 5 === 2 ? "sobrevive" : "comum"; }
function anunciar(a, b, dura) { mensagem = { a: a, b: b, t: 0, dura: dura || 150 }; }
function porOvos() {
  let onde = plataformas.filter(function (p) { return p !== PONTE && p.viva && !p.some; }), h = heroi || cam; onde.sort(function (a, b) { return Math.hypot(dist(a.x, h.x), a.y - h.y) - Math.hypot(dist(b.x, h.x), b.y - h.y); });      // os ovos ficam nas plataformas mais próximas
  for (let i = 0; i < Math.min(12, 7 + Math.floor(fase / 5)); i++) { let p = onde[i % onde.length]; ovos.push({ x: p.x + entre(-0.42, 0.42) * p.w, y: p.y - 9, vx: 0, vy: 0, tipo: fase > 12 ? "lorde" : fase > 6 ? "cacador" : "aprendiz", t: 0, choca: 700 + i * 110 + entre(0, 90), ar: false, pe: false }); }
}
function comecarFase(n) {
  fase = n; inicioDaFase = tempo; passou = 0; semMorrer = true; seguidos = 0; chocou = 0; ptero = null; fila = [];
  let tipo = tipoDaFase(n), total = Math.min(9, 3 + Math.ceil(n * 0.75)), lordes = limite((n - 8) / 14, 0, 0.8), cacadores = limite((n - 2) / 7, 0, 1);
  if (n >= PONTES_QUEIMAM && PONTE.viva && !PONTE.some) { PONTE.some = 150; tocar("queima"); }
  if (n !== FASE_INICIAL) arranjar(false);
  if (tipo !== "ovos") for (let i = 0; i < total; i++) { let u = (i + 0.5) / total; fila.push(u < lordes ? "lorde" : u < Math.max(lordes, cacadores) ? "cacador" : "aprendiz"); }
  if (tipo === "ptero") anunciar("FASE " + n, "cuidado com o pterodáctilo", 190);
  else if (tipo === "ovos") anunciar("FASE " + n + " · OVOS", "recolha todos antes que choquem: 3000 de bônus", 190);
  else if (tipo === "sobrevive") anunciar("FASE " + n + " · SOBREVIVÊNCIA", "não perca nenhuma vida: 3000 de bônus", 190);
  else anunciar("FASE " + n, n === 1 ? "prepare-se" : n === PONTES_QUEIMAM ? "a ponte vai queimar" : n === SERPENTE_ACORDA ? "algo acordou na lava" : ""); if (n !== FASE_INICIAL) tocar("fase");      // no começo, basta o som do nascimento
}
function pedestalLivre(longeDe) {
  let v = plataformas.filter(function (p) { return p.pedestal !== null && p.viva && !p.some && !p.surge && aves().every(function (a) { return Math.abs(dist(a.x, p.x + p.pedestal)) > 70 || Math.abs(a.y - p.y + 25) > 80; }); });
  if (longeDe) { let w = v.filter(function (p) { return Math.hypot(dist(p.x + p.pedestal, longeDe.x), p.y - longeDe.y) > 210; }); if (w.length) v = w; }
  let c = longeDe || cam, d = function (p) { return Math.hypot(dist(p.x + p.pedestal, c.x), p.y - c.y); }; v.sort(function (a, b) { return d(a) - d(b); }); return v.length ? um(v.slice(0, longeDe ? 3 : 1)) : null;      // perto da ação
}
const NASCER = 75;
function surgir(a, p) { a.x = cam.x + dist(p.x + p.pedestal, cam.x); a.y = p.y - 25; a.chao = true; a.nasce = NASCER;
  if (a.tipo === "heroi") { a.imune = true; calar("energia"); if (opcoes.som) energizar(); } else if (naTela(a)) tocar("nasce"); return a;
}
function conduzirFase() {
  let t = tempo - inicioDaFase;
  plataformas.forEach(function (p) { if (!p.some) return; if (p === PONTE && tempo % 2 === 0) { let x = p.x + entre(-0.5, 0.5) * p.w; penas.push({ x: x, y: p.y, vx: entre(-0.4, 0.4), vy: entre(-2.6, -1), t: 0, vida: entre(18, 40), r: entre(3, 8), g: 0, cor: um([COR.lava, COR.brasa]) }); } if (--p.some <= 0) { p.some = 0; p.viva = false; } });
  plataformas = plataformas.filter(function (p) { return p.viva || p.espera || p === PONTE; });
  plataformas.forEach(function (p) {
    if (p.surge && p.viva) p.surge--; if (p.espera > 1) p.espera--;
    else if (p.espera && aves().concat(ptero || []).every(function (a) { return Math.abs(dist(a.x, p.x)) > p.w / 2 + 75 || Math.abs(a.y - p.y) > 75; })) { p.espera = 0; p.viva = true; }      // não aparece em cima de ninguém
  });
  if (tipoDaFase(fase) === "ovos" && t === 300) porOvos();
  if (!heroi || heroi.fora) { if (estado === "jogando" && --espera <= 0) { let p = pedestalLivre() || CHAO; heroi = surgir(novaAve("heroi", 0, 0), p); heroi.lado = 1; } }
  if (fila.length && t > 100 && t % 42 === 0 && inimigos.length < 8) { let p = pedestalLivre(heroi && !heroi.fora ? heroi : null); if (p) { let e = novaAve(fila.shift(), 0, 0); e.rumo = e.lado; e.andou = 0; inimigos.push(surgir(e, p)); } }
  if (!ptero && ((tipoDaFase(fase) === "ptero" && t === 420) || t === DEMORA * 60)) { let l = Math.random() < 0.5 ? -1 : 1; ptero = { x: cam.x - l * 1290, y: cam.y, vx: 0, lado: l, t: 0, boca: 0 }; tocar("ptero"); }
  let acabou = t > (tipoDaFase(fase) === "ovos" ? 310 : 160) && !fila.length && !inimigos.length && !ovos.length && !soltas.some(function (s) { return !s.foge; });
  if (acabou && ++passou === 50) {
    let k = tipoDaFase(fase); if (k === "sobrevive" && semMorrer) { pontuar(3000); anunciar("SOBREVIVEU!", "3000 pontos", 110); tocar("vida"); } else if (k === "ovos" && !chocou && semMorrer) { pontuar(3000); anunciar("NENHUM CHOCOU!", "3000 pontos", 110); tocar("vida"); } else passou = 120;
  }
  if (acabou && passou > 165) { if (ptero) ptero = null; comecarFase(fase + 1); }
}
function comecar() {
  pontos = 0; vidas = VIDAS; inimigos = []; soltas = []; ovos = []; penas = []; plumas = []; bolhas = []; avisos = []; ptero = null; estado = "jogando"; relogio = 0; espera = 0;
  PONTE.viva = true; PONTE.some = 0; calar("energia"); arranjar(true); Object.assign(serpente, { modo: "nada", alto: 0, presa: null, folga: 200 }); heroi = null;
  heroi = surgir(novaAve("heroi", 0, 0), CHAO); heroi.lado = 1; comecarFase(FASE_INICIAL);
}

// ======================================================================== DESENHO DE QUEM ESTÁ EM CENA
camada(function (ctx) {
  ovos.forEach(function (o) { copias(o.x, 40, function (x) {
    if (COR.medieval) { pintarOvoMedieval(ctx, o, x); return; }
    if (COR.pixel) { let v = o.choca - o.t < 170 && !o.pe ? Math.round(Math.sin(tempo * 0.55)) * 2.5 : 0; if (o.pe) blocos(ctx, PIXEL.aPe, x - 12, o.y - 17 + (tempo % 30 < 15 ? 0 : -2.5), 1, 5, { c: COR[o.tipo][1], o: COR.vao }); else blocos(ctx, PIXEL.ovo, x - 10 + v, o.y - 12, 1, 5, { a: COR.ovo, w: COR[o.tipo][0] }); return; }
    if (o.pe) {                           // o cavaleiro a pé
      let c = COR[o.tipo][1], v = Math.sin(tempo * 0.2) * 1.2; ctx.fillStyle = c; ctx.beginPath(); poligono(ctx, CAVALEIRO.tronco, x, o.y + 13 + v, 1, 0.8); poligono(ctx, CAVALEIRO.elmo, x, o.y + 13 + v, 1, 0.8); ctx.fill(); ctx.fillRect(x - 6, o.y + 4, 4, 5); ctx.fillRect(x + 1, o.y + 4, 4, 5);
      ctx.fillStyle = COR.vao; ctx.beginPath(); poligono(ctx, CAVALEIRO.viseira, x, o.y + 13 + v, 1, 0.8); ctx.fill(); return;
    }
    let falta = o.choca - o.t, g = falta < 170 ? Math.sin(tempo * 0.55) * 0.35 * (1 - falta / 170) : o.x * 0.05 * (Math.abs(o.vx) > 0.1 ? 1 : 0); ctx.fillStyle = COR.ovo; elipse(ctx, x, o.y, 8, 10.5, g);
    ctx.fillStyle = COR[o.tipo][0]; [[-3, -4], [3, 0], [-2, 4]].forEach(function (q) { quadrado(ctx, x + q[0], o.y + q[1], 1.9, 0); });
  }); });
  aves().forEach(function (a) { copias(a.x, 80, function (x) {
    if (!a.nasce) { ctx.globalAlpha = a.imune && tempo % 14 < 7 ? 0.25 : 1; pintarAve(ctx, a, x, a.y, 1); ctx.globalAlpha = 1; return; }
    let u = 1 - a.nasce / NASCER, topo = a.y + 27 - 78 * u; ctx.save(); ctx.beginPath(); ctx.rect(x - 60, topo, 120, a.y + 27 - topo); ctx.clip(); ctx.globalAlpha = tempo % 6 < 3 ? 1 : 0.5; pintarAve(ctx, a, x, a.y, 1); ctx.restore();      // surge do pedestal, de baixo para cima
    ctx.strokeStyle = COR[a.tipo][0]; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 40, topo); ctx.lineTo(x + 40, topo); ctx.stroke();
  }); });
  if (ptero) copias(ptero.x, 100, function (x) { pintarPtero(ctx, ptero, x, ptero.y); });
  plumas.forEach(function (p) { ctx.globalAlpha = Math.min(1, (p.vida - p.t) / 40); copias(p.x + p.bx, 30, function (x) { pintarPluma(ctx, p, x, p.y + p.by); }); }); ctx.globalAlpha = 1;
  penas.forEach(function (p) { ctx.fillStyle = p.cor; ctx.globalAlpha = 1 - p.t / p.vida; copias(p.x, 12, function (x) { quadrado(ctx, x, p.y, p.r * (1 - 0.5 * p.t / p.vida), p.g + p.t * 0.06); }); }); ctx.globalAlpha = 1;
  ctx.fillStyle = COR.lava; bolhas.forEach(function (b) { copias(b.x, 12, function (x) { quadrado(ctx, x, b.y, b.r, 0); }); });
  ctx.textAlign = "center"; ctx.fillStyle = !escuro ? "#26282b" : COR.solido ? "#fff" : COR.tinta; ctx.font = "bold 29px system-ui, sans-serif"; avisos.forEach(function (a) { ctx.globalAlpha = 1 - a.t / 70; copias(a.x, 40, function (x) { ctx.fillText(a.texto, x, a.y - a.t * 0.5); }); }); ctx.globalAlpha = 1;
});
function bloco(ctx, x, y, w, h) { if (COR.medieval) { moldura(ctx, x, y, w, h); return; } ctx.fillStyle = COR.sombra; ctx.fillRect(x - w / 2 + 14, y - h / 2 + 20, w, h); ctx.fillStyle = "#fff"; ctx.fillRect(x - w / 2, y - h / 2, w, h); }
camada(function (ctx) {                   // setas na borda da tela: onde estão os inimigos e os ovos que não aparecem
  if (estado !== "jogando") return; let m = 26, cx = (vista.l + vista.r) / 2, meia = (vista.r - vista.l) / 2;
  let seta = function (o, cor, r) {
    let x = cx + dist(o.x, cx), y = o.y; if (Math.abs(x - cx) < meia + 20 && y > vista.t - 20 && y < vista.b + 20) return;
    let px = limite(x, vista.l + m, vista.r - m), py = limite(y, vista.t + m, vista.b - m), g = Math.atan2(y - py, x - px); ctx.fillStyle = cor; ctx.beginPath();
    [[r, 0], [-r * 0.7, -r * 0.75], [-r * 0.3, 0], [-r * 0.7, r * 0.75]].forEach(function (q, i) { let a = px + q[0] * Math.cos(g) - q[1] * Math.sin(g), b = py + q[0] * Math.sin(g) + q[1] * Math.cos(g); if (i) ctx.lineTo(a, b); else ctx.moveTo(a, b); }); ctx.closePath(); ctx.fill();
  };
  ovos.forEach(function (o) { seta(o, COR.ovo, 12); }); inimigos.forEach(function (e) { seta(e, COR[e.tipo][0], 17); }); if (ptero) seta(ptero, COR.ptero, 24);
});
function inicial(i, c) { return c === c.toLowerCase() ? NANQUIM : i ? "#2f4f96" : "#b52f22"; }      // as maiúsculas em cor, como nos manuscritos
camada(function (ctx) {                   // letreiros
  let W = vista.r - vista.l, H = vista.b - vista.t, x = (vista.l + vista.r) / 2, y = (vista.t + vista.b) / 2; ctx.textAlign = "center";
  if (heroi && !heroi.fora && heroi.y < TETO - 60 && estado === "jogando") { let k = Math.round((TETO - heroi.y) / 12); ctx.fillStyle = COR.tinta; ctx.font = "bold 27px system-ui, sans-serif"; ctx.fillText("↓ " + k + " m", heroi.x, heroi.y + 74); }
  if (estado === "jogando" && mensagem && mensagem.t < mensagem.dura) {
    ctx.save(); let z = 1 / mundo.scale; ctx.translate(x, vista.t + H * 0.24); ctx.scale(z, z); let W = (vista.r - vista.l) / z, x0 = x; x = 0;      // do mesmo tamanho em qualquer tela
    let m = mensagem, a = Math.min(1, m.t / 12, (m.dura - m.t) / 14); ctx.globalAlpha = a; ctx.font = "bold 26px system-ui, sans-serif"; let G = COR.medieval, w = Math.max(G ? gotico(ctx, capitular(m.a), 0, 0, 36) : ctx.measureText(m.a).width, 150); ctx.font = "15px system-ui, sans-serif"; w = Math.min(W * 0.94, Math.max(w, ctx.measureText(m.b).width) + 48); let q = 0;
    bloco(ctx, x, q, w, m.b ? 76 : 54); ctx.fillStyle = PRETO; ctx.font = "bold 26px system-ui, sans-serif"; if (G) gotico(ctx, capitular(m.a), x, q + (m.b ? 0 : 11), 36, "center", inicial); else ctx.fillText(m.a, x, q + (m.b ? -4 : 9), w - 20); if (m.b) { ctx.font = G ? "italic 15px Georgia, serif" : "15px system-ui, sans-serif"; ctx.fillText(m.b, x, q + 21, w - 20); } ctx.globalAlpha = 1; x = x0; ctx.restore();
  }
  if (estado === "fim" && relogio > 60) { ctx.save(); ctx.translate(x, y); ctx.scale(1 / mundo.scale, 1 / mundo.scale); ctx.translate(-x, -y); bloco(ctx, x, y - 30, 320, 92); ctx.fillStyle = PRETO; ctx.font = "bold 34px system-ui, sans-serif"; if (COR.medieval) gotico(ctx, "Fim de jogo", x, y - 26, 48, "center", inicial); else ctx.fillText("FIM DE JOGO", x, y - 27); ctx.fillStyle = PRETO; ctx.font = "16px system-ui, sans-serif"; ctx.fillText(pontos + " pontos · fase " + fase + " · espaço recomeça", x, y); ctx.restore(); }
  if (estado === "inicio") {
    let e = Math.min(W * (W < H ? 0.92 : 0.6) / 640, H * 0.7 / 360); ctx.save(); ctx.translate(x, y - H * 0.03); ctx.scale(e, e); bloco(ctx, 0, 0, 640, 360);
    let claro = TEMAS[opcoes.tema].claro, guarda = Object.assign({}, COR); Object.assign(COR, claro, { vao: "#fff" });
    let k = Math.sin(tempo * 0.09), A = { tipo: "heroi", lado: 1, asa: k, chao: false, passo: 0, vx: 0 }, B = { tipo: "lorde", lado: -1, asa: -k, chao: false, passo: 0, vx: 0 };
    pintarAve(ctx, A, -150, -46 + k * 5, 2.3); pintarAve(ctx, B, 152, -14 - k * 5, 2.3); Object.assign(COR, guarda);
    ctx.fillStyle = PRETO; ctx.textAlign = "center"; gotico(ctx, "Battle Ostrichs", 0, 126, COR.pixel ? 96 : 104, "center", COR.medieval ? inicial : PRETO, COR.pixel ? "pixel" : "gotica"); ctx.fillStyle = PRETO; ctx.font = "bold 17px system-ui, sans-serif"; if (COR.medieval) ctx.font = "italic 19px Georgia, serif"; if (tempo % 60 < 42) ctx.fillText("aperte espaço para voar", 0, 163); ctx.restore();
  }
});

// ---- placar: um painel fixo ----
let placar = newAstrObj();
placar.draw = function (ctx) {
  let M = COR.medieval; if (M) moldura(ctx, 0, 0, 164, 92); else { ctx.fillStyle = "#fff"; ctx.fillRect(-82, -46, 164, 92); } ctx.fillStyle = PRETO; ctx.textAlign = "left";
  ctx.font = "bold 24px system-ui, sans-serif"; if (M) gotico(ctx, pontos, -68, -13, 30, "left", NANQUIM); else ctx.fillText(pontos, -68, -14); ctx.font = M ? "italic 12px Georgia, serif" : "12px system-ui, sans-serif"; ctx.fillStyle = PRETO; ctx.fillText("recorde " + Math.max(recorde, pontos), -68, 5);
  ctx.textAlign = "right"; ctx.fillText(fase ? "fase " + fase : "", 68, 5); ctx.textAlign = "left"; let g = COR.vao, h = COR.heroi, t = COR.tinta; COR.vao = "#fff"; if (!M) COR.heroi = [PRETO, "#e88a00", "#5d616c"]; COR.tinta = PRETO;
  for (let i = 0; i < Math.min(6, vidas - (heroi && !heroi.fora ? 1 : 0)); i++) pintarAve(ctx, { tipo: "heroi", lado: 1, asa: 0, chao: true, passo: 0, vx: 0 }, -56 + i * 24, 30, 0.33); COR.vao = g; COR.heroi = h; COR.tinta = t;
};

// ======================================================================== SONS
let agenda = [];                          // sons marcados para daqui a alguns quadros
function nota(q, onda, de, para, dura, forca, firme) { agenda.push({ em: tempo + q, som: { wave: onda, from: de, to: para, time: dura, volume: forca, sustain: !!firme } }); }
const SONS = {
  asa: function () { palco.playSound({ wave: "bits", time: 0.25, volume: 0.02, highpass: 260, steps: DEGRAUS_DA_ASA }); },
  passo: function () { palco.playSound({ wave: "square", time: 0.0178, volume: 0.075, highpass: 420, steps: [250, 180, 215, 200] }); },
  ricochete: function (v) { palco.playSound({ wave: "square", time: 0.0835, volume: 0.075 * v, highpass: 300, steps: [1425, 1310, 1206, 1124, 490] }); },
  vence: function () { [880, 660, 494, 370].forEach(function (f, i) { nota(i * 3, "square", f, f * 0.86, 0.07, 0.055, true); }); nota(0, "noise", 3000, 200, 0.25, 0.09); },
  perde: function () { nota(0, "noise", 850, 80, 0.24, 0.45); nota(0, "sine", 165, 42, 0.2, 0.32); },      // um estouro seco e abafado
  ovo: function () { [660, 880, 1320].forEach(function (f, i) { nota(i * 3, "square", f, f, 0.05, 0.05, true); }); },
  quica: function () { nota(0, "triangle", 520, 340, 0.05, 0.07); },
  choca: function () { nota(0, "noise", 6000, 1500, 0.08, 0.1); [300, 400, 300, 500].forEach(function (f, i) { nota(4 + i * 4, "square", f, f, 0.05, 0.04, true); }); },
  nasce: function () { palco.playSound({ wave: "square", time: 0.536, volume: 0.035, highpass: 320, steps: BIPES }); },
  lava: function () { nota(0, "noise", 700, 60, 0.8, 0.2); nota(0, "sine", 140, 40, 0.5, 0.15); },
  queima: function () { for (let i = 0; i < 6; i++) nota(i * 22, "noise", 1300, 200, 0.5, 0.07); },
  serpente: function () { nota(0, "sawtooth", 60, 190, 0.5, 0.06, true); nota(0, "noise", 5000, 2500, 0.45, 0.04); },
  mordida: function () { nota(0, "noise", 2600, 300, 0.12, 0.2); nota(2, "square", 220, 90, 0.12, 0.08); },
  ptero: function () { nota(0, "sawtooth", 1500, 620, 0.3, 0.05); nota(9, "sawtooth", 1750, 500, 0.45, 0.05); },
  vida: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { nota(i * 6, "square", f, f, 0.09, 0.05, true); }); },
  fase: function () { [392, 523, 659, 523, 784].forEach(function (f, i) { nota(i * 7, "square", f, f, 0.1, 0.045, true); }); }
};
// Os sons do herói seguem as medidas dos originais do fliperama, refeitos com as ondas do engine.
const DEGRAUS_DA_ASA = [].concat(Array(3).fill([1250, 0.68]), Array(3).fill([1250, 1]), Array(6).fill([1250, 0.66]), Array(3).fill([1250, 0.44]));
const BIPES = [164, 277, 0, 171, 294, 0, 172, 312];      // três bipes duplos, cada um um pouco mais agudo
const FREADA = [630, 565, 604, 627, 602, 561, 650, 576, 548, 608, 644, 586, 623, 545, 602, 586, 606, 646, 565, 628, 578, 541, 567, 604];      // treme a cada quadro
const presos = {};                        // sons longos, que podem ser interrompidos
function calar(k) { if (presos[k]) presos[k].forEach(function (h) { h.stop(); }); presos[k] = null; }
function energizar() {                    // os bipes e, depois, o ruído de 1 bit que acelera de 1 para 2,7 kHz
  let sobe = [0, 0, 0, 0, 0, 0, 0, 0]; for (let i = 0; i < 76; i++) sobe.push(1e6 / (1035 - Math.floor(i / 3) * 26.5));      // o período encurta sempre o mesmo tanto
  presos.energia = [palco.playSound({ wave: "square", time: 0.536, volume: 0.06, highpass: 320, steps: BIPES }), palco.playSound({ wave: "bits", time: 5.63, volume: 0.055, highpass: 200, steps: sobe })];
}
function naTela(a) { return Math.abs(dist(a.x, cam.x)) < (vista.r - vista.l) / 2 && a.y > vista.t && a.y < vista.b; }
function ricochetear(a) { let v = a === heroi ? 1 : 0.35; if (tempo - (a.soou || -99) < 9 || !naTela(a)) return; a.soou = tempo; if (opcoes.som) SONS.ricochete(v); }
function cantarPneu(a) {                  // a freada, enquanto os pés deslizam
  if (!opcoes.som || (a !== heroi && !naTela(a))) return; if (a.guincho && tempo - a.guinchou < 24) return; if (!a.guincho && tempo - (a.guinchou || -99) < 12) return;
  a.guinchou = tempo; a.guincho = palco.playSound({ wave: "square", time: 0.4, volume: a === heroi ? 0.075 : 0.026, highpass: 300, steps: FREADA });
}
function tocar(n) { if (opcoes.som) SONS[n](); }

// ======================================================================== O CICLO DO JOGO
let pediuAsa = false;
function voar() { if (estado === "inicio" || (estado === "fim" && relogio > 90)) comecar(); else pediuAsa = true; }
mundo.keyAction("a", null, "←"); mundo.keyAction("d", null, "→"); mundo.keyAction("space", voar, "asas");
if (!noCanvas) { mundo.keyAction("up", voar, ""); mundo.keyAction("left", null, ""); mundo.keyAction("right", null, ""); mundo.keyAction("w", voar, ""); }      // na página, as setas também servem
function medirVista() { let s = mundo.scale; vista = { l: palco.left / s, r: palco.right / s, t: palco.top / s, b: palco.bottom / s }; }
function moverHeroi() {
  let h = heroi; if (!h || h.fora) return; let k = mundo.keyMatrix, dir = (k.d || k.right ? 1 : 0) - (k.a || k.left ? 1 : 0);
  if (h.nasce) { h.nasce--; if (h.nasce < NASCER - 45 && (dir || pediuAsa)) h.nasce = 0; pediuAsa = false; return; }
  if (h.imune && (dir || pediuAsa || !h.chao)) { h.imune = false; calar("energia"); }
  dirigirAve(h, dir, h.chao ? IMPULSO * 1.4 : IMPULSO, CORRIDA); if (pediuAsa) { bater(h); tocar("asa"); pediuAsa = false; }
  let p = Math.floor(h.passo / Math.PI); fisica(h); if (h.chao && Math.floor(h.passo / Math.PI) !== p) tocar("passo");
  if (h.y + 20 > LAVA) cairNaLava(h);
}
function moverCamera() {
  let H = vista.b - vista.t, tapa = 0; if (noCanvas) { let v = document.getElementById("viewport"); tapa = (v.clientWidth < 760 ? 190 : 44) * H / v.clientHeight; }      // no Canvas, o que os controles cobrem
  // a tela fica parada até o herói chegar perto de uma borda; aí ela anda com ele
  let W = vista.r - vista.l, base = LAVA + 300 + tapa - H / 2, x = cam.x, y = Math.min(cam.y, base), h = heroi && !heroi.fora ? heroi : null;
  if (tempo < 5) y = base; if (h) { let fx = W * (0.5 - MARGEM), fy = H * (0.5 - MARGEM); x = limite(x, h.x - fx, h.x + fx); y = Math.min(base, limite(y, h.y - fy, h.y + fy)); }
  cam.x += limite((x - cam.x) * 0.16, -26, 26); cam.y += tempo < 5 ? y - cam.y : limite((y - cam.y) * 0.16, -26, 26);
}
mundo.onEnterFrame = function () {
  if (!palco) return; medirVista(); tempo++; relogio++;
  if (estado !== "inicio") {
    if (mensagem) mensagem.t++; moverHeroi();
    inimigos.slice().forEach(function (e) { if (e.nasce) { e.nasce--; return; } pensar(e); fisica(e); if (e.y + 20 > LAVA) cairNaLava(e); });
    moverSoltas(); moverOvos(); moverPtero(); moverSerpente(); duelos(); if (estado === "jogando") conduzirFase();
  }
  moverPlumas();
  penas = penas.filter(function (p) { p.x += p.vx; p.y += p.vy; p.vx *= 0.96; p.vy = p.vy * 0.97 + 0.03; return ++p.t < p.vida; });
  bolhas = bolhas.filter(function (b) { b.x += b.vx; b.y += b.vy; b.vy += 0.14; return b.y < LAVA + 6; }); if (tempo % 34 === 0) borbulhar(cam.x + entre(-0.5, 0.5) * LARGURA);
  avisos = avisos.filter(function (a) { return ++a.t < 70; });
  agenda = agenda.filter(function (n) { if (tempo < n.em) return true; palco.playSound(n.som); return false; });
  moverCamera();
};
mundo.addChild(cam);
palco = createAstrStage(mundo, "center center");
mundo.scale = Math.max(0.3, Math.min(palco.height / VISTA_ALTURA, palco.width / VISTA_LARGURA));
medirVista(); moverCamera(); palco.follow(cam);
placar.scale = Math.min(1, palco.width / 420);
palco.addPanel(placar, "top left", 164 * placar.scale, 92 * placar.scale, "Placar");

// ======================================================================== LETRAS GÓTICAS
// Só os contornos das letras que o jogo usa: [largura, desenho]. Fontes livres (licença OFL): Manufacturing Consent e Jacquard 24.
const LETRAS = {
  gotica: { em: 400, l: { " ": [84, ""], "!": [71, "M34 -71 18 -200Q17 -210 14 -216Q12 -221 5 -221V-226L51 -256H57L43 -71ZM36 4 6 -27 36 -57 66 -26Z"], "0": [230, "M115 0Q91 0 74 -10Q56 -21 44 -38Q32 -55 26 -77Q20 -98 20 -120Q20 -142 26 -163Q32 -184 44 -202Q56 -219 74 -229Q91 -239 115 -239Q138 -239 156 -229Q173 -219 185 -202Q197 -184 203 -163Q209 -142 209 -120Q209 -98 203 -77Q197 -55 185 -38Q173 -21 156 -10Q138 0 115 0ZM115 -18Q136 -18 146 -30Q157 -43 157 -63V-173Q157 -195 147 -210Q137 -224 115 -224Q94 -224 84 -210Q74 -195 74 -174V-63Q74 -42 84 -30Q94 -18 115 -18Z"], "1": [181, "M69 -1V-189Q69 -211 55 -217L55 -240L117 -238V-1Z"], "2": [210, "M16 -7V-55Q26 -62 42 -72Q57 -81 73 -93Q90 -105 105 -118Q119 -132 128 -146Q138 -160 138 -175Q138 -196 126 -210Q114 -225 93 -225Q71 -225 57 -214Q43 -204 38 -190Q40 -191 42 -191Q43 -191 46 -191Q57 -191 64 -184Q71 -176 71 -166Q71 -157 63 -150Q56 -142 46 -142Q33 -142 25 -152Q16 -162 16 -175Q16 -191 25 -204Q33 -216 47 -225Q61 -233 77 -238Q94 -242 109 -242Q130 -242 148 -234Q167 -226 178 -211Q189 -196 189 -175Q189 -156 178 -140Q168 -124 150 -111Q133 -98 112 -87Q92 -77 71 -69Q51 -61 34 -55H156Q167 -55 175 -58Q184 -60 189 -67L196 -64L169 -7Z"], "3": [210, "M92 2Q71 2 53 -6Q35 -14 26 -28Q22 -33 20 -39Q18 -45 18 -52Q18 -64 26 -74Q34 -84 47 -84Q57 -84 65 -76Q72 -69 72 -58Q72 -48 65 -40Q58 -33 47 -33Q41 -33 36 -35Q45 -23 59 -17Q73 -10 87 -10Q104 -10 118 -18Q133 -26 141 -39Q149 -53 149 -70Q149 -87 141 -100Q133 -114 120 -121Q106 -129 90 -129Q73 -129 58 -120L47 -128L149 -190H64Q51 -190 44 -188Q37 -185 31 -178L24 -182L51 -238L185 -239L178 -191L125 -160Q144 -157 160 -147Q175 -137 185 -121Q194 -104 194 -84Q194 -58 179 -38Q165 -19 141 -9Q118 2 92 2Z"], "4": [210, "M7 -75V-102L138 -242H166V-112Q186 -115 198 -126L205 -122L192 -75H166V-3H111V-75ZM36 -111H111V-194Z"], "5": [197, "M89 11Q73 11 58 5Q43 -1 33 -13Q23 -24 23 -41Q23 -54 31 -64Q39 -74 52 -74Q62 -74 70 -66Q77 -59 77 -49Q77 -39 70 -32Q63 -24 53 -24Q50 -24 48 -25Q52 -15 62 -8Q73 0 87 0Q102 0 113 -8Q124 -15 131 -28Q137 -40 137 -54Q137 -76 125 -90Q113 -105 91 -110Q70 -116 41 -111L64 -241H146Q157 -241 165 -244Q173 -247 177 -255L184 -252L156 -192H66L60 -161Q99 -165 126 -155Q153 -144 167 -123Q181 -102 181 -75Q181 -51 168 -31Q155 -12 134 -1Q113 11 89 11Z"], "6": [212, "M115 1Q85 1 63 -15Q41 -31 29 -58Q18 -85 18 -116Q18 -153 31 -182Q44 -211 69 -229Q94 -246 129 -246Q144 -246 159 -242Q173 -237 182 -228Q192 -218 192 -203Q192 -193 186 -185Q179 -178 169 -178Q160 -178 153 -185Q147 -192 147 -201Q147 -209 150 -214Q154 -219 159 -222Q147 -228 133 -228Q116 -228 102 -219Q89 -210 81 -195Q73 -180 73 -162Q73 -160 73 -157Q92 -165 111 -165Q135 -165 156 -154Q176 -143 189 -124Q201 -105 201 -81Q201 -57 189 -38Q177 -20 158 -10Q138 1 115 1ZM119 -18Q135 -18 144 -28Q154 -37 158 -51Q163 -65 163 -79Q163 -94 158 -109Q153 -124 143 -134Q133 -144 117 -144Q102 -144 93 -135Q83 -126 79 -113Q74 -100 74 -85Q74 -70 79 -54Q83 -39 93 -28Q103 -18 119 -18Z"], "7": [188, "M83 0H63L144 -185H49Q39 -185 32 -182Q24 -178 21 -171L14 -174L31 -239H187Z"], "8": [220, "M111 0Q89 0 68 -7Q47 -15 34 -30Q20 -45 20 -68Q20 -94 35 -110Q49 -127 72 -135Q55 -142 43 -154Q32 -167 32 -187Q32 -208 44 -220Q57 -233 76 -239Q96 -245 116 -245Q136 -245 154 -239Q172 -233 184 -221Q196 -208 196 -188Q196 -167 183 -154Q171 -141 153 -135Q175 -128 191 -112Q206 -96 206 -71Q206 -47 192 -31Q178 -15 156 -8Q135 0 111 0ZM112 -143Q128 -143 137 -156Q146 -169 146 -185Q146 -202 138 -215Q129 -228 112 -228Q101 -228 93 -222Q85 -216 82 -206Q78 -196 78 -185Q78 -169 86 -156Q95 -143 112 -143ZM112 -22Q126 -22 136 -30Q145 -38 150 -50Q155 -62 155 -75Q155 -88 150 -100Q146 -113 136 -121Q127 -129 114 -129Q113 -128 112 -128Q111 -128 111 -128Q97 -128 88 -120Q79 -112 75 -100Q70 -88 70 -75Q70 -62 75 -50Q80 -38 89 -30Q98 -22 112 -22Z"], "9": [210, "M89 -1Q75 -1 60 -5Q46 -9 37 -17Q28 -25 28 -40Q28 -49 34 -56Q41 -64 51 -64Q60 -64 67 -57Q73 -51 73 -41Q73 -34 70 -29Q66 -24 62 -22Q72 -17 83 -17Q102 -17 114 -27Q127 -37 134 -52Q140 -68 141 -85Q123 -75 101 -75Q78 -75 58 -86Q39 -97 28 -116Q17 -135 17 -159Q17 -183 28 -202Q39 -220 58 -231Q78 -241 101 -241Q131 -241 153 -226Q174 -212 186 -187Q198 -162 198 -132Q198 -106 191 -82Q184 -59 170 -40Q156 -22 136 -12Q115 -1 89 -1ZM104 -101Q119 -101 128 -109Q137 -117 141 -130Q145 -143 145 -157Q145 -172 141 -186Q137 -201 127 -210Q117 -220 102 -220Q87 -220 78 -212Q69 -203 64 -190Q60 -177 60 -163Q60 -148 65 -134Q69 -120 79 -110Q89 -101 104 -101Z"], "B": [285, "M23 11Q36 -12 58 -29Q80 -46 108 -52Q112 -58 115 -65Q117 -73 117 -83V-187Q136 -211 161 -229Q187 -248 218 -258L272 -195L231 -166Q244 -161 255 -155Q266 -148 276 -140V-56L165 1Q150 -7 133 -11Q117 -15 100 -15Q77 -15 60 -8Q43 -1 31 11ZM41 -32 38 -40Q52 -48 55 -63Q58 -79 58 -100V-122H48Q39 -122 33 -118Q27 -113 29 -103H22Q17 -112 17 -123Q17 -135 23 -143Q29 -151 37 -154Q42 -157 47 -158Q53 -159 58 -160V-168Q58 -182 64 -189Q70 -195 78 -201Q92 -209 106 -218Q104 -218 103 -218Q91 -218 82 -222Q73 -226 61 -226Q53 -226 47 -222Q41 -218 38 -211H30Q35 -222 43 -231Q51 -241 62 -247Q74 -253 88 -253Q100 -253 111 -250Q122 -247 134 -247Q142 -247 150 -249Q158 -251 163 -255L161 -247L112 -209Q107 -204 104 -199Q101 -194 101 -184V-101Q101 -81 92 -67Q84 -53 70 -44Q56 -36 41 -32ZM228 -178 184 -230V-145ZM133 -54Q144 -54 155 -52Q165 -50 174 -46V-228Q169 -224 165 -218Q161 -212 161 -204V-117Q161 -101 156 -90Q151 -78 143 -70Q135 -62 126 -54Q129 -54 133 -54ZM184 -143V-98L228 -120Q218 -127 207 -133Q196 -138 184 -143ZM184 -87V-63L233 -87V-112ZM233 -40V-77L184 -52V-42Q195 -36 205 -27Z"], "F": [226, "M58 55Q41 55 28 44Q16 32 16 15Q16 -2 28 -12Q39 -21 54 -24Q63 -37 65 -56Q66 -75 66 -98V-122H50Q41 -122 35 -116Q29 -111 31 -101H25Q17 -116 22 -132Q27 -147 39 -153Q46 -156 52 -157Q59 -158 66 -159V-167Q66 -181 72 -188Q79 -194 86 -201Q98 -213 111 -223Q105 -222 99 -222Q90 -222 84 -224Q77 -227 70 -229Q63 -232 54 -232Q46 -232 40 -227Q33 -223 31 -216H23Q27 -227 35 -237Q43 -247 54 -253Q66 -260 81 -260Q94 -260 106 -255Q118 -251 131 -251Q140 -251 147 -254Q155 -256 160 -260L160 -251Q157 -249 153 -247Q150 -245 147 -242Q144 -240 141 -238Q138 -236 135 -234Q124 -226 116 -214Q109 -201 109 -180V-133V-69Q109 -55 97 -44Q84 -33 71 -24Q83 -23 94 -21Q106 -19 118 -18Q125 -23 125 -36V-204L190 -261Q202 -253 214 -247Q227 -241 242 -236L252 -246L262 -239L221 -198Q207 -202 195 -208Q183 -214 172 -221V-160H239L201 -121H172V-74Q172 -74 166 -65Q159 -56 148 -43Q137 -30 126 -16Q114 -3 104 6Q99 11 89 14Q79 17 69 18H59Q53 18 48 21Q43 24 43 30Q43 36 48 41Q52 46 58 46V55Q58 55 58 55Z"], "N": [231, "M65 26Q54 28 42 23Q31 18 23 8Q15 -2 15 -16Q15 -37 30 -49Q45 -62 66 -62H66V-116H62Q56 -116 51 -114Q46 -112 46 -105Q46 -100 51 -98L49 -93Q39 -95 32 -104Q25 -112 25 -124Q25 -140 37 -150Q49 -161 66 -161H66V-207Q62 -211 59 -213Q55 -216 51 -216Q36 -216 36 -198L30 -200Q29 -204 29 -209Q29 -227 41 -240Q54 -253 71 -253Q83 -253 91 -248Q98 -243 103 -235Q108 -228 113 -220L193 -86V-196Q183 -197 174 -201Q165 -205 160 -211L147 -197L142 -201L184 -249H190Q194 -244 201 -240Q207 -235 216 -235Q224 -235 230 -240Q236 -245 236 -252H241Q245 -245 245 -236Q245 -218 232 -208Q220 -197 202 -196V0H190L78 -189Q77 -192 75 -194V-61Q84 -60 95 -55Q106 -51 116 -40L128 -53L132 -48L89 0Q85 -5 78 -10Q71 -14 62 -14Q54 -14 50 -10Q45 -6 45 1Q45 10 51 15Q58 20 67 19Z"], "O": [251, "M117 10Q96 10 77 0Q59 -10 44 -28Q30 -46 22 -70Q14 -94 14 -122Q14 -156 26 -184Q38 -212 59 -232Q80 -252 105 -262L110 -256Q87 -240 72 -214L168 -255Q189 -246 206 -230Q224 -213 235 -191Q245 -168 245 -140Q245 -111 234 -84Q222 -58 203 -36Q184 -15 161 -3Q139 10 117 10ZM130 -110 67 -84Q78 -59 97 -43Q116 -27 142 -27Q144 -27 145 -27V-221Q138 -224 131 -228L130 -228ZM155 -215V-138L201 -161Q187 -194 155 -215ZM55 -143Q55 -116 64 -92L87 -102V-210L66 -201Q61 -188 58 -174Q55 -159 55 -143ZM155 -127V-103L209 -130Q208 -141 204 -152ZM211 -105Q211 -113 211 -120L155 -92V-28Q170 -32 183 -42Q196 -52 204 -68Q211 -84 211 -105Z"], "S": [223, "M98 62Q76 62 57 54Q38 45 27 30Q15 15 15 -6Q15 -25 25 -42Q35 -59 50 -73Q64 -88 75 -98L78 -101L32 -131V-198L123 -256Q133 -247 146 -241Q159 -234 173 -234Q189 -234 200 -243Q212 -252 213 -267H218H219H223V-262Q223 -241 214 -224Q206 -207 193 -193Q180 -179 167 -167Q181 -163 194 -156Q206 -149 217 -140V-56L125 1Q115 -10 100 -19Q84 -27 66 -27Q56 -27 46 -25Q36 -23 30 -17Q24 -11 25 1Q28 16 40 24Q53 32 68 34Q84 37 99 37Q116 37 134 33Q152 28 166 19Q180 9 185 -7L194 -4Q189 15 174 30Q160 45 140 54Q120 62 98 62ZM75 -156 94 -143V-210Q91 -212 88 -214Q85 -216 82 -218L75 -213ZM151 -194Q138 -194 126 -197Q114 -201 103 -206V-137L112 -131L153 -167Q162 -176 172 -185Q182 -194 191 -205Q173 -194 151 -194ZM89 -67Q105 -67 119 -62Q133 -58 144 -52V-131L132 -136L82 -91Q73 -84 63 -74Q52 -64 43 -52Q53 -59 64 -63Q76 -67 89 -67ZM173 -117 154 -126V-46Q160 -42 167 -37L173 -40Z"], "a": [163, "M58 2Q47 0 37 -5Q27 -11 20 -20Q13 -30 13 -42Q13 -56 23 -68Q33 -80 51 -90Q40 -95 32 -103Q24 -110 24 -122Q24 -133 31 -140Q38 -146 45 -150L82 -169L131 -138L144 -148L150 -141L133 -127V-43L149 -27L163 -37L165 -30L118 2L93 -24ZM34 -124Q34 -113 44 -106Q53 -99 67 -95Q80 -91 91 -88V-120L52 -144Q45 -140 39 -135Q34 -130 34 -124ZM53 -73Q53 -63 57 -52Q60 -42 67 -34Q74 -27 84 -27Q89 -27 91 -28V-79Q83 -80 74 -82Q66 -85 57 -88Q56 -85 54 -81Q53 -77 53 -73Z"], "b": [159, "M69 3 19 -27 6 -19 1 -25 23 -40V-195Q23 -201 20 -205Q18 -209 7 -212V-217L62 -256H68V-142L110 -170L144 -138V-39ZM68 -45 103 -24V-120L83 -141L68 -131Z"], "c": [122, "M68 0 18 -34V-134L87 -172L122 -144L90 -120L61 -145V-58Q68 -44 80 -40Q91 -35 98 -35L118 -49L122 -43L73 0Z"], "d": [158, "M66 3 18 -30V-132L59 -157L27 -186L21 -185V-245L136 -143L148 -153L154 -146L140 -135L139 -40ZM61 -47 97 -23V-123L61 -155Z"], "e": [142, "M8 -22 2 -29 18 -42V-129L98 -171L131 -120V-118L60 -73V-59L100 -32L136 -61L141 -53L72 3L23 -33ZM60 -142V-85L93 -106L66 -145Z"], "g": [163, "M65 61Q60 53 51 48Q42 43 31 43Q17 43 6 51L1 48Q6 33 20 22Q34 11 54 11Q78 11 95 29Q100 28 104 24Q107 20 107 14Q107 7 105 3Q103 -2 100 -7Q97 -12 96 -21L65 0L17 -33V-129L92 -172L136 -140L150 -151L156 -144L140 -131V-46Q140 -33 142 -26Q145 -20 147 -16Q149 -13 149 -7Q149 1 146 5Q142 9 136 12Q131 15 126 18ZM57 -54 95 -30Q95 -32 95 -34L95 -116L57 -142Z"], "h": [175, "M62 0 27 -29 15 -21 9 -29 31 -43V-195Q31 -199 29 -204Q27 -209 15 -212V-217L70 -256H76V-132L118 -171L153 -141L166 -152L172 -145L158 -133V-38Q158 -25 155 -12Q152 1 144 13Q137 24 123 31Q110 38 88 38Q83 38 78 37V29Q90 29 98 19Q106 10 110 -5Q114 -21 114 -38V-123L95 -139L76 -122V-40L87 -29L97 -36L103 -29Z"], "i": [103, "M50 -184 22 -216 54 -244 82 -211ZM60 2 28 -27 17 -19 12 -25 33 -40V-128L22 -142L9 -134L4 -141L49 -171L74 -141V-40L85 -29L100 -38L108 -32Z"], "j": [93, "M48 -184 19 -216 51 -244 80 -211ZM7 60Q5 60 4 60V50Q22 50 26 33Q30 16 30 -14V-128L19 -142L6 -134L1 -141L46 -171L68 -145L80 -154L86 -147L72 -136V-40L71 -9Q70 11 64 25Q57 38 48 46Q38 53 27 56Q16 60 7 60Z"], "l": [96, "M58 0 23 -30 10 -22 5 -29 27 -43V-188Q27 -200 25 -204Q22 -209 11 -212V-217L66 -256H72V-40L85 -27L94 -35L99 -29Z"], "m": [260, "M58 5 19 -25 32 -37V-125L19 -140L6 -132L2 -138L48 -170L73 -143L116 -170L149 -141L195 -170L230 -140L241 -149L247 -142L230 -128V-45L246 -29L260 -39L260 -27L211 5L178 -24L192 -37V-119L169 -140L151 -129V-40L169 -25L132 5L99 -24L113 -37V-119L90 -140L75 -131V-37L90 -24Z"], "n": [186, "M58 5 19 -25 32 -37V-125L19 -140L6 -132L2 -138L48 -170L74 -141L110 -170L148 -138L162 -149L168 -142L152 -129V-41L166 -29L179 -38L185 -29L136 5L102 -25L114 -37V-119L90 -140L75 -128V-37L90 -24Z"], "o": [157, "M11 -23 5 -30 22 -44V-129L97 -172L145 -136V-45L72 0L25 -34ZM104 -25V-121L65 -147V-51Z"], "r": [134, "M63 2 26 -27 15 -19 10 -25 31 -40V-128L20 -142L7 -134L2 -141L47 -171L72 -145L95 -171H98Q103 -163 113 -163Q118 -163 122 -165Q126 -168 128 -171H138Q136 -150 130 -140Q124 -130 117 -127Q110 -124 105 -124Q100 -124 92 -127Q83 -130 75 -138V-40L88 -30L106 -42L113 -34Z"], "s": [145, "M31 17Q22 14 16 6Q10 -2 10 -14Q10 -24 16 -35Q22 -46 41 -64L16 -84V-131L85 -171Q89 -165 95 -161Q101 -156 109 -156Q116 -156 121 -160Q125 -164 126 -170H126H136Q134 -151 127 -136Q121 -121 107 -108L135 -87V-37L69 3Q66 -3 60 -7Q54 -12 45 -12Q39 -12 34 -9Q29 -6 29 0Q29 6 34 9ZM59 -106 73 -92 97 -113Q101 -116 105 -120Q108 -123 112 -128Q104 -125 95 -125Q84 -125 74 -130Q64 -136 59 -149ZM53 -48Q68 -48 78 -40Q88 -32 92 -22V-65L74 -80L62 -70Q53 -62 44 -55Q36 -47 30 -40Q40 -48 53 -48Z"], "t": [114, "M60 0 24 -30 12 -22 7 -28 29 -43V-123Q29 -133 24 -136Q18 -139 13 -139V-144L68 -198H74V-160H114L98 -141H74V-40L90 -24L101 -30L105 -23Z"], "u": [174, "M65 1 20 -37 31 -45V-124Q31 -131 28 -137Q25 -143 17 -143Q13 -143 10 -141Q7 -139 4 -137L1 -142L44 -170Q56 -165 63 -156Q70 -146 70 -130V-49L91 -30L107 -41V-57V-126L90 -141L121 -170L143 -151L154 -160L160 -153L145 -141V-62L146 -48Q146 -40 148 -34Q150 -28 155 -25L167 -35L173 -27L133 1Q124 0 117 -8Q109 -16 108 -32Z"], "v": [171, "M22 -14 16 -22 31 -34V-97Q31 -109 30 -116Q29 -123 27 -127Q25 -131 20 -136Q14 -142 8 -149Q1 -156 1 -167Q1 -179 8 -187Q16 -195 24 -199Q34 -205 46 -206L47 -200Q42 -198 37 -194Q33 -189 33 -183Q33 -175 38 -170Q42 -165 49 -161Q55 -157 60 -153Q68 -146 70 -136Q73 -126 73 -111V-41L103 -22L112 -27V-129L98 -142L133 -171L166 -141L154 -131V-41L78 5L32 -23Z"], "·": [70, "M44 -104 13 -135 43 -165 74 -134Z"], "ê": [142, "M28 -186 22 -192 81 -251 123 -212 98 -186 62 -220ZM8 -22 2 -29 18 -42V-129L98 -171L131 -120V-118L60 -73V-59L100 -32L136 -61L141 -53L72 3L23 -33ZM60 -142V-85L93 -106L66 -145Z"] } },
  pixel: { em: 1000, l: { " ": [256, ""], "B": [651, "M116 -47H140V-70H163V-93H512V-116H535V-279H512V-302H395V-186H372V-163H349V-140H302V-535H256V-140H209V-256H116V-302H209V-349H116V-395H209V-512H186V-535H70V-512H47V-488H23V-535H47V-558H70V-581H186V-558H209V-535H233V-558H256V-581H302V-558H326V-535H372V-558H395V-581H558V-558H581V-535H605V-395H581V-372H558V-349H535V-326H581V-302H605V-279H628V-116H605V-93H558V-70H535V-47H512V-23H488V0H349V-23H326V-47H163V-23H140V0H116ZM395 -349H488V-372H512V-512H488V-535H419V-512H395Z"], "O": [628, "M116 -47H140V-70H163V-93H256V-116H233V-140H209V-256H116V-302H209V-349H116V-395H209V-488H116V-512H93V-535H70V-512H47V-488H23V-535H47V-558H70V-581H209V-558H233V-535H256V-558H279V-581H302V-535H279V-512H256V-140H279V-163H302V-488H326V-512H349V-535H442V-558H465V-581H558V-558H581V-535H605V-163H581V-140H558V-116H535V-93H512V-70H488V-47H465V-23H442V0H279V-23H256V-47H163V-23H140V0H116ZM302 -93H488V-116H512V-488H395V-186H372V-163H349V-140H326V-116H302Z"], "a": [419, "M163 -93H256V-349H163ZM23 -93H70V-302H93V-326H116V-349H140V-372H163V-395H302V-372H326V-349H395V-302H349V-93H395V-47H372V-23H349V0H279V-47H233V-23H209V0H116V-23H93V-47H23Z"], "c": [326, "M23 -93H70V-302H93V-326H116V-349H140V-372H163V-395H279V-372H302V-302H233V-326H209V-349H186V-326H163V-93H256V-70H233V-47H209V-23H186V0H116V-23H93V-47H23Z"], "e": [349, "M23 -93H70V-302H93V-326H116V-349H140V-372H163V-395H279V-372H302V-349H326V-256H279V-279H256V-302H233V-326H209V-349H186V-326H163V-256H279V-209H163V-93H256V-70H233V-47H209V-23H186V0H116V-23H93V-47H23Z"], "h": [419, "M23 -93H70V-512H93V-535H116V-558H140V-581H163V-349H186V-372H209V-395H326V-372H349V-349H395V-302H349V0H326V23H302V47H279V70H256V93H233V116H209V140H163V70H186V47H209V23H233V0H256V-349H233V-326H209V-302H186V-279H163V-93H209V-70H186V-47H163V-23H140V0H70V-47H23Z"], "i": [233, "M70 -558H163V-465H70ZM23 -93H70V-302H23V-349H70V-372H93V-395H140V-372H163V-349H209V-302H163V-93H209V-70H186V-47H163V-23H140V0H70V-47H23Z"], "l": [233, "M23 -93H70V-512H93V-535H116V-558H140V-581H163V-93H209V-70H186V-47H163V-23H140V0H70V-47H23Z"], "r": [302, "M23 -93H70V-302H23V-349H47V-372H70V-395H116V-349H140V-372H163V-395H279V-372H302V-302H233V-326H209V-349H186V-326H163V-93H186V-47H163V-23H140V0H70V-47H23Z"], "s": [372, "M302 -419H349V-326H302ZM140 -70H209V-93H233V-186H186V-163H163V-140H140V-116H116V-93H140ZM0 -47H23V-70H47V-93H70V-116H93V-140H116V-163H70V-186H47V-302H70V-326H93V-349H140V-256H163V-233H186V-256H209V-279H233V-302H209V-326H186V-349H140V-395H233V-372H256V-349H279V-326H302V-279H279V-256H256V-233H302V-209H326V-116H302V-93H279V-70H256V-47H233V-23H209V0H116V-23H93V-47H47V-23H23V0H0Z"], "t": [279, "M23 -93H70V-349H23V-395H70V-465H93V-488H116V-512H140V-535H163V-395H256V-349H163V-93H256V-70H233V-47H209V-23H186V0H116V-47H23Z"] } }
};

// ======================================================================== JANELA DE OPÇÕES
// No Canvas Infinito, é uma janela, que só se abre com um clique no botão; numa página, um quadro no canto.
function montarOpcoes(lugar) {
  lugar.innerHTML = '<div style="padding:10px 14px;font:14px/1.3 system-ui,sans-serif;display:grid;gap:9px"><label style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" name="som" style="width:18px;height:18px;margin:0">Som</label>' +
    '<label style="display:grid;gap:4px"><span>Tema</span><select name="tema" style="font:inherit;padding:5px 4px;width:100%">' + ["medieval", "pixel", "vetorial", "solido"].map(function (k) { return '<option value="' + k + '">' + TEMAS[k].nome + '</option>'; }).join("") + '</select></label></div>';
  lugar.querySelectorAll("[name]").forEach(function (c) {
    if (c.type === "checkbox") c.checked = opcoes[c.name]; else c.value = opcoes[c.name];
    c.addEventListener("input", function () { opcoes[c.name] = c.type === "checkbox" ? c.checked : c.value; aplicarCores(); try { localStorage.setItem("battleostrichs:ajustes", JSON.stringify(opcoes)); } catch (e) {} });
    c.addEventListener("change", function () { c.blur(); });     // devolve o teclado ao jogo
  });
}
let encerrar = palco.remove;
if (noCanvas && window.widget && !window.widget._astrVazia) {
  let v = document.getElementById("viewport"), W = v.clientWidth, H = v.clientHeight; if (exist("Opções")) remove("Opções");
  window.appjustaopcoes = function (id) { montarOpcoes(document.getElementById(id)); };
  let botao = document.createElement("button"); botao.type = "button"; botao.textContent = "Opções";
  botao.style.cssText = "position:absolute;top:12px;right:12px;z-index:1;padding:9px 16px;font:600 13px system-ui,sans-serif;background:var(--win-bg,#fff);color:var(--text,#1c1c22);border:1px solid var(--win-border,#c9cbd6);border-radius:8px;cursor:pointer";
  ["pointerdown", "mousedown", "touchstart"].forEach(function (t) { botao.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });      // o clique é do botão, não do Canvas
  botao.addEventListener("click", function () { botao.blur(); if (exist("Opções")) { remove("Opções"); return; } run("Opções", "appjustaopcoes", {}, 206, 150); widget("Opções", 206, 150, v.clientWidth - 218, 58); });
  palco._el.appendChild(botao); if (W >= 1000) widget("Controles", 340, 142, 12, H - 154);
  palco.remove = function () { encerrar(); botao.remove(); if (exist("Opções")) remove("Opções"); };
} else {
  let q = document.createElement("details");
  q.style.cssText = "position:" + (palco._el === document.body ? "fixed" : "absolute") + ";top:10px;right:10px;z-index:2;background:#fff;color:#26282b;border:1px solid #26282b;color-scheme:light";
  q.innerHTML = '<summary style="padding:8px 14px;font:bold 14px system-ui,sans-serif;cursor:pointer">Opções</summary><div></div>';
  q.firstChild.addEventListener("click", function () { let s = this; setTimeout(function () { s.blur(); }, 0); });
  montarOpcoes(q.lastChild); palco._el.appendChild(q); palco.remove = function () { encerrar(); q.remove(); };
}
