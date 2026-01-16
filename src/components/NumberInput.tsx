import { Minus, Plus } from 'lucide-react';

interface NumberInputProps {
  label: string;
  value: number | string;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  placeholder?: string;
}

export function NumberInput({ label, value, onChange, min = 0, max = 1000, placeholder }: NumberInputProps) {
  const decrement = () => {
    const currentValue = typeof value === 'string' ? (parseInt(value) || 0) : value;
    if (currentValue > min) {
      onChange(currentValue - 1);
    }
  };

  const increment = () => {
    const currentValue = typeof value === 'string' ? (parseInt(value) || 0) : value;
    if (currentValue < max) {
      onChange(currentValue + 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    // Allow empty input
    if (inputValue === '') {
      onChange('' as any);
      return;
    }
    
    // Allow only numbers
    const numValue = parseFloat(inputValue);
    if (!isNaN(numValue)) {
      onChange(numValue);
    }
  };

  const handleBlur = () => {
    // Validate and clamp on blur
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(numValue) || value === '') {
      onChange(0);
    } else {
      onChange(Math.min(max, Math.max(min, Math.round(numValue))));
    }
  };

  return (
    <div>
      <label className="block text-sm mb-2">{label}</label>
      <div className="flex items-center bg-[#2a2a2a] rounded-md">
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          className="flex-1 bg-transparent px-4 py-3 outline-none placeholder:text-gray-500"
        />
        <button
          type="button"
          onClick={decrement}
          className="px-3 py-3 hover:bg-[#3a3a3a] transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={increment}
          className="px-3 py-3 hover:bg-[#3a3a3a] transition-colors rounded-r-md"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}