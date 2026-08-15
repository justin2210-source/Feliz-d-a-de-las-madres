const botonInicio = document.getElementById("botonInicio");

const inicio = document.getElementById("inicio");
const escena = document.getElementById("escena");

const estrellas = document.getElementById("estrellas");

const tallo = document.querySelector(".tallo");
const hojas = document.querySelectorAll(".hoja");

const flor = document.querySelector(".flor");
const centro = document.querySelector(".centro");

const petalos = document.getElementById("petalos");
const mensaje = document.getElementById("mensaje");


// ========================================
// ✨ CREAR ESTRELLAS
// ========================================

for (let i = 0; i < 140; i++) {

    const estrella = document.createElement("div");

    estrella.classList.add("estrella");

    estrella.style.left =
        Math.random() * 100 + "%";

    estrella.style.top =
        Math.random() * 100 + "%";


    const tamaño =
        Math.random() * 3 + 1;

    estrella.style.width =
        tamaño + "px";

    estrella.style.height =
        tamaño + "px";


    estrella.style.animationDuration =
        (Math.random() * 2 + 1) + "s";


    estrella.style.animationDelay =
        Math.random() * 3 + "s";


    estrellas.appendChild(estrella);
}


// ========================================
// 🌹 CREAR ROSA
// ========================================

function crearPetalos() {

    // Limpiar pétalos anteriores
    petalos.innerHTML = "";


    /*
        Cada objeto representa una capa
        diferente de la rosa.
    */

    const capas = [

        // Capa interior
        {
            cantidad: 6,
            radio: 18,
            tamaño: 0.55
        },

        // Segunda capa
        {
            cantidad: 8,
            radio: 38,
            tamaño: 0.70
        },

        // Tercera capa
        {
            cantidad: 10,
            radio: 58,
            tamaño: 0.85
        },

        // Capa exterior
        {
            cantidad: 12,
            radio: 76,
            tamaño: 1
        }

    ];


    let retraso = 0;


    // ====================================
    // CREAR CADA CAPA
    // ====================================

    capas.forEach((capa, indice) => {


        for (let i = 0; i < capa.cantidad; i++) {


            const petalo =
                document.createElement("div");


            petalo.classList.add("petalo");


            // =================================
            // ÁNGULO
            // =================================

            const angulo =
                (360 / capa.cantidad) * i
                + indice * 20;


            // Convertir grados a radianes
            const radianes =
                angulo * Math.PI / 180;


            // =================================
            // POSICIÓN DEL PÉTALO
            // =================================

            const x =
                Math.cos(radianes)
                * capa.radio;


            const y =
                Math.sin(radianes)
                * capa.radio;


            /*
                Colocamos el pétalo alrededor
                del centro de la flor.
            */

            petalo.style.left =
                `calc(50% + ${x}px)`;


            petalo.style.top =
                `calc(50% + ${y}px)`;


            // =================================
            // TAMAÑO
            // =================================

            petalo.style.width =
                `${70 * capa.tamaño}px`;


            petalo.style.height =
                `${85 * capa.tamaño}px`;


            // =================================
            // ROTACIÓN
            // =================================

            petalo.style.setProperty(
                "--rotacion",
                `${angulo + 90}deg`
            );


            // =================================
            // ANIMACIÓN
            // =================================

            petalo.style.animationDelay =
                `${retraso}s`;


            retraso += 0.05;


            petalos.appendChild(petalo);

        }

    });

}


// ========================================
// ❤️ BOTÓN DE INICIO
// ========================================

botonInicio.addEventListener("click", () => {


    // Ocultar pantalla inicial
    inicio.classList.add("oculto");


    // Mostrar escena
    escena.classList.add("activa");


    // ====================================
    // 🌱 CRECER TALLO
    // ====================================

    setTimeout(() => {

        tallo.classList.add("crecer");

    }, 300);


    // ====================================
    // 🍃 HOJA IZQUIERDA
    // ====================================

    setTimeout(() => {

        hojas[0].classList.add("aparecer");

    }, 1200);


    // ====================================
    // 🍃 HOJA DERECHA
    // ====================================

    setTimeout(() => {

        hojas[1].classList.add("aparecer");

    }, 1500);


    // ====================================
    // 🌹 APARECER ROSA
    // ====================================

    setTimeout(() => {

        flor.classList.add("aparecer");

    }, 2000);


    // ====================================
    // 🌹 FORMAR PÉTALOS
    // ====================================

    setTimeout(() => {

        crearPetalos();

    }, 2300);


    // ====================================
    // ❤️ CENTRO
    // ====================================

    setTimeout(() => {

        centro.classList.add("aparecer");

    }, 4000);


    // ====================================
    // 💌 MENSAJE
    // ====================================

    setTimeout(() => {

        mensaje.classList.add("aparecer");

    }, 5000);

});