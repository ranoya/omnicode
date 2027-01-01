devmode();
ungroovy();
inertia();


loadscript("https://omnicode.vercel.app/notebook/omninotebookcanvas.js");

let getcssv = function (v) {
    return getComputedStyle(document.documentElement).getPropertyValue(v).slice(1);
}

window.nomenu = function () {
        localStorage.setItem('permamenu', 'desligado');
        remove("Menu");
}

window.menu = function () {
        localStorage.setItem('permamenu', 'aberto');
        
        let b = getcssv("--bg");
        let t = getcssv("--text");
        let a = getcssv("--accent");
        let m = getcssv("--muted");
        let pb = getcssv("--panel-border");
        let wh = getcssv("--win-header");

      if (!exist("Menu")) {
        newidoc(`https://omnicode.vercel.app/canvas/poe.html?filtra=main&text=${t}&accent=${a}&muted=${m}&bg=${b}&panel-border=${pb}&win-header=${wh}&source=https://docs.google.com/spreadsheets/d/1K821gEs1HUvW4brTu_VRziZ6nr1wPvItNMQz5P3srtg/edit?gid=263245476#gid=263245476`, "Menu", 335, 556, 63, 68);
      }

      setPan(0, 0);
}

window.documentacao_codeblocks = function () {
  if (!exist("Documentação Visual Code Blocks")) {
    omninotebook("https://omnicode.vercel.app/notebook/documentacao_codeblocks.html", "Documentação Visual Code Blocks");
  }
  center("Documentação Visual Code Blocks");
}

window.documentacao_codeblocksnocanvas = function () {
  if (!exist("Usando Visual Code Blocks")) {
    omninotebook("https://omnicode.vercel.app/canvas/codeblocksnocavas.html", "Usando Visual Code Blocks");
  }
  center("Usando Visual Code Blocks");
}

window.noteinstruct = function () {
  if (!exist("Instruções")) {
    omninotebook("https://omnicode.vercel.app/notebook/creativecode.html", "Instruções");
  }
  center("Instruções");
  /* newidoc(`https://omnicode.vercel.app/notebook/?temptheme=${localStorage.getItem('infcanvas:theme')}&load=https://omnicode.vercel.app/notebook/creativecode.html`, "Instruções"); */
}

window.about = function () {
  if (!exist("Sobre")) {
    omninotebook("https://omnicode.vercel.app/canvas/sobrecanvas.html", "Sobre");
  }
  center("Sobre");
  /*
  newidoc(`https://omnicode.vercel.app/notebook/?temptheme=${localStorage.getItem('infcanvas:theme')}&load=https://omnicode.vercel.app/canvas/sobrecanvas.html`, "Sobre"); */
  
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

window.dadoseditor = function () {
  window.code("https://omnicode.vercel.app/examples/dadosdetestejson_code.js", "js");
  centerlastframe();
}

window.dadosnotebook = function () {
  window.omninotebook("https://omnicode.vercel.app/examples/dadosdetestejson_omninotebook.html");
  centerlastframe();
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


let omnicocount = 0;

window.omnicode = function () {
    let tema = localStorage.getItem('infcanvas:theme');
    if (localStorage.getItem('infcanvas:theme') == "gruvbox-dark") {
        tema = "gruvbox";
    }
    if (localStorage.getItem('infcanvas:theme') == "light") {
        tema = "dawn";
    }
    if (localStorage.getItem('infcanvas:theme') == "nord") {
        tema = "nord_dark";
    }
    omnicocount++;
  newidoc(`https://omnicode.vercel.app/clr?theme=${tema}&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--bg")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--text")}&hgcolor=${getcssv("--muted")}&basepoe=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit?gid=1757230275#gid=1757230275`, "Omnicode " + omnicocount);
  centerlastframe();
}

window.omnicodelive = function () {
    let tema = localStorage.getItem('infcanvas:theme');
    if (localStorage.getItem('infcanvas:theme') == "gruvbox-dark") {
        tema = "gruvbox";
    }
    if (localStorage.getItem('infcanvas:theme') == "light") {
        tema = "dawn";
    }
    if (localStorage.getItem('infcanvas:theme') == "nord") {
        tema = "nord_dark";
    }
    omnicocount++;
    newidoc(`https://omnicode.vercel.app/cll?theme=${tema}&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--bg")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--text")}&hgcolor=${getcssv("--muted")}&basepoe=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit?gid=1757230275#gid=1757230275`, "Omnicode " + omnicocount);
    
    centerlastframe();
}

window.exemplos = function () {

        let b = getcssv("--bg");
        let t = getcssv("--text");
        let a = getcssv("--accent");
        let m = getcssv("--muted");
        let pb = getcssv("--panel-border");
        let wh = getcssv("--win-header");

      if (!exist("Exemplos")) {
        newidoc(`https://omnicode.vercel.app/canvas/poe.html?filtra=&text=${t}&accent=${a}&muted=${m}&bg=${b}&panel-border=${pb}&win-header=${wh}&source=https://docs.google.com/spreadsheets/d/1K821gEs1HUvW4brTu_VRziZ6nr1wPvItNMQz5P3srtg/edit?gid=1599126170#gid=1599126170`, "Exemplos", 335, 556, -625, -317);
      }

      setPan(0, 500);
}

window.omnihelp = function () {
  
        let b = getcssv("--bg");
        let t = getcssv("--text");
        let a = getcssv("--accent");
        let m = getcssv("--muted");
        let pb = getcssv("--panel-border");
        let wh = getcssv("--win-header");

      if (!exist("Omnihelp")) {
        newidoc(`https://omnicode.vercel.app/canvas/poe.html?filtra=omnihelp&text=${t}&accent=${a}&muted=${m}&bg=${b}&panel-border=${pb}&win-header=${wh}&source=https://docs.google.com/spreadsheets/d/1K821gEs1HUvW4brTu_VRziZ6nr1wPvItNMQz5P3srtg/edit?gid=263245476#gid=263245476`, "Omnihelp", 335, 556, -282, -125);
      }

      center("Omnihelp");
        
        localStorage.setItem('primeiroacesso', 'feito');
  
}


svg(`
  <svg  style="width: 100%; height: 100%;" viewBox="0 0 466 466" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="rel&#195;&#179;gio" clip-path="url(#clip0_2373_1497)">
<path id="Ellipse 210" d="M449 233C449 352.294 352.294 449 233 449C113.706 449 17 352.294 17 233C17 113.706 113.706 17 233 17C352.294 17 449 113.706 449 233Z" stroke-width="4" stroke="var(--text, #000000)"/>
<path id="Ellipse 211" d="M444 233C444 349.532 349.532 444 233 444C116.468 444 22 349.532 22 233C22 116.468 116.468 22 233 22C349.532 22 444 116.468 444 233Z" stroke-width="4" stroke="var(--text, #000000)"/>
<g id="Vector">
<path d="M232 27H235V50H232V27Z" fill="var(--text, #000000)"/>
<path d="M232 416H235V439H232V416Z" fill="var(--text, #000000)"/>
<path d="M209.359 427.514L212.339 427.86L211.184 437.793L208.204 437.447L209.359 427.514Z" fill="var(--text, #000000)"/>
<path d="M255.817 28.207L258.797 28.5537L257.641 38.4867L254.661 38.14L255.817 28.207Z" fill="var(--text, #000000)"/>
<path d="M188.647 423.807L191.573 424.471L189.359 434.223L186.434 433.558L188.647 423.807Z" fill="var(--text, #000000)"/>
<path d="M277.643 31.7792L280.569 32.4434L278.355 42.1952L275.429 41.5311L277.643 31.7792Z" fill="var(--text, #000000)"/>
<path d="M170.394 418.57L173.242 419.514L170.094 429.006L167.247 428.062L170.394 418.57Z" fill="var(--text, #000000)"/>
<path d="M296.908 36.9943L299.756 37.9385L296.609 47.4303L293.761 46.4862L296.908 36.9943Z" fill="var(--text, #000000)"/>
<path d="M152.864 411.65L155.607 412.864L151.563 422.009L148.82 420.796L152.864 411.65Z" fill="var(--text, #000000)"/>
<path d="M315.439 43.9908L318.183 45.2041L314.139 54.3498L311.395 53.1366L315.439 43.9908Z" fill="var(--text, #000000)"/>
<path d="M115.337 389.385L117.744 391.175L111.777 399.199L109.369 397.409L115.337 389.385Z" fill="var(--text, #000000)"/>
<path d="M355.224 66.8019L357.631 68.5921L351.664 76.6165L349.256 74.8263L355.224 66.8019Z" fill="var(--text, #000000)"/>
<path d="M99.2558 375.816L101.457 377.853L94.6642 385.192L92.4626 383.154L99.2558 375.816Z" fill="var(--text, #000000)"/>
<path d="M372.341 80.807L374.542 82.8449L367.749 90.1834L365.548 88.1454L372.341 80.807Z" fill="var(--text, #000000)"/>
<path d="M86.0646 362.155L88.0586 364.397L80.5872 371.043L78.5932 368.802L86.0646 362.155Z" fill="var(--text, #000000)"/>
<path d="M386.416 94.9593L388.41 97.2008L380.938 103.847L378.944 101.606L386.416 94.9593Z" fill="var(--text, #000000)"/>
<path d="M74.3431 347.395L76.1126 349.818L68.0373 355.716L66.2678 353.294L74.3431 347.395Z" fill="var(--text, #000000)"/>
<path d="M398.966 110.284L400.736 112.706L392.661 118.605L390.891 116.182L398.966 110.284Z" fill="var(--text, #000000)"/>
<path d="M52.9754 309.348L54.1651 312.102L44.985 316.068L43.7953 313.314L52.9754 309.348Z" fill="var(--text, #000000)"/>
<path d="M422.016 149.928L423.206 152.682L414.026 156.648L412.836 153.894L422.016 149.928Z" fill="var(--text, #000000)"/>
<path d="M45.8328 289.559L46.7204 292.425L37.1682 295.384L36.2806 292.518L45.8328 289.559Z" fill="var(--text, #000000)"/>
<path d="M429.834 170.617L430.722 173.483L421.17 176.441L420.282 173.576L429.834 170.617Z" fill="var(--text, #000000)"/>
<path d="M41.2388 271.133L41.8449 274.072L32.0512 276.092L31.445 273.154L41.2388 271.133Z" fill="var(--text, #000000)"/>
<path d="M434.949 189.911L435.555 192.849L425.761 194.87L425.155 191.932L434.949 189.911Z" fill="var(--text, #000000)"/>
<path d="M38.4692 252.489L38.7904 255.472L28.8479 256.542L28.5267 253.56L38.4692 252.489Z" fill="var(--text, #000000)"/>
<path d="M438.156 209.458L438.477 212.441L428.534 213.511L428.213 210.528L438.156 209.458Z" fill="var(--text, #000000)"/>
<path d="M38.9861 208.855L38.6394 211.835L28.7064 210.679L29.0531 207.7L38.9861 208.855Z" fill="var(--text, #000000)"/>
<path d="M438.294 255.316L437.947 258.296L428.014 257.14L428.361 254.16L438.294 255.316Z" fill="var(--text, #000000)"/>
<path d="M42.695 188.146L42.0308 191.072L32.279 188.858L32.9431 185.932L42.695 188.146Z" fill="var(--text, #000000)"/>
<path d="M434.721 277.141L434.057 280.066L424.305 277.853L424.969 274.927L434.721 277.141Z" fill="var(--text, #000000)"/>
<path d="M47.9296 169.892L46.9854 172.74L37.4936 169.592L38.4377 166.745L47.9296 169.892Z" fill="var(--text, #000000)"/>
<path d="M429.505 296.407L428.56 299.254L419.069 296.107L420.013 293.259L429.505 296.407Z" fill="var(--text, #000000)"/>
<path d="M54.8533 152.361L53.6401 155.104L44.4943 151.06L45.7076 148.316L54.8533 152.361Z" fill="var(--text, #000000)"/>
<path d="M422.508 314.938L421.295 317.682L412.149 313.638L413.363 310.894L422.508 314.938Z" fill="var(--text, #000000)"/>
<path d="M77.1177 114.833L75.3275 117.24L67.3031 111.273L69.0933 108.865L77.1177 114.833Z" fill="var(--text, #000000)"/>
<path d="M399.699 354.723L397.908 357.131L389.884 351.163L391.674 348.756L399.699 354.723Z" fill="var(--text, #000000)"/>
<path d="M90.6852 98.7511L88.6473 100.953L81.3088 94.1594L83.3468 91.9579L90.6852 98.7511Z" fill="var(--text, #000000)"/>
<path d="M385.691 371.837L383.653 374.038L376.315 367.245L378.353 365.043L385.691 371.837Z" fill="var(--text, #000000)"/>
<path d="M104.345 85.5599L102.104 87.5539L95.4573 80.0824L97.6987 78.0884L104.345 85.5599Z" fill="var(--text, #000000)"/>
<path d="M371.54 385.913L369.299 387.907L362.652 380.435L364.894 378.441L371.54 385.913Z" fill="var(--text, #000000)"/>
<path d="M119.107 73.8393L116.685 75.6088L110.786 67.5336L113.209 65.7641L119.107 73.8393Z" fill="var(--text, #000000)"/>
<path d="M356.216 398.463L353.793 400.233L347.895 392.158L350.318 390.388L356.216 398.463Z" fill="var(--text, #000000)"/>
<path d="M157.152 52.4716L154.398 53.6613L150.433 44.4812L153.187 43.2915L157.152 52.4716Z" fill="var(--text, #000000)"/>
<path d="M316.571 421.514L313.817 422.704L309.852 413.524L312.606 412.334L316.571 421.514Z" fill="var(--text, #000000)"/>
<path d="M176.944 45.3283L174.078 46.216L171.12 36.6637L173.985 35.7761L176.944 45.3283Z" fill="var(--text, #000000)"/>
<path d="M295.884 429.331L293.018 430.218L290.059 420.666L292.925 419.778L295.884 429.331Z" fill="var(--text, #000000)"/>
<path d="M195.37 40.7343L192.432 41.3404L190.411 31.5467L193.349 30.9406L195.37 40.7343Z" fill="var(--text, #000000)"/>
<path d="M276.59 434.447L273.652 435.054L271.631 425.26L274.569 424.654L276.59 434.447Z" fill="var(--text, #000000)"/>
<path d="M214.013 37.9664L211.03 38.2876L209.96 28.3451L212.943 28.0239L214.013 37.9664Z" fill="var(--text, #000000)"/>
<path d="M257.043 437.655L254.061 437.976L252.99 428.033L255.973 427.712L257.043 437.655Z" fill="var(--text, #000000)"/>
<path d="M439.5 231.5V234.5H416.5V231.5H439.5Z" fill="var(--text, #000000)"/>
<path d="M50.5 231.5V234.5H27.5L27.5 231.5H50.5Z" fill="var(--text, #000000)"/>
<path d="M412.651 334.701L411.151 337.299L391.233 325.799L392.733 323.201L412.651 334.701Z" fill="var(--text, #000000)"/>
<path d="M75.7673 140.201L74.2673 142.799L54.3488 131.299L55.8488 128.701L75.7673 140.201Z" fill="var(--text, #000000)"/>
<path d="M337.798 410.649L335.2 412.149L323.7 392.231L326.298 390.731L337.798 410.649Z" fill="var(--text, #000000)"/>
<path d="M143.299 73.7659L140.701 75.2659L129.201 55.3473L131.799 53.8473L143.299 73.7659Z" fill="var(--text, #000000)"/>
<path d="M411.15 128.699L412.65 131.297L392.732 142.797L391.232 140.199L411.15 128.699Z" fill="var(--text, #000000)"/>
<path d="M74.2677 323.199L75.7677 325.797L55.8491 337.297L54.3491 334.699L74.2677 323.199Z" fill="var(--text, #000000)"/>
<path d="M335.2 53.8473L337.798 55.3473L326.298 75.2659L323.7 73.7659L335.2 53.8473Z" fill="var(--text, #000000)"/>
<path d="M140.701 390.731L143.299 392.231L131.799 412.149L129.201 410.649L140.701 390.731Z" fill="var(--text, #000000)"/>
</g>
<g id="Vector_2">
<path d="M230.371 55.2717V63.9989H228.266V57.2404H228.214L226.263 58.4336V56.6097L228.415 55.2717H230.371Z" fill="var(--text, #000000)"/>
<path d="M232.3 63.9989V62.4819L235.483 59.695C235.722 59.479 235.925 59.2816 236.093 59.1026C236.26 58.9208 236.388 58.739 236.476 58.5572C236.564 58.3725 236.608 58.1722 236.608 57.9563C236.608 57.7148 236.556 57.5089 236.451 57.3384C236.345 57.1651 236.201 57.0316 236.016 56.9379C235.831 56.8441 235.62 56.7972 235.381 56.7972C235.139 56.7972 234.928 56.8469 234.746 56.9464C234.564 57.043 234.422 57.1836 234.32 57.3683C234.22 57.5529 234.171 57.7773 234.171 58.0415H232.172C232.172 57.4478 232.306 56.935 232.573 56.5032C232.84 56.0714 233.215 55.739 233.698 55.506C234.183 55.2702 234.747 55.1523 235.389 55.1523C236.051 55.1523 236.627 55.2631 237.115 55.4847C237.604 55.7063 237.982 56.016 238.249 56.4137C238.519 56.8086 238.654 57.2674 238.654 57.7901C238.654 58.1225 238.587 58.4521 238.453 58.7788C238.32 59.1055 238.08 59.4663 237.733 59.8612C237.389 60.256 236.901 60.729 236.267 61.2802L235.223 62.2433V62.2987H238.76V63.9989H232.3Z" fill="var(--text, #000000)"/>
<path d="M401.881 232.46C401.881 231.795 401.995 231.206 402.222 230.692C402.452 230.18 402.769 229.777 403.172 229.481C403.576 229.186 404.04 229.035 404.566 229.03V231.152C404.375 231.16 404.206 231.221 404.058 231.335C403.914 231.449 403.8 231.604 403.718 231.8C403.635 231.996 403.594 232.219 403.594 232.469C403.594 232.719 403.638 232.939 403.726 233.129C403.817 233.322 403.941 233.473 404.097 233.581C404.256 233.689 404.438 233.741 404.642 233.738C404.847 233.741 405.029 233.683 405.188 233.564C405.347 233.444 405.47 233.275 405.558 233.057C405.647 232.841 405.691 232.585 405.691 232.29V231.442H407.191V232.29C407.191 232.548 407.233 232.775 407.318 232.971C407.404 233.17 407.523 233.325 407.676 233.436C407.833 233.547 408.012 233.601 408.213 233.598C408.409 233.601 408.581 233.554 408.729 233.457C408.879 233.363 408.996 233.231 409.078 233.061C409.161 232.893 409.202 232.699 409.202 232.477C409.202 232.244 409.161 232.033 409.078 231.842C408.996 231.655 408.879 231.506 408.729 231.395C408.578 231.284 408.404 231.226 408.205 231.22V229.204C408.725 229.21 409.182 229.355 409.577 229.639C409.975 229.923 410.286 230.309 410.51 230.798C410.735 231.29 410.847 231.849 410.847 232.477C410.847 233.102 410.737 233.652 410.519 234.126C410.3 234.601 410.002 234.97 409.624 235.234C409.249 235.498 408.824 235.631 408.35 235.631C407.858 235.633 407.453 235.473 407.135 235.149C406.817 234.828 406.621 234.415 406.547 233.909H406.479C406.399 234.585 406.181 235.095 405.823 235.439C405.465 235.785 405.017 235.957 404.48 235.954C403.975 235.954 403.526 235.805 403.134 235.507C402.745 235.211 402.438 234.8 402.213 234.271C401.992 233.746 401.881 233.142 401.881 232.46Z" fill="var(--text, #000000)"/>
<path d="M382.663 314.673L384.088 315.495L387.179 321.408L386.448 322.674L384.514 321.558L384.938 320.823L383.113 317.354L383.054 317.32L380.465 321.803L379.026 320.972L382.663 314.673ZM379.301 317.598L380.991 318.574L381.594 318.971L386.838 321.999L385.851 323.707L378.293 319.344L379.301 317.598Z" fill="var(--text, #000000)"/>
<path d="M317.837 379.023C318.388 378.705 318.936 378.522 319.479 378.474C320.022 378.426 320.519 378.505 320.969 378.711C321.417 378.918 321.776 379.245 322.047 379.692L320.276 380.715C320.1 380.446 319.858 380.287 319.548 380.24C319.24 380.194 318.94 380.256 318.647 380.425C318.418 380.557 318.244 380.725 318.125 380.928C318.007 381.131 317.949 381.353 317.953 381.593C317.959 381.836 318.032 382.076 318.172 382.313C318.31 382.558 318.484 382.742 318.692 382.864C318.898 382.988 319.12 383.049 319.358 383.046C319.595 383.047 319.829 382.981 320.06 382.847C320.28 382.723 320.461 382.555 320.601 382.343C320.738 382.133 320.808 381.913 320.811 381.685L322.599 381.057L324.623 385.321L319.773 388.12L318.923 386.648L322.27 384.715L321.415 382.833L321.37 382.858C321.366 383.14 321.263 383.429 321.064 383.724C320.863 384.024 320.584 384.277 320.227 384.483C319.774 384.744 319.31 384.871 318.833 384.864C318.356 384.861 317.908 384.733 317.489 384.479C317.068 384.227 316.719 383.861 316.442 383.381C316.142 382.862 315.999 382.331 316.014 381.788C316.026 381.246 316.186 380.734 316.494 380.251C316.802 379.772 317.249 379.362 317.837 379.023Z" fill="var(--text, #000000)"/>
<path d="M233.395 401.877C233.872 401.877 234.329 401.954 234.767 402.107C235.204 402.263 235.594 402.51 235.934 402.849C236.275 403.189 236.544 403.635 236.74 404.187C236.936 404.741 237.032 405.415 237.03 406.211C237.027 406.93 236.939 407.574 236.765 408.145C236.592 408.719 236.345 409.207 236.024 409.607C235.7 410.008 235.314 410.313 234.865 410.523C234.413 410.736 233.909 410.843 233.352 410.843C232.741 410.843 232.203 410.724 231.737 410.485C231.268 410.249 230.893 409.931 230.612 409.53C230.331 409.133 230.165 408.689 230.113 408.201H232.189C232.251 408.476 232.389 408.685 232.602 408.827C232.812 408.972 233.062 409.045 233.352 409.045C233.886 409.045 234.285 408.813 234.55 408.35C234.811 407.887 234.944 407.268 234.95 406.492H234.895C234.775 406.753 234.604 406.978 234.379 407.165C234.155 407.353 233.898 407.496 233.608 407.596C233.315 407.698 233.005 407.749 232.679 407.749C232.156 407.749 231.694 407.628 231.294 407.387C230.893 407.145 230.579 406.814 230.352 406.394C230.125 405.976 230.013 405.498 230.015 404.958C230.013 404.35 230.155 403.813 230.442 403.347C230.729 402.884 231.126 402.523 231.635 402.265C232.14 402.006 232.727 401.877 233.395 401.877ZM233.407 403.496C233.149 403.496 232.917 403.557 232.713 403.68C232.508 403.802 232.348 403.968 232.231 404.178C232.115 404.388 232.058 404.626 232.061 404.89C232.058 405.157 232.115 405.394 232.231 405.601C232.345 405.809 232.504 405.974 232.709 406.096C232.91 406.218 233.142 406.279 233.403 406.279C233.594 406.279 233.771 406.243 233.936 406.172C234.101 406.101 234.244 406.002 234.366 405.874C234.486 405.749 234.579 405.601 234.648 405.431C234.716 405.263 234.751 405.082 234.754 404.885C234.751 404.627 234.692 404.393 234.575 404.182C234.459 403.972 234.3 403.805 234.098 403.68C233.896 403.557 233.666 403.496 233.407 403.496Z" fill="var(--text, #000000)"/>
<path d="M151.186 380.904L144.652 385.181L144.624 385.229L148.189 387.288L147.339 388.76L141.884 385.611L142.741 384.127L149.307 379.819L151.186 380.904Z" fill="var(--text, #000000)"/>
<path d="M86.9958 317.871C87.3353 318.46 87.545 319.039 87.6251 319.609C87.7013 320.179 87.6542 320.688 87.4839 321.137C87.3097 321.586 87.0184 321.928 86.61 322.164C86.2976 322.344 85.9676 322.434 85.6202 322.435C85.2727 322.435 84.939 322.357 84.6191 322.201C84.2953 322.043 84.0171 321.82 83.7847 321.531L83.7256 321.565C83.8894 322.025 83.893 322.477 83.7364 322.922C83.5784 323.364 83.2915 323.706 82.8757 323.946C82.4821 324.173 82.0626 324.256 81.6173 324.195C81.1705 324.131 80.7386 323.943 80.3214 323.629C79.9027 323.313 79.5393 322.888 79.2311 322.354C78.9228 321.821 78.7373 321.295 78.6743 320.777C78.61 320.256 78.6627 319.788 78.8325 319.371C79.0008 318.953 79.2818 318.63 79.6754 318.403C80.0937 318.161 80.5352 318.085 81.0001 318.174C81.461 318.262 81.8482 318.49 82.1617 318.857L82.2208 318.822C82.0881 318.479 82.0353 318.129 82.0623 317.772C82.0853 317.415 82.184 317.085 82.3581 316.785C82.5308 316.482 82.7734 316.24 83.0859 316.06C83.4943 315.824 83.9369 315.744 84.4136 315.819C84.8879 315.897 85.3526 316.111 85.8076 316.461C86.2588 316.811 86.6549 317.281 86.9958 317.871ZM85.7004 318.619C85.5712 318.395 85.4157 318.223 85.2341 318.101C85.0499 317.981 84.8539 317.917 84.646 317.909C84.4366 317.899 84.236 317.949 84.0441 318.06C83.8472 318.174 83.701 318.324 83.6053 318.51C83.5095 318.697 83.4683 318.901 83.4817 319.123C83.4911 319.344 83.559 319.564 83.6854 319.783C83.8104 319.999 83.967 320.168 84.155 320.289C84.3405 320.412 84.5379 320.478 84.7473 320.488C84.9567 320.499 85.1597 320.447 85.3566 320.333C85.5485 320.223 85.693 320.075 85.7901 319.891C85.8834 319.706 85.9241 319.504 85.9122 319.284C85.8989 319.062 85.8283 318.841 85.7004 318.619ZM82.3975 320.526C82.2867 320.334 82.1493 320.187 81.9854 320.085C81.82 319.981 81.643 319.927 81.4545 319.924C81.2645 319.919 81.081 319.968 80.9038 320.07C80.7267 320.172 80.5953 320.305 80.5097 320.47C80.4227 320.631 80.3837 320.808 80.3926 321C80.3991 321.193 80.4585 321.387 80.5707 321.581C80.6815 321.773 80.8196 321.921 80.985 322.026C81.1479 322.132 81.3212 322.188 81.5048 322.193C81.6884 322.199 81.8688 322.15 82.0459 322.048C82.223 321.946 82.3576 321.812 82.4495 321.648C82.5376 321.482 82.5789 321.301 82.5734 321.104C82.5655 320.908 82.5069 320.716 82.3975 320.526Z" fill="var(--text, #000000)"/>
<path d="M55.1524 233.605C55.1524 233.127 55.2305 232.671 55.3868 232.237C55.5402 231.802 55.7859 231.414 56.124 231.073C56.4592 230.732 56.901 230.464 57.4493 230.268C57.9976 230.072 58.6666 229.974 59.4564 229.974C60.1836 229.971 60.8356 230.056 61.4123 230.23C61.9862 230.403 62.4748 230.651 62.8782 230.975C63.2817 231.296 63.5899 231.683 63.803 232.134C64.0132 232.586 64.1183 233.09 64.1183 233.647C64.1183 234.261 64.0004 234.802 63.7646 235.271C63.526 235.737 63.2049 236.11 62.8015 236.391C62.3981 236.67 61.9464 236.836 61.4464 236.89V234.815C61.7362 234.749 61.9549 234.612 62.1027 234.401C62.2476 234.191 62.32 233.94 62.32 233.647C62.32 233.113 62.0885 232.714 61.6254 232.45C61.1623 232.186 60.5331 232.053 59.7376 232.053V232.105C59.999 232.227 60.2234 232.4 60.4109 232.624C60.5984 232.846 60.7419 233.103 60.8413 233.396C60.9407 233.688 60.9905 233.997 60.9905 234.32C60.9905 234.843 60.8711 235.305 60.6325 235.705C60.3939 236.103 60.0657 236.416 59.6481 236.643C59.2305 236.867 58.7532 236.981 58.2163 236.984C57.614 236.987 57.0828 236.846 56.6226 236.562C56.1595 236.278 55.7987 235.882 55.5402 235.373C55.2788 234.864 55.1495 234.275 55.1524 233.605ZM56.7717 233.592C56.7717 233.853 56.8328 234.086 56.9549 234.291C57.0771 234.492 57.2419 234.651 57.4493 234.768C57.6567 234.884 57.8896 234.941 58.1481 234.938C58.4067 234.936 58.6396 234.877 58.847 234.764C59.0544 234.647 59.2192 234.489 59.3413 234.291C59.4635 234.089 59.5245 233.859 59.5245 233.6C59.5245 233.407 59.489 233.228 59.418 233.063C59.347 232.899 59.249 232.755 59.124 232.633C58.9961 232.511 58.8484 232.416 58.6808 232.347C58.5132 232.276 58.3342 232.242 58.1439 232.245C57.891 232.248 57.6609 232.308 57.4535 232.424C57.2461 232.541 57.0814 232.701 56.9592 232.906C56.8342 233.107 56.7717 233.336 56.7717 233.592Z" fill="var(--text, #000000)"/>
<path d="M77.5533 146.779L85.1113 151.143L84.0587 152.966L78.2057 149.587L78.1801 149.631L78.2376 151.918L76.6581 151.006L76.5753 148.473L77.5533 146.779Z" fill="var(--text, #000000)"/>
<path d="M88.0652 146.453C87.6845 147.112 87.2001 147.59 86.6121 147.887C86.0216 148.183 85.3578 148.29 84.6206 148.209C83.881 148.126 83.0974 147.844 82.2697 147.363C81.442 146.882 80.8129 146.346 80.3825 145.757C79.951 145.163 79.721 144.542 79.6925 143.892C79.663 143.239 79.8386 142.582 80.2193 141.923C80.6 141.263 81.0806 140.783 81.6613 140.482C82.2409 140.177 82.8956 140.063 83.6254 140.14C84.3551 140.217 85.1326 140.495 85.9579 140.975C86.7895 141.455 87.4259 141.995 87.8672 142.594C88.3086 143.193 88.5477 143.821 88.5846 144.479C88.6204 145.133 88.4473 145.791 88.0652 146.453ZM86.5705 145.59C86.7978 145.196 86.7813 144.762 86.5209 144.287C86.258 143.81 85.7088 143.332 84.8734 142.853C84.3272 142.538 83.845 142.333 83.4268 142.239C83.0061 142.144 82.6516 142.145 82.3633 142.241C82.075 142.336 81.8548 142.516 81.7028 142.779C81.477 143.171 81.4925 143.601 81.7494 144.071C82.0039 144.539 82.5388 145.01 83.3542 145.484C83.9063 145.807 84.3957 146.019 84.8223 146.121C85.2504 146.22 85.6117 146.222 85.9064 146.126C86.1986 146.029 86.42 145.851 86.5705 145.59Z" fill="var(--text, #000000)"/>
<path d="M142.589 79.973L146.952 87.531L145.129 88.5836L141.75 82.7305L141.706 82.7561L140.612 84.7653L139.7 83.1858L140.895 80.951L142.589 79.973Z" fill="var(--text, #000000)"/>
<path d="M147.754 76.9906L152.118 84.5486L150.295 85.6012L146.916 79.7481L146.871 79.7737L145.778 81.7829L144.866 80.2034L146.061 77.9686L147.754 76.9906Z" fill="var(--text, #000000)"/>
<path d="M377.517 145.31L378.831 144.551L382.836 145.914C383.142 146.013 383.415 146.09 383.654 146.146C383.895 146.2 384.116 146.22 384.318 146.205C384.522 146.189 384.717 146.127 384.904 146.019C385.113 145.899 385.266 145.75 385.361 145.574C385.458 145.396 385.501 145.204 385.49 144.997C385.479 144.79 385.414 144.584 385.295 144.377C385.174 144.168 385.025 144.009 384.848 143.902C384.673 143.792 384.481 143.74 384.269 143.744C384.06 143.75 383.841 143.819 383.612 143.951L382.613 142.22C383.127 141.923 383.638 141.783 384.145 141.798C384.653 141.813 385.128 141.972 385.571 142.274C386.018 142.576 386.402 143.006 386.723 143.562C387.054 144.135 387.246 144.689 387.298 145.223C387.351 145.757 387.272 146.239 387.061 146.669C386.854 147.1 386.524 147.446 386.071 147.708C385.783 147.874 385.464 147.981 385.115 148.029C384.765 148.076 384.333 148.049 383.817 147.946C383.303 147.846 382.649 147.659 381.855 147.386L380.499 146.963L380.451 146.991L382.22 150.054L380.747 150.904L377.517 145.31Z" fill="var(--text, #000000)"/>
<path d="M322.899 79.6795L318.536 87.2375L316.713 86.185L320.092 80.3319L320.048 80.3063L317.761 80.3638L318.673 78.7843L321.205 78.7015L322.899 79.6795Z" fill="var(--text, #000000)"/>
</g>
<g id="clock_barra_Minutos">
<mask id="stroke0_2373_1497" fill="white">
<path d="M233 219C240.18 219 246 224.82 246 232C246 239.18 240.18 245 233 245C225.82 245 220 239.18 220 232C220 224.82 225.82 219 233 219Z"/>
</mask>
<path id="Ellipse 212" d="M233 219C240.18 219 246 224.82 246 232C246 239.18 240.18 245 233 245C225.82 245 220 239.18 220 232C220 224.82 225.82 219 233 219Z" stroke-width="8" stroke="var(--accent, #000000)" mask="url(#stroke0_2373_1497)"/>
<rect id="Rectangle 1242" x="229" y="124" width="50" height="8" transform="rotate(-90 229 124)" fill="var(--accent, #000000)"/>
<ellipse id="Ellipse 214" cx="233" cy="339" rx="8" ry="8" transform="rotate(-90 233 339)" fill="var(--accent, #000000)"/>
</g>
<g id="clock_barra_Horas">
<path id="Ellipse 213" d="M233 214C242.941 214 251 222.059 251 232C251 241.941 242.941 250 233 250C223.059 250 215 241.941 215 232C215 222.059 223.059 214 233 214Z" stroke-width="4" stroke="var(--text, #000000)"/>
<rect id="Rectangle 1242_2" x="229" y="214" width="85" height="8" transform="rotate(-90 229 214)" fill="var(--text, #000000)"/>
<rect id="Rectangle 1243" x="229" y="292" width="42" height="8" transform="rotate(-90 229 292)" fill="var(--text, #000000)"/>
</g>
<g id="clock_barra_Segundos">
<path id="Subtract" d="M238.73 6.07031C275.111 6.97183 309.367 16.4322 339.562 32.5146L335.819 39.5869C305.254 23.3043 270.374 14.0551 233.339 13.999L238.73 6.07031ZM232.621 13.999C195.784 14.0614 161.08 23.218 130.635 39.3447L126.881 32.2783C156.784 16.4361 190.651 7.08114 226.607 6.08691L232.621 13.999Z" fill="var(--accent, #000000)"/>
</g>
</g>
<defs>
<clipPath id="clip0_2373_1497">
<rect width="466" height="466" fill="white"/>
</clipPath>
</defs>
</svg>



<style>
#clock_barra_Horas {
transform-origin: center center;
}

#clock_barra_Minutos {
transform-origin: center center;
}

#clock_barra_Segundos {
transform-origin: center center;
}
`
  
  , "Relógio");

setPosition("Relógio", "8%", "8%", "3%", "83%");
widget("Relógio");
lock("Relógio");

window.moverelogio = function () {

  setInterval(function () {

  let agora = new Date();
  let segundos = agora.getSeconds();
  let minutos = agora.getMinutes();
  let horas = agora.getHours();

  // Cálculo dos ângulos (360 graus / total de unidades)
  let angulo_sec = (segundos / 60) * 360;
  let angulo_min = (minutos / 60) * 360;
  let angulo_hor = ((horas % 12) / 12) * 360 + (minutos / 60) * 30; // Inclui o deslocamento dos minutos na hora

  
  document.getElementById("clock_barra_Horas").style.transform = "rotate(" + angulo_hor + "deg)";
  document.getElementById("clock_barra_Segundos").style.transform = "rotate(" + angulo_sec + "deg)";
  document.getElementById("clock_barra_Minutos").style.transform = "rotate(" + angulo_min + "deg)";

  }, 1000);


}

moverelogio();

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


window.lpjd = function () {
  
  if (!exist("Livro PJD")) {
    newidoc("https://booklines.vercel.app/livros/javascript", "Livro PJD", 730, 1089, 114, -1078);
  }

}

window.pjd = function () {
  
  if (!exist("Capa")) {
    newidoc("https://omnidocs.vercel.app/livros/capas/javascript", "Capa", 446, 605, 72, 878);
  }

  if (!exist("Progamar?")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-programar.html?blink=Aprender%20a%20programar%20porqu%C3%AA?", "Progamar?", 822, 988, 615, 878);
  }

  if (!exist("Vibe Coding")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-vibe.html?blink=O%20programar%20nos%20tempos%20do%20Vibe%20Coding", "Vibe Coding", 822, 988, 1499, 876);
  }

  if (!exist("Aplicações")) {
    newidoc("https://slidelines.vercel.app/timelineh/?s=1&allblocks=true&startvisible=true&allowverticalscroll=true&timeheight=100&followbg=true&theme=https://slidelines.vercel.app/styles/subobservabletextsfixed.css&file=https://docs.google.com/spreadsheets/d/1Hja-7ozKTpcfhVX9sc3FkDH-NLj_RXllFIDTO8EIFV0/edit#gid=1908790630", "Aplicações", 1488, 982, 2420, 877);
  }

  if (!exist("Iniciando")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-comecando.html?blink=Primeiros%20passos", "Iniciando", 823, 987, 615, 1936);
  }

  if (!exist("Variáveis")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-variaveis.html?blink=Variáveis%20e%20constantes", "Variáveis", 822, 991, 1502, 1934);
  }

  if (!exist("Operações")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-operacoes.html?blink=Operações%20aritméticas%20e%20lógicas", "Operações", 819, 991, 2421, 1934);
  }

  if (!exist("Condicionais")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-condicionais.html?blink=Condicionais", "Condicionais", 821, 994, 3311, 1933);
  }

  if (!exist("Loops")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-loops.html?blink=Loops", "Loops", 823, 989, 617, 2990);
  }

  if (!exist("Funções")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-funcoes.html?blink=Funções", "Funções", 826, 989, 1506, 2989);
  }

  if (!exist("Arrays")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-arrays.html?blink=Arrays", "Arrays", 821, 989, 2423, 2987);
  }

  if (!exist("Funções das Arrays")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-arrayfunctions.html?blink=Funções%20das%20Arrays", "Funções das Arrays", 824, 987, 3312, 2988);
  }

  if (!exist("DOM")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-dom.html?blink=Document%20Object%20Model", "DOM", 825, 986, 620, 4034);
  }

  if (!exist("SVG")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-svg.html?blink=SVG", "SVG", 825, 982, 1511, 4035);
  }

  if (!exist("Dataviz")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-datavis.html?blink=Dataviz", "Dataviz", 823, 987, 2427, 4034);
  }

  if (!exist("Objetos")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-objetos.html?blink=Objetos", "Objetos", 823, 987, 625, 5079);
  }

  if (!exist("POO")) {
    newidoc("https://booklines.vercel.app/livros/javascript/js-poo0.html?blink=Programação%20Orientada%20a%20Objetos", "POO", 826, 989, 1514, 5078);
  }

  if (!exist("Mandala 1")) {
    newidoc("https://omnicode.vercel.app/?preview=100&nopoe=true&minial=true&nostatus=true&noconsole=true&bgcolor=ffffff&gutcolor=fffffff&bordercolor=ffffff&lang=p5&file=https://booklines.vercel.app/assets/codigosp5/arte_quadrados.js", "Mandala 1", 388, 368, -538, 878);
  }

  if (!exist("Mandala 2")) {
    newidoc("https://omnicode.vercel.app/?preview=100&nopoe=true&minial=true&nostatus=true&noconsole=true&bgcolor=ffffff&gutcolor=ffffff&bordercolor=ffffff&lang=p5&file=https://booklines.vercel.app/assets/codigosp5/exemplo-livroJSD_SE.js", "Mandala 2", 392, 370, -536, 1326);
  }

  if (!exist("Mandala 3")) {
    newidoc("https://omnicode.vercel.app/?preview=100&nopoe=true&minial=true&nostatus=true&noconsole=true&bgcolor=ffffff&gutcolor=ffffff&bordercolor=ffffff&lang=p5&file=https://booklines.vercel.app/assets/codigosp5/bass.js", "Mandala 3", 397, 368, 76, 1634);
  }


connect("Mandala 1", "Capa");
connect("Mandala 2", "Capa");
  connect("Mandala 3", "Capa");
  
  connect("Objetos", "POO");
  
  connect("SVG", "Dataviz");

  connect("Arrays", "Funções das Arrays");

  if (!exist("Code Mandala 1")) {
    newframe("https://omnicode.vercel.app/cll/?bgcolor=ffffff&gutcolor=ffffff&bordercolor=ffffff&lang=p5&file=https://booklines.vercel.app/assets/codigosp5/arte_quadrados.js", "Code Mandala 1", 1033, 869, -1775, 876);
  }

  connect("Code Mandala 1", "Mandala 1");

  if (!exist("Code Mandala 2")) {
    newframe("https://omnicode.vercel.app/cll/?bgcolor=ffffff&gutcolor=ffffff&bordercolor=ffffff&lang=p5&file=https://booklines.vercel.app/assets/codigosp5/exemplo-livroJSD_SE.js", "Code Mandala 2", 1039, 770, -1316, 1859);
  }

  connect("Code Mandala 2", "Mandala 2");

  if (!exist("Code Mandala 3")) {
    newframe("https://omnicode.vercel.app/cll/?bgcolor=ffffff&gutcolor=ffffff&bordercolor=ffffff&lang=p5&file=https://booklines.vercel.app/assets/codigosp5/bass.js", "Code Mandala 3", 1039, 766, -528, 2758);
  }

  if (!exist("Code Tour POO")) {
    newidoc("https://slidelines.vercel.app/level/?s=start&filtra=observable&allblocks=true&timeheight=100&followbg=true&file=https://docs.google.com/spreadsheets/d/1Hja-7ozKTpcfhVX9sc3FkDH-NLj_RXllFIDTO8EIFV0/edit?gid=1355216689#gid=1355216689&theme=https://slidelines.vercel.app/styles/leveloptmizednormal.css", "Code Tour POO", 1283, 987, 2428, 5078);
  }

  connect("Code Mandala 3", "Mandala 3");

  connect("Code Tour POO", "POO");

  center("Capa");
}

window.poo = function () {

  setZoom(.45);

  let tema = localStorage.getItem('infcanvas:theme');
    if (localStorage.getItem('infcanvas:theme') == "gruvbox-dark") {
        tema = "gruvbox";
    }
    if (localStorage.getItem('infcanvas:theme') == "light") {
        tema = "dawn";
    }
    if (localStorage.getItem('infcanvas:theme') == "nord") {
        tema = "nord_dark";
    }

  if (!exist("Code Tour POO")) {
    newidoc("https://slidelines.vercel.app/level/?s=start&filtra=observable&allblocks=true&timeheight=100&followbg=true&file=https://docs.google.com/spreadsheets/d/1Hja-7ozKTpcfhVX9sc3FkDH-NLj_RXllFIDTO8EIFV0/edit?gid=1355216689#gid=1355216689&theme=https://slidelines.vercel.app/styles/leveloptmizednormal.css", "Code Tour POO", 1283, 987, 2428, 5078);
  }
  
  if (!exist("POO 1")) {
    newidoc(`https://omnicode.vercel.app/run/?buffer=cpoo1&minimal=true&noconsole=true&preview=50&lang=p5&theme=${tema}&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--bg")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--text")}&hgcolor=${getcssv("--muted")}&file=https://omnicode.vercel.app/examples/objetos-inicio.js&basepoe=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit?gid=1757230275#gid=1757230275`, "POO 1", 994, 704, 2589, 6214);
  }

  if (!exist("POO 2")) {
    newidoc(`https://omnicode.vercel.app/run/?buffer=cpoo2&minimal=true&noconsole=true&preview=50&lang=p5&theme=${tema}&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--bg")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--text")}&hgcolor=${getcssv("--muted")}&file=https://omnicode.vercel.app/examples/objetos-carrosobjetos.js&basepoe=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit?gid=1757230275#gid=1757230275`, "POO 2", 994, 704, 3674, 6214);
  }

  if (!exist("POO 3")) {
    newidoc(`https://omnicode.vercel.app/run/?buffer=cpoo3&minimal=true&noconsole=true&preview=50&lang=p5&theme=${tema}&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--bg")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--text")}&hgcolor=${getcssv("--muted")}&file=https://omnicode.vercel.app/examples/objetos-carroanda.js&basepoe=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit?gid=1757230275#gid=1757230275`, "POO 3", 994, 704, 4753, 6214);
  }

  if (!exist("POO 4")) {
    newidoc(`https://omnicode.vercel.app/run/?buffer=cpoo4&minimal=true&noconsole=true&preview=50&lang=p5&theme=${tema}&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--bg")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--text")}&hgcolor=${getcssv("--muted")}&file=https://omnicode.vercel.app/examples/objetos-carrodesenha.js&basepoe=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit?gid=1757230275#gid=1757230275`, "POO 4", 994, 704, 5828, 6214);
  }

  if (!exist("POO 5")) {
    newidoc(`https://omnicode.vercel.app/run/?buffer=cpoo5&minimal=true&noconsole=true&preview=50&lang=p5&theme=${tema}&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--bg")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--text")}&hgcolor=${getcssv("--muted")}&file=https://omnicode.vercel.app/examples/objetos-carrocomdados.js&basepoe=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit?gid=1757230275#gid=1757230275`, "POO 5", 994, 704, 6900, 6214);
  }

  if (!exist("POO 6")) {
    newidoc(`https://omnicode.vercel.app/run/?buffer=cpoo6&minimal=true&noconsole=true&preview=50&lang=p5&theme=${tema}&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--bg")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--text")}&hgcolor=${getcssv("--muted")}&file=https://omnicode.vercel.app/examples/objetos-carrosaleatorios.js&basepoe=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit?gid=1757230275#gid=1757230275`, "POO 6", 994, 704, 7979, 6214);
  }

  if (!exist("POO 7")) {
    newidoc(`https://omnicode.vercel.app/run/?buffer=cpoo7&minimal=true&noconsole=true&preview=50&lang=p5&theme=${tema}&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--bg")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--text")}&hgcolor=${getcssv("--muted")}&file=https://omnicode.vercel.app/examples/objetos-inicializacaoseriada.js&basepoe=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit?gid=1757230275#gid=1757230275`, "POO 7", 994, 704, 9054, 6214);
  }

  if (!exist("POO 8")) {
    newidoc(`https://omnicode.vercel.app/run/?buffer=cpoo8&minimal=true&noconsole=true&preview=50&lang=p5&theme=${tema}&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--bg")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--text")}&hgcolor=${getcssv("--muted")}&file=https://omnicode.vercel.app/examples/objetos-modeloecopia.js&basepoe=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit?gid=1757230275#gid=1757230275`, "POO 8", 994, 704, 10132, 6214);
  }

  if (!exist("POO 9")) {
    newidoc(`https://omnicode.vercel.app/run/?buffer=cpoo9&minimal=true&noconsole=true&preview=50&lang=p5&theme=${tema}&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--bg")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--text")}&hgcolor=${getcssv("--muted")}&file=https://omnicode.vercel.app/examples/objetos-corrida.js&basepoe=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit?gid=1757230275#gid=1757230275`, "POO 9", 994, 704, 11210, 6214);
  }


  connect("Code Tour POO", "POO");
  connect("POO 1", "Code Tour POO");
  connect("POO 2", "POO 1");
  connect("POO 3", "POO 2");
  connect("POO 4", "POO 3");
  connect("POO 5", "POO 4");
  connect("POO 6", "POO 5");
  connect("POO 7", "POO 6");
  connect("POO 8", "POO 7");
  connect("POO 9", "POO 8");

  center("Code Tour POO");


}

let jupts = 1;

window.jupyter = function () {
  newidoc("https://jupyter.org/try-jupyter/lab/?path=notebooks%2FIntro.ipynb", "Jupyter " + jupts);
  center("Jupyter " + jupts);
  jupts++;
}


let datatwindex = 0;

window.datatgsdata = function (url, ltitulo) {

  let u = "https://docs.google.com/spreadsheets/d/1FbY8hPtM8IxEJ26ybMZHpMrHdk-LEm1yuYPiFVwF94U/edit?gid=0#gid=0";
  if (typeof url != 'undefined' && url != null && url != '') {
    u = url;
  }
  

  gsdata(u, function (dados) {

    datatwindex++;
    rundoc("DataT " + datatwindex, "opendataexplorer", { "dadosarr": dados, "indice": datatwindex });

    center("DataT " + datatwindex);

    if (typeof ltitulo != 'undefined' && ltitulo != null && ltitulo != '') {
      connect("DataT " + datatwindex, ltitulo);
    }
    

  });
  
}


window.dataset = function (url, ltitulo) {

  let u = "https://docs.google.com/spreadsheets/d/1FbY8hPtM8IxEJ26ybMZHpMrHdk-LEm1yuYPiFVwF94U/edit?gid=0#gid=0";
  if (typeof url != 'undefined' && url != null && url != '') {
    u = url;
  }
  

  gsdata(u, function (dados) {

    datatwindex++;
    rundoc("DataT " + datatwindex, "opensqlexplorer", { "dadosarr": dados, "indice": datatwindex });

    center("DataT " + datatwindex);

    if (typeof ltitulo != 'undefined' && ltitulo != null && ltitulo != '') {
      connect("DataT " + datatwindex, ltitulo);
    }
    

  });
  
}

window.datatexec = function (dados, ltitulo) {
  
    datatwindex++;
    rundoc("DataT " + datatwindex, "opendataexplorer", { "dadosarr": dados, "indice": datatwindex });

    center("DataT " + datatwindex);

    if (typeof ltitulo != 'undefined' && ltitulo != null && ltitulo != '') {
      connect("DataT " + datatwindex, ltitulo);
    }
  
}

window.datatqueryexec = function (dados, ltitulo) {
  
    datatwindex++;
    rundoc("DataT " + datatwindex, "opensqlexplorer", { "dadosarr": dados, "indice": datatwindex });

    center("DataT " + datatwindex);

    if (typeof ltitulo != 'undefined' && ltitulo != null && ltitulo != '') {
      connect("DataT " + datatwindex, ltitulo);
    }
  
}

window.opendataexplorer = function (id, param) {

  let outputdataexplorer = dataout(id);

  let code = `
  
    <style>

          .viz {

            width: 100%;
            background-color: var(--bg, #FFFFFF);
            color: var(--text, #000000);
            font-size: 14px;
            line-height: 16px;
            padding: 0;
            gap: 0px 0px;
            display: grid;
            padding-top: 0 !important;
            padding-bottom: 0;
            height: calc(100% - 80px);
            overflow-y: scroll;

          }

          .maketablegridheadings {
            position: sticky;
            top: 0;
            line-height: 30px;
            align-content: center;
          }

          .maketableitem {
            align-content: center;
          }

          .vars {
            outline: none;
            border 0;
            height: 40px;
            line-height: 40px;
            font-size: 16px;
            width: calc(100%);
            padding-left: 10px;
            padding-right: 10px;
            background-color: var(--grid-dot, #c7c7d1);
            color: var(--text,  #1c1c22);
            font-family: monospace; border: 0;
            font-weight: bolder;
          }
    </style>

    <div id="datatvar_${param.indice}" class="vars"></div>

    <div id="datat_${param.indice}" class="viz"></div>

    <input placeholder="Instrução Datat" id="datatcmd_${param.indice}" type='text' style='outline: none; border 0; height: 40px; line-height: 25px; font-size: 16px; width: calc(100%); padding-left: 15px; padding-right: 15px; background-color: var(--grid-dot, #c7c7d1); color: var(--text,  #1c1c22); font-family: monospace; border: 0;' />

  `;

      outputdataexplorer.send(param.dadosarr);
      document.getElementById(id).innerHTML = code;
      document.getElementById(id).style.backgroundColor = "var(--bg, #FFFFFF)";
      document.getElementById("datat_" + param.indice).innerHTML = showtable(param.dadosarr, { color: "var(--text)", backgroundColor: "var(--bg)" });
                              
  
  document.getElementById("datatcmd_" + param.indice).addEventListener('keydown', (event) => {
        
        let instruc = document.getElementById("datatcmd_" + param.indice).value;

        let getvariab = null;
        if (instruc.match(/^\s*[a-zA-Z_$][\w$]*\s*\(\s*([a-zA-Z_$][\w$]*)\s*(?:,|\))/i) != null) {
          getvariab = instruc.match(/^\s*[a-zA-Z_$][\w$]*\s*\(\s*([a-zA-Z_$][\w$]*)\s*(?:,|\))/i)[1];
        }

        if (typeof getvariab != 'undefined' && getvariab != null && getvariab != '') {
          document.getElementById("datatvar_" + param.indice).innerHTML = getvariab + " =";
        } else {
          document.getElementById("datatvar_" + param.indice).innerHTML = "";
        }
        
        if (event.key === 'Enter') {

          let cm = instruc.replace(/(^\s*[a-zA-Z_$][\w$]*\s*)\((\s*([a-zA-Z_$][\w$]*)\s*)(?:,|\))/i,"$1(param.dadosarr,");

          let dataresult = eval(cm);

          datatexec(dataresult, "DataT " + param.indice);
          
        }
      });

}

window.datattable = function (ltitulo) {
  
    datatwindex++;
    rundoc("DataT " + datatwindex, "opendatttable", { "indice": datatwindex });

    center("DataT " + datatwindex);

    if (typeof ltitulo != 'undefined' && ltitulo != null && ltitulo != '') {
      connect("DataT " + datatwindex, ltitulo);
    }
  
}

window.opendatttable = function (id, param) {

  let outputdataexplorer = dataout(id);

  let code = `
  
    <style>

          .viz {

            width: 100%;
            background-color: var(--bg, #FFFFFF);
            color: var(--text, #000000);
            font-size: 14px;
            line-height: 16px;
            padding: 0;
            gap: 0px 0px;
            display: grid;
            padding-top: 0 !important;
            padding-bottom: 0;
            height: calc(100% - 80px);
            overflow-y: scroll;

          }

          .maketablegridheadings {
            position: sticky;
            top: 0;
            line-height: 30px;
            align-content: center;
          }

          .maketableitem {
            align-content: center;
          }

          .vars {
            outline: none;
            border 0;
            height: 40px;
            line-height: 40px;
            font-size: 16px;
            width: calc(100%);
            padding-left: 10px;
            padding-right: 10px;
            background-color: var(--grid-dot, #c7c7d1);
            color: var(--text,  #1c1c22);
            font-family: monospace; border: 0;
            font-weight: bolder;
          }
    </style>

    <div id="datatvar_${param.indice}" class="vars"></div>

    <div id="datat_${param.indice}" class="viz"></div>

    <input placeholder="Instrução Datat" id="datatcmd_${param.indice}" type='text' style='outline: none; border 0; height: 40px; line-height: 25px; font-size: 16px; width: calc(100%); padding-left: 15px; padding-right: 15px; background-color: var(--grid-dot, #c7c7d1); color: var(--text,  #1c1c22); font-family: monospace; border: 0;' />

  `;

  document.getElementById(id).innerHTML = code;
  document.getElementById(id).style.backgroundColor = "var(--bg, #FFFFFF)";

   let entrada = datain(id, {
        data: function(dados, origem){   // chamada a cada dado novo, de qualquer origem
            // console.log(dados + " / veio de: " + origem.title);
            // document.getElementById("recebe").innerHTML = dados;
       
            outputdataexplorer.send(dados);
            document.getElementById("datat_" + param.indice).innerHTML = showtable(dados, { color: "var(--text)", backgroundColor: "var(--bg)" });
       
            document.getElementById("datatcmd_" + param.indice).addEventListener('keydown', (event) => {

                  let instruc = document.getElementById("datatcmd_" + param.indice).value;
              
                  let getvariab = null;
              
                  if (instruc.match(/^\s*[a-zA-Z_$][\w$]*\s*\(\s*([a-zA-Z_$][\w$]*)\s*(?:,|\))/i) != null) {
                    getvariab = instruc.match(/^\s*[a-zA-Z_$][\w$]*\s*\(\s*([a-zA-Z_$][\w$]*)\s*(?:,|\))/i)[1];
                        
                  }

                  if (typeof getvariab != 'undefined' && getvariab != null && getvariab != '') {
                    document.getElementById("datatvar_" + param.indice).innerHTML = getvariab + " =";
                  } else {
                    document.getElementById("datatvar_" + param.indice).innerHTML = "";
                  }
                  
                  if (event.key === 'Enter') {

                      let cm = instruc.replace(/(^\s*[a-zA-Z_$][\w$]*\s*)\((\s*([a-zA-Z_$][\w$]*)\s*)(?:,|\))/i,"$1(dados,");

                      let dataresult = eval(cm);

                      datatexec(dataresult, "DataT " + param.indice);
          
                  }
            });
       

        }
    });

}

window.sqlshowtable = function (ltitulo) {
  
    datatwindex++;
    rundoc("DataT " + datatwindex, "openshowtable", { "indice": datatwindex });

    center("DataT " + datatwindex);

    if (typeof ltitulo != 'undefined' && ltitulo != null && ltitulo != '') {
      connect("DataT " + datatwindex, ltitulo);
    }
  
}


window.opensqlexplorer = function (id, param) {

  let outputdataexplorer = dataout(id);

  let code = `
  
    <style>

          .vizshowtable {

            width: 100%;
            background-color: var(--bg, #FFFFFF);
            color: var(--text, #000000);
            font-size: 14px;
            line-height: 16px;
            padding: 0;
            gap: 0px 0px;
            display: grid;
            padding-top: 0 !important;
            padding-bottom: 0;
            height: calc(100% - 40px);
            overflow-y: scroll;

          }

          .maketablegridheadings {
            position: sticky;
            top: 0;
            line-height: 30px;
            align-content: center;
          }

          .maketableitem {
            align-content: center;
          }

          .vars {
            outline: none;
            border 0;
            height: 40px;
            line-height: 40px;
            font-size: 16px;
            width: calc(100%);
            padding-left: 10px;
            padding-right: 10px;
            background-color: var(--grid-dot, #c7c7d1);
            color: var(--text,  #1c1c22);
            font-family: monospace; border: 0;
            font-weight: bolder;
          }
    </style>

    <div id="datat_${param.indice}" class="vizshowtable"></div>

    <input placeholder="SQL Query" id="datatcmd_${param.indice}" type='text' style='outline: none; border 0; height: 40px; line-height: 25px; font-size: 16px; width: calc(100%); padding-left: 15px; padding-right: 15px; background-color: var(--grid-dot, #c7c7d1); color: var(--text,  #1c1c22); font-family: monospace; border: 0;' />

  `;

      outputdataexplorer.send(param.dadosarr);
      document.getElementById(id).innerHTML = code;
      document.getElementById(id).style.backgroundColor = "var(--bg, #FFFFFF)";
      document.getElementById("datat_" + param.indice).innerHTML = showtable(param.dadosarr, { color: "var(--text)", backgroundColor: "var(--bg)" });
                              
  
  document.getElementById("datatcmd_" + param.indice).addEventListener('keydown', (event) => {
        
        let instruc = document.getElementById("datatcmd_" + param.indice).value.replaceAll("\"","'");

        if (event.key === 'Enter') {

          let dataresult = eval(`sqlquery(param.dadosarr, \"${instruc}\")`);

          datatqueryexec(dataresult, "DataT " + param.indice);
          
        }
      });

}

window.openshowtable = function (id, param) {

  let outputdataexplorer = dataout(id);

  let code = `
  
    <style>

          .vizshotable {

            width: 100%;
            background-color: var(--bg, #FFFFFF);
            color: var(--text, #000000);
            font-size: 14px;
            line-height: 16px;
            padding: 0;
            gap: 0px 0px;
            display: grid;
            padding-top: 0 !important;
            padding-bottom: 0;
            height: calc(100% - 40px);
            overflow-y: scroll;

          }

          .maketablegridheadings {
            position: sticky;
            top: 0;
            line-height: 30px;
            align-content: center;
          }

          .maketableitem {
            align-content: center;
          }

          .vars {
            outline: none;
            border 0;
            height: 40px;
            line-height: 40px;
            font-size: 16px;
            width: calc(100%);
            padding-left: 10px;
            padding-right: 10px;
            background-color: var(--grid-dot, #c7c7d1);
            color: var(--text,  #1c1c22);
            font-family: monospace; border: 0;
            font-weight: bolder;
          }

    </style>

    <div id="datat_${param.indice}" class="vizshowtable"></div>

    <input placeholder="SQL Query" id="datatcmd_${param.indice}" type='text' style='outline: none; border 0; height: 40px; line-height: 25px; font-size: 16px; width: calc(100%); padding-left: 15px; padding-right: 15px; background-color: var(--grid-dot, #c7c7d1); color: var(--text,  #1c1c22); font-family: monospace; border: 0;' />

  `;

  document.getElementById(id).innerHTML = code;
  document.getElementById(id).style.backgroundColor = "var(--bg, #FFFFFF)";

   let entrada = datain(id, {
        data: function(dados, origem){   // chamada a cada dado novo, de qualquer origem
            // console.log(dados + " / veio de: " + origem.title);
            // document.getElementById("recebe").innerHTML = dados;
       
            outputdataexplorer.send(dados);
            document.getElementById("datat_" + param.indice).innerHTML = showtable(dados, { color: "var(--text)", backgroundColor: "var(--bg)" });
       
            document.getElementById("datatcmd_" + param.indice).addEventListener('keydown', (event) => {

                  let instruc = document.getElementById("datatcmd_" + param.indice).value.replaceAll("\"","'");

                  if (event.key === 'Enter') {

                      let dataresult = eval(`sqlquery(dados, \"${instruc}\")`);

                      datatqueryexec(dataresult, "DataT " + param.indice);
          
                  }
            });
       

        }
    });

}


window.refp5js = function () {
    if (!exist("Referência P5")) {
        newidoc("https://p5js.org/reference/", "Referência P5", 1530, 960);
    }

    center("Referência P5");
}



window.regex = function () {
    newidoc('https://regexr.com/', 'Regexr');
    center("Regexr");

}

// Legacy

window.applelogo = function () {
  newidoc("https://apple2ts.com/?appmode=embed&crtdistort=off&color=green&scanlines=off&ghosting=off&#https://namco.vercel.app/a2/disk/Apple_LOGO.dsk", "Logo Apple");
  connect("Legacy", "Logo Apple");
  centerlastframe();
}

window.msxlogo = function () {
  newidoc("https://namco.vercel.app/sx/?ROM=logo.rom", "Logo MSX");
  connect("Legacy", "Logo MSX");
  centerlastframe();
}

window.applebasic = function () {
  newidoc("https://apple2ts.com/?appmode=embed&crtdistort=off&color=green&scanlines=on&ghosting=off&text=LIST", "BASIC Apple");
  connect("Legacy", "BASIC Apple");
  centerlastframe();
}

window.msxbasic = function () {
  newidoc("https://namco.vercel.app/sx/", "BASIC MSX");
  connect("Legacy", "BASIC MSX");
  centerlastframe();
}


window.gwbasic = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=gwb", "BASIC Dos");
  connect("Legacy", "BASIC Dos");
  centerlastframe();
}


window.turbobasic = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=tb", "Turbo BASIC");
  connect("Legacy", "Turbo BASIC");
  centerlastframe();
}




window.qbasic45 = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=qb45", "Quick BASIC 4.5");
  connect("Legacy", "Quick BASIC 4.5");
  centerlastframe();
}

window.qbasic71 = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=qbx71", "Quick BASIC 7.1");
  connect("Legacy", "Quick BASIC 7.1");
  centerlastframe();
}

window.vbasicdos = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=vb", "DOS Visual BASIC 2.0");
  connect("Legacy", "DOS Visual BASIC 2.0");
  centerlastframe();
}

window.vbasic = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=mvb1", "Visual BASIC 1.0");
  connect("Legacy", "Visual BASIC 1.0");
  centerlastframe();
}




window.pascal1 = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=tp1", "Turbo Pascal 1.0");
  connect("Legacy", "Turbo Pascal 1.0");
  centerlastframe();
}

window.pascal3 = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=tp3", "Turbo Pascal 3.0");
  connect("Legacy", "Turbo Pascal 3.0");
  centerlastframe();
}

window.pascal5 = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=btp5", "Turbo Pascal 5.0");
  connect("Legacy", "Turbo Pascal 5.0");
  centerlastframe();
}

window.pascal7 = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=tp7", "Turbo Pascal 7.0");
  connect("Legacy", "Turbo Pascal 7.0");
  centerlastframe();
}

window.pascalw1 = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=tpw", "Turbo Pascal Windows 1.5");
  connect("Legacy", "Turbo Pascal Windows 1.5");
  centerlastframe();
}

window.pascalw7 = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=bp7ofw", "Turbo Pascal Windows 7.0");
  connect("Legacy", "Turbo Pascal Windows 7.0");
  centerlastframe();
}

window.qpascal = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=qp", "Microsoft Quick Pascal 1.0");
  connect("Legacy", "Microsoft Quick Pascal 1.0");
  centerlastframe();
}

window.msqc = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=qc", "Microsoft Quick C");
  connect("Legacy", "Microsoft Quick C");
  centerlastframe();
}

window.btc = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=qp", "Borland Turbo C++ 3.0");
  connect("Legacy", "Borland Turbo C++ 3.0");
  centerlastframe();
}

window.delphi = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=delphi", "Borland Delphi");
  connect("Legacy", "Borland Delphi");
  centerlastframe();
}


window.wmath = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=mtmtk", "Wolfram Mathematica");
  connect("Legacy", "Wolfram Mathematica");
  centerlastframe();
}

window.db3 = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=atdb", "dBase III Plus");
  connect("Legacy", "dBase III Plus");
  centerlastframe();
}

window.db4 = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=BorDB4", "dBase IV");
  connect("Legacy", "dBase IV");
  centerlastframe();
}

window.foxpro = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=FPx2", "FoxPro 2.0");
  connect("Legacy", "FoxPro 2.0");
  centerlastframe();
}

window.foxprow = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=fpw26", "Windows FoxPro 2.6");
  connect("Legacy", "Windows FoxPro 2.6");
  centerlastframe();
}

window.paradox = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=PDOX45", "Paradox 4.5");
  connect("Legacy", "Paradox 4.5");
  centerlastframe();
}

window.paradoxw = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=bpadoxw", "Paradox for Windows");
  connect("Legacy", "Paradox for Windows");
  centerlastframe();
}

window.paradoxw45 = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=pdox45w", "Paradox 4.5 for Windows");
  connect("Legacy", "Paradox 4.5 for Windows");
  centerlastframe();
}


window.lotus = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=l123", "Lotus 1-2-3");
  centerlastframe();
}

window.visicalc = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=vc", "Visicalc");
  centerlastframe();
}

window.multiplan = function () {
  newidoc("https://namco.vercel.app/interfaces/?rom=mp", "Multiplan");
  centerlastframe();
}

window.listaeditores = function () {
  if (!exist("Editores de Código")) {
    newidoc("https://poepalette.vercel.app/csv?css=https://poepalette.vercel.app/dev/bigblue.css&json=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit#gid=0&plugins=https://docs.google.com/spreadsheets/d/10wpfmMWn3igQF4rJBYCo8OR90igO1tfKwcmrot0ult0/edit#gid=162814784&css=https://poepalette.vercel.app/dev/bigblue.css", "Editores de Código", 860, 650, 450, -450);
  }

  center("Editores de Código");
}

window.legacy = function () {

  
        let b = getcssv("--bg");
        let t = getcssv("--text");
        let a = getcssv("--accent");
        let m = getcssv("--muted");
        let pb = getcssv("--panel-border");
        let wh = getcssv("--win-header");

      if (!exist("Legacy")) {
        newidoc(`https://omnicode.vercel.app/canvas/poe.html?filtra=oldprog&text=${t}&accent=${a}&muted=${m}&bg=${b}&panel-border=${pb}&win-header=${wh}&source=https://docs.google.com/spreadsheets/d/1K821gEs1HUvW4brTu_VRziZ6nr1wPvItNMQz5P3srtg/edit?gid=263245476#gid=263245476`, "Legacy", 335, 556, 408, 241);
      }

      center("Legacy");
}

window.poe = function () {
  if (!exist("POE")) {

    let b = getcssv("--bg");
    let t = getcssv("--text");
    let a = getcssv("--accent");
    let m = getcssv("--muted");
    let pb = getcssv("--panel-border");
    let wh = getcssv("--win-header");

    newidoc(`https://omnicode.vercel.app/canvas/poe.html?text=${t}&accent=${a}&muted=${m}&bg=${b}&panel-border=${pb}&win-header=${wh}&source=https://docs.google.com/spreadsheets/d/1K821gEs1HUvW4brTu_VRziZ6nr1wPvItNMQz5P3srtg/edit?gid=263245476#gid=263245476`, "POE");
    widget("POE");
    setPosition("POE", "60%", "50%", "20%", "20%");
    lock("POE");
  }

}



  let devmstate = "normal";
  let nap = true;
  let inspectwin = false;
  let pintura = false;

  document.addEventListener('keydown', function (e) {
    if (e.key === 'F1' || e.keyCode == 112) {

      e.cancelBubble = true;
      e.cancelable = true;
      e.stopPropagation();
      e.preventDefault();
      e.returnValue = false;

      omnihelp();
    }

    if (e.key === 'F2' || e.keyCode == 113) {

      e.cancelBubble = true;
      e.cancelable = true;
      e.stopPropagation();
      e.preventDefault();
      e.returnValue = false;

      menu();
    }

    if (e.key === 'F3' || e.keyCode == 114) {

                   e.cancelBubble = true;
                    e.cancelable = true;
                    e.stopPropagation();
                    e.preventDefault();
                    e.returnValue = false;

              if (devmstate == "normal") {
                floatdevmode();
                devmstate = "float"
              } else {
                devmode();
                devmstate = "normal";
              }
    }

    if (e.key === 'F4' || e.keyCode == 115) {

                   e.cancelBubble = true;
                    e.cancelable = true;
                    e.stopPropagation();
                    e.preventDefault();
                    e.returnValue = false;

                if (!nap) {
                    snap();
                    nap = true;
                } else {
                    nosnap();
                    nap = false;
                }
    }

    if (e.key === 'F5' || e.keyCode == 116) {

                   e.cancelBubble = true;
                    e.cancelable = true;
                    e.stopPropagation();
                    e.preventDefault();
                    e.returnValue = false;

                if (!inspectwin) {
                    inspectwin = true;
                    state();
                    widget("State");
                } else {
                    inspectwin = false;
                    remove("State");
                }
    }

    if (e.key === 'F6' || e.keyCode == 117) {

                   e.cancelBubble = true;
                    e.cancelable = true;
                    e.stopPropagation();
                    e.preventDefault();
                    e.returnValue = false;

                if (!pintura) {
                    pintura = true;
                    draw();
                } else {
                    pintura = false;
                    removedraw();
                }
    }

    if (event.ctrlKey && event.key === '/') {
                  // Evita comportamentos padrão do navegador, se houver
                  e.cancelBubble = true;
                        e.cancelable = true;
                        e.stopPropagation();
                        e.preventDefault();
                        e.returnValue = false;
              
                  if (!exist("POE")) {
                    window.poe();
                  } else {
                    remove("POE");
                  }
            }



  });



if (typeof localStorage.getItem('primeiroacesso') == 'undefined' || localStorage.getItem('primeiroacesso') == null || localStorage.getItem('primeiroacesso') == '') {
  omnihelp();
}

if (localStorage.getItem('permamenu') != 'desligado') {
  menu();
}




/*

https://omnicode.vercel.app/clr?theme=gruvbox&bgcolor=${getcssv("--bg")}&gutcolor=${getcssv("--bg")}&guttext=${getcssv("--accent")}&bordercolor=${getcssv("--panel-border")}&pborder=${getcssv("--panel-border")}&fgcolor=${getcssv("--muted")}&hgcolor=${getcssv("--win-header")}

*/

//
// -- ASTEROIDES ---------------------------------------------------------------------------
//
// Jogo de nave que acontece no próprio fundo do Canvas Infinito: a nave, os asteroides, o disco
// voador e os tiros são vetores que passam por baixo das janelas, em coordenadas do canvas (seguem
// o pan e o zoom).
//
// Uso:  asteroides(propriedades)       (opcional; ex.: asteroides({ quantidade: 60, atrito: 0 }))
//       asteroidesprops()              abre a janela de propriedades (ou a traz para a tela)
//       noasteroides()                 encerra o jogo (fechar a janela de controles faz o mesmo)
//
// Controles, com o mouse sobre a janela "Asteroides":  A / D giram · W acelera · ESPAÇO atira
// As teclas desenhadas na janela também funcionam por toque ou clique (várias ao mesmo tempo).
// Sem ninguém pilotando, a nave fica protegida por um escudo tracejado.
//
// O tubo: o desenho imita um monitor vetorial antigo. O feixe riscava cada linha direto no vidro, e o fósforo demorava a
// apagar; por isso, tudo o que se move deixa um rastro. Em visual, "branco", "verde", "ambar" ou "colorido" escolhem o
// fósforo, e "tema" usa as cores do Canvas. Ex.: asteroides({ visual: "ambar", rastro: 90, halo: 40, vidro: false })
//
// Minimapa: usa window.miniMapLayers, um ponto de extensão da miniMap(). Num Canvas Infinito sem esse
// ponto o jogo funciona igual, só não aparece no mapa.
//
(function () {
  'use strict';

  var TITULO = 'Asteroides', TITULO_PROPS = 'Asteroides: propriedades';
  var PASSO = 1 / 120;                    // passo fixo da simulação, em segundos
  var RAIOS = { 3: 58, 2: 31, 1: 16 };    // raio por tamanho, em pixels do canvas
  var PONTOS = { 3: 20, 2: 50, 1: 100 };
  var SEM_MOUSE = !!window.matchMedia && matchMedia('(hover: none)').matches;
  var COR_DISCO = '#e5484d';
  var MAX_ASTEROIDES = 260;

  // chave, rótulo, mínimo, máximo, passo, padrão, unidade
  var GRUPOS = [
    ['Tubo', [
      ['rastro', 'Rastro', 0, 100, 5, 55, '%'],
      ['halo', 'Halo', 0, 100, 5, 60, '%']
    ]],
    ['Nave', [
      ['giro', 'Giro', 60, 540, 10, 250, '°/s'],
      ['inercia', 'Inércia do giro', 0, 1, 0.05, 0.25, ''],
      ['aceleracao', 'Aceleração', 50, 1500, 10, 430, 'px/s²'],
      ['velmax', 'Velocidade máxima', 100, 2000, 20, 720, 'px/s'],
      ['atrito', 'Atrito', 0, 3, 0.05, 0.3, '']
    ]],
    ['Tiros', [
      ['tirovel', 'Velocidade', 200, 2000, 20, 800, 'px/s'],
      ['tiroalcance', 'Alcance', 100, 1000, 10, 1000, 'px'],
      ['cadencia', 'Cadência', 1, 20, 1, 6, '/s'],
      ['leque', 'Tiros por disparo', 1, 9, 1, 1, '']
    ]],
    ['Asteroides', [
      ['quantidade', 'Quantidade por perto', 0, 80, 1, 30, ''],
      ['astvel', 'Velocidade', 0, 500, 5, 90, 'px/s'],
      ['asttam', 'Tamanho', 0.4, 3, 0.05, 1, '×'],
      ['fragmentos', 'Pedaços ao quebrar', 0, 6, 1, 2, ''],
      ['atracao', 'Atração pela nave', -100, 100, 5, 0, ''],
      ['distancia', 'Somem a', 2500, 6000, 100, 6000, 'px']
    ]],
    ['Disco voador', [
      ['discocada', 'Aparece a cada', 3, 90, 1, 22, 's'],
      ['discovel', 'Velocidade', 50, 700, 10, 190, 'px/s'],
      ['discocadencia', 'Cadência de tiro', 0, 5, 0.1, 0.8, '/s'],
      ['pontaria', 'Pontaria', 0, 100, 5, 45, '%']
    ]],
    ['Ambiente', [
      ['tempo', 'Passagem do tempo', 0.1, 2, 0.05, 1, '×'],
      ['radar', 'Raio no minimapa', 1000, 6000, 100, 2500, 'px']
    ]]
  ];
  // os visuais: a cor do fósforo aceso e a da cauda, quando ele está quase apagado. Uma tinta pode ter o seu próprio par
  var VISUAIS = {
    branco: { nome: 'Fósforo branco', aceso: '#f2f8ff', cauda: '#4d7dff' },
    verde: { nome: 'Fósforo verde', aceso: '#d4ffdc', cauda: '#12c24a' },
    ambar: { nome: 'Fósforo âmbar', aceso: '#fff0c8', cauda: '#ff8a00' },
    colorido: { nome: 'Colorido', aceso: '#eaf2ff', cauda: '#4d7dff', nave: ['#c9fbff', '#00b4e6'], escudo: ['#c9fbff', '#00b4e6'], tiro: ['#fff6c4', '#ff9d00'], disco: ['#ffd0dc', '#ff2f62'], brasa: ['#ffe2b8', '#ff5a1f'] },
    tema: { nome: 'Cores do tema do Canvas' }
  };
  var FORCA = { rocha: 0.62, nave: 0.85, tiro: 1, disco: 0.85, brasa: 0.8, escudo: 0.4 }; // o feixe riscava umas coisas com mais força que outras
  var FOSFORO = { clarao: 0.5, cai: 2.2, cauda: 0.34, some: 0.014, guarda: 120 };         // a curva do brilho, em quadros de 1/60 s

  // chave, rótulo, opções, padrão
  var ESCOLHAS = [['visual', 'Visual', Object.keys(VISUAIS).map(function (k) { return [k, VISUAIS[k].nome]; }), 'branco']];
  var CHAVES = [['vidro', 'Fundo escuro do tubo', true, 'Tubo'], ['preso', 'Rastro preso ao vidro: borra quando a tela se move', false, 'Tubo'], ['camera', 'A tela acompanha a nave', true], ['invencivel', 'Nave invencível', false], ['som', 'Som', false]];

  var PADRAO = {}, LIMITES = {};
  GRUPOS.forEach(function (g) { g[1].forEach(function (p) { PADRAO[p[0]] = p[5]; LIMITES[p[0]] = [p[2], p[3]]; }); });
  CHAVES.concat(ESCOLHAS.map(function (e) { return [e[0], e[1], e[3]]; })).forEach(function (c) { PADRAO[c[0]] = c[2]; });
  var ACEITAS = {}; ESCOLHAS.forEach(function (e) { ACEITAS[e[0]] = e[2].map(function (o) { return o[0]; }); });

  function ler(k) { try { return localStorage.getItem('asteroides:' + k); } catch (e) { return null; } }
  function gravar(k, v) { try { localStorage.setItem('asteroides:' + k, v); } catch (e) {} }

  var cfg = Object.assign({}, PADRAO);
  function definir(o) { // só aceita chaves conhecidas, dentro dos limites
    Object.keys(o || {}).forEach(function (k) {
      if (!(k in PADRAO)) return;
      if (LIMITES[k]) { var v = Number(o[k]); if (isFinite(v)) cfg[k] = Math.min(LIMITES[k][1], Math.max(LIMITES[k][0], v)); }
      else if (ACEITAS[k]) { if (ACEITAS[k].indexOf(o[k]) >= 0) cfg[k] = o[k]; }
      else cfg[k] = !!o[k];
    });
  }
  try { definir(JSON.parse(ler('props') || '{}')); } catch (e) {}

  var J = null;          // o jogo em andamento
  var painel = null;     // { el, pintar } da janela de propriedades
  var controles = null;  // { win, ... } da janela de controles

  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var dist = function (a, b) { return Math.hypot(a.x - b.x, a.y - b.y); };

  // ---- câmera: o pan e o zoom são lidos do próprio #canvas ----
  function vista() {
    var m = /scale\(([-\d.e]+)\)\s*translate\(([-\d.e]+)px(?:,\s*([-\d.e]+)px)?/.exec(document.getElementById('canvas').style.transform || '');
    var vp = document.getElementById('viewport');
    var z = m ? +m[1] : 1, px = m ? +m[2] : 0, py = m ? +(m[3] || 0) : 0;
    return { z: z, px: px, py: py, W: vp.clientWidth, H: vp.clientHeight,
             x: -px, y: -py, w: vp.clientWidth / z, h: vp.clientHeight / z };
  }

  // ---- som (sintetizado; desligado por padrão) ----
  var audio = null, ronco = null;
  function contexto() {
    if (!cfg.som) return null;
    if (!audio) { try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (audio.state === 'suspended') audio.resume().catch(function () {});
    return audio;
  }
  function bipe(f0, f1, dur, tipo, vol) {
    var a = contexto(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
    o.type = tipo; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur);
  }
  var ruido = null;
  function fonteRuido(a) {
    if (!ruido) {
      ruido = a.createBuffer(1, a.sampleRate, a.sampleRate);
      var d = ruido.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    var s = a.createBufferSource(); s.buffer = ruido; s.loop = true; return s;
  }
  function estrondo(tam, x, y) {
    var a = contexto(); if (!a) return;
    var d = J ? Math.hypot(x - J.nave.x, y - J.nave.y) : 0, vol = 0.28 * Math.max(0, 1 - d / 2200);
    if (vol < 0.01) return;
    var s = fonteRuido(a), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime, dur = 0.2 + tam * 0.16;
    f.type = 'lowpass'; f.frequency.value = 1500 / tam;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(a.destination); s.start(t); s.stop(t + dur);
  }
  function motor(ligado) {
    if (ligado && !ronco) {
      var a = contexto(); if (!a) return;
      var s = fonteRuido(a), f = a.createBiquadFilter(), g = a.createGain();
      f.type = 'lowpass'; f.frequency.value = 170; g.gain.value = 0.22;
      s.connect(f).connect(g).connect(a.destination); s.start(); ronco = s;
    } else if (!ligado && ronco) { try { ronco.stop(); } catch (e) {} ronco = null; }
  }

  // ---- criação dos elementos ----
  function forma() { // contorno irregular, com raios relativos
    var n = 9 + Math.floor(Math.random() * 5), p = [];
    for (var i = 0; i < n; i++) {
      var a = (i + rnd(-0.25, 0.25)) / n * Math.PI * 2, r = Math.random() < 0.22 ? rnd(0.55, 0.7) : rnd(0.82, 1.08);
      p.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return p;
  }
  function asteroide(x, y, t, ang) {
    var v = rnd(0.5, 1.35) * (t === 3 ? 0.8 : t === 2 ? 1.2 : 1.6); // relativo: o slider de velocidade vale na hora
    return { x: x, y: y, t: t, dx: Math.cos(ang) * v, dy: Math.sin(ang) * v, gx: 0, gy: 0, a: rnd(0, 6.28), va: rnd(-0.9, 0.9), p: forma() };
  }
  function raio(a) { return RAIOS[a.t] * cfg.asttam; }

  function novaNave(x, y) { return { x: x, y: y, vx: 0, vy: 0, a: -Math.PI / 2, viva: true, va: 0, escudo: 2.5, volta: 0, motor: false, espera: 0 }; }

  function semear() { // campo inicial: espalhado em volta da nave, inclusive na parte visível
    J.asts = [];
    for (var i = 0; i < cfg.quantidade; i++) {
      var a = rnd(0, 6.28), d = Math.sqrt(rnd(0.05, 1)) * 2000;
      J.asts.push(asteroide(J.nave.x + Math.cos(a) * d, J.nave.y + Math.sin(a) * d, Math.random() < 0.7 ? 3 : 2, rnd(0, 6.28)));
    }
    var v = vista(), feitos = 0; // alguns já à vista, longe da nave
    for (i = 0; i < 40 && feitos < Math.min(5, cfg.quantidade); i++) {
      var p = asteroide(v.x + rnd(0, v.w), v.y + rnd(0, v.h), 3, rnd(0, 6.28));
      if (dist(p, J.nave) > 230) { J.asts[feitos++] = p; }
    }
  }
  function pontoFora(v) { // ponto em volta da nave, fora da parte visível do canvas
    var n = J.nave, min = Math.min(4300, Math.max(900, Math.hypot(v.w, v.h) / 2 + 120)), max = Math.min(cfg.distancia - 200, Math.max(2000, min + 700));
    min = Math.min(min, max - 100);
    for (var i = 0; i < 12; i++) {
      var a = rnd(0, 6.28), d = rnd(min, max), x = n.x + Math.cos(a) * d, y = n.y + Math.sin(a) * d;
      if (x < v.x - 100 || x > v.x + v.w + 100 || y < v.y - 100 || y > v.y + v.h + 100) return { x: x, y: y, max: max };
    }
    return null;
  }
  function repor(v) { // mantém a quantidade pedida perto da nave
    var n = J.nave, perto = 0, lim = Math.min(cfg.distancia, Math.max(2000, Math.min(4300, Math.hypot(v.w, v.h) / 2 + 120) + 700));
    J.asts.forEach(function (a) { if (dist(a, n) < lim) perto += a.t === 3 ? 1 : a.t === 2 ? 0.5 : 0.25; });
    for (var k = 0; k < 3 && perto + 1 <= cfg.quantidade && J.asts.length < MAX_ASTEROIDES; k++, perto++) {
      var p = pontoFora(v); if (!p) return;
      var alvo = Math.atan2(n.y + rnd(-700, 700) - p.y, n.x + rnd(-700, 700) - p.x);
      J.asts.push(asteroide(p.x, p.y, Math.random() < 0.75 ? 3 : 2, alvo));
    }
  }

  function faiscas(x, y, n, cor, forca) {
    for (var i = 0; i < n && J.parts.length < 500; i++) {
      var a = rnd(0, 6.28), s = rnd(0.2, 1) * forca;
      J.parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, a: rnd(0, 6.28), va: rnd(-7, 7), l: rnd(3, 9), v: 1, k: rnd(1, 2.2), cor: cor });
    }
  }

  function quebrar(i, meu) {
    var a = J.asts[i], r = raio(a);
    J.asts.splice(i, 1);
    faiscas(a.x, a.y, 5 + a.t * 4, 'brasa', 90 + a.t * 45);
    estrondo(a.t, a.x, a.y); J.clarao = Math.max(J.clarao, a.t * 0.012 * Math.max(0, 1 - dist(a, J.nave) / 1500));
    if (a.t > 1) for (var k = 0; k < cfg.fragmentos && J.asts.length < MAX_ASTEROIDES + 60; k++) {
      var ang = Math.atan2(a.dy, a.dx) + (cfg.fragmentos === 1 ? 0 : (k / (cfg.fragmentos - 1) - 0.5) * 2.2) + rnd(-0.35, 0.35);
      J.asts.push(asteroide(a.x + Math.cos(ang) * r * 0.4, a.y + Math.sin(ang) * r * 0.4, a.t - 1, ang));
    }
    if (meu) pontuar(PONTOS[a.t]);
  }
  function pontuar(n) {
    var antes = Math.floor(J.pontos / 10000);
    J.pontos += n;
    if (Math.floor(J.pontos / 10000) > antes) { J.vidas++; bipe(660, 1320, 0.35, 'triangle', 0.12); }
    if (J.pontos > J.recorde) { J.recorde = J.pontos; J.gravarRecorde = true; }
  }
  function protegida() { return !J.piloto || J.nave.escudo > 0 || cfg.invencivel; }
  function morrer() {
    var n = J.nave;
    if (!n.viva || protegida()) return;
    n.viva = false; n.volta = 1.8; n.motor = false;
    faiscas(n.x, n.y, 26, 'nave', 230); J.clarao = 0.1;
    estrondo(3, n.x, n.y);
    J.vidas--;
    if (J.vidas <= 0) { J.fim = true; J.fimEm = performance.now(); }
    if (J.gravarRecorde) { gravar('recorde', J.recorde); J.gravarRecorde = false; }
  }
  function explodirDisco(meu) {
    var d = J.disco; if (!d) return;
    faiscas(d.x, d.y, 22, 'disco', 210); estrondo(2, d.x, d.y);
    if (meu) pontuar(d.peq ? 1000 : 200);
    J.disco = null; J.proxDisco = cfg.discocada * rnd(0.7, 1.3);
  }
  function recomecar() {
    var n = J.nave;
    J.pontos = 0; J.vidas = 3; J.fim = false; J.tiros = []; J.disco = null; J.proxDisco = cfg.discocada;
    J.nave = novaNave(n.x, n.y);
    semear();
  }

  // ---- simulação ----
  var tecla = { a: false, d: false, w: false, espaco: false };

  function passo(dt) {
    var n = J.nave, i, k, a, t, d;
    J.t += dt;

    if (n.viva) {
      var quer = ((tecla.d ? 1 : 0) - (tecla.a ? 1 : 0)) * cfg.giro * Math.PI / 180;
      n.va += (quer - n.va) * (cfg.inercia ? 1 - Math.exp(-dt / (cfg.inercia * 0.2)) : 1); // o giro demora um pouco a pegar e a parar
      n.a += n.va * dt;
      n.motor = tecla.w;
      if (tecla.w) { n.vx += Math.cos(n.a) * cfg.aceleracao * dt; n.vy += Math.sin(n.a) * cfg.aceleracao * dt; }
      var f = Math.exp(-cfg.atrito * dt), s;
      n.vx *= f; n.vy *= f;
      s = Math.hypot(n.vx, n.vy);
      if (s > cfg.velmax) { n.vx *= cfg.velmax / s; n.vy *= cfg.velmax / s; }
      n.x += n.vx * dt; n.y += n.vy * dt;
      if (n.escudo > 0 && J.piloto) n.escudo -= dt;
      n.espera -= dt;
      if (tecla.espaco && n.espera <= 0) {
        n.espera = 1 / cfg.cadencia;
        for (k = 0; k < cfg.leque; k++) {
          var ang = n.a + (k - (cfg.leque - 1) / 2) * 0.13;
          J.tiros.push({ x: n.x + Math.cos(n.a) * 17, y: n.y + Math.sin(n.a) * 17, vx: n.vx + Math.cos(ang) * cfg.tirovel, vy: n.vy + Math.sin(ang) * cfg.tirovel, foi: 0, meu: true });
        }
        bipe(880, 180, 0.13, 'square', 0.05);
      }
    } else if (!J.fim) {
      n.volta -= dt;
      var livre = !J.asts.some(function (q) { return dist(q, n) < raio(q) + 170; });
      if (n.volta <= 0 && (livre || n.volta < -2)) J.nave = n = novaNave(n.x, n.y);
    }

    // asteroides
    for (i = J.asts.length - 1; i >= 0; i--) {
      a = J.asts[i]; d = dist(a, n);
      if (d > cfg.distancia) { J.asts.splice(i, 1); continue; }
      if (cfg.atracao && n.viva) { // soma uma velocidade própria, que se dissipa quando a atração é zerada
        var g = cfg.atracao * 220 / Math.max(d, 220);
        a.gx += (n.x - a.x) / (d || 1) * g * dt; a.gy += (n.y - a.y) / (d || 1) * g * dt;
        var gs = Math.hypot(a.gx, a.gy); if (gs > 450) { a.gx *= 450 / gs; a.gy *= 450 / gs; }
      } else if (a.gx || a.gy) { a.gx *= 1 - 0.8 * dt; a.gy *= 1 - 0.8 * dt; }
      a.x += (a.dx * cfg.astvel + a.gx) * dt; a.y += (a.dy * cfg.astvel + a.gy) * dt; a.a += a.va * dt;
      if (n.viva && !protegida() && d < raio(a) * 0.88 + 9) { quebrar(i, true); morrer(); }
    }

    // disco voador
    if (!J.disco) {
      if (J.piloto && !J.fim) J.proxDisco -= dt;
      if (J.proxDisco > cfg.discocada * 1.3) J.proxDisco = cfg.discocada; // o intervalo foi reduzido no slider
      if (J.proxDisco <= 0) {
        var p = pontoFora(vista());
        if (p) J.disco = { x: p.x, y: p.y, dir: 0, muda: 0, tiro: 1.2, vida: 45, peq: Math.random() < Math.min(0.7, 0.15 + J.pontos / 20000) };
      }
    } else {
      var u = J.disco, du = dist(u, n), ru = u.peq ? 14 : 24;
      u.muda -= dt; u.vida -= dt;
      if (u.muda <= 0) { u.muda = rnd(0.8, 2.2); u.dir = Math.atan2(n.y - u.y, n.x - u.x) + rnd(-1, 1) * (du < 450 ? 2.4 : 0.8); }
      if (u.vida < 0) u.dir = Math.atan2(u.y - n.y, u.x - n.x);
      u.x += Math.cos(u.dir) * cfg.discovel * dt; u.y += Math.sin(u.dir) * cfg.discovel * dt;
      u.tiro -= dt * cfg.discocadencia;
      if (u.tiro <= 0) {
        u.tiro = 1;
        if (n.viva && J.piloto && du < 1000) {
          var at = Math.atan2(n.y + n.vy * du / 520 - u.y, n.x + n.vx * du / 520 - u.x) + rnd(-1, 1) * (1 - cfg.pontaria / 100) * 1.1;
          J.tiros.push({ x: u.x + Math.cos(at) * ru, y: u.y + Math.sin(at) * ru, vx: Math.cos(at) * 520, vy: Math.sin(at) * 520, foi: 0, meu: false });
          bipe(420, 140, 0.18, 'sawtooth', 0.04);
        }
      }
      if (n.viva && !protegida() && du < ru + 10) { explodirDisco(true); morrer(); }
      else if (du > Math.min(cfg.distancia, u.vida < 0 ? 2500 : 6000)) { J.disco = null; J.proxDisco = cfg.discocada * rnd(0.7, 1.3); }
      else for (i = J.asts.length - 1; i >= 0; i--) if (dist(J.asts[i], u) < raio(J.asts[i]) * 0.8 + ru * 0.7 && du < 1600) { quebrar(i, false); explodirDisco(false); break; }
    }

    // tiros
    for (i = J.tiros.length - 1; i >= 0; i--) {
      t = J.tiros[i];
      t.x += t.vx * dt; t.y += t.vy * dt; t.foi += Math.hypot(t.vx, t.vy) * dt;
      var fim = t.foi > (t.meu ? cfg.tiroalcance : 1000);
      if (!fim) for (k = J.asts.length - 1; k >= 0; k--) if (dist(J.asts[k], t) < raio(J.asts[k]) * 0.96 + 2) { quebrar(k, t.meu); fim = true; break; }
      if (!fim && t.meu && J.disco && dist(J.disco, t) < (J.disco.peq ? 17 : 27)) { explodirDisco(true); fim = true; }
      if (!fim && !t.meu && n.viva && !protegida() && dist(n, t) < 13) { morrer(); fim = true; }
      if (fim) J.tiros.splice(i, 1);
    }
    for (i = J.parts.length - 1; i >= 0; i--) {
      t = J.parts[i]; t.x += t.vx * dt; t.y += t.vy * dt; t.a += t.va * dt; t.v -= t.k * dt;
      if (t.v <= 0) J.parts.splice(i, 1);
    }
  }

  // ---- desenho ----
  function cores() {
    var s = getComputedStyle(document.documentElement), c = function (v, p) { return s.getPropertyValue(v).trim() || p; };
    return { text: c('--text', '#222'), accent: c('--accent', '#4f6df5'), disco: COR_DISCO };
  }
  // ---- o tubo ----
  // Cada quadro vira um traçado por tinta (Path2D), em coordenadas do canvas. Os últimos ficam na memória, e desenhar é riscá-los
  // de novo, do mais velho ao mais novo, cada vez mais fortes. Como são linhas, e não uma imagem que se escurece, o rastro some
  // por inteiro, acompanha o pan e o zoom e funciona também sem fundo.
  function brilho(n) { // o quanto ainda brilha uma linha riscada há n quadros: um clarão que cai depressa e uma cauda que demora
    var p = cfg.rastro / 100; if (!p) return 0;
    return FOSFORO.clarao * Math.exp(-n / FOSFORO.cai) * Math.min(1, p * 3) + FOSFORO.cauda * Math.exp(-n / (3 + p * p * 58));
  }
  function rgb(c) { return [1, 3, 5].map(function (i) { return parseInt(c.slice(i, i + 2), 16); }); }
  var tons = {};
  function cor(tinta, n) { // da cor acesa à da cauda. Sem o fundo escuro, só a da cauda, que se lê em qualquer tema
    var V = VISUAIS[cfg.visual]; if (!V.aceso) return tinta === 'nave' || tinta === 'escudo' || tinta === 'tiro' ? J.cores.accent : tinta === 'disco' ? J.cores.disco : J.cores.text;
    var par = V[tinta] || [V.aceso, V.cauda]; if (!cfg.vidro) return par[1];
    var id = par.join(), k = Math.min(23, Math.round(n * 1.6));
    if (!tons[id]) { var a = rgb(par[0]), b = rgb(par[1]); tons[id] = []; for (var i = 0; i < 24; i++) { var u = 1 - Math.pow(1 - i / 23, 2); tons[id].push('rgb(' + a.map(function (c, q) { return Math.round(c + (b[q] - c) * u); }) + ')'); } }
    return tons[id][k];
  }
  var CASCO = [[17, 0], [-12, -10.5], [-7, 0], [-12, 10.5], [17, 0]];
  var DISCO = [[[-26, 2], [-11, -6], [11, -6], [26, 2], [12, 10], [-12, 10], [-26, 2], [26, 2]], [[-10, -6], [-6, -16], [6, -16], [10, -6]]];
  function tracar(v) { // as linhas de agora, só do que está à vista
    var T = {}, n = J.nave, pesos = 0;
    var ve = function (o, r) { return o.x + r > v.x && o.x - r < v.x + v.w && o.y + r > v.y && o.y - r < v.y + v.h; };
    var linha = function (tinta, pts, x, y, a, e) {
      var p = T[tinta] || (T[tinta] = new Path2D()), c = Math.cos(a) * e, s = Math.sin(a) * e; pesos += pts.length;
      pts.forEach(function (q, i) { p[i ? 'lineTo' : 'moveTo'](x + q[0] * c - q[1] * s, y + q[0] * s + q[1] * c); });
    };
    J.asts.forEach(function (a) { var r = raio(a); if (ve(a, r * 1.2)) linha('rocha', a.p.concat([a.p[0]]), a.x, a.y, a.a, r); });
    J.parts.forEach(function (p) { if (ve(p, 10)) linha(p.cor, [[-1, 0], [1, 0]], p.x, p.y, p.a, p.l * Math.max(0.1, p.v)); });
    J.tiros.forEach(function (t) { if (ve(t, 10)) linha(t.meu ? 'tiro' : 'disco', [[0, 0], [-9, 0]], t.x, t.y, Math.atan2(t.vy, t.vx), 1); });
    if (J.disco && ve(J.disco, 30)) DISCO.forEach(function (l) { linha('disco', l, J.disco.x, J.disco.y, 0, J.disco.peq ? 0.6 : 1); });
    if (n.viva && ve(n, 40)) {
      if (protegida()) for (var i = 0; i < 14; i++) { var g = i / 14 * 6.2832 - J.t * 0.7; linha('escudo', [[Math.cos(g) * 25, Math.sin(g) * 25], [Math.cos(g + 0.22) * 25, Math.sin(g + 0.22) * 25]], n.x, n.y, 0, 1); }
      linha('nave', CASCO, n.x, n.y, n.a, 1);
      if (n.motor && J.n % 4 < 3) linha('brasa', [[-10, -5], [-17 - Math.random() * 12, 0], [-10, 5]], n.x, n.y, n.a, 1);
    }
    return { tracos: T, pesos: pesos, num: J.num, px: v.px, py: v.py };
  }
  function desenhar(v, dt) {
    var cv = J.cv, x = J.ctx, dpr = window.devicePixelRatio || 1, W = Math.round(v.W * dpr), H = Math.round(v.H * dpr), V = VISUAIS[cfg.visual], vidro = cfg.vidro && !!V.aceso, t, i;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    J.resto += dt * 60; J.clarao *= Math.exp(-dt * 6); // a memória anda a 60 quadros por segundo, em qualquer monitor
    var passou = Math.floor(J.resto); J.resto -= passou; J.num += passou;
    var agora = tracar(v), M = J.memoria, k = v.z * dpr;
    J.media += (Math.min(dt, 0.05) - J.media) * 0.05; J.folga = J.media > 0.021 ? Math.max(0.2, J.folga * 0.985) : J.media < 0.0178 ? Math.min(1, J.folga * 1.004) : J.folga; // se o computador não acompanha, o rastro encurta até caber
    var limite = Math.min(FOSFORO.guarda, Math.max(14, 45000 / Math.max(1, agora.pesos))) * J.folga; // com o zoom muito afastado há linhas demais: o rastro encurta

    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
    if (vidro) {
      x.fillStyle = '#030407'; x.fillRect(0, 0, W, H);
      var g = x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.hypot(W, H) * 0.55), c = rgb(V.cauda).join();
      g.addColorStop(0, 'rgba(' + c + ',' + (0.07 + J.clarao) + ')'); g.addColorStop(1, 'rgba(' + c + ',0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    }
    x.setTransform(k, 0, 0, k, v.px * k, v.py * k);
    x.lineJoin = x.lineCap = 'round';
    var L = Math.max(1.8, 1.3 / v.z); // nunca some com o zoom afastado
    x.lineWidth = L * 0.88;
    while (M.length && agora.num - M[M.length - 1].num > FOSFORO.guarda) M.pop();
    for (i = M.length - 1; i >= 0; i--) {
      var q = M[i], n = agora.num - q.num, de = n > 60 ? 4 : n > 24 ? 2 : 1, b = n > 0 && n < limite ? brilho(n) * Math.min(1, (limite - n) / 10) : 0;
      if (b < FOSFORO.some || q.num % de) continue; b *= Math.sqrt(de); // na cauda, menos quadros e um pouco mais fortes
      if (cfg.preso) x.setTransform(k, 0, 0, k, q.px * k, q.py * k); // como no tubo de verdade: a luz fica onde o feixe tocou o vidro
      for (t in q.tracos) { x.globalAlpha = Math.min(1, b * FORCA[t] * (t === 'tiro' ? 1.5 : 1)); x.strokeStyle = cor(t, n); x.stroke(q.tracos[t]); }
    }
    if (cfg.preso) x.setTransform(k, 0, 0, k, v.px * k, v.py * k);
    x.lineWidth = L;
    for (t in agora.tracos) { x.globalAlpha = t === 'escudo' ? 0.65 : 0.45 + FORCA[t] * 0.55; x.strokeStyle = cor(t, 0); x.stroke(agora.tracos[t]); }
    var h = cfg.halo / 100 * (vidro ? 1 : 0.45);
    if (h) { // o halo: a luz que se espalha dentro do vidro
      if (vidro) x.globalCompositeOperation = 'lighter';
      for (t in agora.tracos) { x.strokeStyle = cor(t, 9); [[6.4, 0.075], [2.9, 0.17]].forEach(function (p) { x.lineWidth = L * p[0]; x.globalAlpha = Math.min(1, p[1] * h * (0.5 + FORCA[t])); x.stroke(agora.tracos[t]); }); }
      x.globalCompositeOperation = 'source-over';
    }
    x.globalAlpha = 1;
    if (passou) M.unshift(agora);
  }

  // ---- minimapa ----
  function camadaMapa() {
    if (!J) return null;
    var n = J.nave, R = cfg.radar, m = [];
    J.asts.forEach(function (a) { m.push({ x: a.x, y: a.y, r: raio(a), min: a.t === 3 ? 1.7 : a.t === 2 ? 1.2 : 0.8, cor: J.cores.text, alfa: 0.75 }); });
    if (J.disco) m.push({ forma: 'disco', x: J.disco.x, y: J.disco.y, cor: J.cores.disco });
    if (n.viva) m.push({ forma: 'nave', x: n.x, y: n.y, ang: n.a, cor: J.cores.accent });
    return { area: { x: n.x - R, y: n.y - R, w: 2 * R, h: 2 * R }, marcas: m };
  }

  // ---- laço ----
  function quadro(agora) {
    if (!J) return;
    if (!controles || !controles.win.isConnected) { window.noasteroides(); return; }
    J.raf = requestAnimationFrame(quadro);
    var dt = Math.min(0.1, (agora - J.antes) / 1000); J.antes = agora;
    if (J.n++ % 30 === 0) J.cores = cores();
    var maxi = document.querySelector('#canvas .win.maximized'); // com uma janela maximizada, o jogo espera
    var v = vista();
    if (!J.pausa && !maxi) {
      if (J.n % 10 === 0) repor(v);
      J.acum += dt * cfg.tempo;
      while (J.acum >= PASSO) { passo(PASSO); J.acum -= PASSO; }
      var n = J.nave;
      if (cfg.camera && J.piloto && n.viva && window.setPan) { // só se mexe quando a nave sai da região central
        var mx = v.W * 0.34, // embaixo a margem é maior, por causa da janela de controles
            sx = (n.x + v.px) * v.z, sy = (n.y + v.py) * v.z;
        var ex = sx < mx ? sx - mx : sx > v.W - mx ? sx - v.W + mx : 0, ey = sy < v.H * 0.26 ? sy - v.H * 0.26 : sy > v.H * 0.48 ? sy - v.H * 0.48 : 0;
        if (ex || ey) {
          var s = 1 - Math.exp(-dt * 7);
          window.setPan(v.px - ex * s / v.z, v.py - ey * s / v.z);
          v = vista();
        }
      }
    }
    motor(cfg.som && J.nave.viva && J.nave.motor && !J.pausa && !maxi);
    if (!maxi) desenhar(v, dt);
    controles.pintar();
  }

  // ---- entrada: teclado (com o mouse sobre a janela de controles) e toque nas teclas desenhadas ----
  var COD = { KeyA: 'a', KeyD: 'd', KeyW: 'w', Space: 'espaco' };
  var fontes = { teclado: {}, toque: {} };
  function qual(e) { var k = (e.key || '').toLowerCase(); return k === 'a' || k === 'd' || k === 'w' ? k : k === ' ' ? 'espaco' : COD[e.code]; }
  function somar() {
    Object.keys(tecla).forEach(function (k) {
      tecla[k] = !!fontes.teclado[k] || Object.keys(fontes.toque).some(function (id) { return fontes.toque[id] === k; });
    });
  }
  function apertou(k) {
    if (!J) return;
    if (!J.piloto) { J.piloto = true; J.nave.escudo = Math.max(J.nave.escudo, 1.5); }
    if (J.pausa && k !== undefined) J.pausa = false;
    if (J.fim && k === 'espaco' && performance.now() - J.fimEm > 900) recomecar();
    somar();
  }
  function soltarTudo() { fontes.teclado = {}; fontes.toque = {}; somar(); }
  function aoApertar(e) {
    if (!J || !controles || !controles.sobre || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = qual(e); if (!k) return;
    e.preventDefault(); e.stopImmediatePropagation(); // nem a barra de comando nem o campo com foco recebem a tecla
    if (fontes.teclado[k]) return;
    fontes.teclado[k] = true; apertou(k);
  }
  function aoSoltar(e) {
    var k = qual(e); if (!k || !fontes.teclado[k]) return;
    e.preventDefault(); e.stopImmediatePropagation();
    fontes.teclado[k] = false; somar();
  }
  function foraDosControles(e) { if (J && controles && !controles.win.contains(e.target)) { J.piloto = false; } }

  // ---- janelas ----
  var CSS =
    '.ast{position:absolute;inset:0;padding:10px 12px;display:flex;flex-direction:column;gap:8px;color:var(--text);font-size:12px;' +
      'overflow:hidden;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}' +
    '.ast button{font:inherit;color:var(--text);background:transparent;border:1px solid var(--win-border);border-radius:4px;cursor:pointer}' +
    '.ast button:hover{border-color:var(--text)}.ast button:focus-visible,.asp :focus-visible{outline:2px solid var(--accent);outline-offset:1px}' +
    '.ast-topo{flex:none;display:flex;align-items:center;gap:12px;font-variant-numeric:tabular-nums}' +
    '.ast-pts{font-size:20px;font-weight:700;line-height:1}.ast-vidas{display:flex;gap:4px;color:var(--accent);height:14px}' +
    '.ast-rec{margin-left:auto;color:var(--muted)}' +
    '.ast-tecl{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr 1fr 2.1fr;gap:6px;touch-action:none}' +
    '.ast .ast-k{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:2px;border-bottom-width:3px;' +
      'background:var(--win-header);font-weight:700;font-size:15px;touch-action:none;min-width:0}' +
    '.ast .ast-k small{font-weight:400;font-size:11px;color:var(--muted)}' +
    '.ast .ast-k.on{background:var(--accent);border-color:var(--accent);color:var(--accent-text);transform:translateY(1px)}' +
    '.ast .ast-k.on small{color:inherit}' +
    '.ast-pe{flex:none;display:flex;align-items:center;gap:6px}.ast-pe button{flex:none;height:26px;padding:0 8px}' +
    '.ast-st{flex:1;min-width:0;line-height:1.25;color:var(--muted)}.ast-st.on{color:var(--accent)}' +
    '.asp{position:absolute;inset:0;overflow:auto;padding:4px 14px 14px;color:var(--text);font-size:12px;user-select:none;-webkit-user-select:none}' +
    '.asp h4{margin:12px 0 4px;font-size:13px}' +
    '.asp label{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1.1fr) 70px;align-items:center;gap:8px;min-height:26px}' +
    '.asp output{text-align:right;font-variant-numeric:tabular-nums;color:var(--muted);white-space:nowrap}' +
    '.asp input[type=range]{width:100%;margin:0;accent-color:var(--accent)}' +
    '.asp select{grid-column:2/4;font:inherit;padding:3px;color:var(--text);background:var(--win-header);border:1px solid var(--win-border);border-radius:4px;min-width:0}' +
    '.asp .asp-ch{display:flex;gap:8px;cursor:pointer}.asp-ch input{accent-color:var(--accent);margin:0}' +
    '.asp button{margin-top:12px;width:100%;height:30px;font:inherit;color:var(--text);background:var(--win-header);border:1px solid var(--win-border);border-radius:4px;cursor:pointer}' +
    '.asp button:hover{border-color:var(--text)}';
  function injetarCSS() {
    if (document.getElementById('ast-css')) return;
    var s = document.createElement('style'); s.id = 'ast-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  var VIDA = '<svg width="12" height="14" viewBox="-11 -13 22 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M0-12L9 12L0 7L-9 12Z"/></svg>';

  window.appasteroides = function (id) {
    injetarCSS();
    var el = document.getElementById(id), win = el.closest('.win');
    el.style.position = 'relative';
    function k(q, nome, txt) { return '<button type="button" tabindex="-1" class="ast-k" data-k="' + q + '" aria-label="' + nome + ': ' + txt + '">' + nome + '<small>' + txt + '</small></button>'; }
    el.innerHTML = '<div class="ast"><div class="ast-topo"><span class="ast-pts">0</span><span class="ast-vidas"></span><span class="ast-rec"></span></div>' +
      '<div class="ast-tecl">' + k('a', 'A', '↺ gira') + k('w', 'W', 'acelera') + k('d', 'D', 'gira ↻') + k('espaco', 'ESPAÇO', 'atira') + '</div>' +
      '<div class="ast-pe"><span class="ast-st" role="status"></span><button type="button" class="ast-pausa">Pausar</button><button type="button" class="ast-props">Propriedades</button></div></div>';
    var q = function (s) { return el.querySelector(s); };
    var pts = q('.ast-pts'), vidas = q('.ast-vidas'), rec = q('.ast-rec'), st = q('.ast-st'), bp = q('.ast-pausa'), ks = [].slice.call(el.querySelectorAll('.ast-k'));
    var visto = '';
    var c = controles = { win: win, sobre: false, pintar: function () {
      ks.forEach(function (b) { b.classList.toggle('on', tecla[b.dataset.k]); });
      var temFoco = document.hasFocus(), msg = J.fim ? 'Fim de jogo. ESPAÇO recomeça' : J.pausa ? 'Em pausa' : !c.sobre ? (J.piloto ? 'Pilotando' : SEM_MOUSE ? 'Toque para pilotar' : 'Mouse aqui para pilotar') : temFoco ? 'Teclado ligado' : 'Clique aqui para ligar o teclado';
      var sig = [J.pontos, J.vidas, J.recorde, msg].join('|');
      if (sig === visto) return; visto = sig;
      pts.textContent = J.pontos; rec.textContent = 'Recorde ' + J.recorde;
      vidas.innerHTML = J.vidas > 5 ? VIDA + '<span>×' + J.vidas + '</span>' : new Array(Math.max(0, J.vidas) + 1).join(VIDA);
      vidas.setAttribute('aria-label', J.vidas + ' vidas');
      st.textContent = msg; st.classList.toggle('on', msg === 'Teclado ligado' || msg === 'Pilotando');
      bp.textContent = J.pausa ? 'Continuar' : 'Pausar';
    } };
    win.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      c.sobre = true;
      var ae = document.activeElement; // um iframe com foco ficaria com as teclas
      if (ae && ae.tagName === 'IFRAME') { ae.blur(); window.focus(); }
    });
    win.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'touch') return;
      c.sobre = false; fontes.teclado = {}; somar();
      if (J) J.piloto = false;
    });
    ks.forEach(function (b) {
      b.addEventListener('pointerdown', function (e) {
        if (e.button) return;
        e.preventDefault(); e.stopPropagation(); window.focus();
        try { b.setPointerCapture(e.pointerId); } catch (x) {}
        fontes.toque[e.pointerId] = b.dataset.k; apertou(b.dataset.k);
      });
      var solta = function (e) { delete fontes.toque[e.pointerId]; somar(); };
      b.addEventListener('pointerup', solta); b.addEventListener('pointercancel', solta); b.addEventListener('lostpointercapture', solta);
      b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    });
    bp.addEventListener('click', function () { J.pausa = !J.pausa; bp.blur(); });
    q('.ast-props').addEventListener('click', function (e) { window.asteroidesprops(); e.currentTarget.blur(); });
  };

  window.appasteroidesprops = function (id) {
    injetarCSS();
    var el = document.getElementById(id), h = '<div class="asp">';
    el.style.position = 'relative';
    GRUPOS.forEach(function (g) {
      h += '<h4>' + g[0] + '</h4>';
      if (g[0] === 'Tubo') ESCOLHAS.forEach(function (e) { h += '<label><span>' + e[1] + '</span><select data-p="' + e[0] + '">' + e[2].map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') + '</select></label>'; });
      g[1].forEach(function (p) { h += '<label><span>' + p[1] + '</span><input type="range" data-p="' + p[0] + '" data-u="' + p[6] + '" min="' + p[2] + '" max="' + p[3] + '" step="' + p[4] + '"><output></output></label>'; });
      caixas(g[0]);
    });
    function caixas(grupo) { CHAVES.forEach(function (c) { if (c[3] === grupo) h += '<label class="asp-ch"><input type="checkbox" data-p="' + c[0] + '">' + c[1] + '</label>'; }); }
    caixas(undefined);
    el.innerHTML = h + '<button type="button">Restaurar o padrão</button></div>';
    var ins = [].slice.call(el.querySelectorAll('input,select'));
    function pintar() {
      ins.forEach(function (i) {
        var v = cfg[i.dataset.p];
        if (i.type === 'checkbox') { i.checked = v; return; }
        i.value = v; if (i.tagName === 'SELECT') return;
        var u = i.dataset.u;
        i.nextElementSibling.textContent = String(Number(v.toFixed(2))).replace('.', ',') + (/^[a-z]/.test(u) ? ' ' : '') + u;
      });
    }
    painel = { el: el, pintar: pintar };
    ins.forEach(function (i) {
      i.addEventListener('input', function () {
        var o = {}; o[i.dataset.p] = i.type === 'checkbox' ? i.checked : i.value;
        definir(o); pintar(); gravar('props', JSON.stringify(cfg)); if (i.tagName === 'SELECT') i.blur();
        if (i.dataset.p === 'som' && cfg.som) bipe(440, 880, 0.15, 'triangle', 0.1);
      });
    });
    el.querySelector('button').addEventListener('click', function () { definir(PADRAO); pintar(); gravar('props', JSON.stringify(cfg)); });
    pintar();
  };

  window.asteroidesprops = function (fora) {
    var v = vista(), estreita = v.W < 760;
    var w = Math.min(350, v.W - 24) / v.z, h = Math.min(560, v.H - (estreita ? 260 : 110)) / v.z;
    var x = v.x + v.w - w - (estreita ? 12 : 84) / v.z, y = v.y + 24 / v.z;
    if (fora && estreita) x = v.x + v.w + 40 / v.z; // tela pequena: nasce ao lado, sem cobrir a nave
    if (window.exist(TITULO_PROPS)) { window.setPosition(TITULO_PROPS, null, null, x, y); return; }
    var win = window.run(TITULO_PROPS, 'appasteroidesprops', {}, w, h, x, y);
    win._minW = 260; win._minH = 160;
    return win;
  };

  window.asteroides = function (props) {
    if (props) { definir(props); if (painel && painel.el.isConnected) painel.pintar(); }
    if (J) return;
    var v = vista(), vp = document.getElementById('viewport'), cv = document.createElement('canvas');
    cv.id = 'asteroidesLayer'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    vp.insertBefore(cv, document.getElementById('canvas')); // antes do #canvas: fica por baixo de todas as janelas
    J = { cv: cv, ctx: cv.getContext('2d'), nave: null, asts: [], tiros: [], parts: [], disco: null, proxDisco: cfg.discocada * 0.6, memoria: [], num: 0, resto: 0, clarao: 0, media: 0.016, folga: 1,
      pontos: 0, vidas: 3, recorde: +ler('recorde') || 0, piloto: false, pausa: false, fim: false, fimEm: 0, t: 0, acum: 0, n: 0, antes: performance.now(), cores: cores() };
    J.nave = novaNave(v.x + v.w / 2, v.y + v.h * 0.42);
    semear();

    if (window.miniMapLayers) window.miniMapLayers.push(camadaMapa);
    if (window.miniMap && !document.getElementById('miniMap')) window.miniMap(v.W < 760 ? 'top left' : 'bottom left');

    if (!window.exist(TITULO_PROPS)) window.asteroidesprops(true);
    var estreita = v.W < 760, w = estreita ? v.W - 76 : 380, h = 200; // tela pequena: deixa livre a coluna do zoom
    window.run(TITULO, 'appasteroides', {}, w / v.z, h / v.z);
    window.widget(TITULO, w, h, estreita ? 12 : Math.round((v.W - w) / 2), v.H - h - (v.W < 760 ? 74 : 78));

    window.addEventListener('keydown', aoApertar, true);
    window.addEventListener('keyup', aoSoltar, true);
    window.addEventListener('blur', soltarTudo);
    window.addEventListener('pointerdown', foraDosControles, true);
    J.raf = requestAnimationFrame(quadro);
  };

  window.noasteroides = function () {
    if (!J) return;
    if (J.gravarRecorde) gravar('recorde', J.recorde);
    cancelAnimationFrame(J.raf); motor(false); J.cv.remove(); J = null; soltarTudo();
    window.removeEventListener('keydown', aoApertar, true);
    window.removeEventListener('keyup', aoSoltar, true);
    window.removeEventListener('blur', soltarTudo);
    window.removeEventListener('pointerdown', foraDosControles, true);
    var L = window.miniMapLayers, i = L ? L.indexOf(camadaMapa) : -1;
    if (i >= 0) L.splice(i, 1);
    controles = null;
    [TITULO, TITULO_PROPS].forEach(function (t) { if (window.exist(t)) window.remove(t); });
  };
  window.asteroides._estado = function () { return J; }; // para inspecionar ou testar pelo console
})();

window.asteroids = function() {
  asteroides({ vidro: false });
}


//
// -- CODE EDITOR (v2) -------------------------------------------------------------------
//
// Editor de código para o Canvas Infinito, sem dependências (substitui o Ace).
// O texto é digitado num <textarea> nativo (por isso o clique cai no lugar certo em
// qualquer zoom) e a coloração de sintaxe é desenhada num <pre> logo atrás dele.
//
// Uso:  code()                      -> editor vazio (HTML)
//       code(url, lingua)           -> carrega o arquivo da url
//       code("<h1>oi</h1>", "html") -> se o 1º argumento for código (começa com "<" ou
//                                      tem quebra de linha), ele entra direto no editor
//       code(u, t, w, h, x, y)      -> tamanho/posição como em run()
//       code(u, t, w, h, x, y, titulo) -> título próprio para a janela (sem ele: Code 1, Code 2...)
//       coderun(titulo)             -> executa o editor com esse título numa janela nova
//       samewindowcoderun(titulo)   -> executa na última janela de execução desse editor
//       recovercode("Run 3")         -> abre um editor com o código original dessa execução
//                                      (o mesmo que o ícone </> na aba da janela de execução)
//
// Linguagens: "html", "javascript" (js), "typescript" (ts), "P5", "canvas", "astr".
//   "astr" roda como "canvas" (direto no ambiente do Canvas Infinito), mas antes garante que o
//   Asteroids Engine esteja carregado: se typeof astrisalreadyloaded for "undefined", carrega
//   window.CODE_LIBS.astr e só então executa o código. Diferente do "canvas", o código fica num escopo
//   próprio: as variáveis e funções dele não vão para o ambiente, e um jogo não atrapalha o seguinte
//   nem troca sem querer uma função do Canvas. Para deixar algo global, escreva window.nome = ...
//
// Dentro do código executado:
//   $_DATA            último dado recebido pela entrada (datain) do editor
//   $_ONDATA(d)       se você definir essa função, ela é chamada a cada dado novo, sem reexecutar
//   $_DATAOUT         atribuir um valor envia esse valor pela saída (dataout) do editor
//                     (com var/sem declaração: a cada atribuição; com let/const: ao carregar e
//                     sempre que a variável passar a apontar para outro valor)
//   $_SEND(v)         envia v na hora pela saída do editor
//
// Atalhos no editor: Ctrl+Enter = Run (nova janela) · Ctrl+Shift+Enter = Run na mesma janela
//                    Ctrl+S = Save · Ctrl+/ = comentar linhas · Tab / Shift+Tab = indentar
//
// Configuráveis:     window.codelivedelay = 1500   (ms de pausa na digitação antes do Live rodar)
//                    window.CODE_LIBS.p5 / .typescript / .astr  (urls das bibliotecas)
//
(function () {
  'use strict';

  var CE = window.__ce = window.__ce || { eds: {}, runs: {}, edSeq: 0, runSeq: 0 };

  window.CODE_LIBS = window.CODE_LIBS || {};
  if (!window.CODE_LIBS.p5) window.CODE_LIBS.p5 = 'https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.0.0/p5.js';
  if (!window.CODE_LIBS.typescript) window.CODE_LIBS.typescript = 'https://cdn.jsdelivr.net/npm/typescript@5.3.3/lib/typescript.js';
  if (!window.CODE_LIBS.astr) window.CODE_LIBS.astr = 'https://astr2dengine.vercel.app/asteroids.js';
  if (typeof window.codelivedelay !== 'number') window.codelivedelay = 1500;

  var LANGS = [
    { k: 'html', label: 'HTML', ext: 'html' },
    { k: 'javascript', label: 'JS', ext: 'js' },
    { k: 'typescript', label: 'TS', ext: 'ts' },
    { k: 'P5', label: 'P5', ext: 'js' },
    { k: 'canvas', label: 'Canvas', ext: 'js' },
    { k: 'astr', label: 'Astr', ext: 'js' }
  ];
  // linguagens que rodam direto no ambiente do Canvas Infinito (sem janela de execução)
  function runsInCanvas(lang) { return lang === 'canvas' || lang === 'astr'; }
  function normLang(t) {
    var s = String(t || '').trim().toLowerCase();
    if (s === 'js' || s === 'javascript') return 'javascript';
    if (s === 'ts' || s === 'typescript') return 'typescript';
    if (s === 'p5' || s === 'p5js' || s === 'p5.js') return 'P5';
    if (s === 'canvas') return 'canvas';
    if (s === 'astr' || s === 'asteroids' || s === 'asteroid') return 'astr';
    return 'html';
  }
  function langFromFilename(name) {
    var ext = (String(name).split('.').pop() || '').toLowerCase();
    if (ext === 'ts') return 'typescript';
    if (ext === 'js' || ext === 'mjs') return 'javascript';
    if (ext === 'html' || ext === 'htm') return 'html';
    return null;
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function span(c, t) { return '<span class="t-' + c + '">' + esc(t) + '</span>'; }
  function set(words) { var o = Object.create(null); words.split(/\s+/).forEach(function (w) { if (w) o[w] = 1; }); return o; }
  function hhmmss() { var d = new Date(); return [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (n) { return (n < 10 ? '0' : '') + n; }).join(':'); }

  // ---------------------------------------------------------------- estilos
  function injectCSS() {
    if (document.getElementById('ce-style')) return;
    var s = document.createElement('style');
    s.id = 'ce-style';
    s.textContent = [
      '.ce-root{--ce-font:"Fira Code","JetBrains Mono","SF Mono",Menlo,Consolas,"Liberation Mono",monospace;position:absolute;inset:0;display:flex;flex-direction:column;background:var(--win-bg);color:var(--text);}',
      '.ce-main{position:relative;flex:1;display:flex;min-height:0;overflow:hidden;}',
      '.ce-gutter{flex:0 0 auto;position:relative;overflow:hidden;background:var(--win-header);color:var(--muted);border-right:1px solid var(--win-border);user-select:none;-webkit-user-select:none;}',
      '.ce-gutter-in{padding:10px 8px 60px 10px;text-align:right;font:13px/20px var(--ce-font);will-change:transform;}',
      '.ce-gutter-in div{height:20px;}',
      '.ce-gutter-in div.ce-errline{color:#fff;background:#e5484d;border-radius:3px;padding:0 3px;margin-right:-3px;}',
      '.ce-area{position:relative;flex:1;min-width:0;}',
      '.ce-hl,.ce-ta{position:absolute;inset:0;margin:0;border:0;box-sizing:border-box;padding:10px 12px;font-family:var(--ce-font);font-size:14px;line-height:20px;tab-size:2;-moz-tab-size:2;white-space:pre;overflow-wrap:normal;word-break:normal;letter-spacing:0;font-variant-ligatures:none;font-feature-settings:"liga" 0,"calt" 0;text-rendering:auto;}',
      '.ce-hl{overflow:hidden;pointer-events:none;color:var(--text);padding-right:60px;padding-bottom:60px;}',
      '.ce-ta{overflow:auto;resize:none;outline:none;background:transparent;color:transparent;-webkit-text-fill-color:transparent;caret-color:var(--text);}',
      '.ce-ta::selection{background:color-mix(in srgb,var(--accent) 32%,transparent);color:transparent;-webkit-text-fill-color:transparent;}',
      '.ce-bar{flex:0 0 auto;display:flex;align-items:center;gap:2px;height:30px;padding:0 6px;background:var(--win-header);border-top:1px solid var(--win-border);font:12.5px/1 system-ui,-apple-system,"Segoe UI",sans-serif;overflow-x:auto;overflow-y:hidden;white-space:nowrap;scrollbar-width:none;}',
      '.ce-bar::-webkit-scrollbar{display:none;}',
      '.ce-bar button{font:inherit;color:var(--text);background:transparent;border:0;border-radius:4px;padding:4px 8px;cursor:pointer;}',
      '.ce-bar button:hover{background:var(--panel-border);}',
      '.ce-bar button.on{background:var(--accent);color:var(--accent-text);}',
      '.ce-bar .ce-sep{flex:0 0 1px;height:16px;background:var(--win-border);margin:0 4px;}',
      '.ce-dot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:5px;vertical-align:1px;background:var(--muted);opacity:.5;}',
      '.ce-bar button.on .ce-dot{background:var(--accent-text);opacity:1;}',
      '.ce-bar button.pending .ce-dot{animation:ce-pulse .5s ease-in-out infinite alternate;}',
      '@keyframes ce-pulse{from{opacity:1}to{opacity:.15}}',
      '.ce-status{margin-left:auto;padding-left:12px;color:var(--muted);}',
      '.ce-status.ok{color:var(--accent);} .ce-status.err{color:#e5484d;}',
      /* realce: tema escuro */
      '.ce-dark .t-kw{color:#c792ea}.ce-dark .t-str{color:#c3e88d}.ce-dark .t-num{color:#f78c6c}.ce-dark .t-com{color:#7a80a3;font-style:italic}',
      '.ce-dark .t-fn{color:#82aaff}.ce-dark .t-lit{color:#ff9cac}.ce-dark .t-bi{color:#ffcb6b}.ce-dark .t-type{color:#ffcb6b}',
      '.ce-dark .t-tag{color:#f07178}.ce-dark .t-attr{color:#c792ea}.ce-dark .t-val{color:#c3e88d}.ce-dark .t-punc{color:#89ddff}',
      '.ce-dark .t-prop{color:#82aaff}.ce-dark .t-sel{color:#f07178}.ce-dark .t-at{color:#c792ea}',
      /* realce: tema claro */
      '.ce-light .t-kw{color:#8250df}.ce-light .t-str{color:#0a7f3f}.ce-light .t-num{color:#b35900}.ce-light .t-com{color:#8a8f98;font-style:italic}',
      '.ce-light .t-fn{color:#1f5fbf}.ce-light .t-lit{color:#c4314b}.ce-light .t-bi{color:#9a6700}.ce-light .t-type{color:#9a6700}',
      '.ce-light .t-tag{color:#b31d28}.ce-light .t-attr{color:#6f42c1}.ce-light .t-val{color:#0a7f3f}.ce-light .t-punc{color:#57606a}',
      '.ce-light .t-prop{color:#005cc5}.ce-light .t-sel{color:#b31d28}.ce-light .t-at{color:#8250df}',
      '.t-dt{color:var(--accent);font-weight:700}',
      /* console */
      '.ce-con-wrap{position:absolute;inset:0;background:var(--win-bg);}',
      '.ce-con{position:absolute;inset:0;overflow:auto;padding:6px 10px 10px;box-sizing:border-box;font:12.5px/1.45 "Fira Code","JetBrains Mono",Menlo,Consolas,monospace;color:var(--text);user-select:text;}',
      '.ce-con div{white-space:pre-wrap;word-break:break-word;padding:2px 0;border-bottom:1px solid color-mix(in srgb,var(--win-border) 45%,transparent);}',
      '.ce-con .ce-l-warn{color:#c08a00;}',
      '.ce-con .ce-l-error{color:#e5484d;}',
      '.ce-con .ce-l-info{color:var(--accent);}',
      '.ce-con .ce-l-sys{color:var(--muted);font-style:italic;border-bottom:none;padding-top:6px;}',
      '.ce-con-clear{position:absolute;top:4px;right:12px;z-index:1;font:11px system-ui,sans-serif;color:var(--muted);background:var(--win-header);border:1px solid var(--win-border);border-radius:4px;padding:2px 7px;cursor:pointer;opacity:.75;}',
      '.ce-con-clear:hover{opacity:1;color:var(--text);}',
      '.ce-run-body iframe{display:block;border:0;padding:0;margin:0;width:100%;height:100%;background:#fff;}',
      '.doc-tab .ce-reload{font-size:14px;line-height:1;}',
      '.doc-tab .ce-recover{display:flex;align-items:center;justify-content:center;}'
    ].join('\n');
    document.head.appendChild(s);
  }

  // ---------------------------------------------------------------- realce de sintaxe
  var JS_KW = set('break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof let new of return static super switch throw try typeof var void while with yield async await');
  var TS_KW = set('interface type enum implements declare namespace abstract private public protected readonly keyof infer is module never unknown any string number boolean object symbol bigint satisfies as');
  var JS_LIT = set('true false null undefined NaN Infinity this');
  var JS_BI = set('console window document Math JSON Array Object String Number Boolean Promise Date RegExp Map Set WeakMap WeakSet Symbol Error TypeError parseInt parseFloat isNaN setTimeout setInterval clearTimeout clearInterval requestAnimationFrame cancelAnimationFrame fetch alert localStorage sessionStorage navigator location globalThis structuredClone performance Intl URL Blob');
  var P5_BI = set('setup draw preload createCanvas resizeCanvas background clear fill noFill stroke noStroke strokeWeight ellipse circle rect square line point triangle quad arc bezier curve beginShape endShape vertex curveVertex bezierVertex text textSize textAlign textFont textWidth translate rotate scale push pop random randomSeed noise noiseSeed map lerp lerpColor constrain dist sin cos tan atan atan2 radians degrees frameRate frameCount deltaTime millis width height mouseX mouseY pmouseX pmouseY mouseIsPressed mouseButton keyIsPressed keyIsDown key keyCode windowWidth windowHeight color colorMode red green blue alpha hue saturation brightness loop noLoop redraw image loadImage loadFont loadJSON loadStrings createVector createGraphics PI TWO_PI HALF_PI QUARTER_PI TAU floor ceil round abs min max sqrt sq pow exp log mousePressed mouseReleased mouseClicked mouseDragged mouseMoved mouseWheel keyPressed keyReleased keyTyped windowResized smooth noSmooth angleMode rectMode ellipseMode imageMode RGB HSB HSL DEGREES RADIANS CENTER CORNER CORNERS CLOSE LEFT RIGHT TOP BOTTOM blendMode tint noTint saveCanvas pixelDensity loadPixels updatePixels pixels get createSlider createButton createP createDiv select selectAll shuffle');
  var ASTR_BI = set('newAstrObj cloneAstrObj createAstrStage astrisalreadyloaded keyAction keyMatrix onEnterFrame draw children stage autosize visible scaleX scaleY rotate');
  var DT = set('$_DATA $_DATAOUT $_SEND $_ONDATA');

  var JS_RE = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)|(0[xXbBoO][\da-fA-F_]+n?|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d+)?n?)|([A-Za-z_$À-￿][\w$À-￿]*)/g;

  function hlJS(src, lang) {
    var out = '', last = 0, m, isTS = lang === 'typescript', isP5 = lang === 'P5', isAstr = lang === 'astr';
    JS_RE.lastIndex = 0;
    while ((m = JS_RE.exec(src))) {
      out += esc(src.slice(last, m.index));
      var t = m[0], c = '';
      if (m[1]) c = 'com';
      else if (m[2]) c = 'str';
      else if (m[3]) c = 'num';
      else {
        var j = JS_RE.lastIndex; while (src.charCodeAt(j) === 32) j++;
        var k = m.index - 1; while (k >= 0 && src.charCodeAt(k) === 32) k--;
        var afterDot = src.charAt(k) === '.' && src.charAt(k - 1) !== '.';
        if (DT[t]) c = 'dt';
        else if (afterDot) c = (isAstr && ASTR_BI[t]) ? 'bi' : src.charAt(j) === '(' ? 'fn' : 'prop';
        else if (JS_KW[t] || (isTS && TS_KW[t])) c = 'kw';
        else if (JS_LIT[t]) c = 'lit';
        else if (isP5 && P5_BI[t]) c = 'bi';
        else if (isAstr && ASTR_BI[t]) c = 'bi';
        else if (JS_BI[t]) c = 'bi';
        else if (src.charAt(j) === '(') c = 'fn';
        else if (/^[A-Z]/.test(t)) c = 'type';
      }
      out += c ? span(c, t) : esc(t);
      last = JS_RE.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  var CSS_RE = /(\/\*[\s\S]*?(?:\*\/|$))|("(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?)|(@[\w-]+)|(#[\da-fA-F]{3,8}\b)|(-?(?:\d+\.?\d*|\.\d+)(?:[a-zA-Z%]+)?)|([{}])|(!important)|([\w-]+)(?=\s*:)/g;
  function hlCSS(src) {
    var out = '', last = 0, m, depth = 0;
    function gap(s) { out += (depth === 0 && /\S/.test(s)) ? span('sel', s) : esc(s); }
    CSS_RE.lastIndex = 0;
    while ((m = CSS_RE.exec(src))) {
      gap(src.slice(last, m.index));
      var t = m[0];
      if (m[1]) out += span('com', t);
      else if (m[2]) out += span('str', t);
      else if (m[3]) out += span('at', t);
      else if (m[4]) out += span(depth > 0 ? 'num' : 'sel', t);
      else if (m[5]) out += depth > 0 ? span('num', t) : span('sel', t);
      else if (m[6]) { if (t === '{') depth++; else depth = Math.max(0, depth - 1); out += span('punc', t); }
      else if (m[7]) out += span('kw', t);
      else out += span(depth > 0 ? 'prop' : 'sel', t);
      last = CSS_RE.lastIndex;
    }
    gap(src.slice(last));
    return out;
  }

  var HTML_NEXT = /<!--|<!doctype|<\/?[A-Za-z]|&#?\w+;/gi;
  function hlHTML(src) {
    var out = '', i = 0, n = src.length, lower = src.toLowerCase(), m;
    while (i < n) {
      HTML_NEXT.lastIndex = i;
      m = HTML_NEXT.exec(src);
      if (!m) { out += esc(src.slice(i)); break; }
      out += esc(src.slice(i, m.index));
      var p = m.index, t = m[0];
      if (t === '<!--') {
        var e = src.indexOf('-->', p + 4); e = e < 0 ? n : e + 3;
        out += span('com', src.slice(p, e)); i = e; continue;
      }
      if (t.charAt(0) === '&') { out += span('num', t); i = p + t.length; continue; }
      if (t.toLowerCase() === '<!doctype') {
        var e2 = src.indexOf('>', p); e2 = e2 < 0 ? n : e2 + 1;
        out += span('com', src.slice(p, e2)); i = e2; continue;
      }
      // tag
      var isClose = src.charAt(p + 1) === '/';
      var nm = /^<\/?([A-Za-z][\w:-]*)/.exec(src.slice(p, p + 80));
      var name = nm[1].toLowerCase();
      out += span('punc', isClose ? '</' : '<') + span('tag', nm[1]);
      var j = p + nm[0].length, closed = false, attrs = '';
      while (j < n) {
        var c = src.charAt(j);
        if (c === '>') { out += span('punc', '>'); j++; closed = true; break; }
        if (c === '/' && src.charAt(j + 1) === '>') { out += span('punc', '/>'); j += 2; closed = true; break; }
        if (c === '<') break;
        if (/\s/.test(c)) { var k = j; while (k < n && /\s/.test(src.charAt(k))) k++; out += esc(src.slice(j, k)); j = k; continue; }
        var k2 = j; while (k2 < n && !/[\s=>\/<]/.test(src.charAt(k2))) k2++;
        if (k2 === j) { out += esc(c); j++; continue; }
        attrs += ' ' + src.slice(j, k2).toLowerCase();
        out += span('attr', src.slice(j, k2)); j = k2;
        var eq = /^\s*=\s*/.exec(src.slice(j, j + 40));
        if (eq) {
          out += esc(eq[0]); j += eq[0].length;
          var q = src.charAt(j), ve;
          if (q === '"' || q === "'") { ve = src.indexOf(q, j + 1); ve = ve < 0 ? n : ve + 1; }
          else { ve = j; while (ve < n && !/[\s>]/.test(src.charAt(ve))) ve++; }
          var val = src.slice(j, ve);
          attrs += '=' + val.toLowerCase();
          out += span('val', val); j = ve;
        }
      }
      i = j;
      if (closed && !isClose && (name === 'script' || name === 'style')) {
        var endTag = lower.indexOf('</' + name, i);
        var stop = endTag < 0 ? n : endTag;
        var inner = src.slice(i, stop);
        var tm = /\btype=["']?([^"'\s]+)/.exec(attrs), ty = tm ? tm[1] : '';
        if (name === 'style') out += hlCSS(inner);
        else if (/typescript|\/ts$/.test(ty)) out += hlJS(inner, 'typescript');
        else if (!ty || /javascript|ecmascript|module|babel|jsx/.test(ty)) out += hlJS(inner, 'javascript');
        else out += esc(inner);
        i = stop;
      }
    }
    return out;
  }

  function highlight(src, lang) {
    if (lang === 'html') return hlHTML(src);
    return hlJS(src, lang);
  }

  // ---------------------------------------------------------------- edição de texto
  function insertText(ta, text) {
    ta.focus();
    var ok = false;
    try { ok = text === '' ? document.execCommand('delete', false) : document.execCommand('insertText', false, text); } catch (e) { ok = false; }
    if (!ok) {
      ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
  // limites das linhas inteiras que a seleção toca
  function lineBlock(ta) {
    var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd;
    var ls = v.lastIndexOf('\n', s - 1) + 1;
    var le = (e > s && v.charAt(e - 1) === '\n') ? e - 1 : e;
    le = v.indexOf('\n', le); if (le < 0) le = v.length;
    return { v: v, s: s, e: e, ls: ls, le: le, text: v.slice(ls, le) };
  }
  function replaceBlock(ta, b, newText, firstDelta) {
    ta.setSelectionRange(b.ls, b.le);
    insertText(ta, newText);
    var ns = Math.max(b.ls, b.s + firstDelta);
    var ne = b.e + (newText.length - b.text.length);
    if (b.s === b.e) ne = ns;
    ta.setSelectionRange(ns, Math.max(ns, ne));
  }
  function indent(ta, out) {
    if (!out && ta.selectionStart === ta.selectionEnd) { insertText(ta, '  '); return; }
    var b = lineBlock(ta), lines = b.text.split('\n');
    var nl = lines.map(function (l) { return out ? l.replace(/^( {1,2}|\t)/, '') : (b.s === b.e || l.length ? '  ' + l : l); });
    replaceBlock(ta, b, nl.join('\n'), nl[0].length - lines[0].length);
  }
  function toggleComment(ta, lang) {
    var b = lineBlock(ta), lines = b.text.split('\n'), nl;
    var filled = lines.filter(function (l) { return /\S/.test(l); });
    if (!filled.length) return;
    if (lang === 'html') {
      var allC = filled.every(function (l) { return /^\s*<!--[\s\S]*-->\s*$/.test(l); });
      nl = lines.map(function (l) {
        if (!/\S/.test(l)) return l;
        return allC ? l.replace(/<!--\s?/, '').replace(/\s?-->(\s*)$/, '$1') : l.replace(/^(\s*)([\s\S]*)$/, '$1<!-- $2 -->');
      });
    } else {
      var allJ = filled.every(function (l) { return /^\s*\/\//.test(l); });
      var minInd = Math.min.apply(null, filled.map(function (l) { return l.match(/^\s*/)[0].length; }));
      nl = lines.map(function (l) {
        if (!/\S/.test(l)) return l;
        return allJ ? l.replace(/^(\s*)\/\/ ?/, '$1') : l.slice(0, minInd) + '// ' + l.slice(minInd);
      });
    }
    var txt = nl.join('\n');
    ta.setSelectionRange(b.ls, b.le);
    insertText(ta, txt);
    ta.setSelectionRange(b.ls, b.ls + txt.length);
  }
  var VOID_TAGS = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;
  function newline(ta, lang) {
    var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd;
    var ls = v.lastIndexOf('\n', s - 1) + 1;
    var before = v.slice(ls, s);
    var ind = before.match(/^[ \t]*/)[0];
    var trimmed = before.replace(/\s+$/, '');
    var prev = trimmed.slice(-1), next = v.charAt(e);
    var pairs = { '{': '}', '[': ']', '(': ')' };
    var opens = !!pairs[prev];
    var closesNext = opens && next === pairs[prev];
    if (!opens && lang === 'html') {
      var mt = /<([A-Za-z][\w:-]*)(?:\s[^<>]*)?>$/.exec(trimmed);
      if (mt && !VOID_TAGS.test(mt[1]) && !/\/>$/.test(trimmed)) { opens = true; closesNext = v.slice(e, e + 2) === '</'; }
    }
    if (opens && closesNext) {
      insertText(ta, '\n' + ind + '  \n' + ind);
      var pos = s + 1 + ind.length + 2;
      ta.setSelectionRange(pos, pos);
    } else if (opens) insertText(ta, '\n' + ind + '  ');
    else insertText(ta, '\n' + ind);
  }

  // ---------------------------------------------------------------- janela do editor
  function isDarkColor(css) {
    var m = String(css).match(/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/);
    if (!m) return false;
    return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) < 128;
  }

  window.codeeditor = function (id, p) {
    injectCSS();
    p = p || {};
    var el = document.getElementById(id);
    if (!el) return;
    el.style.position = 'relative';
    el.style.overflow = 'hidden';
    var win = el.closest('.win');
    var st = {
      id: id, title: p.titulo || (win && win.dataset.name) || 'Code', lang: normLang(p.lingua),
      runs: [], lastRun: null, live: false, timer: null, data: undefined, hasData: false,
      errLine: 0, lineCount: -1, raf: 0, statusTimer: null
    };
    CE.eds[id] = st;

    var langBtns = LANGS.map(function (L) {
      return '<button data-lang="' + L.k + '" title="Linguagem: ' + L.k + '">' + L.label + '</button>';
    }).join('');
    el.innerHTML =
      '<div class="ce-root">' +
        '<div class="ce-main">' +
          '<div class="ce-gutter"><div class="ce-gutter-in"></div></div>' +
          '<div class="ce-area">' +
            '<pre class="ce-hl" aria-hidden="true"></pre>' +
            '<textarea class="ce-ta" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" wrap="off"></textarea>' +
          '</div>' +
        '</div>' +
        '<div class="ce-bar">' +
          '<button data-act="run" title="Executa numa janela nova (Ctrl+Enter)">▶ Run</button>' +
          '<button data-act="same" title="Executa de novo na última janela de execução deste editor (Ctrl+Shift+Enter)">▶ Same Window</button>' +
          '<button data-act="live" title="Reexecuta na mesma janela quando você para de digitar"><span class="ce-dot"></span>Live</button>' +
          '<span class="ce-sep"></span>' +
          '<button data-act="load" title="Abrir arquivo do computador">Load</button>' +
          '<button data-act="save" title="Salvar como arquivo (Ctrl+S)">Save</button>' +
          '<span class="ce-sep"></span>' + langBtns +
          '<span class="ce-status"></span>' +
        '</div>' +
      '</div>';

    var root = el.querySelector('.ce-root');
    var ta = st.ta = el.querySelector('.ce-ta');
    var hl = st.hl = el.querySelector('.ce-hl');
    var gutIn = st.gutIn = el.querySelector('.ce-gutter-in');
    st.root = root;
    st.statusEl = el.querySelector('.ce-status');
    st.liveBtn = el.querySelector('[data-act="live"]');

    function render() {
      st.raf = 0;
      var dark = isDarkColor(getComputedStyle(root).backgroundColor);
      root.classList.toggle('ce-dark', dark);
      root.classList.toggle('ce-light', !dark);
      hl.innerHTML = highlight(ta.value, st.lang) + '\n';
      renderGutter(st);
      syncScroll();
    }
    st.render = function () { if (!st.raf) st.raf = requestAnimationFrame(render); };
    function syncScroll() {
      hl.scrollTop = ta.scrollTop;
      hl.scrollLeft = ta.scrollLeft;
      gutIn.style.transform = 'translateY(' + (-ta.scrollTop) + 'px)';
    }

    ta.addEventListener('input', function () {
      st.errLine = 0;
      st.render();
      if (st.live) scheduleLive(st);
    });
    ta.addEventListener('scroll', syncScroll);
    ta.addEventListener('focus', st.render);
    ['keyup', 'click', 'select'].forEach(function (ev) { ta.addEventListener(ev, function () { showCursor(st); }); });
    ta.addEventListener('keydown', function (e) {
      var mod = e.ctrlKey || e.metaKey, k = e.key;
      if (mod && k === 'Enter') { e.preventDefault(); execute(st, e.shiftKey); return; }
      if (mod && !e.shiftKey && !e.altKey && (k === 's' || k === 'S')) { e.preventDefault(); saveFile(st); return; }
      if (mod && (k === '/' || e.code === 'Slash')) { e.preventDefault(); toggleComment(ta, st.lang); return; }
      if (k === 'Tab' && !mod && !e.altKey) { e.preventDefault(); indent(ta, e.shiftKey); return; }
      if (k === 'Enter' && !mod && !e.altKey && !e.shiftKey && !e.isComposing) { e.preventDefault(); newline(ta, st.lang); return; }
    });

    el.querySelector('.ce-bar').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.lang) { setLang(st, b.dataset.lang); ta.focus(); return; }
      var a = b.dataset.act;
      if (a === 'run') execute(st, false);
      else if (a === 'same') execute(st, true);
      else if (a === 'live') toggleLive(st);
      else if (a === 'load') openFile(st);
      else if (a === 'save') saveFile(st);
    });

    // entrada e saída de dados do próprio editor
    if (typeof window.datain === 'function') {
      st.inApi = window.datain(id, {
        data: function (d, origem) {
          st.data = d; st.hasData = true;
          status(st, '↘ dado recebido' + (origem && origem.title ? ' de ' + origem.title : ''), 'ok');
          pushData(st);
        }
      });
    }
    if (typeof window.dataout === 'function') st.outApi = window.dataout(id, '$_DATAOUT');

    setLang(st, st.lang, true);
    if (typeof p.texto === 'string') setValue(st, p.texto);
    else if (p.loadcode) {
      status(st, 'carregando ' + p.loadcode + '…');
      fetch(p.loadcode).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      }).then(function (txt) {
        setValue(st, txt);
        status(st, '✓ carregado', 'ok');
      }).catch(function (err) { status(st, '✗ não consegui carregar: ' + err.message, 'err'); });
    }
    render();
    showCursor(st);
  };

  function renderGutter(st) {
    var n = st.ta.value.split('\n').length;
    if (n === st.lineCount && st.errLine === st.shownErr) return;
    st.lineCount = n; st.shownErr = st.errLine;
    var h = '';
    for (var i = 1; i <= n; i++) h += i === st.errLine ? '<div class="ce-errline">' + i + '</div>' : '<div>' + i + '</div>';
    st.gutIn.innerHTML = h;
  }
  function setValue(st, txt) {
    st.ta.value = txt;
    st.errLine = 0;
    st.render();
    if (st.live) scheduleLive(st);
  }
  function setLang(st, lang, silent) {
    st.lang = normLang(lang);
    [].forEach.call(st.root.querySelectorAll('[data-lang]'), function (b) { b.classList.toggle('on', b.dataset.lang === st.lang); });
    if (runsInCanvas(st.lang) && st.live) toggleLive(st);
    st.render();
    if (!silent) status(st, 'linguagem: ' + st.lang);
  }
  function status(st, msg, kind) {
    clearTimeout(st.statusTimer);
    st.statusEl.textContent = msg;
    st.statusEl.className = 'ce-status' + (kind ? ' ' + kind : '');
    st.statusTimer = setTimeout(function () { showCursor(st, true); }, kind === 'err' ? 8000 : 3500);
  }
  function showCursor(st, force) {
    if (!force && st.statusEl.className !== 'ce-status') return;
    clearTimeout(st.statusTimer);
    var v = st.ta.value, s = st.ta.selectionStart || 0;
    var before = v.slice(0, s), ln = before.split('\n').length, col = s - before.lastIndexOf('\n');
    st.statusEl.className = 'ce-status';
    st.statusEl.textContent = 'Ln ' + ln + ', Col ' + col + (st.live ? ' · Live ' + (window.codelivedelay / 1000) + 's' : '');
  }

  // ---------------------------------------------------------------- Live
  function toggleLive(st) {
    if (!st.live && runsInCanvas(st.lang)) { status(st, 'Live não roda nos modos Canvas e Astr (o código iria direto para o ambiente a cada pausa)', 'err'); return; }
    st.live = !st.live;
    clearTimeout(st.timer);
    st.liveBtn.classList.toggle('on', st.live);
    st.liveBtn.classList.remove('pending');
    if (st.live) execute(st, true);
    showCursor(st, true);
  }
  function scheduleLive(st) {
    clearTimeout(st.timer);
    st.liveBtn.classList.add('pending');
    st.timer = setTimeout(function () {
      st.liveBtn.classList.remove('pending');
      if (!document.getElementById(st.id)) { st.live = false; return; } // editor fechado
      execute(st, true, true);
    }, window.codelivedelay);
  }

  // ---------------------------------------------------------------- execução
  function aliveRun(r) { return r && r.bodyId && document.getElementById(r.bodyId) ? r : null; }

  function editorGeometry(st) {
    var el = document.getElementById(st.id), win = el && el.closest('.win');
    if (!win) return null;
    var src = win.classList.contains('maximized') && win._restore ? win._restore : win.style;
    return { x: parseFloat(src.left) || 0, y: parseFloat(src.top) || 0, w: parseFloat(src.width) || 600, h: parseFloat(src.height) || 400 };
  }

  function newRun(st) {
    var n = CE.runSeq + 1;
    while ((window.exist && (exist('Run ' + n) || exist('Output ' + n)))) n++;
    CE.runSeq = n;
    var r = { key: n, ed: st.id, title: 'Run ' + n, outTitle: 'Output ' + n, bodyId: null, consoleEl: null, doc: null };
    CE.runs[n] = r;
    var g = editorGeometry(st);
    var open = st.runs.filter(aliveRun).length;
    st.runs.push(r);
    if (g) {
      var rw = Math.max(320, Math.round(g.w * 0.9)), rh = Math.max(200, Math.round(g.h * 0.66));
      var oh = Math.max(110, g.h - rh - 26);
      var ox = Math.round(g.x + g.w + 56 + open * (rw + 56));
      window.rundoc(r.title, 'codeout', { key: n }, rw, rh, ox, g.y);
      window.run(r.outTitle, 'codeconsole', { key: n }, rw, oh, ox, g.y + rh + 26);
    } else {
      window.rundoc(r.title, 'codeout', { key: n });
      window.run(r.outTitle, 'codeconsole', { key: n });
    }
    if (window.connect) { connect(st.title, r.title); connect(r.title, r.outTitle); }
    return aliveRun(r);
  }

  // corpo da janela de execução (moldura "doc"), com o botão de recarregar na aba lateral
  window.codeout = function (id, p) {
    injectCSS();
    var r = CE.runs[p && p.key];
    var el = document.getElementById(id);
    if (!el || !r) return;
    el.classList.add('ce-run-body');
    el.style.position = 'relative';
    el.style.overflow = 'hidden';
    r.bodyId = id;
    var win = el.closest('.win'), tab = win && win.querySelector('.doc-tab');
    if (tab) {
      var b = document.createElement('button');
      b.className = 'win-max ce-reload';
      b.title = 'Recarregar (reinicia esta execução, sem trazer mudanças do editor)';
      b.textContent = '↻';
      b.addEventListener('click', function (e) { e.stopPropagation(); reload(r.key); });
      tab.appendChild(b);
      var c = document.createElement('button');
      c.className = 'win-max ce-recover';
      c.title = 'Recuperar o código: abre um editor novo com o código original desta execução';
      c.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4"/></svg>';
      c.addEventListener('click', function (e) { e.stopPropagation(); recover(r.key); });
      tab.appendChild(c);
    }
  };

  window.codeconsole = function (id, p) {
    injectCSS();
    var r = CE.runs[p && p.key];
    var el = document.getElementById(id);
    if (!el) return;
    el.style.position = 'relative';
    el.style.overflow = 'hidden';
    el.innerHTML = '<div class="ce-con-wrap"><div class="ce-con"></div><button class="ce-con-clear" title="Limpar o console">limpar</button></div>';
    var con = el.querySelector('.ce-con');
    el.querySelector('.ce-con-clear').addEventListener('click', function () { con.innerHTML = ''; });
    if (r) r.consoleEl = con;
  };

  function conLine(r, level, text) {
    var con = r && r.consoleEl;
    if (!con || !con.isConnected) return;
    var atBottom = con.scrollHeight - con.scrollTop - con.clientHeight < 30;
    var d = document.createElement('div');
    d.className = 'ce-l-' + level;
    d.textContent = text.length > 20000 ? text.slice(0, 20000) + ' …' : text;
    con.appendChild(d);
    while (con.childNodes.length > 1500) con.removeChild(con.firstChild);
    if (atBottom) con.scrollTop = con.scrollHeight;
  }

  function loadScript(url, ok, fail) {
    var s = document.createElement('script');
    s.src = url;
    s.onload = ok;
    s.onerror = function () { fail(new Error('não consegui carregar ' + url)); };
    document.head.appendChild(s);
  }
  var tsWaiting = null;
  function ensureTS(cb) {
    if (window.ts && window.ts.transpileModule) return cb(null);
    if (tsWaiting) { tsWaiting.push(cb); return; }
    tsWaiting = [cb];
    loadScript(window.CODE_LIBS.typescript, function () {
      var w = tsWaiting; tsWaiting = null;
      w.forEach(function (f) { f(window.ts ? null : new Error('TypeScript não ficou disponível')); });
    }, function (err) { var w = tsWaiting; tsWaiting = null; w.forEach(function (f) { f(err); }); });
  }

  function transpile(st, code, cb) {
    status(st, 'compilando TypeScript…');
    ensureTS(function (err) {
      if (err) return cb(err);
      var res;
      try {
        res = ts.transpileModule(code, {
          reportDiagnostics: true, fileName: 'codigo.ts',
          compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext, removeComments: false }
        });
      } catch (e) { return cb(e); }
      var diags = (res.diagnostics || []).map(function (d) {
        var msg = ts.flattenDiagnosticMessageText(d.messageText, '\n');
        var line = 0;
        if (d.file && typeof d.start === 'number') line = d.file.getLineAndCharacterOfPosition(d.start).line + 1;
        return { line: line, msg: msg };
      });
      cb(null, res.outputText, diags);
    });
  }

  // ---- o que roda no começo de cada execução, dentro do iframe ----
  // (vira uma única linha, para que a linha 1 do documento seja a linha 1 do seu código)
  function IFRAME_HEADER(K) {
    var P = parent.__ce;
    function fmt(a) {
      var seen = [];
      if (typeof a === 'string') return a;
      if (a === undefined) return 'undefined';
      if (typeof a === 'function') return 'ƒ ' + (a.name || 'anônima') + '()';
      if (typeof a === 'symbol' || typeof a === 'bigint') return String(a);
      if (a && typeof a.message === 'string' && typeof a.name === 'string' && 'stack' in a) return a.name + ': ' + a.message;
      if (a && a.nodeType === 1) return '<' + a.tagName.toLowerCase() + (a.id ? '#' + a.id : '') + '>';
      try {
        return JSON.stringify(a, function (k, v) {
          if (typeof v === 'object' && v !== null) { if (seen.indexOf(v) !== -1) return '[circular]'; seen.push(v); }
          if (typeof v === 'function') return 'ƒ';
          if (typeof v === 'bigint') return String(v);
          return v;
        }, 1).replace(/\n\s*/g, ' ');
      } catch (e) { return String(a); }
    }
    ['log', 'info', 'warn', 'error', 'debug'].forEach(function (l) {
      var orig = console[l];
      console[l] = function () {
        var args = [].slice.call(arguments);
        try { P.log(K, l, args.map(fmt).join(' ')); } catch (e) {}
        if (orig) orig.apply(console, args);
      };
    });
    window.onerror = function (msg, src, line, col) { try { P.err(K, String(msg), src, line, col); } catch (e) {} return false; };
    window.addEventListener('unhandledrejection', function (ev) {
      var r = ev.reason;
      try { P.err(K, 'Promise rejeitada: ' + (r && r.message ? r.message : fmt(r)), '', 0, 0); } catch (e) {}
    });
    var D;
    try { D = P.getData(K); D = (D === undefined) ? undefined : structuredClone(D); } catch (e) {}
    window.$_DATA = D;
    var cur, has = false, last;
    function send(v) { has = true; last = v; try { P.emit(K, v); } catch (e) { console.error(e); } }
    window.$_SEND = send;
    Object.defineProperty(window, '$_DATAOUT', { configurable: true, get: function () { return cur; }, set: function (v) { cur = v; send(v); } });
    function check() {
      var v;
      try { v = (0, eval)('typeof $_DATAOUT !== "undefined" ? $_DATAOUT : undefined'); } catch (e) { return; }
      if (v !== undefined && !(has && last === v)) send(v);
    }
    window.addEventListener('load', function () { check(); setInterval(check, 300); });
  }
  var HEADER_SRC = IFRAME_HEADER.toString().replace(/\s*\n\s*/g, ' ');

  // P5: canvas como bloco (sem a folga de linha que gera rolagem) e sem barras de rolagem; se o
  // canvas foi criado do tamanho da janela, ele passa a acompanhar o redimensionamento sozinho
  // (a menos que o seu código já defina windowResized)
  var P5_FIT = '<style>html,body{overflow:hidden;height:100%}canvas{display:block}</style>' +
    '<script>window.addEventListener("load",function(){setTimeout(function(){' +
    'if(typeof windowResized!=="function"&&typeof width==="number"&&Math.abs(width-windowWidth)<3&&Math.abs(height-windowHeight)<3){' +
    'window.windowResized=function(){resizeCanvas(windowWidth,windowHeight);};}},0);});<\/script>';

  // ---- marcadores: separam, no documento executado, o que veio do editor do que foi acrescentado ----
  // /*CE:INICIO lang=P5*/ ... /*CE:FIM*/  (ou <!--CE:INICIO lang=html--> ... <!--CE:FIM--> no HTML)
  // Além disso, o texto original exato do editor vai codificado (UTF-8 em base64) num bloco inerte no fim
  // do documento: <script type="text/plain" id="ce-source" data-lang="...">. É desse bloco que o código é
  // recuperado, porque nele nada foi alterado (o TypeScript, por exemplo, só roda depois de virar JS).
  var MK = { ini: 'CE:INICIO', fim: 'CE:FIM' };
  function b64enc(s) { var u = new TextEncoder().encode(s), b = ''; for (var i = 0; i < u.length; i += 0x8000) b += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(b); }
  function b64dec(b) { var bin = atob(b), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new TextDecoder().decode(u); }

  function buildDoc(lang, code, K, original) {
    var hdr = '<style>html,body{margin:0;padding:0}</style><script>(' + HEADER_SRC + ')(' + K + ');<\/script>';
    var safe = function (s) { return s.replace(/<\/script/gi, '<\\/script'); };
    var src = original === undefined ? code : original;
    var tail = '<script type="text/plain" id="ce-source" data-lang="' + lang + '">' + b64enc(src) + '<\/script>';
    if (lang === 'html') {
      var dt = /^\s*<!doctype[^>\n]*>/i.exec(code);
      var a = dt ? dt[0] : '', rest = dt ? code.slice(dt[0].length) : code;
      return a + hdr + '<!--' + MK.ini + ' lang=html-->' + rest + '<!--' + MK.fim + '-->' + tail;
    }
    var userScript = '<script>/*' + MK.ini + ' lang=' + lang + '*/' + safe(code) + '\n/*' + MK.fim + '*/<\/script>';
    if (lang === 'P5') {
      return hdr + '<script src="' + window.CODE_LIBS.p5 + '"><\/script>' +
        '<script>function resize(){ setup(); loop(); draw(); }<\/script>' + userScript + P5_FIT + tail;
    }
    return hdr + userScript + tail; // javascript e typescript (já transpilado)
  }

  // devolve {code, lang} a partir de um documento de execução (null se não reconhecer)
  function extractSource(doc) {
    if (!doc) return null;
    var m = /<script type="text\/plain" id="ce-source" data-lang="([^"]*)">([A-Za-z0-9+\/=]*)<\/script>/.exec(doc);
    if (m) { try { return { lang: m[1], code: b64dec(m[2]) }; } catch (e) {} }
    // sem o bloco codificado: usa os marcadores (no JS desfaz o escape de <\/script)
    var h = /<!--CE:INICIO lang=(\w+)-->([\s\S]*)<!--CE:FIM-->/.exec(doc);
    if (h) return { lang: h[1], code: (/^\s*<!doctype[^>\n]*>/i.exec(doc) || [''])[0] + h[2] };
    var j = /\/\*CE:INICIO lang=(\w+)\*\/([\s\S]*)\n\/\*CE:FIM\*\//.exec(doc);
    if (j) return { lang: j[1], code: j[2].replace(/<\\\/script/gi, '<' + '/script') };
    return null;
  }

  // abre um editor novo com o código original de uma janela de execução
  function recover(K) {
    var r = CE.runs[K];
    var body = r && document.getElementById(r.bodyId);
    var doc = r && (r.doc || (r.iframe && r.iframe.getAttribute('srcdoc')));
    var s = extractSource(doc);
    if (!s) { console.warn('recovercode: não encontrei o código original nessa janela.'); return null; }
    var win = body && body.closest('.win'), g = null;
    if (win) {
      var src = win.classList.contains('maximized') && win._restore ? win._restore : win.style;
      g = { x: parseFloat(src.left) || 0, y: parseFloat(src.top) || 0, w: parseFloat(src.width) || 600, h: parseFloat(src.height) || 400 };
    }
    var title = g ? window.code({ texto: s.code }, s.lang, g.w, g.h + 40, g.x - g.w - 56, g.y) : window.code({ texto: s.code }, s.lang);
    // se o editor que gerou essa execução já foi fechado, o novo editor "adota" a janela:
    // fica ligado a ela e o Same Window passa a rodar ali
    var old = CE.eds[r.ed];
    var oldAlive = old && document.getElementById(old.id);
    var nst = null;
    for (var id in CE.eds) if (CE.eds[id].title === title) nst = CE.eds[id];
    if (nst && !oldAlive) {
      r.ed = nst.id;
      nst.runs.push(r);
      nst.lastRun = r;
      if (window.connect) connect(title, r.title);
    } else if (nst && window.connect) {
      connect(r.title, title); // só para mostrar de onde o código veio
    }
    if (window.center) center(title);
    return title;
  }

  function loadFrame(r) {
    var body = document.getElementById(r.bodyId);
    if (!body) return false;
    body.innerHTML = '';
    var f = document.createElement('iframe');
    f.setAttribute('allow', 'camera; microphone; fullscreen; autoplay; clipboard-read; clipboard-write; midi; geolocation');
    f.srcdoc = r.doc; // iframe novo a cada execução: nada da execução anterior sobra (variáveis, timers, p5)
    body.appendChild(f);
    r.iframe = f;
    return true;
  }

  function execute(st, same, fromLive) {
    clearTimeout(st.timer);
    st.liveBtn.classList.remove('pending');
    var code = st.ta.value, lang = st.lang;
    st.errLine = 0; renderGutter(st);
    if (lang === 'canvas') { if (!fromLive) runCanvas(st, code); return; }
    if (lang === 'astr') { if (!fromLive) runAstr(st, code); return; }
    var go = function (err, js, diags) {
      if (err) { status(st, '✗ ' + err.message, 'err'); return; }
      var r = same ? aliveRun(st.lastRun) : null;
      var reused = !!r;
      if (!r) r = newRun(st);
      if (!r) { status(st, '✗ não consegui abrir a janela de execução', 'err'); return; }
      r.lang = lang;
      r.doc = buildDoc(lang, js, r.key, code);
      st.lastRun = r;
      if (reused && r.consoleEl) r.consoleEl.innerHTML = '';
      conLine(r, 'sys', '▶ ' + hhmmss() + (fromLive ? ' · live' : reused ? ' · mesma janela' : '') + ' · ' + lang);
      (diags || []).forEach(function (d) { conLine(r, 'error', (d.line ? 'Linha ' + d.line + ': ' : '') + d.msg); });
      if (diags && diags.length && diags[0].line) { st.errLine = diags[0].line; renderGutter(st); }
      loadFrame(r);
      if (!fromLive) status(st, (reused ? '▶ ' + r.title + ' atualizado' : '▶ ' + r.title), 'ok');
    };
    if (lang === 'typescript') transpile(st, code, go);
    else go(null, code, []);
  }

  // "canvas": roda direto no ambiente do Canvas Infinito (funções e var declaradas viram globais)
  // isolado = true (usado pelo "astr"): roda dentro de uma função, e nada do que o código declara vira global.
  // O código começa na mesma linha do "{", para que os números de linha dos erros continuem certos.
  function runCanvas(st, code, isolado) {
    var d;
    try { d = st.data === undefined ? undefined : structuredClone(st.data); } catch (e) { d = st.data; }
    window.$_DATA = d;
    window.$_SEND = function (v) { emitFrom(st, v); };
    try { delete window.$_DATAOUT; } catch (e) {}
    try {
      var saida = '(typeof $_DATAOUT !== "undefined") ? $_DATAOUT : undefined;';
      var res = isolado ? (0, eval)('(function () {' + code + '\n;return ' + saida + '\n})').call(window)
        : (0, eval)(code + '\n;' + saida);
      if (res !== undefined) emitFrom(st, res);
      status(st, '✓ executado no Canvas', 'ok');
    } catch (e) {
      var m = /<anonymous>:(\d+):\d+/.exec(e.stack || '');
      if (m) { st.errLine = +m[1]; renderGutter(st); }
      status(st, '✗ ' + e.name + ': ' + e.message + (m ? ' (linha ' + m[1] + ')' : ''), 'err');
      console.error(e);
    }
  }

  // "astr": como o "canvas", mas num escopo próprio, e antes garante o Asteroids Engine carregado
  // (o engine declara a global astrisalreadyloaded = true; enquanto ela não existir, ele não foi carregado)
  var astrWaiting = null;
  function ensureAstr(cb) {
    if (typeof window.astrisalreadyloaded !== 'undefined') return cb(null);
    if (astrWaiting) { astrWaiting.push(cb); return; } // já está carregando: espera a mesma carga
    astrWaiting = [cb];
    loadScript(window.CODE_LIBS.astr, function () {
      var w = astrWaiting; astrWaiting = null;
      var err = typeof window.astrisalreadyloaded === 'undefined' ? new Error('o Asteroids Engine carregou, mas não definiu astrisalreadyloaded') : null;
      w.forEach(function (f) { f(err); });
    }, function (err) { var w = astrWaiting; astrWaiting = null; w.forEach(function (f) { f(err); }); });
  }
  function runAstr(st, code) {
    if (typeof window.astrisalreadyloaded === 'undefined') status(st, 'carregando o Asteroids Engine…');
    ensureAstr(function (err) {
      if (err) { status(st, '✗ ' + err.message, 'err'); return; }
      runCanvas(st, code, true);
    });
  }

  function emitFrom(st, v) {
    if (!st || !st.outApi) return;
    if (st.outApi.send(v)) status(st, '↗ $_DATAOUT enviado', 'ok');
    else status(st, '✗ $_DATAOUT não pôde ser enviado (funções e elementos do DOM não passam)', 'err');
  }

  // novo dado na entrada: atualiza $_DATA nas execuções abertas deste editor
  function pushData(st) {
    var handled = false;
    st.runs.forEach(function (r) {
      if (!aliveRun(r) || !r.iframe) return;
      var w = r.iframe.contentWindow;
      if (!w) return;
      try {
        w.$_DATA = st.data === undefined ? undefined : w.structuredClone(st.data);
        if (typeof w.$_ONDATA === 'function') { w.$_ONDATA(w.$_DATA); handled = true; }
      } catch (e) { conLine(r, 'error', '$_ONDATA: ' + e.message); }
    });
    // sem $_ONDATA: no modo Live o código roda de novo para usar o dado novo
    if (!handled && st.live && !runsInCanvas(st.lang)) execute(st, true, true);
  }

  // ---- funções chamadas de dentro do iframe ----
  CE.getData = function (K) { var r = CE.runs[K], st = r && CE.eds[r.ed]; return st ? st.data : undefined; };
  CE.emit = function (K, v) { var r = CE.runs[K]; emitFrom(r && CE.eds[r.ed], v); };
  CE.log = function (K, level, text) { conLine(CE.runs[K], level === 'debug' ? 'log' : level, text); };
  CE.err = function (K, msg, src, line, col) {
    var r = CE.runs[K];
    if (!r) return;
    var inline = !src || /^about:(srcdoc|blank)/.test(src);
    var where = inline ? (line ? 'Linha ' + line + (col ? ':' + col : '') + (r.lang === 'typescript' ? ' (aprox., JS gerado)' : '') + ' — ' : '')
      : String(src).split('/').pop() + (line ? ':' + line : '') + ' — ';
    conLine(r, 'error', where + msg);
    var st = CE.eds[r.ed];
    if (st && inline && line && st.lastRun === r && r.lang !== 'typescript') {
      st.errLine = line; renderGutter(st);
      status(st, '✗ erro na linha ' + line, 'err');
    }
  };

  function reload(K) {
    var r = CE.runs[K];
    if (!r || !r.doc) return;
    if (loadFrame(r)) conLine(r, 'sys', '↻ ' + hhmmss() + ' · recarregado');
  }

  // ---------------------------------------------------------------- arquivos
  function openFile(st) {
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.html,.htm,.js,.mjs,.ts,.txt,.css,.json';
    inp.style.display = 'none';
    inp.addEventListener('change', function () {
      var f = inp.files && inp.files[0];
      inp.remove();
      if (!f) return;
      f.text().then(function (txt) {
        var lg = langFromFilename(f.name);
        if (lg && lg !== st.lang && !(st.lang === 'P5' || runsInCanvas(st.lang))) setLang(st, lg, true);
        setValue(st, txt);
        status(st, '✓ ' + f.name, 'ok');
      });
    });
    document.body.appendChild(inp);
    inp.click();
  }

  function saveFile(st) {
    var ext = LANGS.filter(function (L) { return L.k === st.lang; })[0].ext;
    var nome = prompt('Nome do arquivo', 'meu arquivo');
    if (nome === null) return;
    nome = (nome.trim() || 'meu arquivo').replace(/\.(html?|js|ts)$/i, '') + '.' + ext;
    var url = URL.createObjectURL(new Blob([st.ta.value], { type: 'text/plain;charset=utf-8' }));
    var a = document.createElement('a');
    a.href = url; a.download = nome; a.style.display = 'none';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    status(st, '✓ salvo como ' + nome, 'ok');
  }

  // ---------------------------------------------------------------- abrir um editor
  window.code = function (u, t, w, h, x, y, titulo) {
    var title;
    if (typeof titulo === 'string' && titulo.trim() !== '') {
      // título dado: usa como está; se já houver uma janela com esse nome, acrescenta " 2", " 3"...
      // (dois títulos iguais confundiriam connect, center, coderun e o registro de posição)
      var base = titulo.trim(), k = 1;
      title = base;
      while (window.exist && exist(title)) title = base + ' ' + (++k);
      if (title !== base) console.warn('code: já existe uma janela "' + base + '"; o editor novo se chama "' + title + '".');
    } else {
      var n = CE.edSeq + 1;
      while (window.exist && exist('Code ' + n)) n++;
      CE.edSeq = n;
      title = 'Code ' + n;
    }
    var params = { titulo: title, lingua: t };
    if (u && typeof u === 'object' && typeof u.texto === 'string') params.texto = u.texto; // uso interno: texto literal
    else if (typeof u === 'string' && u !== '') {
      if (/^\s*</.test(u) || u.indexOf('\n') !== -1) params.texto = u;
      else params.loadcode = u;
    }
    window.run(title, 'codeeditor', params, w, h, x, y);
    if (x === undefined && y === undefined && window.center) center(title);
    return title;
  };

  // ---- executar um editor pelo título da janela ----
  function editorByTitle(nome, fname) {
    var key = String(nome).trim().toLowerCase();
    for (var id in CE.eds) {
      var el = document.getElementById(id), win = el && el.closest('.win');
      if (win && String(win.dataset.name).trim().toLowerCase() === key) return CE.eds[id];
    }
    console.warn(fname + ': não há editor de código aberto com o título "' + nome + '".');
    return null;
  }
  // coderun("Code 1")          -> executa numa janela nova (como o botão Run)
  window.coderun = function (nome) {
    var st = editorByTitle(nome, 'coderun');
    if (!st) return false;
    execute(st, false);
    return true;
  };
  // samewindowcoderun("Code 1") -> executa na última janela de execução desse editor (como Same Window)
  window.samewindowcoderun = function (nome) {
    var st = editorByTitle(nome, 'samewindowcoderun');
    if (!st) return false;
    execute(st, true);
    return true;
  };

  // ---- nomes antigos, mantidos por compatibilidade ----
  window.runcode = function (id, same) { var st = CE.eds[id]; if (st) execute(st, !!same); };
  window.reloadcode = function (n) { reload(n); };
  // recovercode("Run 3") -> abre um editor com o código original dessa janela de execução
  window.recovercode = function (titulo) {
    var key = String(titulo).trim().toLowerCase();
    for (var k in CE.runs) if (CE.runs[k].title.toLowerCase() === key) return recover(k);
    console.warn('recovercode: não há janela de execução "' + titulo + '".');
    return null;
  };
  window.printconsole = function (n, msg) { conLine(CE.runs[n], 'log', String(msg)); };
})();


//
// -- BLOCO VISUAL: BTWFILTER ------------------------------------------------------------
//
// Versão visual da btwfilter() da DataT para o Canvas Infinito: recebe dados tabulares por
// datain, deixa escolher a coluna e a faixa de valores e envia as linhas da faixa por dataout.
//
// Uso:  vbtwfilter(titulo, col, fi, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "btwfilter 1", "btwfilter 2"...
//       col         coluna inicial; se não existir nos dados recebidos, vale a primeira
//       fi          filtro inicial, na sintaxe da btwfilter da DataT:
//                   "> 2000" (até 2000) · "2000 >" (a partir de 2000) · "1000 > 2000" (entre os dois)
//       w, h, x, y  tamanho e posição, como em rundoc()
//
//       Ex.:  vbtwfilter("Preços", "preco", "1000 > 2000", 460, 230, 100, 100)
//
// col e fi valem para a primeira tabela recebida; depois, vale o que estiver na janela.
//
// O nome tem um "v" (visual) porque a DataT declara btwfilter como const global: se as duas
// tivessem o mesmo nome, btwfilter() chamaria sempre a da DataT.
//
// Entrada:  array de objetos, todos com os mesmos elementos (colunas)
// Saída:    array com as linhas em que  mínimo <= linha[coluna] <= máximo  (limites inclusos,
//           como na DataT). Linhas sem número na coluna ficam de fora.
//           Envia ao receber dados, ao trocar de coluna e a cada mudança da seleção.
//
// Na seleção: arrastar o meio move, arrastar as bordas redimensiona, duplo clique seleciona tudo.
//
// O ícone </> na aba abre uma janela com a chamada equivalente da btwfilter original, por ex.
// btwfilter(arr, "preco", "1000 > 2000"), que acompanha as mudanças feitas aqui.
//
(function () {
  'use strict';

  var LARGURA = 460, ALTURA = 230; // tamanho inicial, quando nenhum é informado
  var seq = 0;

  var CSS =
    '.vbf{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:8px;overflow:hidden;' +
      'color:var(--text);font-size:12px;line-height:14px;user-select:none;-webkit-user-select:none}' +
    '.vbf [hidden]{display:none!important}' +
    '.vbf-col{flex:none;width:100%;height:26px;padding:0 6px;font:inherit;color:var(--text);background:var(--win-bg);' +
      'border:1px solid var(--text);border-radius:0}' +
    '.vbf-msg{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font-size:14px;color:var(--muted)}' +
    '.vbf-graf{flex:1;min-height:0;display:flex;flex-direction:column;gap:4px}' +
    '.vbf-faixa{position:relative;flex:1;min-height:16px;touch-action:none}' +
    '.vbf-faixa>svg{position:absolute;inset:0;width:100%;height:100%;border:1px solid var(--text);display:block}' +
    '.vbf-sel{position:absolute;top:0;height:100%;background:var(--muted);border:1px solid var(--text);pointer-events:none}' +
    '.vbf-nums{position:relative;flex:none;height:30px;font-variant-numeric:tabular-nums}' +
    '.vbf-nums span{position:absolute;white-space:nowrap}' +
    '.vbf-lo,.vbf-hi{top:0;left:0;font-weight:600}' +
    '.vbf-min,.vbf-max{top:16px;color:var(--muted)}.vbf-min{left:0}.vbf-max{right:0}' +
    '.doc-tab .vbf-abrir{display:flex;align-items:center;justify-content:center;padding:0}' +
    '.vbf-codigo{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:8px;border:0;outline:none;resize:none;' +
      'background:transparent;color:var(--text);font:13px/20px "Fira Code","JetBrains Mono",Menlo,Consolas,monospace}';

  function injetarCSS() {
    if (document.getElementById('vbf-css')) return;
    var s = document.createElement('style');
    s.id = 'vbf-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // número de verdade ou texto que é inteiramente um número ("12.5"); senão NaN
  function num(v) {
    if (typeof v === 'number') return isFinite(v) ? v : NaN;
    if (typeof v === 'string' && /^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*$/i.test(v)) return parseFloat(v);
    return NaN;
  }

  // colunas da tabela, ou null se as linhas não tiverem todas os mesmos elementos
  function colunas(d) {
    if (!Array.isArray(d) || !d.length) return null;
    var cols = null;
    for (var i = 0; i < d.length; i++) {
      var r = d[i];
      if (!r || typeof r !== 'object' || Array.isArray(r)) return null;
      var k = Object.keys(r);
      if (!cols) { if (!k.length) return null; cols = k; continue; }
      if (k.length !== cols.length) return null;
      for (var j = 0; j < cols.length; j++) if (!Object.prototype.hasOwnProperty.call(r, cols[j])) return null;
    }
    return cols;
  }

  function texto(v) { return String(Number(v.toPrecision(12))); }

  // número por extenso, sem expoente: a btwfilter original não entende "3e-7"
  function literal(v) { return v.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 20 }); }

  // lê o filtro com as mesmas expressões regulares da btwfilter original; null = sem limite desse lado
  function lerFiltro(fi) {
    var f = { lo: null, hi: null };
    if (fi === undefined || fi === null || fi === '') return f;
    fi = String(fi);
    var n = (fi.match(/\-{0,1}\d{1,20}\.{0,1}\d{0,20}/gi) || []).map(parseFloat);
    if (/\-{0,1}\d{1,20}\.{0,1}\d{0,20}.{0,2}\>.{0,2}\-{0,1}\d{1,20}\.{0,1}\d{0,20}/i.test(fi)) {
      f.lo = Math.min(n[0], n[1]); f.hi = Math.max(n[0], n[1]);
    }
    else if (/\-{0,1}\d{1,20}\.{0,1}\d{0,20}.{0,2}\>/i.test(fi)) f.lo = n[0];
    else if (/\>.{0,2}\-{0,1}\d{1,20}\.{0,1}\d{0,20}/i.test(fi)) f.hi = n[0];
    else console.warn('vbtwfilter: não entendi o filtro "' + fi + '". Use "> 2000", "2000 >" ou "1000 > 2000".');
    return f;
  }

  // janela do código: só um textarea, preenchido pelo bloco que a abriu
  window.appvbtwfiltercodigo = function (id, p) {
    injetarCSS();
    var el = document.getElementById(id), ta = document.createElement('textarea');
    el.style.position = 'relative';
    ta.className = 'vbf-codigo';
    ta.readOnly = true;
    ta.spellcheck = false;
    ta.setAttribute('aria-label', 'Código da btwfilter');
    ta.dataset.de = p.de;
    el.appendChild(ta);
  };

  window.appvbtwfilter = function (id, params) {
    params = params || {};
    var el = document.getElementById(id);
    var win = el.closest('.win');
    injetarCSS();
    el.style.position = 'relative';
    // linhas de 1px a 45 graus com 3px de intervalo entre elas (período de 4px)
    el.innerHTML =
      '<div class="vbf">' +
        '<select class="vbf-col" aria-label="Coluna" hidden></select>' +
        '<div class="vbf-msg">No Data</div>' +
        '<div class="vbf-graf" hidden>' +
          '<div class="vbf-faixa">' +
            '<svg aria-hidden="true"><defs><pattern id="' + id + '-pat" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
              '<rect width="1" height="4" style="fill:var(--text)"/></pattern></defs>' +
              '<rect width="100%" height="100%" fill="url(#' + id + '-pat)"/></svg>' +
            '<div class="vbf-sel"></div>' +
          '</div>' +
          '<div class="vbf-nums"><span class="vbf-lo"></span><span class="vbf-hi"></span><span class="vbf-min"></span><span class="vbf-max"></span></div>' +
        '</div>' +
      '</div>';
    var q = function (c) { return el.querySelector('.vbf-' + c); };
    var elCol = q('col'), elMsg = q('msg'), elGraf = q('graf'), elFaixa = q('faixa'), elSel = q('sel');

    var dados = [], origemAtual = null;
    var col = params.col === undefined || params.col === null ? null : String(params.col);
    var inicial = lerFiltro(params.fi), primeira = true;
    var nums = null;            // valores numéricos da coluna, um por linha; null = nada a filtrar
    var min = 0, max = 0, casas = 0;
    var lo = inicial.lo, hi = inicial.hi;   // limites escolhidos; null = acompanha o extremo dos dados
    var enviou = false;         // se a última saída enviada tinha linhas
    var arrasto = null, quadro = 0;

    function vlo() { return lo === null ? min : lo; }
    function vhi() { return hi === null ? max : hi; }

    // ---- saída ----
    function enviar() {
      if (quadro) { cancelAnimationFrame(quadro); quadro = 0; }
      if (!saida) return;
      if (!nums) { // sem dados válidos: esvazia quem já tinha recebido algo, para não ficar com dado velho
        if (enviou) { enviou = false; saida.send([]); }
        return;
      }
      var a = vlo(), b = vhi();
      enviou = true;
      saida.send(dados.filter(function (r, i) { return nums[i] >= a && nums[i] <= b; }));
    }
    // durante o arrasto, no máximo um envio por quadro de tela
    function agendar() { if (!quadro) quadro = requestAnimationFrame(function () { quadro = 0; enviar(); }); }

    // ---- desenho ----
    function mensagem(t) {
      elMsg.textContent = t || '';
      elMsg.hidden = !t;
      elGraf.hidden = !!t;
    }
    function posicoes() { // bordas da seleção em px, dentro da faixa
      var W = elFaixa.offsetWidth, amp = max - min;
      if (!amp) return { W: W, a: 0, b: W };
      return { W: W, a: clamp((vlo() - min) / amp, 0, 1) * W, b: clamp((vhi() - min) / amp, 0, 1) * W };
    }
    function desenhar() {
      if (!nums) return;
      var p = posicoes();
      if (!p.W) return;
      var larg = Math.max(2, p.b - p.a);
      elSel.style.left = clamp(p.a, 0, p.W - larg) + 'px';
      elSel.style.width = larg + 'px';
      q('min').textContent = texto(min);
      q('max').textContent = texto(max);
      var eLo = q('lo'), eHi = q('hi');
      eLo.textContent = texto(vlo());
      eHi.textContent = texto(vhi());
      // cada valor fica sob a sua borda; se os dois se encostarem, afastam-se
      var wa = eLo.offsetWidth, wb = eHi.offsetWidth, folga = 8;
      var xa = clamp(p.a - wa / 2, 0, p.W - wa), xb = clamp(p.b - wb / 2, 0, p.W - wb);
      if (xa + wa + folga > xb) {
        xa = clamp((xa + wa + xb - folga) / 2 - wa, 0, Math.max(0, p.W - wa - wb - folga));
        xb = xa + wa + folga;
      }
      eLo.style.transform = 'translateX(' + xa + 'px)';
      eHi.style.transform = 'translateX(' + xb + 'px)';
    }

    // ---- código equivalente, na sintaxe da btwfilter original ----
    var elCodigo = null;
    function codigo() {
      if (!nums) return '// ' + elMsg.textContent;
      var fi = lo === null && hi !== null ? '> ' + literal(hi)
        : lo !== null && hi === null ? literal(lo) + ' >'
        : literal(vlo()) + ' > ' + literal(vhi());
      return 'btwfilter(arr, ' + JSON.stringify(col) + ', ' + JSON.stringify(fi) + ')';
    }
    function atualizarCodigo() { if (elCodigo && elCodigo.isConnected) elCodigo.value = codigo(); }
    function abrirCodigo() {
      var nome = win.dataset.name, titulo = 'Código ' + nome;
      var achar = function () {
        return Array.prototype.find.call(document.querySelectorAll('.vbf-codigo'), function (t) { return t.dataset.de === nome; });
      };
      var maximizada = win.classList.contains('maximized');
      elCodigo = achar();
      var jaAberta = !!elCodigo;
      if (!jaAberta) {
        var g = maximizada && win._restore ? win._restore : win.style;
        var x = parseFloat(g.left), y = parseFloat(g.top), w = parseFloat(g.width), h = parseFloat(g.height);
        window.run(titulo, 'appvbtwfiltercodigo', { de: nome }, w, 110, x, y + h + 26); // logo abaixo do bloco
        elCodigo = achar();
        if (window.connect) window.connect(nome, titulo);
      }
      atualizarCodigo();
      if ((jaAberta || maximizada) && window.center) window.center(titulo);
    }
    var aba = win.querySelector('.doc-tab');
    if (aba) {
      var bt = document.createElement('button');
      bt.className = 'win-max vbf-abrir'; // win-max: mesmo estilo dos outros botões, e a aba não arrasta a partir dele
      bt.title = 'Mostrar o código: a chamada da btwfilter com os parâmetros atuais';
      bt.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4"/></svg>';
      bt.addEventListener('click', function (e) { e.stopPropagation(); abrirCodigo(); });
      aba.appendChild(bt);
    }

    // ---- dados e coluna ----
    function usarColuna() {
      var lista = dados.map(function (r) { return num(r[col]); });
      min = Infinity; max = -Infinity; casas = 0;
      lista.forEach(function (v) {
        if (isNaN(v)) return;
        if (v < min) min = v;
        if (v > max) max = v;
        while (casas < 10 && Number(v.toFixed(casas)) !== v) casas++;
      });
      nums = min <= max ? lista : null;
      arrasto = null;
      mensagem(nums ? '' : 'Wrong Data Format');
      desenhar();
      atualizarCodigo();
      enviar();
    }
    function semTabela(msg) {
      dados = []; nums = null; arrasto = null;
      elCol.hidden = true;
      mensagem(msg);
      atualizarCodigo();
      enviar();
    }
    function receber(d) {
      if (d === undefined || d === null || (Array.isArray(d) && !d.length)) return semTabela('No Data');
      var cols = colunas(d);
      if (!cols) return semTabela('Wrong Data Format');
      dados = d;
      // a coluna e a faixa escolhidas continuam valendo se a nova tabela ainda tiver essa coluna
      if (cols.indexOf(col) === -1) {
        col = cols[0];
        if (!primeira) lo = hi = null; // na primeira tabela, o filtro inicial (fi) continua valendo
      }
      primeira = false;
      elCol.textContent = '';
      cols.forEach(function (c) { elCol.add(new Option(c, c)); });
      elCol.value = col;
      elCol.hidden = false;
      usarColuna();
    }
    elCol.addEventListener('change', function () { col = elCol.value; lo = hi = null; usarColuna(); });

    // ---- arrastar e redimensionar a seleção ----
    function pxFaixa(e) { // x do ponteiro em px da faixa, descontando o zoom do canvas
      var r = elFaixa.getBoundingClientRect();
      return (e.clientX - r.left) * (elFaixa.offsetWidth / r.width);
    }
    function parte(e) { // o que está sob o ponteiro: borda esquerda, borda direita, meio ou nada
      if (!nums || min === max) return null;
      var x = pxFaixa(e), p = posicoes();
      var fora = e.pointerType === 'touch' ? 18 : 8, dentro = Math.min(fora, (p.b - p.a) / 4);
      if (x < p.a - fora || x > p.b + fora) return null;
      if (x <= p.a + dentro) return 'lo';
      if (x >= p.b - dentro) return 'hi';
      return 'meio';
    }
    // arredonda para um passo menor que 1px da faixa e nunca mais fino que os próprios dados
    function arred(v) {
      var c = Math.min(casas, -Math.floor(Math.log10((max - min) / elFaixa.offsetWidth)));
      var f = Math.pow(10, Math.abs(c));
      v = c < 0 ? Math.round(v / f) * f : Number(v.toFixed(c));
      return clamp(v, min, max);
    }
    function definir(a, b) {
      a = arred(a); b = arred(b);
      if (a > b) { var t = a; a = b; b = t; } // uma borda passou da outra
      a = a <= min ? null : a;
      b = b >= max ? null : b;
      if (a === lo && b === hi) return;
      lo = a; hi = b;
      desenhar();
      atualizarCodigo();
      agendar();
    }
    elFaixa.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || arrasto) return;
      var m = parte(e);
      if (!m) return;
      e.preventDefault();
      elFaixa.setPointerCapture(e.pointerId);
      arrasto = { id: e.pointerId, m: m, x: pxFaixa(e), a: clamp(vlo(), min, max), b: clamp(vhi(), min, max) };
    });
    elFaixa.addEventListener('pointermove', function (e) {
      if (!arrasto) {
        var m = parte(e);
        elFaixa.style.cursor = !m ? '' : m === 'meio' ? 'grab' : 'ew-resize';
        return;
      }
      if (e.pointerId !== arrasto.id) return;
      var d = (pxFaixa(e) - arrasto.x) / elFaixa.offsetWidth * (max - min);
      if (arrasto.m === 'lo') definir(clamp(arrasto.a + d, min, max), arrasto.b);
      else if (arrasto.m === 'hi') definir(arrasto.a, clamp(arrasto.b + d, min, max));
      else {
        elFaixa.style.cursor = 'grabbing';
        d = clamp(d, min - arrasto.a, max - arrasto.b); // a largura não muda ao encostar nos extremos
        definir(arrasto.a + d, arrasto.b + d);
      }
    });
    function soltar(e) {
      if (!arrasto || e.pointerId !== arrasto.id) return;
      arrasto = null;
      elFaixa.style.cursor = '';
      if (quadro) enviar();
    }
    elFaixa.addEventListener('pointerup', soltar);
    elFaixa.addEventListener('pointercancel', soltar);
    elFaixa.addEventListener('dblclick', function () { if (nums) definir(min, max); });

    new ResizeObserver(desenhar).observe(elFaixa);

    // ---- ligações com outras janelas ----
    var saida = window.dataout(id, 'btwfilter');
    var entrada = window.datain(id, {
      data: function (d, origem) { origemAtual = origem.title; receber(d); },
      disconnect: function (origem) {
        if (origem.title !== origemAtual) return;
        // se houver outra janela ligada, passa a usar o dado dela
        var resto = entrada.all(), t = Object.keys(resto).pop();
        origemAtual = t === undefined ? null : t;
        receber(t === undefined ? undefined : resto[t]);
      }
    });
  };

  window.vbtwfilter = function (titulo, col, fi, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'btwfilter ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata, connect e a janela do código
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vbtwfilter: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.rundoc(titulo, 'appvbtwfilter', { col: col, fi: fi }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre compacta, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minH = 140;
    return win;
  };
})();


//
// -- BLOCO VISUAL: EXPORT ---------------------------------------------------------------
//
// Versão visual das funções exportcsv() e exportjson() da DataT para o Canvas Infinito: recebe
// dados por datain, mostra o texto em CSV ou JSON e o baixa como arquivo. Não tem dataout.
//
// Uso:  vexport(titulo, formato, nome, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "export 1", "export 2"...
//       formato     "csv" (padrão) ou "json"
//       nome        nome inicial do arquivo; sem ele, o campo abre vazio e o arquivo sai como "data"
//       w, h, x, y  tamanho e posição, como em run()
//
//       Ex.:  vexport("Salvar preços", "json", "precos", 340, 180, 100, 100)
//
// Entrada:  array de objetos ou array de arrays (a primeira linha é o cabeçalho)
// Botões:   Text    abre uma janela com o texto gerado, que acompanha os dados e o formato
//           Export  baixa o arquivo; a extensão do formato é acrescentada se faltar no nome
//
// O ícone </> no cabeçalho abre uma janela com o código equivalente na DataT.
//
(function () {
  'use strict';

  var LARGURA = 340, ALTURA = 180; // tamanho inicial, quando nenhum é informado
  var seq = 0;

  var CSS =
    '.vex{position:absolute;inset:0;padding:8px;display:grid;grid-template-columns:minmax(0,1fr) 76px;' +
      'gap:8px;align-content:start;overflow:hidden;color:var(--text);font-size:12px}' +
    '.vex>select,.vex>input,.vex>button{width:100%;height:28px;margin:0;padding:0 6px;font:inherit;color:var(--text);' +
      'background:var(--win-bg);border:1px solid var(--text);border-radius:0}' +
    '.vex>hr{grid-column:1/-1;width:100%;height:0;margin:5px 0;border:0;border-top:1px solid var(--win-border)}' +
    '.vex>input::placeholder{color:var(--muted);opacity:1}' +
    '.vex>button{cursor:pointer}' +
    '.vex>button:hover:not(:disabled){background:var(--text);color:var(--win-bg)}' +
    '.vex>button:disabled{opacity:.4;cursor:default}' +
    '.vex-info{grid-column:1/-1;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    // o botão entra depois do de maximizar no DOM (o canvas procura o primeiro .win-max), mas aparece antes dele
    '.win-header-btns .vex-abrir{order:-1;display:flex;align-items:center;justify-content:center;padding:0}' +
    '.vex-texto{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:8px;border:0;outline:none;resize:none;' +
      'background:transparent;color:var(--text);font:13px/20px "Fira Code","JetBrains Mono",Menlo,Consolas,monospace}';

  function injetarCSS() {
    if (document.getElementById('vex-css')) return;
    var s = document.createElement('style');
    s.id = 'vex-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---- cópias de exportjson() e exportcsv() da DataT, para o bloco funcionar também sem ela ----
  var exportjson = function (dados, indentacao = 2) {
    if (dados.length === 0) return '[]';

    // Array de arrays: a primeira linha vira as chaves dos objetos
    if (Array.isArray(dados[0])) {
      const [cabecalho, ...linhas] = dados;
      const objetos = linhas.map(linha =>
        Object.fromEntries(cabecalho.map((chave, i) => [chave, linha[i] ?? null]))
      );
      return JSON.stringify(objetos, null, indentacao);
    }

    // Array de objetos (ou de valores simples): conversão direta
    return JSON.stringify(dados, null, indentacao);
  };

  var exportcsv = function (dados, separador = ',') {
    // Escapa um valor conforme a convenção CSV (RFC 4180)
    const escapar = (valor) => {
      if (valor === null || valor === undefined) return '';
      const texto = String(valor);
      // Se contém separador, aspas ou quebra de linha, envolve em aspas
      // e duplica as aspas internas
      if (texto.includes(separador) || texto.includes('"') || /[\r\n]/.test(texto)) {
        return `"${texto.replace(/"/g, '""')}"`;
      }
      return texto;
    };

    if (dados.length === 0) return '';

    // Caso 1: array de objetos → usa as chaves como cabeçalho
    if (typeof dados[0] === 'object' && !Array.isArray(dados[0])) {
      const cabecalho = Object.keys(dados[0]);
      const linhas = dados.map(obj =>
        cabecalho.map(chave => escapar(obj[chave])).join(separador)
      );
      return [cabecalho.map(escapar).join(separador), ...linhas].join('\n');
    }

    // Caso 2: array de arrays → cada subarray vira uma linha
    return dados.map(linha => linha.map(escapar).join(separador)).join('\n');
  };

  var FORMATOS = {
    csv: { gerar: exportcsv, tipo: 'text/csv;charset=utf-8', codigo: 'let datastring = exportcsv(arr);' },
    json: { gerar: exportjson, tipo: 'application/json', codigo: 'let datastring = exportjson(arr);' }
  };

  // as linhas são todas objetos ou todas arrays?
  function tabular(d) {
    if (!Array.isArray(d) || !d.length) return false;
    var arrays = Array.isArray(d[0]);
    return d.every(function (r) { return r !== null && typeof r === 'object' && Array.isArray(r) === arrays; });
  }

  // janela só com um textarea, preenchido pelo bloco que a abriu
  window.appvexporttexto = function (id, p) {
    injetarCSS();
    var el = document.getElementById(id), ta = document.createElement('textarea');
    el.style.position = 'relative';
    ta.className = 'vex-texto';
    ta.readOnly = true;
    ta.spellcheck = false;
    ta.wrap = 'off';
    ta.setAttribute('aria-label', p.tipo);
    ta.dataset.de = p.de;
    ta.dataset.tipo = p.tipo;
    el.appendChild(ta);
  };

  window.appvexport = function (id, params) {
    params = params || {};
    var el = document.getElementById(id), win = el.closest('.win');
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML =
      '<div class="vex">' +
        '<select class="vex-formato" aria-label="Formato"><option value="csv">CSV</option><option value="json">JSON</option></select>' +
        '<button type="button" class="vex-ver" title="Mostrar o texto gerado">Text</button>' +
        '<hr>' +
        '<input type="text" class="vex-nome" aria-label="Nome do arquivo" placeholder="filename" spellcheck="false" autocomplete="off">' +
        '<button type="button" class="vex-baixar" title="Baixar o arquivo">Export</button>' +
        '<div class="vex-info" role="status"></div>' +
      '</div>';
    var q = function (c) { return el.querySelector('.vex-' + c); };
    var elFormato = q('formato'), elNome = q('nome'), elInfo = q('info');
    var pedido = String(params.formato === undefined || params.formato === null ? 'csv' : params.formato).trim().toLowerCase();
    if (!FORMATOS[pedido]) console.warn('vexport: formato "' + params.formato + '" desconhecido. Use "csv" ou "json".');
    elFormato.value = FORMATOS[pedido] ? pedido : 'csv';
    elNome.value = params.nome === undefined || params.nome === null ? '' : String(params.nome);

    var dados = null;         // última tabela válida; null = nada a exportar
    var origemAtual = null, espera = 0;

    function formato() { return FORMATOS[elFormato.value]; }
    function situacao(msg) {
      elInfo.textContent = msg;
      q('ver').disabled = q('baixar').disabled = !dados;
    }
    function gerar() { // null se os dados não puderem ser convertidos (ex.: referências circulares)
      if (!dados) return null;
      try { return formato().gerar(dados); }
      catch (e) {
        console.warn('vexport: ' + e.message);
        dados = null;
        situacao('Wrong Data Format');
        return null;
      }
    }

    // ---- janelas de texto e de código ----
    function achar(tipo) {
      return Array.prototype.find.call(document.querySelectorAll('.vex-texto'), function (t) {
        return t.dataset.de === win.dataset.name && t.dataset.tipo === tipo;
      });
    }
    function atualizarTexto() {
      clearTimeout(espera); espera = 0;
      var ta = achar('Texto');
      if (ta) ta.value = gerar() || '';
    }
    // dados chegando em sequência (um filtro sendo arrastado): refaz o texto no máximo a cada 100 ms
    function agendarTexto() { if (!espera) espera = setTimeout(atualizarTexto, 100); }
    function atualizarCodigo() {
      var ta = achar('Código');
      if (ta) ta.value = formato().codigo;
    }
    function abrir(tipo) {
      var nome = win.dataset.name, titulo = tipo + ' ' + nome;
      if (!achar(tipo)) {
        var g = win.classList.contains('maximized') && win._restore ? win._restore : win.style;
        var x = parseFloat(g.left), y = parseFloat(g.top), w = parseFloat(g.width), h = parseFloat(g.height);
        if (tipo === 'Código') window.run(titulo, 'appvexporttexto', { de: nome, tipo: tipo }, w, 110, x, y + h + 26); // abaixo
        else window.run(titulo, 'appvexporttexto', { de: nome, tipo: tipo }, 440, 320, x + w + 56, y);                // à direita
        if (window.connect) window.connect(nome, titulo);
      }
      if (tipo === 'Código') atualizarCodigo(); else atualizarTexto();
      // traz para a vista se estiver fora da tela, atrás de outra janela ou sob o bloco maximizado
      var ta = achar(tipo), r = ta.getBoundingClientRect();
      var topo = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (window.center && (topo !== ta || r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight)) window.center(titulo);
    }

    var botoes = win.querySelector('.win-header-btns');
    if (botoes) {
      var bt = document.createElement('button');
      bt.className = 'win-max vex-abrir'; // win-max: mesmo estilo dos outros botões, e o cabeçalho não arrasta a partir dele
      bt.title = 'Mostrar o código: a chamada equivalente na DataT';
      bt.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4"/></svg>';
      bt.addEventListener('click', function (e) { e.stopPropagation(); abrir('Código'); });
      botoes.appendChild(bt);
    }

    // ---- arquivo ----
    function nomeArquivo() { // "precos" -> "precos.csv"; "precos.json" com CSV selecionado -> "precos.csv"
      return (elNome.value.trim().replace(/\.(csv|json)$/i, '') || 'data') + '.' + elFormato.value;
    }
    function baixar() {
      var texto = gerar();
      if (texto === null) return;
      var url = URL.createObjectURL(new Blob([texto], { type: formato().tipo }));
      var a = document.createElement('a');
      a.href = url; a.download = nomeArquivo(); a.style.display = 'none';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    }

    q('ver').addEventListener('click', function () { abrir('Texto'); });
    q('baixar').addEventListener('click', baixar);
    elFormato.addEventListener('change', function () { atualizarTexto(); atualizarCodigo(); });

    // ---- entrada ----
    function receber(d) {
      var vazio = d === undefined || d === null || (Array.isArray(d) && !d.length);
      dados = tabular(d) ? d : null;
      var n = dados ? dados.length - (Array.isArray(dados[0]) ? 1 : 0) : 0; // sem contar o cabeçalho
      situacao(dados ? n + (n === 1 ? ' linha' : ' linhas') : vazio ? 'No Data' : 'Wrong Data Format');
      agendarTexto();
    }
    situacao('No Data');
    var entrada = window.datain(id, {
      data: function (d, origem) { origemAtual = origem.title; receber(d); },
      disconnect: function (origem) {
        if (origem.title !== origemAtual) return;
        // se houver outra janela ligada, passa a usar o dado dela
        var resto = entrada.all(), t = Object.keys(resto).pop();
        origemAtual = t === undefined ? null : t;
        receber(t === undefined ? undefined : resto[t]);
      }
    });
  };

  window.vexport = function (titulo, formato, nome, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'export ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata, connect e as janelas de texto e código
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vexport: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.run(titulo, 'appvexport', { formato: formato, nome: nome }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre compacta, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 220; win._minH = 166;
    return win;
  };
})();

//
// -- BLOCO VISUAL: SELECT ---------------------------------------------------------------
//
// Versão visual de selecte(), selecta() e selectp() da DataT para o Canvas Infinito: recebe dados
// tabulares por datain, filtra as linhas pelo texto digitado e envia o resultado por dataout.
//
// Uso:  vselect(titulo, tipo, filtro, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "select 1", "select 2"...
//       tipo        "exclude" (padrão)  selecte(): linhas com TODAS as palavras
//                   "add"               selecta(): linhas com QUALQUER uma das palavras
//                   "regex"             selectp(): linhas que casam com a expressão regular
//       filtro      filtro inicial: palavras separadas por espaço ou, no regex, /padrão/i
//       w, h, x, y  tamanho e posição, como em run()
//
//       Ex.:  vselect("Só mesas", "add", "mesa banco", 340, 180, 100, 100)
//             vselect(null, "regex", /^cadeira/i)
//
// Entrada:  array de objetos. A busca olha todas as colunas.
// Saída:    array com as linhas selecionadas (todas, se o filtro estiver vazio). Envia ao receber
//           dados, ao trocar o tipo e quando o filtro muda (na pausa da digitação ou com Enter).
//
// Cada palavra é uma expressão regular, como na DataT: "." vale qualquer caractere, e para procurar
// "c++" escreve-se "c\+\+". Espaços sobrando são descartados, porque a DataT os leria como uma
// palavra vazia, que casa com tudo. No regex, um padrão sem barras recebe a opção "i", e as opções
// "g" e "y" são descartadas, porque fariam a busca pular linhas.
//
// O ícone </> no cabeçalho abre uma janela com a chamada equivalente na DataT.
//
(function () {
  'use strict';

  var LARGURA = 340, ALTURA = 180; // tamanho inicial, quando nenhum é informado
  var PAUSA = 200;                 // ms sem digitar antes de aplicar o filtro
  var seq = 0;

  var CSS =
    '.vsl{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:8px;overflow:hidden;color:var(--text);font-size:12px}' +
    '.vsl>select,.vsl>input{flex:none;width:100%;height:28px;margin:0;padding:0 6px;font:inherit;color:var(--text);' +
      'background:var(--win-bg);border:1px solid var(--text);border-radius:0}' +
    '.vsl>hr{flex:none;width:100%;height:0;margin:5px 0;border:0;border-top:1px solid var(--win-border)}' +
    '.vsl>input::placeholder{color:var(--muted);opacity:1}' +
    '.vsl-info{flex:none;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    // o botão entra depois do de maximizar no DOM (o canvas procura o primeiro .win-max), mas aparece antes dele
    '.win-header-btns .vsl-abrir{order:-1;display:flex;align-items:center;justify-content:center;padding:0}' +
    '.vsl-codigo{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:8px;border:0;outline:none;resize:none;' +
      'background:transparent;color:var(--text);font:13px/20px "Fira Code","JetBrains Mono",Menlo,Consolas,monospace}';

  function injetarCSS() {
    if (document.getElementById('vsl-css')) return;
    var s = document.createElement('style');
    s.id = 'vsl-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---- cópias das funções da DataT, para o bloco funcionar também sem ela ----
  const select = function (arr, fun, arr2) {
    let newarr = [];

    for (let i = 0; i < arr.length; i++) {
      fun(newarr, arr[i], arr2);
    }

    return newarr;
  };

  const patterncheck = function (n, arr, patt) {
    let mark = false;

    for (let k = 0; k < Object.keys(arr).length; k++) {
      if (patt.test(arr[Object.keys(arr)[k]])) {
        mark = true;
      }
    }

    if (mark) {
      n.push(arr);
    }
  };

  const selectp = function (oldarray, patt) {
    return select(oldarray, patterncheck, patt);
  };

  const multipatterncheck_add = function (n, arr, patt) {
    if (patt != "" || typeof patt != "undefined") {
      let mark = false;
      let multipatt = patt.split(" ");
      let regextrans = "";

      for (let m = 0; m < multipatt.length; m++) {
        for (let k = 0; k < Object.keys(arr).length; k++) {
          regextrans = new RegExp(multipatt[m], "i");
          if (regextrans.test(arr[Object.keys(arr)[k]])) {
            mark = true;
          }
        }
      }

      if (mark) {
        n.push(arr);
      }
    } else {
      n.push(arr);
    }
  };

  const selecta = function (oldarray, str) {
    return select(oldarray, multipatterncheck_add, str);
  };

  const multipatterncheck_exclude = function (n, arr, patt) {
    if (patt != "" || typeof patt != "undefined") {
      let multipatt = patt.split(" ");
      let regextrans = "";
      let allcheck = [];
      let mark = true;

      for (let i = 0; i < multipatt.length; i++) {
        allcheck[multipatt[i]] = false;
      }

      for (let k = 0; k < Object.keys(arr).length; k++) {
        for (let m = 0; m < multipatt.length; m++) {
          regextrans = new RegExp(multipatt[m], "i");
          if (regextrans.test(arr[Object.keys(arr)[k]])) {
            allcheck[multipatt[m]] = true;
          }
        }
      }

      for (let i = 0; i < multipatt.length; i++) {
        if (allcheck[multipatt[i]] == false) {
          mark = false;
        }
      }

      if (mark) {
        n.push(arr);
      }
    } else {
      n.push(arr);
    }
  };

  const selecte = function (oldarray, str) {
    return select(oldarray, multipatterncheck_exclude, str);
  };

  // preparar(texto) devolve o segundo argumento da função e como ele se escreve em código;
  // dá erro se houver uma expressão regular inválida
  function palavras(texto) {
    var t = texto.trim().replace(/\s+/g, ' ');
    t.split(' ').forEach(function (p) { new RegExp(p, 'i'); });
    return { valor: t, codigo: JSON.stringify(t) };
  }
  function regex(texto) {
    var t = texto.trim(), m = /^\/(.+)\/([dgimsuvy]*)$/.exec(t);
    var r = m ? new RegExp(m[1], m[2].replace(/[gy]/g, '')) : new RegExp(t, 'i');
    return { valor: r, codigo: String(r) };
  }
  var TIPOS = {
    exclude: { nome: 'selecte', filtrar: selecte, preparar: palavras, dica: 'all of these words' },
    add: { nome: 'selecta', filtrar: selecta, preparar: palavras, dica: 'any of these words' },
    regex: { nome: 'selectp', filtrar: selectp, preparar: regex, dica: '/pattern/i' }
  };
  function lerTipo(t, filtro) {
    if (t === undefined || t === null || t === '') return filtro instanceof RegExp ? 'regex' : 'exclude';
    t = String(t).trim().toLowerCase();
    for (var k in TIPOS) if (t === k || t === TIPOS[k].nome) return k;
    console.warn('vselect: tipo "' + t + '" desconhecido. Use "exclude", "add" ou "regex".');
    return 'exclude';
  }

  function tabular(d) {
    return Array.isArray(d) && d.length > 0 &&
      d.every(function (r) { return r !== null && typeof r === 'object' && !Array.isArray(r); });
  }

  // janela do código: só um textarea, preenchido pelo bloco que a abriu
  window.appvselectcodigo = function (id, p) {
    injetarCSS();
    var el = document.getElementById(id), ta = document.createElement('textarea');
    el.style.position = 'relative';
    ta.className = 'vsl-codigo';
    ta.readOnly = true;
    ta.spellcheck = false;
    ta.setAttribute('aria-label', 'Código');
    ta.dataset.de = p.de;
    el.appendChild(ta);
  };

  window.appvselect = function (id, params) {
    params = params || {};
    var el = document.getElementById(id), win = el.closest('.win');
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML =
      '<div class="vsl">' +
        '<select class="vsl-tipo" aria-label="Tipo de seleção"><option value="exclude">Exclude</option><option value="add">Add</option><option value="regex">Regex</option></select>' +
        '<hr>' +
        '<input type="text" class="vsl-filtro" aria-label="Filtro" spellcheck="false" autocomplete="off" autocapitalize="off">' +
        '<div class="vsl-info" role="status"></div>' +
      '</div>';
    var q = function (c) { return el.querySelector('.vsl-' + c); };
    var elTipo = q('tipo'), elFiltro = q('filtro'), elInfo = q('info');
    elTipo.value = lerTipo(params.tipo, params.filtro);
    elFiltro.value = params.filtro === undefined || params.filtro === null ? '' : String(params.filtro);

    var dados = null, aviso = 'No Data'; // aviso: o que mostrar quando não há tabela válida
    var origemAtual = null, espera = 0;
    var enviou = false;                  // se a última saída enviada tinha linhas

    function tipo() { return TIPOS[elTipo.value]; }
    function preparar() { try { return tipo().preparar(elFiltro.value); } catch (e) { return null; } }

    // ---- filtrar e enviar ----
    function enviar(linhas) {
      if (!saida || (!linhas && !enviou)) return;
      enviou = !!linhas;
      saida.send(linhas || []);
    }
    function aplicar(dadosNovos) {
      clearTimeout(espera); espera = 0;
      elFiltro.placeholder = tipo().dica;
      atualizarCodigo();
      var p = preparar();
      if (!dados) { elInfo.textContent = aviso; return enviar(null); }
      if (!p) {
        // filtro ainda incompleto (ex.: um parêntese aberto): mantém o último resultado enquanto se
        // digita; com dados novos, esvazia, para não deixar adiante linhas dos dados antigos
        elInfo.textContent = 'Invalid Pattern';
        if (dadosNovos) enviar(null);
        return;
      }
      var r = tipo().filtrar(dados, p.valor);
      elInfo.textContent = r.length + ' de ' + dados.length + (dados.length === 1 ? ' linha' : ' linhas');
      enviar(r);
    }
    elTipo.addEventListener('change', function () { aplicar(false); });
    elFiltro.addEventListener('input', function () {
      clearTimeout(espera);
      espera = setTimeout(function () { aplicar(false); }, PAUSA);
    });
    elFiltro.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) aplicar(false); });

    // ---- código equivalente ----
    function acharCodigo() {
      return Array.prototype.find.call(document.querySelectorAll('.vsl-codigo'), function (t) { return t.dataset.de === win.dataset.name; });
    }
    function atualizarCodigo() {
      var ta = acharCodigo();
      if (!ta) return;
      var p = preparar();
      ta.value = p ? tipo().nome + '(arr, ' + p.codigo + ')' : '// Invalid Pattern';
    }
    function abrirCodigo() {
      var nome = win.dataset.name, titulo = 'Código ' + nome;
      if (!acharCodigo()) {
        var g = win.classList.contains('maximized') && win._restore ? win._restore : win.style;
        var x = parseFloat(g.left), y = parseFloat(g.top), w = parseFloat(g.width), h = parseFloat(g.height);
        window.run(titulo, 'appvselectcodigo', { de: nome }, w, 110, x, y + h + 26); // logo abaixo do bloco
        if (window.connect) window.connect(nome, titulo);
      }
      atualizarCodigo();
      // traz para a vista se estiver fora da tela, atrás de outra janela ou sob o bloco maximizado
      var ta = acharCodigo(), r = ta.getBoundingClientRect();
      var topo = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (window.center && (topo !== ta || r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight)) window.center(titulo);
    }
    var botoes = win.querySelector('.win-header-btns');
    if (botoes) {
      var bt = document.createElement('button');
      bt.className = 'win-max vsl-abrir'; // win-max: mesmo estilo dos outros botões, e o cabeçalho não arrasta a partir dele
      bt.title = 'Mostrar o código: a chamada equivalente na DataT';
      bt.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4"/></svg>';
      bt.addEventListener('click', function (e) { e.stopPropagation(); abrirCodigo(); });
      botoes.appendChild(bt);
    }

    // ---- ligações com outras janelas ----
    function receber(d) {
      dados = tabular(d) ? d : null;
      aviso = d === undefined || d === null || (Array.isArray(d) && !d.length) ? 'No Data' : 'Wrong Data Format';
      aplicar(true);
    }
    var saida = window.dataout(id, 'select');
    var entrada = window.datain(id, {
      data: function (d, origem) { origemAtual = origem.title; receber(d); },
      disconnect: function (origem) {
        if (origem.title !== origemAtual) return;
        // se houver outra janela ligada, passa a usar o dado dela
        var resto = entrada.all(), t = Object.keys(resto).pop();
        origemAtual = t === undefined ? null : t;
        receber(t === undefined ? undefined : resto[t]);
      }
    });
    aplicar(false);
  };

  window.vselect = function (titulo, tipo, filtro, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'select ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata, connect e a janela do código
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vselect: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.run(titulo, 'appvselect', { tipo: tipo, filtro: filtro }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre compacta, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 180; win._minH = 166;
    return win;
  };
})();

//
// -- BLOCO VISUAL: MAP ------------------------------------------------------------------
//
// Bloco do Canvas Infinito que passa cada linha dos dados por um trecho de código: recebe um array
// por datain, roda um loop em que o miolo é escrito pelo usuário e envia o resultado por dataout.
//
// Uso:  vmap(titulo, codigo, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "map 1", "map 2"...
//       codigo      miolo inicial do loop, em texto; sem ele: dataout = datain;
//       w, h, x, y  tamanho e posição, como em rundoc()
//
//       Ex.:  vmap("Preço em dólar", "datain.usd = datain.preco / 5;\ndataout = datain;")
//
// No miolo:  datain       a linha atual
//            dataout      o que vai para a saída; começa vazio em cada linha, e "", null e
//                         undefined não entram (0 e false entram)
//            i            o índice da linha; fulldatain é o array inteiro
//            blockdataout o que já foi para a saída
//            continue;    pula a linha
//
// Para filtrar, basta "if (datain.preco > 1500) dataout = datain;": as outras linhas ficam de fora.
//
// Roda 1,5 s depois da última tecla, na hora com Ctrl+Enter e a cada dado recebido. Cada execução
// usa uma cópia nova dos dados, então alterar datain não se acumula. O código roda no próprio
// ambiente do canvas (enxerga a DataT e as suas funções); um loop infinito trava a página.
//
// Atalhos: Tab / Shift+Tab = indentar · Ctrl+/ = comentar · Ctrl+Enter = rodar já
// O ícone </> na aba mostra o código completo, pronto para o editor de código.
//
(function () {
  'use strict';

  var LARGURA = 460, ALTURA = 230; // tamanho inicial, quando nenhum é informado
  var PAUSA = 1500;                // ms sem digitar antes de rodar
  var PADRAO = '// EXAMPLE\ndataout = datain;';
  var seq = 0;

  var ANTES = [
    'let fulldatain = $_DATA;',
    'let datain = "";',
    'let blockdataout = [];',
    'let blockcounter = 0;',
    'let dataout = "";',
    '',
    'for (let i=0; i<fulldatain.length; i++) {',
    '  datain = fulldatain[i];',
    '  dataout = "";',
    '  // INÍCIO DO LOOP PROGRAMADO',
    ''
  ].join('\n');
  var DEPOIS = [
    '',
    '  // FIM DO LOOP PROGRAMADO',
    '  if (typeof dataout != "undefined" && dataout != null && dataout !== "") {',
    '    blockdataout[blockcounter] = dataout;',
    '    blockcounter++;',
    '  }',
    '}',
    '$_DATAOUT = blockdataout;'
  ].join('\n');
  function completo(miolo) { // recua o miolo, a não ser que haja texto entre crases, que o recuo alteraria
    return ANTES + (miolo.indexOf('`') === -1 ? miolo.replace(/^(?=.)/gm, '  ') : miolo) + DEPOIS;
  }

  var FONTE = '"Fira Code","JetBrains Mono","SF Mono",Menlo,Consolas,"Liberation Mono",monospace';
  var CSS =
    '.vmp{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:8px;overflow:hidden;background:var(--win-bg);color:var(--text);font-size:12px}' +
    '.vmp-area{position:relative;flex:1;min-height:0;border:1px solid var(--text);overflow:hidden}' +
    '.vmp-hl,.vmp-ta{position:absolute;inset:0;width:100%;height:100%;margin:0;border:0;padding:8px;font:13px/20px ' + FONTE + ';' +
      'tab-size:2;white-space:pre;letter-spacing:0;font-variant-ligatures:none;font-feature-settings:"liga" 0,"calt" 0}' +
    '.vmp-hl{overflow:hidden;pointer-events:none;padding-right:60px;padding-bottom:60px}' + // folga: acompanha a rolagem do textarea até o fim
    '.vmp-ta{overflow:auto;resize:none;outline:none;background:transparent;color:transparent;-webkit-text-fill-color:transparent;caret-color:var(--text)}' +
    '.vmp-ta::selection{background:color-mix(in srgb,var(--accent) 32%,transparent)}' +
    '.vmp-info{flex:none;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.vmp-info.erro{color:#e5484d}' +
    '.doc-tab .vmp-abrir{display:flex;align-items:center;justify-content:center;padding:0}' +
    '.vmp-codigo{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:8px;border:0;outline:none;resize:none;' +
      'background:transparent;color:var(--text);font:13px/20px ' + FONTE + '}' +
    // realce: as mesmas cores do editor de código
    '.vmp .h-dt{color:var(--accent);font-weight:700}.vmp .h-com{font-style:italic}' +
    '.vmp.escuro .h-kw{color:#c792ea}.vmp.escuro .h-str{color:#c3e88d}.vmp.escuro .h-num{color:#f78c6c}.vmp.escuro .h-com{color:#7a80a3}' +
    '.vmp.escuro .h-fn,.vmp.escuro .h-prop{color:#82aaff}.vmp.escuro .h-lit{color:#ff9cac}.vmp.escuro .h-bi{color:#ffcb6b}' +
    '.vmp.claro .h-kw{color:#8250df}.vmp.claro .h-str{color:#0a7f3f}.vmp.claro .h-num{color:#b35900}.vmp.claro .h-com{color:#8a8f98}' +
    '.vmp.claro .h-fn{color:#1f5fbf}.vmp.claro .h-prop{color:#005cc5}.vmp.claro .h-lit{color:#c4314b}.vmp.claro .h-bi{color:#9a6700}';

  function injetarCSS() {
    if (document.getElementById('vmp-css')) return;
    var s = document.createElement('style');
    s.id = 'vmp-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---- realce de sintaxe (o do editor de código, só com a parte de JavaScript) ----
  function conjunto(t) { var o = Object.create(null); t.split(' ').forEach(function (p) { o[p] = 1; }); return o; }
  var KW = conjunto('break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof let new of return static super switch throw try typeof var void while with yield async await');
  var LIT = conjunto('true false null undefined NaN Infinity this');
  var BI = conjunto('console window document Math JSON Array Object String Number Boolean Date RegExp Map Set Symbol Error parseInt parseFloat isNaN isFinite structuredClone Intl');
  var DT = conjunto('datain dataout fulldatain blockdataout blockcounter');
  var RE = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)|(0[xXbBoO][\da-fA-F_]+n?|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d+)?n?)|([A-Za-z_$\u00C0-\uFFFF][\w$\u00C0-\uFFFF]*)/g;
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function realcar(src) {
    var out = '', fim = 0, m;
    RE.lastIndex = 0;
    while ((m = RE.exec(src))) {
      out += esc(src.slice(fim, m.index));
      var t = m[0], c = '';
      if (m[1]) c = 'com';
      else if (m[2]) c = 'str';
      else if (m[3]) c = 'num';
      else {
        var j = RE.lastIndex; while (src.charCodeAt(j) === 32) j++;
        var k = m.index - 1; while (k >= 0 && src.charCodeAt(k) === 32) k--;
        if (src.charAt(k) === '.' && src.charAt(k - 1) !== '.') c = src.charAt(j) === '(' ? 'fn' : 'prop';
        else if (DT[t]) c = 'dt';
        else if (KW[t]) c = 'kw';
        else if (LIT[t]) c = 'lit';
        else if (BI[t]) c = 'bi';
        else if (src.charAt(j) === '(') c = 'fn';
      }
      out += c ? '<span class="h-' + c + '">' + esc(t) + '</span>' : esc(t);
      fim = RE.lastIndex;
    }
    return out + esc(src.slice(fim));
  }
  function fundoEscuro(el) {
    var m = /rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/.exec(getComputedStyle(el).backgroundColor);
    return !!m && 0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3] < 128;
  }

  // ---- teclas de edição (insertText mantém o desfazer do navegador) ----
  function inserir(ta, texto) {
    var ok = false;
    try { ok = document.execCommand(texto === '' ? 'delete' : 'insertText', false, texto); } catch (e) {}
    if (!ok) {
      ta.setRangeText(texto, ta.selectionStart, ta.selectionEnd, 'end');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
  function mudarLinhas(ta, fn) { // aplica fn às linhas inteiras que a seleção toca
    var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd;
    var a = v.lastIndexOf('\n', s - 1) + 1, b = v.indexOf('\n', e > s && v.charAt(e - 1) === '\n' ? e - 1 : e);
    if (b < 0) b = v.length;
    var velho = v.slice(a, b), novo = fn(velho.split('\n')).join('\n');
    if (novo === velho) return;
    ta.setSelectionRange(a, b);
    inserir(ta, novo);
    if (s === e) { var p = Math.max(a, s + novo.length - velho.length); ta.setSelectionRange(p, p); }
    else ta.setSelectionRange(a, a + novo.length);
  }
  function comentar(linhas) {
    var cheias = linhas.filter(function (l) { return /\S/.test(l); });
    var todas = cheias.every(function (l) { return /^\s*\/\//.test(l); });
    return linhas.map(function (l) {
      return !/\S/.test(l) ? l : todas ? l.replace(/^(\s*)\/\/ ?/, '$1') : l.replace(/^(\s*)/, '$1// ');
    });
  }
  function novaLinha(ta) {
    var v = ta.value, s = ta.selectionStart;
    var antes = v.slice(v.lastIndexOf('\n', s - 1) + 1, s), recuo = /^[ \t]*/.exec(antes)[0];
    var ult = antes.trimEnd().slice(-1), par = { '{': '}', '[': ']', '(': ')' }[ult];
    if (par && v.charAt(ta.selectionEnd) === par) {
      inserir(ta, '\n' + recuo + '  \n' + recuo);
      var p = s + recuo.length + 3;
      ta.setSelectionRange(p, p);
    } else inserir(ta, '\n' + recuo + (par ? '  ' : ''));
  }

  // ---- execução ----
  function compilar(miolo) {
    return new Function('$_DATA', 'let $_DATAOUT;\n' + completo(miolo) + '\nreturn $_DATAOUT;\n//# sourceURL=vmap-miolo.js');
  }
  function linhaDe(e) { var m = /vmap-miolo\.js:(\d+)/.exec(e && e.stack || ''); return m ? +m[1] : 0; }
  var antesDoMiolo = null; // quantas linhas vêm antes do miolo na função criada (varia entre navegadores)
  function linhaDoMiolo(e) {
    if (antesDoMiolo === null) {
      try { compilar('throw new Error();')([0]); } catch (x) { antesDoMiolo = linhaDe(x) - 1; }
    }
    return linhaDe(e) - antesDoMiolo;
  }
  function mensagem(e, miolo) {
    var n = linhaDoMiolo(e), total = miolo.split('\n').length;
    var t = e instanceof Error ? e.name + ': ' + e.message : String(e);
    return (n >= 1 && n <= total && !(e instanceof SyntaxError) ? 'Linha ' + n + ' — ' : '') + t;
  }

  // janela do código completo: só um textarea, preenchido pelo bloco que a abriu
  window.appvmapcodigo = function (id, p) {
    injetarCSS();
    var el = document.getElementById(id), ta = document.createElement('textarea');
    el.style.position = 'relative';
    ta.className = 'vmp-codigo';
    ta.readOnly = true;
    ta.spellcheck = false;
    ta.wrap = 'off';
    ta.setAttribute('aria-label', 'Código completo');
    ta.dataset.de = p.de;
    el.appendChild(ta);
  };

  window.appvmap = function (id, params) {
    params = params || {};
    var el = document.getElementById(id), win = el.closest('.win');
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML =
      '<div class="vmp">' +
        '<div class="vmp-area"><pre class="vmp-hl" aria-hidden="true"></pre>' +
          '<textarea class="vmp-ta" aria-label="Código do loop" wrap="off" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"></textarea></div>' +
        '<div class="vmp-info" role="status"></div>' +
      '</div>';
    var raiz = el.querySelector('.vmp'), hl = el.querySelector('.vmp-hl'), ta = el.querySelector('.vmp-ta'), elInfo = el.querySelector('.vmp-info');
    ta.value = params.codigo === undefined || params.codigo === null ? PADRAO : String(params.codigo);

    var miolo = ta.value;                // o código em vigor: só muda quando a digitação para
    var dados = null, aviso = 'No Data'; // aviso: o que mostrar quando não há dados válidos
    var origemAtual = null, espera = 0;
    var enviou = false;                  // se a última saída enviada veio de uma execução

    // ---- editor ----
    function rolar() { hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft; }
    function pintar() {
      var escuro = fundoEscuro(raiz);
      raiz.classList.toggle('escuro', escuro);
      raiz.classList.toggle('claro', !escuro);
      hl.innerHTML = realcar(ta.value) + '\n';
      rolar();
    }
    ta.addEventListener('scroll', rolar);
    ta.addEventListener('input', function () {
      pintar();
      clearTimeout(espera);
      espera = setTimeout(usarTexto, PAUSA);
    });
    ta.addEventListener('keydown', function (e) {
      var mod = e.ctrlKey || e.metaKey;
      if (e.isComposing) return;
      if (mod && e.key === 'Enter') { e.preventDefault(); usarTexto(); }
      else if (mod && (e.key === '/' || e.code === 'Slash')) { e.preventDefault(); mudarLinhas(ta, comentar); }
      else if (e.key === 'Tab' && !mod && !e.altKey) {
        e.preventDefault();
        if (e.shiftKey) mudarLinhas(ta, function (ls) { return ls.map(function (l) { return l.replace(/^( {1,2}|\t)/, ''); }); });
        else if (ta.selectionStart === ta.selectionEnd) inserir(ta, '  ');
        else mudarLinhas(ta, function (ls) { return ls.map(function (l) { return l && '  ' + l; }); });
      }
      else if (e.key === 'Enter' && !mod && !e.altKey && !e.shiftKey) { e.preventDefault(); novaLinha(ta); }
    });
    // o tema do canvas mudou: refaz o realce com as cores do tema novo
    new MutationObserver(function (_, obs) { if (el.isConnected) pintar(); else obs.disconnect(); })
      .observe(document.documentElement, { attributes: true });

    // ---- rodar e enviar ----
    function info(t, erro) { elInfo.textContent = elInfo.title = t; elInfo.classList.toggle('erro', !!erro); }
    function esvaziar() { if (enviou) { enviou = false; saida.send([]); } }
    function usarTexto() {
      clearTimeout(espera); espera = 0;
      miolo = ta.value;
      atualizarCodigo();
      rodar(false);
    }
    function rodar(dadosNovos) {
      var r;
      try {
        var fn = compilar(miolo);
        if (!dados) { info(aviso); esvaziar(); return; }
        r = fn(structuredClone(dados)) || [];
      } catch (e) {
        // código com erro: mantém o último resultado enquanto se digita; com dados novos, esvazia,
        // para não deixar adiante o resultado dos dados antigos
        info(mensagem(e, miolo), true);
        if (dadosNovos) esvaziar();
        return;
      }
      if (saida.send(r) === false) { info('dataout não pode conter funções nem elementos do DOM', true); if (dadosNovos) esvaziar(); return; }
      enviou = true;
      info(dados.length + ' → ' + r.length + (r.length === 1 ? ' linha' : ' linhas'));
    }

    // ---- código completo ----
    function acharCodigo() {
      return Array.prototype.find.call(document.querySelectorAll('.vmp-codigo'), function (t) { return t.dataset.de === win.dataset.name; });
    }
    function atualizarCodigo() { var t = acharCodigo(); if (t) t.value = completo(miolo); }
    function abrirCodigo() {
      var nome = win.dataset.name, titulo = 'Código ' + nome;
      if (!acharCodigo()) {
        var g = win.classList.contains('maximized') && win._restore ? win._restore : win.style;
        var x = parseFloat(g.left), y = parseFloat(g.top), w = parseFloat(g.width), h = parseFloat(g.height);
        window.run(titulo, 'appvmapcodigo', { de: nome }, Math.max(w, 620), 470, x, y + h + 26); // logo abaixo do bloco
        if (window.connect) window.connect(nome, titulo);
      }
      atualizarCodigo();
      // traz para a vista se estiver fora da tela, atrás de outra janela ou sob o bloco maximizado
      var t = acharCodigo(), r = t.getBoundingClientRect();
      var topo = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (window.center && (topo !== t || r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight)) window.center(titulo);
    }
    var aba = win.querySelector('.doc-tab');
    if (aba) {
      var bt = document.createElement('button');
      bt.className = 'win-max vmp-abrir'; // win-max: mesmo estilo dos outros botões, e a aba não arrasta a partir dele
      bt.title = 'Mostrar o código completo, com o loop';
      bt.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4"/></svg>';
      bt.addEventListener('click', function (e) { e.stopPropagation(); abrirCodigo(); });
      aba.appendChild(bt);
    }

    // ---- ligações com outras janelas ----
    function receber(d) {
      dados = Array.isArray(d) && d.length ? d : null;
      aviso = d === undefined || d === null || Array.isArray(d) ? 'No Data' : 'Wrong Data Format';
      rodar(true);
    }
    var saida = window.dataout(id, 'map');
    var entrada = window.datain(id, {
      data: function (d, origem) { origemAtual = origem.title; receber(d); },
      disconnect: function (origem) {
        if (origem.title !== origemAtual) return;
        // se houver outra janela ligada, passa a usar o dado dela
        var resto = entrada.all(), t = Object.keys(resto).pop();
        origemAtual = t === undefined ? null : t;
        receber(t === undefined ? undefined : resto[t]);
      }
    });
    pintar();
    rodar(false);
  };

  window.vmap = function (titulo, codigo, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'map ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata, connect e a janela do código
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vmap: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.rundoc(titulo, 'appvmap', { codigo: codigo }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre compacta, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 200; win._minH = 130;
    return win;
  };
})();

//
// -- BLOCO VISUAL: BFILTER --------------------------------------------------------------
//
// Versão visual da bfilter() da DataT para o Canvas Infinito: recebe dados tabulares por datain,
// elimina as linhas sem dado na coluna escolhida e envia as demais por dataout.
//
// Uso:  vbfilter(titulo, col, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "bfilter 1", "bfilter 2"...
//       col         coluna inicial; se não existir nos dados recebidos, vale a primeira
//       w, h, x, y  tamanho e posição, como em run()
//
//       Ex.:  vbfilter("Com cor", "cor", 340, 120, 100, 100)
//
// Entrada:  array de objetos. As linhas não precisam ter todas os mesmos elementos: o select lista
//           as colunas encontradas em qualquer uma, e elemento ausente conta como sem dado.
// Saída:    array com as linhas que têm dado na coluna. Envia ao receber dados e ao trocar de coluna.
//
// Conta como sem dado: "", null e undefined. Os valores 0 e false são dados e ficam. Isso depende da
// comparação !== "" na bfilter; versões da DataT com != "" eliminam também 0 e false.
//
// O ícone </> no cabeçalho abre uma janela com a chamada equivalente na DataT.
//
(function () {
  'use strict';

  var LARGURA = 340, ALTURA = 120; // tamanho inicial, quando nenhum é informado
  var seq = 0;

  var CSS =
    '.vbl{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:8px;overflow:hidden;color:var(--text);font-size:12px}' +
    '.vbl>select{flex:none;width:100%;height:28px;margin:0;padding:0 6px;font:inherit;color:var(--text);' +
      'background:var(--win-bg);border:1px solid var(--text);border-radius:0}' +
    '.vbl>select:disabled{opacity:.4}' +
    '.vbl-info{flex:none;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    // o botão entra depois do de maximizar no DOM (o canvas procura o primeiro .win-max), mas aparece antes dele
    '.win-header-btns .vbl-abrir{order:-1;display:flex;align-items:center;justify-content:center;padding:0}' +
    '.vbl-codigo{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:8px;border:0;outline:none;resize:none;' +
      'background:transparent;color:var(--text);font:13px/20px "Fira Code","JetBrains Mono",Menlo,Consolas,monospace}';

  function injetarCSS() {
    if (document.getElementById('vbl-css')) return;
    var s = document.createElement('style');
    s.id = 'vbl-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---- cópia da bfilter() da DataT, para o bloco funcionar também sem ela ----
  const bfilter = function (arr, crit) {
    let newarr = [];
    let c = 0;
    for (let k = 0; k < arr.length; k++) {
      if (arr[k][crit] !== "" && arr[k][crit] != undefined) {
        newarr[c] = {};
        newarr[c] = arr[k];
        c++;
      }
    }
    return newarr;
  };

  // colunas encontradas em qualquer linha, ou null se não for um array de objetos
  function colunas(d) {
    if (!Array.isArray(d)) return null;
    var achadas = new Set();
    for (var i = 0; i < d.length; i++) {
      var r = d[i];
      if (r === null || typeof r !== 'object' || Array.isArray(r)) return null;
      for (var k of Object.keys(r)) achadas.add(k);
    }
    return achadas.size ? Array.from(achadas) : null;
  }

  // janela do código: só um textarea, preenchido pelo bloco que a abriu
  window.appvbfiltercodigo = function (id, p) {
    injetarCSS();
    var el = document.getElementById(id), ta = document.createElement('textarea');
    el.style.position = 'relative';
    ta.className = 'vbl-codigo';
    ta.readOnly = true;
    ta.spellcheck = false;
    ta.setAttribute('aria-label', 'Código');
    ta.dataset.de = p.de;
    el.appendChild(ta);
  };

  window.appvbfilter = function (id, params) {
    params = params || {};
    var el = document.getElementById(id), win = el.closest('.win');
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML = '<div class="vbl"><select class="vbl-col" aria-label="Coluna" disabled></select><div class="vbl-info" role="status">No Data</div></div>';
    var elCol = el.querySelector('.vbl-col'), elInfo = el.querySelector('.vbl-info');

    var dados = null; // última tabela válida
    var col = params.col === undefined || params.col === null ? null : String(params.col);
    var origemAtual = null;
    var enviou = false; // se a última saída enviada veio de uma tabela válida

    // ---- filtrar e enviar ----
    function aplicar() {
      var r = bfilter(dados, col);
      elInfo.textContent = r.length + ' de ' + dados.length + (dados.length === 1 ? ' linha' : ' linhas');
      atualizarCodigo();
      enviou = true;
      saida.send(r);
    }
    function semTabela(msg) {
      dados = null;
      elCol.textContent = '';
      elCol.disabled = true;
      elInfo.textContent = msg;
      atualizarCodigo();
      if (enviou) { enviou = false; saida.send([]); } // não deixa adiante o resultado dos dados antigos
    }
    function receber(d) {
      if (d === undefined || d === null || (Array.isArray(d) && !d.length)) return semTabela('No Data');
      var cols = colunas(d);
      if (!cols) return semTabela('Wrong Data Format');
      dados = d;
      if (cols.indexOf(col) === -1) col = cols[0]; // a coluna escolhida continua valendo se ainda existir
      elCol.textContent = '';
      cols.forEach(function (c) { elCol.add(new Option(c, c)); });
      elCol.value = col;
      elCol.disabled = false;
      aplicar();
    }
    elCol.addEventListener('change', function () { col = elCol.value; aplicar(); });

    // ---- código equivalente ----
    function acharCodigo() {
      return Array.prototype.find.call(document.querySelectorAll('.vbl-codigo'), function (t) { return t.dataset.de === win.dataset.name; });
    }
    function atualizarCodigo() {
      var ta = acharCodigo();
      if (ta) ta.value = dados ? 'bfilter(arr, ' + JSON.stringify(col) + ')' : '// ' + elInfo.textContent;
    }
    function abrirCodigo() {
      var nome = win.dataset.name, titulo = 'Código ' + nome;
      if (!acharCodigo()) {
        var g = win.classList.contains('maximized') && win._restore ? win._restore : win.style;
        var x = parseFloat(g.left), y = parseFloat(g.top), w = parseFloat(g.width), h = parseFloat(g.height);
        window.run(titulo, 'appvbfiltercodigo', { de: nome }, w, 110, x, y + h + 26); // logo abaixo do bloco
        if (window.connect) window.connect(nome, titulo);
      }
      atualizarCodigo();
      // traz para a vista se estiver fora da tela, atrás de outra janela ou sob o bloco maximizado
      var ta = acharCodigo(), r = ta.getBoundingClientRect();
      var topo = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (window.center && (topo !== ta || r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight)) window.center(titulo);
    }
    var botoes = win.querySelector('.win-header-btns');
    if (botoes) {
      var bt = document.createElement('button');
      bt.className = 'win-max vbl-abrir'; // win-max: mesmo estilo dos outros botões, e o cabeçalho não arrasta a partir dele
      bt.title = 'Mostrar o código: a chamada equivalente na DataT';
      bt.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4"/></svg>';
      bt.addEventListener('click', function (e) { e.stopPropagation(); abrirCodigo(); });
      botoes.appendChild(bt);
    }

    // ---- ligações com outras janelas ----
    var saida = window.dataout(id, 'bfilter');
    var entrada = window.datain(id, {
      data: function (d, origem) { origemAtual = origem.title; receber(d); },
      disconnect: function (origem) {
        if (origem.title !== origemAtual) return;
        // se houver outra janela ligada, passa a usar o dado dela
        var resto = entrada.all(), t = Object.keys(resto).pop();
        origemAtual = t === undefined ? null : t;
        receber(t === undefined ? undefined : resto[t]);
      }
    });
  };

  window.vbfilter = function (titulo, col, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'bfilter ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata, connect e a janela do código
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vbfilter: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.run(titulo, 'appvbfilter', { col: col }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre compacta, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 180; win._minH = 110;
    return win;
  };
})();

//
// -- BLOCO VISUAL: CFILTER --------------------------------------------------------------
//
// Versão visual da cfilter() da DataT para o Canvas Infinito: recebe dados tabulares por datain,
// mantém as linhas em que a coluna escolhida contém o texto (ou casa com a expressão regular) e
// as envia por dataout.
//
// Uso:  vcfilter(titulo, col, filtro, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "cfilter 1", "cfilter 2"...
//       col         coluna inicial; se não existir nos dados recebidos, vale a primeira
//       filtro      filtro inicial: texto ou expressão regular
//       w, h, x, y  tamanho e posição, como em run()
//
//       Ex.:  vcfilter("Aprovados", "status", "(.*)ok", 340, 180, 100, 100)
//             vcfilter(null, "produto", /^mesa/i)
//
// Entrada:  array de objetos. As linhas não precisam ter todas os mesmos elementos: o select lista
//           as colunas encontradas em qualquer uma.
// Saída:    array com as linhas selecionadas. Envia ao receber dados, ao trocar de coluna e quando o
//           filtro muda (na pausa da digitação ou com Enter).
//
// O texto é sempre lido como expressão regular, sem diferenciar maiúsculas, como na cfilter: "."
// vale qualquer caractere, e para procurar "c++" escreve-se "c\+\+". Também pode ser digitado entre
// barras, /^mesa/; as opções depois da barra são ignoradas, porque a cfilter sempre usa só "i".
//
// Linhas sem dado na coluna ("", null e undefined) ficam sempre de fora, mesmo com o filtro vazio.
// Os valores 0 e false são dados. Isso depende da comparação !== "" na cfilter; versões da DataT com
// != "" eliminam também 0 e false.
//
// O ícone </> no cabeçalho abre uma janela com a chamada equivalente na DataT.
//
(function () {
  'use strict';

  var LARGURA = 340, ALTURA = 180; // tamanho inicial, quando nenhum é informado
  var PAUSA = 200;                 // ms sem digitar antes de aplicar o filtro
  var seq = 0;

  var CSS =
    '.vcf{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:8px;overflow:hidden;color:var(--text);font-size:12px}' +
    '.vcf>select,.vcf>input{flex:none;width:100%;height:28px;margin:0;padding:0 6px;font:inherit;color:var(--text);' +
      'background:var(--win-bg);border:1px solid var(--text);border-radius:0}' +
    '.vcf>select:disabled{opacity:.4}' +
    '.vcf>input::placeholder{color:var(--muted);opacity:1}' +
    '.vcf>hr{flex:none;width:100%;height:0;margin:5px 0;border:0;border-top:1px solid var(--win-border)}' +
    '.vcf-info{flex:none;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    // o botão entra depois do de maximizar no DOM (o canvas procura o primeiro .win-max), mas aparece antes dele
    '.win-header-btns .vcf-abrir{order:-1;display:flex;align-items:center;justify-content:center;padding:0}' +
    '.vcf-codigo{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:8px;border:0;outline:none;resize:none;' +
      'background:transparent;color:var(--text);font:13px/20px "Fira Code","JetBrains Mono",Menlo,Consolas,monospace}';

  function injetarCSS() {
    if (document.getElementById('vcf-css')) return;
    var s = document.createElement('style');
    s.id = 'vcf-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---- cópia da cfilter() da DataT, para o bloco funcionar também sem ela ----
  const cfilter = function (arr, crit, regex) {
    let newarr = [];

    let patt = new RegExp(regex, "i");

    let c = 0;
    for (let k = 0; k < arr.length; k++) {
      if (
        arr[k][crit] !== "" &&
        arr[k][crit] != undefined &&
        patt.test(arr[k][crit])
      ) {
        newarr[c] = {};
        newarr[c] = arr[k];
        c++;
      }
    }
    return newarr;
  };

  // o filtro digitado e como ele se escreve em código; null se a expressão regular for inválida
  function lerFiltro(texto) {
    var m = /^\s*\/(.+)\/[a-z]*\s*$/.exec(texto);
    try {
      var r = new RegExp(m ? m[1] : texto, 'i');
      return { valor: m ? m[1] : texto, codigo: m ? String(r) : JSON.stringify(texto) };
    } catch (e) { return null; }
  }

  // colunas encontradas em qualquer linha, ou null se não for um array de objetos
  function colunas(d) {
    if (!Array.isArray(d)) return null;
    var achadas = new Set();
    for (var i = 0; i < d.length; i++) {
      var r = d[i];
      if (r === null || typeof r !== 'object' || Array.isArray(r)) return null;
      for (var k of Object.keys(r)) achadas.add(k);
    }
    return achadas.size ? Array.from(achadas) : null;
  }

  // janela do código: só um textarea, preenchido pelo bloco que a abriu
  window.appvcfiltercodigo = function (id, p) {
    injetarCSS();
    var el = document.getElementById(id), ta = document.createElement('textarea');
    el.style.position = 'relative';
    ta.className = 'vcf-codigo';
    ta.readOnly = true;
    ta.spellcheck = false;
    ta.setAttribute('aria-label', 'Código');
    ta.dataset.de = p.de;
    el.appendChild(ta);
  };

  window.appvcfilter = function (id, params) {
    params = params || {};
    var el = document.getElementById(id), win = el.closest('.win');
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML = '<div class="vcf"><select class="vcf-col" aria-label="Coluna" disabled></select><hr>' +
      '<input type="text" class="vcf-filtro" aria-label="Filtro" placeholder="text or /regex/" spellcheck="false" autocomplete="off" autocapitalize="off">' +
      '<div class="vcf-info" role="status">No Data</div></div>';
    var elCol = el.querySelector('.vcf-col'), elFiltro = el.querySelector('.vcf-filtro'), elInfo = el.querySelector('.vcf-info');
    elFiltro.value = params.filtro === undefined || params.filtro === null ? '' : String(params.filtro);

    var dados = null; // última tabela válida
    var col = params.col === undefined || params.col === null ? null : String(params.col);
    var origemAtual = null, espera = 0;
    var enviou = false; // se a última saída enviada veio de uma tabela válida

    // ---- filtrar e enviar ----
    function esvaziar() { if (enviou) { enviou = false; saida.send([]); } } // não deixa adiante o resultado dos dados antigos
    function aplicar(dadosNovos) {
      clearTimeout(espera); espera = 0;
      var f = lerFiltro(elFiltro.value);
      if (dados && !f) {
        // filtro ainda incompleto (ex.: um parêntese aberto): mantém o último resultado enquanto se digita
        elInfo.textContent = 'Invalid Pattern';
        atualizarCodigo();
        if (dadosNovos) esvaziar();
        return;
      }
      if (!dados) return;
      var r = cfilter(dados, col, f.valor);
      elInfo.textContent = r.length + ' de ' + dados.length + (dados.length === 1 ? ' linha' : ' linhas');
      atualizarCodigo();
      enviou = true;
      saida.send(r);
    }
    function semTabela(msg) {
      dados = null;
      elCol.textContent = '';
      elCol.disabled = true;
      elInfo.textContent = msg;
      atualizarCodigo();
      esvaziar();
    }
    function receber(d) {
      if (d === undefined || d === null || (Array.isArray(d) && !d.length)) return semTabela('No Data');
      var cols = colunas(d);
      if (!cols) return semTabela('Wrong Data Format');
      dados = d;
      if (cols.indexOf(col) === -1) col = cols[0]; // a coluna escolhida continua valendo se ainda existir
      elCol.textContent = '';
      cols.forEach(function (c) { elCol.add(new Option(c, c)); });
      elCol.value = col;
      elCol.disabled = false;
      aplicar(true);
    }
    elCol.addEventListener('change', function () { col = elCol.value; aplicar(false); });
    elFiltro.addEventListener('input', function () {
      clearTimeout(espera);
      espera = setTimeout(function () { aplicar(false); }, PAUSA);
    });
    elFiltro.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) aplicar(false); });

    // ---- código equivalente ----
    function acharCodigo() {
      return Array.prototype.find.call(document.querySelectorAll('.vcf-codigo'), function (t) { return t.dataset.de === win.dataset.name; });
    }
    function atualizarCodigo() {
      var ta = acharCodigo();
      var f = lerFiltro(elFiltro.value);
      if (ta) ta.value = dados && f ? 'cfilter(arr, ' + JSON.stringify(col) + ', ' + f.codigo + ')' : '// ' + elInfo.textContent;
    }
    function abrirCodigo() {
      var nome = win.dataset.name, titulo = 'Código ' + nome;
      if (!acharCodigo()) {
        var g = win.classList.contains('maximized') && win._restore ? win._restore : win.style;
        var x = parseFloat(g.left), y = parseFloat(g.top), w = parseFloat(g.width), h = parseFloat(g.height);
        window.run(titulo, 'appvcfiltercodigo', { de: nome }, w, 110, x, y + h + 26); // logo abaixo do bloco
        if (window.connect) window.connect(nome, titulo);
      }
      atualizarCodigo();
      // traz para a vista se estiver fora da tela, atrás de outra janela ou sob o bloco maximizado
      var ta = acharCodigo(), r = ta.getBoundingClientRect();
      var topo = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (window.center && (topo !== ta || r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight)) window.center(titulo);
    }
    var botoes = win.querySelector('.win-header-btns');
    if (botoes) {
      var bt = document.createElement('button');
      bt.className = 'win-max vcf-abrir'; // win-max: mesmo estilo dos outros botões, e o cabeçalho não arrasta a partir dele
      bt.title = 'Mostrar o código: a chamada equivalente na DataT';
      bt.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4"/></svg>';
      bt.addEventListener('click', function (e) { e.stopPropagation(); abrirCodigo(); });
      botoes.appendChild(bt);
    }

    // ---- ligações com outras janelas ----
    var saida = window.dataout(id, 'cfilter');
    var entrada = window.datain(id, {
      data: function (d, origem) { origemAtual = origem.title; receber(d); },
      disconnect: function (origem) {
        if (origem.title !== origemAtual) return;
        // se houver outra janela ligada, passa a usar o dado dela
        var resto = entrada.all(), t = Object.keys(resto).pop();
        origemAtual = t === undefined ? null : t;
        receber(t === undefined ? undefined : resto[t]);
      }
    });
  };

  window.vcfilter = function (titulo, col, filtro, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'cfilter ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata, connect e a janela do código
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vcfilter: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.run(titulo, 'appvcfilter', { col: col, filtro: filtro }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre compacta, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 180; win._minH = 166;
    return win;
  };
})();


//
// -- BLOCO VISUAL: RESCALE --------------------------------------------------------------
//
// Versão visual da rescale() da DataT para o Canvas Infinito: converte valores de uma escala para
// outra. Cada linha é uma escala; as duas bolinhas de cada linha são o par de referências. Duas
// linhas em cor de destaque ligam as referências correspondentes, e 10 linhas finas, em intervalos
// iguais entre elas, mostram como a conversão distribui os valores. Recebe dados por datain e envia o
// resultado por dataout.
//
// Uso:  vrescale(titulo, de, para, col, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "rescale 1", "rescale 2"...
//       de          par de referências da escala de origem (linha de cima); sem ele: [0, 100]
//       para        par de referências da escala de destino (linha de baixo); sem ele: [0, 100]
//       col         coluna a converter, quando a entrada for uma tabela; se não existir nos dados,
//                   vale a primeira coluna numérica
//       w, h, x, y  tamanho e posição, como em rundoc()
//
//       Ex.:  vrescale("Preço em %", [0, 3000], [0, 100], "preco")
//             vrescale(null, [0, 100], [250, 260])      50 -> 255, 200 -> 270
//
// Entrada e saída:
//   um número              -> o número convertido; o gráfico mostra o valor e o resultado
//   array de números       -> array com cada número convertido; propriedades com nome do array
//                             (rótulos, como na saída do vsliders) também são convertidas
//   array de objetos       -> as mesmas linhas, com a coluna escolhida convertida
// Valores vazios ("", null, undefined) passam como estão. Texto numérico ("12.5") é convertido e sai
// como número. Qualquer outro valor dá "Wrong Data Format"; referências de origem iguais, "Invalid Scale".
//
// Nas bolinhas: arrastar muda a referência; clicar no número e digitar também. As linhas se
// reajustam ao soltar. As duas linhas usam a mesma régua, do menor ao maior dos quatro valores
// (e do valor e do resultado, quando a entrada é um número), para mostrar a diferença entre as escalas.
//
// O ícone </> na aba abre uma janela com o código equivalente na DataT, com o loop quando for o caso.
//
(function () {
  'use strict';

  var LARGURA = 460, ALTURA = 230; // tamanho inicial, quando nenhum é informado
  var PAD = 10;                    // distância das pontas das linhas às bordas (cabe a bolinha)
  var TOPO = 30;                   // distância das linhas às bordas de cima e de baixo (cabem os números)
  var seq = 0;

  var CSS =
    '.vrs{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:8px;overflow:hidden;' +
      'color:var(--text);font-size:12px;user-select:none;-webkit-user-select:none}' +
    '.vrs [hidden]{display:none!important}' +
    '.vrs-col{flex:none;width:100%;height:26px;padding:0 6px;font:inherit;color:var(--text);background:var(--win-bg);' +
      'border:1px solid var(--text);border-radius:0}' +
    '.vrs-palco{position:relative;flex:1;min-height:80px;touch-action:none;overflow:hidden}' +
    '.vrs-palco>svg{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}' +
    '.vrs-rot{position:absolute;inset:0;pointer-events:none}' +
    '.vrs-rot>*{position:absolute;height:18px;line-height:16px;font:inherit;font-variant-numeric:tabular-nums;white-space:nowrap}' +
    '.vrs-ref{pointer-events:auto;padding:0 2px;color:var(--accent);background:transparent;border:1px solid transparent;' +
      'border-radius:0;outline:none;text-align:center;cursor:text}' +
    '.vrs-ref:hover{border-bottom-color:var(--accent)}' +
    '.vrs-ref:focus{color:var(--text);background:var(--win-bg);border-color:var(--text);user-select:text;-webkit-user-select:text}' +
    '.vrs-val{padding:1px 3px;font-weight:600}' +
    '.vrs-info{flex:none;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.doc-tab .vrs-abrir{display:flex;align-items:center;justify-content:center;padding:0}' +
    '.vrs-codigo{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:8px;border:0;outline:none;resize:none;' +
      'background:transparent;color:var(--text);font:13px/20px "Fira Code","JetBrains Mono",Menlo,Consolas,monospace}';

  function injetarCSS() {
    if (document.getElementById('vrs-css')) return;
    var s = document.createElement('style');
    s.id = 'vrs-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---- cópia da rescale() da DataT, para o bloco funcionar também sem ela ----
  const rescale = function ([a, b], [c, d]) {
    return function (e) {
      return ((e - a) / (b - a)) * (d - c) + c;
    };
  };

  // número de verdade ou texto que é inteiramente um número ("12.5"); senão NaN
  function num(v) {
    if (typeof v === 'number') return isFinite(v) ? v : NaN;
    if (typeof v === 'string' && /^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*$/i.test(v)) return parseFloat(v);
    return NaN;
  }
  function vazio(v) { return v === '' || v === null || v === undefined; }
  function serve(v) { return vazio(v) || !isNaN(num(v)); }
  function texto(v) { return String(Number(v.toPrecision(12))); }
  // número por extenso, sem expoente, para o código gerado
  function literal(v) { return v.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 20 }); }

  function lerPar(p, nome) {
    if (p === undefined || p === null) return [0, 100];
    if (Array.isArray(p) && p.length === 2 && !isNaN(num(p[0])) && !isNaN(num(p[1]))) return [num(p[0]), num(p[1])];
    console.warn('vrescale: "' + nome + '" deve ser um par de números, como [0, 100]. Usando [0, 100].');
    return [0, 100];
  }

  // número, lista de valores simples, tabela (array de objetos), vazio ou errado
  function classificar(d) {
    if (d === undefined || d === null || (Array.isArray(d) && !d.length)) return 'vazio';
    if (!Array.isArray(d)) return isNaN(num(d)) ? 'errado' : 'numero';
    if (d.every(function (v) { return v === null || typeof v !== 'object'; })) return 'lista';
    if (d.every(function (v) { return v !== null && typeof v === 'object' && !Array.isArray(v); })) return 'tabela';
    return 'errado';
  }
  function colunas(d) {
    var achadas = new Set();
    d.forEach(function (r) { Object.keys(r).forEach(function (k) { achadas.add(k); }); });
    return Array.from(achadas);
  }
  function colunaNumerica(d, c) {
    return d.every(function (r) { return serve(r[c]); }) && d.some(function (r) { return !vazio(r[c]); });
  }

  // janela do código: só um textarea, preenchido pelo bloco que a abriu
  window.appvrescalecodigo = function (id, p) {
    injetarCSS();
    var el = document.getElementById(id), ta = document.createElement('textarea');
    el.style.position = 'relative';
    ta.className = 'vrs-codigo';
    ta.readOnly = true;
    ta.spellcheck = false;
    ta.wrap = 'off';
    ta.setAttribute('aria-label', 'Código');
    ta.dataset.de = p.de;
    el.appendChild(ta);
  };

  window.appvrescale = function (id, params) {
    params = params || {};
    var el = document.getElementById(id), win = el.closest('.win');
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML =
      '<div class="vrs">' +
        '<select class="vrs-col" aria-label="Coluna" hidden></select>' +
        '<div class="vrs-palco"><svg aria-hidden="true"></svg><div class="vrs-rot">' +
          '<input class="vrs-ref" aria-label="Origem, referência 1" spellcheck="false" autocomplete="off">' +
          '<input class="vrs-ref" aria-label="Origem, referência 2" spellcheck="false" autocomplete="off">' +
          '<input class="vrs-ref" aria-label="Destino, referência 1" spellcheck="false" autocomplete="off">' +
          '<input class="vrs-ref" aria-label="Destino, referência 2" spellcheck="false" autocomplete="off">' +
          '<span class="vrs-val" hidden></span><span class="vrs-val" hidden></span>' +
        '</div></div>' +
        '<div class="vrs-info" role="status">No Data</div>' +
      '</div>';
    var elCol = el.querySelector('.vrs-col'), palco = el.querySelector('.vrs-palco'), svg = palco.querySelector('svg');
    var elInfo = el.querySelector('.vrs-info');
    var rotRef = el.querySelectorAll('.vrs-ref'), rotVal = el.querySelectorAll('.vrs-val');

    var refs = [lerPar(params.de, 'de'), lerPar(params.para, 'para')]; // [linha][bolinha]
    var dom = [[0, 1], [0, 1]];          // trecho mostrado em cada linha (o mesmo nas duas)
    var dado, tipo = 'vazio', col = params.col === undefined || params.col === null ? null : String(params.col);
    var origemAtual = null, enviou = false, arrasto = null, quadro = 0, editando = -1, antesDeEditar = 0;

    function escalaValida() { return refs[0][0] !== refs[0][1]; }
    function conv() { return rescale(refs[0], refs[1]); }
    // propriedades com nome de um array (rótulos), na ordem
    function rotulos() { return Object.keys(dado).filter(function (k) { return !/^(0|[1-9]\d*)$/.test(k); }); }
    function dadoValido() {
      if (tipo === 'numero') return true;
      if (tipo === 'lista') return dado.every(serve);
      if (tipo === 'tabela') return dado.every(function (r) { return serve(r[col]); });
      return false;
    }
    // valor de entrada e resultado, quando a entrada é um número
    function valorUnico() {
      if (tipo !== 'numero' || !escalaValida()) return null;
      var v = num(dado);
      return [v, conv()(v)];
    }

    // ---- escala das linhas ----
    // as duas linhas usam a mesma régua, do menor ao maior dos quatro valores de referência (e do
    // valor e do resultado, quando a entrada é um número), para as linhas de ligação mostrarem a
    // diferença entre as escalas
    function ajustar() {
      var u = valorUnico(), vs = refs[0].concat(refs[1], u || []);
      var lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs);
      var amp = hi - lo || Math.abs(hi) || 1;
      dom[0] = dom[1] = [lo - amp * 0.06, hi + amp * 0.06];
    }
    function largura() { return palco.offsetWidth; }
    function X(l, v) { var d = dom[l]; return PAD + (v - d[0]) / (d[1] - d[0]) * (largura() - 2 * PAD); }
    function Y(l) { return l === 0 ? TOPO : palco.offsetHeight - TOPO; }

    // ---- desenho ----
    function colocar(itens, topo, W) { // números lado a lado, sem se sobrepor, dentro do palco
      itens.forEach(function (i) { i.w = i.el.offsetWidth; i.x = i.cx - i.w / 2; });
      itens.sort(function (a, b) { return a.cx - b.cx; });
      var k, lim;
      for (k = 1; k < itens.length; k++) itens[k].x = Math.max(itens[k].x, itens[k - 1].x + itens[k - 1].w + 4);
      for (k = itens.length - 1, lim = W; k >= 0; k--) { itens[k].x = Math.min(itens[k].x, lim - itens[k].w); lim = itens[k].x - 4; }
      for (k = 0, lim = 0; k < itens.length; k++) { itens[k].x = Math.max(itens[k].x, lim); lim = itens[k].x + itens[k].w + 4; }
      itens.forEach(function (i) { i.el.style.left = i.x + 'px'; i.el.style.top = topo + 'px'; });
    }
    function desenhar() {
      var W = largura(), H = palco.offsetHeight;
      if (!W || !H) return;
      var y0 = Y(0), y1 = Y(1), u = valorUnico();
      var a = refs[0].map(function (v) { return X(0, v); }), b = refs[1].map(function (v) { return X(1, v); });
      var s = '';
      // 10 linhas finas, em intervalos iguais entre as duas ligações de referência
      for (var k = 1; k <= 10; k++) {
        var t = k / 11;
        s += '<line x1="' + (a[0] + (a[1] - a[0]) * t) + '" y1="' + y0 + '" x2="' + (b[0] + (b[1] - b[0]) * t) + '" y2="' + y1 + '" ' +
          'style="stroke:var(--text);stroke-width:1"/>';
      }
      // ligações das referências: a primeira de cada par entre si, e a segunda entre si
      [0, 1].forEach(function (k) {
        s += '<line x1="' + a[k] + '" y1="' + y0 + '" x2="' + b[k] + '" y2="' + y1 + '" style="stroke:var(--accent);stroke-width:1.5"/>';
      });
      s += '<line x1="' + PAD + '" x2="' + (W - PAD) + '" y1="' + y0 + '" y2="' + y0 + '" style="stroke:var(--text);stroke-width:1"/>';
      s += '<line x1="' + PAD + '" x2="' + (W - PAD) + '" y1="' + y1 + '" y2="' + y1 + '" style="stroke:var(--text);stroke-width:1"/>';
      if (u) {
        var ux = [X(0, u[0]), X(1, u[1])];
        s += '<line x1="' + ux[0] + '" y1="' + y0 + '" x2="' + ux[1] + '" y2="' + y1 + '" style="stroke:var(--text);stroke-width:2.5"/>';
        ux.forEach(function (x, l) { s += '<circle cx="' + x + '" cy="' + Y(l) + '" r="5" style="fill:var(--text);stroke:var(--win-bg);stroke-width:1.5"/>'; });
      }
      [a, b].forEach(function (xs, l) {
        xs.forEach(function (x) { s += '<circle cx="' + x + '" cy="' + Y(l) + '" r="6" style="fill:var(--accent);stroke:var(--win-bg);stroke-width:1.5"/>'; });
      });
      svg.innerHTML = s;

      // números: referências em cor de destaque (editáveis), valor e resultado em negrito
      rotRef.forEach(function (r, i) {
        if (i !== editando) r.value = texto(refs[i >> 1][i & 1]);
        r.style.width = Math.max(2, r.value.length) + 1.5 + 'ch';
      });
      rotVal.forEach(function (r, l) { r.hidden = !u; if (u) r.textContent = texto(u[l]); });
      [0, 1].forEach(function (l) {
        var itens = [0, 1].map(function (k) { return { el: rotRef[l * 2 + k], cx: X(l, refs[l][k]) }; });
        if (u) itens.push({ el: rotVal[l], cx: X(l, u[l]) });
        colocar(itens, l === 0 ? y0 - 24 : y1 + 6, W);
      });
    }

    // ---- resultado ----
    function esvaziar() { if (enviou) { enviou = false; saida.send([]); } }
    function aplicar(dadosNovos) {
      if (quadro) { cancelAnimationFrame(quadro); quadro = 0; }
      var msg = tipo === 'vazio' ? 'No Data' : !dadoValido() ? 'Wrong Data Format' : !escalaValida() ? 'Invalid Scale' : null;
      atualizarCodigo();
      if (msg) {
        elInfo.textContent = msg;
        // escala inválida durante a edição: mantém o último resultado; com dados novos, esvazia
        if (msg !== 'Invalid Scale' || dadosNovos) esvaziar();
        return;
      }
      var f = conv(), r;
      if (tipo === 'numero') {
        r = f(num(dado));
        elInfo.textContent = texto(num(dado)) + ' → ' + texto(r);
      } else if (tipo === 'lista') {
        r = dado.map(function (v) { return vazio(v) ? v : f(num(v)); });
        rotulos().forEach(function (k) { var v = dado[k]; r[k] = serve(v) && !vazio(v) ? f(num(v)) : v; });
        elInfo.textContent = r.length + (r.length === 1 ? ' valor' : ' valores');
      } else {
        r = dado.map(function (linha) {
          var n = Object.assign({}, linha);
          if (!vazio(linha[col])) n[col] = f(num(linha[col]));
          return n;
        });
        elInfo.textContent = r.length + (r.length === 1 ? ' linha' : ' linhas');
      }
      enviou = true;
      saida.send(r);
    }
    // durante o arraste, no máximo um envio por quadro de tela
    function agendar() { if (!quadro) quadro = requestAnimationFrame(function () { quadro = 0; aplicar(false); }); }

    // ---- arrastar as bolinhas ----
    function ponto(e) {
      var r = palco.getBoundingClientRect(), s = palco.offsetWidth / r.width; // desconta o zoom do canvas
      return { x: (e.clientX - r.left) * s, y: (e.clientY - r.top) * s };
    }
    function bolinha(e) {
      var p = ponto(e), melhor = null, dist = e.pointerType === 'touch' ? 22 : 12;
      [0, 1].forEach(function (l) {
        [0, 1].forEach(function (k) {
          var d = Math.hypot(p.x - X(l, refs[l][k]), p.y - Y(l));
          if (d < dist) { dist = d; melhor = [l, k]; }
        });
      });
      return melhor;
    }
    function arred(v, l) { // passo menor que 1px da linha
      var amp = dom[l][1] - dom[l][0];
      var c = Math.min(15, -Math.floor(Math.log10(amp / (largura() - 2 * PAD))));
      var f = Math.pow(10, Math.abs(c));
      return c < 0 ? Math.round(v / f) * f : Number(v.toFixed(c));
    }
    palco.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || arrasto || e.target.tagName === 'INPUT') return;
      var b = bolinha(e);
      if (!b) return;
      e.preventDefault();
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      palco.setPointerCapture(e.pointerId);
      arrasto = { id: e.pointerId, l: b[0], k: b[1] };
    });
    palco.addEventListener('pointermove', function (e) {
      if (!arrasto) { palco.style.cursor = bolinha(e) ? 'ew-resize' : ''; return; }
      if (e.pointerId !== arrasto.id) return;
      var l = arrasto.l, d = dom[l], x = ponto(e).x;
      var v = d[0] + (x - PAD) / (largura() - 2 * PAD) * (d[1] - d[0]);
      v = arred(Math.max(d[0], Math.min(d[1], v)), l);
      if (v === refs[l][arrasto.k]) return;
      refs[l][arrasto.k] = v;
      desenhar();
      agendar();
    });
    function soltar(e) {
      if (!arrasto || e.pointerId !== arrasto.id) return;
      arrasto = null;
      ajustar(); // a linha se reajusta às referências novas
      desenhar();
      aplicar(false);
    }
    palco.addEventListener('pointerup', soltar);
    palco.addEventListener('pointercancel', soltar);

    // ---- digitar nos números ----
    rotRef.forEach(function (r, i) {
      var l = i >> 1, k = i & 1;
      r.addEventListener('focus', function () { editando = i; antesDeEditar = refs[l][k]; r.select(); });
      r.addEventListener('input', function () {
        var v = num(r.value);
        if (isNaN(v)) return;
        refs[l][k] = v; // a bolinha pula para o valor digitado
        ajustar(); desenhar(); aplicar(false);
      });
      r.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') r.blur();
        else if (e.key === 'Escape') { refs[l][k] = antesDeEditar; r.blur(); }
      });
      r.addEventListener('blur', function () { editando = -1; ajustar(); desenhar(); aplicar(false); });
    });

    // ---- código equivalente ----
    function codigo() {
      var c = 'let conv = rescale([' + refs[0].map(literal).join(', ') + '], [' + refs[1].map(literal).join(', ') + ']);';
      if (!escalaValida() || tipo === 'vazio' || !dadoValido()) return c;
      if (tipo === 'numero') return c + '\nlet result = conv(n);';
      var lp = '\nlet newarr = [];\nfor (let i = 0; i < arr.length; i++) {\n';
      if (tipo === 'lista') return c + lp + '  newarr[i] = arr[i] === "" || arr[i] == null ? arr[i] : conv(arr[i]);\n}' +
        (rotulos().length ? '\n// rótulos guardados como propriedades do array\nfor (let k in arr) {\n  if (isNaN(k)) newarr[k] = conv(arr[k]);\n}' : '');
      var v = 'arr[i][' + JSON.stringify(col) + ']';
      return c + lp + '  newarr[i] = Object.assign({}, arr[i]);\n' +
        '  if (' + v + ' !== "" && ' + v + ' != undefined) newarr[i][' + JSON.stringify(col) + '] = conv(' + v + ');\n}';
    }
    function acharCodigo() {
      return Array.prototype.find.call(document.querySelectorAll('.vrs-codigo'), function (t) { return t.dataset.de === win.dataset.name; });
    }
    function atualizarCodigo() { var t = acharCodigo(); if (t) t.value = codigo(); }
    function abrirCodigo() {
      var nome = win.dataset.name, titulo = 'Código ' + nome;
      if (!acharCodigo()) {
        var g = win.classList.contains('maximized') && win._restore ? win._restore : win.style;
        var x = parseFloat(g.left), y = parseFloat(g.top), w = parseFloat(g.width), h = parseFloat(g.height);
        window.run(titulo, 'appvrescalecodigo', { de: nome }, Math.max(w, 560), 170, x, y + h + 26); // logo abaixo do bloco
        if (window.connect) window.connect(nome, titulo);
      }
      atualizarCodigo();
      // traz para a vista se estiver fora da tela, atrás de outra janela ou sob o bloco maximizado
      var t = acharCodigo(), r = t.getBoundingClientRect();
      var topo = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (window.center && (topo !== t || r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight)) window.center(titulo);
    }
    var aba = win.querySelector('.doc-tab');
    if (aba) {
      var bt = document.createElement('button');
      bt.className = 'win-max vrs-abrir'; // win-max: mesmo estilo dos outros botões, e a aba não arrasta a partir dele
      bt.title = 'Mostrar o código: a rescale da DataT com os parâmetros atuais';
      bt.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4"/></svg>';
      bt.addEventListener('click', function (e) { e.stopPropagation(); abrirCodigo(); });
      aba.appendChild(bt);
    }

    // ---- dados recebidos ----
    function receber(d) {
      dado = d;
      tipo = classificar(d);
      elCol.hidden = tipo !== 'tabela';
      if (tipo === 'tabela') {
        var cols = colunas(d);
        if (cols.indexOf(col) === -1) col = cols.filter(function (c) { return colunaNumerica(d, c); })[0] || cols[0];
        elCol.textContent = '';
        cols.forEach(function (c) { elCol.add(new Option(c, c)); });
        elCol.value = col;
      }
      ajustar();
      desenhar();
      aplicar(true);
    }
    elCol.addEventListener('change', function () { col = elCol.value; aplicar(false); });

    var saida = window.dataout(id, 'rescale');
    var entrada = window.datain(id, {
      data: function (d, origem) { origemAtual = origem.title; receber(d); },
      disconnect: function (origem) {
        if (origem.title !== origemAtual) return;
        // se houver outra janela ligada, passa a usar o dado dela
        var resto = entrada.all(), t = Object.keys(resto).pop();
        origemAtual = t === undefined ? null : t;
        receber(t === undefined ? undefined : resto[t]);
      }
    });
    new ResizeObserver(desenhar).observe(palco);
    ajustar();
    desenhar();
  };

  window.vrescale = function (titulo, de, para, col, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'rescale ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata, connect e a janela do código
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vrescale: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.rundoc(titulo, 'appvrescale', { de: de, para: para, col: col }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre compacta, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 220; win._minH = 150;
    return win;
  };
})();

//
// -- BLOCO VISUAL: UNIQUE ---------------------------------------------------------------
//
// Versão visual da unique() da DataT para o Canvas Infinito: recebe dados tabulares por datain e
// envia por dataout a lista dos valores diferentes que aparecem na coluna escolhida.
//
// Uso:  vunique(titulo, col, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "unique 1", "unique 2"...
//       col         coluna inicial; se não existir nos dados recebidos, vale a primeira
//       w, h, x, y  tamanho e posição, como em run()
//
//       Ex.:  vunique("Cores", "cor", 340, 120, 100, 100)
//
// Entrada:  array de objetos. As linhas não precisam ter todas os mesmos elementos: o select lista
//           as colunas encontradas em qualquer uma.
// Saída:    array simples com os valores únicos. Envia ao receber dados e ao trocar de coluna.
//
// A lista sai como a unique original a monta (os valores viram chaves de um objeto):
//   - todos os valores saem como texto: 2024 vira "2024";
//   - valores que são inteiros não negativos vêm primeiro, em ordem crescente; os demais seguem na
//     ordem em que aparecem;
//   - vazio entra como "", e a falta do elemento numa linha entra como "undefined".
//
// O ícone </> no cabeçalho abre uma janela com a chamada equivalente na DataT.
//
(function () {
  'use strict';

  var LARGURA = 340, ALTURA = 120; // tamanho inicial, quando nenhum é informado
  var seq = 0;

  var CSS =
    '.vun{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:8px;overflow:hidden;color:var(--text);font-size:12px}' +
    '.vun>select{flex:none;width:100%;height:28px;margin:0;padding:0 6px;font:inherit;color:var(--text);' +
      'background:var(--win-bg);border:1px solid var(--text);border-radius:0}' +
    '.vun>select:disabled{opacity:.4}' +
    '.vun-info{flex:none;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    // o botão entra depois do de maximizar no DOM (o canvas procura o primeiro .win-max), mas aparece antes dele
    '.win-header-btns .vun-abrir{order:-1;display:flex;align-items:center;justify-content:center;padding:0}' +
    '.vun-codigo{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:8px;border:0;outline:none;resize:none;' +
      'background:transparent;color:var(--text);font:13px/20px "Fira Code","JetBrains Mono",Menlo,Consolas,monospace}';

  function injetarCSS() {
    if (document.getElementById('vun-css')) return;
    var s = document.createElement('style');
    s.id = 'vun-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---- cópia da unique() da DataT, para o bloco funcionar também sem ela ----
  const unique = function (arr, crit) {
    let newarr = [];

    for (let i = 0; i < arr.length; i++) {
      newarr[arr[i][crit]] = 0;
    }

    let list = [];

    for (let key in newarr) {
      list.push(key);
    }

    return list;
  };

  // colunas encontradas em qualquer linha, ou null se não for um array de objetos
  function colunas(d) {
    if (!Array.isArray(d)) return null;
    var achadas = new Set();
    for (var i = 0; i < d.length; i++) {
      var r = d[i];
      if (r === null || typeof r !== 'object' || Array.isArray(r)) return null;
      for (var k of Object.keys(r)) achadas.add(k);
    }
    return achadas.size ? Array.from(achadas) : null;
  }

  // janela do código: só um textarea, preenchido pelo bloco que a abriu
  window.appvuniquecodigo = function (id, p) {
    injetarCSS();
    var el = document.getElementById(id), ta = document.createElement('textarea');
    el.style.position = 'relative';
    ta.className = 'vun-codigo';
    ta.readOnly = true;
    ta.spellcheck = false;
    ta.setAttribute('aria-label', 'Código');
    ta.dataset.de = p.de;
    el.appendChild(ta);
  };

  window.appvunique = function (id, params) {
    params = params || {};
    var el = document.getElementById(id), win = el.closest('.win');
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML = '<div class="vun"><select class="vun-col" aria-label="Coluna" disabled></select><div class="vun-info" role="status">No Data</div></div>';
    var elCol = el.querySelector('.vun-col'), elInfo = el.querySelector('.vun-info');

    var dados = null; // última tabela válida
    var col = params.col === undefined || params.col === null ? null : String(params.col);
    var origemAtual = null;
    var enviou = false; // se a última saída enviada veio de uma tabela válida

    // ---- filtrar e enviar ----
    function aplicar() {
      var r = unique(dados, col);
      elInfo.textContent = r.length + (r.length === 1 ? ' valor único' : ' valores únicos') + ' em ' + dados.length + (dados.length === 1 ? ' linha' : ' linhas');
      atualizarCodigo();
      enviou = true;
      saida.send(r);
    }
    function semTabela(msg) {
      dados = null;
      elCol.textContent = '';
      elCol.disabled = true;
      elInfo.textContent = msg;
      atualizarCodigo();
      if (enviou) { enviou = false; saida.send([]); } // não deixa adiante o resultado dos dados antigos
    }
    function receber(d) {
      if (d === undefined || d === null || (Array.isArray(d) && !d.length)) return semTabela('No Data');
      var cols = colunas(d);
      if (!cols) return semTabela('Wrong Data Format');
      dados = d;
      if (cols.indexOf(col) === -1) col = cols[0]; // a coluna escolhida continua valendo se ainda existir
      elCol.textContent = '';
      cols.forEach(function (c) { elCol.add(new Option(c, c)); });
      elCol.value = col;
      elCol.disabled = false;
      aplicar();
    }
    elCol.addEventListener('change', function () { col = elCol.value; aplicar(); });

    // ---- código equivalente ----
    function acharCodigo() {
      return Array.prototype.find.call(document.querySelectorAll('.vun-codigo'), function (t) { return t.dataset.de === win.dataset.name; });
    }
    function atualizarCodigo() {
      var ta = acharCodigo();
      if (ta) ta.value = dados ? 'unique(arr, ' + JSON.stringify(col) + ')' : '// ' + elInfo.textContent;
    }
    function abrirCodigo() {
      var nome = win.dataset.name, titulo = 'Código ' + nome;
      if (!acharCodigo()) {
        var g = win.classList.contains('maximized') && win._restore ? win._restore : win.style;
        var x = parseFloat(g.left), y = parseFloat(g.top), w = parseFloat(g.width), h = parseFloat(g.height);
        window.run(titulo, 'appvuniquecodigo', { de: nome }, w, 110, x, y + h + 26); // logo abaixo do bloco
        if (window.connect) window.connect(nome, titulo);
      }
      atualizarCodigo();
      // traz para a vista se estiver fora da tela, atrás de outra janela ou sob o bloco maximizado
      var ta = acharCodigo(), r = ta.getBoundingClientRect();
      var topo = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (window.center && (topo !== ta || r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight)) window.center(titulo);
    }
    var botoes = win.querySelector('.win-header-btns');
    if (botoes) {
      var bt = document.createElement('button');
      bt.className = 'win-max vun-abrir'; // win-max: mesmo estilo dos outros botões, e o cabeçalho não arrasta a partir dele
      bt.title = 'Mostrar o código: a chamada equivalente na DataT';
      bt.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4"/></svg>';
      bt.addEventListener('click', function (e) { e.stopPropagation(); abrirCodigo(); });
      botoes.appendChild(bt);
    }

    // ---- ligações com outras janelas ----
    var saida = window.dataout(id, 'unique');
    var entrada = window.datain(id, {
      data: function (d, origem) { origemAtual = origem.title; receber(d); },
      disconnect: function (origem) {
        if (origem.title !== origemAtual) return;
        // se houver outra janela ligada, passa a usar o dado dela
        var resto = entrada.all(), t = Object.keys(resto).pop();
        origemAtual = t === undefined ? null : t;
        receber(t === undefined ? undefined : resto[t]);
      }
    });
  };

  window.vunique = function (titulo, col, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'unique ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata, connect e a janela do código
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vunique: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.run(titulo, 'appvunique', { col: col }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre compacta, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 180; win._minH = 110;
    return win;
  };
})();

//
// -- BLOCO VISUAL: ALPHABETIC -----------------------------------------------------------
//
// Versão visual da alphabetic() da DataT para o Canvas Infinito: recebe dados tabulares por datain,
// ordena as linhas pela coluna escolhida, em ordem crescente, e as envia por dataout.
//
// Uso:  valphabetic(titulo, col, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "alphabetic 1", "alphabetic 2"...
//       col         coluna inicial; se não existir nos dados recebidos, vale a primeira
//       w, h, x, y  tamanho e posição, como em run()
//
//       Ex.:  valphabetic("Por produto", "produto", 340, 120, 100, 100)
//
// Entrada:  array de objetos. As linhas não precisam ter todas os mesmos elementos.
// Saída:    as mesmas linhas, ordenadas. Envia ao receber dados e ao trocar de coluna.
//
// Ordenação (versão corrigida da alphabetic; ver a cópia abaixo):
//   - se todos os valores preenchidos forem números, ou textos que são números ("12.5"), a ordem é
//     numérica: 9, 10, 100;
//   - senão, é alfabética em português, sem diferenciar maiúsculas nem acentos, e com os números
//     dentro do texto em ordem natural: "Mesa 7" antes de "Mesa 12";
//   - vazios ("", null, undefined, ou a falta do elemento) vão para o fim;
//   - valores iguais mantêm a ordem em que chegaram.
// Nenhuma linha se perde nem se repete.
//
// O ícone </> no cabeçalho abre uma janela com a chamada equivalente na DataT.
//
(function () {
  'use strict';

  var LARGURA = 340, ALTURA = 120; // tamanho inicial, quando nenhum é informado
  var seq = 0;

  var CSS =
    '.vab{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:8px;overflow:hidden;color:var(--text);font-size:12px}' +
    '.vab>select{flex:none;width:100%;height:28px;margin:0;padding:0 6px;font:inherit;color:var(--text);' +
      'background:var(--win-bg);border:1px solid var(--text);border-radius:0}' +
    '.vab>select:disabled{opacity:.4}' +
    '.vab-info{flex:none;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    // o botão entra depois do de maximizar no DOM (o canvas procura o primeiro .win-max), mas aparece antes dele
    '.win-header-btns .vab-abrir{order:-1;display:flex;align-items:center;justify-content:center;padding:0}' +
    '.vab-codigo{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:8px;border:0;outline:none;resize:none;' +
      'background:transparent;color:var(--text);font:13px/20px "Fira Code","JetBrains Mono",Menlo,Consolas,monospace}';

  function injetarCSS() {
    if (document.getElementById('vab-css')) return;
    var s = document.createElement('style');
    s.id = 'vab-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---- cópia corrigida da alphabetic() da DataT, para o bloco funcionar também sem ela ----
  // A versão anterior, com unique() e sortbylist(), perdia as linhas com null ou sem o elemento,
  // repetia as linhas com 0 quando havia vazios (0 == ""), ordenava textos numéricos como texto
  // ("10" antes de "9") e punha acentuadas e minúsculas depois de "Z".
  const alphabetic = function (arr, crit) {
    const vazio = (v) => v === "" || v === null || v === undefined;
    const numero = (v) =>
      typeof v === "number" ? Number.isFinite(v)
        : typeof v === "string" && /^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*$/i.test(v);

    const preenchidos = arr.map((linha) => linha[crit]).filter((v) => !vazio(v));
    const numerica = preenchidos.length > 0 && preenchidos.every(numero);
    const texto = new Intl.Collator("pt-BR", { numeric: true, sensitivity: "base" });

    // sort() mantém a ordem original entre valores iguais
    return arr.slice().sort(function (a, b) {
      const x = a[crit], y = b[crit];
      if (vazio(x) || vazio(y)) return vazio(x) - vazio(y); // vazios no fim
      return numerica ? Number(x) - Number(y) : texto.compare(String(x), String(y));
    });
  };

  // a coluna tem só números (ordem numérica) ou não (ordem alfabética)?
  function numerica(d, c) {
    var p = d.map(function (r) { return r[c]; }).filter(function (v) { return v !== '' && v !== null && v !== undefined; });
    return p.length > 0 && p.every(function (v) {
      return typeof v === 'number' ? isFinite(v) : typeof v === 'string' && /^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*$/i.test(v);
    });
  }

  // colunas encontradas em qualquer linha, ou null se não for um array de objetos
  function colunas(d) {
    if (!Array.isArray(d)) return null;
    var achadas = new Set();
    for (var i = 0; i < d.length; i++) {
      var r = d[i];
      if (r === null || typeof r !== 'object' || Array.isArray(r)) return null;
      for (var k of Object.keys(r)) achadas.add(k);
    }
    return achadas.size ? Array.from(achadas) : null;
  }

  // janela do código: só um textarea, preenchido pelo bloco que a abriu
  window.appvalphabeticcodigo = function (id, p) {
    injetarCSS();
    var el = document.getElementById(id), ta = document.createElement('textarea');
    el.style.position = 'relative';
    ta.className = 'vab-codigo';
    ta.readOnly = true;
    ta.spellcheck = false;
    ta.setAttribute('aria-label', 'Código');
    ta.dataset.de = p.de;
    el.appendChild(ta);
  };

  window.appvalphabetic = function (id, params) {
    params = params || {};
    var el = document.getElementById(id), win = el.closest('.win');
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML = '<div class="vab"><select class="vab-col" aria-label="Coluna" disabled></select><div class="vab-info" role="status">No Data</div></div>';
    var elCol = el.querySelector('.vab-col'), elInfo = el.querySelector('.vab-info');

    var dados = null; // última tabela válida
    var col = params.col === undefined || params.col === null ? null : String(params.col);
    var origemAtual = null;
    var enviou = false; // se a última saída enviada veio de uma tabela válida

    // ---- filtrar e enviar ----
    function aplicar() {
      var r = alphabetic(dados, col);
      elInfo.textContent = r.length + (r.length === 1 ? ' linha' : ' linhas') + ' · ordem ' + (numerica(dados, col) ? 'numérica' : 'alfabética');
      atualizarCodigo();
      enviou = true;
      saida.send(r);
    }
    function semTabela(msg) {
      dados = null;
      elCol.textContent = '';
      elCol.disabled = true;
      elInfo.textContent = msg;
      atualizarCodigo();
      if (enviou) { enviou = false; saida.send([]); } // não deixa adiante o resultado dos dados antigos
    }
    function receber(d) {
      if (d === undefined || d === null || (Array.isArray(d) && !d.length)) return semTabela('No Data');
      var cols = colunas(d);
      if (!cols) return semTabela('Wrong Data Format');
      dados = d;
      if (cols.indexOf(col) === -1) col = cols[0]; // a coluna escolhida continua valendo se ainda existir
      elCol.textContent = '';
      cols.forEach(function (c) { elCol.add(new Option(c, c)); });
      elCol.value = col;
      elCol.disabled = false;
      aplicar();
    }
    elCol.addEventListener('change', function () { col = elCol.value; aplicar(); });

    // ---- código equivalente ----
    function acharCodigo() {
      return Array.prototype.find.call(document.querySelectorAll('.vab-codigo'), function (t) { return t.dataset.de === win.dataset.name; });
    }
    function atualizarCodigo() {
      var ta = acharCodigo();
      if (ta) ta.value = dados ? 'alphabetic(arr, ' + JSON.stringify(col) + ')' : '// ' + elInfo.textContent;
    }
    function abrirCodigo() {
      var nome = win.dataset.name, titulo = 'Código ' + nome;
      if (!acharCodigo()) {
        var g = win.classList.contains('maximized') && win._restore ? win._restore : win.style;
        var x = parseFloat(g.left), y = parseFloat(g.top), w = parseFloat(g.width), h = parseFloat(g.height);
        window.run(titulo, 'appvalphabeticcodigo', { de: nome }, w, 110, x, y + h + 26); // logo abaixo do bloco
        if (window.connect) window.connect(nome, titulo);
      }
      atualizarCodigo();
      // traz para a vista se estiver fora da tela, atrás de outra janela ou sob o bloco maximizado
      var ta = acharCodigo(), r = ta.getBoundingClientRect();
      var topo = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (window.center && (topo !== ta || r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight)) window.center(titulo);
    }
    var botoes = win.querySelector('.win-header-btns');
    if (botoes) {
      var bt = document.createElement('button');
      bt.className = 'win-max vab-abrir'; // win-max: mesmo estilo dos outros botões, e o cabeçalho não arrasta a partir dele
      bt.title = 'Mostrar o código: a chamada equivalente na DataT';
      bt.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4"/></svg>';
      bt.addEventListener('click', function (e) { e.stopPropagation(); abrirCodigo(); });
      botoes.appendChild(bt);
    }

    // ---- ligações com outras janelas ----
    var saida = window.dataout(id, 'alphabetic');
    var entrada = window.datain(id, {
      data: function (d, origem) { origemAtual = origem.title; receber(d); },
      disconnect: function (origem) {
        if (origem.title !== origemAtual) return;
        // se houver outra janela ligada, passa a usar o dado dela
        var resto = entrada.all(), t = Object.keys(resto).pop();
        origemAtual = t === undefined ? null : t;
        receber(t === undefined ? undefined : resto[t]);
      }
    });
  };

  window.valphabetic = function (titulo, col, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'alphabetic ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata, connect e a janela do código
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('valphabetic: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.run(titulo, 'appvalphabetic', { col: col }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre compacta, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 180; win._minH = 110;
    return win;
  };
})();

//
// -- BLOCO VISUAL: SHUFFLE --------------------------------------------------------------
//
// Versão visual da shuffle() da DataT para o Canvas Infinito. Sem entrada ligada, gera uma lista de
// listsize números inteiros diferentes, de 0 a maxvalue - 1, em ordem aleatória. Com uma tabela (ou
// qualquer array) ligada por datain, usa essa lista para embaralhar as linhas, e os dois campos
// passam a valer o número de linhas.
//
// Uso:  vshuffle(titulo, maxvalue, listsize, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "shuffle 1", "shuffle 2"...
//       maxvalue    valor inicial do campo maxvalue
//       listsize    valor inicial do campo listsize
//       w, h, x, y  tamanho e posição, como em run()
//
//       Ex.:  vshuffle(null, 10, 5)                 -> [7, 2, 9, 0, 4], por exemplo
//             vshuffle("Amostra", null, 10)         -> com uma tabela ligada: 10 linhas sorteadas
//
// Com uma tabela, os campos vão para o número de linhas sempre que ele muda (os valores passados na
// chamada valem para a primeira tabela). Mudando os campos:
//   listsize menor que o número de linhas    -> amostra aleatória, sem repetir linhas
//   maxvalue menor que o número de linhas    -> sorteia só entre as primeiras maxvalue linhas
// listsize não pode passar de maxvalue, nem maxvalue do número de linhas.
//
// Sorteia de novo ao mudar os campos, ao receber dados e no ícone ↻ do cabeçalho.
// O ícone </> no cabeçalho abre uma janela com o código equivalente na DataT.
//
(function () {
  'use strict';

  var LARGURA = 300, ALTURA = 170; // tamanho inicial, quando nenhum é informado
  var PAUSA = 300;                 // ms sem digitar antes de sortear
  var LIMITE = 1e6;                // listsize máximo (listas maiores travariam a página)
  var seq = 0;

  var CSS =
    '.vsh{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:8px;overflow:hidden;color:var(--text);font-size:12px}' +
    '.vsh label{flex:none;display:grid;grid-template-columns:64px minmax(0,1fr);align-items:center;gap:8px;color:var(--muted)}' +
    '.vsh input{width:100%;height:28px;margin:0;padding:0 6px;font:inherit;font-variant-numeric:tabular-nums;color:var(--text);' +
      'background:var(--win-bg);border:1px solid var(--text);border-radius:0}' +
    '.vsh hr{flex:none;width:100%;height:0;margin:5px 0;border:0;border-top:1px solid var(--win-border)}' +
    '.vsh-info{flex:none;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    // os botões entram depois do de maximizar no DOM (o canvas procura o primeiro .win-max), mas aparecem antes dele
    '.win-header-btns .vsh-btn{order:-1;display:flex;align-items:center;justify-content:center;padding:0;font-size:14px;line-height:1}' +
    '.vsh-codigo{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:8px;border:0;outline:none;resize:none;' +
      'background:transparent;color:var(--text);font:13px/20px "Fira Code","JetBrains Mono",Menlo,Consolas,monospace}';

  function injetarCSS() {
    if (document.getElementById('vsh-css')) return;
    var s = document.createElement('style');
    s.id = 'vsh-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---- cópia corrigida da shuffle() da DataT, para o bloco funcionar também sem ela ----
  // A versão anterior sorteava com parseInt(Math.random() * maxvalue): quando o sorteio dá um número
  // muito pequeno, ele vira texto em notação científica ("1.5e-7") e o parseInt lê 1; assim, às vezes
  // saíam números fora da faixa, e com listsize > maxvalue, em vez de travar, ela acabava devolvendo
  // números errados. Além disso, ficava lenta com listas grandes (cada número novo era comparado com
  // todos os anteriores, e os repetidos eram sorteados de novo).
  // Esta versão sorteia cada número uma vez só (embaralhamento de Fisher-Yates, guardando apenas as
  // posições trocadas) e recusa listsize > maxvalue.
  const shuffle = function (maxvalue, listsize) {
    maxvalue = Math.floor(maxvalue);
    if (!(listsize <= maxvalue)) throw new RangeError("shuffle: listsize não pode ser maior que maxvalue");

    let trocas = new Map();
    let lista = [];

    for (let i = 0; i < listsize; i++) {
      let j = i + Math.floor(Math.random() * (maxvalue - i));
      let vi = trocas.has(i) ? trocas.get(i) : i;
      let vj = trocas.has(j) ? trocas.get(j) : j;
      trocas.set(j, vi);
      lista.push(vj);
    }

    return lista;
  };

  function inteiro(t) { // texto do campo -> inteiro não negativo, ou null
    t = String(t).trim();
    return /^\d+$/.test(t) ? Number(t) : null;
  }

  // janela do código: só um textarea, preenchido pelo bloco que a abriu
  window.appvshufflecodigo = function (id, p) {
    injetarCSS();
    var el = document.getElementById(id), ta = document.createElement('textarea');
    el.style.position = 'relative';
    ta.className = 'vsh-codigo';
    ta.readOnly = true;
    ta.spellcheck = false;
    ta.wrap = 'off';
    ta.setAttribute('aria-label', 'Código');
    ta.dataset.de = p.de;
    el.appendChild(ta);
  };

  window.appvshuffle = function (id, params) {
    params = params || {};
    var el = document.getElementById(id), win = el.closest('.win');
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML =
      '<div class="vsh">' +
        '<label>maxvalue<input type="text" inputmode="numeric" class="vsh-max" spellcheck="false" autocomplete="off"></label>' +
        '<hr>' +
        '<label>listsize<input type="text" inputmode="numeric" class="vsh-tam" spellcheck="false" autocomplete="off"></label>' +
        '<div class="vsh-info" role="status"></div>' +
      '</div>';
    var elMax = el.querySelector('.vsh-max'), elTam = el.querySelector('.vsh-tam'), elInfo = el.querySelector('.vsh-info');
    var dado = function (v) { return v === undefined || v === null ? '' : String(v); };
    elMax.value = dado(params.maxvalue);
    elTam.value = dado(params.listsize);

    var linhas = null;        // array recebida; null = sem entrada
    var tamanhoAntes = -1;    // número de linhas da última array recebida
    var primeira = true;      // a primeira array respeita os valores passados na chamada
    var origemAtual = null, espera = 0, enviou = false;
    var lista = null;         // último sorteio válido

    function problema(mx, tm) {
      if (mx === null || tm === null) return elMax.value.trim() === '' && elTam.value.trim() === '' ? 'No Data' : 'Invalid Values';
      if (tm > mx) return 'listsize > maxvalue';
      if (linhas && mx > linhas.length) return 'maxvalue > ' + linhas.length + ' linhas';
      if (tm > LIMITE) return 'listsize > ' + LIMITE;
      return null;
    }
    function esvaziar() { if (enviou) { enviou = false; saida.send([]); } }
    function sortear() {
      clearTimeout(espera); espera = 0;
      var mx = inteiro(elMax.value), tm = inteiro(elTam.value), msg = problema(mx, tm);
      lista = null;
      atualizarCodigo();
      if (msg) { elInfo.textContent = msg; esvaziar(); return; }
      lista = shuffle(mx, tm);
      atualizarCodigo();
      var r = linhas ? lista.map(function (i) { return linhas[i]; }) : lista;
      elInfo.textContent = linhas
        ? r.length + ' de ' + linhas.length + (linhas.length === 1 ? ' linha' : ' linhas') + ', em ordem aleatória'
        : r.length + (r.length === 1 ? ' número' : ' números') + ' de 0 a ' + (mx - 1) + ', sem repetir';
      enviou = true;
      saida.send(r);
    }
    [elMax, elTam].forEach(function (c) {
      c.addEventListener('input', function () { clearTimeout(espera); espera = setTimeout(sortear, PAUSA); });
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) sortear(); });
    });

    // ---- código equivalente ----
    function codigo() {
      var mx = inteiro(elMax.value), tm = inteiro(elTam.value);
      var c = 'let list = shuffle(' + (mx === null ? 'maxvalue' : mx) + ', ' + (tm === null ? 'listsize' : tm) + ');';
      if (!linhas) return c;
      return c + '\nlet newarr = [];\nfor (let i = 0; i < list.length; i++) {\n  newarr[i] = arr[list[i]];\n}';
    }
    function acharCodigo() {
      return Array.prototype.find.call(document.querySelectorAll('.vsh-codigo'), function (t) { return t.dataset.de === win.dataset.name; });
    }
    function atualizarCodigo() { var t = acharCodigo(); if (t) t.value = codigo(); }
    function abrirCodigo() {
      var nome = win.dataset.name, titulo = 'Código ' + nome;
      if (!acharCodigo()) {
        var g = win.classList.contains('maximized') && win._restore ? win._restore : win.style;
        var x = parseFloat(g.left), y = parseFloat(g.top), w = parseFloat(g.width), h = parseFloat(g.height);
        window.run(titulo, 'appvshufflecodigo', { de: nome }, Math.max(w, 380), 150, x, y + h + 26); // logo abaixo do bloco
        if (window.connect) window.connect(nome, titulo);
      }
      atualizarCodigo();
      // traz para a vista se estiver fora da tela, atrás de outra janela ou sob o bloco maximizado
      var t = acharCodigo(), r = t.getBoundingClientRect();
      var topo = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (window.center && (topo !== t || r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight)) window.center(titulo);
    }
    var aba = win.querySelector('.win-header-btns');
    if (aba) {
      // win-max: mesmo estilo dos outros botões, e o cabeçalho não arrasta a partir deles
      var novo = document.createElement('button');
      novo.className = 'win-max vsh-btn';
      novo.title = 'Sortear de novo';
      novo.textContent = '↻';
      novo.addEventListener('click', function (e) { e.stopPropagation(); sortear(); });
      aba.appendChild(novo);
      var bt = document.createElement('button');
      bt.className = 'win-max vsh-btn';
      bt.title = 'Mostrar o código: a chamada equivalente na DataT';
      bt.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4"/></svg>';
      bt.addEventListener('click', function (e) { e.stopPropagation(); abrirCodigo(); });
      aba.appendChild(bt);
    }

    // ---- ligações com outras janelas ----
    function receber(d) {
      if (d === undefined || d === null || (Array.isArray(d) && !d.length)) {
        // sem entrada (ou entrada vazia): volta a gerar só a lista de números
        linhas = null; tamanhoAntes = -1;
        sortear();
        return;
      }
      if (!Array.isArray(d)) { linhas = null; elInfo.textContent = 'Wrong Data Format'; lista = null; atualizarCodigo(); esvaziar(); return; }
      linhas = d;
      if (d.length !== tamanhoAntes) {
        // os campos vão para o número de linhas; na primeira tabela, valem os valores da chamada
        if (!(primeira && params.maxvalue !== undefined && params.maxvalue !== null)) elMax.value = d.length;
        if (!(primeira && params.listsize !== undefined && params.listsize !== null)) elTam.value = d.length;
        tamanhoAntes = d.length;
      }
      primeira = false;
      sortear();
    }
    var saida = window.dataout(id, 'shuffle');
    var entrada = window.datain(id, {
      data: function (d, origem) { origemAtual = origem.title; receber(d); },
      disconnect: function (origem) {
        if (origem.title !== origemAtual) return;
        // se houver outra janela ligada, passa a usar o dado dela
        var resto = entrada.all(), t = Object.keys(resto).pop();
        origemAtual = t === undefined ? null : t;
        receber(t === undefined ? undefined : resto[t]);
      }
    });
    sortear();
  };

  window.vshuffle = function (titulo, maxvalue, listsize, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'shuffle ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata, connect e a janela do código
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vshuffle: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.run(titulo, 'appvshuffle', { maxvalue: maxvalue, listsize: listsize }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre compacta, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 200; win._minH = 166;
    return win;
  };
})();

//
// -- BLOCO VISUAL: SLIDERS --------------------------------------------------------------
//
// Bloco do Canvas Infinito com um conjunto de sliders verticais, de 0 a 100, lado a lado. Cada
// slider tem um rótulo opcional (barra de cima) e um valor independente; os valores saem por dataout
// e também podem chegar por datain, movendo os sliders.
//
// Uso:  vsliders(titulo, valores, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "sliders 1", "sliders 2"...
//       valores     valores iniciais: um array, um slider por posição (com rótulos, se o array os
//                   tiver como propriedades, como a saída deste bloco), ou um objeto, em que as
//                   chaves viram os rótulos; sem ele: um slider em 0
//       w, h, x, y  tamanho e posição, como em rundoc()
//
//       Ex.:  vsliders(null, [20, 50, 80])
//             vsliders("Equalizador", { graves: 30, médios: 50, agudos: 70 })
//
// Saída:    sempre um array, com os valores na ordem dos sliders: [30, 50, 70]. Os sliders com
//           rótulo também viram propriedades desse array, como numa array associativa:
//           arr[0] e arr.graves valem 30. arr.length, for...of, map() etc. continuam vendo só os
//           valores, em ordem. Rótulos repetidos ganham " 2", " 3"...; rótulos que são só
//           algarismos não viram propriedade, porque se confundiriam com as posições.
//           (JSON.stringify mostra só os valores; os rótulos passam entre as janelas normalmente.)
//           Envia a cada mudança: arrastar, digitar um rótulo, criar ou remover um slider.
// Entrada:  um array ou um objeto, como em valores (um número sozinho vira um slider). Se a
//           quantidade ou os rótulos mudarem, os sliders são refeitos; senão, só se movem.
//           Valores fora de 0 a 100 são limitados à faixa; vazios contam como 0.
//
// No slider: arrastar o botão (ou clicar na trilha); com o slider em foco, as setas mudam de 1 em 1,
// Page Up / Page Down de 10 em 10, Home e End vão a 0 e 100.
//
(function () {
  'use strict';

  var LARGURA = 420, ALTURA = 440; // tamanho inicial, quando nenhum é informado
  var BARRA = 24;                  // altura da barra do rótulo
  var VW = 116, VH = 359;          // tamanho do desenho original de um slider
  var Y0 = 330, PASSO = 3;         // centro do botão em 0 (limiteinferior); unidades do desenho por ponto
  var seq = 0;

  var CSS =
    '.vsd{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:6px;overflow:hidden;' +
      'color:var(--text);font-size:12px;user-select:none;-webkit-user-select:none}' +
    '.vsd-fila{flex:1;min-height:0;display:flex;align-items:stretch;overflow-x:auto;overflow-y:hidden}' +
    // barra de rolagem quadrada e sem setas: ::-webkit-scrollbar no Chrome, Edge e Safari; no Firefox,
    // que não tem esses seletores, a fina do próprio navegador (sem setas). O Chrome ignora os seletores
    // ::-webkit-scrollbar quando scrollbar-color ou scrollbar-width valem outra coisa que auto, e o
    // canvas define as duas no .win-body (e scrollbar-color é herdada); por isso elas voltam a auto aqui.
    '.vsd-fila{scrollbar-width:auto;scrollbar-color:auto}' +
    '.vsd-fila::-webkit-scrollbar{height:8px;background:transparent}' +
    '.vsd-fila::-webkit-scrollbar-thumb{background:var(--muted);border-radius:0}' +
    '.vsd-fila::-webkit-scrollbar-thumb:hover{background:var(--text)}' +
    '.vsd-fila::-webkit-scrollbar-track{background:transparent;border-top:1px solid var(--win-border)}' +
    '.vsd-fila::-webkit-scrollbar-button{display:none;width:0;height:0}' +
    '@supports not selector(::-webkit-scrollbar){.vsd-fila{scrollbar-width:thin;scrollbar-color:var(--muted) transparent}}' +
    '.vsd-col{flex:none;display:flex;flex-direction:column}' +
    '.vsd-barra{flex:none;height:' + BARRA + 'px;display:flex;align-items:center;gap:2px;padding-right:6px}' +
    '.vsd-rot{flex:1;min-width:0;height:20px;padding:0 4px;font:inherit;color:var(--text);background:transparent;' +
      'border:1px solid transparent;border-radius:0;outline:none;user-select:text;-webkit-user-select:text}' +
    '.vsd-rot::placeholder{color:var(--muted);opacity:1}' +
    '.vsd-rot:hover{border-bottom-color:var(--muted)}' +
    '.vsd-rot:focus{border-color:var(--text);background:var(--win-bg)}' +
    '.vsd button{flex:none;display:flex;align-items:center;justify-content:center;padding:0;font:inherit;color:var(--muted);' +
      'background:transparent;border:0;cursor:pointer}' +
    '.vsd button:hover{color:var(--text)}' +
    '.vsd-x{width:18px;height:18px;font-size:14px}' +
    '.vsd-mais{width:28px;height:28px;font-size:20px;border:1px solid var(--muted)!important;margin:auto 0 auto 8px}' +
    '.vsd svg{flex:none;display:block;touch-action:none;outline:none;cursor:ns-resize}' +
    '.vsd svg:focus-visible{outline:1px dashed var(--accent);outline-offset:-2px}' +
    '.vsd-info{flex:none;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';

  function injetarCSS() {
    if (document.getElementById('vsd-css')) return;
    var s = document.createElement('style');
    s.id = 'vsd-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---- o desenho de um slider (o SVG enviado, com as cores do tema) ----
  var FIXO = (function () {
    var s = '<defs><clipPath id="vsd-hachura"><rect x="9" y="7" width="55" height="345"/></clipPath></defs>';
    s += '<g clip-path="url(#vsd-hachura)" style="stroke:var(--muted);stroke-width:1">';
    for (var y = 7 - 27; y <= 352; y += 3) s += '<line x1="64" y1="' + y + '" x2="9" y2="' + (y + 26.736) + '"/>';
    s += '</g>';
    s += '<rect x="114" width="2" height="359" style="fill:var(--muted)"/>';     // divisória
    s += '<rect x="35" y="27" width="4" height="306" style="fill:var(--text)"/>'; // trilha
    var marcas = '';
    for (var k = 0; k <= 20; k++) { // 21 marcas, de 5 em 5 pontos: longas em 0/50/100, médias em 25/75
      var w = k % 10 === 0 ? 26 : k % 5 === 0 ? 21 : 11;
      marcas += '<rect x="81" y="' + (29 + k * 15) + '" width="' + w + '" height="2"/>';
    }
    return s + '<g style="fill:var(--muted)">' + marcas + '</g>';
  })();
  var BOTAO = 'M58 329.052H50.1016V330.846H58V347H15V312H58V329.052Z';

  // ---- dados ----
  function num(v) {
    if (typeof v === 'number') return isFinite(v) ? v : NaN;
    if (typeof v === 'string' && /^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*$/i.test(v)) return parseFloat(v);
    if (v === '' || v === null || v === undefined) return 0;
    return NaN;
  }
  function posicao(k) { return /^(0|[1-9]\d*)$/.test(k); } // chave que é uma posição de array
  function limitar(v) { return Math.max(0, Math.min(100, v)); }
  function texto(v) { return String(Number(v.toPrecision(12))); }
  // array, objeto ou número -> [{rotulo, valor}], ou null se o formato não servir
  function lerValores(d) {
    var lista;
    if (typeof d === 'number' || typeof d === 'string') lista = [{ rotulo: '', valor: d }];
    else if (Array.isArray(d)) {
      lista = Array.from(d, function (v) { return { rotulo: '', valor: v }; });
      // rótulos guardados como propriedades do array, na ordem dos sliders (a saída deste bloco)
      var nomes = Object.keys(d).filter(function (k) { return !posicao(k); });
      if (nomes.length === lista.length) nomes.forEach(function (k, i) { lista[i].rotulo = k; });
      else {
        // só alguns sliders têm rótulo: cada rótulo vai para a próxima posição com o mesmo valor
        var n = 0;
        lista.forEach(function (it, i) {
          if (n < nomes.length && d[nomes[n]] === d[i] && nomes.length - n <= lista.length - i) it.rotulo = nomes[n++];
        });
      }
    }
    else if (d && typeof d === 'object') lista = Object.keys(d).map(function (k) { return { rotulo: /^\d+$/.test(k) ? '' : k, valor: d[k] }; });
    else return null;
    for (var i = 0; i < lista.length; i++) {
      var v = num(lista[i].valor);
      if (isNaN(v)) return null;
      lista[i].valor = limitar(v);
    }
    return lista;
  }

  window.appvsliders = function (id, params) {
    params = params || {};
    var el = document.getElementById(id);
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML = '<div class="vsd"><div class="vsd-fila"><button class="vsd-mais" title="Novo slider" aria-label="Novo slider">+</button></div>' +
      '<div class="vsd-info" role="status"></div></div>';
    var fila = el.querySelector('.vsd-fila'), mais = el.querySelector('.vsd-mais'), elInfo = el.querySelector('.vsd-info');

    var sliders = [];   // [{rotulo, valor, col, svg, botao, volume, numero, campo}]
    var quadro = 0, arrasto = null;

    // ---- saída ----
    function saidaAtual() { // array com os valores em ordem; os rótulos viram propriedades dele
      var arr = sliders.map(function (s) { return s.valor; });
      sliders.forEach(function (s) {
        var base = s.rotulo.trim(), k = base, n = 1;
        if (!base || posicao(base)) return;
        while (Object.prototype.hasOwnProperty.call(arr, k)) k = base + ' ' + (++n); // rótulo repetido
        arr[k] = s.valor;
      });
      return arr;
    }
    function enviar() {
      if (quadro) { cancelAnimationFrame(quadro); quadro = 0; }
      elInfo.textContent = sliders.length ? sliders.length + (sliders.length === 1 ? ' slider' : ' sliders') : 'sem sliders';
      saida.send(saidaAtual());
    }
    function agendar() { if (!quadro) quadro = requestAnimationFrame(function () { quadro = 0; enviar(); }); }

    // ---- desenho ----
    function mover(s) {
      var cy = Y0 - s.valor * PASSO;
      s.botao.setAttribute('transform', 'translate(0 ' + (cy - 330) + ')');
      s.volume.setAttribute('y', cy);
      s.volume.setAttribute('height', 351 - cy);
      s.numero.textContent = texto(s.valor);
      s.svg.setAttribute('aria-valuenow', s.valor);
    }
    function dimensionar() { // os sliders acompanham a altura da janela, sem distorcer
      var h = fila.clientHeight - BARRA;
      if (h <= 0) return;
      var w = h * VW / VH;
      sliders.forEach(function (s) { s.col.style.width = w + 'px'; s.svg.style.width = w + 'px'; s.svg.style.height = h + 'px'; });
    }
    function criar(rotulo, valor) {
      var s = { rotulo: rotulo || '', valor: valor || 0 };
      s.col = document.createElement('div');
      s.col.className = 'vsd-col';
      s.col.innerHTML =
        '<div class="vsd-barra"><input class="vsd-rot" placeholder="label" aria-label="Rótulo do slider" spellcheck="false" autocomplete="off">' +
          '<button class="vsd-x" title="Remover este slider" aria-label="Remover este slider">×</button></div>' +
        '<svg viewBox="0 0 ' + VW + ' ' + VH + '" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100">' + FIXO +
          '<rect class="vsd-vol" x="69" width="6" style="fill:var(--accent)"/>' +
          '<path class="vsd-bt" d="' + BOTAO + '" style="fill:var(--accent)"/>' +
          '<text x="82" y="350.16" style="fill:var(--text);font:bold 12px Arial,sans-serif"></text>' +
        '</svg>';
      s.svg = s.col.querySelector('svg');
      s.botao = s.col.querySelector('.vsd-bt');
      s.volume = s.col.querySelector('.vsd-vol');
      s.numero = s.col.querySelector('text');
      s.campo = s.col.querySelector('.vsd-rot');
      s.campo.value = s.rotulo;
      s.campo.addEventListener('input', function () { s.rotulo = s.campo.value; rotular(s); enviar(); });
      s.campo.addEventListener('keydown', function (e) { if (e.key === 'Enter') s.campo.blur(); });
      s.col.querySelector('.vsd-x').addEventListener('click', function () {
        sliders.splice(sliders.indexOf(s), 1);
        s.col.remove();
        sliders.forEach(rotular);
        enviar();
      });
      ligarArrasto(s);
      fila.insertBefore(s.col, mais);
      sliders.push(s);
      rotular(s);
      mover(s);
      return s;
    }
    function rotular(s) { s.svg.setAttribute('aria-label', s.rotulo.trim() || 'Slider ' + (sliders.indexOf(s) + 1)); }
    function refazer(lista) {
      sliders.forEach(function (s) { s.col.remove(); });
      sliders = [];
      lista.forEach(function (it) { criar(it.rotulo, it.valor); });
      dimensionar();
    }

    // ---- arrastar e teclado ----
    function valorEm(s, e) {
      var r = s.svg.getBoundingClientRect();
      var y = (e.clientY - r.top) * VH / r.height; // em unidades do desenho; já desconta o zoom do canvas
      return Math.round(limitar((Y0 - y) / PASSO));
    }
    function definir(s, v) {
      if (v === s.valor) return;
      s.valor = v;
      mover(s);
      agendar();
    }
    function ligarArrasto(s) {
      s.svg.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 || arrasto) return;
        var r = s.svg.getBoundingClientRect(), x = (e.clientX - r.left) * VW / r.width;
        if (x > 80) return; // as marcas e o número não são área de arraste
        e.preventDefault();
        s.svg.focus();
        s.svg.setPointerCapture(e.pointerId);
        arrasto = { id: e.pointerId, s: s };
        definir(s, valorEm(s, e)); // clicar na trilha leva o botão até ali
      });
      s.svg.addEventListener('pointermove', function (e) {
        if (arrasto && arrasto.s === s && e.pointerId === arrasto.id) definir(s, valorEm(s, e));
      });
      var soltar = function (e) {
        if (!arrasto || arrasto.s !== s || e.pointerId !== arrasto.id) return;
        arrasto = null;
        if (quadro) enviar();
      };
      s.svg.addEventListener('pointerup', soltar);
      s.svg.addEventListener('pointercancel', soltar);
      s.svg.addEventListener('keydown', function (e) {
        var passo = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[e.key];
        var v = passo !== undefined ? limitar(Math.round(s.valor) + passo) : e.key === 'Home' ? 0 : e.key === 'End' ? 100 : null;
        if (v === null) return;
        e.preventDefault();
        definir(s, v);
      });
    }

    mais.addEventListener('click', function () {
      var s = criar('', 0);
      dimensionar();
      fila.scrollLeft = fila.scrollWidth;
      s.campo.focus();
      enviar();
    });

    // ---- entrada ----
    function receber(d) {
      if (d === undefined || d === null) return;
      var lista = lerValores(d);
      if (!lista) { elInfo.textContent = 'Wrong Data Format'; return; }
      var igual = lista.length === sliders.length && lista.every(function (it, i) {
        return it.rotulo === sliders[i].rotulo.trim() || (!it.rotulo && !sliders[i].rotulo.trim());
      });
      if (igual) lista.forEach(function (it, i) { sliders[i].valor = it.valor; mover(sliders[i]); }); // só move
      else refazer(lista);
      enviar();
    }

    var saida = window.dataout(id, 'sliders');
    window.datain(id, { data: function (d) { receber(d); } });
    new ResizeObserver(dimensionar).observe(fila);

    var inicial = params.valores === undefined || params.valores === null ? [0] : params.valores;
    var lista = lerValores(inicial);
    if (!lista) { console.warn('vsliders: valores iniciais devem ser um array ou um objeto de números.'); lista = [{ rotulo: '', valor: 0 }]; }
    refazer(lista);
    enviar();
  };

  window.vsliders = function (titulo, valores, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'sliders ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata e connect
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vsliders: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.rundoc(titulo, 'appvsliders', { valores: valores }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre no tamanho padrão, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 120; win._minH = 200;
    return win;
  };
})();

//
// -- BLOCO VISUAL: MIDDLE SLIDERS -------------------------------------------------------
//
// Variação do vmiddlesliders para o Canvas Infinito: sliders verticais de -100 a +100, com o zero no meio.
// Cada slider tem um rótulo opcional e um botão de nivelamento: ligado, o slider volta sozinho ao
// zero, em cerca de 2 segundos, depois que é solto. Os valores saem por dataout e também podem
// chegar por datain, movendo os sliders.
//
// Uso:  vmiddlesliders(titulo, valores, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "middlesliders 1", "middlesliders 2"...
//       valores     valores iniciais: um array, um slider por posição (com rótulos, se o array os
//                   tiver como propriedades, como a saída deste bloco), ou um objeto, em que as
//                   chaves viram os rótulos; sem ele: um slider em 0
//       w, h, x, y  tamanho e posição, como em rundoc()
//
//       Ex.:  vmiddlesliders(null, [-50, 0, 50])
//             vmiddlesliders("Balanço", { esquerda: -20, direita: 20 })
//
// Saída:    sempre um array, com os valores na ordem dos sliders: [-20, 20]. Os sliders com rótulo
//           também viram propriedades desse array, como numa array associativa: arr[0] e
//           arr.esquerda valem -20. arr.length, for...of, map() etc. continuam vendo só os valores,
//           em ordem. Rótulos repetidos ganham " 2", " 3"...; rótulos que são só algarismos não
//           viram propriedade, porque se confundiriam com as posições.
//           (JSON.stringify mostra só os valores; os rótulos passam entre as janelas normalmente.)
//           Envia na hora a cada mudança de valor: durante o arraste, a cada passo da volta ao
//           zero, ao digitar um rótulo, criar ou remover um slider.
// Entrada:  um array ou um objeto, como em valores (um número sozinho vira um slider). Se a
//           quantidade ou os rótulos mudarem, os sliders são refeitos; senão, só se movem.
//           Valores fora de -100 a 100 são limitados à faixa; vazios contam como 0. Valores
//           recebidos não disparam a volta ao zero.
//
// No slider: arrastar o botão (ou clicar na trilha); com o slider em foco, as setas mudam de 1 em 1,
// Page Up / Page Down de 10 em 10, Home e End vão a -100 e 100, e 0 volta ao zero.
// Botão de nivelamento (à esquerda do rótulo): liga e desliga a volta ao zero; ao ligar, um slider
// fora do zero já começa a voltar. Pegar o botão do slider durante a volta interrompe a volta.
//
(function () {
  'use strict';

  var LARGURA = 420, ALTURA = 440; // tamanho inicial, quando nenhum é informado
  var BARRA = 24;                  // altura da barra do rótulo
  var VW = 116, VH = 359;          // tamanho do desenho original de um slider
  var Y0 = 180, PASSO = 1.5;       // centro do botão em 0 (meio da trilha); unidades do desenho por ponto
  var VOLTA = 2000;                // ms da volta ao zero
  var seq = 0;

  var CSS =
    '.vms{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:6px;overflow:hidden;' +
      'color:var(--text);font-size:12px;user-select:none;-webkit-user-select:none}' +
    '.vms-fila{flex:1;min-height:0;display:flex;align-items:stretch;overflow-x:auto;overflow-y:hidden}' +
    // barra de rolagem quadrada e sem setas: ::-webkit-scrollbar no Chrome, Edge e Safari; no Firefox,
    // que não tem esses seletores, a fina do próprio navegador (sem setas). O Chrome ignora os seletores
    // ::-webkit-scrollbar quando scrollbar-color ou scrollbar-width valem outra coisa que auto, e o
    // canvas define as duas no .win-body (e scrollbar-color é herdada); por isso elas voltam a auto aqui.
    '.vms-fila{scrollbar-width:auto;scrollbar-color:auto}' +
    '.vms-fila::-webkit-scrollbar{height:8px;background:transparent}' +
    '.vms-fila::-webkit-scrollbar-thumb{background:var(--muted);border-radius:0}' +
    '.vms-fila::-webkit-scrollbar-thumb:hover{background:var(--text)}' +
    '.vms-fila::-webkit-scrollbar-track{background:transparent;border-top:1px solid var(--win-border)}' +
    '.vms-fila::-webkit-scrollbar-button{display:none;width:0;height:0}' +
    '@supports not selector(::-webkit-scrollbar){.vms-fila{scrollbar-width:thin;scrollbar-color:var(--muted) transparent}}' +
    '.vms-col{flex:none;display:flex;flex-direction:column}' +
    '.vms-barra{flex:none;height:' + BARRA + 'px;display:flex;align-items:center;gap:2px;padding-right:6px}' +
    '.vms-rot{flex:1;min-width:0;height:20px;padding:0 4px;font:inherit;color:var(--text);background:transparent;' +
      'border:1px solid transparent;border-radius:0;outline:none;user-select:text;-webkit-user-select:text}' +
    '.vms-rot::placeholder{color:var(--muted);opacity:1}' +
    '.vms-rot:hover{border-bottom-color:var(--muted)}' +
    '.vms-rot:focus{border-color:var(--text);background:var(--win-bg)}' +
    '.vms button{flex:none;display:flex;align-items:center;justify-content:center;padding:0;font:inherit;color:var(--muted);' +
      'background:transparent;border:0;cursor:pointer}' +
    '.vms button:hover{color:var(--text)}' +
    '.vms-x{width:18px;height:18px;font-size:14px}' +
    '.vms-nivel{width:18px;height:18px;color:var(--muted)}' +
    '.vms-nivel.ligado,.vms-nivel.ligado:hover{background:var(--accent);color:var(--bg)}' +
    '.vms-mais{width:28px;height:28px;font-size:20px;border:1px solid var(--muted)!important;margin:auto 0 auto 8px}' +
    '.vms svg{flex:none;display:block;touch-action:none;outline:none;cursor:ns-resize}' +
    '.vms svg:focus-visible{outline:1px dashed var(--accent);outline-offset:-2px}' +
    '.vms-info{flex:none;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';

  function injetarCSS() {
    if (document.getElementById('vms-css')) return;
    var s = document.createElement('style');
    s.id = 'vms-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---- o desenho de um slider (o SVG enviado, com as cores do tema) ----
  var FIXO = (function () {
    var s = '<defs><clipPath id="vms-hachura"><rect x="9" y="7" width="55" height="345"/></clipPath></defs>';
    s += '<g clip-path="url(#vms-hachura)" style="stroke:var(--muted);stroke-width:1">';
    for (var y = 7 - 27; y <= 352; y += 3) s += '<line x1="64" y1="' + y + '" x2="9" y2="' + (y + 26.736) + '"/>';
    s += '</g>';
    s += '<rect x="114" width="2" height="359" style="fill:var(--muted)"/>';     // divisória
    s += '<rect x="35" y="27" width="4" height="306" style="fill:var(--text)"/>'; // trilha
    var marcas = '';
    for (var k = 0; k <= 20; k++) { // 21 marcas, de 5 em 5 pontos: longas em 0/50/100, médias em 25/75
      var w = k % 10 === 0 ? 26 : k % 5 === 0 ? 21 : 11;
      marcas += '<rect x="81" y="' + (29 + k * 15) + '" width="' + w + '" height="2"/>';
    }
    return s + '<g style="fill:var(--muted)">' + marcas + '</g>';
  })();
  // ícone de nivelamento: a linha do zero, com setas de cima e de baixo apontando para ela
  var ICONE = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M1 7h12M7 1v3.5M5 2.8 7 4.8l2-2M7 13V9.5M5 11.2l2-2 2 2"/></svg>';
  var BOTAO = 'M58 329.052H50.1016V330.846H58V347H15V312H58V329.052Z';

  // ---- dados ----
  function num(v) {
    if (typeof v === 'number') return isFinite(v) ? v : NaN;
    if (typeof v === 'string' && /^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*$/i.test(v)) return parseFloat(v);
    if (v === '' || v === null || v === undefined) return 0;
    return NaN;
  }
  function posicao(k) { return /^(0|[1-9]\d*)$/.test(k); } // chave que é uma posição de array
  function limitar(v) { return Math.max(-100, Math.min(100, v)); }
  function texto(v) { return String(Number(v.toPrecision(12))); }
  // array, objeto ou número -> [{rotulo, valor}], ou null se o formato não servir
  function lerValores(d) {
    var lista;
    if (typeof d === 'number' || typeof d === 'string') lista = [{ rotulo: '', valor: d }];
    else if (Array.isArray(d)) {
      lista = Array.from(d, function (v) { return { rotulo: '', valor: v }; });
      // rótulos guardados como propriedades do array, na ordem dos sliders (a saída deste bloco)
      var nomes = Object.keys(d).filter(function (k) { return !posicao(k); });
      if (nomes.length === lista.length) nomes.forEach(function (k, i) { lista[i].rotulo = k; });
      else {
        // só alguns sliders têm rótulo: cada rótulo vai para a próxima posição com o mesmo valor
        var n = 0;
        lista.forEach(function (it, i) {
          if (n < nomes.length && d[nomes[n]] === d[i] && nomes.length - n <= lista.length - i) it.rotulo = nomes[n++];
        });
      }
    }
    else if (d && typeof d === 'object') lista = Object.keys(d).map(function (k) { return { rotulo: /^\d+$/.test(k) ? '' : k, valor: d[k] }; });
    else return null;
    for (var i = 0; i < lista.length; i++) {
      var v = num(lista[i].valor);
      if (isNaN(v)) return null;
      lista[i].valor = limitar(v);
    }
    return lista;
  }

  window.appvmiddlesliders = function (id, params) {
    params = params || {};
    var el = document.getElementById(id);
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML = '<div class="vms"><div class="vms-fila"><button class="vms-mais" title="Novo slider" aria-label="Novo slider">+</button></div>' +
      '<div class="vms-info" role="status"></div></div>';
    var fila = el.querySelector('.vms-fila'), mais = el.querySelector('.vms-mais'), elInfo = el.querySelector('.vms-info');

    var sliders = [];   // [{rotulo, valor, col, svg, botao, volume, numero, campo}]
    var quadro = 0, arrasto = null;

    // ---- saída ----
    function saidaAtual() { // array com os valores em ordem; os rótulos viram propriedades dele
      var arr = sliders.map(function (s) { return s.valor; });
      sliders.forEach(function (s) {
        var base = s.rotulo.trim(), k = base, n = 1;
        if (!base || posicao(base)) return;
        while (Object.prototype.hasOwnProperty.call(arr, k)) k = base + ' ' + (++n); // rótulo repetido
        arr[k] = s.valor;
      });
      return arr;
    }
    function enviar() {
      if (quadro) { cancelAnimationFrame(quadro); quadro = 0; }
      elInfo.textContent = sliders.length ? sliders.length + (sliders.length === 1 ? ' slider' : ' sliders') : 'sem sliders';
      saida.send(saidaAtual());
    }

    // ---- desenho ----
    function mover(s) {
      var cy = Y0 - s.valor * PASSO;
      s.botao.setAttribute('transform', 'translate(0 ' + (cy - 330) + ')');
      s.volume.setAttribute('y', Math.min(cy, Y0)); // a barra vai do zero até o centro do botão
      s.volume.setAttribute('height', Math.abs(cy - Y0));
      s.numero.textContent = texto(s.valor);
      s.svg.setAttribute('aria-valuenow', s.valor);
    }
    function dimensionar() { // os sliders acompanham a altura da janela, sem distorcer
      var h = fila.clientHeight - BARRA;
      if (h <= 0) return;
      var w = h * VW / VH;
      sliders.forEach(function (s) { s.col.style.width = w + 'px'; s.svg.style.width = w + 'px'; s.svg.style.height = h + 'px'; });
    }
    function criar(rotulo, valor) {
      var s = { rotulo: rotulo || '', valor: valor || 0, nivelar: false, volta: 0 };
      s.col = document.createElement('div');
      s.col.className = 'vms-col';
      s.col.innerHTML =
        '<div class="vms-barra"><button class="vms-nivel" title="Nivelamento: volta ao zero ao soltar" aria-label="Nivelamento: volta ao zero ao soltar" aria-pressed="false">' + ICONE + '</button><input class="vms-rot" placeholder="label" aria-label="Rótulo do slider" spellcheck="false" autocomplete="off">' +
          '<button class="vms-x" title="Remover este slider" aria-label="Remover este slider">×</button></div>' +
        '<svg viewBox="0 0 ' + VW + ' ' + VH + '" tabindex="0" role="slider" aria-valuemin="-100" aria-valuemax="100">' + FIXO +
          '<rect class="vms-vol" x="69" width="6" style="fill:var(--accent)"/>' +
          '<path class="vms-bt" d="' + BOTAO + '" style="fill:var(--accent)"/>' +
          '<text x="82" y="350.16" style="fill:var(--text);font:bold 12px Arial,sans-serif"></text>' +
        '</svg>';
      s.svg = s.col.querySelector('svg[role="slider"]'); // o botão de nivelamento também tem um svg
      s.botao = s.col.querySelector('.vms-bt');
      s.volume = s.col.querySelector('.vms-vol');
      s.numero = s.col.querySelector('text');
      s.campo = s.col.querySelector('.vms-rot');
      var nivel = s.col.querySelector('.vms-nivel');
      nivel.addEventListener('click', function () {
        s.nivelar = !s.nivelar;
        nivel.classList.toggle('ligado', s.nivelar);
        nivel.setAttribute('aria-pressed', s.nivelar);
        if (s.nivelar) voltar(s); else parar(s);
      });
      s.campo.value = s.rotulo;
      s.campo.addEventListener('input', function () { s.rotulo = s.campo.value; rotular(s); enviar(); });
      s.campo.addEventListener('keydown', function (e) { if (e.key === 'Enter') s.campo.blur(); });
      s.col.querySelector('.vms-x').addEventListener('click', function () {
        parar(s);
        sliders.splice(sliders.indexOf(s), 1);
        s.col.remove();
        sliders.forEach(rotular);
        enviar();
      });
      ligarArrasto(s);
      fila.insertBefore(s.col, mais);
      sliders.push(s);
      rotular(s);
      mover(s);
      return s;
    }
    function rotular(s) { s.svg.setAttribute('aria-label', s.rotulo.trim() || 'Slider ' + (sliders.indexOf(s) + 1)); }
    function refazer(lista) {
      sliders.forEach(function (s) { parar(s); s.col.remove(); });
      sliders = [];
      lista.forEach(function (it) { criar(it.rotulo, it.valor); });
      dimensionar();
    }

    // ---- arrastar e teclado ----
    function valorEm(s, e) {
      var r = s.svg.getBoundingClientRect();
      var y = (e.clientY - r.top) * VH / r.height; // em unidades do desenho; já desconta o zoom do canvas
      return Math.round(limitar((Y0 - y) / PASSO));
    }
    function definir(s, v) {
      if (v === s.valor) return;
      s.valor = v;
      mover(s);
      enviar(); // na hora: quem segura o slider numa posição precisa que o valor já tenha saído
    }

    // ---- volta ao zero ----
    function parar(s) { if (s.volta) { cancelAnimationFrame(s.volta); s.volta = 0; } }
    function voltar(s) {
      parar(s);
      if (!s.nivelar || s.valor === 0 || (arrasto && arrasto.s === s)) return;
      var v0 = s.valor, t0 = performance.now();
      var passo = function (t) {
        var p = Math.min(1, (t - t0) / VOLTA), e = 1 - Math.pow(1 - p, 3); // desacelera ao chegar
        s.volta = p < 1 ? requestAnimationFrame(passo) : 0;
        definir(s, Math.round(v0 * (1 - e)));
      };
      s.volta = requestAnimationFrame(passo);
    }
    function ligarArrasto(s) {
      s.svg.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 || arrasto) return;
        var r = s.svg.getBoundingClientRect(), x = (e.clientX - r.left) * VW / r.width;
        if (x > 80) return; // as marcas e o número não são área de arraste
        e.preventDefault();
        s.svg.focus();
        s.svg.setPointerCapture(e.pointerId);
        parar(s); // pegar o botão interrompe a volta ao zero
        arrasto = { id: e.pointerId, s: s };
        definir(s, valorEm(s, e)); // clicar na trilha leva o botão até ali
      });
      s.svg.addEventListener('pointermove', function (e) {
        if (arrasto && arrasto.s === s && e.pointerId === arrasto.id) definir(s, valorEm(s, e));
      });
      var soltar = function (e) {
        if (!arrasto || arrasto.s !== s || e.pointerId !== arrasto.id) return;
        arrasto = null;
        if (quadro) enviar();
        voltar(s);
      };
      s.svg.addEventListener('pointerup', soltar);
      s.svg.addEventListener('pointercancel', soltar);
      s.svg.addEventListener('keydown', function (e) {
        var passo = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[e.key];
        var v = passo !== undefined ? limitar(Math.round(s.valor) + passo)
          : e.key === 'Home' ? -100 : e.key === 'End' ? 100 : e.key === '0' ? 0 : null;
        if (v === null) return;
        e.preventDefault();
        parar(s);
        definir(s, v);
      });
      s.svg.addEventListener('keyup', function () { voltar(s); }); // pelo teclado, "soltar" é largar a tecla
    }

    mais.addEventListener('click', function () {
      var s = criar('', 0);
      dimensionar();
      fila.scrollLeft = fila.scrollWidth;
      s.campo.focus();
      enviar();
    });

    // ---- entrada ----
    function receber(d) {
      if (d === undefined || d === null) return;
      var lista = lerValores(d);
      if (!lista) { elInfo.textContent = 'Wrong Data Format'; return; }
      var igual = lista.length === sliders.length && lista.every(function (it, i) {
        return it.rotulo === sliders[i].rotulo.trim() || (!it.rotulo && !sliders[i].rotulo.trim());
      });
      if (igual) lista.forEach(function (it, i) { parar(sliders[i]); sliders[i].valor = it.valor; mover(sliders[i]); }); // só move
      else refazer(lista);
      enviar();
    }

    var saida = window.dataout(id, 'middlesliders');
    window.datain(id, { data: function (d) { receber(d); } });
    new ResizeObserver(dimensionar).observe(fila);

    var inicial = params.valores === undefined || params.valores === null ? [0] : params.valores;
    var lista = lerValores(inicial);
    if (!lista) { console.warn('vmiddlesliders: valores iniciais devem ser um array ou um objeto de números.'); lista = [{ rotulo: '', valor: 0 }]; }
    refazer(lista);
    enviar();
  };

  window.vmiddlesliders = function (titulo, valores, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'middlesliders ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata e connect
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vmiddlesliders: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.rundoc(titulo, 'appvmiddlesliders', { valores: valores }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre no tamanho padrão, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 120; win._minH = 200;
    return win;
  };
})();

//
// -- BLOCO VISUAL: STICK ----------------------------------------------------------------
//
// Bloco do Canvas Infinito com um ou mais joysticks lado a lado. Em cada um, o ponto (posição) é
// arrastado pelo quadro; uma linha (eixo) o liga ao centro, e um círculo hachurado (dimensão) usa o
// eixo como raio. Embaixo aparecem a posição cartesiana (x, y, de -1 a 1, com 0,0 no centro e y para
// cima) e a polar (a: ângulo em graus, m: módulo, o tamanho do eixo).
//
// Uso:  vstick(titulo, valores, w, h, x, y)      (todos opcionais; null = padrão)
//
//       titulo      título da janela; sem ele: "stick 1", "stick 2"...
//       valores     posições iniciais: um array, um joystick por item, ou um objeto, em que as
//                   chaves viram os rótulos; cada item é {x, y}, {a, m} ou [x, y]; sem ele: um
//                   joystick no centro
//       w, h, x, y  tamanho e posição, como em rundoc()
//
//       Ex.:  vstick(null, [{ x: 0.5, y: -0.5 }])
//             vstick("Controles", { esquerdo: { x: 0, y: 1 }, direito: { a: 45, m: 1 } })
//
// Saída:    um array com um objeto {x, y, a, m} por joystick, na ordem em que aparecem:
//           [{ x: 0.6, y: -0.53, a: -41, m: 0.8 }]. x, y e m com 2 casas; a em graus inteiros, de
//           -180 a 180, 0 apontando para a direita e crescendo no sentido anti-horário. m vai de 0
//           a 1,41 (nos cantos). Os joysticks com rótulo também viram propriedades desse array, como
//           no vsliders: arr[0] e arr.esquerdo são o mesmo {x, y, a, m}. Como é um array de
//           objetos, serve também como tabela para os outros blocos (colunas x, y, a, m).
//           Envia na hora a cada mudança: durante o arraste, a cada passo da volta ao centro, ao
//           digitar um rótulo, criar ou remover um joystick.
// Entrada:  um array ou um objeto, como em valores. Se a quantidade ou os rótulos mudarem, os
//           joysticks são refeitos; senão, só se movem. Posições fora do quadro são limitadas a
//           ele. Valores recebidos não disparam a volta ao centro.
//
// No joystick: arrastar o ponto (ou clicar em qualquer lugar do quadro, que leva o ponto até ali);
// com o joystick em foco, as setas movem 0,05 e a tecla 0 volta ao centro.
// Botão de centralização (à esquerda do rótulo): liga e desliga a volta ao centro, em cerca de 2
// segundos, depois que o ponto é solto; ao ligar, um ponto fora do centro já começa a voltar.
// Pegar o ponto durante a volta interrompe a volta.
//
(function () {
  'use strict';

  var LARGURA = 440, ALTURA = 440; // tamanho inicial, quando nenhum é informado
  var BARRA = 24;                  // altura da barra do rótulo
  var VW = 361, VH = 359;          // tamanho do desenho original de um joystick
  var C = 180, R = 171;            // centro do quadro e distância do centro até a borda (valor 1)
  var VOLTA = 2000;                // ms da volta ao centro
  var seq = 0;

  var CSS =
    '.vst{position:absolute;inset:0;padding:8px;display:flex;flex-direction:column;gap:6px;overflow:hidden;' +
      'color:var(--text);font-size:12px;user-select:none;-webkit-user-select:none}' +
    '.vst-fila{flex:1;min-height:0;display:flex;align-items:stretch;overflow-x:auto;overflow-y:hidden}' +
    // barra de rolagem quadrada e sem setas (ver vsliders): o canvas define scrollbar-color e
    // scrollbar-width no .win-body, e o Chrome só usa ::-webkit-scrollbar com as duas em auto
    '.vst-fila{scrollbar-width:auto;scrollbar-color:auto}' +
    '.vst-fila::-webkit-scrollbar{height:8px;background:transparent}' +
    '.vst-fila::-webkit-scrollbar-thumb{background:var(--muted);border-radius:0}' +
    '.vst-fila::-webkit-scrollbar-thumb:hover{background:var(--text)}' +
    '.vst-fila::-webkit-scrollbar-track{background:transparent;border-top:1px solid var(--win-border)}' +
    '.vst-fila::-webkit-scrollbar-button{display:none;width:0;height:0}' +
    '@supports not selector(::-webkit-scrollbar){.vst-fila{scrollbar-width:thin;scrollbar-color:var(--muted) transparent}}' +
    '.vst-col{flex:none;display:flex;flex-direction:column}' +
    '.vst-barra{flex:none;height:' + BARRA + 'px;display:flex;align-items:center;gap:2px;padding-right:6px}' +
    '.vst-rot{flex:1;min-width:0;height:20px;padding:0 4px;font:inherit;color:var(--text);background:transparent;' +
      'border:1px solid transparent;border-radius:0;outline:none;user-select:text;-webkit-user-select:text}' +
    '.vst-rot::placeholder{color:var(--muted);opacity:1}' +
    '.vst-rot:hover{border-bottom-color:var(--muted)}' +
    '.vst-rot:focus{border-color:var(--text);background:var(--win-bg)}' +
    '.vst button{flex:none;display:flex;align-items:center;justify-content:center;padding:0;font:inherit;color:var(--muted);' +
      'background:transparent;border:0;cursor:pointer}' +
    '.vst button:hover{color:var(--text)}' +
    '.vst-x{width:18px;height:18px;font-size:14px}' +
    '.vst-centro{width:18px;height:18px}' +
    '.vst-centro.ligado,.vst-centro.ligado:hover{background:var(--accent);color:var(--bg)}' +
    '.vst-mais{width:28px;height:28px;font-size:20px;border:1px solid var(--muted)!important;margin:auto 0 auto 8px}' +
    '.vst svg.vst-quadro{flex:none;display:block;touch-action:none;outline:none;cursor:crosshair}' +
    '.vst svg.vst-quadro:focus-visible{outline:1px dashed var(--accent);outline-offset:-2px}' +
    '.vst-info{flex:none;line-height:16px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';

  function injetarCSS() {
    if (document.getElementById('vst-css')) return;
    var s = document.createElement('style');
    s.id = 'vst-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ícone de volta ao zero: o mesmo do vmiddlesliders (a linha do zero, com setas de cima e de baixo
  // apontando para ela), para que o recurso tenha o mesmo desenho em todos os blocos
  var ICONE = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M1 7h12M7 1v3.5M5 2.8 7 4.8l2-2M7 13V9.5M5 11.2l2-2 2 2"/></svg>';

  // ---- o desenho de um joystick (o SVG enviado, com as cores do tema) ----
  function desenhoFixo(id) {
    var s = '<defs>' +
      '<clipPath id="' + id + '-q"><rect x="9" y="8" width="342" height="343"/></clipPath>' +
      '<pattern id="' + id + '-h" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
        '<line x1="0.5" y1="0" x2="0.5" y2="4" style="stroke:var(--muted);stroke-width:1"/></pattern>' +
      '</defs>';
    s += '<rect x="359" width="2" height="359" style="fill:var(--muted)"/>';                                        // divisória
    s += '<g clip-path="url(#' + id + '-q)"><circle class="vst-dim" cx="' + C + '" cy="' + C + '" r="0" fill="url(#' + id + '-h)" ' +
      'style="stroke:var(--muted);stroke-width:1"/></g>';                                                          // dimensão
    s += '<rect x="8.5" y="7.5" width="343" height="344" style="fill:none;stroke:var(--text);stroke-width:1"/>';    // quadro
    s += '<line x1="179.5" y1="352" x2="179.5" y2="7" style="stroke:var(--text);stroke-width:1"/>';                 // eixos
    s += '<line x1="352.5" y1="180" x2="7.5" y2="180" style="stroke:var(--text);stroke-width:1"/>';
    var rot = function (x, t) { return '<text x="' + x + '" y="344" style="fill:var(--accent);font:bold 12px Arial,sans-serif">' + t + '</text>'; };
    var val = function (x, c) { return '<text class="vst-' + c + '" x="' + x + '" y="344" style="fill:var(--text);font:bold 12px Arial,sans-serif"></text>'; };
    s += rot(16, 'X') + val(28, 'vx') + rot(74, 'Y') + val(86, 'vy') + rot(250, 'A') + val(262, 'va') + rot(300, 'M') + val(312, 'vm');
    s += '<line class="vst-eixo" x1="' + C + '" y1="' + C + '" style="stroke:var(--accent);stroke-width:3"/>';      // eixo
    s += '<circle cx="' + C + '" cy="' + C + '" r="4.5" style="fill:var(--accent)"/>';                              // centro
    s += '<circle class="vst-pos" r="6" style="fill:var(--accent)"/>';                                             // posição
    return s;
  }

  // ---- valores ----
  function n2(v) { return Math.round(v * 100) / 100 || 0; } // 2 casas, sem -0
  function limitar(v) { return Math.max(-1, Math.min(1, v)); }
  function polar(x, y) { return { a: Math.round(Math.atan2(y, x) * 180 / Math.PI) || 0, m: n2(Math.hypot(x, y)) }; }
  function registro(x, y) { var p = polar(x, y); return { x: n2(x), y: n2(y), a: p.a, m: p.m }; }
  function num(v) {
    if (typeof v === 'number') return isFinite(v) ? v : NaN;
    if (typeof v === 'string' && /^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*$/i.test(v)) return parseFloat(v);
    return NaN;
  }
  function posicao(k) { return /^(0|[1-9]\d*)$/.test(k); } // chave que é uma posição de array
  // um item -> {x, y}, ou null: {x, y} (tem prioridade), {a, m} ou [x, y]
  function lerItem(it) {
    var x, y;
    if (Array.isArray(it)) { x = num(it[0]); y = num(it[1]); }
    else if (it && typeof it === 'object') {
      if ('x' in it || 'y' in it) { x = num(it.x === undefined ? 0 : it.x); y = num(it.y === undefined ? 0 : it.y); }
      else if ('a' in it || 'm' in it) {
        var a = num(it.a === undefined ? 0 : it.a) * Math.PI / 180, m = num(it.m === undefined ? 0 : it.m);
        x = m * Math.cos(a); y = m * Math.sin(a);
      } else return null;
    } else return null;
    if (isNaN(x) || isNaN(y)) return null;
    return { x: limitar(x), y: limitar(y) };
  }
  // array (com rótulos como propriedades) ou objeto -> [{rotulo, x, y}], ou null
  function lerValores(d) {
    var lista, i, p;
    if (Array.isArray(d)) {
      lista = [];
      for (i = 0; i < d.length; i++) { p = lerItem(d[i]); if (!p) return null; lista.push({ rotulo: '', x: p.x, y: p.y }); }
      var nomes = Object.keys(d).filter(function (k) { return !posicao(k); });
      var igual = function (k, i) { var q = lerItem(d[k]); return q && q.x === lista[i].x && q.y === lista[i].y; };
      if (nomes.length === lista.length) nomes.forEach(function (k, i) { lista[i].rotulo = k; });
      else { // só alguns têm rótulo: cada rótulo vai para a próxima posição com o mesmo valor
        var n = 0;
        lista.forEach(function (it, i) { if (n < nomes.length && igual(nomes[n], i) && nomes.length - n <= lista.length - i) it.rotulo = nomes[n++]; });
      }
      return lista;
    }
    if (d && typeof d === 'object') {
      lista = [];
      var ks = Object.keys(d);
      for (i = 0; i < ks.length; i++) { p = lerItem(d[ks[i]]); if (!p) return null; lista.push({ rotulo: posicao(ks[i]) ? '' : ks[i], x: p.x, y: p.y }); }
      return lista;
    }
    return null;
  }

  window.appvstick = function (id, params) {
    params = params || {};
    var el = document.getElementById(id);
    injetarCSS();
    el.style.position = 'relative';
    el.innerHTML = '<div class="vst"><div class="vst-fila"><button class="vst-mais" title="Novo joystick" aria-label="Novo joystick">+</button></div>' +
      '<div class="vst-info" role="status"></div></div>';
    var fila = el.querySelector('.vst-fila'), mais = el.querySelector('.vst-mais'), elInfo = el.querySelector('.vst-info');
    var sticks = [], arrasto = null, nseq = 0;

    // ---- saída ----
    function saidaAtual() { // array de {x, y, a, m}; os rótulos viram propriedades dele
      var arr = sticks.map(function (s) { return registro(s.x, s.y); });
      sticks.forEach(function (s, i) {
        var base = s.rotulo.trim(), k = base, n = 1;
        if (!base || posicao(base)) return;
        while (Object.prototype.hasOwnProperty.call(arr, k)) k = base + ' ' + (++n); // rótulo repetido
        arr[k] = registro(s.x, s.y);
      });
      return arr;
    }
    function enviar() {
      elInfo.textContent = sticks.length ? sticks.length + (sticks.length === 1 ? ' joystick' : ' joysticks') : 'sem joysticks';
      saida.send(saidaAtual());
    }

    // ---- desenho ----
    function mover(s) {
      var px = C + s.x * R, py = C - s.y * R, r = registro(s.x, s.y);
      s.pos.setAttribute('cx', px); s.pos.setAttribute('cy', py);
      s.eixo.setAttribute('x2', px); s.eixo.setAttribute('y2', py);
      s.dim.setAttribute('r', Math.hypot(px - C, py - C));
      s.vx.textContent = r.x; s.vy.textContent = r.y; s.va.textContent = r.a; s.vm.textContent = r.m;
      s.svg.setAttribute('aria-valuetext', 'x ' + r.x + ', y ' + r.y + ', ângulo ' + r.a + ', módulo ' + r.m);
    }
    function dimensionar() { // os joysticks acompanham a altura da janela, sem distorcer
      var h = fila.clientHeight - BARRA;
      if (h <= 0) return;
      var w = h * VW / VH;
      sticks.forEach(function (s) { s.col.style.width = w + 'px'; s.svg.style.width = w + 'px'; s.svg.style.height = h + 'px'; });
    }
    function rotular(s) { s.svg.setAttribute('aria-label', s.rotulo.trim() || 'Joystick ' + (sticks.indexOf(s) + 1)); }
    function criar(rotulo, x, y) {
      var s = { rotulo: rotulo || '', x: x || 0, y: y || 0, centrar: false, volta: 0 };
      s.col = document.createElement('div');
      s.col.className = 'vst-col';
      s.col.innerHTML =
        '<div class="vst-barra"><button class="vst-centro" title="Volta ao centro ao soltar" aria-label="Volta ao centro ao soltar" aria-pressed="false">' + ICONE + '</button>' +
          '<input class="vst-rot" placeholder="label" aria-label="Rótulo do joystick" spellcheck="false" autocomplete="off">' +
          '<button class="vst-x" title="Remover este joystick" aria-label="Remover este joystick">×</button></div>' +
        '<svg class="vst-quadro" viewBox="0 0 ' + VW + ' ' + VH + '" tabindex="0" role="application">' + desenhoFixo(id + '-' + (++nseq)) + '</svg>';
      s.svg = s.col.querySelector('svg.vst-quadro');
      s.pos = s.svg.querySelector('.vst-pos'); s.eixo = s.svg.querySelector('.vst-eixo'); s.dim = s.svg.querySelector('.vst-dim');
      s.vx = s.svg.querySelector('.vst-vx'); s.vy = s.svg.querySelector('.vst-vy'); s.va = s.svg.querySelector('.vst-va'); s.vm = s.svg.querySelector('.vst-vm');
      s.campo = s.col.querySelector('.vst-rot');
      s.campo.value = s.rotulo;
      s.campo.addEventListener('input', function () { s.rotulo = s.campo.value; rotular(s); enviar(); });
      s.campo.addEventListener('keydown', function (e) { if (e.key === 'Enter') s.campo.blur(); });
      var bt = s.col.querySelector('.vst-centro');
      bt.addEventListener('click', function () {
        s.centrar = !s.centrar;
        bt.classList.toggle('ligado', s.centrar);
        bt.setAttribute('aria-pressed', s.centrar);
        if (s.centrar) voltar(s); else parar(s);
      });
      s.col.querySelector('.vst-x').addEventListener('click', function () {
        parar(s);
        sticks.splice(sticks.indexOf(s), 1);
        s.col.remove();
        sticks.forEach(rotular);
        enviar();
      });
      ligarArrasto(s);
      fila.insertBefore(s.col, mais);
      sticks.push(s);
      rotular(s);
      mover(s);
      return s;
    }
    function refazer(lista) {
      sticks.forEach(function (s) { parar(s); s.col.remove(); });
      sticks = [];
      lista.forEach(function (it) { criar(it.rotulo, it.x, it.y); });
      dimensionar();
    }

    // ---- mudar a posição ----
    function definir(s, x, y) {
      x = limitar(x); y = limitar(y);
      var antes = registro(s.x, s.y);
      s.x = x; s.y = y;
      mover(s);
      var r = registro(x, y);
      if (r.x !== antes.x || r.y !== antes.y) enviar(); // na hora, a cada mudança do valor enviado
    }
    function parar(s) { if (s.volta) { cancelAnimationFrame(s.volta); s.volta = 0; } }
    function voltar(s) { // volta ao centro, desacelerando ao chegar
      parar(s);
      if (!s.centrar || (s.x === 0 && s.y === 0) || (arrasto && arrasto.s === s)) return;
      var x0 = s.x, y0 = s.y, t0 = performance.now();
      var passo = function (t) {
        var p = Math.min(1, (t - t0) / VOLTA), k = Math.pow(1 - p, 3);
        s.volta = p < 1 ? requestAnimationFrame(passo) : 0;
        definir(s, p < 1 ? x0 * k : 0, p < 1 ? y0 * k : 0);
      };
      s.volta = requestAnimationFrame(passo);
    }
    function pontoEm(s, e) {
      var r = s.svg.getBoundingClientRect(); // já desconta o zoom do canvas
      var px = (e.clientX - r.left) * VW / r.width, py = (e.clientY - r.top) * VH / r.height;
      return { x: (px - C) / R, y: (C - py) / R };
    }
    function ligarArrasto(s) {
      s.svg.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 || arrasto) return;
        var r = s.svg.getBoundingClientRect(), px = (e.clientX - r.left) * VW / r.width, py = (e.clientY - r.top) * VH / r.height;
        if (px < 4 || px > 356 || py < 3 || py > 330) return; // fora do quadro, ou na faixa dos números
        e.preventDefault();
        s.svg.focus();
        s.svg.setPointerCapture(e.pointerId);
        parar(s); // pegar o ponto interrompe a volta ao centro
        arrasto = { id: e.pointerId, s: s };
        var p = pontoEm(s, e);
        definir(s, p.x, p.y); // clicar no quadro leva o ponto até ali
      });
      s.svg.addEventListener('pointermove', function (e) {
        if (!arrasto || arrasto.s !== s || e.pointerId !== arrasto.id) return;
        var p = pontoEm(s, e);
        definir(s, p.x, p.y);
      });
      var soltar = function (e) {
        if (!arrasto || arrasto.s !== s || e.pointerId !== arrasto.id) return;
        arrasto = null;
        voltar(s);
      };
      s.svg.addEventListener('pointerup', soltar);
      s.svg.addEventListener('pointercancel', soltar);
      s.svg.addEventListener('keydown', function (e) {
        var d = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
        if (!d && e.key !== '0') return;
        e.preventDefault();
        parar(s);
        if (d) definir(s, n2(s.x + d[0] * 0.05), n2(s.y + d[1] * 0.05)); else definir(s, 0, 0);
      });
      s.svg.addEventListener('keyup', function () { voltar(s); }); // pelo teclado, "soltar" é largar a tecla
    }

    mais.addEventListener('click', function () {
      var s = criar('', 0, 0);
      dimensionar();
      fila.scrollLeft = fila.scrollWidth;
      s.campo.focus();
      enviar();
    });

    // ---- entrada ----
    function receber(d) {
      if (d === undefined || d === null) return;
      var lista = lerValores(d);
      if (!lista) { elInfo.textContent = 'Wrong Data Format'; return; }
      var igual = lista.length === sticks.length && lista.every(function (it, i) {
        return it.rotulo === sticks[i].rotulo.trim() || (!it.rotulo && !sticks[i].rotulo.trim());
      });
      if (igual) lista.forEach(function (it, i) { var s = sticks[i]; parar(s); s.x = it.x; s.y = it.y; mover(s); }); // só move
      else refazer(lista);
      enviar();
    }

    var saida = window.dataout(id, 'stick');
    window.datain(id, { data: function (d) { receber(d); } });
    new ResizeObserver(dimensionar).observe(fila);

    var lista = params.valores === undefined || params.valores === null ? [{ rotulo: '', x: 0, y: 0 }] : lerValores(params.valores);
    if (!lista) { console.warn('vstick: valores iniciais devem ser um array ou um objeto de posições ({x, y}, {a, m} ou [x, y]).'); lista = [{ rotulo: '', x: 0, y: 0 }]; }
    refazer(lista);
    enviar();
  };

  window.vstick = function (titulo, valores, w, h, x, y) {
    var existe = function (t) { return window.exist && window.exist(t); };
    titulo = titulo === undefined || titulo === null ? '' : String(titulo).trim();
    if (!titulo) { do { titulo = 'stick ' + (++seq); } while (existe(titulo)); }
    else if (existe(titulo)) { // títulos iguais confundiriam linkdata e connect
      var base = titulo, k = 1;
      do { titulo = base + ' ' + (++k); } while (existe(titulo));
      console.warn('vstick: já existe uma janela "' + base + '"; a nova se chama "' + titulo + '".');
    }
    var pos = [w, h, x, y].map(function (v) { return v === null ? undefined : v; });
    var semPos = pos.every(function (v) { return v === undefined; });
    if (!semPos) {
      if (pos[0] === undefined) pos[0] = LARGURA;
      if (pos[1] === undefined) pos[1] = ALTURA;
    }
    var win = window.rundoc(titulo, 'appvstick', { valores: valores }, pos[0], pos[1], pos[2], pos[3]);
    // sem tamanho informado nem posição já gravada para este título: abre no tamanho padrão, no mesmo centro
    var gravada = null;
    try { gravada = localStorage.getItem('infcanvas:' + titulo.toLowerCase()); } catch (e) {}
    if (semPos && !gravada) {
      var s = win.style;
      s.left = parseFloat(s.left) + (parseFloat(s.width) - LARGURA) / 2 + 'px';
      s.top = parseFloat(s.top) + (parseFloat(s.height) - ALTURA) / 2 + 'px';
      s.width = LARGURA + 'px';
      s.height = ALTURA + 'px';
    }
    win._minW = 160; win._minH = 200;
    return win;
  };
})();