import { Trash2, CircleChevronUp, CircleChevronDown, CirclePlus, CircleMinus } from "lucide-react";

export default function CartRow({ item, onUpdate, onDelete }) {

  const currentColorIndex = item.colors.indexOf(item.color);
  const currentSizeIndex = item.sizes.indexOf(item.size);


  return (
    <tr className="text-center bg-[rgba(248,248,248,1)] transition">
      <td className="px-4 py-3 w-[200px] h-[50px]"><img src={item.image} className="w-[90px] h-[80px] mx-auto" /></td>

      <td className="px-2 py-3 flex flex-col items-start w-[290px]">
        <p className="font-medium text-xs lg:text-sm mb-2 text-secondary">{item.name}</p>
        <p className="text-xs md:text-[13px] text-right ml-[30px] text-[rgba(109,109,109,1)]">{item.details}</p>
      </td>

      {/* الألوان */}
      <td className="px-4 py-3 ">
        <div className="flex justify-center gap-2 items-center text-[rgba(109,109,109,1)]">
          {item.color}
          <div className="flex flex-col gap-2">
            <CircleChevronUp
              className="cursor-pointer w-5"
              onClick={() =>
                onUpdate(
                  item.id,
                  "color",
                  item.colors[(currentColorIndex + 1) % item.colors.length]
                )
              }
            />

            <CircleChevronDown
              className="cursor-pointer w-5"
              onClick={() =>
                onUpdate(
                  item.id,
                  "color",
                  item.colors[
                  (currentColorIndex - 1 + item.colors.length) %
                  item.colors.length
                  ]
                )
              }
            />
          </div>
        </div>
      </td>

      {/* المقاس */}
      <td className="px-4 py-3">
        <div className="flex justify-center gap-2 items-center text-[rgba(109,109,109,1)]">
          <p>قياس</p>
          {item.size}
          <div className="flex flex-col gap-2">

            <CircleChevronUp
              className="cursor-pointer w-5"
              onClick={() =>
                onUpdate(
                  item.id,
                  "size",
                  item.sizes[(currentSizeIndex + 1) % item.sizes.length]
                )
              }
            />

            <CircleChevronDown
              className="cursor-pointer w-5"
              onClick={() =>
                onUpdate(
                  item.id,
                  "size",
                  item.sizes[
                  (currentSizeIndex - 1 + item.sizes.length) %
                  item.sizes.length
                  ]
                )
              }
            />
          </div>
        </div>
      </td>

      {/* عدد القطع  */}
      <td className="px-4 py-3">
        <div className="flex justify-center items-center gap-2 text-[rgba(109,109,109,1)]">
          <p>قطع</p>
          {item.quantity}
          <div className="flex flex-col gap-2">
            <button onClick={() => onUpdate(item.id, "quantity", item.quantity + 1)} className="p-1 cursor-pointer rounded"><CirclePlus size={16} /></button>
            <button onClick={() => item.quantity > 1 && onUpdate(item.id, "quantity", item.quantity - 1)} className="p-1 cursor-pointer rounded"><CircleMinus size={16} /></button>
          </div>
        </div>
      </td>
      
      {/* السعر */}
      <td className="px-4 py-3">
        <div className="text-lg font-bold">
          ${item.priceUSD * item.quantity}
        </div>

        <div className="text-xs text-gray-500">
          {item.priceUSD * item.quantity * 13000} ل.س
        </div>
      </td>

      {/* الحذف */}
      <td className="px-4 py-3">
        <button onClick={() => onDelete(item)} className="text-red-500 flex items-center gap-1 cursor-pointer">
          <Trash2 size={16} /> حذف
        </button>
      </td>
    </tr>
  );
}
