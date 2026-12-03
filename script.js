
/* =================================
   CUENTA REGRESIVA DE ROMAN
   Fecha estimada: 7 de marzo de 2027
================================= */

const birthDate = new Date("2027-03-07T00:00:00");

function updateCountdown() {

    const now = new Date();
    const difference = birthDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        return;
    }

    if (difference <= 0) {

        daysElement.textContent = "000";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        const message = document.querySelector(".countdown-message");

        if (message) {
            message.textContent =
                "¡Llegó el gran día! Bienvenido al mundo, pequeño Román. 💙";
        }

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    daysElement.textContent = String(days).padStart(3, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}


/* =================================
   CONFIRMACION DE ASISTENCIA
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const confirmButton = document.getElementById("confirmButton");
    const confirmationPanel = document.getElementById("confirmationPanel");

    const peopleCount = document.getElementById("peopleCount");
    const peopleNumber = document.getElementById("peopleNumber");
    const peopleText = document.getElementById("peopleText");

    const sendButton = document.getElementById("sendButton");
    const cancelButton = document.getElementById("cancelButton");

    if (!confirmButton || !confirmationPanel || !peopleCount ||
        !peopleNumber || !peopleText || !sendButton || !cancelButton) {
        console.error("No se encontraron los elementos de confirmación.");
        return;
    }

    /* Desplegar apartado */

    confirmButton.addEventListener("click", function () {

        confirmationPanel.classList.add("active");
        confirmButton.classList.add("expanded");

        confirmButton.textContent = "💙 ¡Gracias por acompañarnos!";
        confirmButton.disabled = true;
        confirmButton.style.cursor = "default";

    });

    /* Actualizar cantidad de personas */

    peopleCount.addEventListener("input", function () {

        const cantidad = Number(peopleCount.value);

        peopleNumber.textContent = cantidad;
        peopleText.textContent = cantidad === 1 ? "persona" : "personas";

    });

    /* Enviar confirmación por WhatsApp */

    sendButton.addEventListener("click", function () {

        const cantidad = Number(peopleCount.value);

        const mensaje =
            `Hola, confirmo mi asistencia al Baby Shower de Román. ` +
            `¡Gracias por la invitación! somos ${cantidad} personas`;

        const numeroWhatsApp = "526245835694";

        const enlace =
            "https://wa.me/" + numeroWhatsApp +
            "?text=" + encodeURIComponent(mensaje);

        window.open(enlace, "_blank");

    });

    /* Cancelar y restaurar diseño original */

    cancelButton.addEventListener("click", function () {

        confirmationPanel.classList.remove("active");

        confirmButton.classList.remove("expanded");

        confirmButton.textContent = "💬 Confirmar asistencia";

        confirmButton.disabled = false;
        confirmButton.style.cursor = "pointer";

        peopleCount.value = 1;

        peopleNumber.textContent = "1";
        peopleText.textContent = "persona";

    });

});


/* =================================
   INICIAR CUENTA REGRESIVA
================================= */

updateCountdown();

setInterval(updateCountdown, 1000);
