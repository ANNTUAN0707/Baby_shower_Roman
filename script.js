
// =================================
// CUENTA REGRESIVA DE ROMAN
// Fecha estimada: 7 de marzo de 2027
// =================================

const birthDate = new Date("2027-03-07T00:00:00");

function updateCountdown() {

    const now = new Date();
    const difference = birthDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        console.error("No se encontraron los elementos del contador.");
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

// Actualizar inmediatamente
updateCountdown();

// Actualizar cada segundo
setInterval(updateCountdown, 1000);
