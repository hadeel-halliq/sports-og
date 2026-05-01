import { X } from "lucide-react";

export default function DeletePopup({ item, onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-4 rounded-2xl w-72 text-center space-y-4 relative shadow-lg">

        {/* زر الإغلاق */}
        <button
          onClick={onClose}
          className="absolute top-2 left-2 text-gray-400 hover:text-black"
        >
          <X size={18} />
        </button>

        <p className="text-sm font-medium">هل تريد حذف المنتج؟</p>

        <div className="flex gap-2 justify-center">
          {/* زر نعم */}
          <button
            onClick={() => {
              onConfirm(item.id);
              onClose(); // 🔥 إغلاق تلقائي
            }}
            className="bg-red-500 text-white px-3 py-1 text-sm rounded-lg hover:bg-red-600 transition"
          >
            نعم
          </button>

          {/* زر لا */}
          <button
            onClick={onClose}
            className="border px-3 py-1 text-sm rounded-lg hover:bg-gray-100 transition"
          >
            لا
          </button>
        </div>
      </div>
    </div>
  );
}