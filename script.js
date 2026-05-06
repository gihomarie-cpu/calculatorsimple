
(() => {
  const displayEl = document.getElementById("display");
  const historyEl = document.getElementById("history");

  let display = "0";
  let prev = null;
  let op = null;
  let overwrite = true;

  const opSymbol = { "+": "+", "-": "−", "*": "×", "/": "÷" };

  const formatResult = (n) => {
    if (!isFinite(n)) return "Error";
    const s = String(n);
    return s.length > 12 ? Number(n.toPrecision(10)).toString() : s;
  };

  const compute = (a, b, o) => {
    switch (o) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": return b === 0 ? NaN : a / b;
    }
  };

  const render = () => {
    displayEl.textContent = display;
    historyEl.textContent = prev !== null && op ? `${formatResult(prev)} ${opSymbol[op]}` : "";
  };

  const inputDigit = (d) => {
    if (overwrite) {
      display = d;
      overwrite = false;
    } else if (display.length < 12) {
      display = display === "0" ? d : display + d;
    }
    render();
  };

  const inputDot = () => {
    if (overwrite) {
      display = "0.";
      overwrite = false;
    } else if (!display.includes(".")) {
      display += ".";
    }
    render();
  };

  const clear = () => {
    display = "0"; prev = null; op = null; overwrite = true;
    render();
  };

  const toggleSign = () => {
    if (display === "0") return;
    display = display.startsWith("-") ? display.slice(1) : "-" + display;
    render();
  };

  const percent = () => {
    display = formatResult(parseFloat(display) / 100);
    overwrite = true;
    render();
  };

  const chooseOp = (next) => {
    const current = parseFloat(display);
    if (prev !== null && op && !overwrite) {
      const result = compute(prev, current, op);
      prev = result;
      display = formatResult(result);
    } else {
      prev = current;
    }
    op = next;
    overwrite = true;
    render();
  };

  const equals = () => {
    if (prev === null || !op) return;
    const result = compute(prev, parseFloat(display), op);
    display = formatResult(result);
    prev = null; op = null; overwrite = true;
    render();
  };

  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const { digit, op: o, action } = btn.dataset;
      if (digit) inputDigit(digit);
      else if (o) chooseOp(o);
      else if (action === "dot") inputDot();
      else if (action === "clear") clear();
      else if (action === "sign") toggleSign();
      else if (action === "percent") percent();
      else if (action === "equals") equals();
    });
  });
  render();
})();
