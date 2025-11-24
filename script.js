// console.log("Sade")
// var add = 7 + 3;
// console.log(add);
// var sub = 7 - 3;
// console.log(sub);

let current = "0";
let prev = "";
let op = null;
let overwrite = true

const form = document.getElementById("form")
const output = document.getElementById("Output")
function updateDisplay(val = current) {
    output.value = val
}

function clearActiveOp() {
    document.querySelectorAll('[data-type = "operator"].btn-yellow')
        .forEach(btn => btn.classList.remove("active"))
}

function inputDigit(d) {
    if (overwrite) {
        current = (d === ".") ? "0." : d;
        overwrite = false
    }
    else {
        if (d === "." && current.includes(".")) return
        current = (current === "0" && d !== ".") ? d : current + d
    }
    updateDisplay(current)
}

function setOperator(nextOp) {
    if (["+", "-", "/", "*"].includes(nextOp)) {
        if (op && !overwrite) compute();
        prev = current
        op = nextOp
        overwrite = true
        clearActiveOp()
        const btn = document.querySelector(`[data-type="operator"][value="${op}"]`);
        if (btn && btn.classList.contains("btn-yellow")) btn.classList.add("active")
    }
}

function compute() {
    if (op === null || overwrite) return
    const a = parseFloat(current)
    const b = parseFloat(prev)
    let result = 0
    switch (op) {
        case ("+"): result = a + b; break;
        case ("-"): result = b - a; break;
        case ("*"): result = a * b; break;
        case ("/"):
            if (a === 0) {
                current = "error"
                updateDisplay(current)
                op = null
                overwrite = true
                prev = ""
                alert("error - division by zero")
                return

            }
            result = b / a; break;
        default: return
    }
    current = (typeof result === "number") ? result.toString() : String(result)

    updateDisplay(current)
    op = null
    overwrite = true
    prev = ""
}

function allClear() {
    prev = null;
    current = "0";
    op = null;
    overwrite = true;
    updateDisplay(current);
    clearActiveOp();
}

function format(n) {
      const s = Number(n).toString();
      if (s.includes("e")) return Number(n).toFixed(10); // fallback for big/small numbers
      const fixed = Number(n).toFixed(10);
      return parseFloat(fixed).toString();
    }


function applyInvert() {
    current = current.startsWith("-") ? current.slice(1) : (current === "0" ? "0" : "-" + current);
    updateDisplay(current);
}

function applyPercent() {
    current = format(parseFloat(current || "0") / 100);
    updateDisplay(current);
}


form.addEventListener("click", (e) => {
    e.preventDefault()
    const t = e.target
    const value = t.getAttribute("value")
    const type = t.getAttribute("data-type")
    if (type === "operand") {
        inputDigit(value)
        return
    }
    if (type === "operator" && ["+", "-", "/", "*"].includes(value)) {
        setOperator(value)
        return
    }
    if (type === "equals") {
        compute()
        return

    }
    if (type === "clear" && value === "clear") {
        allClear()
        return
    }

    if (type === "operator" && value === "invert") {
        applyInvert()
        return
    }

    if (type === "operator" && value === "percent") {
        applyPercent()
        return
    }
})
updateDisplay("hi")