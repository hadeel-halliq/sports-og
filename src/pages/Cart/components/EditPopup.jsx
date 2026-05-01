import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function CustomEditPopup({ item, onClose, onSave }) {
  const [form, setForm] = useState(item);

  const colors = ["أحمر", "أزرق", "أسود"];
  const sizes = ["S", "M", "L"];

  const [openColor, setOpenColor] = useState(false);
  const [openSize, setOpenSize] = useState(false);

  const handleQuantity = (value) => {
    if (value === "") {
      setForm({ ...form, quantity: "" });
      return;
    }
    const num = +value;
    if (num > 0) setForm({ ...form, quantity: num });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" dir="rtl">
      <div className="bg-white w-80 p-5 rounded-2xl shadow-lg space-y-4 relative">

        {/* زر الإغلاق */}
        <button
          onClick={onClose}
          className="absolute top-3 left-3 text-gray-400 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-lg font-bold text-center">تعديل المنتج</h2>

        {/* لون */}
        <div className="space-y-1 text-right relative">
          <label className="text-sm text-gray-600">اللون</label>
          <div
            onClick={() => setOpenColor(!openColor)}
            className="flex justify-between items-center w-full border rounded-lg p-2 cursor-pointer hover:ring-1 hover:ring-black transition"
          >
            <span>{form.color}</span>
            <ChevronDown size={16} />
          </div>
          {openColor && (
            <div className="absolute top-full mt-1 w-full bg-white border rounded-lg shadow-lg z-50">
              {colors.map((c) => (
                <div
                  key={c}
                  onClick={() => {
                    setForm({ ...form, color: c });
                    setOpenColor(false);
                  }}
                  className="p-2 hover:bg-gray-100 cursor-pointer text-sm"
                >
                  {c}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* مقاس */}
        <div className="space-y-1 text-right relative">
          <label className="text-sm text-gray-600">المقاس</label>
          <div
            onClick={() => setOpenSize(!openSize)}
            className="flex justify-between items-center w-full border rounded-lg p-2 cursor-pointer hover:ring-1 hover:ring-black transition"
          >
            <span>{form.size}</span>
            <ChevronDown size={16} />
          </div>
          {openSize && (
            <div className="absolute top-full mt-1 w-full bg-white border rounded-lg shadow-lg z-50">
              {sizes.map((s) => (
                <div
                  key={s}
                  onClick={() => {
                    setForm({ ...form, size: s });
                    setOpenSize(false);
                  }}
                  className="p-2 hover:bg-gray-100 cursor-pointer text-sm"
                >
                  {s}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* كمية */}
        <div className="space-y-1 text-right">
          <label className="text-sm text-gray-600">الكمية</label>
          <input
            type="number"
            min="1"
            value={form.quantity}
            onChange={(e) => handleQuantity(e.target.value)}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-black text-sm"
          />
        </div>

        {/* زر حفظ */}
        <button
          onClick={() => {
            if (!form.quantity || form.quantity < 1) return;
            onSave(item.id, "color", form.color);
            onSave(item.id, "size", form.size);
            onSave(item.id, "quantity", form.quantity);
            onClose();
          }}
          className="w-full bg-black text-white py-2 rounded-lg text-sm hover:opacity-90 transition"
        >
          حفظ
        </button>
      </div>
    </div>
  );
}