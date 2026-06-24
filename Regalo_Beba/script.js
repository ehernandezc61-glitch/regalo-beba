const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");

let paso = 0;

boton.addEventListener("click", () => {

    paso++;

    if (paso === 1) {

        boton.style.left = "75%";
        boton.style.top = "50%";

        mensaje.innerHTML = "No, mejor aquí 😝";

    }

    else if (paso === 2) {

        boton.style.left = "50%";
        boton.style.top = "20%";

        mensaje.innerHTML = "Hoy sí, aquí 🤭";

    }

    else if (paso === 3) {

        boton.style.left = "20%";
        boton.style.top = "50%";

        mensaje.innerHTML = "No, mañana xd 😌❤️";

    }

    else {

        mensaje.innerHTML =
        "Ahora sí mi niña 💙<br>Espero que te guste";

        boton.style.left = "50%";
        boton.style.top = "75%";

        boton.innerHTML =
        "Abrir recompensas 🎁";

        boton.onclick = () => {

            window.location.href =
            "camisa.html";

        };

    }

});