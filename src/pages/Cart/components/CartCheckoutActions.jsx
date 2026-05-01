import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function CartCheckoutActions() {
  const navigate = useNavigate();

  return (
    <div className="mt-8 flex w-full flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
      <button
        type="button"
        onClick={() => navigate("/products")}
        className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[rgba(109,109,109,1)] bg-white px-6 py-3 text-sm font-medium text-[rgba(109,109,109,1)] transition-colors hover:bg-[rgba(248,248,248,1)] sm:w-auto"
      >
        <span>العودة للتسوق</span>
        <FontAwesomeIcon icon={faArrowRight} className="text-[rgba(109,109,109,1)]" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => navigate("/checkout")}
        className="w-full rounded-lg bg-[rgba(18,18,18,1)] px-6 py-3 text-sm font-medium text-[rgba(255,255,255,1)] transition-opacity hover:opacity-90 sm:w-auto"
      >
        إتمام الدفع
      </button>
    </div>
  );
}
