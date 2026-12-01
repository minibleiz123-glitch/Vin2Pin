function copyDiscord() {
    const discord = "blydota228_50473";

    navigator.clipboard.writeText(discord)
        .then(() => {
            const message = document.getElementById("message");

            message.textContent = "Discord успешно скопирован!";
            message.style.color = "#4caf50";
            message.classList.add("show");
        })
        .catch(() => {
            const message = document.getElementById("message");

            message.textContent = "Не удалось скопировать Discord";
            message.style.color = "#e50914";
            message.classList.add("show");
        });
}
function copyTelegram() {
    const telegram = "https://t.me/Vin_2_Pin";

    navigator.clipboard.writeText(telegram)
        .then(() => {
            const message = document.getElementById("message");

            message.textContent = "Telegram успешно скопирован!";
            message.style.color = "#4caf50";
            message.classList.add("show");
        })
        .catch(() => {
            const message = document.getElementById("message");

            message.textContent = "Ошибка копирования!";
            message.style.color = "#e50914";
            message.classList.add("show");
        });
}
function updateClock() {
    const now = new Date();

    document.getElementById("time").textContent =
        now.toLocaleTimeString("ru-RU");

    document.getElementById("date").textContent =
        now.toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

updateClock();
setInterval(updateClock, 1000);
const sections = document.querySelectorAll(".info-section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

sections.forEach(section => {
    observer.observe(section);
});