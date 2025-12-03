
const DISPLAY = document.getElementById("display")


function dis(data) {
    let cal = localStorage.getItem("cal")
    if (cal) {
        DISPLAY.innerHTML = data
        localStorage.removeItem("cal")
    }
    else {
        DISPLAY.innerHTML += data
    }
}

function cls() {
    DISPLAY.innerHTML = ""
}

function calculate() {
    try {
        DISPLAY.innerHTML = eval(DISPLAY.innerHTML)
        localStorage.setItem("cal", true)
    } catch (e) {
        DISPLAY.innerHTML = "ERROR"
        localStorage.setItem("cal", true)
    }
}

