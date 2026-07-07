// Ported 1:1 from the original script.js BMI logic.

export const calculateBMIResult = (weight, heightCm) => {
  const height = heightCm / 100;
  const bmi = (weight / (height * height)).toFixed(2);

  let result = "";
  let plan = "";
  let diet = [];

  if (bmi < 16) {
    result = "Severely Underweight";
    plan = "High-calorie strength training";
    diet = ["1) Milk - 8g protein", "2) Paneer (200g) - 36g protein", "3) Banana Shake - 12g protein", "4) Rice (2 cups) - 8g protein", "5) Eggs (4) - 24g protein"];
  } else if (bmi < 17) {
    result = "Very Underweight";
    plan = "Muscle-building + progressive overload";
    diet = ["1) Peanut Butter - 8g protein", "2) Oats (100g) - 13g protein", "3) Chicken (200g) - 50g protein", "4) Sweet Potato - 4g protein"];
  } else if (bmi < 18.5) {
    result = "Underweight";
    plan = "Lean bulk workout";
    diet = ["1) Paneer (150g) - 27g protein", "2) Banana (2) - 2g protein", "3) Dal (1 bowl) - 9g protein", "4) Rice - 4g protein", "5) Eggs (3) - 18g protein"];
  } else if (bmi < 20) {
    result = "Low Normal Weight";
    plan = "Strength + core training";
    diet = ["1) Chicken (150g) - 35g protein", "2) Roti (3) - 9g protein", "3) Curd - 6g protein", "4) Fruits - 2g protein"];
  } else if (bmi < 22) {
    result = "Fit & Healthy";
    plan = "Balanced hypertrophy workout";
    diet = ["1) Paneer (100g) - 18g protein", "2) Rice - 4g protein", "3) Dal - 9g protein", "4) Vegetables - 3g protein"];
  } else if (bmi < 25) {
    result = "Healthy";
    plan = "Balanced workout";
    diet = ["1) Roti (3) - 9g protein", "2) Chicken (150g) - 35g protein", "3) Vegetables - 4g protein", "4) Fruits - 2g protein"];
  } else if (bmi < 27.5) {
    result = "Slightly Overweight";
    plan = "Fat loss + cardio";
    diet = ["1) Oats - 13g protein", "2) Boiled Eggs (3) - 18g protein", "3) Salad - 3g protein", "4) Green Tea"];
  } else if (bmi < 30) {
    result = "Overweight";
    plan = "HIIT + strength";
    diet = ["1) Sprouts - 14g protein", "2) Paneer (100g) - 18g protein", "3) Salad - 3g protein", "4) Soup - 5g protein"];
  } else if (bmi < 35) {
    result = "Obese";
    plan = "Intense fat loss workout";
    diet = ["1) Grilled Chicken (200g) - 50g protein", "2) Broccoli - 4g protein", "3) Oats - 13g protein", "4) Almonds - 6g protein"];
  } else {
    result = "Severely Obese";
    plan = "Medical supervision + low-impact cardio";
    diet = ["1) Boiled Eggs (4) - 24g protein", "2) Salad - 3g protein", "3) Soup - 5g protein", "4) Fish (150g) - 35g protein"];
  }

  const water = (weight * 0.033).toFixed(1);
  const calories = weight * 30;

  return { bmi, result, plan, diet, water, calories };
};
