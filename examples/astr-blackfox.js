// BlackFox: um shoot'em up vetorial, de superfícies sólidas e sombras, feito com o Asteroids Engine.
// O nome homenageia Clint Eastwood (1930-2026) e o filme Firefox, que ele dirigiu e protagonizou em 1982.
//
// O mundo dá a volta: tem LARGURA unidades, e o lado direito se liga ao esquerdo. Tudo o que existe é guardado uma
// vez só e desenhado tantas vezes quantas couberem na tela (veja "copias").

// ---- para experimentar ----
const COMECAR_COM = 0;                    // drones no início (0 a 5)
const VIDAS = 3;
const DRONES_PROTEGEM = true;             // true: atingida com drones, a nave perde a esquadra e sobrevive
const LARGURA = 4800;                     // distância até o cenário se repetir
const LT = 8800, RELEVO = LARGURA / LT;   // o terreno é desenhado com LT de largura (múltiplo de 8800) e encolhido para caber: aqui, 55%
const SEMENTE = Math.floor(Math.random() * 1e6);     // um número fixo aqui repete sempre o mesmo terreno
const ESC = 0.55, ESC_INIMIGO = 0.8;      // tamanho das naves e dos inimigos em relação aos desenhos originais
// quando cada acontecimento aparece pela primeira vez e de quanto em quanto tempo volta, em segundos. O relógio de todos para
// enquanto um deles está em cena, e entre um e outro há sempre um respiro: nunca dois ao mesmo tempo
const VIDA_BEHEMOTH = 420;                // quantos tiros comuns ele aguenta
const AGENDA = { vulcao: [20, 65], master: [45, 90], tempestade: [75, 95], behemoth: [100, 110] };

// ---- opções: a janela "Opções" muda estes valores durante o jogo ----
let opcoes = { som: true, velocidade: 2, tema: "default", claroes: true };
try { Object.assign(opcoes, JSON.parse(localStorage.getItem("blackfox:ajustes")) || {}); } catch (e) {}
const PRETO = "#141517", COR = {};
const CLARO = { escuro: false, fundo: "#f7f8fa", tinta: "#26282b", nave: PRETO, inimigo: PRETO, sombra: "rgba(38,40,43,0.30)", sombraChao: "rgba(38,40,43,0.20)", tom: 0.2, mata: "#a4a4a6", agua: "#b9cbd1", brilho: "#ffffff",
  nuvem: "#7d7f88", nuvemForte: 0.42, nuvemSombra: 0.1, portador: "#e88a00", perigo: "#dc3b2a", lava: "#ff0000", cume: "#a0a0a0", raio: "#4b3cff", clarao: "#ffffff", matiz: null };
const ESCURO = Object.assign({}, CLARO, { escuro: true, cume: null, fundo: "#141519", tinta: "#d9dae0", nave: "#f4f4f6", inimigo: "#f4f4f6", sombra: "rgba(0,0,0,0.5)", sombraChao: "rgba(0,0,0,0.38)", tom: 0.42, mata: "#5b5d66", agua: "#24485a", nuvem: "#ffffff", nuvemForte: 0.3, nuvemSombra: 0.3, raio: "#9fb2ff" });
// Cada tema diz só o que muda em relação ao claro ou ao escuro. "default" não pinta o fundo: acompanha a página ou o Canvas
const TEMAS = {
  "default": { nome: "Default" },
  snow: { nome: "Snow", cores: CLARO },
  night: { nome: "Night", cores: ESCURO },
  infrared: { nome: "Infrared", cores: Object.assign({}, ESCURO, { fundo: "#220b0c", tinta: "#d0463f", nave: "#fff3f0", inimigo: "#fff3f0", mata: "#8b2e2e", agua: "#5e2020", brilho: "#ffd3cb", sombra: "rgba(10,0,0,0.55)", sombraChao: "rgba(10,0,0,0.45)", nuvem: "#b83c3c", nuvemForte: 0.52, portador: "#ff9c7a", perigo: "#ff5140", raio: "#ff9d85", clarao: "#ffe6e0", matiz: [350, 45] }) },
  terracota: { nome: "Terracota", cores: Object.assign({}, CLARO, { agua: "#dbb7a5", brilho: "#000000" }) },
  military: { nome: "Military", cores: Object.assign({}, CLARO, { fundo: "#eef0e6", cume: "#a2a98e", tinta: "#3b4f1e", mata: "#8f9e6e", agua: "#9cb47c", brilho: "#1f2813", sombra: "rgba(40,50,20,0.32)", sombraChao: "rgba(40,50,20,0.22)", nuvem: "#77805f" }) },
  riverraid: { nome: "River Raid", cores: Object.assign({}, CLARO, { fundo: "#6a9e41", cume: null, tinta: "#4a2708", mata: "#7b5226", agua: "#2730bd", brilho: "#ffffff", sombra: "rgba(22,36,8,0.40)", sombraChao: "rgba(22,36,8,0.30)", tom: 0.3, nuvem: "#ffffff", nuvemForte: 0.5, nuvemSombra: 0.16, portador: "#ffd21f", perigo: "#d8261c", raio: "#fff36b" }) }
};
if (!TEMAS[opcoes.tema]) opcoes.tema = "default";
let paginaEscura = false, escuro = false, corCume = "#ffffff";       // paginaEscura: o fundo da página ou do Canvas é escuro?
function aplicarCores() {                 // com o fundo transparente, num tema escuro o preto sumiria: os tons se invertem
  let t = TEMAS[opcoes.tema].cores; Object.assign(COR, t || (paginaEscura ? ESCURO : CLARO)); if (!t) COR.fundo = null; escuro = COR.escuro; corCume = null;
}
aplicarCores();

// ---- contas de uso geral ----
function entre(a, b) { return a + Math.random() * (b - a); }
function limite(v, a, b) { return Math.max(a, Math.min(b, v)); }
function dist(a, b) { let d = (a - b) % LARGURA; return d > LARGURA / 2 ? d - LARGURA : d < -LARGURA / 2 ? d + LARGURA : d; }   // o caminho mais curto de b até a
function acaso(i, j, s) {                 // sempre o mesmo número (0 a 1) para os mesmos i, j, s
  let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(s + SEMENTE, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function ruido(x, y, casa, s) {           // relevo suave ao acaso; na horizontal, fecha em LT
  let n = LT / casa, u = x / casa, v = y / casa, i = Math.floor(u), j = Math.floor(v);
  u -= i; v -= j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  let a = ((i % n) + n) % n, b = (a + 1) % n;
  return (acaso(a, j, s) * (1 - u) + acaso(b, j, s) * u) * (1 - v) + (acaso(a, j + 1, s) * (1 - u) + acaso(b, j + 1, s) * u) * v;
}

// ---- o Stage e as camadas, de baixo para cima ----
let mundo = newAstrObj(), palco = null;
mundo.materialState = "gaseous";          // ninguém barra ninguém: os toques são conferidos em "regras"
let vista = { l: 0, r: 0, t: 0, b: 0 };   // a parte do mundo que aparece agora
function camada(desenho) { let c = newAstrObj(); c.draw = desenho; mundo.addChild(c); return c; }
function copias(x, folga, f) {            // chama f(x) para cada repetição de x que aparece na tela
  let k = Math.ceil((vista.l - folga - x) / LARGURA);
  for (x += k * LARGURA; x <= vista.r + folga; x += LARGURA) f(x);
}

let estado = "inicio", relogio = 0, tempo = 0, rolagem = 0;       // estado: inicio, partida, jogando, caiu, fim
let pontos = 0, recorde = 0, vidas = VIDAS;
try { recorde = +(localStorage.getItem("blackfox:recorde") || localStorage.getItem("esquadrilha:recorde")) || 0; } catch (e) {}

// ======================================================================== TERRENO
// O chão é criado em faixas, conforme entra na tela. Cada faixa sorteia a altura numa grade, e o contorno sai daí:
// rio e lagos, planície, planalto e serra.
const FAIXA = 220, CASA = 55, NC = LT / CASA, NL = FAIXA / CASA;
let faixas = {};

function aguaEm(x, y) {                   // positivo dentro d'água: três rios e alguns lagos
  let longe = function (c) { let d = (((x - c) % LT) + LT) % LT; return Math.min(d, LT - d); };
  let c = 600 + 260 * Math.sin(y / 760) + 150 * Math.sin(y / 331 + 1);
  let r1 = 1 - longe(c) / (120 + 130 * ruido(0, y, 400, 5)), r2 = 1 - longe(c + 2900 + 420 * Math.sin(y / 1130 + 2)) / (60 + 260 * ruido(800, y, 400, 6)), r3 = 1 - longe(c + 5700 + 500 * Math.sin(y / 890 + 4)) / (70 + 150 * ruido(1600, y, 400, 9));
  return Math.max(r1, r2, r3, (ruido(x, y, 400, 7) - 0.84) * 6) + (ruido(x, y, 100, 8) - 0.5) * 0.45;
}
function alturaBase(x, y, agua) {
  let h = 0.5 * ruido(x, y, 800, 1) + 0.33 * ruido(x, y, 275, 2) + 0.17 * ruido(x, y, 100, 3);
  return h - Math.max(0, agua + 0.9) * 0.4;
}
// O vulcão faz parte do relevo. Onde ele está, não há água nem outras montanhas, e o que passaria por baixo dele o contorna:
// a paisagem em volta é "empurrada" para fora da base.
const VULCAO = {
  cotas: [[111, 1194, 395, 1050, 551, 870, 763, 714, 899, 562, 1043, 430, 1131, 230, 1195, -86, 1155, -202, 1091, -346, 991, -430, 871, -610, 667, -690, 467, -794, 367, -886, 263, -1014, 11, -1110, -209, -1110, -325, -1058, -557, -1014, -633, -918, -909, -718, -1261, -610, -1349, -506, -1489, -310, -1461, -146, -1349, -50, -1109, 170, -1049, 322, -969, 562, -933, 782, -825, 954, -669, 1050, -541, 1194, -409, 1238, -233, 1294, -97, 1262],
    [-933, -558, -761, -610, -697, -678, -533, -862, -325, -906, -173, -962, 171, -882, 251, -786, 407, -702, 515, -590, 623, -378, 695, -302, 843, -186, 879, -42, 879, 182, 811, 354, 647, 558, 451, 710, 407, 786, 291, 850, 151, 914, 19, 850, -137, 878, -253, 878, -325, 830, -433, 710, -673, 650, -761, 502, -813, 378, -761, 154, -813, 34, -905, -114, -1077, -302, -1077, -414, -997, -502],
    [-655, -453, -520, -497, -469, -555, -341, -712, -178, -749, -59, -796, 211, -729, 274, -647, 396, -576, 481, -480, 566, -300, 622, -236, 738, -137, 767, -15, 767, 176, 713, 322, 585, 495, 431, 624, 396, 689, 305, 743, 196, 798, 92, 743, -30, 767, -121, 767, -178, 726, -262, 624, -451, 573, -520, 447, -560, 342, -520, 152, -560, 50, -633, -76, -767, -236, -767, -331, -705, -406],
    [-564, -389, -453, -434, -413, -488, -311, -634, -176, -673, -78, -720, 150, -667, 205, -596, 310, -535, 384, -451, 462, -291, 511, -234, 612, -149, 640, -39, 647, 134, 607, 268, 506, 429, 382, 551, 356, 611, 282, 663, 192, 716, 103, 670, 2, 696, -74, 699, -123, 664, -197, 574, -356, 535, -418, 423, -456, 329, -429, 155, -467, 64, -532, -48, -650, -188, -654, -274, -604, -344]],
  borda: [-217, -309, -77, -379, 108, -379, 140, -309, 278, -237, 345, -162, 345, -10, 358, 76, 278, 166, 250, 235, 151, 354, 67, 382, 28, 354, 13, 324, -77, 296, -142, 324, -164, 296, -231, 278, -289, 214, -289, 136, -308, 58, -354, -10, -354, -86, -308, -177, -267, -207, -246, -265],
  lava: [-60, -299, -171, -244, -194, -209, -211, -163, -243, -139, -279, -68, -279, -8, -243, 46, -228, 108, -228, 169, -182, 220, -129, 233, -112, 255, -60, 233, 10, 255, 22, 279, 53, 301, 119, 279, 198, 186, 220, 131, 283, 60, 273, -8, 273, -127, 220, -187, 111, -244, 85, -299],
  sombra: [-265, -12, -288, 138, -307, 60, -354, -10, -354, -86, -308, -177, -268, -207, -246, -264, -217, -310, -77, -379, 108, -379, 140, -309, 279, -237, 345, -161, 345, -11, 358, 74, 278, 166, 262, 205, 280, 66, 265, -12, 254, -118, 214, -166, 112, -224, 78, -264, -50, -270, -141, -236, -164, -212, -191, -158, -219, -136, -265, -64],
  riscos: [[66, 380, 71, 475], [150, 352, 243, 428], [250, 234, 373, 300], [27, 354, -31, 441], [12, 323, -60, 406], [-76, 295, -81, 379], [-163, 295, -226, 384], [-288, 213, -378, 278], [-288, 136, -435, 160], [-308, 58, -486, 136], [-353, -10, -458, 43], [-353, -86, -489, -98], [-308, -176, -413, -235], [-267, -206, -354, -281], [-246, -264, -324, -283], [-218, -308, -316, -398], [-76, -378, -134, -579], [107, -379, 218, -537], [139, -309, 284, -360], [277, -237, 324, -310], [344, -161, 399, -193], [344, -10, 435, -5], [358, 74, 478, 136], [-142, 323, -128, 387], [-230, 277, -269, 365]]
};
let vulcoes = [];                         // x e y do centro, na medida do terreno; e: escala do desenho
const RAIO_BASE = [];                     // a distância do centro até a linha mais externa, em 90 direções
for (let i = 0; i < 90; i++) {
  let a = i / 90 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), p = VULCAO.cotas[0], m = 900;
  for (let k = 0; k < p.length; k += 2) {
    let x1 = p[k], y1 = p[k + 1], x2 = p[(k + 2) % p.length], y2 = p[(k + 3) % p.length], d = c * (y2 - y1) - s * (x2 - x1); if (!d) continue;
    let u = (x1 * (y2 - y1) - y1 * (x2 - x1)) / d, w = (x1 * s - y1 * c) / d; if (u > 0 && w >= 0 && w <= 1) m = u;
  }
  RAIO_BASE.push(m);
}
function amostra(x, y) {                  // água e altura num ponto do terreno
  for (let i = 0; i < vulcoes.length; i++) {
    let v = vulcoes[i], dx = ((x - v.x) % LT + LT * 1.5) % LT - LT / 2, dy = y - v.y, d = Math.hypot(dx, dy); if (d > v.e / RELEVO * 3400) continue;
    let t = (Math.atan2(dy, dx) / Math.PI * 45 + 90) % 90, j = Math.floor(t), R = (RAIO_BASE[j] * (1 - t + j) + RAIO_BASE[(j + 1) % 90] * (t - j)) * v.e / RELEVO, p = d / R; if (p > 2.1) continue;
    let k = p < 1.1 ? 1 : (0.25 + (p - 1.1) * 1.85) / p, X = v.x + dx * k, Y = v.y + dy * k, a = aguaEm(X, Y), h = alturaBase(X, Y, a);
    return [Math.min(a, (p - 1.14) * 4), p < 1.25 ? Math.max(Math.min(h, 0.45), Math.min(0.64, 0.6 + (1 - p) * 1.2)) : h];
  }
  let a = aguaEm(x, y); return [a, alturaBase(x, y, a)];
}
// percorre a área em que os valores da grade passam do nível: poligono(pontos) e margem(x1, y1, x2, y2)
function regiao(vals, cols, lins, casa, nivel, poligono, margem) {
  let P = function (c, l) { return [c * casa, l * casa, vals[l * (cols + 1) + c] - nivel]; };
  function triangulo(t) {
    let p = [], m = [];
    for (let i = 0; i < 3; i++) {
      let a = t[i], b = t[(i + 1) % 3];
      if (a[2] >= 0) p.push(a);
      if ((a[2] >= 0) !== (b[2] >= 0)) { let k = a[2] / (a[2] - b[2]), q = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; p.push(q); m.push(q); }
    }
    if (p.length > 2) poligono(p);
    if (m.length === 2 && margem) margem(m[0][0], m[0][1], m[1][0], m[1][1]);
  }
  for (let l = 0; l < lins; l++) {
    let ini = -1;
    for (let c = 0; c <= cols; c++) {
      let q = c < cols ? [P(c, l), P(c + 1, l), P(c + 1, l + 1), P(c, l + 1)] : null;
      if (q && q.every(function (v) { return v[2] >= 0; })) { if (ini < 0) ini = c; continue; }
      if (ini >= 0) { let f = c * casa; poligono([[ini * casa, l * casa], [f, l * casa], [f, (l + 1) * casa], [ini * casa, (l + 1) * casa]]); ini = -1; }
      if (q && q.some(function (v) { return v[2] >= 0; })) { triangulo([q[0], q[1], q[2]]); triangulo([q[0], q[2], q[3]]); }
    }
  }
}
function trechos(vals, nivel, y) {        // onde a linha de altura y passa por dentro da região
  let l = Math.min(NL - 1, Math.floor(y / CASA)), f = y / CASA - l, r = [], xa = 0, va, ini = null;
  let V = function (c, l) { return vals[l * (NC + 1) + c] - nivel; };
  va = V(0, l) * (1 - f) + V(0, l + 1) * f; if (va >= 0) ini = 0;
  function passo(x, v) {
    if ((v >= 0) !== (va >= 0)) { let q = xa + (x - xa) * va / (va - v); if (v >= 0) ini = q; else { r.push([ini, q]); ini = null; } }
    xa = x; va = v;
  }
  for (let c = 0; c < NC; c++) {
    passo((c + f) * CASA, V(c, l) * (1 - f) + V(c + 1, l + 1) * f);
    passo((c + 1) * CASA, V(c + 1, l) * (1 - f) + V(c + 1, l + 1) * f);
  }
  if (ini !== null) r.push([ini, LT]);
  return r;
}
function fechado(caminho) { return function (p) { caminho.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) caminho.lineTo(p[i][0], p[i][1]); caminho.closePath(); }; }
function aberto(caminho) { return function (a, b, c, d) { caminho.moveTo(a, b); caminho.lineTo(c, d); }; }

const PARTES = ["linhas", "lavoura", "sombraMata", "mata", "agua", "planalto", "texPlanalto", "serra", "texSerra", "curvas"];
const N1 = 0.5, N2 = 0.6;                 // alturas em que começam o planalto e a serra
function criarFaixa(n) {
  let topo = -(n + 1) * FAIXA, A = [], H = [], F = { brilhos: [], A: A, H: H };
  PARTES.forEach(function (k) { F[k] = new Path2D(); });
  for (let l = 0; l <= NL; l++) for (let c = 0; c <= NC; c++) {
    let x = (c % NC) * CASA, y = topo + l * CASA, q = amostra(x, y); A.push(q[0]); H.push(q[1]);
  }
  let sorte = 0, r = function () { return acaso(n, sorte++, 11); };
  let noChao = function (x, y) { let i = Math.round(y / CASA) * (NC + 1) + Math.round(x / CASA) % NC; return A[i] < -0.12 && H[i] < N1 - 0.02; };
  function traco(cam, x, larg, y) {       // um traço horizontal, que pode dar a volta no mundo
    x = ((x % LT) + LT) % LT;
    let fim = x + larg; cam.moveTo(x, y); cam.lineTo(Math.min(fim, LT), y);
    if (fim > LT) { cam.moveTo(0, y); cam.lineTo(fim - LT, y); }
  }
  // planície: linhas de espaçamento irregular; onde é areia, viram pontos; onde é mata, rareiam
  for (let y = 4 + r() * 14; y < FAIXA; y += 17 + 62 * Math.pow(r(), 1.6)) {
    let x0 = r() * LT;
    for (let x = x0; x < x0 + LT;) {
      let tipo = ruido(x, topo + y, 400, 21), larg = Math.min(x0 + LT - x, 60 + 640 * r() * r());
      if (tipo > 0.62) { larg = Math.min(larg, 200); for (let i = 0; i < larg; i += 12 + r() * 20) traco(F.linhas, x + i, 2.5, y); x += larg; }
      else { if (tipo < 0.36) larg = Math.min(larg, 40 + 50 * r()); traco(F.linhas, x, larg, y); x += larg + (tipo < 0.36 ? 60 : 8) + 70 * r() * r(); }
    }
  }
  // lavouras: retângulos de linhas em pé
  let plantado = [];
  for (let i = 0; i < 14; i++) {
    let w = 90 + Math.floor(r() * 12) * 12, h = 50 + r() * 90, x = r() * (LT - w), y = 8 + r() * (FAIXA - h - 16), t = ruido(x, topo + y, 400, 21);
    if (t < 0.4 || t > 0.6 || ![[0, 0], [w, 0], [0, h], [w, h], [w / 2, h / 2], [w / 2, 0], [w / 2, h]].every(function (q) { return noChao(x + q[0], y + q[1]); })) continue;
    if (plantado.some(function (q) { return x < q[0] + q[2] + 12 && q[0] < x + w + 12; })) continue;
    plantado.push([x, y, w]);
    let passo = r() < 0.5 ? 6 : 12, inclina = (r() - 0.5) * 30; F.lavoura.rect(x, y, w, h);
    for (let a = 0; a <= w; a += passo) { F.lavoura.moveTo(limite(x + a, x, x + w), y); F.lavoura.lineTo(limite(x + a + inclina, x, x + w), y + h); }
  }
  // mata: copas sólidas, com sombra
  for (let i = 0; i < 900; i++) {
    let x = r() * LT, y = r() * FAIXA, s = 4 + r() * 7, t = ruido(x, topo + y, 400, 21) + (r() - 0.5) * 0.08;
    if (t > 0.35 || !noChao(x, y)) continue;
    [[F.sombraMata, 5, 9], [F.mata, 0, 0]].forEach(function (q) { fechado(q[0])([[x + q[1], y - s + q[2]], [x + s + q[1], y + q[2]], [x + q[1], y + s + q[2]], [x - s + q[1], y + q[2]]]); });
  }
  regiao(A, NC, NL, CASA, 0, fechado(F.agua), null);
  regiao(H, NC, NL, CASA, N1, fechado(F.planalto), null);
  regiao(H, NC, NL, CASA, N2, fechado(F.serra), null);
  [0.65, 0.7, 0.75].forEach(function (k) { regiao(H, NC, NL, CASA, k, function () {}, aberto(F.curvas)); });   // curvas de nível
  for (let y = 7; y < FAIXA; y += 15) trechos(H, N1, y).forEach(function (t) {                                    // planalto: linhas cerradas
    let fim = t[1] === LT ? LT : t[1] - 5;
    for (let x = t[0] ? t[0] + 5 : 0; x < fim;) { let f = Math.min(fim, x + 30 + r() * 260); aberto(F.texPlanalto)(x, y, f, y); x = f + 6 + r() * 26; }
  });
  for (let i = 0; i < 330; i++) {                                                                                 // serra: riscos em diagonal
    let x = r() * (LT - 40), y = r() * (FAIXA - 14), j = Math.round(y / CASA) * (NC + 1) + Math.round(x / CASA);
    if (H[j] > N2 + 0.02) for (let a = 0; a < 3; a++) aberto(F.texSerra)(x + a * 6, y + 12, x + a * 6 + 9, y);
  }
  for (let i = 0; i < 900 && F.brilhos.length < 80; i++) {
    let x = r() * LT, y = r() * FAIXA, j = Math.round(y / CASA) * (NC + 1) + Math.round(x / CASA);
    if (A[j] > 0.16) F.brilhos.push({ x: x, y: y, fase: r(), ritmo: 0.0025 + r() * 0.004, lado: r() < 0.8 ? 1 : -1 });
  }
  return F;
}
function altura(x, y) {                   // 0 planície e água, 1 planalto, 2 serra (x, y na tela)
  x /= RELEVO; let g = (y - rolagem) / RELEVO, n = Math.floor(-g / FAIXA), F = faixas[n]; if (!F) return 0;
  let c = Math.round((((x % LT) + LT) % LT) / CASA), l = Math.round((g + (n + 1) * FAIXA) / CASA), h = F.H[limite(l, 0, NL) * (NC + 1) + c];
  return h > N2 ? 2 : h > N1 ? 1 : 0;
}

// O terreno não é redesenhado a cada quadro: ele é pintado uma vez, em ladrilhos, e os ladrilhos é que descem na tela.
// De longe, cada ladrilho cobre uma área maior.
const SOMBRA_CIMA = 0.5, SOMBRA_BAIXO = 2, SOMBRA_RIO = 1 / 3;
let sombraViva = true, ritmo = { antes: 0, soma: 0, n: 0, media: 16 };
function vigiarRitmo() {                  // se o aparelho não dá conta (menos de 38 quadros por segundo), as sombras param de crescer
  let agora = performance.now(), d = agora - ritmo.antes; ritmo.antes = agora; if (d < 400) ritmo.media += (d - ritmo.media) * 0.03; if (!sombraViva || d > 400 || tempestade) return;
  ritmo.soma += d; if (++ritmo.n < 120) return;
  if (ritmo.soma / ritmo.n > 26) { sombraViva = false; ladrilhos.clear(); } ritmo.soma = ritmo.n = 0;
}
let ladrilhos = new Map();
function pintarLadrilho(L, n, linhas, col, colunas, escala, perto) {
  let q = escala * RELEVO, w = LT / colunas, fino = Math.max(1, 0.55 / perto) / RELEVO, detalhe = perto > 0.3, M = {};
  L.escala = escala; L.cv.width = Math.max(1, Math.round(w * q)); L.cv.height = Math.max(1, Math.round(linhas * FAIXA * q));
  let c = L.cv.getContext("2d"), topo = -(n + linhas) * FAIXA;
  c.lineCap = "butt"; c.lineJoin = "round";
  PARTES.forEach(function (p) {           // junta as faixas vizinhas, para as sombras e as bordas passarem de um ladrilho a outro
    M[p] = new Path2D();
    for (let i = n - 1; i <= n + linhas; i++) (col === 0 ? [-1, 0] : col === colunas - 1 ? [0, 1] : [0]).forEach(function (volta) {     // nas pontas, também o outro lado do mundo
      M[p].addPath(faixas[i][p], new DOMMatrix([1, 0, 0, 1, volta * LT, -(i + 1) * FAIXA]));
    });
  });
  let risca = function (p, cor, larg, alfa) { c.strokeStyle = cor; c.lineWidth = larg; c.globalAlpha = alfa; c.stroke(M[p]); c.globalAlpha = 1; };
  let cheia = function (p, cor) { c.fillStyle = cor; c.fill(M[p]); };
  let recorta = function (p) { c.globalCompositeOperation = "destination-out"; cheia(p, "#000"); c.globalCompositeOperation = "source-over"; };     // apaga o que está embaixo: a superfície fica transparente
  c.setTransform(q, 0, 0, q, -col * w * q, -topo * q);
  risca("linhas", COR.tinta, fino, 0.6); risca("lavoura", COR.tinta, fino, 0.5);
  if (detalhe) cheia("sombraMata", COR.sombraChao); cheia("mata", COR.mata);
  cheia("agua", COR.agua);
  recorta("planalto"); risca("texPlanalto", COR.tinta, fino, detalhe ? 0.45 : 0.3);
  recorta("serra"); if (detalhe) risca("texSerra", COR.tinta, fino, 0.55); risca("curvas", COR.tinta, fino, 0.55);
  let z = Math.min(1, 1.5 / (window.devicePixelRatio || 1));     // numa tela muito densa, a sombra dispensa parte dos pontos
  // as silhuetas que fazem sombra neste ladrilho, com uma folga em cima e à esquerda, de onde vêm as sombras dos vizinhos
  L.fator = null; L.silhuetas = {}; L.w = Math.ceil(L.cv.width * z); L.h = Math.ceil(L.cv.height * z); L.mx = Math.ceil(14 * q * z * SOMBRA_BAIXO * 1.2) + 1; L.my = Math.ceil(28 * q * z * SOMBRA_BAIXO * 1.2) + 1;
  let c0 = Math.floor(col * NC / colunas) - 2, c1 = Math.ceil((col + 1) * NC / colunas) + 1;
  [["agua", "A", 0], ["planalto", "H", N1], ["serra", "H", N2]].forEach(function (k) {
    let dentro = 0, fora = 0;
    for (let i = n; i <= n + linhas; i++) for (let l = 0; l <= NL; l++) for (let x = c0; x <= c1; x++) if (faixas[i][k[1]][l * (NC + 1) + (x + NC) % NC] >= k[2]) dentro++; else fora++;
    if (!dentro || !fora) return;           // sem borda, não há sombra
    let m = L.silhuetas[k[0]] = document.createElement("canvas"), d; m.width = L.w + L.mx + 1; m.height = L.h + L.my + 1;
    d = m.getContext("2d"); let zx = q * L.w / L.cv.width, zy = q * L.h / L.cv.height; d.setTransform(zx, 0, 0, zy, L.mx - col * w * zx, L.my - topo * zy); d.fillStyle = "#000"; d.fill(M[k[0]]);
  });
  L.sombra = Object.keys(L.silhuetas).length ? document.createElement("canvas") : null; if (L.sombra) { L.sombra.width = L.w; L.sombra.height = L.h; L.unidade = q * z; }
}
// As sombras do terreno crescem conforme o trecho desce na tela e se afasta da luz: de SOMBRA_CIMA a SOMBRA_BAIXO vezes a
// medida básica. Cada ladrilho guarda a sua sombra pronta e só a refaz quando ela cresceu quase um pixel: assim, não pesa.
// No rio, que é fundo, é a margem de cima que faz sombra na água, com um terço da medida.
function sombrear(L, fator, cresce) {     // fator: o tamanho da sombra no alto do ladrilho; cresce: quanto aumenta por pixel
  let q = L.unidade, c = L.sombra.getContext("2d"), s = L.silhuetas; cresce *= L.cv.height / L.h;
  let passa = function (qual, modo, k) {  // k: 0 é a própria silhueta, no lugar; 1 é a sombra inteira
    if (!s[qual]) return; let u = 14 * q * k, v = 28 * q * k;
    c.globalCompositeOperation = modo; c.setTransform(1, 0, u * cresce, 1 + v * cresce, u * fator, v * fator); c.drawImage(s[qual], -L.mx, -L.my);
  };
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, L.w, L.h);
  passa("agua", "source-over", 0); passa("agua", "destination-out", SOMBRA_RIO);
  passa("planalto", "source-over", 1); passa("planalto", "destination-out", 0);
  passa("serra", "source-over", 1); passa("serra", "destination-out", 0);
  L.fator = fator;
}
camada(function (ctx) {
  vigiarRitmo();
  if (palco) medirVista();                // de novo: a tela acabou de acompanhar a nave
  let texto = parseInt(String(ctx.fillStyle).slice(1, 7), 16), noite = ((texto >> 8) & 255) > 128;     // letra clara: fundo escuro
  if (noite !== paginaEscura) { paginaEscura = noite; aplicarCores(); ladrilhos.clear(); }
  if (COR.fundo) { ctx.fillStyle = COR.fundo; ctx.fillRect(vista.l, vista.t, vista.r - vista.l, vista.b - vista.t); }

  let tr = ctx.getTransform(), escala = tr.a, perto = escala / (window.devicePixelRatio || 1), A = FAIXA * RELEVO;
  let colunas = perto > 0.6 ? 12 : perto > 0.3 ? 6 : 3, linhas = perto > 0.6 ? 1 : perto > 0.3 ? 2 : 4, lw = LARGURA / colunas, lh = A * linhas;
  let j0 = Math.floor((rolagem - vista.b) / lh), j1 = Math.floor((rolagem - vista.t) / lh), i0 = Math.floor(vista.l / lw), i1 = Math.floor(vista.r / lw), folga = 4;
  for (let n in faixas) if (+n < j0 * linhas - 3 || +n > (j1 + 1) * linhas + 3) delete faixas[n];
  for (let n = j0 * linhas - 1; n <= (j1 + 1) * linhas; n++) if (!faixas[n]) faixas[n] = criarFaixa(n);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  let Y = function (j) { return Math.round((rolagem - j * lh) * escala + tr.f); }, X = function (i) { return Math.round(i * lw * escala + tr.e); };
  let cresce = sombraViva ? (SOMBRA_BAIXO - SOMBRA_CIMA) / ctx.canvas.height : 0, tom = COR.tom, passo = 0.8 * (window.devicePixelRatio || 1), refaz = 6;
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    let col = ((i % colunas) + colunas) % colunas, chave = colunas + ":" + j + ":" + col, L = ladrilhos.get(chave);
    if (!L) { L = { cv: document.createElement("canvas"), escala: 0 }; ladrilhos.set(chave, L); }
    if (!L.escala || (L.escala !== escala && folga-- > 0)) pintarLadrilho(L, j * linhas, linhas, col, colunas, escala, perto);     // no zoom, refaz poucos por vez
    let fator = sombraViva ? SOMBRA_CIMA + cresce * Y(j + 1) : 1; if (L.sombra && (L.fator === null || (Math.abs(fator - L.fator) * 28 * RELEVO * escala > passo && refaz-- > 0))) sombrear(L, fator, cresce);
    if (L.sombra && !sombraViva) { let c = L.cv.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = tom; c.drawImage(L.sombra, 0, 0, L.cv.width, L.cv.height); c.globalAlpha = 1; L.sombra = null; L.silhuetas = {}; }     // fixa: vai para dentro do ladrilho
    L.uso = tempo; ctx.drawImage(L.cv, X(i), Y(j + 1), X(i + 1) - X(i), Y(j) - Y(j + 1));
    if (L.sombra) { ctx.globalAlpha = tom; ctx.drawImage(L.sombra, X(i), Y(j + 1), X(i + 1) - X(i), Y(j) - Y(j + 1)); ctx.globalAlpha = 1; }
  }
  ctx.restore();
  ladrilhos.forEach(function (L, k) { if (tempo - L.uso > 90) ladrilhos.delete(k); });

  // brilhos do rio: andam devagar para o lado, ficam cada vez mais fortes e somem
  let niveis = [0, 1, 2, 3, 4, 5].map(function () { return new Path2D(); });
  for (let n = j0 * linhas; n < (j1 + 1) * linhas; n++) faixas[n].brilhos.forEach(function (b, i, todos) {
    let t = tempo * b.ritmo + b.fase, ciclo = Math.floor(t); t -= ciclo;
    let p = todos[(i + ciclo * 7) % todos.length], y = (p.y - (n + 1) * FAIXA) * RELEVO + rolagem; if (y < vista.t - 9 || y > vista.b + 9) return;
    copias(p.x * RELEVO + (t - 0.5) * 22 * b.lado, 9, function (x) { niveis[Math.floor(t * 6)].rect(x - 2.2, y - 2.2, 4.4, 4.4); });
  });
  ctx.fillStyle = COR.brilho; niveis.forEach(function (c, i) { ctx.globalAlpha = 0.08 + i * 0.18; ctx.fill(c); });
});

// ---- a base do vulcão: linhas de cota ----
camada(function (ctx) {
  cadaVulcao(function (v, x) {
    ctx.strokeStyle = COR.tinta; ctx.lineWidth = finaLinha(ctx) * 1.2; ctx.globalAlpha = 0.75;
    VULCAO.cotas.forEach(function (p, i) { contorno(ctx, p, posVulcao(v, ALTURAS[i], x), v.e); ctx.stroke(); }); ctx.globalAlpha = 1;
  });
});

// ---- marcas de queda, que ficam no chão ----
let marcas = [];
camada(function (ctx) {
  ctx.fillStyle = COR.tinta;
  marcas.forEach(function (m) { copias(m.x, 60, function (x) { ctx.globalAlpha = 0.45; ctx.beginPath(); m.p.forEach(function (q) { ctx.lineTo(x + q[0], m.y + rolagem + q[1]); }); ctx.closePath(); ctx.fill(); }); });
});

// ======================================================================== NUVENS
// Cada forma nasce de círculos e ruído. A textura é uma trama de losangos, como um meio-tom: eles ficam em ordem, nunca
// se sobrepõem, e crescem onde a nuvem é mais densa. A malha pode ser fina ou aberta.
const MALHAS = [16, 20, 24, 30];          // distância entre os losangos
let formas = [], nuvens = [];
for (let i = 0; i < 9; i++) {
  let casa = 24, w = 12 + Math.floor(Math.random() * 14), h = 9 + Math.floor(Math.random() * 7), W = w * casa, H = h * casa, bolas = [];
  for (let k = 0; k < 4 + w / 4; k++) { let r = entre(0.22, 0.42) * H, f = r * 1.16; bolas.push([entre(f, W - f), entre(f, H - f), r]); }
  let dens = function (x, y) {
    let d = 0; bolas.forEach(function (b) { d = Math.max(d, 1 - (Math.pow(x - b[0], 2) + Math.pow(y - b[1], 2)) / (b[2] * b[2])); });
    return d + (ruido(x + i * 500, y, 50, 31) - 0.5) * 0.5 - (x < 4 || y < 4 || x > W - 4 || y > H - 4 ? 9 : 0);
  };
  let F = { w: W, h: H, trama: new Path2D() }, m = MALHAS[i % MALHAS.length], linha = 0;
  for (let y = m / 2; y < H; y += m / 2) {
    linha++;
    for (let x = m * 0.78 * (linha % 2 ? 0.5 : 1); x < W; x += m * 0.78) {
      let d = dens(x, y); if (d < 0.06) continue;
      let s = m * Math.min(0.46, 0.1 + d * 0.5), a = s * 0.78;     // no máximo 46% da malha: sobra sempre um vão
      fechado(F.trama)([[x, y - s], [x + a, y], [x, y + s], [x - a, y]]);
    }
  }
  formas.push(F);
}
function novaNuvem(alta, y) {
  let n = { f: formas[Math.floor(Math.random() * formas.length)], y: y, alta: alta, e: alta ? entre(1.2, 1.6) : entre(0.7, 1.05), v: alta ? 1.8 : 0.7, vira: Math.random() < 0.5 ? -1 : 1 };
  for (let i = 0; i < 12; i++) {          // procura um lugar livre, para uma trama não cair sobre outra
    n.x = Math.random() * LARGURA;
    if (!nuvens.some(function (o) { return o !== n && o.alta === alta && Math.abs(dist(o.x, n.x)) < (o.f.w * o.e + n.f.w * n.e) / 2 && Math.abs(o.y - n.y) < (o.f.h * o.e + n.f.h * n.e) / 2; })) break;
  }
  return n;
}
function cadaNuvem(ctx, alta, dx, dy, f) {
  nuvens.forEach(function (n) {
    if (alta !== null && n.alta !== alta) return;
    let k = n.alta ? 2 : 1, w = n.f.w * n.e / 2, h = n.f.h * n.e / 2, y = n.y + dy * k;
    if (y + h < vista.t || y - h > vista.b) return;
    copias(n.x + dx * k, w, function (x) { ctx.save(); ctx.translate(x, y); ctx.scale(n.e * n.vira, n.e); ctx.translate(-n.f.w / 2, -n.f.h / 2); f(n); ctx.restore(); });
  });
}
function imagem(n, cor, escala) {          // a trama já pintada, refeita só quando a cor ou o zoom mudam
  let chave = cor + escala, k = cor === COR.nuvem ? "clara" : "sombra"; n = n.arte || n; let I = n[k];      // arte: a imagem que várias nuvens iguais repartem
  if (I && I.chave === chave) return I.cv;
  if (I && I.cor === cor && tempo - I.quando < 12) return I.cv;
  I = n[k] = { chave: chave, cor: cor, quando: tempo, cv: I ? I.cv : document.createElement("canvas") };
  I.cv.width = Math.ceil(n.f.w * escala); I.cv.height = Math.ceil(n.f.h * escala);
  let c = I.cv.getContext("2d"); c.scale(I.cv.width / n.f.w, I.cv.height / n.f.h); c.fillStyle = cor; c.fill(n.f.trama);
  return I.cv;
}
function pintarNuvens(alta) {
  return function (ctx) {
    let e = ctx.getTransform().a;
    cadaNuvem(ctx, alta, 0, 0, function (n) { ctx.globalAlpha = Math.min(0.8, COR.nuvemForte * (alta ? 0.8 : 1) * (n.densa || 1)); ctx.drawImage(imagem(n, COR.nuvem, e * n.e), 0, 0, n.f.w, n.f.h); });
  };
}
camada(function (ctx) { let e = ctx.getTransform().a; cadaNuvem(ctx, null, 60, 105, function (n) { if (n.passa) return; ctx.globalAlpha = COR.nuvemSombra; ctx.drawImage(imagem(n, "#1b1c1f", e * n.e * 0.7), 0, 0, n.f.w, n.f.h); }); });

let artes = {};
function arteDe(i, e) { return artes[i + ":" + e] || (artes[i + ":" + e] = { f: formas[i] }); }

// ======================================================================== O VULCÃO
// A base são linhas de cota, no chão. O cume fica acima das nuvens, e nada passa por ele. Quanto mais alta a cota, mais ela
// se desloca na tela, como numa câmera de verdade: é isso que dá volume ao cone.
const ALTURAS = [0, 0.3, 0.5, 0.62];
function posVulcao(v, h, x) {             // o centro do desenho na altura h (0: chão; 1: cume). x: qual repetição do mundo
  let y = v.y * RELEVO + rolagem; if (x === undefined) x = cam.x + dist(v.x * RELEVO, cam.x);
  return { x: x + h * 170 * Math.tanh((x - cam.x) / 800), y: y + h * 170 * Math.tanh((y - (vista.t + vista.b) / 2) / 800) };
}
function contorno(ctx, p, q, e, abre) { if (!abre) ctx.beginPath(); for (let i = 0; i < p.length; i += 2) { let X = q.x + p[i] * e, Y = q.y + p[i + 1] * e; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); } ctx.closePath(); }
function cadaVulcao(f) { vulcoes.forEach(function (v) { let y = v.y * RELEVO + rolagem, R = 1500 * v.e; if (y > vista.t - R && y < vista.b + R) copias(v.x * RELEVO, R + 170, function (x) { f(v, x); }); }); }
function finaLinha(ctx) { return Math.max(1, 0.55 * (window.devicePixelRatio || 1) / ctx.getTransform().a); }
function novoVulcao() {                   // nasce acima do que já foi criado do terreno, um pouco ao lado da nave
  let topo = Math.max.apply(null, Object.keys(faixas).map(Number).concat(Math.ceil((rolagem - vista.t) / FAIXA / RELEVO))) + 1, e = 0.5 * limite((vista.r - vista.l) / 1100, 0.6, 1), n = ++vezes.vulcao;
  let v = { x: (((nave.x + entre(70, 210) * (Math.random() < 0.5 ? -1 : 1)) / RELEVO) % LT + LT) % LT, y: -topo * FAIXA - 3400 * e / RELEVO, e: e, ativo: n > 1, t: 0, nuvens: [] };
  for (let i = 0; i < 9; i++) { let a = i / 9 * Math.PI * 2 + entre(-0.25, 0.25), d = entre(480, 760); v.nuvens.push({ arte: arteDe(i, e), x: Math.cos(a) * d, y: Math.sin(a) * d, vira: i % 2 ? 1 : -1, fase: entre(0, 6), h: entre(0.62, 0.85) }); }
  vulcoes.push(v);
}
function noCume(x, y, r) {                // o ponto, com folga r, encosta no cume de algum vulcão?
  return vulcoes.some(function (v) {
    let q = posVulcao(v, 1), dx = dist(x, q.x), dy = y - q.y; if (Math.hypot(dx, dy) > 420 * v.e + r) return false;
    for (let k = 0; k < 9; k++) {
      let X = (dx + (k ? Math.cos(k * Math.PI / 4) * r : 0)) / v.e, Y = (dy + (k ? Math.sin(k * Math.PI / 4) * r : 0)) / v.e, p = VULCAO.borda, dentro = false;
      for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if ((p[i + 1] > Y) !== (p[j + 1] > Y) && X < (p[j] - p[i]) * (Y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) dentro = !dentro;
      if (dentro) return true;
    }
    return false;
  });
}
function desenharCume(ctx, v, x) {
  let e = v.e, q = posVulcao(v, 1, x), meio = posVulcao(v, 0.74, x), fundo = posVulcao(v, 0.9, x), esc = ctx.getTransform().a;
  v.nuvens.forEach(function (n) {         // o anel de nuvens, logo abaixo do cume
    let p = posVulcao(v, n.h, x), F = n.arte.f, k = 1.5 * e; ctx.save(); ctx.translate(p.x + n.x * e + Math.sin(tempo * 0.008 + n.fase) * 12, p.y + n.y * e); ctx.scale(k * n.vira, k); ctx.globalAlpha = Math.min(0.75, COR.nuvemForte * 1.15);
    ctx.drawImage(imagem(n, COR.nuvem, esc * k), -F.w / 2, -F.h / 2, F.w, F.h); ctx.restore();
  });
  ctx.fillStyle = COR.sombra; contorno(ctx, VULCAO.borda, { x: q.x + 34, y: q.y + 56 }, e); ctx.fill();
  ctx.strokeStyle = COR.tinta; ctx.lineWidth = finaLinha(ctx); ctx.globalAlpha = 0.8; ctx.beginPath();
  VULCAO.riscos.forEach(function (l) { ctx.moveTo(q.x + l[0] * e, q.y + l[1] * e); ctx.lineTo(meio.x + l[2] * e, meio.y + l[3] * e); }); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.fillStyle = corCume || (corCume = corDoCume()); contorno(ctx, VULCAO.borda, q, e); ctx.fill();
  ctx.save(); ctx.clip();
  let ferve = v.ativo ? 1 + 0.05 * Math.sin(tempo * 0.11) + 0.025 * Math.sin(tempo * 0.29) : 1;      // em erupção, a lava pulsa
  ctx.fillStyle = COR.lava; contorno(ctx, VULCAO.lava, fundo, e * ferve); ctx.fill();
  ctx.fillStyle = "rgba(20,20,24,0.5)"; contorno(ctx, VULCAO.sombra, q, e); ctx.fill(); ctx.restore();
  ctx.strokeStyle = COR.tinta; ctx.lineWidth = finaLinha(ctx) * 1.3; contorno(ctx, VULCAO.borda, q, e); ctx.stroke();
}
function corDoCume() {                    // sempre sólida: a cor "cume" do tema ou, sem ela, a do terreno. Com o terreno transparente, a do fundo da página
  if (COR.cume) return COR.cume;
  let c = COR.fundo, el = palco._el, L = lapis;
  for (; !c && el; el = el.parentElement) { let b = getComputedStyle(el).backgroundColor; if (b && b !== "transparent" && !/,\s*0\)$/.test(b)) c = b; }
  let hex = function (k) { L.fillStyle = "#000"; L.fillStyle = k; return parseInt(String(L.fillStyle).slice(1, 7), 16) || 0; }, a = hex(c || (escuro ? "#141519" : "#ffffff")), b = hex(COR.tinta);
  return "rgb(" + [16, 8, 0].map(function (k) { return Math.round(((a >> k) & 255) * 0.95 + ((b >> k) & 255) * 0.05); }).join() + ")";
}
// A erupção: pedras incandescentes, vistas de cima. Sobem e caem em arco: saem devagar, passam depressa pelo meio do caminho
// e chegam devagar. No alto, estão mais perto da câmera: ficam maiores, e a sombra se afasta.
let pedras = [];
function lancarPedra(q, e) {
  let a = entre(0, 6.283), d = entre(170, 760), b = entre(0, 90) * e, x = q.x + Math.cos(a) * b, y = q.y + Math.sin(a) * b;
  pedras.push({ x0: x, y0: y - rolagem, dx: Math.cos(a) * d, dy: Math.sin(a) * d, curva: entre(-70, 70), t: 0, dura: entre(85, 125) + d * 0.09, giro: entre(-0.2, 0.2), x: x, y: y, alto: 0 });
}
function moverVulcoes() {
  vulcoes = vulcoes.filter(function (v) { return v.y * RELEVO + rolagem < vista.b + 5000; });
  vulcoes.forEach(function (v) {
    let q = posVulcao(v, 1); v.t++; if (!v.ativo || q.y < vista.t - 260 || q.y > vista.b + 260) return;
    if (v.proxima === undefined || --v.proxima <= 0) {        // rajadas irregulares: ora poucas, ora muitas
      let n = Math.random() < 0.25 ? 11 : 3 + Math.floor(Math.random() * 4); v.proxima = Math.floor(entre(22, 62)); for (let i = 0; i < n; i++) lancarPedra(q, v.e);
      if (Math.abs(dist(q.x, cam.x)) < 1100) palco.playSound({ wave: "noise", from: 420, to: 40, time: 0.35 + n * 0.05, volume: 0.05 + n * 0.012 });
    }
  });
  pedras = pedras.filter(function (p) {
    let u = ++p.t / p.dura, k = u * u * (3 - 2 * u), c = Math.sin(Math.PI * u) * p.curva, d = Math.hypot(p.dx, p.dy);
    p.x = p.x0 + p.dx * k - p.dy / d * c; p.y = p.y0 + rolagem + p.dy * k + p.dx / d * c; p.alto = Math.sin(Math.PI * u);
    if (u >= 1) { fumacinha(p.x, p.y); marcar(p.x, p.y, 5); return false; }
    return true;
  });
}

// ======================================================================== A TEMPESTADE
// Um trecho muito nublado, em cima e embaixo da nave. Na primeira vez, só clarões; depois, também raios elétricos.
let tempestade = null, faiscas = [], clarao = { t: 99, forca: 0 };
function comecarTempestade() { vezes.tempestade++; tempestade = { t: 0, dura: vezes.tempestade === 1 ? 1260 : 1620, nuvem: 0, luz: 200, raio: 260 }; }
function piscarCeu(forca) { clarao = { t: 0, forca: opcoes.claroes ? forca : 0.18 }; }
function moverTempestade() {
  clarao.t++; let W = vista.r - vista.l, H = vista.b - vista.t, T = tempestade;
  if (T && ++T.t < T.dura) {
    if (--T.nuvem <= 0 && nuvens.length < 130) {
      T.nuvem = 27 * (2 / opcoes.velocidade) * limite(1000 / W, 0.12, 1.6) * (ritmo.media > 27 ? 1.7 : 1);      // num aparelho lento, menos nuvens
      let i = Math.floor(Math.random() * formas.length), alta = Math.random() < 0.58, e = alta ? 1.45 : 1; nuvens.push({ f: formas[i], arte: arteDe(i, e), alta: alta, e: e, v: alta ? 1.8 : 0.7, vira: Math.random() < 0.5 ? -1 : 1, x: cam.x + entre(-0.5, 0.5) * (W + 700), y: vista.t - formas[i].h * e / 2, densa: 1.7, passa: true });
    }
    if (--T.luz <= 0) {                   // um clarão duplo, no máximo a cada três segundos: piscar mais do que isso pode fazer mal a quem é sensível à luz
      T.luz = entre(190, 330) * (vezes.tempestade > 1 ? 1.6 : 1); piscarCeu(1);
      palco.playSound({ wave: "noise", from: 700, to: 35, time: 1.7, volume: opcoes.claroes ? 0.24 : 0.12 });
    }
    if (vezes.tempestade > 1 && --T.raio <= 0 && T.t < T.dura - 60) { T.raio = entre(75, 135); novaFaisca(); }
  } else if (T) tempestade = null;
  faiscas = faiscas.filter(function (f) {
    f.t++; f.dy += opcoes.velocidade * 0.6;
    if (f.t === 1) palco.playSound({ wave: "sawtooth", from: 90, to: 900, time: CARGA / 60, volume: 0.025, sustain: true });
    if (f.t === CARGA) { palco.playSound({ wave: "noise", from: 9000, to: 120, time: 0.45, volume: 0.22 }); palco.playSound({ wave: "square", from: 170, to: 40, time: 0.25, volume: 0.07 }); if (clarao.t > 90) piscarCeu(0.3); }
    return f.t < CARGA + 34;
  });
}
const CARGA = 75;                         // quadros de aviso antes da descarga
function novaFaisca() {                   // um raio com ramificações, como raízes, de um ponto a outro das nuvens
  let W = Math.min(1500, vista.r - vista.l), H = vista.b - vista.t, a = entre(-0.9, 0.9) + (Math.random() < 0.5 ? Math.PI : 0), comp = limite(W * entre(0.5, 0.8), 260, 900);
  let cx = cam.x + entre(-0.3, 0.3) * W, cy = (vista.t + vista.b) / 2 + entre(-0.28, 0.22) * Math.min(H, 900), f = { t: 0, dy: 0, traco: [], fim: 0 };
  (function ramo(x, y, a, comp, larg, desde, nivel) {
    let n = Math.max(3, Math.round(comp / 34)), passo = comp / n, desvio = 0;
    for (let i = 0; i < n; i++) {
      desvio = desvio * 0.55 + entre(-0.75, 0.75); let b = a + desvio, X = x + Math.cos(b) * passo, Y = y + Math.sin(b) * passo, l = larg * (1 - 0.55 * i / n);
      f.traco.push([x, y, X, Y, l, desde + i * passo]); f.fim = Math.max(f.fim, desde + (i + 1) * passo); x = X; y = Y;
      if (nivel < 3 && i > 0 && Math.random() < (nivel ? 0.24 : 0.42)) ramo(x, y, a + entre(0.4, 1) * (Math.random() < 0.5 ? -1 : 1), (comp - i * passo) * entre(0.35, 0.7), l * 0.62, desde + (i + 1) * passo, nivel + 1);
    }
    if (!nivel) f.ponta = [x, y];
  })(cx - Math.cos(a) * comp / 2, cy - Math.sin(a) * comp / 2, a, comp, 7, 0, 0);
  f.raiz = [f.traco[0][0], f.traco[0][1]]; f.cx = cx; f.raio = comp * 1.2; faiscas.push(f);
}
function naFaisca(x, y, r) {              // o ponto está sobre um raio que está descarregando?
  return faiscas.some(function (f) {
    if (f.t < CARGA || f.t > CARGA + 16 || Math.abs(dist(x, f.cx)) > f.raio) return false;
    let X = f.cx + dist(x, f.cx), Y = y - f.dy;
    return f.traco.some(function (s) { let dx = s[2] - s[0], dy = s[3] - s[1], k = limite(((X - s[0]) * dx + (Y - s[1]) * dy) / (dx * dx + dy * dy), 0, 1); return Math.hypot(X - s[0] - dx * k, Y - s[1] - dy * k) < r + s[4]; });
  });
}
function desenharFaisca(ctx, f) {
  copias(f.cx, f.raio, function (x) {
    ctx.save(); ctx.translate(x - f.cx, f.dy); ctx.lineCap = "round"; ctx.lineJoin = "round";
    let risca = function (cor, alfa, larg, ate) { ctx.strokeStyle = cor; ctx.globalAlpha = alfa; [[4.4, 9], [2.6, 4.4], [0, 2.6]].forEach(function (g) { ctx.beginPath(); let soma = 0, n = 0; f.traco.forEach(function (s) { if (s[4] < g[0] || s[4] >= g[1] || s[5] > ate) return; ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); soma += s[4]; n++; }); if (n) { ctx.lineWidth = larg(soma / n); ctx.stroke(); } }); };
    if (f.t < CARGA) {                    // o anúncio: o caminho se desenha, fino e trêmulo, e as duas pontas se carregam
      let u = f.t / CARGA; risca(COR.raio, 0.35 + 0.45 * (Math.floor(f.t / 4) % 2), function () { return 1.6; }, f.fim * u * 1.15);
      ctx.fillStyle = COR.raio; ctx.globalAlpha = 0.9; [f.raiz, f.ponta].forEach(function (p) { quadrado(ctx, p[0], p[1], 4 + 13 * u + (f.t % 6 < 3 ? 3 : 0), f.t * 0.12); });
    } else {
      let u = (f.t - CARGA) / 34, k = f.t % 5 < 3 ? 1 : 0.7; if (u < 0.5) { risca(COR.raio, 0.3, function (l) { return l * 4.6 + 8; }, 1e9); risca(COR.raio, 1, function (l) { return (l * 2.1 + 2) * k; }, 1e9); risca("#fff", 1, function (l) { return Math.max(1.2, l * 0.95) * k; }, 1e9); }
      else risca(COR.raio, 1.6 * (1 - u), function (l) { return l * 0.8; }, 1e9);
    }
    ctx.restore();
  });
}
function forcaDoClarao() {                // dois lampejos: um cheio, uma pausa, outro que se apaga devagar
  let t = clarao.t, f = t < 9 ? 1 : t < 16 ? 1 - (t - 9) / 7 : t < 21 ? 0 : t < 29 ? 1 : t < 62 ? 1 - (t - 29) / 33 : 0; return f * clarao.forca;
}

// ======================================================================== SOMBRAS
// A luz fica acima e à esquerda da tela: quanto mais longe dela, mais a sombra se afasta de quem a projeta.
// Por isso a sombra anda mais do que a nave. Sobre um planalto ou uma serra, o chão está mais perto, e ela encurta.
let cam = newAstrObj();                   // o ponto que a tela acompanha
function atualizarSombra(o) {
  let h = 1 - 0.2 * altura(o.x + 20, o.y + 35), ar = o.ar === undefined ? 1 : o.ar;
  o.chao = o.chao === undefined ? h : o.chao + (h - o.chao) * 0.12;
  o.sx = (20 + 95 * Math.tanh(dist(o.x, cam.x) / 420)) * o.chao * ar;
  o.sy = (44 + 34 * Math.tanh((o.y + 40) / 300)) * o.chao * ar;
}

// ======================================================================== A NAVE E OS DRONES
// Os seus desenhos, com o (0, 0) no centro. Cada peça tem os mesmos pontos na versão reta e na virada: o desenho
// passa aos poucos de uma para a outra. Virando para a direita, é o espelho.
const NAVE = {
  reta: [[-13, 62, -41, 38.4, -23.2, 38.4, -13, -30], [23.2, 38.4, 41, 38.4, 13, 62, 13, -30], [8, 44, -8, 44, -8, -62, 8, -62], [-27, 35, -54.9, 35, -63, 14.7, -23, 5], [63, 14.7, 54.9, 35, 27, 35, 23, 5]],
  virada: [[-8, 62, -36, 38.4, -18.2, 38.4, -8, -30], [20.2, 38.4, 38, 38.4, 10, 62, 10, -30], [8, 44, -8, 44, -8, -62, 8, -62], [-17.7, 35, -44.9, 35, -44.9, 24, -13.2, 5.1], [59, 14.5, 64, 35, 21, 35, 17, 5]]
};
const SOMBRA_NAVE = {
  reta: [[5.5, -21, 9.3, 3.1, 38.5, 9.4, 32.5, 23, 12.4, 23, 12.7, 25, 25.3, 25, 5.5, 41, 5.5, 29, -5.5, 29, -5.5, 41, -25.3, 25, -12.7, 25, -12.4, 23, -32.5, 23, -38.5, 9.4, -9.3, 3.1, -5.5, -21, -5.5, -42, 5.5, -42]],
  virada: [[4.8, -16.1, 7.5, 3.4, 31.2, 9.3, 34.1, 22.8, 10.1, 22.8, 10.4, 25, 21, 25, 4.3, 40.6, 4.3, 28.7, -4.8, 28.7, -4.8, 40.6, -21.6, 25, -10.9, 25, -10.6, 22.8, -26.9, 22.8, -26.9, 15.6, -7.9, 3.2, -4.8, -20, -4.8, -41, 4.8, -41]]
};
const DRONE = {
  reta: [[-2, 13.1, -11, 25, -24, 13.1, -2, -25], [24, 13.1, 11, 25, 2, 13.1, 2, -25]],
  virada: [[0, 13.9, -6.1, 25, -15.6, 13.1, -0.3, -24], [21.4, 13.1, 8.4, 25, 0, 13.9, 0.2, -24]]
};
const SOMBRA_DRONE = { reta: [[16.2, 8.7, 6.6, 16.5, 0, 8.7, -6.6, 16.5, -16.2, 8.7, 0, -16.5]], virada: [[14, 7.6, 5.7, 14.5, 0, 7.6, -3.3, 14.5, -8, 7.6, 0, -14.5]] };

function desenhar(ctx, D, cor, x, y, esc, virar, giro) {     // virar: de -1 (esquerda) a 1 (direita)
  let q = Math.abs(virar), e = virar > 0 ? -1 : 1, c = Math.cos(giro || 0) * esc, s = Math.sin(giro || 0) * esc;
  ctx.fillStyle = cor; ctx.beginPath();
  D.reta.forEach(function (p, i) {
    let v = D.virada[i];
    for (let j = 0; j < p.length; j += 2) {
      let a = (p[j] + (v[j] - p[j]) * q) * e, b = p[j + 1] + (v[j + 1] - p[j + 1]) * q;
      let X = x + a * c - b * s, Y = y + a * s + b * c;
      if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
    }
    ctx.closePath();
  });
  ctx.fill();
}

const noCanvas = !!document.getElementById("viewport");
let nave = { x: 0, y: 90, vx: 0, vy: 0, virar: 0, piscar: 0, recarga: 0, viva: false }, rastro = [];
let drones = [], caindo = [];
// onde fica cada drone, conforme quantos são (posições dos seus desenhos)
const TRAS = [0, 169], E1 = [-87, 102], D1 = [87, 102], E2 = [-147, 169], D2 = [147, 169];
const FORMACAO = [[], [TRAS], [E1, D1], [TRAS, E1, D1], [E1, D1, E2, D2], [TRAS, E1, D1, E2, D2]];

function novoDrone(x, y) {
  if (drones.length >= 5) return false;
  drones.push({ x: x, y: y, vx: 0, vy: 0, virar: 0, puxa: entre(0.06, 0.1), freio: entre(0.72, 0.8), atraso: Math.floor(entre(0, 6)), fase: entre(0, 6), ritmo: entre(0.02, 0.045), lugar: TRAS });
  arrumar(); return true;
}
function arrumar() {                      // cada lugar da formação fica com o drone mais próximo
  let livres = drones.slice();
  FORMACAO[drones.length].forEach(function (l) {
    livres.sort(function (a, b) { return Math.hypot(a.x - nave.x - l[0] * ESC, a.y - nave.y - l[1] * ESC) - Math.hypot(b.x - nave.x - l[0] * ESC, b.y - nave.y - l[1] * ESC); });
    livres.shift().lugar = l;
  });
}
let baixo = 150;                          // até onde a nave desce: quase a borda de baixo da tela
function cobertura() {                    // no Canvas, desconta a barra de comando e, numa tela estreita, também os controles
  if (!noCanvas) return 0;
  let v = document.getElementById("viewport");
  return (v.clientWidth < 760 ? 200 : 40) * (vista.b - vista.t) / v.clientHeight;
}
function moverEsquadra() {
  let k = mundo.keyMatrix, ax = (k.d ? 1 : 0) - (k.a ? 1 : 0), ay = (k.s ? 1 : 0) - (k.w ? 1 : 0);
  if (!nave.viva || estado !== "jogando") ax = ay = 0;
  if (ax && ay) { ax *= 0.75; ay *= 0.75; }
  nave.vx += (ax * 7.5 - nave.vx) * 0.13; nave.vy += (ay * 5.5 - nave.vy) * 0.16;
  nave.x += nave.vx; let folga = drones.length ? 112 : 52;    // com a esquadra, sobra lugar para quem vem atrás
  baixo += (limite(vista.b - folga - cobertura(), 90, 560) - baixo) * 0.08;
  nave.y = limite(nave.y + nave.vy, -270, baixo);
  nave.virar += (limite(nave.vx / 6, -1, 1) - nave.virar) * 0.2;
  if (nave.piscar > 0) nave.piscar--;
  rastro.unshift([nave.x, nave.y]); if (rastro.length > 16) rastro.pop();
  drones.forEach(function (d) {           // uma mola para cada um, com força, freio e atraso próprios
    let p = rastro[Math.min(d.atraso, rastro.length - 1)], f = tempo * d.ritmo + d.fase;
    d.vx = (d.vx + (p[0] + d.lugar[0] * ESC + Math.sin(f) * 5 - d.x) * d.puxa) * d.freio;
    d.vy = (d.vy + (p[1] + d.lugar[1] * ESC + Math.cos(f * 1.3) * 4 - d.y) * d.puxa) * d.freio;
    d.x += d.vx; d.y += d.vy; d.virar += (limite(d.vx / 5, -1, 1) - d.virar) * 0.16;
    atualizarSombra(d);
  });
  atualizarSombra(nave);
  caindo.slice().forEach(function (d) {   // drones abatidos: giram, encolhem e batem no chão
    d.t++; d.ar = 1 - d.t / d.dura; d.x += d.vx; d.y += d.vy; d.vx *= 0.985; d.vy += 0.03; d.giro += d.roda;
    atualizarSombra(d);
    if (d.t % 5 === 0) fumacinha(d.x, d.y);
    if (d.t >= d.dura) { caindo.splice(caindo.indexOf(d), 1); marcar(d.x, d.y, 15); explodir(d.x, d.y, 0.8, true); }
  });
}
function derrubarEsquadra() {
  drones.forEach(function (d, i) {
    let a = Math.atan2(d.lugar[1], d.lugar[0]) + entre(-0.5, 0.5), v = entre(3, 5.5);
    caindo.push({ x: d.x, y: d.y, vx: Math.cos(a) * v + nave.vx * 0.3, vy: Math.sin(a) * v - entre(0, 3), giro: 0, roda: entre(0.08, 0.2) * (Math.random() < 0.5 ? -1 : 1), t: 0, dura: 45 + i * 11 + Math.floor(entre(0, 12)), virar: d.virar, chao: d.chao });
  });
  drones = [];
}

// ======================================================================== TIROS
let tiros = [], balas = [], raios = [];
function atirar() {
  let n = drones.length, longo = n % 2 === 1;                 // com um drone atrás, a nave dá o tiro longo e perfurante
  let novo = function (x, y, tipo) { tiros.push(tipo === "longo" ? { x: x, y: y, v: 21, comp: 105, meia: 5, dano: 2, fura: true, feitos: [] } : tipo === "fraco" ? { x: x, y: y, v: 13, comp: 12, meia: 3, dano: 0.5 } : { x: x, y: y, v: 16, comp: 24, meia: 4, dano: 1 }); };
  novo(nave.x, nave.y - 34, longo ? "longo" : "normal");
  drones.forEach(function (d) {
    if (d.lugar !== TRAS) novo(d.x, d.y - 14, longo ? "fraco" : "normal");
  });
  nave.recarga = longo ? 13 : 9;
  palco.playSound("shot", longo ? { from: 520, to: 90, time: 0.2, volume: 0.07 } : { volume: 0.045 });
}
function saida(r) {                       // de onde sai o raio, em que direção, com que largura e até onde vai
  let q = r.braco === undefined ? { x: r.e.x, y: r.e.y + r.e.tam * 0.52, a: Math.PI / 2 } : ponta(r.e, r.braco, 106);
  q.w = r.meia * limite((r.dura || 80) - r.t, 0, 8) / 8; q.longe = r.braco === undefined ? Math.max(vista.b, 800) - q.y + 60 : 2300; return q;
}
function faixaDoRaio(ctx, q, x, y, m) { ctx.save(); ctx.translate(x, y); ctx.rotate(q.a - Math.PI / 2); ctx.fillRect(-m, 0, 2 * m, q.longe); ctx.restore(); }
function bala(x, y, vx, vy) { balas.push({ x: x, y: y, vx: vx, vy: vy, t: 0 }); }
function mirar(e, v, desvio) {
  if (estado !== "jogando" || !nave.viva) return;
  let dx = dist(nave.x, e.x), dy = nave.y - e.y; if (Math.hypot(dx, dy) > 760 || Math.hypot(dx, dy) < 90) return;
  let a = Math.atan2(dy, dx) + (desvio || 0); bala(e.x, e.y, Math.cos(a) * v, Math.sin(a) * v);
}

// ======================================================================== INIMIGOS
// Os seus desenhos, cada um com o ponto em torno do qual ele gira, o tamanho do contato (em pixels
// do desenho) e um ajuste de escala.
const FIGURAS = {
  pequeno: { cx: 21.17, cy: 22.16, tam: 38, esc: 1, d: "M42.6621 28.999L38.043 37L4.61816 36.999L0 28.999L16.7432 0H25.9189L42.6621 28.999ZM8 27C6.34315 27 5 28.3431 5 30C5 31.6569 6.34315 33 8 33C9.65685 33 11 31.6569 11 30C11 28.3431 9.65685 27 8 27ZM34 27C32.3431 27 31 28.3431 31 30C31 31.6569 32.3431 33 34 33C35.6569 33 37 31.6569 37 30C37 28.3431 35.6569 27 34 27ZM21.1738 13.7881C16.5506 13.7881 12.8027 17.536 12.8027 22.1592C12.803 26.7822 16.5508 30.5293 21.1738 30.5293C25.7969 30.5293 29.5447 26.7822 29.5449 22.1592C29.5449 17.536 25.797 13.7881 21.1738 13.7881ZM21 16C24.3137 16 27 18.6863 27 22C27 25.3137 24.3137 28 21 28C17.6863 28 15 25.3137 15 22C15 18.6863 17.6863 16 21 16ZM21 4C19.3431 4 18 5.34315 18 7C18 8.65685 19.3431 10 21 10C22.6569 10 24 8.65685 24 7C24 5.34315 22.6569 4 21 4Z" },
  grande: { cx: 37, cy: 37, tam: 74, esc: 1.3, d: "M37 74H23.5L15.5 69H37V74ZM51.0586 74H38.5V69H58.5L51.0586 74ZM67.5 68H5.5V6H67.5V68ZM14.2891 38L17.9092 56.8252L24 56.8223L24.002 60.0703L18.5342 60.0732L19.0508 62.7588L33.0566 60.0645L25.0146 60.0693L25.0127 56.8213L34.125 56.8164L37.9619 59.1211L57.748 55.3164L57.7441 49.0068L61.1191 49.0049L61.1221 54.667L62.2588 54.4492L61.0234 48.0303L57.7451 48.0322L57.7393 39.2617L58.5566 38H55.4395C55.2973 39.7719 54.9041 41.4726 54.2979 43.0684L51.7061 41.9971L50.9424 43.8457L53.4883 44.8975C52.7002 46.4417 51.7006 47.8596 50.5293 49.1152L48.667 47.2529L47.2529 48.667L49.0889 50.5029C47.8108 51.6073 46.3797 52.5383 44.832 53.2627L43.8652 50.9326L42.0186 51.6992L42.9785 54.0117C41.4038 54.5492 39.7337 54.8793 38 54.9717V52.5H36V54.9717C34.2753 54.8798 32.6134 54.553 31.0459 54.0205L32.0029 51.7061L30.1543 50.9424L29.1895 53.2734C27.6332 52.5476 26.1944 51.6127 24.9102 50.5029L26.7471 48.667L25.333 47.2529L23.4697 49.1152C22.3044 47.8659 21.3086 46.4561 20.5225 44.9209L23.0674 43.8652L22.3008 42.0176L19.71 43.0918C19.0987 41.4894 18.7034 39.7804 18.5605 38H14.2891ZM5 58.5L0 51.0586V38.5H5V58.5ZM74 50.5L69 58.5V37H74V50.5ZM27.6914 43.25C29.7816 46.1276 33.1713 48 37 48C40.8287 48 44.2184 46.1276 46.3086 43.25H27.6914ZM35.8096 25.0605C30.0176 25.6562 25.5 30.5507 25.5 36.5C25.5 38.17 25.8588 39.7555 26.499 41.1875L35.8096 25.0605ZM47.5 41.1875C48.1403 39.7554 48.5 38.1701 48.5 36.5C48.5 30.5503 43.9819 25.6557 38.1895 25.0605L47.5 41.1875ZM5 37H0V23.5L5 15.5V37ZM43.3369 13.2812L47.9346 13.2793L47.9365 16.5283L38.8242 16.5342L35.8184 14.7275L15.876 18.5625L15.8809 24.9922L12.5059 24.9941L12.501 19.2119L10.7412 19.5508L12.5068 28.7354L12.5059 25.9688L15.8809 25.9668L15.8867 34.7373L15.0674 36H18.5068C18.5548 34.1911 18.8631 32.4473 19.3945 30.8037L22.2939 32.0029L23.0576 30.1543L20.1113 28.9365C20.852 27.2852 21.8278 25.7622 22.9961 24.4102L25.333 26.7471L26.7471 25.333L24.3838 22.9697C25.6983 21.7435 27.1915 20.7066 28.8203 19.9023L30.1348 23.0674L31.9814 22.3008L30.6592 19.1152C32.3391 18.5024 34.1328 18.1268 36 18.0273V21.5H38V18.0273C39.8575 18.1263 41.6421 18.4992 43.3145 19.1064L41.9971 22.2939L43.8457 23.0576L45.1543 19.8906C46.7926 20.6965 48.2941 21.7374 49.6152 22.9697L47.2529 25.333L48.667 26.7471L51.0029 24.4102C52.1655 25.7555 53.1376 27.2701 53.877 28.9121L50.9326 30.1348L51.6992 31.9814L54.5967 30.7783C55.1331 32.4293 55.4449 34.1818 55.4932 36H58.71L54.9648 16.5234L48.9492 16.5273L48.9473 13.2793L54.3398 13.2754L53.9492 11.2412L43.3369 13.2812ZM74 22.9414V35.5H69V15.5L74 22.9414ZM35.5 5H15.5L22.9414 0H35.5V5ZM58.5 5H37V0H50.5L58.5 5Z" },
  master: { cx: 53.3, cy: 49.5, tam: 100, esc: 1, d: "M58.5117 61.8408L74.7676 91.1152L70.0488 98.9844L36.5674 98.4268L32.082 90.3496L49.2754 61.6865L58.5117 61.8408ZM68.1182 88.5928C66.6973 87.7406 64.8551 88.2012 64.0029 89.6221C63.1508 91.0428 63.6116 92.885 65.0322 93.7373C66.4531 94.5895 68.2962 94.1289 69.1484 92.708C70.0005 91.2872 69.539 89.445 68.1182 88.5928ZM41.708 87.9102C40.2871 87.0579 38.444 87.5196 37.5918 88.9404C36.7399 90.3611 37.2006 92.2034 38.6211 93.0557C40.0419 93.9079 41.8851 93.4472 42.7373 92.0264C43.5895 90.6055 43.1288 88.7624 41.708 87.9102ZM57.792 76.3379C53.8273 73.9602 48.6855 75.2473 46.3076 79.2119C43.93 83.1765 45.2164 88.3173 49.1807 90.6953C53.1454 93.0731 58.2871 91.7869 60.665 87.8223C63.0427 83.8576 61.7565 78.7159 57.792 76.3379ZM38.0439 52.4932L42.6621 60.4932L25.9189 89.4922H16.7432L0 60.4932L4.61914 52.4922L38.0439 52.4932ZM54 77.4922C57.3137 77.4922 60 80.1785 60 83.4922C60 86.8059 57.3137 89.4922 54 89.4922C50.6863 89.4922 48 86.8059 48 83.4922C48 80.1785 50.6863 77.4922 54 77.4922ZM102.044 52.4932L106.662 60.4932L89.9189 89.4922H80.7432L64 60.4932L68.6191 52.4922L102.044 52.4932ZM21.6621 79.4922C20.0053 79.4922 18.6621 80.8353 18.6621 82.4922C18.6621 84.149 20.0053 85.4922 21.6621 85.4922C23.319 85.4922 24.6621 84.149 24.6621 82.4922C24.6621 80.8353 23.319 79.4922 21.6621 79.4922ZM85.6621 79.4922C84.0053 79.4922 82.6621 80.8353 82.6621 82.4922C82.6621 84.149 84.0053 85.4922 85.6621 85.4922C87.319 85.4922 88.6621 84.149 88.6621 82.4922C88.6621 80.8353 87.319 79.4922 85.6621 79.4922ZM21.4883 58.9629C16.8652 58.9629 13.1174 62.71 13.1172 67.333C13.1172 71.9562 16.8651 75.7041 21.4883 75.7041C26.1115 75.7041 29.8594 71.9562 29.8594 67.333C29.8591 62.71 26.1113 58.9629 21.4883 58.9629ZM85.4883 58.9629C80.8652 58.9629 77.1174 62.71 77.1172 67.333C77.1172 71.9562 80.8651 75.7041 85.4883 75.7041C90.1115 75.7041 93.8594 71.9562 93.8594 67.333C93.8591 62.71 90.1113 58.9629 85.4883 58.9629ZM21 61.4922C24.3137 61.4922 27 64.1785 27 67.4922C27 70.8059 24.3137 73.4922 21 73.4922C17.6863 73.4922 15 70.8059 15 67.4922C15 64.1785 17.6863 61.4922 21 61.4922ZM85 61.4922C88.3137 61.4922 91 64.1785 91 67.4922C91 70.8059 88.3137 73.4922 85 73.4922C81.6863 73.4922 79 70.8059 79 67.4922C79 64.1785 81.6863 61.4922 85 61.4922ZM55.0811 65.6133C53.6602 64.7611 51.817 65.2227 50.9648 66.6436C50.113 68.0644 50.5744 69.9067 51.9951 70.7588C53.4159 71.6109 55.2581 71.1501 56.1104 69.7295C56.9626 68.3086 56.5019 66.4655 55.0811 65.6133ZM8.66211 56.4922C7.00526 56.4922 5.66211 57.8353 5.66211 59.4922C5.66211 61.149 7.00526 62.4922 8.66211 62.4922C10.319 62.4922 11.6621 61.149 11.6621 59.4922C11.6621 57.8353 10.319 56.4922 8.66211 56.4922ZM34.6621 56.4922C33.0053 56.4922 31.6621 57.8353 31.6621 59.4922C31.6621 61.149 33.0053 62.4922 34.6621 62.4922C36.319 62.4922 37.6621 61.149 37.6621 59.4922C37.6621 57.8353 36.319 56.4922 34.6621 56.4922ZM72.6621 56.4922C71.0053 56.4922 69.6621 57.8353 69.6621 59.4922C69.6621 61.149 71.0053 62.4922 72.6621 62.4922C74.319 62.4922 75.6621 61.149 75.6621 59.4922C75.6621 57.8353 74.319 56.4922 72.6621 56.4922ZM98.6621 56.4922C97.0053 56.4922 95.6621 57.8353 95.6621 59.4922C95.6621 61.149 97.0053 62.4922 98.6621 62.4922C100.319 62.4922 101.662 61.149 101.662 59.4922C101.662 57.8353 100.319 56.4922 98.6621 56.4922ZM53 43.4922C56.3137 43.4922 59 46.1785 59 49.4922C59 52.8059 56.3137 55.4922 53 55.4922C49.6863 55.4922 47 52.8059 47 49.4922C47 46.1785 49.6863 43.4922 53 43.4922ZM42.6621 38.4912L38.043 46.4922L4.61816 46.4912L0 38.4912L16.7432 9.49219H25.9189L42.6621 38.4912ZM106.662 38.4912L102.043 46.4922L68.6182 46.4912L64 38.4912L80.7432 9.49219H89.9189L106.662 38.4912ZM8 36.4922C6.34315 36.4922 5 37.8353 5 39.4922C5 41.149 6.34315 42.4922 8 42.4922C9.65685 42.4922 11 41.149 11 39.4922C11 37.8353 9.65685 36.4922 8 36.4922ZM34 36.4922C32.3431 36.4922 31 37.8353 31 39.4922C31 41.149 32.3431 42.4922 34 42.4922C35.6569 42.4922 37 41.149 37 39.4922C37 37.8353 35.6569 36.4922 34 36.4922ZM72 36.4922C70.3431 36.4922 69 37.8353 69 39.4922C69 41.149 70.3431 42.4922 72 42.4922C73.6569 42.4922 75 41.149 75 39.4922C75 37.8353 73.6569 36.4922 72 36.4922ZM98 36.4922C96.3431 36.4922 95 37.8353 95 39.4922C95 41.149 96.3431 42.4922 98 42.4922C99.6569 42.4922 101 41.149 101 39.4922C101 37.8353 99.6569 36.4922 98 36.4922ZM21.1738 23.2803C16.5506 23.2803 12.8027 27.0282 12.8027 31.6514C12.803 36.2743 16.5508 40.0215 21.1738 40.0215C25.7969 40.0215 29.5447 36.2744 29.5449 31.6514C29.5449 27.0282 25.797 23.2803 21.1738 23.2803ZM85.1738 23.2803C80.5507 23.2803 76.8027 27.0282 76.8027 31.6514C76.803 36.2743 80.5508 40.0215 85.1738 40.0215C89.7969 40.0215 93.5447 36.2744 93.5449 31.6514C93.5449 27.0282 89.797 23.2803 85.1738 23.2803ZM21 25.4922C24.3137 25.4922 27 28.1785 27 31.4922C27 34.8059 24.3137 37.4922 21 37.4922C17.6863 37.4922 15 34.8059 15 31.4922C15 28.1785 17.6863 25.4922 21 25.4922ZM85 25.4922C88.3137 25.4922 91 28.1785 91 31.4922C91 34.8059 88.3137 37.4922 85 37.4922C81.6863 37.4922 79 34.8059 79 31.4922C79 28.1785 81.6863 25.4922 85 25.4922ZM70.0947 0.557617L74.5801 8.63477L57.3867 37.2979L48.1504 37.1436L31.8945 7.86914L36.6133 0L70.0947 0.557617ZM54.667 28.2256C53.2462 27.3735 51.404 27.8342 50.5518 29.2549C49.6995 30.6758 50.1602 32.5189 51.5811 33.3711C53.0019 34.2232 54.8451 33.7617 55.6973 32.3408C56.5491 30.92 56.0877 29.0777 54.667 28.2256ZM57.4814 8.28906C53.5167 5.91124 48.375 7.19744 45.9971 11.1621C43.6194 15.1267 44.9056 20.2685 48.8701 22.6465C52.8348 25.0242 57.9766 23.737 60.3545 19.7725C62.7321 15.8079 61.4457 10.6671 57.4814 8.28906ZM53 9.49219C56.3137 9.49219 59 12.1785 59 15.4922C59 18.8059 56.3137 21.4922 53 21.4922C49.6863 21.4922 47 18.8059 47 15.4922C47 12.1785 49.6863 9.49219 53 9.49219ZM21 13.4922C19.3431 13.4922 18 14.8353 18 16.4922C18 18.149 19.3431 19.4922 21 19.4922C22.6569 19.4922 24 18.149 24 16.4922C24 14.8353 22.6569 13.4922 21 13.4922ZM85 13.4922C83.3431 13.4922 82 14.8353 82 16.4922C82 18.149 83.3431 19.4922 85 19.4922C86.6569 19.4922 88 18.149 88 16.4922C88 14.8353 86.6569 13.4922 85 13.4922ZM68.041 5.92871C66.6202 5.07651 64.777 5.53719 63.9248 6.95801C63.0726 8.37885 63.5333 10.222 64.9541 11.0742C66.375 11.9264 68.2181 11.4648 69.0703 10.0439C69.9222 8.62325 69.4615 6.78099 68.041 5.92871ZM41.6299 5.24707C40.209 4.39485 38.3659 4.85549 37.5137 6.27637C36.6616 7.69722 37.1231 9.54039 38.5439 10.3926C39.9648 11.2444 41.8071 10.783 42.6592 9.3623C43.5113 7.94154 43.0505 6.09937 41.6299 5.24707Z" },
  // o behemoth tem duas peças: "d" é o core, que segue o giro do inimigo, e "asas" tem um giro próprio
  behemoth: { cx: 97.8, cy: 110.9, tam: 120, esc: 1.4, d: "M85.5 152L77.3 156.7C69.3 153.1 62.4 147.4 57.3 140.3L73.4 131L85.5 152ZM138.7 140.3C133.6 147.4 126.7 153.1 118.7 156.7L110.5 152L122.6 131L138.7 140.3ZM134.2 99.1L105.2 149.3H89.3L60.3 99.1L68.3 85.2H126.2L134.2 99.1ZM97.8 132C95 132 92.6 134.3 92.6 137.2C92.6 140 95 142.4 97.8 142.4C100.7 142.4 103 140 103 137.2C103 134.3 100.7 132 97.8 132ZM69 123.5L52.8 132.9C49.6 126.3 47.7 118.8 47.7 110.9C47.7 109.8 47.8 108.8 47.8 107.8L56.9 102.5L69 123.5ZM148.2 107.8C148.2 108.8 148.3 109.8 148.3 110.9C148.3 118.8 146.4 126.3 143.2 132.9L127 123.5L139.1 102.5L148.2 107.8ZM97.5 96.4C89.5 96.4 83 102.9 83 110.9C83 118.9 89.5 125.4 97.5 125.4C105.5 125.4 112 118.9 112 110.9C112 102.9 105.5 96.4 97.5 96.4ZM97.8 106C100.7 106 103 108.3 103 111.2C103 114.1 100.7 116.4 97.8 116.4C95 116.4 92.6 114.1 92.6 111.2C92.6 108.3 95 106 97.8 106ZM75.3 92.2C72.5 92.2 70.1 94.5 70.1 97.4C70.1 100.2 72.5 102.5 75.3 102.5C78.2 102.5 80.5 100.2 80.5 97.4C80.5 94.5 78.2 92.2 75.3 92.2ZM120.3 92.2C117.5 92.2 115.1 94.5 115.1 97.4C115.1 100.2 117.5 102.5 120.3 102.5C123.2 102.5 125.5 100.2 125.5 97.4C125.5 94.5 123.2 92.2 120.3 92.2ZM92.7 80.5H68.9V69.9C75.8 65 83.9 61.8 92.7 60.9V80.5ZM102 60.8C110.7 61.5 118.8 64.4 125.8 69V80.5H102V60.8Z",
    asas: "M45.2 117.2C45.2 117.5 45.3 117.9 45.3 118.2C45.3 118.3 45.3 118.3 45.4 118.4C45.5 119.2 45.6 119.9 45.7 120.6C45.7 120.7 45.7 120.7 45.7 120.8C45.8 121.1 45.9 121.5 45.9 121.8C46 121.9 46 121.9 46 122C46 122.3 46.1 122.7 46.2 123C46.2 123 46.2 123.1 46.2 123.1C46.3 123.4 46.4 123.8 46.5 124.1C46.5 124.2 46.5 124.3 46.5 124.4C46.6 124.7 46.7 124.9 46.8 125.2C46.8 125.3 46.8 125.4 46.8 125.4C46.9 125.7 47 126 47.1 126.3C47.1 126.4 47.1 126.5 47.2 126.6C47.3 126.9 47.4 127.2 47.5 127.5C47.5 127.6 47.5 127.7 47.5 127.7C47.6 128 47.7 128.4 47.9 128.7C47.9 128.7 47.9 128.8 47.9 128.8C48.1 129.5 48.4 130.2 48.7 130.8C48.7 130.9 48.7 130.9 48.7 131C48.8 131.3 49 131.6 49.1 131.8C49.1 131.9 49.2 132 49.2 132.1C49.3 132.4 49.5 132.7 49.6 133C49.6 133 49.6 133.1 49.7 133.1C49.8 133.4 49.9 133.7 50.1 134C50.1 134.1 50.2 134.2 50.2 134.2C50.3 134.5 50.5 134.8 50.6 135.1C50.6 135.1 50.6 135.1 50.7 135.2L38.7 142C40.1 143.7 41.1 145.8 41.5 148L54 140.8C55.3 142.7 56.8 144.6 58.4 146.4C58.4 146.4 58.4 146.4 58.4 146.4C60 148.2 61.7 149.8 63.5 151.3C63.5 151.4 63.5 151.4 63.5 151.4C64.7 152.4 66 153.4 67.2 154.3L27.6 177.2L3.3 170.1L18.9 161C17.4 159.5 16.2 157.6 15.5 155.4L0 164.4L6 139.8L45.2 117.2ZM189.7 139.8L195.7 164.4L184.2 157.8C183.1 159.8 181.6 161.5 179.7 162.7L192.4 170.1L168.1 177.2L128.4 154.3C133.6 150.6 138.1 146 141.7 140.8L158.8 150.7C158.9 148.3 159.5 146.1 160.6 144.1L145 135.2C145.2 134.8 145.3 134.5 145.5 134.2C145.5 134.2 145.5 134.1 145.6 134.1C145.9 133.4 146.2 132.7 146.5 132C146.5 132 146.5 132 146.5 132C147 130.9 147.4 129.9 147.8 128.8C147.8 128.8 147.8 128.7 147.8 128.7C148.1 128 148.3 127.3 148.5 126.5C148.5 126.5 148.5 126.5 148.6 126.4C149.5 123.4 150.1 120.3 150.5 117.2L189.7 139.8ZM71.6 157.1C72.5 157.6 73.5 158.1 74.5 158.6C74.5 158.6 74.6 158.6 74.6 158.6C77.1 159.8 79.6 160.9 82.3 161.7C82.4 161.7 82.4 161.7 82.5 161.7C82.7 161.8 82.9 161.9 83.1 161.9C83.2 161.9 83.2 162 83.2 162C83.5 162 83.8 162.1 84 162.2C84 162.2 84.1 162.2 84.1 162.2C84.3 162.3 84.5 162.3 84.8 162.4C84.8 162.4 84.9 162.4 85 162.4C85.2 162.5 85.4 162.5 85.6 162.6C85.7 162.6 85.7 162.6 85.7 162.6C86.3 162.7 86.8 162.8 87.3 163C87.4 163 87.4 163 87.4 163C87.7 163 87.9 163.1 88.1 163.1C88.2 163.1 88.2 163.1 88.3 163.1C88.9 163.2 89.4 163.3 89.9 163.4C89.9 163.4 90 163.4 90 163.4C90.2 163.5 90.4 163.5 90.6 163.5C90.7 163.5 90.8 163.5 90.9 163.6C91.1 163.6 91.4 163.6 91.6 163.6C91.6 163.6 91.7 163.6 91.7 163.6C92 163.7 92.2 163.7 92.5 163.7C92.5 163.7 92.5 163.7 92.6 163.7C92.8 163.8 93 163.8 93.3 163.8C93.4 163.8 93.4 163.8 93.5 163.8C93.7 163.8 93.9 163.9 94.2 163.9C94.2 163.9 94.3 163.9 94.3 163.9C94.6 163.9 94.9 163.9 95.1 163.9C95.2 163.9 95.2 163.9 95.3 163.9C95.5 163.9 95.7 164 95.9 164C96 164 96.1 164 96.2 164C96.5 164 96.7 164 96.9 164C96.9 164 96.9 164 97 164C97.3 164 97.5 164 97.8 164C98.1 164 98.4 164 98.6 164C98.7 164 98.8 164 98.9 164C99.1 164 99.3 164 99.4 164C99.5 164 99.6 164 99.7 164C99.9 164 100 164 100.2 163.9C100.3 163.9 100.4 163.9 100.5 163.9C100.8 163.9 101 163.9 101.3 163.9C101.3 163.9 101.3 163.9 101.3 163.9C101.6 163.9 101.9 163.8 102.1 163.8C102.2 163.8 102.2 163.8 102.2 163.8C102.4 163.8 102.7 163.8 102.9 163.8C103 163.8 103 163.7 103.1 163.7C103.3 163.7 103.5 163.7 103.7 163.7C103.8 163.7 103.8 163.7 103.9 163.7C104.1 163.6 104.4 163.6 104.7 163.6C104.7 163.6 104.8 163.5 104.8 163.5C105 163.5 105.2 163.5 105.4 163.5C105.5 163.4 105.6 163.4 105.7 163.4C105.9 163.4 106.1 163.4 106.3 163.3C106.4 163.3 106.4 163.3 106.4 163.3C106.9 163.2 107.5 163.1 108 163C108 163 108.1 163 108.1 163C108.3 163 108.5 162.9 108.7 162.9C108.8 162.9 108.9 162.8 109 162.8C109.2 162.8 109.4 162.7 109.6 162.7C109.6 162.7 109.7 162.7 109.7 162.7C110.2 162.5 110.7 162.4 111.2 162.3C111.3 162.3 111.4 162.3 111.4 162.2C111.6 162.2 111.9 162.1 112.1 162.1C112.1 162.1 112.1 162.1 112.1 162.1C112.9 161.8 113.6 161.6 114.4 161.4C114.5 161.3 114.5 161.3 114.6 161.3C114.8 161.2 115 161.2 115.2 161.1C115.2 161.1 115.3 161.1 115.3 161C118.2 160.1 120.9 158.8 123.5 157.4L144.8 170H48.8L71.6 157.1ZM70.6 65.5C69.9 65.9 69.2 66.4 68.6 66.8C68.5 66.8 68.5 66.9 68.4 66.9C66.9 68 65.3 69.1 63.9 70.3C63.9 70.3 63.8 70.3 63.8 70.4L63.6 70.5C63.1 71 62.5 71.5 62 72C62 72 61.9 72 61.9 72C61.7 72.2 61.6 72.3 61.4 72.5C61.4 72.5 61.3 72.6 61.3 72.6C60.1 73.7 59 74.9 58 76.1C57.9 76.1 57.9 76.2 57.8 76.2C57.3 76.8 56.8 77.4 56.4 78C56.3 78.1 56.3 78.1 56.2 78.1C55.9 78.5 55.6 78.9 55.3 79.4C55.3 79.4 55.2 79.5 55.2 79.5C55.1 79.7 55 79.8 54.9 80C54.8 80 54.8 80.1 54.7 80.2C54.6 80.3 54.5 80.4 54.4 80.6C54.4 80.6 54.3 80.7 54.3 80.8C54.1 81 54 81.2 53.9 81.4C53.8 81.5 53.8 81.5 53.8 81.5C53.6 81.7 53.5 81.9 53.4 82.1C53.4 82.1 53.4 82.2 53.3 82.2C53.2 82.4 53.1 82.5 53 82.7C53 82.8 52.9 82.8 52.9 82.9C52.5 83.6 52.1 84.2 51.7 84.9C51.7 85 51.6 85 51.6 85.1C51.4 85.5 51.1 85.9 50.9 86.4C50.8 86.5 50.8 86.6 50.7 86.7C50.7 86.8 50.6 86.9 50.5 87.1C50.5 87.2 50.4 87.2 50.4 87.3C50.2 87.8 50 88.2 49.8 88.7C49.7 88.8 49.7 88.8 49.7 88.9C49.6 89.1 49.5 89.2 49.4 89.4C49.4 89.5 49.4 89.5 49.3 89.6C49.3 89.8 49.2 90 49.1 90.2C49.1 90.2 49 90.3 49 90.3C48.8 90.8 48.6 91.3 48.4 91.7C48.4 91.8 48.4 91.9 48.3 92C48.3 92.2 48.2 92.3 48.2 92.5C48.1 92.6 48.1 92.6 48.1 92.7C48 92.9 47.9 93.1 47.9 93.3C47.8 93.5 47.8 93.6 47.7 93.7C47.7 93.8 47.6 94 47.6 94.1C47.6 94.2 47.5 94.3 47.5 94.4C47.4 94.6 47.4 94.7 47.3 94.9C47.3 95 47.3 95.1 47.3 95.1C47.2 95.2 47.2 95.4 47.1 95.5C47.1 95.7 47 96 46.9 96.2C46.9 96.3 46.9 96.4 46.8 96.5C46.8 96.7 46.8 96.8 46.7 97C46.7 97.1 46.7 97.1 46.6 97.2C46.6 97.4 46.6 97.6 46.5 97.7C46.5 97.8 46.5 97.9 46.4 98C46.4 98.1 46.4 98.3 46.3 98.4C46.3 98.6 46.2 98.8 46.2 99.1C46.2 99.2 46.1 99.3 46.1 99.4C46.1 99.5 46 99.7 46 99.9C46 100 46 100.1 45.9 100.2C45.9 100.3 45.9 100.4 45.9 100.6C45.8 100.7 45.8 100.8 45.8 100.9C45.8 101.1 45.7 101.4 45.7 101.6C45.7 101.7 45.6 101.8 45.6 101.9C45.6 102.1 45.6 102.3 45.5 102.4C45.5 102.5 45.5 102.7 45.5 102.8C45.5 102.9 45.4 103 45.4 103.1C45.4 103.6 45.3 104 45.2 104.5C45.2 104.7 45.2 104.9 45.2 105.1C45.2 105.2 45.1 105.2 45.1 105.3C45.1 105.5 45.1 105.7 45.1 105.8C45.1 105.9 45.1 106.1 45.1 106.2C45 106.7 45 107.2 44.9 107.7C44.9 107.8 44.9 107.9 44.9 108.1C44.9 108.2 44.9 108.3 44.9 108.4C44.9 108.8 44.9 109.3 44.9 109.7C44.8 109.9 44.8 110.2 44.8 110.4C44.8 110.4 44.8 110.5 44.8 110.5L22.2 123.1L70.7 39.3L70.6 65.5ZM172.9 123.1L150.8 110.3C150.8 110.2 150.8 110.2 150.8 110.1C150.8 109.9 150.8 109.7 150.8 109.5C150.8 109.4 150.8 109.3 150.8 109.2C150.8 109 150.8 108.9 150.8 108.7C150.8 108.6 150.8 108.5 150.8 108.4C150.8 108.1 150.8 107.9 150.7 107.7C150.7 107.6 150.7 107.4 150.7 107.3C150.7 107.1 150.7 106.9 150.7 106.8C150.7 106.7 150.7 106.6 150.6 106.5C150.6 106.3 150.6 106.2 150.6 106C150.6 105.9 150.6 105.8 150.6 105.7C150.6 105.5 150.5 105.3 150.5 105.1C150.5 105 150.5 104.8 150.5 104.6C150.4 104.5 150.4 104.3 150.4 104.1C150.4 104 150.4 103.9 150.4 103.8C150.3 103.6 150.3 103.5 150.3 103.3C150.3 103.2 150.3 103.1 150.2 103.1C150.2 102.6 150.1 102 150 101.5C150 101.4 149.9 101.3 149.9 101.2C149.9 101 149.9 100.9 149.8 100.7C149.8 100.6 149.8 100.5 149.8 100.4C149.7 99.9 149.6 99.5 149.5 99C149.4 98.8 149.4 98.7 149.4 98.6C149.3 98.4 149.3 98.3 149.3 98.2C149.2 98.1 149.2 98 149.2 97.8C149.1 97.4 148.9 96.9 148.8 96.4C148.8 96.3 148.7 96.2 148.7 96.1C148.7 95.9 148.6 95.8 148.6 95.7C148.6 95.6 148.5 95.5 148.5 95.3C148.3 94.9 148.2 94.4 148 93.9C148 93.8 148 93.7 147.9 93.6C147.9 93.5 147.8 93.3 147.8 93.2C147.7 93.1 147.7 93 147.7 92.9C147.6 92.7 147.5 92.6 147.5 92.4C147.4 92.3 147.4 92.2 147.4 92.1C147.2 91.7 147 91.2 146.8 90.8C146.8 90.7 146.8 90.6 146.7 90.5C146.6 90.3 146.6 90.1 146.5 90C146.5 89.9 146.4 89.8 146.4 89.8C146.3 89.5 146.2 89.3 146.1 89.1C146.1 89 146.1 89 146 88.9C146 88.8 145.9 88.6 145.8 88.4C145.7 88.3 145.7 88.2 145.7 88.1C145.6 88 145.5 87.8 145.4 87.7C145.4 87.6 145.4 87.5 145.3 87.4C145.1 87 144.9 86.5 144.6 86.1C144.6 86 144.6 86 144.5 85.9C144.2 85.2 143.8 84.6 143.4 83.9C143.3 83.8 143.3 83.7 143.2 83.6C143 83.2 142.7 82.8 142.4 82.4C142.4 82.3 142.3 82.2 142.3 82.2C142.2 82 142.1 81.9 142 81.7C142 81.6 141.9 81.5 141.8 81.5C141.8 81.4 141.7 81.3 141.7 81.2C141.4 80.8 141.1 80.4 140.9 80.1C140.8 79.9 140.6 79.7 140.5 79.6C140.5 79.5 140.4 79.5 140.4 79.4C140.3 79.3 140.2 79.1 140.1 79C140 78.9 139.9 78.8 139.9 78.7C139.6 78.3 139.3 77.9 139 77.6C138.9 77.5 138.9 77.5 138.9 77.4C138.7 77.3 138.6 77.1 138.5 77C138.4 76.9 138.3 76.8 138.2 76.7C138.1 76.5 138 76.4 137.8 76.2C137.8 76.2 137.8 76.2 137.8 76.1C137.6 76 137.5 75.8 137.4 75.7C137.3 75.6 137.2 75.5 137.2 75.5C136.8 75.1 136.5 74.7 136.1 74.4C136.1 74.3 136.1 74.3 136 74.2C135.9 74.1 135.7 74 135.6 73.8C135.5 73.8 135.5 73.7 135.4 73.7C135.1 73.3 134.7 72.9 134.4 72.6C134.3 72.5 134.3 72.5 134.2 72.4C134.1 72.3 133.9 72.2 133.8 72.1C133.7 72 133.7 71.9 133.6 71.9C133.4 71.7 133.3 71.6 133.1 71.4C133.1 71.4 133.1 71.4 133 71.4C132.7 71 132.3 70.7 131.9 70.4C131.8 70.3 131.8 70.3 131.7 70.2C131.5 70.1 131.4 70 131.2 69.8C131.2 69.8 131.1 69.8 131.1 69.7C130.9 69.6 130.7 69.4 130.5 69.3C130.4 69.2 130.4 69.2 130.3 69.1C130.2 69 130 68.9 129.9 68.8C129.8 68.7 129.8 68.7 129.7 68.6C129.3 68.3 128.9 68 128.5 67.8C128.4 67.7 128.3 67.6 128.3 67.6C128.1 67.5 128 67.4 127.8 67.3C127.8 67.3 127.7 67.2 127.6 67.2C127.5 67 127.3 66.9 127.1 66.8C127.1 66.8 127 66.8 127 66.7C126.8 66.6 126.6 66.5 126.4 66.3C126.3 66.3 126.3 66.3 126.2 66.2C126 66.1 125.9 66 125.7 65.9C125.6 65.9 125.6 65.8 125.5 65.8C125.3 65.7 125.2 65.6 125 65.5C124.9 65.4 124.9 65.4 124.8 65.4C124.6 65.2 124.4 65.1 124.2 65C124.2 65 124.1 65 124.1 65L124.5 39.3L172.9 123.1ZM118.8 17.6V62.3C118.8 62.3 118.8 62.3 118.7 62.3C118.4 62.2 118.1 62 117.8 61.9C117.8 61.9 117.8 61.9 117.7 61.9C117.4 61.7 117.1 61.6 116.8 61.5C116.7 61.5 116.7 61.5 116.7 61.5C116.4 61.3 116 61.2 115.7 61.1C115.7 61.1 115.6 61.1 115.6 61.1C115.3 60.9 115 60.8 114.7 60.7C114.6 60.7 114.5 60.7 114.5 60.7C113.4 60.3 112.4 60 111.3 59.7C111.3 59.7 111.3 59.7 111.2 59.7C110.9 59.6 110.5 59.5 110.2 59.4C110.1 59.4 110.1 59.4 110.1 59.4C108.6 59.1 107.1 58.8 105.6 58.6C105.6 58.6 105.5 58.6 105.5 58.5C104 58.3 102.4 58.2 100.9 58.1C100.9 58.1 100.9 58.1 100.8 58.1V45.5C99.7 45.8 98.5 46 97.3 46C96.1 46 95 45.8 93.8 45.5V58.1C93.8 58.1 93.8 58.1 93.8 58.2C93.5 58.2 93.1 58.2 92.8 58.2C92.7 58.2 92.6 58.3 92.6 58.3C92.2 58.3 91.9 58.3 91.5 58.4C91.5 58.4 91.4 58.4 91.4 58.4C91 58.4 90.7 58.5 90.4 58.5C90.3 58.5 90.2 58.5 90.1 58.6C89.8 58.6 89.5 58.7 89.2 58.7C89.1 58.7 89.1 58.7 89 58.7C88.7 58.8 88.4 58.8 88.1 58.9C88 58.9 88 58.9 87.9 58.9C87.6 59 87.2 59.1 86.9 59.1C86.8 59.1 86.8 59.2 86.7 59.2C86.4 59.2 86.1 59.3 85.8 59.4C85.7 59.4 85.6 59.4 85.5 59.4C85.2 59.5 84.9 59.6 84.6 59.7C84.5 59.7 84.5 59.7 84.4 59.7C84.1 59.8 83.8 59.9 83.5 60C83.5 60 83.4 60 83.4 60C83.1 60.1 82.8 60.2 82.4 60.3C82.4 60.3 82.3 60.3 82.2 60.3C81.9 60.4 81.6 60.5 81.3 60.6C81.2 60.7 81.1 60.7 81.1 60.7C80.7 60.8 80.4 60.9 80.1 61C80.1 61 80.1 61.1 80 61.1C79.4 61.3 78.7 61.6 78 61.8C78 61.8 77.9 61.9 77.9 61.9C77.6 62 77.3 62.1 77 62.3C76.9 62.3 76.9 62.3 76.8 62.3C76.5 62.5 76.2 62.6 75.9 62.8C75.9 62.8 75.9 62.8 75.8 62.8V17.6L93.8 0V18.5C95 18.2 96.1 18 97.3 18C98.5 18 99.7 18.2 100.8 18.5V0L118.8 17.6Z" }
};
for (let k in FIGURAS) { FIGURAS[k].caminho = new Path2D(FIGURAS[k].d); if (FIGURAS[k].asas) FIGURAS[k].caminhoAsas = new Path2D(FIGURAS[k].asas); }
// onde estão as seis naves pequenas dentro da master: x, y e giro
const GOMOS = [[-32.1, -17.8, 0], [31.9, -17.8, 0], [-0.1, -34, Math.PI * 1.17], [32.2, 17.8, Math.PI], [-31.8, 17.8, Math.PI], [0.2, 34, Math.PI * 0.17]];
function corDe(e) { return e.bonus ? COR.portador : COR.inimigo; }
function figura(ctx, e, x, y, esc) {
  let F = FIGURAS[e.figura]; ctx.save(); ctx.translate(x, y); ctx.rotate(e.giro); ctx.scale(esc * F.esc, esc * F.esc); ctx.translate(-F.cx, -F.cy); ctx.fill(F.caminho); ctx.restore();
  if (F.caminhoAsas) { ctx.save(); ctx.translate(x, y); ctx.rotate(e.asas); ctx.scale(esc * F.esc, esc * F.esc); ctx.translate(-F.cx, -F.cy); ctx.fill(F.caminhoAsas); ctx.restore(); }
}
function ponta(e, i, raio) {              // um ponto do braço i do behemoth (0, 1 ou 2), a "raio" do centro, em pixels do desenho
  let a = e.asas - Math.PI / 2 + i * Math.PI * 2 / 3, k = raio * FIGURAS.behemoth.esc * ESC_INIMIGO; return { x: e.x + Math.cos(a) * k, y: e.y + Math.sin(a) * k, a: a };
}
function gomo(e, i) { let g = GOMOS[i], c = Math.cos(e.giro) * ESC_INIMIGO, s = Math.sin(e.giro) * ESC_INIMIGO; return [g[0] * c - g[1] * s, g[0] * s + g[1] * c]; }

// Cada tipo é uma coreografia: uma função que move o inimigo a cada quadro. i é o lugar dele no grupo, t o tempo.
let inimigos = [], grupos = 0;
function novoInimigo(o) {
  let f = o.figura || "pequeno", lado = Math.random() < 0.5 ? -1 : 1;
  let e = Object.assign({ figura: f, vx: 0, vy: 0, t: 0, i: 0, fase: 0, tam: FIGURAS[f].tam * FIGURAS[f].esc * ESC_INIMIGO, vida: 1, giro: entre(0, 6), asas: 0, roda: { pequeno: 0.085, grande: 0.022, master: 0.013, behemoth: 0.007 }[f] * lado, valor: 100 }, o);
  inimigos.push(e); return e;
}
function procurar(e, v) { let d = dist(nave.x + (e.desvio || 0), e.x); if (e.busca) e.x += limite(d, -v, v); }

const DANCAS = {
  serpente: function (e) {                // uma fila que desce ondulando
    e.base += e.busca ? limite(dist(nave.x, e.base), -1.6, 1.6) : 0;
    e.y += 3.6; e.x = e.base + Math.sin(e.y / 95) * 130;
    if (e.t % 110 === 40 + e.i * 8) mirar(e, 3.4);
  },
  ve: function (e) {                      // um V que mergulha na direção da nave e se abre para os lados
    if (e.fase === 0) { e.y += 4.6; procurar(e, 1.8); if (e.y > -330) { e.fase = 1; e.t = 0; e.vy = 4.6; } }
    else {
      if (e.t < 42) e.vx += limite(dist(nave.x, e.x) * 0.002, -0.12, 0.12);
      else { e.vx += e.lado * 0.2; e.vy -= 0.13; }
      e.x += e.vx; e.y += e.vy; if (e.t === 36) mirar(e, 3.8);
    }
  },
  laco: function (e) {                    // desce, dá uma volta completa e segue
    if (e.fase === 0) { e.y += 5; procurar(e, 1.5); if (e.y > -230) { e.fase = 1; e.t = 0; } }
    else { let a = Math.PI / 2 + Math.min(e.t, 100) * 0.0628 * e.lado; e.x += Math.cos(a) * 5.2; e.y += Math.sin(a) * 5.2; if (e.t === 50) mirar(e, 3.6); }
  },
  roda: function (e) {                    // um círculo que gira e atira para fora
    e.base += e.busca ? limite(dist(nave.x, e.base), -1.2, 1.2) : 0;
    e.cy += e.cy < -420 ? 4.5 : 2; let a = e.t * 0.035 + e.i * Math.PI / 4, r = 78 + 26 * Math.sin(e.t * 0.03);
    e.x = e.base + Math.cos(a) * r; e.y = e.cy + Math.sin(a) * r;
    if (e.cy > -420 && e.cy < 200 && e.t % 120 === e.i * 15 && Math.abs(dist(nave.x, e.x)) < 900) bala(e.x, e.y, Math.cos(a) * 2.6, Math.sin(a) * 2.6 + 0.8);
  },
  canhao: function (e) {                  // grande e resistente: alinha, avisa e dispara um raio
    if (e.fase === 0) { e.y += 4; procurar(e, 2); if (e.y > -235) { e.fase = 1; e.t = 0; } return; }
    let c = e.t % 190;
    if (e.t > 600) { e.y -= 3.5; return; }
    if (c < 90) e.x += limite(dist(nave.x, e.x), -2.1, 2.1);
    if (c === 100) raios.push({ e: e, t: 0, meia: 11 });
  },
  master: function (e) {                  // seis naves unidas: rajadas em espiral e um raio largo, por cerca de meio minuto
    if (e.fase === 0) { e.y += 3; procurar(e, 1.6); if (e.y > -205) { e.fase = 1; e.t = 0; } return; }
    if (e.t > 1700) { e.y -= 3; return; }
    let c = e.t % 300;
    if (c < 185) e.x += limite(dist(nave.x, e.x) * 0.02, -1.5, 1.5);
    e.y = -205 + Math.sin(e.t * 0.02) * 22;
    if (c > 20 && c < 150 && c % 11 === 0) { let p = gomo(e, (c / 11) % 6 | 0), k = Math.hypot(p[0], p[1]); bala(e.x + p[0], e.y + p[1], p[0] / k * 2.7, p[1] / k * 2.7); }
    if (c === 70 || c === 130) mirar(e, 3.6);
    if (c === 190) raios.push({ e: e, t: 0, meia: 24 });
  },
  behemoth: function (e) {                // o core gira sem parar; as asas vão e voltam, com um raio em cada ponta, para as três direções
    if (e.fase === 0) { e.y += 2.6; procurar(e, 1.6); if (e.y > -175) { e.fase = 1; e.t = 0; } }
    else if (e.t > 4000) e.y -= 2.6;
    else { e.x += limite(dist(nave.x, e.x) * 0.012, -0.9, 0.9); e.y = -175 + Math.sin(e.t * 0.015) * 16; if (e.t % 400 === 60) for (let i = 0; i < 3; i++) raios.push({ e: e, braco: i, t: 0, meia: 21, dura: 290 });
      if (e.t % 600 === 0) for (let i = 0; i < 3; i++) { let p = ponta(e, i, 90); novoInimigo({ tipo: "solta", grupo: ++grupos, i: i, x: p.x, y: p.y, vx: Math.cos(p.a) * 5, vy: Math.sin(p.a) * 5 }); }      // a cada 10 segundos, solta três naves
    }
    if (!e.vai) {                         // sorteia o próximo giro: passa um pouco da direção da nave, ora para um lado, ora para o outro
      let terco = Math.PI * 2 / 3, d = Math.atan2(nave.y - e.y, dist(nave.x, e.x)) + Math.PI / 2 - e.asas; d -= Math.round(d / terco) * terco;
      e.lado = -(e.lado || e.roda); e.lado /= Math.abs(e.lado); d += e.lado * entre(0.12, 0.6); if (d * e.lado < 0.25) d = e.lado * entre(0.25, 0.6);
      e.vai = { de: e.asas, quanto: d, t: 0, dura: 40 + Math.abs(d) * entre(110, 210), pausa: entre(4, 40) };
    }
    let k = Math.pow(Math.min(1, ++e.vai.t / e.vai.dura), 0.75);     // arranca, e desacelera devagar até parar
    e.asas = e.vai.de + e.vai.quanto * k * k * (3 - 2 * k); if (e.vai.t > e.vai.dura + e.vai.pausa) e.vai = null;
  },
  escolta: function (e) {                 // uma nave grande ao lado do behemoth: atira para baixo, e vai embora com ele
    let c = e.chefe; if (inimigos.indexOf(c) < 0 || (c.fase && c.t > 4000)) { e.fase = 1; e.y -= 3.2; return; }
    e.x += limite(dist(c.x + e.lado * Math.min(235, (vista.r - vista.l) * 0.36), e.x) * 0.05, -4, 4); e.y += limite(c.y - 30 + Math.sin(e.t * 0.02 + e.lado) * 24 - e.y, -3.4, 3.4);
    if (c.fase && e.t % 300 === (e.lado > 0 ? 100 : 250)) raios.push({ e: e, t: 0, meia: 11 });
  },
  solta: function (e) {                   // uma das seis, depois que a master se parte: é lançada para fora e mergulha
    if (e.t < 45) { e.vx *= 0.95; e.vy *= 0.95; }
    else { e.vx = limite(e.vx + limite(dist(nave.x, e.x) * 0.0015, -0.09, 0.09), -3.4, 3.4); e.vy = Math.min(4.6, e.vy + 0.09); }
    e.x += e.vx; e.y += e.vy; if (e.t === 60 + e.i * 9) mirar(e, 3.4);
  },
  caca: function (e) {                    // vem de baixo, ultrapassa a nave, dá meia-volta e desce atirando
    if (e.fase === 0) { e.y -= 5.6; if (e.y > 330) procurar(e, 2); if (e.y < -215 + e.i * 6) { e.fase = 1; e.t = 0; } }
    else { let a = -Math.PI / 2 + Math.min(e.t, 50) * 0.0628 * e.lado; e.x += Math.cos(a) * 4.4; e.y += Math.sin(a) * 4.4; if (e.t === 60 || e.t === 100) mirar(e, 3.4); }
  },
  tranca: function (e) {                  // duas filas que sobem trocando de lado
    e.base += e.busca && e.y > 400 ? limite(dist(nave.x, e.base), -2, 2) : 0;
    e.y -= 4; e.x = e.base + e.lado * 230 * Math.cos(e.y / 170);
    if (e.t % 130 === 60 + e.i * 10 && e.y < 40) mirar(e, 3);
  }
};
function longe(baixo) { return baixo ? limite(vista.b + 120, 800, 3000) : limite(vista.t - 120, -3600, -800); }
function novoGrupo(tipo, x, busca, bonus) {
  let g = ++grupos, y = longe(tipo === "caca" || tipo === "tranca"), n;
  let cria = function (o) { o.grupo = g; o.tipo = tipo; o.busca = busca; o.bonus = bonus; novoInimigo(o); };
  if (tipo === "serpente") for (n = 0; n < 6; n++) cria({ base: x, x: x, y: y - n * 48, i: n });
  if (tipo === "ve") for (n = 0; n < 5; n++) { let k = n - 2; cria({ x: x + k * 52, desvio: k * 52, y: y - Math.abs(k) * 44, i: n, lado: k < 0 ? -1 : k > 0 ? 1 : (Math.random() < 0.5 ? -1 : 1) }); }
  if (tipo === "laco") { let l = Math.random() < 0.5 ? -1 : 1; for (n = 0; n < 5; n++) cria({ x: x + l * 110, desvio: l * 110, y: y - n * 50, i: n, lado: l }); }
  if (tipo === "roda") for (n = 0; n < 8; n++) cria({ base: x, x: x, cy: y - 120, y: y - 120, i: n });
  if (tipo === "canhao") cria({ figura: "grande", x: x, y: y, vida: 12, valor: 1000 });
  if (tipo === "master") cria({ figura: "master", x: x, y: y, vida: 45, valor: 5000 });
  if (tipo === "behemoth") cria({ figura: "behemoth", x: x, y: y - 60, vida: VIDA_BEHEMOTH, valor: 10000 });
  if (tipo === "behemoth" && ++vezes.behemoth > 1) { let c = inimigos[inimigos.length - 1]; [-1, 1].forEach(function (l) { cria({ figura: "grande", x: x + l * 235, y: y - 60, vida: 25, valor: 1000 }); Object.assign(inimigos[inimigos.length - 1], { tipo: "escolta", lado: l, chefe: c }); }); }
  if (tipo === "caca") for (n = 0; n < 4; n++) { let k = [-230, -170, 170, 230][n]; cria({ x: x + k, desvio: k, y: y + Math.abs(k) - 170, i: n, lado: k < 0 ? 1 : -1 }); }
  if (tipo === "tranca") for (n = 0; n < 8; n++) cria({ base: x, x: x, y: y + Math.floor(n / 2) * 56, i: n, lado: n % 2 ? 1 : -1 });
}
const ROTEIRO = ["serpente", "ve", "caca", "laco", "roda", "tranca", "canhao"];
let onda = 0, espera = 0, faltam = {}, vezes = { vulcao: 0, master: 0, tempestade: 0, behemoth: 0 };
const EVENTOS = { vulcao: novoVulcao, tempestade: comecarTempestade, master: function () { novoGrupo("master", nave.x, true, false); }, behemoth: function () { novoGrupo("behemoth", nave.x, true, false); } };
function vulcaoPerto() { return vulcoes.some(function (v) { return posVulcao(v, 1).y < Math.min(vista.b, 800) + 330 * v.e; }); }
function dirigir() {                      // quando e onde aparece cada coisa
  let chefe = inimigos.some(function (e) { return e.vida > 0 && (e.tipo === "master" || e.tipo === "behemoth"); }), ocupado = chefe || tempestade || vulcaoPerto();
  for (let k in EVENTOS) {
    if (ocupado) { faltam[k] = Math.max(faltam[k], 480); continue; }        // depois de um, pelo menos 8 segundos até o outro
    if (--faltam[k] <= 0) { EVENTOS[k](); faltam[k] = AGENDA[k][1] * 60; ocupado = true; }
  }
  if (--espera > 0 || inimigos.length > 110) return;
  let tipo = onda < ROTEIRO.length ? ROTEIRO[onda] : ROTEIRO[Math.floor(Math.random() * ROTEIRO.length)];
  novoGrupo(tipo, nave.x + entre(-160, 160), true, drones.length < 5 && onda % 2 === 0 && tipo !== "canhao");
  for (let i = 0; i < 2; i++) novoGrupo(ROTEIRO[Math.floor(Math.random() * 7)], nave.x + entre(700, LARGURA - 700), false, Math.random() < 0.3);   // o resto do mundo
  onda++; espera = Math.max(95, 210 - onda * 4) * (chefe ? 1.8 : 1);      // com a master ou o behemoth em cena, os outros dão um respiro
}

// ======================================================================== BÔNUS E EFEITOS
let bonus = [], cacos = [], ondas = [];
function novoBonus(x, y) { bonus.push({ x: x, y: y, t: 0 }); }
function marcar(x, y, r) { let p = []; for (let a = 0; a < 9; a++) p.push([Math.cos(a * 0.7) * r * entre(0.6, 1.2), Math.sin(a * 0.7) * r * entre(0.5, 1)]); marcas.push({ x: x, y: y - rolagem, p: p }); }
function fumacinha(x, y) { cacos.push({ x: x, y: y, vx: entre(-0.4, 0.4), vy: entre(0.4, 1.4), giro: entre(0, 6), roda: 0.05, r: entre(3, 6), vida: 30, t: 0, cor: "#77756f" }); }
function explodir(x, y, f, noChao, cor) {
  ondas.push({ x: x, y: y, t: 0, r: 46 * f, g: entre(0, 6), noChao: noChao });
  for (let i = 0; i < 7 + 6 * f; i++) { let a = entre(0, 6.3), v = entre(1, 5) * Math.sqrt(f); cacos.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, giro: a, roda: entre(-0.3, 0.3), r: entre(4, 11) * Math.sqrt(f), vida: entre(24, 52), t: 0, cor: i % 3 ? (cor || COR.nave) : COR.tinta }); }
  if (Math.abs(dist(x, cam.x)) < 1000) metal(f);
}
// O som de uma explosão, à moda dos fliperamas de 1982: duas ondas quadradas quase na mesma nota, que tremem uma contra a
// outra, e logo depois uma nota só, que some em degraus. Numa nave maior, é o mesmo som, mais grave e mais longo.
let segundaParte = [], ultimoMetal = -9;
function quadrada(nota, dura, forca) { palco.playSound({ wave: "square", from: nota, to: nota, time: dura, volume: forca, sustain: true }); }
function metal(f) {
  let junto = tempo - ultimoMetal < 4; ultimoMetal = tempo; if (junto && f < 2) return;     // várias no mesmo instante soam como uma
  let g = Math.max(0, f - 0.9), tom = 1 / (1 + 0.42 * g), dura = 1 + 0.75 * g, forca = 0.06 + 0.011 * g;
  [1064, 1141].forEach(function (n) { quadrada(n * tom, 0.076 * dura, forca * 0.75); quadrada(n * tom, 0.03 * dura, forca * 0.25); });
  segundaParte.push({ em: tempo + Math.round(3 * dura), tom: tom, dura: dura, forca: forca });
  if (f >= 2) palco.playSound({ wave: "noise", from: 1400, to: 50, time: 0.3 + 0.25 * f, volume: 0.05 + 0.04 * f });       // nas grandes, também o estrondo
}
function terminarMetal(p) {
  [[0.05, 0.2], [0.072, 0.2], [0.094, 0.18], [0.116, 0.12], [0.138, 0.06]].forEach(function (d) { quadrada(1125 * p.tom, d[0] * p.dura, p.forca * d[1]); });
  [[0.055, 0.2], [0.085, 0.18]].forEach(function (d) { quadrada(1137 * p.tom, d[0] * p.dura, p.forca * d[1]); });
}
function triangulo(ctx, x, y, r, g) { ctx.beginPath(); for (let i = 0; i < 3; i++) ctx.lineTo(x + Math.cos(g + i * 2.1) * r, y + Math.sin(g + i * 2.1) * r); ctx.closePath(); ctx.fill(); }
function quadrado(ctx, x, y, r, g) { ctx.beginPath(); for (let i = 0; i < 4; i++) ctx.lineTo(x + Math.cos(g + i * Math.PI / 2 + Math.PI / 4) * r, y + Math.sin(g + i * Math.PI / 2 + Math.PI / 4) * r); ctx.closePath(); ctx.fill(); }
function visivel(o, m) { return o.y > vista.t - m && o.y < vista.b + m; }

// ======================================================================== DESENHO DAS ENTIDADES
camada(function (ctx) {                   // todas as sombras, no chão
  ctx.fillStyle = COR.sombra;
  inimigos.forEach(function (e) { if (visivel(e, 80 + e.tam)) copias(e.x + e.sx, 60 + e.tam, function (x) { figura(ctx, e, x, e.y + e.sy, ESC_INIMIGO * 0.85); }); });
  bonus.forEach(function (b) { copias(b.x + b.sx, 60, function (x) { quadrado(ctx, x, b.y + b.sy, 17, b.t * 0.03); }); });
  cacos.forEach(function (c) { if (visivel(c, 60)) copias(c.x + 18, 40, function (x) { triangulo(ctx, x, c.y + 34 * (1 - c.t / c.vida), c.r * 0.7 * (1 - c.t / c.vida), c.giro); }); });
  let q = function (o, D, e) { copias(o.x + o.sx, 100, function (x) { desenhar(ctx, D, COR.sombra, x, o.y + o.sy, e, o.virar, o.giro); }); };
  drones.forEach(function (d) { q(d, SOMBRA_DRONE, ESC); }); caindo.forEach(function (d) { q(d, SOMBRA_DRONE, ESC * (1.35 - 0.35 * d.ar)); });
  if (nave.viva) q(nave, SOMBRA_NAVE, ESC);
  raios.forEach(function (r) { let q = saida(r); if (r.t >= 48 && q.w > 0) copias(q.x, q.longe * Math.abs(Math.cos(q.a)) + 70, function (x) { ctx.fillStyle = COR.sombra; faixaDoRaio(ctx, q, x + 26, q.y + 40, q.w); }); });
});
camada(pintarNuvens(false));
camada(function (ctx) {                   // no ar
  ondas.forEach(function (o) { copias(o.x, 90, function (x) {     // clarão: uma estrela sólida que cresce e some
    let k = o.t / 18, r = o.r * (0.4 + k); ctx.globalAlpha = 1 - k; ctx.fillStyle = o.t < 5 ? "#fff" : COR.portador; ctx.beginPath();
    for (let i = 0; i < 16; i++) { let a = o.g + i * Math.PI / 8, q = i % 2 ? r : r * 0.55; ctx.lineTo(x + Math.cos(a) * q, o.y + Math.sin(a) * q); }
    ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }); });
  bonus.forEach(function (b) { copias(b.x, 40, function (x) {     // bônus: um drone dentro de um losango
    ctx.fillStyle = COR.portador; quadrado(ctx, x, b.y, 27 + Math.sin(b.t * 0.1) * 2, b.t * 0.03); desenhar(ctx, DRONE, "#fff", x, b.y, 0.6, 0);
  }); });
  inimigos.forEach(function (e) { if (visivel(e, 40 + e.tam)) copias(e.x, 40 + e.tam, function (x) {
    ctx.fillStyle = e.bate > 0 || (e.figura === "behemoth" && e.vida < VIDA_BEHEMOTH / 3 && tempo % 26 < 6) ? COR.perigo : corDe(e); figura(ctx, e, x, e.y, ESC_INIMIGO);      // o behemoth muito ferido pisca
  }); });
  raios.forEach(function (r) { let q = saida(r); if (q.w > 0) copias(q.x, q.longe * Math.abs(Math.cos(q.a)) + 40, function (x) {
    let faixa = function (dx, dy, m) { faixaDoRaio(ctx, q, x + dx, q.y + dy, m); };
    if (r.t < 48) { ctx.globalAlpha = 0.3 + 0.5 * (Math.floor(r.t / 4) % 2); ctx.fillStyle = COR.perigo; faixa(0, 0, 0.75); }
    else { let w = q.w + (r.t % 4 < 2 ? 3 : 0); ctx.fillStyle = COR.perigo; faixa(0, 0, w); ctx.fillStyle = "#fff"; faixa(0, 0, w * 0.4); }
    ctx.globalAlpha = 1;
  }); });
  tiros.forEach(function (t) { copias(t.x, 20, function (x) {     // o matiz (H) gira sem parar, com S e L altos; no tiro longo, corre ao longo dele
    let partes = t.fura ? 9 : 2, h = t.comp / partes;
    for (let i = 0; i < partes; i++) {
      let H = (tempo * 23 + i * 26 + t.x * 0.7) % 360; if (COR.matiz) H = COR.matiz[0] + COR.matiz[1] * (0.5 + 0.5 * Math.sin(H * Math.PI / 180));
      let y = t.y - t.comp + i * h, m = t.meia;
      ctx.fillStyle = "hsla(" + H + ",100%,76%,0.3)"; ctx.fillRect(x - m * 2.1, y, m * 4.2, h);     // halo
      ctx.fillStyle = "hsl(" + H + ",100%,75%)"; ctx.fillRect(x - m, y, m * 2, h + 0.3);
      ctx.fillStyle = "hsl(" + H + ",100%,95%)"; ctx.fillRect(x - m * 0.4, y, m * 0.8, h + 0.3);
    }
  }); });
  caindo.forEach(function (d) { copias(d.x, 60, function (x) { desenhar(ctx, DRONE, COR.nave, x, d.y, ESC * (0.55 + 0.45 * d.ar), d.virar, d.giro); }); });
  drones.forEach(function (d) {
    copias(d.x, 60, function (x) {
      desenhar(ctx, DRONE, COR.nave, x, d.y, ESC, d.virar);
    });
  });
  if (nave.viva && Math.floor(nave.piscar / 4) % 2 === 0) copias(nave.x, 80, function (x) { desenhar(ctx, NAVE, COR.nave, x, nave.y, ESC, nave.virar); });
  cacos.forEach(function (c) { if (visivel(c, 30)) copias(c.x, 30, function (x) { ctx.fillStyle = c.cor; triangulo(ctx, x, c.y, c.r * (1 - c.t / c.vida), c.giro); }); });
  balas.forEach(function (b) { copias(b.x, 20, function (x) {
    ctx.fillStyle = COR.sombra; quadrado(ctx, x + 12, b.y + 22, 6, b.t * 0.12);
    ctx.fillStyle = COR.perigo; quadrado(ctx, x, b.y, 9, b.t * 0.12); ctx.fillStyle = "#fff"; quadrado(ctx, x, b.y, 4, b.t * 0.12);
  }); });
});
camada(pintarNuvens(true));
camada(function (ctx) {                   // acima das nuvens: os raios da tempestade, o cume do vulcão, as pedras e o clarão
  faiscas.forEach(function (f) { desenharFaisca(ctx, f); });
  cadaVulcao(function (v, x) { desenharCume(ctx, v, x); });
  pedras.forEach(function (p) { if (visivel(p, 40)) copias(p.x, 40, function (x) {
    let r = 7 + 8 * p.alto; ctx.fillStyle = COR.sombra; quadrado(ctx, x + 6 + 34 * p.alto, p.y + 10 + 58 * p.alto, r * 0.7, p.t * p.giro);
    ctx.fillStyle = COR.perigo; quadrado(ctx, x, p.y, r, p.t * p.giro); ctx.fillStyle = "#fff"; quadrado(ctx, x, p.y, r * 0.42, p.t * p.giro);
  }); });
  let f = forcaDoClarao(); if (f > 0) { ctx.globalAlpha = f; ctx.fillStyle = COR.clarao; ctx.fillRect(vista.l, vista.t, vista.r - vista.l, vista.b - vista.t); ctx.globalAlpha = 1; }
});
camada(function (ctx) {                   // avisos e letreiro
  ctx.fillStyle = COR.perigo;
  if (estado === "jogando" && tempo % 24 < 15) inimigos.forEach(function (e) {      // vem alguém por baixo, fora da tela
    let base = vista.b; if (e.tipo !== "caca" && e.tipo !== "tranca" || e.fase || e.y < base + 20 || e.y > base + 620) return;
    copias(e.x, 0, function (x) { ctx.beginPath(); ctx.moveTo(x - 11, base - 8); ctx.lineTo(x + 11, base - 8); ctx.lineTo(x, base - 26); ctx.closePath(); ctx.fill(); });
  });
  if (estado !== "fim" || relogio < 50) return;
  let x = cam.x, y = -90; ctx.textAlign = "center";
  ctx.fillStyle = COR.sombra; ctx.fillRect(x - 160 + 16, y - 46 + 24, 320, 92); ctx.fillStyle = "#fff"; ctx.fillRect(x - 160, y - 46, 320, 92);
  ctx.fillStyle = PRETO; ctx.font = "bold 34px sans-serif"; ctx.fillText("FIM DE JOGO", x, y + 4); ctx.font = "16px sans-serif"; ctx.fillText(pontos + " pontos · espaço recomeça", x, y + 30);
});

// ======================================================================== TELA DE ABERTURA
// O seu desenho, num bloco no meio da tela, sobre o cenário em movimento. LARGURA_ABERTURA diz quanto da tela ele ocupa.
// São cinco partes. "sombra" não é pintada de uma vez: vira uma retícula de losangos, como a das nuvens.
const LARGURA_ABERTURA = 0.6;
const ABERTURA = {
  larg: 1213, alt: 549,
  sombra: "M619 268L567.3 330.6L647 324L601 394L489.9 424.4L387 549L378 457H446L619 260V268ZM502.5 140.9L509.5 207.9L509.5 208.2L509.3 208.4L157.3 529.4L156.3 530.3L156.5 528.9L170.6 415.3L0 389L59 308L171 305.6L156.5 240.1L156.4 239.8L156.7 239.6L231.7 184.6L232.1 184.3L232.4 184.7L286.1 249.4L501.8 140.6L502.4 140.2L502.5 140.9ZM446 448H280L674 77H762L446 448Z",
  preto: "M772 0C766.5 45 764 65 762 77H674.5L667 0H772ZM471 147L589 65L508 94L471 147ZM345 184L361 204L308 229L302 214L345 184ZM599 78.5H605.5L610 115L605.5 121L599 78.5ZM589 86H595.5L600 122.5L595.5 128.5L589 86ZM579 96H585.5L590 132.5L585.5 138.5L579 96Z",
  nome: "M761.6 415.6C761.6 421.4 760.6 426 758.4 429.2C756.3 432.3 753.4 434.6 749.9 436.1C746.4 437.5 742.4 438.4 737.9 438.7C733.4 438.9 728.8 439 724.1 439H705.4V185.9H724.1C730 185.9 735.2 186 739.8 186.3C744.5 186.5 748.4 187.3 751.7 188.8C754.9 190.3 757.3 192.6 759 195.8C760.7 199 761.6 203.5 761.6 209.3V289C761.6 293.7 760.5 297.3 758.1 299.8C755.8 302.4 752.2 304.3 747.6 305.6C752.2 306.6 755.8 308.4 758.1 311C760.5 313.5 761.6 317.1 761.6 321.8V415.6ZM724.1 298.4H738.2C739.4 298.4 740.2 298.1 740.8 297.6C741.5 297.1 742 296.3 742.3 295.4C742.6 294.6 742.7 293.6 742.7 292.5C742.8 291.3 742.9 290.2 742.9 289V209.3C742.9 207 742.5 205.2 741.9 203.9C741.3 202.6 740.2 201.7 738.8 201.1C737.3 200.5 735.4 200.2 732.9 200.1C730.6 200 727.6 199.9 724.1 199.9V298.4ZM742.9 321.8C742.9 320.6 742.8 319.5 742.7 318.4C742.7 317.3 742.6 316.2 742.3 315.4C742 314.5 741.5 313.8 740.8 313.3C740.2 312.7 739.4 312.4 738.2 312.4H724.1V424.9C727.6 424.9 730.6 424.9 732.9 424.8C735.4 424.7 737.3 424.4 738.8 423.8C740.2 423.2 741.3 422.3 741.9 421C742.5 419.7 742.9 417.9 742.9 415.6V321.8ZM799.1 214V424.9H817.9V439H780.4V214H799.1ZM878.8 439H860.1L857.1 390.4H844.1L841.3 439H822.6L841.3 214H860.1L878.8 439ZM856.1 375.1L850.7 260.9L845.1 375.1H856.1ZM949.1 307.8H930.4V235.1C930.4 231.8 929.5 229.4 927.9 228.1C926.2 226.6 924.3 225.9 922.2 225.9C920.9 225.9 919.6 226.1 918.4 226.6C917.2 227 916.1 227.6 915 228.5C914 229.3 913.2 230.3 912.5 231.4C911.9 232.5 911.6 233.7 911.6 235.1V417.9C911.6 419.3 911.9 420.5 912.5 421.7C913.2 422.9 914 423.9 915 424.8C916.1 425.6 917.2 426.2 918.4 426.7C919.6 427.1 920.9 427.3 922.2 427.3C924.3 427.3 926.2 426.5 927.9 425.1C929.5 423.6 930.4 421.2 930.4 417.9V335.9H949.1V417.9C949.1 421.8 948.3 425.3 946.6 428.3C945 431.2 942.8 433.7 940.2 435.8C937.6 437.7 934.5 439.2 931.1 440.2C927.7 441.2 924.2 441.8 920.7 441.8C917.2 441.8 913.8 441.3 910.5 440.3C907.1 439.3 904.2 437.9 901.5 435.9C898.9 433.9 896.8 431.4 895.2 428.5C893.7 425.4 892.9 421.9 892.9 417.9V235.1C892.9 231.2 893.7 227.7 895.2 224.7C896.9 221.7 899 219.2 901.7 217.2C904.3 215.3 907.3 213.8 910.7 212.8C914.2 211.8 917.6 211.2 921.1 211.2C924.7 211.2 928.1 211.7 931.4 212.7C934.7 213.7 937.7 215.2 940.3 217.2C943 219.2 945.1 221.7 946.6 224.7C948.3 227.6 949.1 231.1 949.1 235.1V307.8ZM1019.4 439H1000.7L986.6 335.9V439H967.9V214H986.6V317.1L1000.7 214H1019.4L1003.2 326.5L1019.4 439ZM1075.7 199.9H1052.2V293.7H1071V307.8H1052.2V439H1033.5V185.9H1075.7V199.9ZM1146 417.9C1146 422 1145.2 425.6 1143.7 428.6C1142.2 431.5 1140.2 434 1137.7 435.9C1135.1 437.9 1132.2 439.3 1129 440.2C1125.8 441.1 1122.5 441.6 1119 441.6C1115.4 441.6 1111.9 441.1 1108.3 440C1104.8 439 1101.7 437.6 1099 435.6C1096.2 433.6 1094 431.1 1092.2 428.2C1090.6 425.1 1089.8 421.7 1089.8 417.9V235.1C1089.8 231.4 1090.6 228.1 1092.2 225.3C1094 222.3 1096.2 219.9 1099 218C1101.8 216 1105 214.5 1108.5 213.6C1112 212.5 1115.6 211.9 1119.2 211.9C1122.6 211.9 1125.9 212.4 1129.2 213.4C1132.4 214.3 1135.2 215.7 1137.7 217.7C1140.2 219.5 1142.2 221.9 1143.7 224.8C1145.2 227.8 1146 231.2 1146 235.1V417.9ZM1127.2 235.1C1127.2 231.8 1126.4 229.4 1124.8 228.1C1123.2 226.6 1121.3 225.9 1119.2 225.9C1117.9 225.9 1116.7 226.1 1115.4 226.6C1114.1 227 1112.9 227.6 1111.9 228.5C1110.9 229.3 1110.1 230.3 1109.4 231.4C1108.8 232.5 1108.5 233.7 1108.5 235.1V417.9C1108.5 419.3 1108.8 420.5 1109.4 421.7C1110.1 422.9 1110.9 423.9 1111.9 424.6C1112.9 425.4 1114.1 426.1 1115.2 426.5C1116.5 426.9 1117.8 427.1 1119 427.1C1121.2 427.1 1123.1 426.5 1124.8 425.1C1126.4 423.6 1127.2 421.2 1127.2 417.9V235.1ZM1188.2 279.6L1192.9 214H1211.6L1197.6 331.2L1211.6 439H1192.9L1188.2 382.8L1185.8 345.2L1183.5 382.8L1178.8 439H1160.1L1174.1 331.2L1160.1 214H1178.8L1183.5 279.6L1185.8 317.1L1188.2 279.6Z",
  cinza: "M756 14H694L741 23L744 48H749L756 14ZM291 275L464 181L344 270L351 328L291 377V275ZM191 309L266 264H249L235 253L191 309Z",
  linhas: "M1213 198.5H1104M1213 186.5H1104M1213 464.5H470M1213 452.5H487M1019 198.5H783M1019 186.5H772M693 198.5H659M693 186.5H661M377 198.5H367M397 186.5H361M314 198.5H255M327 186.5H248",
  start: "M874 488H877V491H871V488H865V491H862V500H865V503H871V500H877V503H874V506H870V510H865V506H862V503H859V500H856V491H859V488H862V485H874V488ZM607 488H610V491H613V506H607V500H598V506H592V491H595V488H598V485H607V488ZM634 488H637V497H634V500H622V506H616V485H634V488ZM661 488H646V494H658V497H646V503H661V506H640V485H661V488ZM682 488H685V497H679V500H682V503H685V506H676V503H673V500H670V506H664V485H682V488ZM709 488H703V506H697V488H691V485H709V488ZM733 488H718V494H730V497H718V503H733V506H712V485H733V488ZM781 488H766V494H778V497H766V503H781V506H760V485H781V488ZM802 488H805V491H799V488H790V494H802V497H805V503H802V506H787V503H784V500H790V503H799V497H787V494H784V488H787V485H802V488ZM826 488H829V497H826V500H814V506H808V485H826V488ZM847 488H850V491H853V506H847V500H838V506H832V491H835V488H838V485H847V488ZM898 488H901V503H898V506H883V503H880V488H883V485H898V488ZM946 488H949V497H946V500H934V506H928V485H946V488ZM967 488H970V491H973V506H967V500H958V506H952V491H955V488H958V485H967V488ZM994 488H997V497H991V500H994V503H997V506H988V503H985V500H982V506H976V485H994V488ZM1015 488H1018V491H1021V506H1015V500H1006V506H1000V491H1003V488H1006V485H1015V488ZM1063 488H1066V491H1069V500H1066V503H1063V506H1048V485H1063V488ZM1093 488H1078V494H1090V497H1078V503H1093V506H1072V485H1093V488ZM1114 488H1117V491H1111V488H1105V491H1102V500H1105V503H1111V500H1117V503H1114V506H1102V503H1099V500H1096V491H1099V488H1102V485H1114V488ZM1138 488H1141V503H1138V506H1123V503H1120V488H1123V485H1138V488ZM1153 503H1165V506H1147V485H1153V503ZM1183 488H1186V491H1189V506H1183V500H1174V506H1168V491H1171V488H1174V485H1183V488ZM1210 488H1213V497H1207V500H1210V503H1213V506H1204V503H1201V500H1198V506H1192V485H1210V488ZM886 503H895V488H886V503ZM1054 503H1060V500H1063V491H1060V488H1054V503ZM1126 503H1135V488H1126V503ZM601 491H598V497H607V491H604V488H601V491ZM622 497H631V488H622V497ZM670 497H676V494H679V488H670V497ZM814 497H823V488H814V497ZM841 491H838V497H847V491H844V488H841V491ZM934 497H943V488H934V497ZM961 491H958V497H967V491H964V488H961V491ZM982 497H988V494H991V488H982V497ZM1009 491H1006V497H1015V491H1012V488H1009V491ZM1177 491H1174V497H1183V491H1180V488H1177V491ZM1198 497H1204V494H1207V488H1198V497Z"
};
const TRACOS = {}; for (let k in ABERTURA) if (typeof ABERTURA[k] === "string") TRACOS[k] = new Path2D(ABERTURA[k]);
let cortina = 1;                          // 1: o bloco está inteiro; ao decolar, desce até 0, e ele se desfaz
let folha = document.createElement("canvas"), folhaDe = "", lapis = folha.getContext("2d", { willReadFrequently: true });     // a abertura é pintada nesta folha, que depois vai para a tela
function trama(c, m, x0, y0, x1, y1, tamanho) {   // losangos em ordem; tamanho(x, y) vai de 0 (nada) a 1 (eles se tocam, e a cor fica sólida)
  let linha = 0;
  for (let y = y0; y < y1 + m; y += m / 2) {
    linha++; c.beginPath();               // uma linha por vez: um caminho só, com milhares de losangos, seria muito lento
    for (let x = x0 + (linha % 2) * m * 0.39; x < x1 + m; x += m * 0.78) {
      let t = tamanho(x, y), s = m * (t >= 1 ? 0.58 : 0.52 * t), a = s * 0.78; if (s < m * 0.03) continue;
      c.moveTo(x, y - s); c.lineTo(x + a, y); c.lineTo(x, y + s); c.lineTo(x - a, y); c.closePath();
    }
    c.fill();
  }
}
function pintarAbertura(B, convite) {     // B: as medidas do bloco, em pixels
  let c = lapis, A = ABERTURA, tinta = "#000", e = B.e, px = window.devicePixelRatio || 1, W = B.w + B.dx, H = B.h + B.dy;
  if (folha.width !== W || folha.height !== H) { folha.width = W; folha.height = H; }
  let desenho = function () { c.setTransform(e, 0, 0, e, B.margem, B.margem); };
  c.globalCompositeOperation = "source-over"; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); desenho(); c.fillStyle = tinta;
  // a retícula: sólida na cauda, aberta nas pontas de baixo, com uma ondulação lenta
  trama(c, Math.max(11, 4.5 * px / e), 0, 77, 762, 549, function (x, y) { let q = limite((x - y + 400) / 620, 0, 1); return 0.3 + 0.74 * q + 0.09 * Math.sin((x + y) / 70 - tempo * 0.035) * (1 - q * q); });
  c.globalCompositeOperation = "destination-in"; c.fill(TRACOS.sombra);           // só fica o que está dentro da forma
  c.globalCompositeOperation = "destination-over"; c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = "#fff"; c.fillRect(0, 0, B.w, B.h); c.fillStyle = COR.sombra; c.fillRect(B.dx, B.dy, B.w, B.h);      // o bloco e, por baixo, a sombra
  c.globalCompositeOperation = "source-over"; desenho();
  c.fillStyle = tinta; c.fill(TRACOS.preto); c.fill(TRACOS.nome); c.fillStyle = "#777"; c.fill(TRACOS.cinza);
  c.strokeStyle = tinta; c.lineWidth = Math.max(1, 0.8 * px / e); c.stroke(TRACOS.linhas);
  if (convite) { c.save(); if (B.empe) { c.translate(A.larg / 2 - 902.5 * 1.9, 640 - 485 * 1.9); c.scale(1.9, 1.9); } c.fillStyle = tinta; c.fill(TRACOS.start); c.restore(); }     // numa tela em pé, maior e embaixo
  c.fillStyle = "#777"; c.textAlign = B.empe ? "center" : "right"; c.font = "italic " + 11 * px / e + "px sans-serif";
  c.fillText("para Clint Eastwood, 1930 – 2026", B.empe ? A.larg / 2 : A.larg, B.empe ? 690 + 26 * px / e : 549);
}
camada(function (ctx) {
  if (cortina <= 0) return;
  let esc = ctx.getTransform().a, px = window.devicePixelRatio || 1, W = (vista.r - vista.l) * esc, H = (vista.b - vista.t) * esc, A = ABERTURA, B = { empe: W < H };
  let alto = B.empe ? 690 : A.alt, sobra = B.empe ? 34 * px : 0;                    // a altura do desenho e a da frase embaixo dele
  B.w = Math.round(W * (B.empe ? 0.92 : LARGURA_ABERTURA)); B.margem = Math.round(B.w * 0.05); B.e = (B.w - 2 * B.margem) / A.larg;
  let cabe = Math.min(1, H * 0.74 / (alto * B.e + sobra + 2 * B.margem)); B.w = Math.round(B.w * cabe); B.margem = Math.round(B.margem * cabe); B.e = (B.w - 2 * B.margem) / A.larg;
  B.h = Math.round(alto * B.e + sobra + 2 * B.margem); B.dx = Math.round(16 * px); B.dy = Math.round(24 * px);
  if (cortina === 1) {
    let convite = estado !== "partida" || Math.floor(relogio / 5) % 2 === 1, de = [B.w, B.h, opcoes.tema, escuro, convite, Math.floor(tempo / 4)].join();
    if (de !== folhaDe) { folhaDe = de; pintarAbertura(B, convite); }
  } else {                                // o bloco também se desfaz em losangos, de baixo para cima
    let c = lapis, w = folha.width, h = folha.height; c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000";
    trama(c, w / 20, 0, 0, w, h, function (x, y) { return limite(2.2 * (1 - cortina) - 1.2 * (1 - y / h), 0, 1); });
  }
  ctx.drawImage(folha, (vista.l + vista.r) / 2 - B.w / esc / 2, (vista.t + vista.b) / 2 - B.h / esc / 2, folha.width / esc, folha.height / esc);
});

// ---- placar: um painel fixo ----
let placar = newAstrObj();
placar.draw = function (ctx) {
  ctx.fillStyle = "#fff"; ctx.fillRect(-82, -46, 164, 92); ctx.fillStyle = PRETO;
  ctx.font = "bold 24px sans-serif"; ctx.fillText(pontos, -68, -14); ctx.font = "12px sans-serif"; ctx.fillText("recorde " + recorde, -68, 5);
  for (let i = 0; i < vidas; i++) desenhar(ctx, NAVE, PRETO, -58 + i * 23, 27, 0.17, 0);
  desenhar(ctx, NAVE, "#a9a8a3", 46, 4, 0.2, 0);                                     // a esquadra
  FORMACAO[5].forEach(function (l) { let tem = drones.some(function (d) { return d.lugar === l; }); desenhar(ctx, DRONE, tem ? COR.portador : "#dddcd6", 46 + l[0] * 0.17, 4 + l[1] * 0.17, 0.24, 0); });
};

// ======================================================================== REGRAS
function perto(a, b, r) { return Math.abs(a.y - b.y) < r && Math.abs(dist(a.x, b.x)) < r; }
function partes(e, k) {                   // as áreas de contato. No behemoth, são o centro e os três braços
  let v = [{ x: e.x, y: e.y, r: e.tam * k }]; if (e.figura !== "behemoth") return v;
  for (let i = 0; i < 3; i++) { v.push(Object.assign(ponta(e, i, 90), { r: 42 * k })); }
  return v;
}
function perderDrone(d) { drones.splice(drones.indexOf(d), 1); explodir(d.x, d.y, 0.9); arrumar(); }
function atingirNave(fatal) {             // fatal: nem a esquadra protege
  if (!nave.viva || nave.piscar > 0) return;
  if (drones.length && DRONES_PROTEGEM && !fatal) { derrubarEsquadra(); explodir(nave.x, nave.y, 0.5); nave.piscar = 110; return; }
  derrubarEsquadra(); nave.viva = false; explodir(nave.x, nave.y, 2.6); vidas--; palco.stopMusic(); mudar("caiu");
}
function ferir(e, dano) {
  e.vida -= dano; e.bate = 4; if (e.vida > 0) palco.playSound("hit", { volume: 0.12 }); else destruir(e, true);
}
function destruir(e, meu) {               // meu: foi a nave que destruiu. O que o cenário destrói não dá pontos nem bônus
  let i = inimigos.indexOf(e); if (i < 0) return; e.vida = 0;
  inimigos.splice(i, 1); explodir(e.x, e.y, { pequeno: 0.8, grande: 2, master: 3, behemoth: 4 }[e.figura], false, corDe(e)); if (meu) pontos += e.valor;
  if (e.figura === "master") GOMOS.forEach(function (g, i) {          // a master se parte nas seis naves que a formavam
    let p = gomo(e, i), k = Math.hypot(p[0], p[1]);
    novoInimigo({ tipo: "solta", grupo: ++grupos, i: i, x: e.x + p[0], y: e.y + p[1], vx: p[0] / k * 5, vy: p[1] / k * 5, giro: e.giro + g[2] });
  });
  if (e.figura === "behemoth") for (let i = 0; i < 3; i++) { let p = ponta(e, i, 85); explodir(p.x, p.y, 2, false, corDe(e)); }
  if (meu && e.bonus && !inimigos.some(function (o) { return o.grupo === e.grupo; })) novoBonus(e.x, e.y);      // o último do grupo solta o bônus
}
function perigosDoCenario() {             // o cume, as pedras e os raios da tempestade destroem tudo, dos dois lados
  let vulcao = vulcaoPerto(), raio = faiscas.some(function (f) { return f.t >= CARGA && f.t <= CARGA + 16; }), jogo = estado === "jogando" && nave.viva; if (!vulcao && !raio && !pedras.length) return;
  if (vulcao) {
    if (jogo && noCume(nave.x, nave.y, 17)) { if (nave.piscar > 0 && nave.renasceu) nave.piscar = Math.max(nave.piscar, 25); else { nave.piscar = 0; atingirNave(true); } }      // quem renasce em cima dele tem tempo de sair
    let bate = function (o) { return !noCume(o.x, o.y, 2); }; tiros = tiros.filter(function (t) { return !noCume(t.x, t.y - t.comp, 2); }); balas = balas.filter(bate);
  }
  if (raio && jogo && naFaisca(nave.x, nave.y, 14)) atingirNave();
  drones.slice().forEach(function (d) { if ((vulcao && noCume(d.x, d.y, 10)) || (raio && naFaisca(d.x, d.y, 9))) perderDrone(d); });
  inimigos.slice().forEach(function (e) { if ((vulcao && noCume(e.x, e.y, e.tam * 0.4)) || (raio && naFaisca(e.x, e.y, e.tam * 0.4))) destruir(e); });
  pedras = pedras.filter(function (p) {
    let r = 5 + 5 * p.alto; if (p.t < 12) return true;
    if (jogo && nave.piscar <= 0 && perto(p, nave, r + 11)) { atingirNave(); return false; }
    let d = drones.find(function (d) { return perto(p, d, r + 9); }); if (d) { perderDrone(d); return false; }
    let e = inimigos.find(function (e) { return perto(p, e, r + e.tam * 0.4); }); if (e) { destruir(e); return false; }
    return true;
  });
}
function regras() {
  if (nave.piscar <= 0) nave.renasceu = false;
  perigosDoCenario();
  if (nave.recarga > 0) nave.recarga--;
  if (estado === "jogando" && nave.viva && mundo.keyMatrix.space && !nave.recarga) atirar();
  tiros = tiros.filter(function (t) {
    t.y -= t.v; let vivo = t.y > Math.min(-420, nave.y - (t.fura ? 900 : 620));
    inimigos.slice().forEach(function (e) {
      if (!vivo || !partes(e, 0.6).some(function (p) { return Math.abs(dist(p.x, t.x)) <= p.r + t.meia && p.y + p.r >= t.y - t.comp && p.y - p.r <= t.y + t.v; })) return;
      if (t.fura) { if (t.feitos.indexOf(e) >= 0) return; t.feitos.push(e); } else vivo = false;
      ferir(e, t.dano);
    });
    return vivo;
  });
  let acertou = function (o, r) {         // o tocou em alguém da esquadra?
    if (nave.viva && nave.piscar <= 0 && perto(o, nave, r + 11)) { atingirNave(); return true; }
    let d = drones.find(function (d) { return perto(o, d, r + 9); }); if (d) { perderDrone(d); return true; }
    return false;
  };
  balas = balas.filter(function (b) { b.t++; b.x += b.vx; b.y += b.vy; return b.t < 280 && !acertou(b, 4); });
  inimigos.slice().forEach(function (e) {
    e.t++; if (e.bate > 0) e.bate--; e.giro += e.roda; DANCAS[e.tipo](e); atualizarSombra(e);
    let baixo = e.tipo === "caca" && !e.fase || e.tipo === "tranca";
    if (baixo ? e.y < Math.min(-700, vista.t - 100) : e.y > Math.max(700, vista.b + 100) || (e.t > 200 && e.y < Math.min(-900, vista.t - 400) && e.fase)) { inimigos.splice(inimigos.indexOf(e), 1); return; }
    if (estado === "jogando" && partes(e, 0.45).some(function (p) { return acertou(p, p.r); })) ferir(e, 3);
  });
  raios = raios.filter(function (r) {
    r.t++; if (r.t === 48 && Math.abs(dist(r.e.x, cam.x)) < 900) palco.playSound({ wave: "sawtooth", from: 180, to: 60, time: 0.5, volume: 0.12 });
    if (r.t > 48) {
      let q = saida(r), pega = function (o, m) {                          // a distância até a linha do raio, na direção em que ele aponta
        let dx = dist(o.x, q.x), dy = o.y - q.y, c = Math.cos(q.a), s = Math.sin(q.a), ao = dx * c + dy * s; return q.w > 0 && ao > -10 && ao < q.longe && Math.abs(dy * c - dx * s) < q.w + m;
      };
      if (nave.viva && pega(nave, 11)) atingirNave();
      drones.slice().forEach(function (d) { if (pega(d, 9)) perderDrone(d); });
    }
    return r.t < (r.dura || 80) && r.e.vida > 0;
  });
  bonus = bonus.filter(function (b) {
    b.t++; b.y += b.y < -60 ? 2.4 : 1; b.x += Math.sin(b.t * 0.04) * 1.2; atualizarSombra(b);
    if (nave.viva && perto(b, nave, 46)) { palco.playSound("powerup"); if (!novoDrone(nave.x + dist(b.x, nave.x), b.y)) pontos += 2000; pontos += 500; return false; }
    return b.y < 900;
  });
}
function efeitos() {
  moverVulcoes(); moverTempestade();
  segundaParte = segundaParte.filter(function (p) { if (tempo < p.em) return true; terminarMetal(p); return false; });
  cacos.forEach(function (c) { c.t++; c.x += c.vx; c.y += c.vy; c.vx *= 0.96; c.vy *= 0.96; c.giro += c.roda; }); cacos = cacos.filter(function (c) { return c.t < c.vida; });
  ondas.forEach(function (o) { o.t++; if (o.noChao) o.y += opcoes.velocidade; }); ondas = ondas.filter(function (o) { return o.t < 18; });
  marcas = marcas.filter(function (m) { return m.y + rolagem < vista.b + 60; });
  nuvens.forEach(function (n, i) { n.y += opcoes.velocidade * (1 + n.v * 0.4); if (n.passa) return; if (n.y > vista.b + 700) nuvens[i] = novaNuvem(n.alta, vista.t - entre(500, 900)); else if (n.y < vista.t - 1000) n.y = vista.t - 500; });
  nuvens = nuvens.filter(function (n) { return !n.passa || n.y < vista.b + n.f.h * n.e; });
  let quantas = Math.round((vista.b - vista.t + 1400) / 260), fixas = nuvens.filter(function (n) { return !n.passa; }).length;      // mais tela, mais nuvens
  while (fixas++ < quantas) nuvens.push(novaNuvem(nuvens.length % 3 === 0, entre(vista.t - 700, vista.b + 500)));
}

// ======================================================================== O SOM DA MÁQUINA
// Não é uma música: é uma máquina funcionando. A cada decolagem, ela monta um trecho novo de uns quatro minutos, com
// partes sorteadas. "motor" repete uma célula curta e troca uma nota por vez; "telemetria" são sinais soltos;
// "varredura" sobe ou desce em degraus; "vazio" deixa quase só o pulso grave.
function montarMaquina() {
  const NOTAS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"], ESCALA = [0, 1, 3, 6, 7, 9, 12, 13, 15, 18];     // intervalos que não formam melodia
  let nome = function (n) { return NOTAS[n % 12] + (Math.floor(n / 12) - 1); }, um = function (v) { return v[Math.floor(Math.random() * v.length)]; };
  let motor = [], sinais = [], grave = [], ruido = [], base = 65, antes = "";
  function celula(tam) { let c = []; for (let i = 0; i < tam; i++) c.push(i === 0 ? 0 : i % 2 ? um(ESCALA) : Math.random() < 0.3 ? null : um([0, 0, 12])); return c; }
  for (let passo = 0; passo < 1700;) {
    let parte = !passo ? "motor" : um(["motor", "motor", "motor", "telemetria", "varredura", "vazio"]); if (parte === antes && parte !== "motor") parte = "motor";
    let dura = parte === "vazio" ? um([24, 32, 40]) : parte === "varredura" ? 32 : um([56, 64, 80, 96]), tam = um([5, 6, 7, 9]), cel = celula(tam), anda = Math.random() < 0.5 ? 1 : -1;
    if (parte === "motor") base = limite(base + um([-5, -2, 0, 2, 3]), 59, 72);
    for (let i = 0; i < dura; i++) {
      let borda = Math.min(1, passo ? i / 14 : 1, (dura - i) / 14), n = null;                          // a máquina engata e desengata aos poucos
      if (parte === "motor") { if (i && i % (tam * 3) === 0) cel[1 + Math.floor(Math.random() * (tam - 1))] = um(ESCALA); n = cel[i % tam]; if (Math.random() > borda + 0.15) n = null; }
      if (parte === "varredura" && i % 2 === 0) n = anda > 0 ? Math.floor(i / 2) : 15 - Math.floor(i / 2);
      if (parte === "telemetria" && i % tam === 0) n = um([0, 0, 6]);
      motor.push(n === null ? "-" : nome(base + n));
      let fala = parte === "telemetria" ? 0.2 : parte === "vazio" ? 0.05 : 0.025;          // sinais: dois ou quatro bipes rápidos num passo
      if (Math.random() < fala) { let a = nome(base + 17 + um(ESCALA)), b = nome(base + 17 + um(ESCALA)); sinais.push(Math.random() < 0.5 ? a + "*0.5 " + b + "*0.5" : [a, b, a, b].join("*0.25 ") + "*0.25"); } else sinais.push("-");
      grave.push(i % 16 === 0 ? nome(base - 24) : i % 16 === 3 && parte !== "vazio" ? nome(base - 24) : "-");
      ruido.push(parte === "motor" && i % tam === tam - 1 && borda === 1 ? "x*0.5 -*0.5" : "-");
    }
    antes = parte; passo += dura;
  }
  let eco = motor.slice(-3).concat(motor.slice(0, -3));                                     // o motor de novo, mais fraco e três passos depois
  return { speed: 7, voices: [
    { wave: "triangle", volume: 0.065, notes: motor.join(" ") }, { wave: "sine", volume: 0.028, notes: eco.join(" ") },
    { wave: "square", volume: 0.01, notes: sinais.join(" ") }, { wave: "sine", volume: 0.13, notes: grave.join(" ") }, { wave: "noise", volume: 0.012, notes: ruido.join(" ") }
  ] };
}
function ligarMaquina() { if (opcoes.som && estado === "jogando") palco.playMusic(montarMaquina()); else palco.stopMusic(); }
function mudar(novo) { estado = novo; relogio = 0; }
function decolar(novoJogo) {
  if (novoJogo) { pontos = 0; vidas = VIDAS; onda = 0; espera = 40; inimigos = []; bonus = []; tempestade = null;
    for (let k in AGENDA) { faltam[k] = AGENDA[k][0] * 60; vezes[k] = 0; }
    if (vulcoes.length) { vulcoes = []; faixas = {}; ladrilhos.clear(); } }
  balas = []; raios = []; pedras = []; faiscas = []; nave.viva = true; nave.renasceu = true; nave.piscar = novoJogo ? 60 : 150; nave.y = Math.min(baixo, 260); nave.vy = -6;
  if (novoJogo) for (let i = 0; i < COMECAR_COM; i++) novoDrone(nave.x + entre(-80, 80), 260);
  palco.playSound("powerup"); mudar("jogando"); ligarMaquina();
}
mundo.keyAction("a", null, "←"); mundo.keyAction("w", null, "↑"); mundo.keyAction("s", null, "↓"); mundo.keyAction("d", null, "→");
mundo.keyAction("space", function () { if (estado === "inicio") mudar("partida"); else if (estado === "fim" && relogio > 60) decolar(true); }, "tiro");

function medirVista() { let s = mundo.scale; vista = { l: palco.left / s, r: palco.right / s, t: palco.top / s, b: palco.bottom / s }; }
mundo.onEnterFrame = function () {
  if (!palco) return;
  medirVista(); tempo++; relogio++; rolagem += opcoes.velocidade;
  moverEsquadra();
  cam.x += (nave.x - cam.x) * 0.045;      // a tela chega um pouco depois da nave
  if (estado === "partida") {             // o convite pisca por pouco mais de um segundo, e a nave decola
    if (relogio % 10 === 5) palco.playSound({ wave: "square", from: 660, to: 660, time: 0.06, volume: 0.05 });
    if (relogio > 80) decolar(true);
  } else if (estado !== "inicio" && cortina > 0) cortina = Math.max(0, cortina - 1 / 45);
  if (estado === "jogando") dirigir();
  regras(); efeitos();
  if (estado === "caiu" && relogio > 120) { if (vidas > 0) decolar(false); else mudar("fim"); }
  if (pontos > recorde) { recorde = pontos; if (tempo % 60 === 0 || estado !== "jogando") try { localStorage.setItem("blackfox:recorde", recorde); } catch (e) {} }
};

mundo.addChild(cam);
atualizarSombra(nave);
palco = createAstrStage(mundo, "center center");
mundo.scale = limite(palco.height / 640, 0.5, 1);             // numa tela baixa, tudo encolhe um pouco
medirVista();
palco.follow(cam);
placar.scale = Math.min(1, palco.width / 420);
palco.addPanel(placar, "top left", 164 * placar.scale, 92 * placar.scale, "Placar");

// ======================================================================== JANELA DE OPÇÕES
// Ela só se abre quando se clica no botão "Opções". No Canvas Infinito, é uma janela; numa página, um quadro.
function montarOpcoes(lugar) {
  lugar.innerHTML = '<div style="padding:10px 14px;font:14px/1.3 system-ui,sans-serif;display:grid;gap:9px">' +
    [["som", "Som da máquina"], ["claroes", "Clarões na tempestade"]].map(function (o) {
      return '<label style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" name="' + o[0] + '" style="width:18px;height:18px;margin:0">' + o[1] + '</label>';
    }).join("") +
    '<label style="display:grid;gap:4px"><span>Velocidade: <b></b></span><input type="range" name="velocidade" min="1" max="10" step="1" style="width:100%;margin:0"></label>' +
    '<label style="display:grid;gap:4px"><span>Tema</span><select name="tema" style="font:inherit;padding:5px 4px;width:100%">' + Object.keys(TEMAS).map(function (k) { return '<option value="' + k + '">' + TEMAS[k].nome + '</option>'; }).join("") + '</select></label></div>';
  let campos = Array.from(lugar.querySelectorAll("[name]")), numero = lugar.querySelector("b");
  campos.forEach(function (c) {
    if (c.type === "checkbox") c.checked = opcoes[c.name]; else c.value = opcoes[c.name];
    c.addEventListener("input", function () {
      opcoes[c.name] = c.type === "checkbox" ? c.checked : c.type === "range" ? +c.value : c.value;
      numero.textContent = opcoes.velocidade; if (c.name === "som") ligarMaquina(); if (c.name === "tema") { aplicarCores(); ladrilhos.clear(); }
      try { localStorage.setItem("blackfox:ajustes", JSON.stringify(opcoes)); } catch (e) {}
    });
    c.addEventListener("change", function () { c.blur(); });     // devolve o teclado ao jogo
  });
  numero.textContent = opcoes.velocidade;
}
let encerrar = palco.remove, quadroOpcoes = null;
if (noCanvas && window.widget && !window.widget._astrVazia) {
  let v = document.getElementById("viewport"), W = v.clientWidth, H = v.clientHeight;
  if (exist("Opções")) remove("Opções");
  window.appblackfoxopcoes = function (id) { quadroOpcoes = document.getElementById(id); montarOpcoes(quadroOpcoes); };
  let botao = document.createElement("button"); botao.type = "button"; botao.textContent = "Opções";
  botao.style.cssText = "position:absolute;top:12px;right:12px;z-index:1;padding:9px 16px;font:600 13px system-ui,sans-serif;background:var(--win-bg,#fff);color:var(--text,#1c1c22);border:1px solid var(--win-border,#c9cbd6);border-radius:8px;cursor:pointer";
  ["pointerdown", "mousedown", "touchstart"].forEach(function (t) { botao.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });     // o clique é do botão, não do Canvas
  botao.addEventListener("click", function () {
    botao.blur(); if (exist("Opções")) { remove("Opções"); return; }
    run("Opções", "appblackfoxopcoes", {}, 226, 226); widget("Opções", 226, 226, v.clientWidth - 238, 58);
  });
  palco._el.appendChild(botao);
  if (W >= 1000) widget("Controles", 420, 142, 12, H - 154);     // no canto, para não cobrir a nave
  palco.remove = function () { encerrar(); botao.remove(); if (exist("Opções")) remove("Opções"); };
} else {
  quadroOpcoes = document.createElement("details");
  quadroOpcoes.style.cssText = "position:" + (palco._el === document.body ? "fixed" : "absolute") + ";top:10px;right:10px;z-index:2;background:#fff;color:#26282b;border:1px solid #26282b;color-scheme:light";
  quadroOpcoes.innerHTML = '<summary style="padding:8px 14px;font:bold 14px system-ui,sans-serif;cursor:pointer">Opções</summary><div></div>';
  quadroOpcoes.firstChild.addEventListener("click", function () { let s = this; setTimeout(function () { s.blur(); }, 0); });
  montarOpcoes(quadroOpcoes.lastChild); palco._el.appendChild(quadroOpcoes);
  palco.remove = function () { encerrar(); quadroOpcoes.remove(); };
}
