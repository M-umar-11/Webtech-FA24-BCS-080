// Drill 2: filter a hardcoded list while the user types

const products = [
  "Galaxy S25 Ultra",
  "Galaxy Z Fold6",
  "Galaxy Z Flip6",
  "Galaxy A55",
  "Galaxy Tab S10",
  "Galaxy Watch7",
  "Galaxy Buds3 Pro",
  "Neo QLED 4K TV",
  "Bespoke Refrigerator",
  "Odyssey G9 Monitor"
];

const searchBox = document.getElementById("searchBox");
const productList = document.getElementById("productList");
const countText = document.getElementById("count");

// Build one <li>, with the matching letters wrapped in <mark>
function createItem(name, term) {
  const li = document.createElement("li");
  const start = name.toLowerCase().indexOf(term);

  if (term === "") {
    li.textContent = name;
    return li;
  }

  const mark = document.createElement("mark");
  mark.textContent = name.slice(start, start + term.length);
  li.append(name.slice(0, start), mark, name.slice(start + term.length));
  return li;
}

function showProducts() {
  const term = searchBox.value.trim().toLowerCase();

  const matches = products.filter(function (name) {
    return name.toLowerCase().includes(term);
  });

  // Clear the old list, then add the matching items
  productList.innerHTML = "";
  matches.forEach(function (name) {
    productList.appendChild(createItem(name, term));
  });

  countText.textContent = matches.length === 0
    ? "No products found"
    : "Showing " + matches.length + " of " + products.length + " products";
}

// "input" fires on every change: typing, deleting and pasting
searchBox.addEventListener("input", showProducts);

showProducts(); // full list on first load
