let mapaActual = 1;

function cambiarMapa() {
    let mapa = document.getElementById("mapa");
    if(mapaActual === 1){
        mapa.src = "localidad kennedy.jpg";
        mapaActual = 2;
    } else {
        mapa.src = "kennedy.jpg";
        mapaActual = 1;
    }
}
let acc = document.getElementsByClassName("accordion");

for(let i=0;i<acc.length;i++){

acc[i].addEventListener("click", function(){

let panel = this.nextElementSibling;

if(panel.style.display === "block"){

panel.style.display = "none";
}else{

panel.style.display = "block";

}

});
}

let rutas = {

"8-1": {lat:4.6273, lon:-74.1568},
"8-2": {lat:4.6290, lon:-74.1587},
"8-5": {lat:4.6472, lon:-74.1736},
"8-6": {lat:4.6068, lon:-74.1509},
"9-4": {lat:4.6425, lon:-74.1652},

};

function calcularDistancia(lat1, lon1, lat2, lon2) {

let R = 6371;

let dLat = (lat2 - lat1) * Math.PI / 180;
let dLon = (lon2 - lon1) * Math.PI / 180;

let a =
Math.sin(dLat/2) * Math.sin(dLat/2) +
Math.cos(lat1 * Math.PI / 180) * 
Math.cos(lat2 * Math.PI / 180) *
Math.sin(dLon/2) * Math.sin(dLon/2);

let c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

return R * c;

}

function analisis(){

    let panel = document.querySelector(".panel");
    if(panel && panel.style.display !== "block"){
        panel.style.display = "block";
    }

    let seleccionadas = document.querySelectorAll("input[type='checkbox']:checked");

    if(seleccionadas.length < 2){
        document.getElementById("resultado").innerHTML =
        "Seleccione al menos dos rutas";
        return;

    }

let r1 = seleccionadas[0].value;
let r2 = seleccionadas[1].value;

let lat1 = rutas[r1].lat;
let lon1 = rutas[r1].lon;

let lat2 = rutas[r2].lat;
let lon2 = rutas[r2].lon;

let distancia = calcularDistancia(lat1, lon1, lat2, lon2);

document.getElementById("resultado").innerHTML =
"Distancia aproximada entre rutas: " + distancia.toFixed(2) + " km";

}
