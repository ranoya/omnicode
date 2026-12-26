// Rali Vetorial: um jogo de labirinto e perseguição, feito com o Asteroids Engine.
// Junte as bandeiras, fuja dos carros vermelhos e solte fumaça para despistá-los.
//
// Exemplo do Asteroids Engine rodando dentro do Omnigraph / Omnicode Canvas
//
// O mesmo código, colocado em um documento HTML que carregue a biblioteca através de
// <script src="https://astr2dengine.vercel.app/asteroids.js"><\/script>
// também funciona, e está disponível em:
//
// https://astr2dengine.vercel.app/rali.html
//


const T = 60;                             // tamanho de cada casa do labirinto
const COL = 31, LIN = 31;                 // casas na largura e na altura (números ímpares)
const LADOS = [[1, 0], [0, 1], [-1, 0], [0, -1]];   // direita, baixo, esquerda, cima
const AZUL = "#2f7de1", VERMELHO = "#e5484d", OURO = "#d99a00";

let mundo = newAstrObj();
mundo.materialState = "gaseous";          // as casas guiam os carros: ninguém precisa ser barrado
let palco;                                // o Stage, criado no fim

let fase = 1, pontos = 0, vidas = 3, valor = 1, dobro = 1, combustivel = 100;
let estado = "inicio";                    // inicio, pronto, jogando, batida, vitoria, fim
let relogio = 0, recorde = 0, motor = null;
try { recorde = +localStorage.getItem("rali:recorde") || 0; } catch (e) {}

let mapa, bandeiras = [], pedras = [], inimigos = [], nuvens = [];

// ---- posições: a casa de partida do carrinho fica no (0, 0) ----
const PC = 15, PL = 27;
function px(c) { return (c - PC) * T; }
function py(l) { return (l - PL) * T; }
function livre(c, l) { return l >= 0 && l < LIN && c >= 0 && c < COL && mapa[l][c] === 0; }
function temPedra(c, l) { return pedras.some(function (p) { return p.c === c && p.l === l; }); }

// ---- o labirinto: escavado ao acaso, depois aberto para ter muitas voltas ----
function sortearMapa() {
  mapa = Array.from({ length: LIN }, function () { return new Array(COL).fill(1); });
  let pilha = [[PC, PL]];
  mapa[PL][PC] = 0;
  while (pilha.length) {
    let atual = pilha[pilha.length - 1], c = atual[0], l = atual[1];
    let opcoes = LADOS.filter(function (d) {
      let x = c + d[0] * 2, y = l + d[1] * 2;
      return x > 0 && y > 0 && x < COL && y < LIN && mapa[y][x] === 1;
    });
    if (!opcoes.length) { pilha.pop(); continue; }
    let d = opcoes[Math.floor(Math.random() * opcoes.length)];
    mapa[l + d[1]][c + d[0]] = 0;
    mapa[l + d[1] * 2][c + d[0] * 2] = 0;
    pilha.push([c + d[0] * 2, l + d[1] * 2]);
  }
  for (let l = 1; l < LIN; l += 2) for (let c = 1; c < COL; c += 2) {   // sem becos
    let paredes = LADOS.filter(function (d) {
      let x = c + d[0], y = l + d[1];
      return x > 0 && y > 0 && x < COL - 1 && y < LIN - 1 && mapa[y][x] === 1;
    });
    let saidas = LADOS.filter(function (d) { return livre(c + d[0], l + d[1]); }).length;
    if (paredes.length && (saidas < 2 || Math.random() < 0.3)) {
      let d = paredes[Math.floor(Math.random() * paredes.length)];
      mapa[l + d[1]][c + d[0]] = 0;
    }
  }
}
function distancias(c, l) {               // quantas casas até cada ponto, desviando das pedras
  let d = mapa.map(function (x) { return x.map(function () { return -1; }); }), fila = [[c, l]];
  d[l][c] = 0;
  for (let i = 0; i < fila.length; i++) {
    let a = fila[i][0], b = fila[i][1];
    LADOS.forEach(function (v) {
      let x = a + v[0], y = b + v[1];
      if (livre(x, y) && d[y][x] < 0 && !temPedra(x, y)) { d[y][x] = d[b][a] + 1; fila.push([x, y]); }
    });
  }
  return d;
}

let labirinto = newAstrObj();
labirinto.draw = function (ctx) {
  let meio = T / 2;
  ctx.globalAlpha *= 0.1;                 // miolo das paredes, bem claro
  mapa.forEach(function (linha, l) {
    for (let c = 0; c < COL; c++) {
      if (!linha[c]) continue;
      let ini = c; while (c < COL && linha[c]) c++;
      ctx.fillRect(px(ini) - meio, py(l) - meio, (c - ini) * T, T);
    }
  });
  ctx.globalAlpha *= 10;                  // contorno: só entre parede e caminho
  for (let l = 1; l < LIN; l++) for (let c = 0; c < COL; c++) {
    if (mapa[l][c] === mapa[l - 1][c]) continue;
    let ini = c; while (c < COL && mapa[l][c] !== mapa[l - 1][c]) c++;
    ctx.moveTo(px(ini) - meio, py(l) - meio); ctx.lineTo(px(c) - meio, py(l) - meio);
  }
  for (let c = 1; c < COL; c++) for (let l = 0; l < LIN; l++) {
    if (mapa[l][c] === mapa[l][c - 1]) continue;
    let ini = l; while (l < LIN && mapa[l][c] !== mapa[l][c - 1]) l++;
    ctx.moveTo(px(c) - meio, py(ini) - meio); ctx.lineTo(px(c) - meio, py(l) - meio);
  }
  ctx.rect(px(0) - meio, py(0) - meio, COL * T, LIN * T);
  ctx.stroke();
};
mundo.addChild(labirinto);

// ---- carros: andam de casa em casa, pelo meio do caminho ----
function novoCarro(cor, c, l, lado) {
  let carro = newAstrObj();
  carro.draw = function (ctx) {
    ctx.fillStyle = ctx.strokeStyle = cor;
    ctx.fillRect(-14, -13, 9, 4); ctx.fillRect(7, -12, 7, 4);     // rodas
    ctx.fillRect(-14, 9, 9, 4); ctx.fillRect(7, 8, 7, 4);
    ctx.moveTo(-17, -8); ctx.lineTo(8, -7); ctx.lineTo(19, -3);
    ctx.lineTo(19, 3); ctx.lineTo(8, 7); ctx.lineTo(-17, 8); ctx.closePath();
    ctx.moveTo(-6, -5); ctx.lineTo(3, -4); ctx.lineTo(3, 4); ctx.lineTo(-6, 5); ctx.closePath();
    ctx.stroke();
  };
  carro.partida = [c, l, lado];
  carro.largar = function () {
    this.c = this.partida[0]; this.l = this.partida[1]; this.lado = this.partida[2];
    this.andou = 0; this.tonto = 0;
    this.x = px(this.c); this.y = py(this.l); this.rotate = this.lado * 90;
  };
  carro.andar = function (velocidade, escolher) {
    this.andou += velocidade;
    while (this.andou >= T) {             // chegou à próxima casa: decide para onde vai
      this.andou -= T;
      this.c += LADOS[this.lado][0]; this.l += LADOS[this.lado][1];
      this.lado = escolher.call(this);
    }
    if (!livre(this.c + LADOS[this.lado][0], this.l + LADOS[this.lado][1])) { this.lado = escolher.call(this); this.andou = 0; }
    this.x = px(this.c) + LADOS[this.lado][0] * this.andou;
    this.y = py(this.l) + LADOS[this.lado][1] * this.andou;
    let giro = ((this.lado * 90 - this.rotate) % 360 + 540) % 360 - 180;
    this.rotate += giro * 0.35;           // vira aos poucos
  };
  carro.saidas = function () {            // lados abertos, menos o de voltar
    let eu = this;
    return [0, 1, 2, 3].filter(function (i) { return i !== (eu.lado + 2) % 4 && livre(eu.c + LADOS[i][0], eu.l + LADOS[i][1]); });
  };
  carro.largar();
  mundo.addChild(carro);
  return carro;
}

// ---- o carrinho do jogador ----
let carro;
function montarCarrinho() {
  carro = novoCarro(AZUL, PC, PL, 3);
  carro.querer = 3;
  function tecla(nome, lado, rotulo) {
    carro.keyAction(nome, function () {
      this.querer = lado;
      if (estado === "inicio") comecar();
      if (estado === "jogando" && lado === (this.lado + 2) % 4 && this.andou > 0) {   // meia-volta na hora
        this.c += LADOS[this.lado][0]; this.l += LADOS[this.lado][1];
        this.andou = T - this.andou; this.lado = lado;
      }
    }, rotulo);
  }
  tecla("a", 2, "←"); tecla("w", 3, "↑"); tecla("s", 1, "↓"); tecla("d", 0, "→");
  carro.keyAction("space", function () {
    if (estado === "inicio") comecar();
    else if (estado === "fim" && relogio > 60) recomecar();
    else if (estado === "jogando" && combustivel > 4) { this.fumaca = 3; combustivel -= 4; palco.playSound("smoke"); }
  }, "fumaça");

  carro.onEnterFrame = function () {
    if (estado !== "jogando") return;
    combustivel = Math.max(0, combustivel - 0.022);
    this.andar(combustivel > 0 ? 4.2 : 2, function () {
      if (this.fumaca > 0) { this.fumaca--; soltarFumaca(this.c, this.l, this.lado); }
      let s = this.saidas();
      if (s.indexOf(this.querer) >= 0) return this.querer;
      if (s.indexOf(this.lado) >= 0) return this.lado;
      return s.length ? s[Math.floor(Math.random() * s.length)] : (this.lado + 2) % 4;   // parede: vira sozinho
    });
    let eu = this;
    bandeiras.slice().forEach(function (b) { if (eu.hitTest(b)) pegar(b); });
    if (estado === "jogando" && inimigos.concat(pedras).some(function (o) { return eu.hitTest(o); })) bater();
  };
}

// ---- os perseguidores ----
function novoInimigo(i) {
  let lugares = [[1, 29], [29, 29], [1, 1], [29, 1], [15, 1], [1, 15], [29, 15]], p = lugares[i % lugares.length];
  let e = novoCarro(VERMELHO, p[0], p[1], 0);
  e.lado = e.saidas()[0] || 0; e.partida[2] = e.lado; e.largar();
  e.esperto = 0.55 + Math.min(0.35, i * 0.05 + fase * 0.04);
  e.onEnterFrame = function () {
    if (estado !== "jogando" || relogio < 60) return;
    if (this.tonto > 0) { this.tonto--; this.rotate += 14; return; }
    let eu = this;
    if (nuvens.some(function (n) { return n.idade < 200 && eu.hitTest(n); })) { this.tonto = 130; return; }
    this.andar(Math.min(4, 3 + fase * 0.18), function () {
      let eu = this, s = this.saidas().filter(function (i) { return !temPedra(eu.c + LADOS[i][0], eu.l + LADOS[i][1]); });
      if (!s.length) return (this.lado + 2) % 4;
      if (Math.random() > this.esperto) return s[Math.floor(Math.random() * s.length)];
      return s.sort(function (a, b) {     // o lado que mais aproxima do carrinho
        return Math.hypot(eu.c + LADOS[a][0] - carro.c, eu.l + LADOS[a][1] - carro.l) - Math.hypot(eu.c + LADOS[b][0] - carro.c, eu.l + LADOS[b][1] - carro.l);
      })[0];
    });
  };
  inimigos.push(e);
}

// ---- bandeiras, pedras e fumaça ----
function novaBandeira(c, l, especial) {
  let b = newAstrObj();
  b.c = c; b.l = l; b.x = px(c); b.y = py(l); b.especial = especial;
  b.draw = function (ctx) {
    ctx.strokeStyle = ctx.fillStyle = OURO;
    ctx.moveTo(-8, 16); ctx.lineTo(-8, -16); ctx.lineTo(12, -8); ctx.lineTo(-8, 0);
    ctx.stroke();
    if (this.especial) { ctx.font = "bold 15px sans-serif"; ctx.fillText("×2", -3, 17); }
  };
  b.onEnterFrame = function () { this.scaleX = 0.85 + Math.sin(this.currentFrame / 12) * 0.15; };
  bandeiras.push(b); mundo.addChild(b);
}
function novaPedra(c, l) {
  let p = newAstrObj();
  p.c = c; p.l = l; p.x = px(c); p.y = py(l);
  p.draw = function (ctx) {
    [[-16, 6], [-10, -10], [3, -14], [15, -4], [13, 11], [-4, 15]].forEach(function (q) { ctx.lineTo(q[0], q[1]); });
    ctx.closePath(); ctx.moveTo(-10, -10); ctx.lineTo(0, 0); ctx.lineTo(13, 11); ctx.stroke();
  };
  pedras.push(p); mundo.addChild(p);
}
function soltarFumaca(c, l, lado) {
  let n = newAstrObj();
  n.x = px(c) - LADOS[lado][0] * 20; n.y = py(l) - LADOS[lado][1] * 20; n.idade = 0;
  n.draw = function (ctx) {
    [[0, 0, 13], [-11, 6, 9], [10, 7, 10], [6, -10, 8], [-9, -8, 9]].forEach(function (q) { ctx.moveTo(q[0] + q[2], q[1]); ctx.arc(q[0], q[1], q[2], 0, 7); });
    ctx.stroke();
  };
  n.onEnterFrame = function () {
    this.idade++; this.rotate += 1; this.scale = Math.min(1.3, 0.5 + this.idade / 40);
    this.alpha = Math.min(0.8, (260 - this.idade) / 80);
    if (this.idade > 250) { nuvens.splice(nuvens.indexOf(this), 1); mundo.removeChild(this); }
  };
  nuvens.push(n); mundo.addChild(n);
}
function estilhacos(x, y, cor, quantos) {
  for (let i = 0; i < quantos; i++) {
    let e = newAstrObj(), a = Math.random() * 6.3, v = 1 + Math.random() * 5;
    e.x = x; e.y = y; e.rotate = Math.random() * 360;
    e.draw = function (ctx) { ctx.strokeStyle = cor; ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.stroke(); };
    e.onEnterFrame = function () {
      this.x += Math.cos(a) * v; this.y += Math.sin(a) * v; this.rotate += 11; this.alpha -= 0.017;
      if (this.alpha <= 0.02) mundo.removeChild(this);
    };
    mundo.addChild(e);
  }
}

// ---- letreiro, perto do carrinho ----
let letreiro = newAstrObj();
letreiro.draw = function (ctx) {
  let t = { inicio: ["RALI VETORIAL", "aperte uma tecla para largar"], pronto: ["FASE " + fase, "prepare-se"], vitoria: ["FASE COMPLETA", "bônus de combustível"], fim: ["FIM DE JOGO", relogio > 60 ? "espaço para recomeçar" : pontos + " pontos"] }[estado];
  if (!t) return;
  ctx.textAlign = "center"; ctx.font = "bold 30px sans-serif";
  ctx.fillText(t[0], 0, 0);
  ctx.font = "16px sans-serif"; ctx.fillText(t[1], 0, 26);
};

// ---- radar e placar: um painel que não se move com a tela ----
let radar = newAstrObj();
radar.draw = function (ctx) {
  let k = 130 / (COL * T);
  let marca = function (o, r) { let x = -65 + (o.x - px(0) + T / 2) * k, y = -100 + (o.y - py(0) + T / 2) * k; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  ctx.globalAlpha *= 0.12; ctx.fillRect(-65, -100, 130, 130);
  ctx.globalAlpha /= 0.12; ctx.strokeRect(-65, -100, 130, 130);
  ctx.fillStyle = OURO; bandeiras.forEach(function (b) { marca(b, 2.5); });
  ctx.fillStyle = VERMELHO; inimigos.forEach(function (e) { marca(e, 2.5); });
  ctx.fillStyle = AZUL; if (this.currentFrame % 30 < 20) marca(carro, 3.5);

  ctx.fillStyle = ctx.strokeStyle;
  ctx.font = "bold 20px sans-serif"; ctx.fillText(pontos, -65, 53);
  ctx.font = "12px sans-serif"; ctx.fillText("recorde " + recorde, -65, 69);
  ctx.textAlign = "right"; ctx.fillText("fase " + fase, 65, 53);
  ctx.strokeRect(-65, 78, 130, 8);        // combustível
  ctx.fillStyle = combustivel < 25 ? VERMELHO : OURO; ctx.fillRect(-64, 79, 128 * combustivel / 100, 6);
  ctx.fillStyle = AZUL; for (let i = 0; i < vidas; i++) ctx.fillRect(-65 + i * 18, 94, 13, 6);
};

// ---- regras ----
const MUSICA = {
  speed: 9,
  voices: [
    { wave: "square", volume: 0.05, notes: "D5 - A4 D5 F5 - D5 - E5 - C5 E5 G5 - E5 - | F5 - D5 F5 A5 - G5 F5 E5*2 C5*2 A4*4 | Bb4 - D5 F5 Bb5 - A5 - G5 - E5 C5 G5 - F5 E5 | F5 E5 D5 C5 D5*2 A4*2 D5*4 - - A4 C5" },
    { wave: "triangle", volume: 0.16, notes: "D3 - D3 A3 D3 - D3 A3 C3 - C3 G3 C3 - C3 G3 | D3 - D3 A3 D3 - D3 A3 A2 - A2 E3 A2 - A2 E3 | Bb2 - Bb2 F3 Bb2 - Bb2 F3 C3 - C3 G3 C3 - C3 G3 | D3 - A2 - D3 - A2 - D3*4 D3 - A2 C3" },
    { wave: "noise", volume: 0.05, notes: "x - x x" }
  ]
};
function limpar(lista) { lista.forEach(function (o) { if (o.parent) mundo.removeChild(o); }); lista.length = 0; }
function novaFase() {
  [bandeiras, pedras, inimigos, nuvens].forEach(limpar);
  sortearMapa();
  valor = 1; dobro = 1; combustivel = 100;
  let casas = [];
  for (let l = 1; l < LIN - 1; l++) for (let c = 1; c < COL - 1; c++) if (livre(c, l) && Math.hypot(c - PC, l - PL) > 4) casas.push([c, l]);
  casas.sort(function () { return Math.random() - 0.5; });
  let longe = function (p, d) { return bandeiras.concat(pedras).every(function (b) { return Math.hypot(b.c - p[0], b.l - p[1]) >= d; }); };
  for (let i = 0; i < casas.length && bandeiras.length < 10; i++) if (casas[i][0] % 2 && casas[i][1] % 2 && longe(casas[i], 5)) novaBandeira(casas[i][0], casas[i][1], bandeiras.length === 4);
  for (let i = 0; i < casas.length && pedras.length < 2 + fase; i++) {
    if (!longe(casas[i], 3)) continue;
    novaPedra(casas[i][0], casas[i][1]);
    let d = distancias(PC, PL);           // a pedra não pode fechar o caminho de nenhuma bandeira
    if (bandeiras.some(function (b) { return d[b.l][b.c] < 0; })) mundo.removeChild(pedras.pop());
  }
  for (let i = 0; i < Math.min(7, 2 + fase); i++) novoInimigo(i);
  mundo.addChild(carro); mundo.addChild(letreiro);     // por cima de tudo
  posicionar();
}
function posicionar() {
  carro.largar(); carro.querer = 3; carro.fumaca = 0; carro.visible = true;
  inimigos.forEach(function (e) { e.largar(); });
  limpar(nuvens);
}
function mudar(novo) { estado = novo; relogio = 0; }
function comecar() { mudar("pronto"); palco.playSound("powerup"); }
function recomecar() { fase = 1; pontos = 0; vidas = 3; novaFase(); comecar(); }
function pegar(b) {
  bandeiras.splice(bandeiras.indexOf(b), 1); mundo.removeChild(b);
  if (b.especial) dobro = 2;
  pontos += 100 * valor * dobro; valor++;
  palco.playSound(b.especial ? "powerup" : "coin");
  estilhacos(b.x, b.y, OURO, 8);
  if (!bandeiras.length) { silenciar(); palco.playSound("powerup", { time: 0.9 }); mudar("vitoria"); }
}
function silenciar() { palco.stopMusic(); if (motor) motor.stop(); motor = null; }
function bater() {
  silenciar(); palco.playSound("explosion");
  estilhacos(carro.x, carro.y, AZUL, 26); estilhacos(carro.x, carro.y, OURO, 14);
  carro.visible = false; vidas--; mudar("batida");
}
mundo.onEnterFrame = function () {
  relogio++;
  letreiro.x = carro.x; letreiro.y = carro.y + 60;
  if (estado === "pronto" && relogio > 80) { mudar("jogando"); palco.playMusic(MUSICA); motor = palco.playSound("engine"); }
  if (estado === "batida" && relogio > 110) {
    if (vidas > 0) { posicionar(); mudar("pronto"); }
    else { mudar("fim"); carro.visible = true; }
  }
  if (estado === "vitoria") {
    if (combustivel > 0) { combustivel = Math.max(0, combustivel - 1); pontos += 10; }
    if (relogio > 150) { fase++; novaFase(); mudar("pronto"); }
  }
  if (pontos > recorde) { recorde = pontos; if (estado !== "vitoria") try { localStorage.setItem("rali:recorde", recorde); } catch (e) {} }
};

montarCarrinho();
novaFase();
palco = createAstrStage(mundo, "center center");
palco.follow(carro);                      // a tela (ou o pan do Canvas) acompanha o carrinho
radar.scale = Math.min(1, palco.width / 380, palco.height / 440);      // tela pequena, radar menor
palco.addPanel(radar, "top right", 146 * radar.scale, 216 * radar.scale, "Radar");