/*
==============================================
NEXA SMILE
SCRIPT PRINCIPAL
==============================================
*/

/*==========================================
USUARIOS DE PRUEBA
==========================================

PACIENTE
Correo: paciente@nexa.com
Contraseña: 1234

ODONTÓLOGO
Correo: doctor@nexa.com
Contraseña: 1234

ADMINISTRADOR
Correo: admin@nexa.com
Contraseña: 1234

==========================================*/

const usuarios = [

    {
        correo: "paciente@nexa.com",
        password: "1234",
        rol: "paciente",
        nombre: "Jesús Márquez"
    },

    {
        correo: "doctor@nexa.com",
        password: "1234",
        rol: "odontologo",
        nombre: "Dr. Martínez"
    },

    {
        correo: "admin@nexa.com",
        password: "1234",
        rol: "administrador",
        nombre: "Administrador General"
    }

];

/*==========================================
LOGIN
==========================================*/

const formulario = document.getElementById("loginForm");

if (formulario) {

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        const correo = document.getElementById("correo").value.trim();

        const password = document.getElementById("password").value.trim();

        const error = document.getElementById("error");

        error.textContent = "";

        const usuario = usuarios.find(usuario =>
            usuario.correo === correo &&
            usuario.password === password
        );

        if (usuario) {

            localStorage.setItem(
                "usuario",
                JSON.stringify(usuario)
            );

            switch (usuario.rol) {

                case "paciente":
                    window.location.href = "paciente.html";
                    break;

                case "odontologo":
                    window.location.href = "odontologo.html";
                    break;

                case "administrador":
                    window.location.href = "administrador.html";
                    break;

                default:
                    window.location.href = "index.html";

            }

        } else {

            error.textContent = "Correo o contraseña incorrectos.";

        }

    });

}

/*==========================================
ANIMACIÓN AL HACER SCROLL
==========================================*/

const elementos = document.querySelectorAll(".oculto");

function mostrarElementos() {

    const alturaPantalla = window.innerHeight;

    elementos.forEach((elemento) => {

        const posicion = elemento.getBoundingClientRect().top;

        if (posicion < alturaPantalla - 120) {

            elemento.classList.add("mostrar");

        }

    });

}

window.addEventListener("scroll", mostrarElementos);

mostrarElementos();

/*==========================================
ANIMACIÓN DEL LOGO
==========================================*/

const logo = document.querySelector(".hero-logo img");

if (logo) {

    logo.addEventListener("mouseenter", () => {

        logo.style.transform = "scale(1.08) rotate(2deg)";

    });

    logo.addEventListener("mouseleave", () => {

        logo.style.transform = "scale(1) rotate(0deg)";

    });

}

/*==========================================
ANIMACIÓN DE TARJETAS
==========================================*/

const filas = document.querySelectorAll(".fila");

filas.forEach((fila) => {

    fila.addEventListener("mouseenter", () => {

        fila.style.transform = "translateY(-8px)";
        fila.style.transition = "0.4s";

    });

    fila.addEventListener("mouseleave", () => {

        fila.style.transform = "translateY(0px)";

    });

});

/*==========================================
MENSAJE DE BIENVENIDA
==========================================*/

window.addEventListener("load", () => {

    console.log("Bienvenido a Nexa Smile");

});

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData();
    formData.append('correo', document.getElementById('correo').value);
    formData.append('password', document.getElementById('password').value);

    fetch('http://localhost:5000/login', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        const errorDiv = document.getElementById('error');
        if (data === "Acceso concedido") {
            window.location.href = "dashboard.html"; // O la página a la que quieras ir
        } else {
            errorDiv.textContent = data;
        }
    })
    .catch(error => console.error('Error:', error));
});