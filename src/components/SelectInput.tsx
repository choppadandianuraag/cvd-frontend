import { ChevronDown } from 'lucide-react';

interface SelectInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function SelectInput({ label, value, onChange, options, placeholder }: SelectInputProps) {
  const hasError = !value || value === '';
  
  return (
    <div>
      <label className="block text-sm mb-2">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full bg-[#2a2a2a] px-4 py-3 rounded-md outline-none appearance-none cursor-pointer ${hasError ? 'ring-2 ring-red-500' : ''}`}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
      {hasError && (
        <p className="text-red-500 text-sm mt-1">This field is required</p>
      )}
    </div>
  );
}