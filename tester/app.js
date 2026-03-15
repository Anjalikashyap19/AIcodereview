function calculateTotal(price, quantity, discount) {
    let total = parseFloat(price) * quantity;

    if (discount > 0) {
        total = total - total * discount / 100;
    }

    return total;
}

let price = "100";
let quantity = 2;
const discount = 10;

let finalAmount = calculateTotal(price, quantity, discount);
