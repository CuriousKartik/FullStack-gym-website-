import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { calculateBMIResult } from "../utils/bmiCalculator";

export default function BMI() {
  const [ref, active] = useReveal();
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [output, setOutput] = useState(null);

  const handleCalculate = () => {
    if (!weight || !height) return;
    const res = calculateBMIResult(Number(weight), Number(height));
    setOutput(res);
  };

  return (
    <section id="bmi" ref={ref} className={`reveal ${active ? "active" : ""}`}>
      <h2>Smart BMI Calculator</h2>
      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      {output && (
        <>
          <div id="diet-plan-box">
            <h3>Indian Diet Plan</h3>
            <p id="diet-result" dangerouslySetInnerHTML={{ __html: output.diet.join("<br>") }} />
          </div>
          <div id="water-box">
            <h3>Water Intake</h3>
            <p id="water-result">Drink {output.water} Liters/day</p>
          </div>
          <div id="calorie-box">
            <h3>Daily Calories</h3>
            <p id="calorie-result">Approx {output.calories} kcal/day</p>
          </div>
        </>
      )}

      <button id="bmi-btn" onClick={handleCalculate}>
        {output ? `BMI: ${output.bmi} (${output.result})` : "Calculate BMI"}
      </button>
      {/* {output && <p id="fitness-plan">{output.plan}</p>} */}
    </section>
  );
}
