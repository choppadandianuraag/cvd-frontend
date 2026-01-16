import { X, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';

interface ResultModalProps {
  risk: string;
  onClose: () => void;
}

export function ResultModal({ risk, onClose }: ResultModalProps) {
  const getRiskColor = () => {
    if (risk === 'High') return 'text-red-500';
    if (risk === 'Moderate') return 'text-yellow-500';
    return 'text-green-500';
  };

  const getRiskIcon = () => {
    if (risk === 'High') return <AlertCircle className="w-16 h-16" />;
    if (risk === 'Moderate') return <AlertTriangle className="w-16 h-16" />;
    return <CheckCircle className="w-16 h-16" />;
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-[#2a2a2a] rounded-lg p-8 max-w-md w-full relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 hover:bg-[#3a3a3a] p-2 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className={`flex justify-center mb-4 ${getRiskColor()}`}>
            {getRiskIcon()}
          </div>
          
          <h2 className="text-2xl font-bold mb-2">Prediction Result</h2>
          
          <div className="my-6">
            <p className="text-gray-400 mb-2">CVD Risk Level</p>
            <p className={`text-4xl font-bold ${getRiskColor()}`}>{risk}</p>
          </div>

          <p className="text-sm text-gray-400">
            {risk === 'High' && 'Please consult with a healthcare professional for a thorough evaluation.'}
            {risk === 'Moderate' && 'Consider regular check-ups and maintaining a healthy lifestyle.'}
            {risk === 'Low' && 'Keep maintaining your healthy lifestyle and regular check-ups.'}
          </p>

          <button
            onClick={onClose}
            className="w-full bg-white text-black py-3 px-6 rounded-md font-medium hover:bg-gray-200 transition-colors mt-6"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
