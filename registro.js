const formulario = document.getElementById("registroForm");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();

    const apellidos = document.getElementById("apellidos").value.trim();

    const correo = document.getElementById("correo").value.trim();

    const telefono = document.getElementById("telefono").value.trim();

    const fecha = document.getElementById("fecha").value;

    const genero = document.getElementById("genero").value;

    const password = document.getElementById("password").value;

    const confirmar = document.getElementById("confirmar").value;

    const terminos = document.getElementById("terminos").checked;

    const mensaje = document.getElementById("mensaje");

    mensaje.style.color = "red";

    if(password.length < 8){

        mensaje.innerHTML = "La contraseña debe tener al menos 8 caracteres.";

        return;

    }

    if(password !== confirmar){

        mensaje.innerHTML = "Las contraseñas no coinciden.";

        return;

    }

    if(!terminos){

        mensaje.innerHTML = "Debes aceptar los términos y condiciones.";

        return;

    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const existe = usuarios.find(u => u.correo === correo);

    if(existe){

        mensaje.innerHTML = "Ya existe una cuenta con ese correo.";

        return;

    }

    usuarios.push({

        nombre,

        apellidos,

        correo,

        telefono,

        fecha,

        genero,

        password,

        rol:"paciente"

    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mensaje.style.color = "green";

    mensaje.innerHTML = "Registro exitoso. Redirigiendo...";

    setTimeout(()=>{

        window.location.href="index.html";

    },2000);

});