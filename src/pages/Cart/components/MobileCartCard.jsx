import { Trash2, Pencil } from "lucide-react";

export default function MobileCartCard({ item, onEdit, onDelete }) {
  return (
    <div className="flex p-3 gap-3 bg-[rgba(248,248,248,1)]">
      <img src={item.image} className="w-20 h-20 rounded-lg" />

      <div className="flex-1">
        <div className="font-medium">{item.name}</div>
        <div className="text-sm text-gray-500">{item.color} - {item.size}</div>
        <div className="mt-1 font-bold">${item.priceUSD * item.quantity}</div>
        <div className="text-xs text-gray-400">{item.priceUSD * 13000 * item.quantity} ل.س</div>
      </div>

      <div className="flex flex-col justify-between">
        <Pencil onClick={() => onEdit(item)} className="cursor-pointer" />
        <Trash2 onClick={() => onDelete(item)} className="text-red-500 cursor-pointer" />
      </div>
    </div>
  );
}