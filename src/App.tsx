import { useState } from 'react';
import { Heart } from 'lucide-react';
import { PredictionForm } from './components/PredictionForm';
import { ResultModal } from './components/ResultModal';

export interface FormData {
  age: number;
  gender: string;
  height: number;
  weight: number;
  ap_hi: number;
  ap_lo: number;
  cholesterol: number;
  gluc: number;
  smoke: string;
  alco: string;
  active: string;
}

function App() {
  const [showResult, setShowResult] = useState(false);
  const [prediction, setPrediction] = useState<{ risk: string } | null>(null);

  const handlePredict = async (formData: FormData) => {
    try {
      const payload = {
        age: Number(formData.age),
        gender: formData.gender,
        height: Number(formData.height),
        weight: Number(formData.weight),
        ap_hi: Number(formData.ap_hi),
        ap_lo: Number(formData.ap_lo),
        cholesterol: Number(formData.cholesterol),
        gluc: Number(formData.gluc),
        smoke: formData.smoke,
        alco: formData.alco,
        active: formData.active,
      };

      console.log("Sending payload:", payload);

      const response = await fetch(
        "https://cvd-app.onrender.com/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const errText = await response.text();
        console.error("Backend error:", errText);
        throw new Error(errText);
      }

      const data = await response.json();
      console.log("Backend response:", data);

      const riskLevel = data.predicted_category === 1 ? "High" : "Low";

      setPrediction({ risk: riskLevel });
      setShowResult(true);
    } catch (error) {
      console.error("Prediction error:", error);
      alert("Failed to get prediction. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Heart className="w-8 h-8 text-red-500" />
          <h1 className="text-3xl font-bold text-center">
            Cardio Vascular Disease Prediction
          </h1>
        </div>
        
        <PredictionForm onPredict={handlePredict} />
        
        {showResult && prediction && (
          <ResultModal
            risk={prediction.risk}
            onClose={() => setShowResult(false)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
