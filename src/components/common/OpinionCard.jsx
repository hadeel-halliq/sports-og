import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-regular-svg-icons";
import opinionImg from "../../assets/images/opinionImg.png";

export default function OpinionCard({ name, text, rating }) {
  return (
    <div className="w-full lg:w-[400px] shrink-0 custom:min-w-[280px] custom:sm:min-w-[320px] bg-[rgba(248,248,248,1)] px-4 py-4 rounded-lg">

      {/* صورة واسم العميل */}
      <div className="flex gap-4 items-center mb-4">
        <img src={opinionImg} alt="clientImage" className="w-16 h-16"/>
        <div>
          <h2 className="text-lg font-bold">{name}</h2>
        </div>
      </div>

      {/* عرض النجوم */}
      <div className="flex gap-1 text-xl mb-4">
        {[1,2,3,4,5].map((star)=>(
          <FontAwesomeIcon
            key={star}
            icon={faStar}
            className={star <= rating ? "text-yellow-400" : "text-gray-300"} // لون حسب التقييم
          />
        ))}
      </div>

      {/* نص الرأي */}
      <p className="text-sm text-[rgba(109,109,109,1)]">
        {text}
      </p>
    </div>
  );
}