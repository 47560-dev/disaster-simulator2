
let currentLanguage = localStorage.getItem("disasterLanguage") || "th";

function updateLanguage() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-th][data-en]").forEach(element => {
        element.innerHTML = element.dataset[currentLanguage];
    });

    const languageButton = document.getElementById("languageBtn");

    if (languageButton) {
        languageButton.textContent =
            currentLanguage === "th" ? "EN" : "TH";
    }

    localStorage.setItem("disasterLanguage", currentLanguage);
}

const languageButton = document.getElementById("languageBtn");

if (languageButton) {
    languageButton.addEventListener("click", () => {
        currentLanguage = currentLanguage === "th" ? "en" : "th";
        updateLanguage();
    });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});

updateLanguage();
