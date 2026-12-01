import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function BackButton({ label = "Back", onClick }) {
const navigate = useNavigate();

const handleBack = () => {
    if (onClick) {
        onClick();
    } else {
        navigate(-1);
    }
};

return (
    <button
        type="button"
        onClick={handleBack}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8C5DF] bg-[#FCEBF4] px-5 py-2.5 text-sm font-semibold text-[#65345F] shadow-sm transition-all duration-300 hover:-translate-x-1 hover:border-[#B783B9] hover:bg-[#65345F] hover:text-white hover:shadow-md active:scale-95"
    >
        <FaArrowLeft size={14} />
        {label}
    </button>
);


}

export default BackButton;
