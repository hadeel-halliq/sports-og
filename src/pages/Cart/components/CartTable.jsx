import { useCartContext } from "../../../context/CartContext";
import { useState } from "react"
import CartRow from "./CartRow";
import MobileCartCard from "./MobileCartCard";
import EditPopup from "./EditPopup";
import DeletePopup from "./DeletePopup";

export default function CartTable() {
  const { items, updateItem, deleteItem } = useCartContext();

  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const totalUSD = items.reduce((sum, item) => sum + item.priceUSD * item.quantity, 0);

  return (
    <div className="w-full" dir="rtl">
      {/* Desktop */}
      <div className="hidden custom:block">
        <table className="w-full border-separate border-spacing-y-2 text-sm">
          <tbody>
            {items.map((item) => (
              <CartRow
                key={`${item.id}-${item.color}-${item.size}`} // 🟢 مهم: كل كارت عنده key فريد
                item={item}
                onUpdate={updateItem}
                onDelete={setDeletingItem}
              />
            ))}
            <tr className="bg-gray-100 font-bold">
              <td className="md:px-5 lg:px-14 py-3 text-right">السعر الكامل</td>
              <td colSpan="5"></td>
              <td className="pl-6 py-3 text-center">
                <div>${totalUSD}</div>
                <div className="text-xs text-gray-500">{totalUSD * 13000} ل.س</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <div className="space-y-3 custom:hidden">
        {items.map((item) => (
          <MobileCartCard
            key={`${item.id}-${item.color}-${item.size}`}
            item={item}
            onEdit={setEditingItem}
            onDelete={setDeletingItem}
          />
        ))}
        <div className="bg-[rgba(248,248,248,1)] p-4 rounded-xl flex justify-between items-center font-bold">
          <div className="text-right"><p>السعر الكامل</p></div>
          <div className="text-lg flex flex-col items-center">
            ${totalUSD}
            <p className="text-xs text-gray-500">{totalUSD * 13000} ل.س</p>
          </div>
        </div>
      </div>

      {editingItem && <EditPopup item={editingItem} onClose={() => setEditingItem(null)} onSave={updateItem} />}
      {deletingItem && <DeletePopup item={deletingItem} onClose={() => setDeletingItem(null)} onConfirm={deleteItem} />}
    </div>
  );
}