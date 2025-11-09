// Little Lemon Receipt Maker
const dishData = [
  { name: "Italian pasta", price: 9.55 },
  { name: "Rice with veggies", price: 8.65 },
  { name: "Chicken with potatoes", price: 15.55 },
  { name: "Vegetarian Pizza", price: 6.45 }
];

const TAX_RATE = 0.20; // 20%

function getPrices(includeTax) {
  if (typeof includeTax !== "boolean") {
    throw new TypeError("First argument must be boolean (includeTax).");
  }
  return dishData.map(d => {
    const base = Number(d.price);
    const finalPrice = includeTax ? (base * (1 + TAX_RATE)) : base;
    const rounded = Math.round((finalPrice + Number.EPSILON) * 100) / 100;
    return `Dish: ${d.name} - Price: $${rounded.toFixed(2)}`;
  });
}

function getDiscount(includeTax, guests) {
  if (typeof includeTax !== "boolean") {
    throw new TypeError("First argument must be boolean (includeTax).");
  }
  if (typeof guests !== "number" || Number.isNaN(guests)) {
    throw new TypeError("Second argument must be a number (guests).");
  }
  if (guests < 0 || guests > 30) {
    throw new RangeError("Guests must be between 0 and 30.");
  }

  const lines = getPrices(includeTax);
  const sum = (includeTax ? dishData.reduce((s,d) => s + d.price * (1 + TAX_RATE), 0)
                          : dishData.reduce((s,d) => s + d.price, 0));
  const roundedSum = Math.round((sum + Number.EPSILON) * 100) / 100;
  const discount = guests < 5 ? 5 : 10;
  const finalTotal = Math.round(((roundedSum - discount) + Number.EPSILON) * 100) / 100;
  return { lines, discount, totalBeforeDiscount: roundedSum, totalAfterDiscount: finalTotal };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { getPrices, getDiscount, dishData };
}

const runBtn = document.getElementById('runBtn');
const showBtn = document.getElementById('showBtn');
const taxCheckbox = document.getElementById('taxCheckbox');
const guestsInput = document.getElementById('guestsInput');
const resultPre = document.getElementById('resultPre');

function runReceiptToConsole() {
  try {
    const includeTax = taxCheckbox.checked;
    const guests = Number(guestsInput.value);
    const res = getDiscount(includeTax, guests);
    console.group("Little Lemon Receipt");
    res.lines.forEach(l => console.log(l));
    console.log("Total before discount: $" + res.totalBeforeDiscount.toFixed(2));
    console.log("Discount: $" + res.discount.toFixed(2));
    console.log("Total after discount: $" + res.totalAfterDiscount.toFixed(2));
    console.groupEnd();
    alert("Output printed to console. Open DevTools -> Console to view.");
  } catch (err) {
    console.error(err);
    alert("Error: " + err.message);
  }
}

function showResultOnPage() {
  try {
    const includeTax = taxCheckbox.checked;
    const guests = Number(guestsInput.value);
    const res = getDiscount(includeTax, guests);
    const lines = [...res.lines,
                   `Total before discount: $${res.totalBeforeDiscount.toFixed(2)}`,
                   `Discount: $${res.discount.toFixed(2)}`,
                   `Total after discount: $${res.totalAfterDiscount.toFixed(2)}`];
    resultPre.textContent = lines.join("\n");
  } catch (err) {
    resultPre.textContent = "Error: " + err.message;
  }
}

runBtn.addEventListener('click', runReceiptToConsole);
showBtn.addEventListener('click', showResultOnPage);
