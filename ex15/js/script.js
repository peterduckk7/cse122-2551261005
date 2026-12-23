"use strict";

(() => {
  const STORAGE_KEY = "color-scheme";
  const OPERATORS = new Set(["+", "-", "*", "/"]);

  const expressionLine = document.getElementById("expression-line");
  const resultLine = document.getElementById("result-line");
  const keypad = document.getElementById("calculator-keypad");
  const themeToggle = document.getElementById("theme-toggle");
  const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  let expression = "";
  let justEvaluated = false;

  /**
   * Format internal expression string with readable math symbols.
   * @param {string} raw
   * @returns {string}
   */
  function formatDisplayExpression(raw) {
    return raw
      .replaceAll("*", " × ")
      .replaceAll("/", " ÷ ")
      .replaceAll("+", " + ")
      .replaceAll("-", " − ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /**
   * Format a computed number without floating-point artifacts (e.g. 0.1 + 0.2 = 0.3).
   * @param {number} value
   * @returns {string}
   */
  function formatNumber(value) {
    if (!Number.isFinite(value)) {
      throw new Error("Không thể chia cho 0");
    }
    const normalized = Number(value.toPrecision(12));
    return String(Object.is(normalized, -0) ? 0 : normalized);
  }

  /**
   * Tokenize an arithmetic expression safely (no eval/Function).
   * @param {string} input
   * @returns {Array<{ type: "number" | "op" | "paren", value: string }>}
   */
  function tokenize(input) {
    const tokens = [];
    let i = 0;

    while (i < input.length) {
      const ch = input[i];

      if (ch === " ") {
        i += 1;
        continue;
      }

      if ((ch >= "0" && ch <= "9") || ch === ".") {
        let numStr = "";
        let dotCount = 0;
        while (i < input.length && ((input[i] >= "0" && input[i] <= "9") || input[i] === ".")) {
          if (input[i] === ".") {
            dotCount += 1;
            if (dotCount > 1) {
              throw new Error("Biểu thức không hợp lệ");
            }
          }
          numStr += input[i];
          i += 1;
        }
        if (numStr === ".") {
          throw new Error("Biểu thức không hợp lệ");
        }
        tokens.push({ type: "number", value: numStr });
        continue;
      }

      if (OPERATORS.has(ch) || ch === "%") {
        tokens.push({ type: "op", value: ch });
        i += 1;
        continue;
      }

      if (ch === "(" || ch === ")") {
        tokens.push({ type: "paren", value: ch });
        i += 1;
        continue;
      }

      throw new Error("Ký tự không hợp lệ");
    }

    return tokens;
  }

  /**
   * Insert implicit multiplication tokens where standard math notation allows (e.g. 2(3), )(, 50%2).
   * @param {Array<{ type: string, value: string }>} tokens
   */
  function normalizeImplicitMultiplication(tokens) {
    const normalized = [];
    for (let i = 0; i < tokens.length; i += 1) {
      const prev = normalized[normalized.length - 1];
      const curr = tokens[i];

      if (
        prev &&
        ((prev.type === "number" && curr.value === "(") ||
          (prev.value === ")" && (curr.type === "number" || curr.value === "(")))
      ) {
        normalized.push({ type: "op", value: "*" });
      }
      normalized.push(curr);
    }
    return normalized;
  }

  /**
   * Safe recursive-descent arithmetic evaluator supporting +, -, *, /, %, unary +/-, and parentheses.
   * @param {string} rawExpression
   * @returns {number}
   */
  function evaluateExpression(rawExpression) {
    const tokens = normalizeImplicitMultiplication(tokenize(rawExpression));
    if (tokens.length === 0) {
      return 0;
    }

    let pos = 0;

    function peek() {
      return tokens[pos];
    }

    function consume() {
      const token = tokens[pos];
      pos += 1;
      return token;
    }

    function parseAddSub() {
      let left = parseMulDiv();
      while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
        const op = consume().value;
        const right = parseMulDiv();
        left = op === "+" ? left + right : left - right;
      }
      return left;
    }

    function parseMulDiv() {
      let left = parseUnary();
      while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/")) {
        const op = consume().value;
        const right = parseUnary();
        if (op === "/") {
          if (right === 0) {
            throw new Error("Không thể chia cho 0");
          }
          left /= right;
        } else {
          left *= right;
        }
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
        const op = consume().value;
        const operand = parseUnary();
        return op === "-" ? -operand : operand;
      }
      return parsePostfix();
    }

    function parsePostfix() {
      let value = parsePrimary();
      while (peek() && peek().type === "op" && peek().value === "%") {
        consume();
        const next = peek();
        // If followed by another operand, treat % as modulo; otherwise treat as percentage (/100)
        if (next && (next.type === "number" || next.value === "(")) {
          const divisor = parseUnary();
          if (divisor === 0) {
            throw new Error("Không thể chia cho 0");
          }
          value %= divisor;
        } else {
          value /= 100;
        }
      }
      return value;
    }

    function parsePrimary() {
      const token = peek();
      if (!token) {
        throw new Error("Biểu thức không đầy đủ");
      }

      if (token.type === "number") {
        consume();
        return Number.parseFloat(token.value);
      }

      if (token.type === "paren" && token.value === "(") {
        consume();
        const inner = parseAddSub();
        if (!peek() || peek().value !== ")") {
          throw new Error("Thiếu dấu ngoặc đóng");
        }
        consume();
        return inner;
      }

      throw new Error("Biểu thức không hợp lệ");
    }

    const value = parseAddSub();
    if (pos !== tokens.length) {
      throw new Error("Biểu thức không hợp lệ");
    }
    return value;
  }

  function updateDisplay(resultText, isError = false) {
    expressionLine.textContent = formatDisplayExpression(expression);
    resultLine.textContent = resultText;
    resultLine.classList.toggle("is-error", isError);
  }

  function clearAll() {
    expression = "";
    justEvaluated = false;
    updateDisplay("0", false);
  }

  function insertSmartParenthesis() {
    if (justEvaluated) {
      expression = "";
      justEvaluated = false;
    }

    const openCount = (expression.match(/\(/g) || []).length;
    const closeCount = (expression.match(/\)/g) || []).length;
    const lastChar = expression.slice(-1);

    const canClose = openCount > closeCount && lastChar !== "" && !OPERATORS.has(lastChar) && lastChar !== "(";
    expression += canClose ? ")" : "(";
    updateDisplay(formatDisplayExpression(expression) || "0", false);
  }

  function appendDigitOrDot(key) {
    if (justEvaluated) {
      expression = "";
      justEvaluated = false;
    }

    if (key === ".") {
      const lastSegment = expression.split(/[+\-*/()%]/).pop() || "";
      if (lastSegment.includes(".")) {
        return;
      }
      if (lastSegment === "") {
        expression += "0.";
        updateDisplay(formatDisplayExpression(expression), false);
        return;
      }
    }

    expression += key;
    updateDisplay(formatDisplayExpression(expression), false);
  }

  function appendOperator(key) {
    if (justEvaluated) {
      justEvaluated = false;
    }

    if (expression === "") {
      if (key === "-") {
        expression = "-";
        updateDisplay("−", false);
      }
      return;
    }

    const lastChar = expression.slice(-1);
    if (key === "%") {
      if (!OPERATORS.has(lastChar) && lastChar !== "(") {
        expression += "%";
        updateDisplay(formatDisplayExpression(expression), false);
      }
      return;
    }

    if (OPERATORS.has(lastChar)) {
      expression = expression.slice(0, -1) + key;
    } else if (lastChar !== "(" || key === "-") {
      expression += key;
    }

    updateDisplay(formatDisplayExpression(expression), false);
  }

  function handleBackspace() {
    if (justEvaluated) {
      clearAll();
      return;
    }
    expression = expression.slice(0, -1);
    updateDisplay(expression ? formatDisplayExpression(expression) : "0", false);
  }

  function handleEquals() {
    if (!expression) {
      return;
    }

    try {
      const computed = evaluateExpression(expression);
      const formatted = formatNumber(computed);
      expressionLine.textContent = `${formatDisplayExpression(expression)} =`;
      resultLine.textContent = formatted;
      resultLine.classList.remove("is-error");
      expression = formatted;
      justEvaluated = true;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Biểu thức lỗi";
      updateDisplay(message, true);
      justEvaluated = true;
    }
  }

  function handleKeyInput(key) {
    if (key === "C") {
      clearAll();
    } else if (key === "()") {
      insertSmartParenthesis();
    } else if (key === "=") {
      handleEquals();
    } else if (OPERATORS.has(key) || key === "%") {
      appendOperator(key);
    } else if ((key >= "0" && key <= "9") || key === ".") {
      appendDigitOrDot(key);
    } else if (key === "(" || key === ")") {
      if (justEvaluated) {
        expression = "";
        justEvaluated = false;
      }
      expression += key;
      updateDisplay(formatDisplayExpression(expression), false);
    }
  }

  keypad.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-key]");
    if (!button) {
      return;
    }
    handleKeyInput(button.dataset.key);
  });

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const { key } = event;
    if ((key >= "0" && key <= "9") || key === "." || OPERATORS.has(key) || key === "%" || key === "(" || key === ")") {
      event.preventDefault();
      handleKeyInput(key);
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      handleEquals();
    } else if (key === "Backspace") {
      event.preventDefault();
      handleBackspace();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
      event.preventDefault();
      clearAll();
    }
  });

  function getStoredTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "light" || saved === "dark" ? saved : null;
    } catch {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      if (theme) {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }

  function applyTheme(storedTheme) {
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    const resolvedTheme = storedTheme ?? (darkMediaQuery.matches ? "dark" : "light");

    if (colorSchemeMeta) {
      colorSchemeMeta.setAttribute("content", storedTheme ?? "light dark");
    }

    if (storedTheme) {
      document.documentElement.dataset.theme = storedTheme;
    } else {
      delete document.documentElement.dataset.theme;
    }

    if (!themeToggle) {
      return;
    }

    const isDark = resolvedTheme === "dark";
    const iconEl = themeToggle.querySelector(".theme-toggle-icon");
    const labelEl = themeToggle.querySelector(".theme-toggle-label");

    if (iconEl) {
      iconEl.textContent = isDark ? "☀️" : "🌙";
    }
    if (labelEl) {
      labelEl.textContent = isDark ? "Sáng" : "Tối";
    }

    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"
    );
  }

  function initThemeControl() {
    applyTheme(getStoredTheme());

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const systemTheme = darkMediaQuery.matches ? "dark" : "light";
        const currentRendered = getStoredTheme() ?? systemTheme;
        const targetTheme = currentRendered === "dark" ? "light" : "dark";
        const nextStored = targetTheme === systemTheme ? null : targetTheme;

        setStoredTheme(nextStored);
        applyTheme(nextStored);
      });
    }

    darkMediaQuery.addEventListener("change", () => {
      if (!getStoredTheme()) {
        applyTheme(null);
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key === STORAGE_KEY) {
        applyTheme(getStoredTheme());
      }
    });
  }

  initThemeControl();
  updateDisplay("0", false);
})();
