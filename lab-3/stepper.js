// Drill 1: quantity stepper that never goes below 1

const MIN_QUANTITY = 1;

const minusBtn = document.getElementById("minusBtn");
const plusBtn = document.getElementById("plusBtn");
const quantityText = document.getElementById("quantity");

let quantity = MIN_QUANTITY;

// Show the current number and switch the minus button off at the minimum
function render() {
  quantityText.textContent = quantity;
  minusBtn.disabled = quantity === MIN_QUANTITY;
}

plusBtn.addEventListener("click", function () {
  quantity++;
  render();
});

minusBtn.addEventListener("click", function () {
  if (quantity > MIN_QUANTITY) {
    quantity--;
    render();
  }
});

render();
