import { useState } from 'react';
import { FormData } from '../App';
import { NumberInput } from './NumberInput';
import { SelectInput } from './SelectInput';

interface PredictionFormProps {
  onPredict: (data: FormData) => void;
}

export function PredictionForm({ onPredict }: PredictionFormProps) {
  const [formData, setFormData] = useState<FormData>({
    age: '' as any,
    gender: '',
    height: '' as any,
    weight: '' as any,
    ap_hi: '' as any,
    ap_lo: '' as any,
    cholesterol: '' as any,
    gluc: '' as any,
    smoke: '',
    alco: '',
    active: '',
  });

  const updateField = (field: keyof FormData, value: number | string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    const { age, gender, height, weight, ap_hi, ap_lo, cholesterol, gluc, smoke, alco, active } = formData;
    
    // Check if all fields are filled
    if (!gender || !smoke || !alco || !active) return false;
    
    // Validate numeric fields
    if (!age || age <= 0 || age >= 120) return false;
    if (!height || height <= 0 || height >= 250) return false;
    if (!weight || weight <= 0 || weight >= 300) return false;
    if (!ap_hi || ap_hi <= 0 || ap_hi >= 250) return false;
    if (!ap_lo || ap_lo <= 0 || ap_lo >= 200) return false;
    if (!cholesterol || cholesterol < 100 || cholesterol >= 400) return false;
    if (!gluc || gluc < 50 || gluc >= 300) return false;
    
    return true;
  };

  const isFormValid = validateForm();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onPredict(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <NumberInput
          label="Age"
          value={formData.age}
          onChange={(val) => updateField('age', val)}
          min={1}
          max={120}
          placeholder="Enter age in years"
        />

        <SelectInput
          label="Gender"
          value={formData.gender}
          onChange={(val) => updateField('gender', val)}
          options={[
            { value: 'male', label: 'Male' },
            { value: 'female', label: 'Female' },
          ]}
          placeholder="Select your gender"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <NumberInput
          label="Height"
          value={formData.height}
          onChange={(val) => updateField('height', val)}
          min={50}
          max={250}
          placeholder="Height in cm"
        />

        <NumberInput
          label="Weight"
          value={formData.weight}
          onChange={(val) => updateField('weight', val)}
          min={10}
          max={300}
          placeholder="Weight in kg"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <NumberInput
          label="Systolic Blood Pressure (ap_hi)"
          value={formData.ap_hi}
          onChange={(val) => updateField('ap_hi', val)}
          min={50}
          max={250}
          placeholder="e.g., 120 mmHg"
        />

        <NumberInput
          label="Diastolic Blood Pressure (ap_lo)"
          value={formData.ap_lo}
          onChange={(val) => updateField('ap_lo', val)}
          min={0}
          max={200}
          placeholder="e.g., 80 mmHg"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <NumberInput
          label="Cholesterol Level"
          value={formData.cholesterol}
          onChange={(val) => updateField('cholesterol', val)}
          min={100}
          max={400}
          placeholder="mg/dL"
        />

        <NumberInput
          label="Glucose Level"
          value={formData.gluc}
          onChange={(val) => updateField('gluc', val)}
          min={50}
          max={300}
          placeholder="mg/dL"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SelectInput
          label="Do you smoke?"
          value={formData.smoke}
          onChange={(val) => updateField('smoke', val)}
          options={[
            { value: 'yes', label: 'Yes' },
            { value: 'no', label: 'No' },
          ]}
          placeholder="Select"
        />

        <SelectInput
          label="Do you consume alcohol?"
          value={formData.alco}
          onChange={(val) => updateField('alco', val)}
          options={[
            { value: 'yes', label: 'Yes' },
            { value: 'no', label: 'No' },
          ]}
          placeholder="Select"
        />

        <SelectInput
          label="Are you physically active?"
          value={formData.active}
          onChange={(val) => updateField('active', val)}
          options={[
            { value: 'yes', label: 'Yes' },
            { value: 'no', label: 'No' },
          ]}
          placeholder="Select"
        />
      </div>

      <button
        type="submit"
        disabled={!isFormValid}
        className={`w-full py-3 px-6 rounded-md font-medium transition-colors mt-8 ${
          isFormValid 
            ? 'bg-white text-black hover:bg-gray-200' 
            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
        }`}
      >
        Predict
      </button>
    </form>
  );
}