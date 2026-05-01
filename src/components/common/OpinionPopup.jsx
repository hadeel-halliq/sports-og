import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-regular-svg-icons"; // النجوم تبقى regular
import { faXmark } from "@fortawesome/free-solid-svg-icons"; // X من solid

export default function OpinionPopup({ closePopup, addOpinion }) {

  // state للفورم
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(0);

  // إرسال الفورم
  const handleSubmit = (e) => {
    e.preventDefault();

    const newOpinion = { name, email, text, rating };

    addOpinion(newOpinion); // إضافة الرأي الجديد + إغلاق الفورم من parent
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      {/* صندوق الفورم */}
      <div className="bg-white w-[370px] md:w-[450px] p-6 rounded-xl relative" dir="rtl">

        {/* زر X لإغلاق الفورم */}
        <button
          onClick={closePopup}
          className="absolute top-3 left-3 text-gray-500 hover:text-black"
        >
          <FontAwesomeIcon icon={faXmark} className="text-xl"/>
        </button>

        <h2 className="text-xl font-bold mb-2">أضف رأيك عن المنتج</h2>
        <p className="text-sm mb-4">أضف تقييمك</p>

        {/* النجوم للتقييم */}
        <div className="flex gap-2 mb-4 text-xl">
          {[1,2,3,4,5].map((star)=>(
            <FontAwesomeIcon
              key={star}
              icon={faStar}
              className="cursor-pointer"
              onClick={()=>setRating(star)}
            />
          ))}
        </div>

        {/* الفورم */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">

          {/* الاسم الكامل */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium mb-2">الاسم الكامل</label>
            <input
              type="text"
              placeholder="الاسم الكامل"
              className="border p-2 rounded text-sm"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />
          </div>

          {/* الايميل */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium mb-2">الايميل</label>
            <input
              type="email"
              placeholder="الايميل"
              className="border p-2 rounded text-sm"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>

          {/* الرأي */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium mb-2">رأيك</label>
            <textarea
              placeholder="اكتب هنا"
              className="border p-2 rounded h-24 text-sm"
              value={text}
              onChange={(e)=>setText(e.target.value)}
            />
          </div>

          {/* زر الإرسال */}
          <button
            type="submit"
            className="bg-black text-white py-2 rounded-lg mt-2 cursor-pointer"
          >
            ارسال
          </button>

        </form>
      </div>
    </div>
  );
}