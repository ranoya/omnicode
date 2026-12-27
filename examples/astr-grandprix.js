// Grand Prix: corrida vista de cima, inspirada no Rally Speedway (Commodore 64 e Atari 400/800). Feito com o Asteroids Engine.
//
// Cada pista é um desenho em texto, como no construtor de pistas do original: uma matriz em que cada letra é uma peça.
// O jogo lê o desenho, segue a pista a partir da largada, pinta tudo em pixels (asfalto, zebras, água, cenário e sombras)
// e espalha a decoração nas casas que sobram. A pista aleatória gera, na hora, um desenho igual a esses.

// ---- para experimentar ----
const PECA = 80;                          // o lado de cada peça, em pixels do jogo
const MEIA_PISTA = 26;                    // do meio até a borda do asfalto
const VOLTAS = 3, ADVERSARIOS = 4;
const VEL_MAX = 3.6, ACELERA = 0.042, FREIA = 0.1;      // pixels por quadro
const CURVA = 0.055;                      // quanto o volante gira o carro, por quadro
const VISTA = 265;                        // quantos pixels do jogo cabem na altura da tela. Menor: tudo maior
const OLEOS = 5, BARREIRAS = 5;           // quantos por pista

// ---- as pistas ----
//  -  |  /  \   retas (as inclinadas vão de canto a canto)          o   curva, de 45 ou 90 graus
//  >  <  ^  v   a largada, e para que lado se corre                 +   cruzamento      H   viaduto: a vertical passa por cima
//  S   salto: rampa, vão e pouso                                    ~   água. Com água dos dois lados de uma reta, surge uma ponte
//  A bosque   C casas   F fábrica   P plantação   E prédios         .   o jogo escolhe a decoração
const PISTAS = [
  { nome: "Campo Verde", clima: "campo", mapa: String.raw`
...o---------->-------o...
../..C..C.C............\..
./...............P.P....\.
o.....~~~...A.....P......o
|...C.~~~~...............|
|......~~........C..F....|
|..P.....................|
o.........o---o..........o
.\...A.../..C..\......../.
..\...../.......\A...../..
...o---o.........o----o...` },
  { nome: "Dois Lagos", clima: "campo", mapa: String.raw`
...o----->------o..
../..............\.
.o..C.C..A...~~~..o
..o------o...~~~..|
..........o..~~~..|
..C.A..P..|..~~~..o
..........|...~../.
..o-------H-----o..
./........|...~....
o...~~~~..|..~~~...
|...~~~~..|..~~~~..
o...~~~~..o........
.\....A../..CPP....
..o-----o..........` },
  { nome: "Deserto", clima: "deserto", mapa: String.raw`
............~......
..o----->---S----o.
./...C.C....~....|.
o...........~....|.
o................|.
.\..........o----o.
..o......../.......
..o.......o........
./...F....o...C....
o..........\.......
|....C......\......
|............o--o..
o.....~~.........\.
.\....~...........o
..\...............o
...\......~....../.
....o-----S-----o..
..........~........
.........~~........` },
  { nome: "Cidade", clima: "cidade", mapa: String.raw`
o------>---o..
|.E.E.C.E...\.
|..E...E..E..o
o-----o..E...|
......|......|
o-----+------o
|.....|.......
|.E.E.|.E..E..
|..E..|..E....
|.....o-----o.
|.E.F.....E.|.
|......~~...o.
|.E....~.../..
o------S--o...
.......~......
.......~......` },
  { nome: "Serra Nevada", clima: "neve", mapa: String.raw`
.............o--o...
............/....\..
....o--->--o......\.
.../..........C....o
../.........C......|
./.................o
o......A.o--o...../.
|......./....\.../..
|..~~../....C.o-o...
|..~~.o.............
|..~..o.............
|......\.C..........
o.......\.....o--o..
.\.......o---o....\.
..\......C.........o
...o-o.....~~~.....|
......\.....~......o
.......\....~...../.
........o---S----o..
............~.......` },
  { nome: "Aleatória", clima: null, mapa: null }
];

// ---- opções ----
let opcoes = { som: true, tema: "oito", camera: "carro", voltas: VOLTAS, pista: 0 };
try { Object.assign(opcoes, JSON.parse(localStorage.getItem("grandprix:ajustes")) || {}); } catch (e) {}
let recordes = {}; try { recordes = JSON.parse(localStorage.getItem("grandprix:recordes")) || {}; } catch (e) {}
function guardar() { try { localStorage.setItem("grandprix:ajustes", JSON.stringify(opcoes)); localStorage.setItem("grandprix:recordes", JSON.stringify(recordes)); } catch (e) {} }
if (!PISTAS[opcoes.pista]) opcoes.pista = 0;

// ======================================================================== CORES
// O desenho da pista guarda, em cada pixel, o número de uma cor. Trocar de tema ou de clima é só trocar a tabela.
const PRETO = "#141517";
const CORES = ("grama gramaEscura gramaClara asfalto asfaltoEscuro asfaltoClaro branco vermelho amarelo borda terra terraEscura agua aguaClara aguaFunda areia " +
  "copaEscura copa copaClara tronco preto cinza cinzaClaro cinzaEscuro telha telhaEscura telhaClara azul azulEscuro azulClaro ocre ocreEscuro madeira pele laranja verde roxo oleo oleoClaro flor").split(" ");
const N = {}; CORES.forEach(function (c, i) { N[c] = i; });
const BASE = { grama: "#46c23e", gramaEscura: "#339e35", gramaClara: "#74dc55", asfalto: "#7c7c86", asfaltoEscuro: "#6d6d77", asfaltoClaro: "#8b8b95", branco: "#ffffff", vermelho: "#e3262b", amarelo: "#ffe03a", borda: "#8a3a2c", terra: "#d9a862", terraEscura: "#b98545", agua: "#2f62e6", aguaClara: "#7fb2ff", aguaFunda: "#2449bd", areia: "#f2d996",
  copaEscura: "#14632f", copa: "#239345", copaClara: "#58c653", tronco: "#7a4a25", preto: "#17171b", cinza: "#a3a6b1", cinzaClaro: "#cfd2db", cinzaEscuro: "#5b5e69", telha: "#d8432f", telhaEscura: "#a02c22", telhaClara: "#f2775c", azul: "#3b6fe0", azulEscuro: "#274ca6", azulClaro: "#7aa5ff", ocre: "#e8b45c", ocreEscuro: "#bd8738", madeira: "#a8683a", pele: "#f3c79b", laranja: "#ff8a24", verde: "#27b35b", roxo: "#9a4fd0", oleo: "#25222f", oleoClaro: "#6a5b96", flor: "#ff8fc0" };
const CLIMAS = {
  campo: {},
  deserto: { grama: "#f0a63c", gramaEscura: "#d4862a", gramaClara: "#ffc566", copaEscura: "#2c6b35", copa: "#4b9a3f", copaClara: "#8cc850", terra: "#c97b34", terraEscura: "#a55f25", areia: "#ffd98c", borda: "#7a3420", flor: "#ff5f6d" },
  cidade: { grama: "#57b84a", gramaEscura: "#43993c", gramaClara: "#7fd062", terra: "#bdb8ab", terraEscura: "#9d988c", areia: "#d6d1c4" },
  neve: { grama: "#eef4fb", gramaEscura: "#cfdceb", gramaClara: "#ffffff", copaEscura: "#1c5a4a", copa: "#3f8f78", copaClara: "#f4faff", terra: "#c6d3e2", terraEscura: "#a9bad0", areia: "#dbe7f4", agua: "#5aa6e8", aguaClara: "#c9ecff", aguaFunda: "#4289cc", flor: "#cfdceb" }
};
const TEMAS = { oito: { nome: "8 Bits" }, vazio: { nome: "Transparente", semGrama: true } };
if (!TEMAS[opcoes.tema]) opcoes.tema = "oito";
let climaAtual = "campo", tabela = new Uint32Array(256);      // 0 a 127: as cores; de 128 em diante, as mesmas na sombra
function cor(nome) { return CLIMAS[climaAtual][nome] || BASE[nome]; }
function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
function montarTabela() {
  CORES.forEach(function (c, i) {
    let v = rgb(cor(c)), poe = function (k, r, g, b, a) { tabela[k] = (a << 24 | b << 16 | g << 8 | r) >>> 0; };
    if (TEMAS[opcoes.tema].semGrama && i < 3) { poe(i, 128, 132, 140, i ? 70 : 0); poe(128 + i, 0, 0, 0, 78); return; }      // sem a grama, aparece o que houver atrás
    poe(i, v[0], v[1], v[2], 255); poe(128 + i, v[0] * 0.6, v[1] * 0.6, v[2] * 0.68, 255);
  });
}

// ---- contas de uso geral ----
let semente = 1;
function sorte() { semente = (semente + 0x6D2B79F5) | 0; let t = Math.imul(semente ^ (semente >>> 15), 1 | semente); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }      // o mesmo desenho a cada vez, para a mesma semente
function entre(a, b) { return a + Math.random() * (b - a); }
function sEntre(a, b) { return a + sorte() * (b - a); }
function sUm(v) { return v[Math.floor(sorte() * v.length)]; }
function limite(v, a, b) { return Math.max(a, Math.min(b, v)); }
function volta(a) { a %= 6.283185; return a > Math.PI ? a - 6.283185 : a < -Math.PI ? a + 6.283185 : a; }      // o ângulo mais curto
function acaso(x, y) { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }

// ======================================================================== A LEITURA DO DESENHO
// Direções de 45 em 45 graus, no sentido anti-horário a partir da direita
const DIRS = [[1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1]];
const SEGUE = { "-": [0, 4], "|": [2, 6], "/": [1, 5], "\\": [3, 7], "+": [0, 2, 4, 6], "x": [1, 3, 5, 7], "H": [0, 2, 4, 6], "S": [0, 2, 4, 6], ">": [0], "^": [2], "<": [4], "v": [6] };
function saidas(c, d) {                   // entrando numa peça na direção d, por onde se sai
  if (c === "o") return [d, (d + 1) % 8, (d + 7) % 8, (d + 2) % 8, (d + 6) % 8].slice(1);
  return SEGUE[c] && SEGUE[c].indexOf(d) >= 0 ? [d] : [];
}
function lerMapa(texto) {
  let linhas = texto.split("\n").filter(function (l) { return l.length; }), M = 4, w = Math.max.apply(null, linhas.map(function (l) { return l.length; }));      // M: a margem de cenário em volta
  let casas = []; for (let y = 0; y < linhas.length + 2 * M; y++) { casas.push([]); for (let x = 0; x < w + 2 * M; x++) casas[y].push((linhas[y - M] || "")[x - M] || "."); }
  let pista = function (c) { return "-|/\\+xHSo><^v".indexOf(c) >= 0; }, total = 0, ini = null;
  casas.forEach(function (l, y) { l.forEach(function (c, x) { if (pista(c)) total += "+xH".indexOf(c) >= 0 ? 2 : 1; if ("><^v".indexOf(c) >= 0) ini = [x, y, SEGUE[c][0]]; }); });
  if (!ini) return null;
  let caminho = [], vezes = {}, passos = 0;
  let anda = function (x, y, d) {         // segue a pista; numa curva ambígua, experimenta cada saída até a volta se fechar
    if (++passos > 60000) return false; let c = (casas[y] || [])[x]; if (!c || !pista(c)) return false;
    if (caminho.length && x === ini[0] && y === ini[1]) return d === ini[2] && caminho.length === total;
    let k = x + "," + y; if ((vezes[k] || 0) >= ("+xH".indexOf(c) >= 0 ? 2 : 1)) return false; vezes[k] = (vezes[k] || 0) + 1;
    let s = saidas(c, d);
    for (let i = 0; i < s.length; i++) { caminho.push({ x: x, y: y, c: c, entra: d, sai: s[i] }); if (anda(x + DIRS[s[i]][0], y + DIRS[s[i]][1], s[i])) return true; caminho.pop(); }
    vezes[k]--; return false;
  };
  return anda(ini[0], ini[1], ini[2]) ? { casas: casas, w: w + 2 * M, h: casas.length, caminho: caminho } : null;
}

// ---- a pista aleatória: o contorno de um punhado de blocos vizinhos, com os cantos cortados e desvios nas retas ----
function mapaAleatorio() {
  for (let tenta = 0; tenta < 400; tenta++) {
    let L = 5, A = 4, P = 5, tem = {}, lista = [[Math.floor(entre(1, L - 1)), Math.floor(entre(1, A - 1))]], quantos = Math.floor(entre(6, 11)); tem[lista[0]] = 1;
    while (lista.length < quantos) { let b = lista[Math.floor(Math.random() * lista.length)], d = DIRS[Math.floor(Math.random() * 4) * 2], n = [b[0] + d[0], b[1] + d[1]]; if (n[0] < 0 || n[1] < 0 || n[0] >= L || n[1] >= A || tem[n]) continue; tem[n] = 1; lista.push(n); }
    let e = function (x, y) { return !!tem[[x, y]]; }, prox = {}, lados = 0, ok = true;      // cada lado livre de um bloco é um trecho, no sentido horário
    lista.forEach(function (b) { let x = b[0], y = b[1]; [[!e(x, y - 1), x, y, x + 1, y], [!e(x + 1, y), x + 1, y, x + 1, y + 1], [!e(x, y + 1), x + 1, y + 1, x, y + 1], [!e(x - 1, y), x, y + 1, x, y]].forEach(function (s) { if (!s[0]) return; if (prox[[s[1], s[2]]]) ok = false; prox[[s[1], s[2]]] = [s[3], s[4]]; lados++; }); });
    if (!ok) continue; let p0 = Object.keys(prox)[0].split(",").map(Number), p = p0, volta0 = []; do { volta0.push(p); p = prox[p]; } while (p && (p[0] !== p0[0] || p[1] !== p0[1]) && volta0.length < 99);
    if (volta0.length !== lados) continue;      // havia um buraco no meio
    let cantos = volta0.filter(function (q, i) { let a = volta0[(i + lados - 1) % lados], b = volta0[(i + 1) % lados]; return (a[0] !== b[0]) && (a[1] !== b[1]); }), n = cantos.length, corte = cantos.map(function () { return Math.random() < 0.3 ? 0 : Math.random() < 0.5 ? 1 : 2; });
    let casas = {}, seq = [], cruza = false, poe = function (x, y, d) { seq.push([x, y, d]); if (casas[[x, y]]) cruza = true; casas[[x, y]] = 1; };
    for (let i = 0; i < n; i++) {         // de canto a canto
      let a = cantos[i], b = cantos[(i + 1) % n], c = cantos[(i + 2) % n], dx = Math.sign(b[0] - a[0]), dy = Math.sign(b[1] - a[1]), tam = (Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1])) * P, ca = corte[i], cb = corte[(i + 1) % n], d = DIRS.findIndex(function (q) { return q[0] === dx && q[1] === dy; }), x = a[0] * P + dx * ca, y = a[1] * P + dy * ca, resta = tam - ca - cb;
      let desvio = resta >= 8 && Math.random() < 0.6 ? Math.floor(resta / 2) - 2 : -1, l = (d + 2) % 8;      // uma chicane, para fora da pista
      for (let k = 0; k < resta; k++) {
        if (k === desvio) { let e1 = (d + 1) % 8, e2 = (d + 7) % 8; poe(x, y, e1); x += DIRS[e1][0]; y += DIRS[e1][1]; poe(x, y, d); x += dx; y += dy; poe(x, y, d); x += dx; y += dy; poe(x, y, e2); x += DIRS[e2][0]; y += DIRS[e2][1]; k += 3; continue; }
        poe(x, y, d); x += dx; y += dy;
      }
      let ex = Math.sign(c[0] - b[0]), ey = Math.sign(c[1] - b[1]), dd = DIRS.findIndex(function (q) { return q[0] === dx + ex && q[1] === dy + ey; }); for (let k = 0; k < cb; k++) { poe(x, y, dd); x += DIRS[dd][0]; y += DIRS[dd][1]; }
    }
    if (cruza || seq.length < 46) continue;
    let letra = seq.map(function (q, i) { let a = seq[(i + seq.length - 1) % seq.length][2]; return a === q[2] ? "-/|\\"[q[2] % 4] : "o"; }), larg = -1, melhor = 0;
    for (let i = 0; i < seq.length; i++) { let k = 0; while (k < 12 && letra[(i + k) % seq.length] === letra[i] && seq[i][2] % 2 === 0) k++; if (k > melhor) { melhor = k; larg = (i + Math.min(k - 2, 5)) % seq.length; } }
    if (melhor < 6) continue; letra[larg] = ">/^\\</v\\"[seq[larg][2]];
    let retas = letra.map(function (c, i) { let v = [-2, -1, 0, 1, 2].every(function (k) { return letra[(i + k + seq.length) % seq.length] === c; }); return v && (c === "-" || c === "|") && Math.abs(i - larg) > 6 && Math.abs(i - larg) < seq.length - 6 ? i : -1; }).filter(function (i) { return i >= 0; }), especial = {};
    for (let k = 0; k < 2 && retas.length; k++) { let i = retas.splice(Math.floor(Math.random() * retas.length), 1)[0], q = seq[i], o = DIRS[(q[2] + 2) % 8], lado = [[1, 0], [2, 0], [-1, 0], [-2, 0]].map(function (z) { return [q[0] + o[0] * z[0], q[1] + o[1] * z[0]]; }); if (lado.some(function (z) { return casas[z]; })) continue; if (!k) letra[i] = "S"; lado.forEach(function (z) { especial[z] = "~"; }); }      // um salto e uma ponte
    let xs = seq.map(function (q) { return q[0]; }), ys = seq.map(function (q) { return q[1]; }), x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys), g = []; for (let y = y0; y <= Math.max.apply(null, ys); y++) g.push(Array(Math.max.apply(null, xs) - x0 + 1).fill("."));
    seq.forEach(function (q, i) { g[q[1] - y0][q[0] - x0] = letra[i]; }); Object.keys(especial).forEach(function (k) { k = k.split(",").map(Number); if (g[k[1] - y0] && g[k[1] - y0][k[0] - x0] === ".") g[k[1] - y0][k[0] - x0] = "~"; });
    let texto = g.map(function (l) { return l.join(""); }).join("\n"); if (lerMapa(texto)) return texto;
  }
  return PISTAS[0].mapa;
}

// ======================================================================== O TRAÇADO
// Do caminho de peças sai uma linha: um ponto a cada PASSO pixels, com direção, curvatura e altura (viaduto).
const PASSO = 4;
let pista = null;                         // tudo da pista atual: tamanho, pontos, desenho, obstáculos
function tracar(mapa) {
  let pts = [], marcas = [], T = PECA, corre = function (x, y) { let u = pts[pts.length - 1]; if (!u || Math.hypot(u[0] - x, u[1] - y) > 0.01) pts.push([x, y]); };
  mapa.caminho.forEach(function (q) {
    let cx = (q.x + 0.5) * T, cy = (q.y + 0.5) * T, a = DIRS[q.entra], b = DIRS[q.sai]; q.de = pts.length;
    corre(cx - a[0] * T / 2, cy - a[1] * T / 2);
    if (q.entra !== q.sai) {              // a curva é um arco que encosta nas duas retas
      let ma = Math.hypot(a[0], a[1]), mb = Math.hypot(b[0], b[1]), t = Math.min(ma, mb) * T / 2, giro = ((q.sai - q.entra + 12) % 8 - 4) * Math.PI / 4, R = t / Math.tan(Math.abs(giro) / 2), h0 = Math.atan2(a[1], a[0]), s = -Math.sign(giro);
      let x0 = cx - a[0] / ma * t, y0 = cy - a[1] / ma * t, ox = x0 - Math.sin(h0) * R * s, oy = y0 + Math.cos(h0) * R * s;
      for (let k = 0; k <= 16; k++) { let g = h0 + s * Math.abs(giro) * k / 16; corre(ox + Math.sin(g) * R * s, oy - Math.cos(g) * R * s); }
    }
    q.ate = pts.length;
  });
  let ac = [0], n = pts.length; for (let i = 1; i <= n; i++) ac.push(ac[i - 1] + Math.hypot(pts[i % n][0] - pts[i - 1][0], pts[i % n][1] - pts[i - 1][1]));
  let total = ac[n], K = Math.round(total / PASSO), P = [], j = 0;
  for (let i = 0; i < K; i++) { let s = i * total / K; while (ac[j + 1] < s) j++; let u = (s - ac[j]) / (ac[j + 1] - ac[j] || 1), a = pts[j], b = pts[(j + 1) % n]; P.push({ x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, j: j }); }
  P.forEach(function (p, i) { let a = P[(i + K - 1) % K], b = P[(i + 1) % K]; p.h = Math.atan2(b.y - a.y, b.x - a.x); p.nx = -Math.sin(p.h); p.ny = Math.cos(p.h); });
  P.forEach(function (p, i) { let a = P[(i + K - 3) % K], b = P[(i + 3) % K]; p.curva = volta(b.h - a.h) / (6 * PASSO); });
  P.forEach(function (p, i) { p.zebra = 0; for (let k = -9; k <= 9; k++) { let c = P[(i + k + K) % K].curva; if (Math.abs(c) > Math.abs(p.zebra)) p.zebra = c; } if (Math.abs(p.zebra) < 0.007) p.zebra = 0; });
  P.forEach(function (p, i) { p.caixa = 0; for (let k = -16; k <= 16; k++) p.caixa = Math.max(p.caixa, Math.abs(P[(i + k + K) % K].curva) * Math.cos(k / 17 * 1.57)); });      // a caixa de areia, que cresce e some aos poucos
  let especiais = { saltos: [], pontes: [], viadutos: [] };
  mapa.caminho.forEach(function (q) {
    let cx = (q.x + 0.5) * T, cy = (q.y + 0.5) * T, i = 0, menor = 1e9; P.forEach(function (p, k) { let d = Math.hypot(p.x - cx, p.y - cy) + Math.abs(volta(p.h - Math.atan2(DIRS[q.entra][1], DIRS[q.entra][0]))) * 9; if (d < menor) { menor = d; i = k; } });
    let l = DIRS[(q.entra + 2) % 8], a = (mapa.casas[q.y + l[1]] || [])[q.x + l[0]], b = (mapa.casas[q.y - l[1]] || [])[q.x - l[0]];
    if (q.c === "S") especiais.saltos.push(i); else if (q.entra === q.sai && q.entra % 2 === 0 && a === "~" && b === "~") especiais.pontes.push(i);
    if (q.c === "H" && q.entra % 4 === 2) especiais.viadutos.push(i);
    if ("+xH".indexOf(q.c) >= 0) for (let k = -12; k <= 12; k++) P[(i + k + K) % K].cruza = true;
  });
  especiais.pontes.forEach(function (i) { for (let k = -13; k <= 13; k++) P[(i + k + K) % K].ponte = true; });
  especiais.viadutos.forEach(function (i) { for (let k = -13; k <= 13; k++) P[(i + k + K) % K].alto = true; });
  return Object.assign({ P: P, K: K, L: total, W: mapa.w * T, H: mapa.h * T, mapa: mapa }, especiais);
}

// ======================================================================== O PINTOR DE PIXELS
let tela = null, TW = 0, TH = 0;          // onde se pinta agora: um número de cor por pixel
const SOMBRA = 255;                       // pintar com ela não troca a cor, só escurece
function px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= TW || y >= TH) return; let i = y * TW + x; if (c === SOMBRA) tela[i] |= 128; else tela[i] = c; }
function ret(x, y, w, h, c) {
  let x0 = Math.max(0, Math.round(x)), x1 = Math.min(TW, Math.round(x + w)), y0 = Math.max(0, Math.round(y)), y1 = Math.min(TH, Math.round(y + h));
  for (let j = y0; j < y1; j++) if (c === SOMBRA) for (let i = x0; i < x1; i++) tela[j * TW + i] |= 128; else if (x1 > x0) tela.fill(c, j * TW + x0, j * TW + x1);
}
function disco(x, y, r, c, ry) { ry = ry || r; for (let j = Math.floor(-ry); j <= ry; j++) { let m = r * Math.sqrt(Math.max(0, 1 - (j * j) / (ry * ry))); if (m > 0.4) ret(x - m, y + j, 2 * m, 1, c); } }
function poli(p, c) {                     // um polígono: [x, y, x, y...]
  let n = p.length / 2, a = Infinity, b = -Infinity; for (let i = 0; i < n; i++) { a = Math.min(a, p[i * 2 + 1]); b = Math.max(b, p[i * 2 + 1]); }
  for (let y = Math.round(a); y < b; y++) { let v = [], q = y + 0.5; for (let i = 0; i < n; i++) { let x1 = p[i * 2], y1 = p[i * 2 + 1], k = (i + 1) % n, x2 = p[k * 2], y2 = p[k * 2 + 1]; if ((y1 <= q) !== (y2 <= q)) v.push(x1 + (q - y1) / (y2 - y1) * (x2 - x1)); } v.sort(function (m, o) { return m - o; }); for (let i = 0; i + 1 < v.length; i += 2) ret(v[i], y, v[i + 1] - v[i], 1, c); }
}
function sombraDe(w, h, alto) { return function (x, y) { for (let k = 1; k <= alto; k++) ret(x + k * 0.75, y + k, w, h, SOMBRA); }; }      // a sombra de um bloco, esticada para baixo e para a direita
let RUIDO = null;
function ruido(x, y, t) {                 // manchas suaves, de 0 a 1
  if (!RUIDO) { RUIDO = new Float32Array(4096); for (let i = 0; i < 4096; i++) RUIDO[i] = acaso(i & 63, i >> 6); }
  x /= t; y /= t; let i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, q = function (a, b) { return RUIDO[(b & 63) * 64 + (a & 63)]; }; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v;
}

// ---- a decoração: cada peça põe a sombra numa fila e o desenho em outra, e avisa em que se bate ----
let obra = null;
function pondo(sombra, desenho) { obra.sombras.push(sombra); obra.desenhos.push(desenho); }
function livre(x, y, r) {                 // há espaço para algo de raio r?
  if (x < r + 4 || y < r + 4 || x > TW - r - 4 || y > TH - r - 4) return false; let f = MEIA_PISTA + 9 + r;
  for (let a = 0; a < 9; a++) { let X = Math.floor(x + (a ? Math.cos(a * 0.785) * r : 0)), Yy = Math.floor(y + (a ? Math.sin(a * 0.785) * r : 0)), i = Yy * TW + X; if (obra.dist[i] < (a ? MEIA_PISTA + 9 : f) || obra.chao[i] === AGUA) return false; }
  return !obra.ocupado.some(function (o) { return Math.abs(o.x - x) < o.w + r && Math.abs(o.y - y) < o.h + r; });
}
function ocupa(x, y, w, h) { obra.ocupado.push({ x: x, y: y, w: w, h: h }); }
function bate(o) { pista.solidos.push(o); let a = Math.floor(o.x / PECA) + "," + Math.floor(o.y / PECA); (pista.porCasa[a] = pista.porCasa[a] || []).push(o); }
function arvore(x, y, r) {
  if (!livre(x, y, r * 0.8)) return; ocupa(x, y, r * 0.7, r * 0.7); bate({ x: x, y: y, r: r * 0.62, tipo: "arvore" });
  let g = []; for (let i = 0; i < 7; i++) { let a = i * 0.9 + sorte(), d = r * 0.55; g.push([Math.cos(a) * d, Math.sin(a) * d, r * sEntre(0.42, 0.58)]); }
  pondo(function () { g.forEach(function (q) { disco(x + q[0] + 5, y + q[1] + 7, q[2] + 1, SOMBRA); }); }, function () {
    disco(x, y, r * 0.7, N.copaEscura); g.forEach(function (q) { disco(x + q[0], y + q[1], q[2] + 0.6, N.copaEscura); }); g.forEach(function (q) { disco(x + q[0] - 1, y + q[1] - 1.4, q[2] * 0.82, N.copa); }); disco(x - 1, y - 1, r * 0.45, N.copa);
    g.forEach(function (q, i) { if (i % 2 || q[1] < 0) disco(x + q[0] - 1.6, y + q[1] - 2.4, q[2] * 0.42, N.copaClara); }); for (let i = 0; i < r; i++) px(x + Math.cos(i * 2.4) * r * 0.6 * ((i * 7 % 10) / 10), y + Math.sin(i * 2.4) * r * 0.6 * ((i * 3 % 10) / 10), i % 2 ? N.copaEscura : N.copaClara);
  });
}
function pinheiro(x, y, r) {
  if (!livre(x, y, r * 0.8)) return; ocupa(x, y, r * 0.7, r * 0.7); bate({ x: x, y: y, r: r * 0.55, tipo: "arvore" });
  let estrela = function (m, c, dx, dy) { let p = []; for (let i = 0; i < 16; i++) { let a = i * Math.PI / 8, d = i % 2 ? m * 0.62 : m; p.push(x + dx + Math.cos(a) * d, y + dy + Math.sin(a) * d); } poli(p, c); };
  pondo(function () { poli([x - r * 0.7, y + r * 0.5, x + r * 0.7, y - r * 0.5, x + r * 1.5, y + r * 1.7], SOMBRA); estrela(r, SOMBRA, 3, 4); }, function () { estrela(r, N.copaEscura, 0, 0); estrela(r * 0.76, N.copa, -0.5, -1); estrela(r * 0.45, N.copaClara, -1, -1.5); px(x - 1, y - 2, N.branco); });
}
function cacto(x, y) {
  if (!livre(x, y, 6)) return; ocupa(x, y, 6, 6); bate({ x: x, y: y, r: 4, tipo: "arvore" });
  let f = function (dx, dy, c) { ret(x - 2 + dx, y - 8 + dy, 4, 15, c); ret(x - 7 + dx, y - 3 + dy, 5, 3, c); ret(x - 7 + dx, y - 7 + dy, 3, 6, c); ret(x + 2 + dx, y + dy, 5, 3, c); ret(x + 4 + dx, y - 5 + dy, 3, 6, c); };
  pondo(function () { f(4, 5, SOMBRA); }, function () { f(1, 0, N.copaEscura); f(0, 0, N.copa); ret(x - 1, y - 7, 1, 12, N.copaClara); px(x, y - 9, N.flor); });
}
function pedra(x, y, r) {
  if (!livre(x, y, r)) return; ocupa(x, y, r, r); bate({ x: x, y: y, r: r * 0.8, tipo: "pedra" });
  let p = [], k = Math.floor(sEntre(6, 9)); for (let i = 0; i < k; i++) { let a = i / k * 6.283, d = r * sEntre(0.75, 1.1); p.push(Math.cos(a) * d, Math.sin(a) * d * 0.85); } let f = function (dx, dy, e, c) { poli(p.map(function (v, i) { return v * e + (i % 2 ? y + dy : x + dx); }), c); };
  pondo(function () { f(3, 4, 1, SOMBRA); }, function () { let d = climaAtual === "deserto"; f(0, 0, 1, d ? N.borda : N.cinzaEscuro); f(-0.6, -1, 0.8, d ? N.terra : N.cinza); f(-1.4, -2, 0.4, d ? N.gramaClara : N.cinzaClaro); });
}
function moita(x, y) { if (!livre(x, y, 4)) return; ocupa(x, y, 3, 3); let f = sorte() < 0.4; pondo(function () { disco(x + 2, y + 3, 4, SOMBRA, 3); }, function () { disco(x, y, 4, N.copaEscura, 3.4); disco(x - 0.6, y - 0.8, 3, N.copa, 2.4); if (f) { px(x - 2, y - 1, N.flor); px(x + 1, y - 2, N.flor); px(x + 1, y + 1, N.branco); } else px(x - 1, y - 2, N.copaClara); }); }
const TELHAS = [["telha", "telhaEscura", "telhaClara"], ["azul", "azulEscuro", "azulClaro"], ["ocre", "ocreEscuro", "areia"], ["cinza", "cinzaEscuro", "cinzaClaro"], ["madeira", "tronco", "ocre"]];
function telhado(x, y, w, h, t, deitado) {      // duas águas, com a cumeeira no meio
  let a = N[t[0]], b = N[t[1]], c = N[t[2]]; ret(x - 1, y - 1, w + 2, h + 2, N.preto);
  if (deitado) { ret(x, y, w, h / 2, a); ret(x, y + h / 2, w, h / 2, b); for (let i = 3; i < h / 2; i += 4) for (let k = 0; k < w; k += 2) { px(x + k, y + i, b); px(x + k + 1, y + h / 2 + i, a); } ret(x, y + h / 2 - 1, w, 2, c); }
  else { ret(x, y, w / 2, h, a); ret(x + w / 2, y, w / 2, h, b); for (let i = 3; i < w / 2; i += 4) for (let k = 0; k < h; k += 2) { px(x + i, y + k, b); px(x + w / 2 + i, y + k + 1, a); } ret(x + w / 2 - 1, y, 2, h, c); }
}
const CARROS_PARADOS = ["vermelho", "azul", "amarelo", "branco", "laranja", "verde"];
function carroParado(x, y, deitado) {
  let c = N[sUm(CARROS_PARADOS)], w = deitado ? 15 : 8, h = deitado ? 8 : 15; bate({ x: x, y: y, w: w / 2, h: h / 2, tipo: "carro" });
  pondo(function () { ret(x - w / 2 + 2, y - h / 2 + 3, w, h, SOMBRA); }, function () { ret(x - w / 2, y - h / 2, w, h, N.preto); ret(x - w / 2 + 1, y - h / 2, w - 2, h, c); ret(x - w / 2, y - h / 2 + 1, w, h - 2, c); if (deitado) { ret(x - 3, y - 3, 2, 6, N.azulEscuro); ret(x + 2, y - 3, 2, 6, N.azulEscuro); } else { ret(x - 3, y - 3, 6, 2, N.azulEscuro); ret(x - 3, y + 3, 6, 2, N.azulEscuro); } });
}
function casa(cx, cy) {                   // casa com chaminé e, com sorte, piscina, guarda-sol e um carro na porta
  let deitado = sorte() < 0.6, w = Math.round(sEntre(30, 40) / 2) * 2, h = Math.round(sEntre(24, 30) / 2) * 2; if (!deitado) { let q = w; w = h; h = q; } let x = Math.round(cx - w / 2 + sEntre(-6, 6)), y = Math.round(cy - h / 2 - 8 + sEntre(-4, 4)), mx = x + w / 2, my = y + h / 2; if (!livre(mx, my, Math.max(w, h) / 2 + 3)) return false;
  let t = sUm(TELHAS), g = Math.round(x + w * sEntre(0.15, 0.7)); ocupa(mx, my, w / 2 + 3, h / 2 + 3); bate({ x: mx, y: my, w: w / 2, h: h / 2, tipo: "casa" });
  pondo(function () { sombraDe(w, h, 9)(x, y); }, function () { telhado(x, y, w, h, t, deitado); ret(g + 2, y + 6, 5, 5, N[t[1]]); ret(g, y + 4, 5, 5, N.preto); ret(g + 1, y + 5, 3, 3, N.cinzaClaro); });
  if (climaAtual !== "neve" && sorte() < 0.6) { let pw = Math.round(sEntre(17, 23)), ph = Math.round(sEntre(11, 15)), X = Math.round(mx - pw / 2 + sEntre(-14, 14)), Yy = y + h + 9; if (livre(X + pw / 2, Yy + ph / 2, 12)) { ocupa(X + pw / 2, Yy + ph / 2, pw / 2 + 3, ph / 2 + 3); obra.pisos.push(function () { ret(X - 3, Yy - 3, pw + 6, ph + 6, N.cinzaClaro); ret(X - 1, Yy - 1, pw + 2, ph + 2, N.branco); ret(X, Yy, pw, ph, N.agua); ret(X, Yy, pw, 2, N.aguaFunda); for (let i = 0; i < 7; i++) ret(X + 2 + i * 5 % (pw - 4), Yy + 4 + i * 3 % (ph - 5), 3, 1, N.aguaClara); for (let j = Yy; j < Yy + ph; j++) obra.chao.fill(AGUA, j * TW + X, j * TW + X + pw); }); guardaSol(X + pw + 8, Yy + 5); } }
  if (sorte() < 0.55) { let X = x + w + 8, Yy = my + 2; if (livre(X, Yy, 9)) { ocupa(X, Yy, 6, 9); carroParado(X, Yy, false); } }
  return true;
}
function guardaSol(x, y) { if (!livre(x, y, 5)) return; ocupa(x, y, 5, 5); let c = N[sUm(["vermelho", "azul", "laranja"])]; pondo(function () { disco(x + 3, y + 4, 5, SOMBRA); }, function () { disco(x, y, 5, N.branco); for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (i * i + j * j < 26 && Math.floor((Math.atan2(j, i) + 3.15) / 0.7854) % 2) px(x + i, y + j, c); px(x, y, N.preto); }); }
function fabrica(cx, cy) {
  let w = 58, h = 40, x = Math.round(cx - w / 2), y = Math.round(cy - h / 2); if (!livre(cx, cy, 33)) return false; ocupa(cx, cy, w / 2 + 4, h / 2 + 4); bate({ x: cx, y: cy, w: w / 2, h: h / 2, tipo: "casa" }); pista.chamines.push([x + 50, y + 6]);
  pondo(function () { sombraDe(w, h, 13)(x, y); }, function () { ret(x - 1, y - 1, w + 2, h + 2, N.preto); ret(x, y, w, h, N.cinza); for (let i = 0; i < 40; i += 8) { ret(x + i, y, 3, h, N.cinzaClaro); ret(x + i + 3, y, 5, h, N.cinzaEscuro); ret(x + i + 4, y + 3, 3, h - 6, N.azulClaro); } ret(x + 40, y, 1, h, N.preto); disco(x + 49, y + 29, 7, N.cinzaEscuro); disco(x + 48, y + 28, 5.6, N.cinzaClaro); disco(x + 50, y + 8, 5, N.preto); disco(x + 50, y + 8, 3.6, N.telha); disco(x + 50, y + 8, 2, N.preto); });
  return true;
}
function predio(cx, cy) {
  let w = Math.round(sEntre(30, 46)), h = Math.round(sEntre(30, 44)), x = Math.round(cx - w / 2 + sEntre(-5, 5)), y = Math.round(cy - h / 2 + sEntre(-5, 5)), mx = x + w / 2, my = y + h / 2, alto = Math.round(sEntre(12, 24)); if (!livre(mx, my, Math.max(w, h) / 2 + 2)) return false; ocupa(mx, my, w / 2 + 3, h / 2 + 3); bate({ x: mx, y: my, w: w / 2, h: h / 2, tipo: "casa" });
  obra.pisos.push(function () { for (let j = -39; j < 39; j++) for (let i = -39; i < 39; i++) { let o = Math.floor(cy + j) * TW + Math.floor(cx + i); if (tela[o] < 3) { tela[o] = i === -39 || j === -39 || i === 38 || j === 38 ? N.cinza : (i + 39) % 13 === 0 || (j + 39) % 13 === 0 ? N.terraEscura : N.terra; } } });      // a calçada
  let c = sUm([["cinza", "cinzaClaro", "cinzaEscuro"], ["ocre", "areia", "ocreEscuro"], ["telha", "telhaClara", "telhaEscura"], ["azul", "azulClaro", "azulEscuro"]]), heli = sorte() < 0.3, ar = Math.floor(sEntre(1, 4));
  pondo(function () { sombraDe(w, h, alto)(x, y); }, function () { ret(x - 1, y - 1, w + 2, h + 2, N.preto); ret(x, y, w, h, N[c[1]]); ret(x + 2, y + 2, w - 4, h - 4, N[c[2]]); ret(x + 3, y + 4, w - 5, h - 6, N[c[0]]); if (heli) { disco(mx, my, 11, N.cinzaEscuro); disco(mx, my, 9.4, N.amarelo); disco(mx, my, 8, N.cinzaEscuro); ret(mx - 4, my - 4, 2, 9, N.branco); ret(mx + 3, my - 4, 2, 9, N.branco); ret(mx - 3, my, 6, 2, N.branco); } else for (let i = 0; i < ar; i++) { let X = x + 6 + i * 11, Yy = y + 7 + i * 9 % Math.max(1, h - 20); if (X > x + w - 11) break; ret(X + 2, Yy + 2, 8, 7, N[c[2]]); ret(X, Yy, 8, 7, N.preto); ret(X + 1, Yy + 1, 6, 5, N.cinzaClaro); disco(X + 4, Yy + 3.5, 2, N.cinzaEscuro); } });
  return true;
}
function plantacao(cx, cy) {
  let w = 64, h = 58, x = cx - w / 2, y = cy - h / 2; if (!livre(cx, cy, 36)) return false; ocupa(cx, cy, w / 2, h / 2); let c = sUm([["ocre", "ocreEscuro", "amarelo"], ["copa", "terraEscura", "copaClara"], ["copa", "copaEscura", "laranja"]]), de = sorte() < 0.5;
  obra.pisos.push(function () { ret(x, y, w, h, N[c[1]]); for (let i = 1; i < (de ? h : w) - 2; i += 6) for (let k = 0; k < (de ? w : h); k++) { let X = de ? x + k : x + i, Yy = de ? y + i : y + k, r = acaso(k, i + cx); for (let q = 0; q < 4; q++) px(de ? X : X + q, de ? Yy + q : Yy, r < 0.25 && q === 1 ? N[c[2]] : N[c[0]]); } }); return true;
}
function quadra(cx, cy) {
  if (!livre(cx, cy, 36)) return false; ocupa(cx, cy, 32, 24); let t = sorte() < 0.5, f = t ? N.telha : N.gramaEscura, x = cx - 32, y = cy - 22; obra.pisos.push(function () { ret(x, y, 64, 44, t ? N.telhaEscura : N.gramaClara); ret(x + 3, y + 3, 58, 38, N.branco); ret(x + 4, y + 4, 56, 36, f); ret(cx, y + 3, 1, 38, N.branco); if (t) { ret(x + 4, y + 10, 56, 1, N.branco); ret(x + 4, y + 33, 56, 1, N.branco); ret(x + 17, y + 22, 30, 1, N.branco); } else { disco(cx, cy, 8, N.branco); disco(cx, cy, 7, f); ret(cx, y + 3, 1, 38, N.branco); ret(x + 3, y + 13, 10, 18, N.branco); ret(x + 4, y + 14, 8, 16, f); ret(x + 51, y + 13, 10, 18, N.branco); ret(x + 52, y + 14, 8, 16, f); } }); return true;
}
function arquibancada(x, y, w, h, deitada) {
  ocupa(x + w / 2, y + h / 2, w / 2 + 3, h / 2 + 3); bate({ x: x + w / 2, y: y + h / 2, w: w / 2, h: h / 2, tipo: "casa" }); let s = Math.floor(sorte() * 999);
  pondo(function () { sombraDe(w, h, 8)(x, y); }, function () { ret(x - 1, y - 1, w + 2, h + 2, N.preto); ret(x, y, w, h, N.cinzaClaro); for (let j = 0; j < (deitada ? h : w) - 8; j += 4) for (let i = 1; i < (deitada ? w : h) - 2; i += 3) { let r = acaso(i + s, j), c = [N.vermelho, N.azul, N.amarelo, N.branco, N.laranja, N.verde, N.roxo][Math.floor(r * 7)], X = deitada ? x + i : x + j + 1, Yy = deitada ? y + j + 1 : y + i; if (acaso(j, i + s) < 0.82) { ret(X, Yy, 2, 2, c); px(X + (deitada ? 0 : 1), Yy, N.pele); } } if (deitada) { ret(x, y + h - 8, w, 8, N.azulEscuro); for (let i = 0; i < w; i += 8) ret(x + i, y + h - 8, 4, 8, N.azul); } else { ret(x + w - 8, y, 8, h, N.azulEscuro); for (let i = 0; i < h; i += 8) ret(x + w - 8, y + i, 8, 4, N.azul); } });
}

// ======================================================================== A MONTAGEM DA PISTA
const GRAMA = 0, ASFALTO = 1, ZEBRA = 2, AGUA = 3, AREIA = 4, LINHA = 10;      // os tipos de chão; LINHA: em que ponto do traçado fica a largada
const DECORA = {                          // o que o jogo escolhe para as casas livres, com o peso de cada coisa
  campo: { casa: 5, plantacao: 4, quadra: 1, nada: 7, bosque: 5 }, deserto: { casa: 1, nada: 9, pedras: 4 }, cidade: { predio: 9, casa: 2, quadra: 1, fabrica: 1, nada: 2, bosque: 1 }, neve: { casa: 2, nada: 5, bosque: 8, pedras: 1 }
};
function construir(k) {
  let modelo = PISTAS[k], texto = modelo.mapa; climaAtual = modelo.clima; if (!texto) { texto = mapaAleatorio(); climaAtual = ["campo", "deserto", "cidade", "neve"][Math.floor(Math.random() * 4)]; semente = Math.floor(Math.random() * 1e9); } else semente = 77 + k * 1000;
  let mapa = lerMapa(texto); if (!mapa) { console.error("Grand Prix: a pista \"" + modelo.nome + "\" não se fecha."); mapa = lerMapa(PISTAS[0].mapa); }
  let q = pista = Object.assign(tracar(mapa), { nome: modelo.nome, clima: climaAtual, solidos: [], porCasa: {}, chamines: [], oleos: [], estorvos: [], texto: texto }), P = q.P, K = q.K;
  TW = q.W; TH = q.H; let T = TW * TH, d1 = new Float32Array(T).fill(1e6), d2 = new Float32Array(T).fill(1e6), qual = new Uint16Array(T), chao = q.chao = new Uint8Array(T); tela = q.tela = new Uint8Array(T); q.qual = qual;
  obra = { dist: d1, chao: chao, ocupado: [], sombras: [], desenhos: [], pisos: [] };
  // 1. a distância de cada pixel até o traçado, e a que ponto dele pertence
  let some = {}; q.viadutos.forEach(function (i) { for (let k = -8; k <= 8; k++) some[(i + k + K) % K] = 1; }); let R = MEIA_PISTA + 46;
  P.forEach(function (p, i) {
    if (some[i]) return; let x0 = Math.max(0, Math.floor(p.x - R)), x1 = Math.min(TW - 1, Math.ceil(p.x + R)), y0 = Math.max(0, Math.floor(p.y - R)), y1 = Math.min(TH - 1, Math.ceil(p.y + R));
    for (let y = y0; y <= y1; y++) { let dy = y + 0.5 - p.y; for (let x = x0, o = y * TW + x0; x <= x1; x++, o++) { let dx = x + 0.5 - p.x, d = dx * dx + dy * dy, v = Math.abs(qual[o] - i), outro = d1[o] < 1e6 && v > 30 && v < K - 30; if (d < d1[o]) { if (outro) d2[o] = d1[o]; d1[o] = d; qual[o] = i; } else if (outro && d < d2[o]) d2[o] = d; } }
  });
  for (let i = 0; i < T; i++) if (d1[i] < 1e6) { d1[i] = Math.sqrt(d1[i]); d2[i] = Math.sqrt(d2[i]); }
  // 2. a grama, com tufos
  for (let y = 0, i = 0; y < TH; y++) for (let x = 0; x < TW; x++, i++) { let r = acaso(x, y), m = ruido(x, y, 46); tela[i] = r < 0.012 + (m > 0.6 ? 0.05 : 0) ? N.gramaEscura : r > 0.988 - (m < 0.35 ? 0.05 : 0) ? N.gramaClara : N.grama; if (r < 0.012 && y) tela[i - TW] = N.gramaEscura; }
  // 3. a água, com margem de areia
  let mc = mapa.casas, molhada = function (x, y) { let c = (mc[y] || [])[x], e = function (a, b) { return (mc[b] || [])[a] === "~"; }; return c === "~" || ("-|S".indexOf(c) >= 0 && c && ((e(x - 1, y) && e(x + 1, y)) || (e(x, y - 1) && e(x, y + 1)))) ? 1 : 0; }, molhadas = mc.map(function (l, y) { return l.map(function (c, x) { return molhada(x, y); }); }), m = function (x, y) { return (molhadas[y] || [])[x] || 0; };
  for (let cy = 0; cy <= mapa.h; cy++) for (let cx = 0; cx <= mapa.w; cx++) {      // quadrados entre os centros de quatro casas
    let a = m(cx - 1, cy - 1), b = m(cx, cy - 1), c = m(cx - 1, cy), e = m(cx, cy); if (!(a + b + c + e)) continue;
    for (let j = 0; j < PECA; j++) for (let k = 0; k < PECA; k++) {
      let x = (cx - 0.5) * PECA + k, y = (cy - 0.5) * PECA + j; if (x < 0 || y < 0 || x >= TW || y >= TH) continue; let u = k / PECA, v = j / PECA, n = (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + e * u) * v + (ruido(x, y, 22) - 0.5) * 0.5, i = y * TW + x, p = P[qual[i]];
      if (n < 0.36 || (d1[i] < MEIA_PISTA + 11 && !p.ponte && !perto(q.saltos, qual[i], 11, K))) continue; let r = acaso(x, y);
      if (n < 0.46) { tela[i] = r < 0.12 ? N.terra : N.areia; chao[i] = AREIA; } else { chao[i] = AGUA; tela[i] = n < 0.5 ? N.aguaClara : n > 0.82 ? (r < 0.85 ? N.aguaFunda : N.agua) : N.agua; if (((x + Math.floor(ruido(x, y, 30) * 20)) % 23) < 5 && (y * 7 + Math.floor(x / 23) * 5) % 19 === 0) tela[i] = N.aguaClara; }
    }
  }
  // 4. a pista
  for (let y = 0, i = 0; y < TH; y++) for (let x = 0; x < TW; x++, i++) {
    let d = d1[i]; if (d > MEIA_PISTA + 24) continue; let p = P[qual[i]], dx = x + 0.5 - p.x, dy = y + 0.5 - p.y, lat = dx * p.nx + dy * p.ny, s = qual[i] * PASSO + dx * Math.cos(p.h) + dy * Math.sin(p.h), junto = d2[i] < MEIA_PISTA, r = acaso(x, y); d = Math.abs(lat) < d ? (d > MEIA_PISTA + 8 ? d : Math.abs(lat)) : d;
    if (d < MEIA_PISTA) {
      chao[i] = ASFALTO; let c = r < 0.05 ? N.asfaltoEscuro : r > 0.94 ? N.asfaltoClaro : N.asfalto;
      if (p.ponte) c = s % 8 < 1 ? N.tronco : r < 0.1 ? N.ocreEscuro : N.madeira; else if (!junto && !p.cruza) { if (d > MEIA_PISTA - 3.5 && d <= MEIA_PISTA - 1.5) c = N.branco; else if (Math.abs(lat) < 1 && s % 26 < 13) c = N.branco; }
      tela[i] = c;
    } else if (junto) continue; else if (p.ponte) { if (d < MEIA_PISTA + 4) { chao[i] = ASFALTO; tela[i] = d < MEIA_PISTA + 1 || d > MEIA_PISTA + 3 ? N.tronco : s % 16 < 3 ? N.preto : N.ocre; } else if (lat * (p.nx + p.ny) > 0 && d < MEIA_PISTA + 11) tela[i] |= 128; }
    else if (p.zebra && !p.cruza) {       // zebras nas curvas, com uma caixa de areia do lado de fora
      if (d < MEIA_PISTA + 5) { chao[i] = ZEBRA; tela[i] = Math.floor(s / 7) % 2 ? N.vermelho : N.branco; }
      else if (chao[i] !== AGUA && p.zebra * lat < 0 && d < MEIA_PISTA + 3 + 18 * Math.min(1, p.caixa / 0.014) + ruido(x, y, 9) * 3) { chao[i] = AREIA; tela[i] = r < 0.1 ? N.terra : N.areia; }
    } else if (d < MEIA_PISTA + 3) { chao[i] = ZEBRA; tela[i] = Math.floor(s / 4) % 2 ? N.borda : N.terra; }      // nas retas, um pontilhado, que dá a sensação de velocidade
    else if (chao[i] !== AGUA && r > (d - MEIA_PISTA - 3) / 5) tela[i] = r > 0.6 ? N.terraEscura : N.terra;
  }
  // 5. saltos: rampa, vão e pouso
  q.saltos.forEach(function (i0) {
    let p = P[i0], c = Math.cos(p.h), s = Math.sin(p.h); for (let t = -36; t < 40; t++) for (let l = -MEIA_PISTA - 4; l < MEIA_PISTA + 4; l++) {
      let x = Math.floor(p.x + c * t - s * l), y = Math.floor(p.y + s * t + c * l), i = y * TW + x, a = Math.abs(l + 0.5), dentro = a < MEIA_PISTA;
      if (t >= -8 && t < 16) { if (dentro) { chao[i] = AGUA; tela[i] = t < -3 ? N.aguaFunda : acaso(x, y) < 0.06 ? N.aguaClara : N.agua; } continue; } if (!dentro) continue;
      if (t < -8 && t >= -32) tela[i] = a > MEIA_PISTA - 2 ? N.preto : t > -11 ? N.branco : (t + a * 0.8 + 400) % 12 < 6 ? N.amarelo : N.vermelho; else if (t >= 16 && t < 34) tela[i] = t < 19 ? N.branco : (t % 6 < 3 ? N.cinzaClaro : N.cinza);
    }
  });
  // 6. a largada: quadriculado, posições e setas
  let p0 = P[LINHA], c0 = Math.cos(p0.h), s0 = Math.sin(p0.h), aqui = function (t, l, c) { px(p0.x + c0 * t - s0 * l, p0.y + s0 * t + c0 * l, c); };
  for (let l = -MEIA_PISTA + 1; l < MEIA_PISTA - 1; l++) for (let t = 0; t < 9; t++) aqui(t, l, (Math.floor(t / 3) + Math.floor((l + 60) / 3)) % 2 ? N.preto : N.branco);
  for (let g = 0; g < 5; g++) { let t = -14 - g * 19, l = g % 2 ? 11 : -11; for (let k = -7; k <= 7; k++) aqui(t + 2, l + k, N.branco); for (let k = 0; k < 7; k++) { aqui(t + 2 - k, l - 7, N.branco); aqui(t + 2 - k, l + 7, N.branco); } }
  for (let g = 0; g < 4; g++) for (let f = -1; f < 2; f++) for (let t = 0; t < 14; t++) for (let l = -5; l <= 5; l++) if (t < 7 ? Math.abs(l) < 3 : Math.abs(l) < 14 - t) aqui(24 + g * 20 + t, f * 16 + l, N.vermelho);
  // 7. óleo e barreiras, longe da largada, das curvas fechadas e dos saltos
  let vagos = []; for (let i = 150; i < K - 50; i += 3) if (!P[i].cruza && !P[i].alto && !P[i].ponte && Math.abs(P[i].curva) < 0.012 && !perto(q.saltos, i, 34, K)) vagos.push(i);
  let sorteia = function () { for (let t = 0; t < 60 && vagos.length; t++) { let i = vagos[Math.floor(sorte() * vagos.length)]; if (q.estorvos.every(function (e) { return Math.abs(e.i - i) > 38; })) return i; } return -1; };
  for (let n = 0; n < OLEOS; n++) { let i = sorteia(); if (i < 0) break; let p = P[i], l = sEntre(-13, 13), x = p.x + p.nx * l, y = p.y + p.ny * l, neve = climaAtual === "neve"; q.estorvos.push({ i: i, lat: l, r: 9 }); q.oleos.push({ x: x, y: y, r: 9 }); let g = []; for (let k = 0; k < 6; k++) g.push([sEntre(-6, 6), sEntre(-5, 5), sEntre(3, 6)]); obra.pisos.push(function () { g.forEach(function (o) { disco(x + o[0], y + o[1], o[2], neve ? N.aguaClara : N.oleo); }); disco(x - 2, y - 2, 3, neve ? N.branco : N.oleoClaro, 1.5); disco(x + 3, y + 2, 2, neve ? N.branco : N.oleoClaro, 1); }); }
  for (let n = 0; n < BARREIRAS; n++) {
    let i = sorteia(); if (i < 0) break; let p = P[i], l = (sorte() < 0.5 ? -1 : 1) * sEntre(8, 16), x = p.x + p.nx * l, y = p.y + p.ny * l, tab = function (dx, dy, u, v, w, z, c) { let f = function (a, b) { return [x + dx + p.nx * a + Math.cos(p.h) * b, y + dy + p.ny * a + Math.sin(p.h) * b]; }; poli([].concat(f(u, w), f(v, w), f(v, z), f(u, z)), c); };
    q.estorvos.push({ i: i, lat: l, r: 12 }); [-6, 0, 6].forEach(function (k) { bate({ x: x + p.nx * k, y: y + p.ny * k, r: 3, tipo: "barreira" }); });
    pondo(function () { tab(3, 5, -9, 9, -2.5, 2.5, SOMBRA); }, function () { tab(0, 0, -10, 10, -3.4, 3.4, N.preto); for (let k = 0; k < 6; k++) tab(0, 0, -9 + k * 3, -6 + k * 3, -2.4, 2.4, k % 2 ? N.branco : N.laranja); });
  }
  // 8. a decoração: primeiro a que o desenho pede, depois a que o jogo escolhe
  let pd = P[LINHA]; if (Math.abs(Math.sin(2 * pd.h)) < 0.1) [-1, 1].forEach(function (l) { let deitada = Math.abs(Math.cos(pd.h)) > 0.5; for (let c = 170; c > 60; c -= 25) { let a = 26, x = pd.x - pd.nx * -l * (MEIA_PISTA + 14 + a / 2), y = pd.y - pd.ny * -l * (MEIA_PISTA + 14 + a / 2), w = deitada ? c : a, h = deitada ? a : c, cabe = true; for (let k = -c / 2; k <= c / 2; k += 12) if (!livre(x + (deitada ? k : 0), y + (deitada ? 0 : k), a / 2 - 4)) cabe = false; if (cabe) { arquibancada(Math.round(x - w / 2), Math.round(y - h / 2), w, h, deitada); break; } } });
  P.forEach(function (p, i) { if (i % 2 || Math.abs(p.curva) < 0.014) return; let l = -Math.sign(p.curva) * (MEIA_PISTA + 24), x = p.x + p.nx * l, y = p.y + p.ny * l, o = Math.floor(y) * TW + Math.floor(x); if (d1[o] < MEIA_PISTA + 20 || chao[o] === AGUA) return; let c = Math.floor(i / 2) % 2 ? N.vermelho : N.branco; ocupa(x, y, 3, 3); bate({ x: x, y: y, r: 4, tipo: "pneu" }); pondo(function () { disco(x + 2, y + 3, 4, SOMBRA); }, function () { disco(x, y, 4.2, N.preto); disco(x, y, 3.2, c); disco(x, y, 1.5, N.preto); }); });
  let faz = { C: casa, F: fabrica, P: plantacao, E: predio, casa: casa, fabrica: fabrica, plantacao: plantacao, predio: predio, quadra: quadra, bosque: bosque, A: bosque, pedras: function (x, y) { for (let k = 0; k < 4; k++) pedra(x + sEntre(-32, 32), y + sEntre(-32, 32), sEntre(5, 13)); } }, meio = function (x, y, f) { for (let t = 0; t < 5; t++) if (f((x + 0.5) * PECA + (t ? sEntre(-18, 18) : 0), (y + 0.5) * PECA + (t ? sEntre(-18, 18) : 0)) !== false) return; };
  for (let volta0 = 0; volta0 < 2; volta0++) mc.forEach(function (l, y) { l.forEach(function (c, x) { if (!volta0) { if (faz[c]) meio(x, y, faz[c]); return; } if (c !== ".") return; let g = DECORA[climaAtual], soma = 0, r; Object.keys(g).forEach(function (k) { soma += g[k]; }); r = sorte() * soma; let k = Object.keys(g).find(function (k) { return (r -= g[k]) < 0; }); if (k !== "nada") meio(x, y, faz[k]); }); });
  for (let n = 0; n < T / 2300; n++) { let x = sorte() * TW, y = sorte() * TH, v = sorte(), mata = ruido(x, y, 190); if (climaAtual === "deserto") { if (v < 0.25) cacto(x, y); else if (v < 0.36) pedra(x, y, sEntre(3, 8)); else if (v < 0.5) moita(x, y); } else if (climaAtual === "neve") { if (mata > 0.42 || v < 0.2) pinheiro(x, y, sEntre(10, 16)); else if (v < 0.27) pedra(x, y, sEntre(4, 9)); } else if (climaAtual === "cidade") { if (v < 0.3) arvore(x, y, sEntre(7, 11)); else if (v < 0.42) moita(x, y); } else if (mata > 0.5 || v < 0.1) arvore(x, y, sEntre(9, 17)); else if (v < 0.4) moita(x, y); }
  for (let n = 0; n < 40; n++) { let x = sorte() * TW, y = sorte() * TH, ok = [[0, 0], [16, 0], [-16, 0], [0, 10], [0, -10]].every(function (o) { return chao[Math.floor(y + o[1]) * TW + Math.floor(x + o[0])] === AGUA; }) && d1[Math.floor(y) * TW + Math.floor(x)] > 60; if (!ok) continue; let c = N[sUm(["branco", "vermelho", "amarelo"])]; pondo(function () { poli([x - 9, y + 1, x + 6, y + 1, x + 13, y + 5, x + 6, y + 9, x - 9, y + 9], SOMBRA); }, function () { poli([x - 11, y - 4, x + 5, y - 4, x + 12, y, x + 5, y + 4, x - 11, y + 4], N.preto); poli([x - 10, y - 3, x + 4, y - 3, x + 10, y, x + 4, y + 3, x - 10, y + 3], c); ret(x - 7, y - 2, 8, 4, N.madeira); ret(x - 2, y - 2, 2, 4, N.azulClaro); }); n += 13; }
  obra.pisos.forEach(function (f) { f(); }); q.viadutos.forEach(function (i) { let p = P[i]; ret(p.x - MEIA_PISTA + 4, p.y - MEIA_PISTA - 12, 2 * MEIA_PISTA + 12, 2 * MEIA_PISTA + 34, SOMBRA); });
  obra.sombras.forEach(function (f) { f(); }); obra.desenhos.forEach(function (f) { f(); }); obra = null;
  q.tabuleiros = q.viadutos.map(tabuleiro); pintarPista(); miniatura();
}
function perto(lista, i, n, K) { return lista.some(function (a) { let d = Math.abs(a - i); return Math.min(d, K - d) <= n; }); }
function bosque(x, y) { for (let k = 0; k < 9; k++) (climaAtual === "neve" ? pinheiro : climaAtual === "deserto" ? cacto : arvore)(x + sEntre(-34, 34), y + sEntre(-34, 34), sEntre(9, 17)); }
function tabuleiro(i) {                   // o viaduto é um desenho à parte: passa por cima dos carros de baixo
  let p = pista.P[i], w = 2 * MEIA_PISTA + 10, h = 2 * MEIA_PISTA + 34, guarda = [tela, TW, TH]; tela = new Uint8Array(w * h).fill(127); TW = w; TH = h;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let l = Math.abs(x + 0.5 - w / 2), r = acaso(x, y); tela[y * w + x] = l > MEIA_PISTA + 1 ? (l > MEIA_PISTA + 4 || y % 14 < 2 ? N.preto : N.cinzaClaro) : l > MEIA_PISTA ? N.preto : y < 2 || y >= h - 2 ? N.cinzaEscuro : l < 1 && (y + 5) % 26 < 13 ? N.branco : r < 0.05 ? N.asfaltoClaro : r > 0.95 ? N.cinzaEscuro : N.asfalto; }
  let t = { x: p.x - w / 2, y: p.y - h / 2, w: w, h: h, tela: tela, fig: null }; tela = guarda[0]; TW = guarda[1]; TH = guarda[2]; return t;
}
function emFigura(dados, w, h, fig) {     // dos números para as cores
  let c = fig || document.createElement("canvas"); c.width = w; c.height = h; let g = c.getContext("2d"), im = g.createImageData(w, h), v = new Uint32Array(im.data.buffer); for (let i = 0; i < v.length; i++) v[i] = tabela[dados[i]]; g.putImageData(im, 0, 0); return c;
}
function pintarPista() { if (!pista) return; montarTabela(); pista.fig = emFigura(pista.tela, pista.W, pista.H, pista.fig); pista.tabuleiros.forEach(function (t) { t.fig = emFigura(t.tela, t.w, t.h, t.fig); }); }
let mini = null;
function miniatura() {                    // o traçado, para o placar e o menu
  let P = pista.P, xs = P.map(function (p) { return p.x; }), ys = P.map(function (p) { return p.y; }), a = Math.min.apply(null, xs), b = Math.max.apply(null, xs), c = Math.min.apply(null, ys), d = Math.max.apply(null, ys); mini = { cx: (a + b) / 2, cy: (c + d) / 2, w: b - a, h: d - c };
}
function desenharMini(ctx, x, y, w, h, comCarros) {
  if (!mini) return; let k = Math.min(w / mini.w, h / mini.h), X = function (p) { return x + (p.x - mini.cx) * k; }, Yy = function (p) { return y + (p.y - mini.cy) * k; }; ctx.lineJoin = ctx.lineCap = "round";
  [[7, PRETO], [4, "#9a9aa4"]].forEach(function (t) { ctx.strokeStyle = t[1]; ctx.lineWidth = t[0] * (w > 200 ? 1.7 : 1); ctx.beginPath(); pista.P.forEach(function (p, i) { if (i % 3 === 0) ctx.lineTo(X(p), Yy(p)); }); ctx.closePath(); ctx.stroke(); });
  let l = pista.P[LINHA], g = w > 200 ? 9 : 5; ctx.strokeStyle = "#e3262b"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X(l) - l.nx * g, Yy(l) - l.ny * g); ctx.lineTo(X(l) + l.nx * g, Yy(l) + l.ny * g); ctx.stroke();
  if (comCarros) carros.slice().reverse().forEach(function (c) { let r = c === eu ? 4 : 3; ctx.fillStyle = PRETO; ctx.fillRect(X(c) - r - 1, Yy(c) - r - 1, 2 * r + 2, 2 * r + 2); ctx.fillStyle = c.cor; ctx.fillRect(X(c) - r, Yy(c) - r, 2 * r, 2 * r); });
}

// ======================================================================== OS CARROS
// Visto de cima, virado para a direita. k roda, c cor do carro, b aerofólio, s eixo, w faixa, v cockpit, h capacete, e bico
const CARRO = ["..kkkkk....kkkk....", "..kkkkk....kkkk....", "bb.sss......ss..ee.", "bbcccccccc..ss..ee.", "bbccccccccccccc.ee.", "bbwwwwvvhhvwwwwwwee", "bbccccccccccccc.ee.", "bbcccccccc..ss..ee.", "bb.sss......ss..ee.", "..kkkkk....kkkk....", "..kkkkk....kkkk...."];
const EQUIPES = [["Você", "#ffe12e", "#e3262b", "#ffffff"], ["Azul", "#4a7dff", "#ffffff", "#ffe12e"], ["Rubi", "#ee2d3b", "#ffffff", "#7fd0ff"], ["Menta", "#2fd58a", "#17171b", "#ff8a24"], ["Violeta", "#b05cf0", "#ffe12e", "#ffffff"]];      // nome, carro, faixa, capacete
const LADO = 26, GIROS = 48;              // o carro é girado pixel a pixel, em GIROS posições
let figuras = {};
function figuraDoCarro(k, giro, tipo) {   // tipo: "carro", "sombra" ou "queimado"
  let id = k + "," + giro + tipo; if (figuras[id]) return figuras[id]; let c = document.createElement("canvas"); c.width = c.height = LADO; let g = c.getContext("2d"), a = giro / GIROS * 6.283185, ca = Math.cos(a), sa = Math.sin(a), E = EQUIPES[k], cores = { k: PRETO, c: E[1], b: E[2], s: "#5b5e69", w: E[2], v: "#22242c", h: E[3], e: E[1] };
  for (let y = 0; y < LADO; y++) for (let x = 0; x < LADO; x++) { let u = x + 0.5 - LADO / 2, v = y + 0.5 - LADO / 2, i = Math.floor(u * ca + v * sa + 9.5), j = Math.floor(-u * sa + v * ca + 5.5), q = (CARRO[j] || "")[i]; if (!q || q === ".") continue; g.fillStyle = tipo === "sombra" ? "#000" : tipo === "queimado" ? (acaso(i, j) < 0.3 ? "#3a3a42" : "#1b1b20") : cores[q]; g.fillRect(x, y, 1, 1); }
  return figuras[id] = c;
}
function novoCarro(k, lugar) {
  let i = (LINHA - Math.round((16 + lugar * 19) / PASSO) + pista.K) % pista.K, p = pista.P[i], l = lugar % 2 ? 11 : -11;
  return { k: k, nome: EQUIPES[k][0], cor: EQUIPES[k][1], x: p.x + p.nx * l, y: p.y + p.ny * l, h: p.h, vx: 0, vy: 0, z: 0, vz: 0, i: i, lat: l, voltas: -1, q: 3, prog: 0, perdido: 0, giro: 0, batido: 0, imune: 0, fogo: false, tempoVolta: 0, melhor: 0, fim: 0, desvio: l, base: [0, 6, -8, 10, -3][k], pericia: [0, 1, 0.975, 0.95, 0.925][k], mao: false, vel: 0 };
}
let carros = [], eu = null, pilotos = [], faiscas = [], textos = [];
function chaoEm(x, y) { x = Math.floor(x); y = Math.floor(y); return x < 0 || y < 0 || x >= pista.W || y >= pista.H ? GRAMA : pista.chao[y * pista.W + x]; }
function noAlto(c) { return !!pista.P[c.i].alto; }
function situar(c) {                      // em que ponto do traçado está: procura só ali por perto, para não se confundir num cruzamento
  let P = pista.P, K = pista.K, melhor = 1e9, m = c.i; for (let k = -6; k <= 9; k++) { let i = (c.i + k + K) % K, d = (P[i].x - c.x) * (P[i].x - c.x) + (P[i].y - c.y) * (P[i].y - c.y); if (d < melhor) { melhor = d; m = i; } }
  if (melhor > 130 * 130) { let o = Math.floor(limite(c.y, 0, pista.H - 1)) * pista.W + Math.floor(limite(c.x, 0, pista.W - 1)); if (pista.chao[o] === ASFALTO) m = pista.qual[o]; }      // cortou caminho: vale o lugar novo, mas não a volta
  c.i = m; c.lat = (c.x - P[m].x) * P[m].nx + (c.y - P[m].y) * P[m].ny;
  let rel = (m - LINHA + K) % K, q = Math.floor(rel * 4 / K); if (q === (c.q + 1) % 4) { c.q = q; if (q === 0) passouNaLinha(c); }      // é preciso passar pelos quatro quartos da pista
  c.prog = (q === 3 && c.q === 0 ? c.voltas - 1 : c.voltas) * K + rel;
}
function dirigir(c, acel, freio, vol, mao) {
  if (c.batido) { esperarSocorro(c); return; } if (c.imune) c.imune--;
  let P = pista.P[c.i], ca = Math.cos(c.h), sa = Math.sin(c.h), vf = c.vx * ca + c.vy * sa, vl = -c.vx * sa + c.vy * ca, ar = c.z > 0, preso = P.ponte || P.alto, solo = ar ? -1 : preso ? ASFALTO : chaoEm(c.x, c.y), neve = pista.clima === "neve";
  if (solo === AGUA) { afundar(c); return; }
  let maxV = VEL_MAX * (c === eu ? 1 : c.fator || 1), solto = solo === GRAMA || solo === AREIA, perdido = c.perdido > 0;
  if (!ar) {
    if (acel) vf += ACELERA * (vf < 0 ? 3 : 1.25 * (1 - Math.pow(vf / maxV, 2))) * (perdido ? 0.3 : 1); else if (!freio) vf *= 0.992;
    if (freio) vf = vf > 0 ? Math.max(0, vf - FREIA) : Math.max(-1, vf - 0.03);
    if (solto && Math.abs(vf) > 1.7) vf *= solo === AREIA ? 0.95 : 0.968; if (mao) vf *= 0.984;
    if (perdido) { c.perdido--; c.h += c.giro; c.giro *= 0.965; vl *= 0.975; } else vl *= mao ? 0.955 : solto ? 0.9 : neve ? 0.89 : 0.82;
    c.h += vol * CURVA * Math.min(1, Math.abs(vf) / 1.2) * Math.sign(vf) * (1 - 0.22 * Math.abs(vf) / VEL_MAX) * (mao ? 1.35 : 1) * (perdido ? 0.35 : 1); ca = Math.cos(c.h); sa = Math.sin(c.h);
  }
  c.vx = vf * ca - vl * sa; c.vy = vf * sa + vl * ca; if (!ar) { let mudou = Math.abs(vl); c.derrapa = mudou > 0.42 || (freio && vf > 1.6) || (perdido && Math.hypot(c.vx, c.vy) > 0.8); } else c.derrapa = false;
  c.x = limite(c.x + c.vx, 12, pista.W - 12); c.y = limite(c.y + c.vy, 12, pista.H - 12); c.vel = Math.hypot(c.vx, c.vy); let antes = c.i; situar(c);
  if (ar) { c.z += c.vz; c.vz -= 0.075; if (c.z <= 0) { c.z = 0; c.vz = 0; soarPerto(c, "pouso"); poeira(c, 8); if (!pista.P[c.i].ponte && chaoEm(c.x, c.y) === AGUA) { afundar(c); return; } } }
  else pista.saltos.forEach(function (s) { let d = (c.i - s + pista.K) % pista.K, e = (antes - s + pista.K) % pista.K; if (d >= pista.K - 3 && d < pista.K && e < pista.K - 3 && e > pista.K - 20 && Math.abs(c.lat) < MEIA_PISTA && vf > 0.8) { c.vz = 0.4 * vf; c.z = 0.1; soarPerto(c, "salto"); } });      // no fim da rampa, voa
  P = pista.P[c.i]; if ((P.ponte || P.alto) && !ar && Math.abs(c.lat) > MEIA_PISTA - 5 && Math.abs(c.lat) < MEIA_PISTA + 14) { let s = Math.sign(c.lat), d = Math.abs(c.lat) - (MEIA_PISTA - 5), vn = (c.vx * P.nx + c.vy * P.ny) * s; c.x -= P.nx * d * s; c.y -= P.ny * d * s; if (vn > 0) { c.vx -= P.nx * vn * 1.5 * s; c.vy -= P.ny * vn * 1.5 * s; c.vx *= 0.97; c.vy *= 0.97; if (vn > 0.4) { soarPerto(c, "toque"); brilho(c.x + P.nx * 6 * s, c.y + P.ny * 6 * s, 4); } } }      // a grade da ponte
  if (!ar && !c.imune) { if (!preso) pista.oleos.forEach(function (o) { if (c.perdido < 10 && Math.hypot(o.x - c.x, o.y - c.y) < o.r + 3 && c.vel > 0.9) { descontrolar(c, 58, 0.13); soarPerto(c, "oleo"); } }); }
  if (c.z < 6 && !noAlto(c)) baterEmCoisas(c);
}
function descontrolar(c, tempo, forca) { c.perdido = tempo; c.giro = (Math.random() < 0.5 ? -1 : 1) * forca * entre(0.7, 1.1); }
function baterEmCoisas(c) {
  let X = Math.floor(c.x / PECA), Yy = Math.floor(c.y / PECA), R = 6; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { let l = pista.porCasa[(X + a) + "," + (Yy + b)]; if (!l) continue; for (let k = 0; k < l.length; k++) {
    let o = l[k], dx, dy, d, r; if (o.r) { dx = c.x - o.x; dy = c.y - o.y; d = Math.hypot(dx, dy) || 0.01; r = R + o.r - d; dx /= d; dy /= d; } else { let u = limite(c.x, o.x - o.w, o.x + o.w), v = limite(c.y, o.y - o.h, o.y + o.h); dx = c.x - u; dy = c.y - v; d = Math.hypot(dx, dy); r = R - d; if (d < 0.01) { let p = o.w - Math.abs(c.x - o.x), q = o.h - Math.abs(c.y - o.y); if (p < q) { dx = Math.sign(c.x - o.x) || 1; dy = 0; r = p + R; } else { dy = Math.sign(c.y - o.y) || 1; dx = 0; r = q + R; } } else { dx /= d; dy /= d; } }
    if (r <= 0) continue; c.x += dx * r; c.y += dy * r; let vn = c.vx * dx + c.vy * dy; if (vn >= 0) continue;
    if (-vn > 1.35 && o.tipo !== "pneu" && !c.imune) { bater(c, o, dx, dy); return; } c.vx -= dx * vn * 1.6; c.vy -= dy * vn * 1.6; if (-vn > 0.35) { soarPerto(c, o.tipo === "pneu" ? "pneu" : "toque"); c.h += volta(Math.atan2(c.vy, c.vx) - c.h) * 0.12; if (o.tipo === "pneu" && -vn > 1) descontrolar(c, 16, 0.05); }
  } }
}
function toques() {                       // carro com carro: trocam o impulso, e os dois perdem um pouco o controle
  for (let i = 0; i < carros.length; i++) for (let j = i + 1; j < carros.length; j++) { let a = carros[i], b = carros[j]; if (a.batido || b.batido || a.imune || b.imune || noAlto(a) !== noAlto(b) || Math.abs(a.z - b.z) > 6) continue; let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01; if (d > 13.5) continue; dx /= d; dy /= d; let s = (13.5 - d) / 2; a.x -= dx * s; a.y -= dy * s; b.x += dx * s; b.y += dy * s;
    let v = (a.vx - b.vx) * dx + (a.vy - b.vy) * dy; if (v <= 0) continue; a.vx -= dx * v * 0.8; a.vy -= dy * v * 0.8; b.vx += dx * v * 0.8; b.vy += dy * v * 0.8; if (v > 0.25) { let f = limite(v * 0.05, 0.025, 0.085); if (a.perdido < 8) descontrolar(a, 14 + v * 12, f); if (b.perdido < 8) descontrolar(b, 14 + v * 12, f); brilho((a.x + b.x) / 2, (a.y + b.y) / 2, 5); soarPerto(a === eu ? a : b, "toque"); } }
}
// ---- a batida: o carro pega fogo, e o piloto sai dando cambalhotas ----
function bater(c, o, dx, dy) {
  let v = Math.hypot(c.vx, c.vy), a = Math.atan2(dy, dx) + entre(-0.8, 0.8); c.batido = 250; c.fogo = true; c.vx = dx * 0.5; c.vy = dy * 0.5; c.perdido = 0; soarPerto(c, "explosao");
  for (let i = 0; i < 26; i++) { let g = entre(0, 6.28), f = entre(0.4, 2.6); faiscas.push({ x: c.x, y: c.y, vx: Math.cos(g) * f, vy: Math.sin(g) * f, t: 0, vida: entre(16, 40), r: entre(1.5, 4), cor: ["#ffe03a", "#ff8a24", "#e3262b", "#ffffff"][i % 4], some: true }); }
  pilotos.push({ c: c, x: c.x, y: c.y, vx: Math.cos(a) * (0.7 + v * 0.28), vy: Math.sin(a) * (0.7 + v * 0.28), z: 3, vz: 1.9, giro: 0, t: 0, pe: 0 });
}
function afundar(c) { if (c.batido) return; c.batido = 130; c.fogo = false; c.vx = c.vy = 0; c.z = 0; soarPerto(c, "agua"); for (let i = 0; i < 26; i++) { let g = entre(0, 6.28), f = entre(0.3, 1.8); faiscas.push({ x: c.x, y: c.y, vx: Math.cos(g) * f, vy: Math.sin(g) * f, t: 0, vida: entre(18, 40), r: entre(1, 3), cor: i % 2 ? "#ffffff" : cor("aguaClara") }); } }
function esperarSocorro(c) {
  c.batido--; c.x += c.vx; c.y += c.vy; c.vx *= 0.9; c.vy *= 0.9; if (c.fogo && c.batido > 50 && tempo % 2 === 0) { faiscas.push({ x: c.x + entre(-6, 6), y: c.y + entre(-5, 5), vx: entre(-0.2, 0.3), vy: entre(-0.9, -0.3), t: 0, vida: entre(14, 30), r: entre(1.5, 3.6), cor: ["#ffe03a", "#ff8a24", "#e3262b"][Math.floor(Math.random() * 3)] }); if (tempo % 6 === 0) fumaca(c.x, c.y - 4, "#3a3a42"); }
  if (c.batido > 0) return; let K = pista.K, i = c.i; pista.saltos.forEach(function (s) { let d = (i - s + K) % K; if (d > K - 36 || d < 11) i = (s + 11) % K; });      // nunca volta logo antes de um salto, sem embalo
  let p = pista.P[i]; Object.assign(c, { i: i, x: p.x, y: p.y, h: p.h, vx: 0, vy: 0, batido: 0, imune: 110, perdido: 0, z: 0, vz: 0, fogo: false, desvio: 0 }); situar(c); pilotos = pilotos.filter(function (q) { return q.c !== c; });
}
function moverPilotos() {
  pilotos.forEach(function (p) {
    p.t++; if (p.z > 0 || p.vz > 0) { p.z += p.vz; p.vz -= 0.11; p.giro += 0.24; if (p.z <= 0) { p.z = 0; p.vz = p.vz < -0.7 ? -p.vz * 0.55 : 0; p.vx *= 0.8; p.vy *= 0.8; soarPerto(p, "quica"); poeira(p, 3); } }
    else if (Math.hypot(p.vx, p.vy) > 0.12) { p.giro += Math.hypot(p.vx, p.vy) * 0.26; p.vx *= 0.955; p.vy *= 0.955; } else { p.pe++; if (p.pe > 25) { let d = Math.hypot(p.c.x - p.x, p.c.y - p.y) || 1; if (d > 20) { p.vx = 0; p.vy = 0; p.x += (p.c.x - p.x) / d * 0.45; p.y += (p.c.y - p.y) / d * 0.45; } } }      // levanta e volta correndo para o carro
    p.x += p.vx; p.y += p.vy;
  });
}
function fumaca(x, y, c) { faiscas.push({ x: x, y: y, vx: entre(-0.1, 0.35), vy: entre(-0.5, -0.15), t: 0, vida: entre(30, 60), r: entre(2, 4), cor: c || "#e6e6ea", cresce: 0.06, alfa: 0.55 }); }
function poeira(c, n) { let s = chaoEm(c.x, c.y), k = s === AREIA ? "areia" : s === GRAMA ? (TEMAS[opcoes.tema].semGrama ? "cinza" : "gramaEscura") : "cinzaClaro"; for (let i = 0; i < n; i++) faiscas.push({ x: c.x + entre(-5, 5), y: c.y + entre(-5, 5), vx: entre(-0.5, 0.5), vy: entre(-0.5, 0.5), t: 0, vida: entre(12, 26), r: entre(1, 2.6), cor: cor(k), alfa: 0.8 }); }
function brilho(x, y, n) { for (let i = 0; i < n; i++) faiscas.push({ x: x, y: y, vx: entre(-1.4, 1.4), vy: entre(-1.4, 1.4), t: 0, vida: entre(6, 14), r: 1, cor: i % 2 ? "#ffe03a" : "#ffffff" }); }

// ---- os adversários: miram um ponto à frente, freiam pela curvatura e desviam do que há no caminho ----
function pilotar(c) {
  let P = pista.P, K = pista.K, v = c.vel, folga = eu && c !== eu ? limite((eu.prog - c.prog) / 260, -1, 1) : 0; c.fator = 0.965 * (c.pericia || 1) + folga * 0.05;
  let quer = c.base * 1 - limite(P[(c.i + 16) % K].curva * 500, -11, 11) * -1, alvoV = VEL_MAX;
  pista.estorvos.forEach(function (e) { let d = (e.i - c.i + K) % K; if (d < 56 && Math.abs(quer - e.lat) < e.r + 11) quer = e.lat > 0 ? e.lat - e.r - 12 : e.lat + e.r + 12; });
  carros.forEach(function (o) { if (o === c || noAlto(o) !== noAlto(c)) return; let d = (o.i - c.i + K) % K; if (d > 0 && d < 14 && (o.batido || o.vel < v + 0.1) && Math.abs(o.lat - c.desvio) < 14) quer = o.lat > 0 ? o.lat - 16 : o.lat + 16; });
  if (perto(pista.saltos, c.i, 20, K)) quer = limite(quer, -12, 12); c.desvio += limite(limite(quer, -MEIA_PISTA + 7, MEIA_PISTA - 7) - c.desvio, -0.75, 0.75);
  for (let k = 0; k < 40; k += 2) { let q = Math.abs(P[(c.i + k) % K].curva); if (q > 0.004) alvoV = Math.min(alvoV, Math.sqrt(Math.pow(Math.sqrt(0.098 / q) * (0.9 + 0.12 * (c.pericia || 1)), 2) + 2 * 0.06 * Math.max(0, k * PASSO - 10))); }
  let f = P[(c.i + Math.round((20 + v * 9) / PASSO)) % K], tx = f.x + f.nx * c.desvio, ty = f.y + f.ny * c.desvio, dh = volta(Math.atan2(ty - c.y, tx - c.x) - c.h); if (chaoEm(c.x, c.y) === GRAMA && !P[c.i].ponte) alvoV = Math.min(alvoV, 1.8);
  c.parado = v < 0.25 && !c.batido ? (c.parado || 0) + 1 : 0; if (c.parado > 150) { c.parado = 0; c.batido = 1; }      // enroscou: volta para a pista
  dirigir(c, v < alvoV, v > alvoV + 0.12, limite(dh * 4, -1, 1), false);
}

// ======================================================================== A CORRIDA
let mundo = newAstrObj(), palco = null, cam = newAstrObj(), vista = { l: 0, r: 0, t: 0, b: 0 }, tempo = 0, relogio = 0; mundo.materialState = "gaseous";
let estado = "menu", escolha = opcoes.pista, trocar = 1, ox = 0, oy = 0, foco = { x: 0, y: 0, h: 0 }, giroTela = 0, placarFinal = null, aviso = null;      // ox, oy: onde a pista fica em relação ao Stage
const noCanvas = !!document.getElementById("viewport");
function nomeDaPista() { return PISTAS[escolha].nome; }
function prepararCarros() { carros = []; for (let k = 1; k <= ADVERSARIOS; k++) carros.push(novoCarro(k, k - 1)); eu = novoCarro(0, ADVERSARIOS); carros.push(eu); pilotos = []; faiscas = []; textos = []; carros.forEach(situar); }
function abrirPista() {
  construir(escolha); prepararCarros(); let p = pista.P[LINHA]; foco = { x: eu.x, y: eu.y, h: eu.h }; ox = cam.x - foco.x; oy = cam.y - foco.y; giroTela = opcoes.camera === "tela" ? -eu.h - Math.PI / 2 : 0; opcoes.pista = escolha; guardar();
}
function largar() { if (trocar) { trocar = 0; abrirPista(); } prepararCarros(); estado = "largada"; relogio = 0; placarFinal = null; aviso = null; }
function relogioTexto(q) { if (!q) return "--:--.--"; let s = q / 60, m = Math.floor(s / 60); s -= m * 60; return m + ":" + (s < 10 ? "0" : "") + s.toFixed(2); }
function passouNaLinha(c) {
  c.voltas++; if (c.voltas === 0) { c.tempoVolta = relogio; return; } let t = relogio - c.tempoVolta; c.tempoVolta = relogio; if (!c.melhor || t < c.melhor) c.melhor = t;
  if (c === eu && estado === "corrida") { tocar("volta"); let id = PISTAS[escolha].mapa ? PISTAS[escolha].nome : null; if (id && (!recordes[id] || t < recordes[id])) { recordes[id] = t; guardar(); aviso = { texto: "Recorde! " + relogioTexto(t), t: 0 }; } else aviso = { texto: c.voltas === opcoes.voltas - 1 ? "Última volta! " + relogioTexto(t) : relogioTexto(t), t: 0 }; }
  if (c.voltas >= opcoes.voltas && !c.fim) { c.fim = relogio; if (c === eu) { estado = "fim"; fimEm = tempo; tocar("bandeira"); } }
}
let fimEm = 0;
function classificar() { return carros.slice().sort(function (a, b) { return a.fim && b.fim ? a.fim - b.fim : a.fim ? -1 : b.fim ? 1 : b.prog - a.prog; }); }
function lugarDe(c) { return classificar().indexOf(c) + 1; }

// ---- o que se vê ----
function medirVista() { let s = mundo.scale; vista = { l: palco.left / s, r: palco.right / s, t: palco.top / s, b: palco.bottom / s }; }
function camada(desenho) { let c = newAstrObj(); c.draw = desenho; mundo.addChild(c); return c; }
function naPista(ctx, f) {                // daqui para dentro, as medidas são as da pista
  ctx.save(); ctx.imageSmoothingEnabled = false;
  if (opcoes.camera === "tela") { ctx.translate(cam.x, cam.y + (vista.b - vista.t) * 0.2); ctx.rotate(giroTela); ctx.translate(-foco.x, -foco.y); } else ctx.translate(ox, oy); f(); ctx.restore();
}
function porCarro(ctx, c, tipo, dx, dy) {
  let e = 1 + c.z * 0.032; ctx.save(); ctx.translate(c.x + dx, c.y + dy);
  if (opcoes.camera === "tela") { ctx.rotate(c.h); ctx.scale(e, e); ctx.drawImage(figuraDoCarro(c.k, 0, tipo), -LADO / 2, -LADO / 2); } else { let g = ((Math.round(c.h / 6.283185 * GIROS) % GIROS) + GIROS) % GIROS; ctx.scale(e, e); ctx.drawImage(figuraDoCarro(c.k, g, tipo), -LADO / 2, -LADO / 2); } ctx.restore();
}
function pintarCarros(ctx, alto) {
  let l = carros.filter(function (c) { return noAlto(c) === alto && !(c.batido && !c.fogo); });
  ctx.globalAlpha = 0.34; l.forEach(function (c) { porCarro(ctx, c, "sombra", 2 + c.z * 0.75, 3 + c.z); }); ctx.globalAlpha = 1;
  l.forEach(function (c) { if (c.imune && tempo % 12 < 6) ctx.globalAlpha = 0.35; porCarro(ctx, c, c.batido ? "queimado" : "carro", 0, 0); ctx.globalAlpha = 1; });
}
const PILOTO = [".hhh.", "hhvvh", "hhvvh", ".ccc.", "ccccc", "pcccp", ".ccc.", ".k.k.", ".k.k."];
function pintarPiloto(ctx, p) {
  let E = EQUIPES[p.c.k], cores = { h: E[3], v: PRETO, c: E[1], p: "#f3c79b", k: "#30323b" }, bloco1 = function (dx, dy, gira, unica) { ctx.save(); ctx.translate(p.x + dx, p.y + dy); let e = 1.25 + p.z * 0.03; ctx.rotate(gira); ctx.scale(e, e); PILOTO.forEach(function (l, j) { if (p.pe > 25 && j > 6 && (tempo >> 2) % 2 === j % 2) l = j % 2 ? ".k..." : "...k."; for (let i = 0; i < 5; i++) if (l[i] !== ".") { ctx.fillStyle = unica || cores[l[i]]; ctx.fillRect(i - 2.5, j - 4.5, 1.05, 1.05); } }); ctx.restore(); };
  let g = p.pe ? (opcoes.camera === "tela" ? -giroTela : 0) : Math.round(p.giro / 0.785) * 0.785; ctx.globalAlpha = 0.34; bloco1(2 + p.z * 0.7, 3 + p.z, g, "#000"); ctx.globalAlpha = 1; bloco1(0, 0, g);
}
camada(function (ctx) {
  if (!palco || !pista) return; medirVista(); if (!TEMAS[opcoes.tema].semGrama) { ctx.fillStyle = cor("grama"); ctx.fillRect(vista.l - 1, vista.t - 1, vista.r - vista.l + 2, vista.b - vista.t + 2); }
  naPista(ctx, function () { ctx.drawImage(pista.fig, 0, 0); pintarCarros(ctx, false); pista.tabuleiros.forEach(function (t) { ctx.drawImage(t.fig, t.x, t.y); }); pintarCarros(ctx, true); pilotos.forEach(function (p) { pintarPiloto(ctx, p); }); faiscas.forEach(function (f) { ctx.globalAlpha = (f.alfa || 1) * (f.alfa ? 1 - f.t / f.vida : 1); ctx.fillStyle = f.cor; let r = f.cresce ? f.r + f.t * f.cresce : f.r * (1 - 0.6 * f.t / f.vida); ctx.fillRect(Math.round(f.x - r), Math.round(f.y - r), Math.max(1, Math.round(r * 2)), Math.max(1, Math.round(r * 2))); }); ctx.globalAlpha = 1; });
});
// ---- letras em pixels: o texto é escrito pequeno e ampliado sem suavizar ----
let letreiros = {};
function pixels(ctx, texto, x, y, tam, corT, e, alinha) {
  let id = texto + "|" + tam + "|" + corT, l = letreiros[id]; if (!l) {
    let c = document.createElement("canvas"), g = c.getContext("2d"), F = "italic 900 " + tam + "px 'Arial Black', Impact, system-ui, sans-serif"; g.font = F; c.width = Math.ceil(g.measureText(texto).width) + 8; c.height = Math.ceil(tam * 1.3); g.font = F; g.fillStyle = "#fff"; g.fillText(texto, 3, tam); let im = g.getImageData(0, 0, c.width, c.height), v = rgb(corT); for (let i = 0; i < im.data.length; i += 4) { let a = im.data[i + 3] > 120; im.data[i] = v[0]; im.data[i + 1] = v[1]; im.data[i + 2] = v[2]; im.data[i + 3] = a ? 255 : 0; } g.putImageData(im, 0, 0); if (Object.keys(letreiros).length > 80) letreiros = {}; l = letreiros[id] = c;
  }
  ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(l, x - (alinha === "left" ? 0 : l.width * e / 2), y - tam * e, l.width * e, l.height * e); ctx.restore(); return l.width * e;
}
function bloco(ctx, x, y, w, h) { ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(x - w / 2 + 8, y - h / 2 + 11, w, h); ctx.fillStyle = "#fff"; ctx.fillRect(x - w / 2, y - h / 2, w, h); }
function quadriculado(ctx, x, y, w, l, lado) { for (let j = 0; j < l; j++) for (let i = 0; i * lado < w; i++) { ctx.fillStyle = (i + j) % 2 ? "#fff" : PRETO; ctx.fillRect(x + i * lado, y + j * lado, Math.min(lado, w - i * lado), lado); } }
camada(function (ctx) {                   // letreiros, sempre do mesmo tamanho na tela
  if (!palco || !pista) return; let s = mundo.scale, W = (vista.r - vista.l) * s, H = (vista.b - vista.t) * s; ctx.save(); ctx.translate((vista.l + vista.r) / 2, (vista.t + vista.b) / 2); ctx.scale(1 / s, 1 / s); ctx.textAlign = "center";
  if (estado === "menu") {
    let e = Math.min(W * (W < H ? 0.94 : 0.6) / 640, H * 0.74 / 390); ctx.scale(e, e); bloco(ctx, 0, -8, 640, 390); quadriculado(ctx, -320, -203, 640, 2, 10); quadriculado(ctx, -320, 167, 640, 2, 10);
    pixels(ctx, "GRAND PRIX", 3, -104, 24, "#b9bbc4", 3.4); pixels(ctx, "GRAND PRIX", 0, -107, 24, "#e3262b", 3.4);
    if (trocar) { ctx.fillStyle = PRETO; ctx.font = "16px system-ui, sans-serif"; ctx.fillText("montando a pista…", 0, 10); } else desenharMini(ctx, 0, 2, 330, 150, false);
    ctx.fillStyle = PRETO; ctx.font = "bold 42px system-ui, sans-serif"; ctx.fillText("‹", -230, 16); ctx.fillText("›", 230, 16); ctx.font = "bold 19px system-ui, sans-serif"; ctx.fillText(nomeDaPista(), 0, 110); ctx.font = "14px system-ui, sans-serif"; let r = recordes[nomeDaPista()]; ctx.fillText(PISTAS[escolha].mapa ? "melhor volta " + relogioTexto(r) : "W sorteia outra", 0, 129);
    ctx.font = "bold 15px system-ui, sans-serif"; if (tempo % 60 < 42) ctx.fillText("A e D escolhem a pista · espaço larga", 0, 154);
  } else if (estado === "largada") {      // o semáforo
    let n = Math.floor(relogio / 55); bloco(ctx, 0, -H * 0.27, 196, 68); for (let i = 0; i < 3; i++) { ctx.fillStyle = PRETO; ctx.fillRect(-88 + i * 60, -H * 0.27 - 26, 54, 52); ctx.fillStyle = i < n ? "#e3262b" : "#4a4c55"; ctx.fillRect(-78 + i * 60, -H * 0.27 - 16, 34, 32); }
  } else if (estado === "corrida" && relogio < 50) { bloco(ctx, 0, -H * 0.27, 196, 68); for (let i = 0; i < 3; i++) { ctx.fillStyle = PRETO; ctx.fillRect(-88 + i * 60, -H * 0.27 - 26, 54, 52); ctx.fillStyle = "#2fd05a"; ctx.fillRect(-78 + i * 60, -H * 0.27 - 16, 34, 32); } }
  if (aviso && aviso.t < 130 && estado === "corrida") { ctx.font = "bold 22px system-ui, sans-serif"; let w = ctx.measureText(aviso.texto).width + 40; bloco(ctx, 0, -H * 0.27, w, 46); ctx.fillStyle = PRETO; ctx.fillText(aviso.texto, 0, -H * 0.27 + 8); }
  if (estado === "fim" && tempo - fimEm > 70) {
    let c = classificar(), eu1 = c.indexOf(eu) + 1, h = 250; bloco(ctx, 0, -10, 360, h); quadriculado(ctx, -180, -10 - h / 2, 360, 2, 8); pixels(ctx, eu1 === 1 ? "VITÓRIA!" : eu1 + "º LUGAR", 0, -68, 16, "#e3262b", 2.4); ctx.font = "15px system-ui, sans-serif";
    c.forEach(function (q, i) { let y = -34 + i * 22; ctx.fillStyle = PRETO; ctx.fillRect(-150, y - 12, 16, 14); ctx.fillStyle = q.cor; ctx.fillRect(-148, y - 10, 12, 10); ctx.fillStyle = PRETO; ctx.textAlign = "left"; ctx.font = (q === eu ? "bold " : "") + "15px system-ui, sans-serif"; ctx.fillText((i + 1) + "º  " + q.nome, -122, y); ctx.textAlign = "right"; ctx.fillText(q.fim ? relogioTexto(q.fim) : "correndo", 60, y); ctx.fillText(q.melhor ? relogioTexto(q.melhor) : "", 150, y); });
    ctx.textAlign = "center"; ctx.font = "bold 14px system-ui, sans-serif"; ctx.fillStyle = PRETO; if (tempo % 60 < 42) ctx.fillText("espaço corre de novo · A ou D volta ao menu", 0, 98);
  }
  ctx.restore();
});
// ---- placar: um painel fixo, com o mapa ----
let placar = newAstrObj(); const PW = 176, PH = 196;
placar.draw = function (ctx) {
  ctx.fillStyle = "#fff"; ctx.fillRect(-PW / 2, -PH / 2, PW, PH); if (!pista || !eu) return; desenharMini(ctx, 0, -46, PW - 24, 84, true); let y = 24, l = estado === "menu" ? "–" : lugarDe(eu) + "º"; ctx.textAlign = "left"; ctx.fillStyle = PRETO; ctx.font = "italic 900 30px 'Arial Black', Impact, system-ui, sans-serif"; ctx.fillText(l, -78, y + 8);
  ctx.textAlign = "right"; ctx.font = "bold 14px system-ui, sans-serif"; ctx.fillText("volta " + limite(eu.voltas + 1, 1, opcoes.voltas) + "/" + opcoes.voltas, 78, y - 6); ctx.fillText(Math.round(eu.vel * 75) + " km/h", 78, y + 12); ctx.font = "13px system-ui, sans-serif"; ctx.textAlign = "left"; ctx.fillText("tempo", -78, y + 34); ctx.fillText("melhor volta", -78, y + 52); ctx.textAlign = "right"; ctx.fillText(estado === "corrida" || estado === "fim" ? relogioTexto(eu.fim || relogio) : relogioTexto(0), 78, y + 34); ctx.fillText(relogioTexto(eu.melhor), 78, y + 52); ctx.fillStyle = "#e3e4ea"; ctx.fillRect(-78, y + 60, 156, 7); ctx.fillStyle = "#e3262b"; ctx.fillRect(-78, y + 60, 156 * limite(eu.vel / VEL_MAX, 0, 1), 7);
};

// ======================================================================== SONS
let agenda = [], motor = null, guincho = null;
function nota(q, som) { agenda.push({ em: tempo + q, som: som }); }
const SONS = {
  luz: function () { nota(0, { wave: "square", from: 440, to: 440, time: 0.16, volume: 0.06, sustain: true }); }, verde: function () { nota(0, { wave: "square", from: 880, to: 880, time: 0.5, volume: 0.06, sustain: true }); },
  toque: function (v) { nota(0, { wave: "noise", from: 1500, to: 200, time: 0.1, volume: 0.25 * v }); nota(0, { wave: "square", from: 190, to: 90, time: 0.07, volume: 0.06 * v }); }, pneu: function (v) { nota(0, { wave: "sine", from: 190, to: 70, time: 0.13, volume: 0.3 * v }); },
  explosao: function (v) { nota(0, { wave: "noise", from: 2200, to: 50, time: 1, volume: 0.5 * v }); nota(0, { wave: "bits", from: 1800, to: 160, time: 0.55, volume: 0.1 * v }); nota(0, { wave: "sine", from: 130, to: 34, time: 0.5, volume: 0.35 * v }); },
  oleo: function (v) { nota(0, { wave: "sine", time: 0.42, volume: 0.1 * v, steps: [900, 760, 940, 700, 860, 620, 760, 520, 640, 430] }); }, quica: function (v) { nota(0, { wave: "triangle", from: 420, to: 190, time: 0.07, volume: 0.13 * v }); },
  salto: function (v) { nota(0, { wave: "square", from: 220, to: 700, time: 0.24, volume: 0.05 * v }); }, pouso: function (v) { nota(0, { wave: "noise", from: 700, to: 90, time: 0.16, volume: 0.35 * v }); }, agua: function (v) { nota(0, { wave: "noise", from: 3200, to: 300, time: 0.6, volume: 0.28 * v }); nota(6, { wave: "sine", from: 300, to: 90, time: 0.3, volume: 0.14 * v }); },
  volta: function () { nota(0, { wave: "square", time: 0.24, volume: 0.05, steps: [784, 988, 1175] }); }, bandeira: function () { nota(0, { wave: "square", time: 1, volume: 0.055, steps: [523, 523, 659, 784, 784, 659, 784, 1047, 1047, 1047] }); }, troca: function () { nota(0, { wave: "square", from: 660, to: 660, time: 0.04, volume: 0.04 }); }
};
function tocar(n, v) { if (opcoes.som) SONS[n](v === undefined ? 1 : v); }
function soarPerto(c, n) { if (!eu) return; let d = Math.hypot(c.x - eu.x, c.y - eu.y); if (d < 330 && estado !== "menu") tocar(n, c === eu || c.c === eu ? 1 : 0.5 * (1 - d / 330)); }
function roncar() {                       // o motor sobe em cinco marchas; o guincho dura enquanto os pneus deslizam
  let toca = opcoes.som && eu && !eu.batido && estado !== "menu" && estado !== "fim"; if (!toca) { if (motor) { motor.stop(); motor = null; } if (guincho) { guincho.stop(); guincho = null; } return; }
  let r = eu.vel / VEL_MAX, m = Math.min(4, Math.floor(r * 5)), giro = estado === "largada" ? 0.25 + 0.2 * Math.abs(Math.sin(tempo * 0.09)) * (mundo.keyMatrix.w || mundo.keyMatrix.up ? 3 : 1) : 0.35 + (r * 5 - m) * 0.65, f = 42 + giro * 62 + m * 9 + (eu.z > 0 ? 40 : 0); if (!motor) motor = palco.playSound({ wave: "sawtooth", from: f, time: 1, volume: 0.028, loop: true, highpass: 90 }); if (motor.set) motor.set({ from: f });
  if (eu.derrapa && eu.vel > 1 && chaoEm(eu.x, eu.y) !== GRAMA) { if (!guincho) guincho = palco.playSound({ wave: "square", from: 720, time: 1, volume: 0.02, loop: true, highpass: 500 }); if (guincho.set) guincho.set({ from: 640 + entre(-60, 60) + eu.vel * 40 }); } else if (guincho) { guincho.stop(); guincho = null; }
}

// ======================================================================== O CICLO DO JOGO
function escolher(d) { if (estado === "fim" && tempo - fimEm > 70) { estado = "menu"; prepararCarros(); return; } if (estado !== "menu") return; escolha = (escolha + d + PISTAS.length) % PISTAS.length; trocar = 14; tocar("troca"); }
mundo.keyAction("w", function () { if (estado === "menu" && !PISTAS[escolha].mapa) { trocar = 3; tocar("troca"); } }, "acelera"); mundo.keyAction("a", function () { escolher(-1); }, "←"); mundo.keyAction("d", function () { escolher(1); }, "→"); mundo.keyAction("s", null, "freia");
mundo.keyAction("space", function () { if (estado === "menu" || (estado === "fim" && tempo - fimEm > 70)) largar(); }, "derrapa");
if (!noCanvas) { mundo.keyAction("up", null, ""); mundo.keyAction("down", null, ""); mundo.keyAction("left", function () { escolher(-1); }, ""); mundo.keyAction("right", function () { escolher(1); }, ""); }      // na página, as setas também servem
mundo.onEnterFrame = function () {
  if (!palco) return; medirVista(); tempo++; if (trocar && --trocar === 0) abrirPista(); if (!pista) return; let k = mundo.keyMatrix;
  if (estado === "largada") { relogio++; if (relogio === 55 || relogio === 110 || relogio === 165) tocar("luz"); if (relogio >= 220) { estado = "corrida"; relogio = 0; tocar("verde"); } }
  else if (estado === "corrida" || estado === "fim") {
    relogio++; carros.forEach(function (c) { if (c === eu && estado === "corrida") dirigir(c, k.w || k.up, k.s || k.down, (k.d || k.right ? 1 : 0) - (k.a || k.left ? 1 : 0), k.space); else pilotar(c); }); toques(); moverPilotos();
    carros.forEach(function (c) { if (c.batido || c.z > 0) return; let s = noAlto(c) || pista.P[c.i].ponte ? ASFALTO : chaoEm(c.x, c.y); if (c.vel > 0.7 && (s === GRAMA || s === AREIA) && tempo % 3 === 0) poeira(c, 1); if (c.derrapa && c.vel > 0.8) { if (!noAlto(c)) riscar(c); if (tempo % 4 === 0 && s === ASFALTO) fumaca(c.x - Math.cos(c.h) * 7, c.y - Math.sin(c.h) * 7); } });
  }
  if (tempo % 14 === 0) pista.chamines.forEach(function (c) { fumaca(c[0], c[1], "#d5d6dc"); });
  faiscas = faiscas.filter(function (f) { f.x += f.vx; f.y += f.vy; if (!f.cresce) { f.vx *= 0.94; f.vy *= 0.94; } return ++f.t < f.vida; }); if (aviso) aviso.t++;
  agenda = agenda.filter(function (n) { if (tempo < n.em) return true; palco.playSound(n.som); return false; }); roncar(); moverCamera();
};
function riscar(c) {                      // as marcas de pneu ficam na pista até o fim
  let g = pista.fig.getContext("2d"), ca = Math.cos(c.h), sa = Math.sin(c.h), s = chaoEm(c.x, c.y); if (s === AGUA) return; g.fillStyle = s === GRAMA && TEMAS[opcoes.tema].semGrama ? "rgba(120,120,130,0.25)" : "rgba(20,20,24,0.24)"; [-4, 4].forEach(function (l) { for (let k = 0; k < c.vel; k += 1.5) g.fillRect(Math.round(c.x - ca * (6 + k) - sa * l), Math.round(c.y - sa * (6 + k) + ca * l), 2, 2); });
}
function moverCamera() {
  let gira = opcoes.camera === "tela", tx = eu.x + (gira ? 0 : eu.vx * 20), ty = eu.y + (gira ? 0 : eu.vy * 20), a = foco.x, b = foco.y, f = gira ? 0.35 : 0.09;
  foco.x += (tx - foco.x) * f; foco.y += (ty - foco.y) * f; cam.x += foco.x - a; cam.y += foco.y - b; let alvo = gira ? -eu.h - Math.PI / 2 : 0; giroTela += volta(alvo - giroTela) * (gira ? 0.11 : 1);
}
mundo.addChild(cam);
palco = createAstrStage(mundo, "center center");
{ let dpr = window.devicePixelRatio || 1; mundo.scale = Math.max(1, Math.round(limite(Math.min(palco.height / VISTA, palco.width / 210), 1, 8) * dpr) / dpr); }      // um número inteiro de pontos da tela para cada pixel do jogo
medirVista(); palco.follow(cam);
placar.scale = Math.min(1, palco.width / 480); palco.addPanel(placar, "top left", PW * placar.scale, PH * placar.scale, "Placar");

// ======================================================================== JANELA DE OPÇÕES
// No Canvas Infinito, é uma janela, que só se abre com um clique no botão; numa página, um quadro no canto.
function montarOpcoes(lugar) {
  let lista = function (nome, titulo, pares) { return '<label style="display:grid;gap:4px"><span>' + titulo + '</span><select name="' + nome + '" style="font:inherit;padding:5px 4px;width:100%">' + pares.map(function (p) { return '<option value="' + p[0] + '">' + p[1] + '</option>'; }).join("") + '</select></label>'; };
  lugar.innerHTML = '<div style="padding:10px 14px;font:14px/1.3 system-ui,sans-serif;display:grid;gap:9px"><label style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" name="som" style="width:18px;height:18px;margin:0">Som</label>' + lista("tema", "Tema", Object.keys(TEMAS).map(function (k) { return [k, TEMAS[k].nome]; })) + lista("camera", "Nas curvas", [["carro", "O carro gira"], ["tela", "O cenário gira"]]) + lista("voltas", "Voltas", [[2, "2"], [3, "3"], [5, "5"], [10, "10"]]) + '</div>';
  lugar.querySelectorAll("[name]").forEach(function (c) {
    if (c.type === "checkbox") c.checked = opcoes[c.name]; else c.value = opcoes[c.name];
    c.addEventListener("input", function () { opcoes[c.name] = c.type === "checkbox" ? c.checked : c.name === "voltas" ? +c.value : c.value; if (c.name === "tema") pintarPista(); guardar(); });
    c.addEventListener("change", function () { c.blur(); });     // devolve o teclado ao jogo
  });
}
let encerrar = palco.remove;
if (noCanvas && window.widget && !window.widget._astrVazia) {
  let v = document.getElementById("viewport"), W = v.clientWidth, H = v.clientHeight; if (exist("Opções")) remove("Opções");
  window.appgrandprixopcoes = function (id) { montarOpcoes(document.getElementById(id)); };
  let botao = document.createElement("button"); botao.type = "button"; botao.textContent = "Opções";
  botao.style.cssText = "position:absolute;top:12px;right:12px;z-index:1;padding:9px 16px;font:600 13px system-ui,sans-serif;background:var(--win-bg,#fff);color:var(--text,#1c1c22);border:1px solid var(--win-border,#c9cbd6);border-radius:8px;cursor:pointer";
  ["pointerdown", "mousedown", "touchstart"].forEach(function (t) { botao.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });      // o clique é do botão, não do Canvas
  botao.addEventListener("click", function () { botao.blur(); if (exist("Opções")) { remove("Opções"); return; } run("Opções", "appgrandprixopcoes", {}, 216, 266); widget("Opções", 216, 266, v.clientWidth - 228, 58); });
  palco._el.appendChild(botao); if (W >= 1000) widget("Controles", 420, 142, 12, H - 154);
  palco.remove = function () { encerrar(); botao.remove(); if (exist("Opções")) remove("Opções"); };
} else {
  let q = document.createElement("details");
  q.style.cssText = "position:" + (palco._el === document.body ? "fixed" : "absolute") + ";top:10px;right:10px;z-index:2;background:#fff;color:#26282b;border:1px solid #26282b;color-scheme:light";
  q.innerHTML = '<summary style="padding:8px 14px;font:bold 14px system-ui,sans-serif;cursor:pointer">Opções</summary><div></div>';
  q.firstChild.addEventListener("click", function () { let s = this; setTimeout(function () { s.blur(); }, 0); });
  montarOpcoes(q.lastChild); palco._el.appendChild(q); palco.remove = function () { encerrar(); q.remove(); };
}
