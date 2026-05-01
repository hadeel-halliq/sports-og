import { useState } from "react";
import Button from "./Button";
import OpinionCard from "./OpinionCard";
import OpinionPopup from "./OpinionPopup"; // popup الفورم
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function OpinionSection() {

  // state لتخزين الآراء
  const [opinions, setOpinions] = useState([
    {
      name: "محمد رامي",
      job: "معلم رياضة",
      rating: 4,
      text: "الحذاء كان رائعا ومريحا عند لبسه، وسعره مناسب جدا مع جودته، والشحن كان في الوقت المناسب.",
    },
    {
      name: "محمد رامي",
      job: "معلم رياضة",
      rating: 4,
      text: "الحذاء كان رائعا ومريحا عند لبسه، وسعره مناسب جدا مع جودته، والشحن كان في الوقت المناسب.",
    },
    {
      name: "محمد رامي",
      job: "معلم رياضة",
      rating: 4,
      text: "الحذاء كان رائعا ومريحا عند لبسه، وسعره مناسب جدا مع جودته، والشحن كان في الوقت المناسب.",
    },
    {
      name: "محمد رامي",
      job: "معلم رياضة",
      rating: 4,
      text: "الحذاء كان رائعا ومريحا عند لبسه، وسعره مناسب جدا مع جودته، والشحن كان في الوقت المناسب.",
    },
  ]);

  const [currentIndex, setCurrentIndex] = useState(0); // التحكم بالسلايدر
  const [showPopup, setShowPopup] = useState(false);    // التحكم بظهور popup
  const cardWidth = 320;

  // الانتقال للسلايدر التالي
  const nextSlide = () => {
    if (currentIndex < opinions.length - 1) setCurrentIndex(i => i + 1);
  };

  // الانتقال للسلايدر السابق
  const prevSlide = () => {
    if (currentIndex > 0) setCurrentIndex(i => i - 1);
  };

  // دالة إضافة رأي جديد
  const addOpinion = (newOpinion) => {
    setOpinions(prev => [...prev, newOpinion]);
    setShowPopup(false); // إغلاق الفورم بعد الإرسال
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-12 pb-12" dir="rtl">

      {/* عنوان + زر فتح popup */}
      <div className="pb-8 flex justify-between">
        <h2 className="font-bold text-2xl">اراء العملاء</h2>
        <Button buttonName="أضف رأيك" onClick={() => setShowPopup(true)} />
      </div>

      {/* موبايل: بطاقات عمودية بدون سلايدر */}
      <div className="flex flex-col gap-5 custom:hidden">
        {opinions.map((opinion, index) => (
          <OpinionCard key={index} {...opinion} />
        ))}
      </div>

      {/* شاشات أكبر: سلايدر */}
      <div className="relative hidden custom:block">

        {/* سهم اليمين */}
        <button
          type="button"
          onClick={prevSlide}
          disabled={currentIndex === 0}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-[rgba(248,248,248,1)] shadow"
        >
          <FontAwesomeIcon
            icon={faChevronRight}
            className={currentIndex === 0 ? "text-gray-400" : "text-black"}
          />
        </button>

        {/* سهم اليسار */}
        <button
          type="button"
          onClick={nextSlide}
          disabled={currentIndex === opinions.length - 1}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-[rgba(248,248,248,1)] shadow"
        >
          <FontAwesomeIcon
            icon={faChevronLeft}
            className={currentIndex === opinions.length - 1 ? "text-gray-400" : "text-black"}
          />
        </button>

        {/* عرض البطاقات */}
        <div className="overflow-hidden">
          <div
            className="flex gap-5 transition-transform duration-500"
            style={{ transform: `translateX(${currentIndex * cardWidth}px)` }}
          >
            {opinions.map((opinion, index) => (
              <OpinionCard key={index} {...opinion} />
            ))}
          </div>
        </div>
      </div>

      {/* النقاط — للسلايدر على الشاشات الكبيرة فقط */}
      <div className="hidden custom:flex justify-center gap-2 mt-6">
        {opinions.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentIndex(index)}
            className="w-3 h-3 rounded-full cursor-pointer border-0 p-0"
            style={{
              backgroundColor:
                currentIndex === index ? "rgba(109,109,109,1)" : "rgba(217,217,217,1)",
            }}
            aria-label={`الانتقال إلى الرأي ${index + 1}`}
          />
        ))}
      </div>

      {/* عرض popup عند showPopup true */}
      {showPopup && (
        <OpinionPopup
          closePopup={() => setShowPopup(false)}
          addOpinion={addOpinion}
        />
      )}
    </div>
  );
}