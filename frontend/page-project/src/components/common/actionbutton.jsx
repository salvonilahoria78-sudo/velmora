import { FaEdit, FaTrash } from "react-icons/fa";

function ActionButtons({ onEdit, onDelete }) {
return ( <div className="flex items-center gap-3"> <button
             type="button"
             onClick={onEdit}
             className="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-100 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-200"
         > <FaEdit />
 </button>


        <button
            type="button"
            onClick={onDelete}
            className="flex cursor-pointer items-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-200"
        >
            <FaTrash />
           
        </button>
    </div>
);


}

export default ActionButtons;
