const drink = "latte"; // "espresso", "latte", "cappuccino" ან სხვა
const size = "small"; // "small" ან "large"
const isMember = false;
const hour = 12; // 0-დან 23-მდე
const balance = 0; // ლარი

let price = 0;
switch (drink) {
  case "espresso": {
    price = 4;
    break;
  }
  case "latte": {
    price = 6;
    break;
  }
  case "cappuccino": {
    price = 5;
    break;
  }
  default: {
    price = 0;
    break;
  }
}

if (price === 0) {
  console.log("ასეთი სასმელი არ გვაქვს");
} else {
  price += size === "large" ? 2 : 0;

  if (isMember && hour < 10) {
    price -= 2;
  }

  console.log(`${drink} (${size}): ${price} ლარი`);

  if (balance >= price) {
    const change = balance - price;
    console.log(`გადახდილია. ხურდა: ${change} ლარი`);
  } else {
    const missing = price - balance;
    console.log(`თანხა არ კმარა. აკლია: ${missing} ლარი`);
  }
}

// "latte", "large", true, 9, 10 → latte (large): 6 ლარი / გადახდილია. ხურდა: 4 ლარი
// "espresso", "small", false, 8, 3 → espresso (small): 4 ლარი / თანხა არ კმარა. აკლია: 1 ლარი
// "cappuccino", "large", true, 10, 7 → cappuccino (large): 7 ლარი / გადახდილია. ხურდა: 0 ლარი
// "tea", "small", true, 9, 20 → ასეთი სასმელი არ გვაქვს
// "espresso", "large", true, 7, 4 → espresso (large): 4 ლარი / გადახდილია. ხურდა: 0 ლარი
// "latte", "small", false, 12, 0 → latte (small): 6 ლარი / თანხა არ კმარა. აკლია: 6 ლარი