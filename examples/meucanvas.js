window.minhafuncao = function(id, params) {
    document.getElementById(id).innerHTML = "Hello World";
}

let parametros = {}
rundoc("Minha Janela", "minhafuncao", parametros);
center("Minha Janela");

// Selecione "Canvas" nas modalidades de código
// Selecione "Run" para executar