// get the number inputs
function theInts() {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    return { a, b };
}

// display the result
function displayResult(res) {
    const resultDiv = document.getElementById("resultDiv");
    resultDiv.innerHTML = (isFinnish ? "Ratkaisu: " : "Solution: ") +
        "<input value='" + res + "' class='" + (isDarkMode ? "dark-mode" : "") + "' />";
}

// calculator operations
function addNumbers() {
    const { a, b } = theInts();
    displayResult(a + b);
}

function subNumbers() {
    const { a, b } = theInts();
    displayResult(a - b);
}

function mulNumbers() {
    const { a, b } = theInts();
    displayResult(a * b);
}

function divNumbers() {
    const { a, b } = theInts();
    if (b === 0) {
        displayResult(isFinnish ? "Matemaattisesti määrittelemätön." : "Mathematically Undefined.");
    } else {
        displayResult(a / b);
    }
}

function caliHypo() {
    const { a, b } = theInts();
    const hypo = Math.sqrt(a * a + b * b);
    displayResult(hypo);
}




let isDarkMode = false;
let isFinnish = false;

// toggle dark/light mode
function toggleMode() {
    isDarkMode = !isDarkMode;

    // save mode to localStorage
    localStorage.setItem("selectedMode", isDarkMode ? "dark" : "light");

    applyMode();
}

// toggle language
function toggleLanguage() {
    isFinnish = !isFinnish;

    // save language to localStorage
    localStorage.setItem("selectedLanguage", isFinnish ? "finnish" : "english");

    updateLanguage();
}

// apply saved or toggled theme
function applyMode() {
    document.body.classList.toggle('dark-mode', isDarkMode);
    document.querySelectorAll("button").forEach(button => {
        button.classList.toggle("dark-mode", isDarkMode);
    });
    document.getElementById("resultDiv").classList.toggle("dark-mode", isDarkMode);

    const modeBtn = document.getElementById("modeToggle");
    if (modeBtn) {
        modeBtn.textContent = isDarkMode ? "🌞" : "🌙";
    }
}

// apply translated labels
function updateLanguage() {
    document.getElementById("title").textContent = isFinnish ? "Laskin" : "Calculator";
    document.getElementById("num1").placeholder = isFinnish ? "Kirjoita ensimmäinen numero" : "Type first no.";
    document.getElementById("num2").placeholder = isFinnish ? "Kirjoita toinen numero" : "Type second no.";

    document.querySelector("button[onclick='addNumbers()']").textContent = "+";
    document.querySelector("button[onclick='subNumbers()']").textContent = "-";
    document.querySelector("button[onclick='mulNumbers()']").textContent = "*";
    document.querySelector("button[onclick='divNumbers()']").textContent = "/";
    document.querySelector("button[onclick='caliHypo()']").textContent = isFinnish ? "Hypotenuusa" : "Hypotenuse";

    const langBtn = document.getElementById("languageToggle");
    if (langBtn) {
        langBtn.textContent = isFinnish ? "Kieli: 🇫🇮 Suomi" : "Language: 🇬🇧 English";
    }

    // update result text if needed
    const resultDiv = document.getElementById("resultDiv");
    if (resultDiv.innerText.includes("Solution") || resultDiv.innerText.includes("Ratkaisu")) {
        resultDiv.textContent = isFinnish ? "Ratkaisu: " : "Solution: ";
    }
}

// load settings from localStorage on page load
window.addEventListener("DOMContentLoaded", () => {
    // load language
    const savedLang = localStorage.getItem("selectedLanguage");
    if (savedLang === "finnish") {
        isFinnish = true;
        updateLanguage();
    }

    // load mode
    const savedMode = localStorage.getItem("selectedMode");
    if (savedMode === "dark") {
        isDarkMode = true;
        applyMode();
    }
});
