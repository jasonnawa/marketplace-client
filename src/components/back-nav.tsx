import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface BackNavProps {
  to: string;   
  children?: React.ReactNode; 
}

export default function BackNav({ to, children }: BackNavProps) {
  const navigate = useNavigate();

  return (
    <div className="w-full py-3 px-1 flex items-center ">
      <button
        onClick={() => navigate(to)}
        className="flex items-center text-gray-700 hover:text-gray-900"
      >
        <ArrowLeft className="w-5 h-5" /> Back
      </button>

      {/* Centered content if needed */}
      <div className="flex-1 text-center font-medium">
        {children}
      </div>
    </div>
  );
}
