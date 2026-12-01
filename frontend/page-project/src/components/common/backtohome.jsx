import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function BackToHome() {
const navigate = useNavigate();

return (
    <button
        type="button"
        onClick={() => navigate("/")}
        className="px-5 py-2.5 -ml-100 inline-flex items-center gap-2 rounded-full border border-[#E8C5DF] bg-[#FCEBF4] text-sm font-semibold text-[#65345F] shadow-sm transition-all duration-300 hover:-translate-x-1 hover:border-[#B783B9] hover:bg-[#65345F] hover:text-white hover:shadow-md active:scale-95"
    >
        <FaArrowLeft size={14} />
        Back to Home
    </button>
);

}

export default BackToHome;
