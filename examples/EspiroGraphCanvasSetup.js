
code("https://omnicode.vercel.app/examples/EspiroGraph.js", "P5", 510, 780, -510, -960, "EspiroGraph");

vrescale("Radianos", [0, 200], [0.02, 0.4], null, 460, 230, -1050, -900);
vsliders("Registros", { a: 0, ra: 4, rb: 15 }, 510, 420, -1170, -600);

linkdata("Registros", "Radianos");
linkdata("Radianos", "EspiroGraph");


setTimeout(function () {
    setZoom(.65);
    center("EspiroGraph");
    samewindowcoderun("EspiroGraph");
}, 2000);
