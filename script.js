function mostrarMensaje(){

    alert("Bienvenida a Swiftie Guide 💖");

}

function enviarAlerta(){

    alert("🚨 Alerta enviada correctamente");

}

function enviarReporte(){

    alert("👀 Reporte enviado");

}

function iniciarSesion(){

    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;

    if(usuario !== "" && password !== ""){

        window.location.href = "inicio.html";

    }else{

        alert("Completa todos los campos 💖");

    }

}

let mapa;

function obtenerUbicacion(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(
            mostrarUbicacion,
            mostrarError
        );

    }else{

        alert("Tu navegador no soporta GPS");

    }

}

function mostrarUbicacion(position){

    let latitud = position.coords.latitude;
    let longitud = position.coords.longitude;

    document.getElementById("ubicacion").innerHTML =
    "📍 Latitud: " + latitud +
    "<br>📍 Longitud: " + longitud;

    if(mapa){
        mapa.remove();
    }

    mapa = L.map('mapa').setView([latitud, longitud], 15);

    L.tileLayer(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
            attribution: '© OpenStreetMap'
        }
    ).addTo(mapa);

    L.marker([latitud, longitud])
    .addTo(mapa)
    .bindPopup("📍 Tu ubicación")
    .openPopup();

}

function mostrarError(error){

    switch(error.code){

        case error.PERMISSION_DENIED:
            alert("Debes permitir el acceso a la ubicación 📍");
            break;

        case error.POSITION_UNAVAILABLE:
            alert("La ubicación no está disponible");
            break;

        case error.TIMEOUT:
            alert("Se agotó el tiempo de espera");
            break;

        default:
            alert("Ocurrió un error al obtener la ubicación");
            break;

    }

}

function guardarReporte(){

let lugar =
document.getElementById("lugar").value;

    let reporte =
    document.getElementById("reporte").value;

let nivel =
document.getElementById("nivelSeguridad").value;

    if(reporte === ""){

        alert("Escribe un reporte 💖");
        return;

    }

    let reportes =
    JSON.parse(localStorage.getItem("reportes")) || [];

   reportes.push({
    lugar: lugar,
    texto: reporte,
    seguridad: nivel
});

    localStorage.setItem(
        "reportes",
        JSON.stringify(reportes)
    );

    alert("Reporte guardado 👀✨");

    document.getElementById("reporte").value = "";

}

function verReportes(){

    let reportes =
    JSON.parse(localStorage.getItem("reportes")) || [];

    let lista = "";

    reportes.forEach(function(reporte){

        lista += `
        <p>
        ${reporte.seguridad}<br>
        ${reporte.texto}
        </p>
        `;

    });

    document.getElementById("listaReportes").innerHTML =
    lista;

}

function activarEmergencia(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(
            mostrarEmergencia,
            mostrarError
        );

    }else{

        alert("Tu navegador no soporta GPS");

    }

}

function mostrarEmergencia(position){

    let latitud = position.coords.latitude;
    let longitud = position.coords.longitude;

    let mensaje =
`🚨 EMERGENCIA 🚨

Necesito ayuda.

Mi ubicación actual es:

https://www.google.com/maps?q=${latitud},${longitud}`;

    let mensajeCodificado =
    encodeURIComponent(mensaje);

    document.getElementById("infoEmergencia").innerHTML =

    `
    <strong>Mensaje generado:</strong>

    <br><br>

    ${mensaje}

    <br><br>

    <button onclick="window.open('https://wa.me/?text=${mensajeCodificado}')">
    📲 Enviar por WhatsApp
    </button>
    `;
}

function guardarPerfil(){

    let nombre =
    document.getElementById("nombre").value;

    let correo =
    document.getElementById("correo").value;

    localStorage.setItem("nombre",nombre);
    localStorage.setItem("correo",correo);

    mostrarPerfil();

    alert("Perfil guardado 💖");

}

function mostrarPerfil(){
let foto =
localStorage.getItem("fotoPerfil");

if(foto){

    document.getElementById("fotoPerfil").src =
    foto;

}
    let nombre =
    localStorage.getItem("nombre");

    let correo =
    localStorage.getItem("correo");

    document.getElementById("datosPerfil").innerHTML =

    `
    <strong>Nombre:</strong> ${nombre}<br>
    <strong>Correo:</strong> ${correo}
    `;
   
}

function cambiarTema(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        localStorage.setItem("tema","oscuro");

    }else{

        localStorage.setItem("tema","claro");

    }

}

window.onload = function(){

    let tema = localStorage.getItem("tema");

    if(tema === "oscuro"){

        document.body.classList.add("dark-mode");

    }

}

function mostrarEstadisticas(){

    let reportes =
    JSON.parse(localStorage.getItem("reportes")) || [];

    let seguras = 0;
    let regulares = 0;
    let peligrosas = 0;

    reportes.forEach(function(reporte){

        if(reporte.seguridad === "🟢 Segura"){
            seguras++;
        }

        if(reporte.seguridad === "🟡 Regular"){
            regulares++;
        }

        if(reporte.seguridad === "🔴 Peligrosa"){
            peligrosas++;
        }

    });

    document.getElementById("estadisticas").innerHTML =

    `
    <h3>Resumen</h3>

    <p>📝 Total de reportes: ${reportes.length}</p>

    <p>🟢 Seguras: ${seguras}</p>

    <p>🟡 Regulares: ${regulares}</p>

    <p>🔴 Peligrosas: ${peligrosas}</p>
    `;
}

function mostrarRanking(){

    let reportes =
    JSON.parse(localStorage.getItem("reportes")) || [];

    let contador = {};

    reportes.forEach(function(reporte){

        let lugar = reporte.lugar;

        if(lugar){

            if(contador[lugar]){

                contador[lugar]++;

            }else{

                contador[lugar] = 1;

            }

        }

    });

    let resultado = "";

    let zonasOrdenadas =
    Object.entries(contador)
    .sort((a,b) => b[1]-a[1]);

    zonasOrdenadas.forEach(function(zona,index){

        resultado +=
        `<p>${index+1}. ${zona[0]} (${zona[1]} reportes)</p>`;

    });

    document.getElementById("ranking").innerHTML =
    resultado;

}

function guardarFoto(){

    let archivo =
    document.getElementById("foto").files[0];

    if(!archivo){

        alert("Selecciona una foto 📸");
        return;

    }

    let lector = new FileReader();

    lector.onload = function(e){

        localStorage.setItem(
            "fotoPerfil",
            e.target.result
        );

        document.getElementById("fotoPerfil").src =
        e.target.result;

        alert("Foto guardada 💖");

    }

    lector.readAsDataURL(archivo);

}

function mostrarNotificacion(){

    document.getElementById(
        "mensajeNotificacion"
    ).innerHTML =

    `
    <p>
    ⚠️ Atención

    <br><br>

    Se detectó una zona reportada como peligrosa cerca de ti.
    </p>
    `;
}

if ('serviceWorker' in navigator) {

    navigator.serviceWorker.register('service-worker.js')

    .then(function() {

        console.log('Service Worker registrado');

    })

    .catch(function(error) {

        console.log(error);

    });

}