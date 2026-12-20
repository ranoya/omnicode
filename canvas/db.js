devmode();
ungroovy();
setTheme("Light");
centerControls();
setBackground("#debe34");
inertia();
miniMap();


window.regex = function () {
    newidoc('https://regexr.com/', 'Regexr');
    center("Regexr");

}



window.listaeditores = function () {
  if (!exist("Editores de Código")) {
    newidoc("https://poepalette.vercel.app/csv?css=https://poepalette.vercel.app/dev/bigblue.css&json=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit#gid=0&plugins=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit#gid=162814784&css=https://poepalette.vercel.app/dev/bigblue.css", "Editores de Código", 860, 650, 450, -450);
  }

  center("Editores de Código");
}


window.notedb = function () {
  if (!exist("Instruções SQL")) {
    omninotebook("https://omnicode.vercel.app/canvas/sql.html", "Instruções SQL");
  }
  center("Instruções SQL");
  /* newidoc(`https://omnicode.vercel.app/notebook/?temptheme=${localStorage.getItem('infcanvas:theme')}&load=https://omnicode.vercel.app/canvas/sql.html`, "Instruções"); */
}

window.notedatat = function () {
  if (!exist("Instruções DATAT")) {
    omninotebook("https://omnicode.vercel.app/canvas/sobredatat.html", "Instruções DATAT");
  }
  center("Instruções DATAT");
  /*
  newidoc(`https://omnicode.vercel.app/notebook/?temptheme=${localStorage.getItem('infcanvas:theme')}&load=https://omnicode.vercel.app/canvas/sobredatat.html`, "Instruções DATAT"); */
}

window.exemploviz = function () {
  code("https://omnidocs.vercel.app/livros/assets/codigosp5/processatabular.js", "P5", 787, 815, 335, -1080, "Visualização");
  datatgsdata();

  setTimeout(function () { 

    linkdata("DataT 1", "Visualização");
    setPosition("DataT 1", 398, 700, -193, -970);
    coderun("Visualização");
    
  }, 2500);
}

window.exemplodatainout = function () {
  code("https://omnidocs.vercel.app/livros/assets/codigojs/canvasdadosenvia.js", "Javascript", 604, 237, 335, -1500, "Saída de Dados");
  code("https://omnidocs.vercel.app/livros/assets/codigojs/canvasdadosrecebidos.js", "Javascript", 423, 200, 1112, -1850, "Entrada de Dados");
  center("Entrada de Dados");

  setTimeout(function () {
    linkdata("Saída de Dados", "Entrada de Dados");
  }, 2500);

  setTimeout(function () {
    samewindowcoderun("Saída de Dados");
  }, 2600);
  
  setTimeout(function () {
    samewindowcoderun("Entrada de Dados");
  }, 2700);
  
}

window.dicionariohtml = function () {
  if (!exist("Dicionário HTML")) {
    newidoc(`https://omnidocs.vercel.app/glossario/web.html?filtra=_html&titulo=Dicionário%20HTML&bg=${getcssv("--accent")}&fg=${getcssv("--bg")}`, "Dicionário HTML", 810, 990, -810, 990);
  }

  center("Dicionário HTML");
}

window.dicionariocss = function () {
  if (!exist("Dicionário CSS")) {
    newidoc(`https://omnidocs.vercel.app/glossario/web.html?filtra=_css&titulo=Dicionário%20CSS&bg=${getcssv("--accent")}&fg=${getcssv("--bg")}`, "Dicionário CSS", 930, 990, 180, 990);
  }

  center("Dicionário CSS");
}

window.exemplosweb = function () {
  if (!exist("Exemplos HTML, CSS e SVG")) {
    newidoc(`https://omnidocs.vercel.app/glossario/web.html?filtra=aula-web&titulo=Exemplos%20desenvolvido%20em%20aula&bg=${getcssv("--accent")}&fg=${getcssv("--bg")}`, "Exemplos HTML, CSS e SVG", 1110, 990, -2100, 990);
  }

  center("Exemplos HTML, CSS e SVG");
}

window.exemplosdgen = function () {
  if (!exist("Exemplos Javascript, P5, D3 e SVG")) {
    newidoc(`https://omnidocs.vercel.app/glossario/web.html?filtra=aula-dgen&titulo=Exemplos%20desenvolvido%20em%20aula&bg=${getcssv("--accent")}&fg=${getcssv("--bg")}`, "Exemplos Javascript, P5, D3 e SVG", 1110, 990, -3390, 990);
  }

  center("Exemplos Javascript, P5, D3 e SVG");
}


let getcssv = function (v) {
    return getComputedStyle(document.documentElement).getPropertyValue(v).slice(1);
}



newframe("https://docs.google.com/spreadsheets/d/1FbY8hPtM8IxEJ26ybMZHpMrHdk-LEm1yuYPiFVwF94U/edit?gid=0#gid=0", "Planilha Simplificada", 399, 865, 92, 54);
newframe("https://docs.google.com/spreadsheets/d/15lB-WclGe0WVET1yg94tZMOc5zVi6lufmv0vQZyXmYA/edit?gid=0#gid=0", "Planilha Completa", 925, 868, 537, 53);

dataset("https://docs.google.com/spreadsheets/d/1FbY8hPtM8IxEJ26ybMZHpMrHdk-LEm1yuYPiFVwF94U/edit?gid=0#gid=0", "Planilha Simplificada");

datatgsdata("https://docs.google.com/spreadsheets/d/1FbY8hPtM8IxEJ26ybMZHpMrHdk-LEm1yuYPiFVwF94U/edit?gid=0#gid=0", "Planilha Simplificada");

dataset("https://docs.google.com/spreadsheets/d/15lB-WclGe0WVET1yg94tZMOc5zVi6lufmv0vQZyXmYA/edit?gid=0#gid=0", "Planilha Completa");

setTimeout(function () {
  datatgsdata("https://docs.google.com/spreadsheets/d/15lB-WclGe0WVET1yg94tZMOc5zVi6lufmv0vQZyXmYA/edit?gid=0#gid=0", "Planilha Completa");
}, 1000);

notedb();

notedatat();

newidoc("https://www.youtube.com/embed/hs-UBRJyFKI?si=OPKF2OIUZ-3bSeTQ&amp;start=2251", "Usando Omnigraph / Omnicode Canvas", 900, 480, -1020, 240);
snap();



setZoom(.6);

setTimeout(function () {
  setPosition("Instruções DATAT", 900, 960, -1020, 780);
  setPosition("Instruções SQL", 900, 960, -1020, -780);
  setPosition("DataT 3", 540, 780, -60, -780);
  setPosition("DataT 1", 930, 780, 540, -780);
  setPosition("DataT 2", 480, 750, 0, 990);
  setPosition("DataT 4", 930, 750, 540, 990);
  center("Planilha Simplificada");
}, 3500);
