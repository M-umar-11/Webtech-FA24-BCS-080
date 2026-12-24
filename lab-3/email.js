// Drill 3: check an email address in real time with a regular expression

// ^[^\s@]+          one or more characters before the @ (no spaces, no second @)
// @                 exactly one @
// ([^\s@.]+\.)+     one or more domain parts, each ending with a dot
// [A-Za-z]{2,}$     an ending such as com, pk or edu (at least 2 letters)
const EMAIL_PATTERN = /^[^\s@]+@([^\s@.]+\.)+[A-Za-z]{2,}$/;

const emailInput = document.getElementById("emailInput");
const message = document.getElementById("message");

function checkEmail() {
  const value = emailInput.value.trim();

  // Start clean so old colours do not stay behind
  emailInput.classList.remove("valid", "invalid");
  message.classList.remove("valid", "invalid");
  message.textContent = "";

  if (value === "") {
    return; // nothing typed yet, so show nothing
  }

  const isValid = EMAIL_PATTERN.test(value);
  const state = isValid ? "valid" : "invalid";

  emailInput.classList.add(state);
  message.classList.add(state);
  message.textContent = isValid
    ? "\u2714 Valid email address"
    : "\u2716 Please enter a valid email, e.g. name@example.com";
}

emailInput.addEventListener("input", checkEmail);
