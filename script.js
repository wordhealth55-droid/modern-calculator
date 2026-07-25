// =======================================
// MODERN CALCULATOR
// =======================================

const result = document.getElementById("result");
const history = document.getElementById("history");

let expression = "";

// =======================================
// UPDATE DISPLAY
// =======================================

function updateDisplay() {

    result.value = expression || "0";

}

// =======================================
// TAMBAH INPUT
// =======================================

function addValue(value) {

    expression += value;

    updateDisplay();

}

// =======================================
// HAPUS SATU KARAKTER
// =======================================

function deleteOne() {

    expression = expression.slice(0, -1);

    updateDisplay();

}

// =======================================
// RESET
// =======================================

function clearAll() {

    expression = "";

    history.innerHTML = "";

    updateDisplay();

}

// =======================================
// HITUNG
// =======================================

function calculate() {

    if (expression === "") return;

    try {

        // Ubah simbol menjadi operator JavaScript

        let exp = expression
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/(\d+(\.\d+)?)%/g, "($1/100)");

        let answer = Function('"use strict"; return (' + exp + ')')();

        history.innerHTML = expression + " =";

        result.value = answer;

        expression = answer.toString();

    } catch (err) {

        result.value = "Error";

        expression = "";

    }

}

// =======================================
// CLICK BUTTON
// =======================================

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

        let value = button.dataset.value;

        switch (value) {

            case "AC":

                clearAll();

                break;

            case "DEL":

                deleteOne();

                break;

            case "=":

                calculate();

                break;

            default:

                addValue(value);

        }

    });

});

// =======================================
// KEYBOARD
// =======================================

document.addEventListener("keydown", (e) => {

    const key = e.key;

    // angka

    if ("0123456789".includes(key)) {

        addValue(key);

    }

    // operator

    else if (key === "+") {

        addValue("+");

    }

    else if (key === "-") {

        addValue("-");

    }

    else if (key === "*") {

        addValue("×");

    }

    else if (key === "/") {

        e.preventDefault();

        addValue("÷");

    }

    // titik

    else if (key === ".") {

        addValue(".");

    }

    // persen

    else if (key === "%") {

        addValue("%");

    }

    // enter

    else if (key === "Enter") {

        e.preventDefault();

        calculate();

    }

    // backspace

    else if (key === "Backspace") {

        deleteOne();

    }

    // escape

    else if (key === "Escape") {

        clearAll();

    }

});

// =======================================
// TAMPILKAN 0 PERTAMA KALI
// =======================================

updateDisplay();