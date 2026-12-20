const city = "ფოთი";
const temperature = 10; // გრადუსი
const isRaining = true;
const windSpeed = 14; // მ/წმ


if (city) {
  let category = "";
  if (temperature < 0) {
    category = "ყინავს";
  } else if (temperature < 10) {
    category = "ცივა";
  } else if (temperature < 20) {
    category = "გრილა";
  } else if (temperature < 30) {
    category = "თბილა";
  } else {
    category = "ცხელა";
  }

  console.log(`${city}: ${temperature}°C — ${category}`);
  console.log(isRaining ? "ქოლგა წაიღე" : "ქოლგა არ გჭირდება");

  if (windSpeed >= 15 && isRaining) {
    console.log("ძლიერი ქარი და წვიმა: ფრთხილად!");
  }
} else {
  console.log("ქალაქი არ არის მითითებული");
}


// "ბათუმი", 18, true, 12 → ბათუმი: 18°C — გრილა / ქოლგა წაიღე
// "თბილისი", 30, false, 5 → თბილისი: 30°C — ცხელა / ქოლგა არ გჭირდება
// "ყაზბეგი", -3, false, 20 → ყაზბეგი: -3°C — ყინავს / ქოლგა არ გჭირდება
// "ქუთაისი", 0, true, 15 → ქუთაისი: 0°C — ცივა / ქოლგა წაიღე / ძლიერი ქარი და წვიმა: ფრთხილად!
// "", 25, true, 3 → ქალაქი არ არის მითითებული
// "ფოთი", 10, true, 14 → ფოთი: 10°C — გრილა / ქოლგა წაიღე