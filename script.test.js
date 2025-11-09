const { getPrices, getDiscount } = require('./script');

console.log(getPrices(true));
console.log(getPrices(false));
console.log(getDiscount(true, 2));
console.log(getDiscount(false, 10));
