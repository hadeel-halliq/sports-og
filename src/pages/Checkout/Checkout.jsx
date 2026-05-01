import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { useCartContext } from "../../context/CartContext";

const SY_RATE = 13000;

const PAYMENT_OPTIONS = [
  { value: "sham-cash", label: "شام كاش" },
  { value: "al-haram", label: "الهرم" },
  { value: "al-qadmous", label: "القدموس" },
  { value: "al-fouad", label: "الفؤاد" },
  { value: "cod", label: "نقدي عند الاستلام" },
  { value: "shipping-against", label: "شحن ضد الدفع" },
];

const SHIPPING_OPTIONS = [
  { value: "masarat", label: "مسارات" },
  { value: "qadmous", label: "القدموس" },
  { value: "hand", label: "استلام يد" },
];

// تحويل السعر للسوري 
function syLabel(usd) {
  return `${(usd * SY_RATE).toLocaleString("en-US")} ل.س`;
}

function RadioOption({ name, value, checked, onChange, label }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 py-1">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="h-4 w-4 shrink-0 border-gray-400 text-black accent-black focus:ring-black"
      />
      <span className="text-sm">{label}</span>
    </label>
  );
}

function SummaryRow({ title, usdAmount }) {
  return (
    <div className="flex flex-col gap-1 border-t border-gray-200 bg-[rgba(248,248,248,1)] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div className="text-right font-bold text-black">{title}</div>
      <div className="text-left">
        <div className="font-bold text-black">${usdAmount.toFixed(2)}</div>
        <div className="text-sm text-[rgba(109,109,109,1)]">{syLabel(usdAmount)}</div>
      </div>
    </div>
  );
}

export default function Checkout() {
  const { items } = useCartContext();
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0].value);
  const [shippingMethod, setShippingMethod] = useState(SHIPPING_OPTIONS[0].value);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // يجمع كل المنتجات
  const subtotalUSD = items.reduce(
    (sum, item) => sum + item.priceUSD * item.quantity,
    0
  );

  // الشحن مجاني
  const shippingUSD = 0;

  const finalUSD = subtotalUSD + shippingUSD;

  // تضغط "تأكيد الدفع" يظهر المودال
  const handleConfirm = () => setShowConfirmModal(true);

  return (
    <div className="relative container mx-auto mt-32 px-4 pb-16 sm:px-6 lg:px-12">
      {/* القسم الأول */}
      <section className="mb-14 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12" dir="rtl">
        <div>
          <h2 className="mb-6 text-xl font-bold text-black">تفاصيل الدفع</h2>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-800">
                الاسم الأول
              </label>
              <input
                type="text"
                placeholder="الاسم الأول"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-800">
                الاسم الأخير
              </label>
              <input
                type="text"
                placeholder="الاسم الأخير"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-800">
                رقم الجوال
              </label>
              <input
                type="tel"
                placeholder="+963 --- --- ---"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-800">
                الشحن
              </label>
              <input
                type="text"
                placeholder="المدينة / المنطقة"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-black"
              />
            </div>
          </form>
        </div>
        <div className="flex flex-col">
          <div >
            <h2 className="mb-4 text-xl font-bold text-black">طريقة الدفع</h2>
            <div className="mb-8 space-y-1 flex flex-wrap gap-4">
              {PAYMENT_OPTIONS.map((opt) => (
                <RadioOption
                  key={opt.value}
                  name="payment"
                  value={opt.value}
                  checked={paymentMethod === opt.value}
                  onChange={setPaymentMethod}
                  label={opt.label}
                />
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-bold text-black">طريقة الشحن</h2>
            <div className="mb-8 space-y-1 flex flex-wrap gap-4">
              {SHIPPING_OPTIONS.map((opt) => (
                <RadioOption
                  key={opt.value}
                  name="shipping"
                  value={opt.value}
                  checked={shippingMethod === opt.value}
                  onChange={setShippingMethod}
                  label={opt.label}
                />
              ))}
            </div>
          </div>
          <div>
            <h2 className="mb-2 text-xl font-bold text-black">ملاحظات</h2>
            <textarea
              rows={4}
              placeholder="أي ملاحظات إضافية..."
              className="w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-black outline-none focus:border-black"
            />
          </div>
        </div>

      </section>

      {/* القسم الثاني — تفاصيل الطلب */}
      <section className="mb-14" dir="rtl">
        <h2 className="mb-6 text-xl font-bold text-black">تفاصيل الطلب</h2>

        {items.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 py-8 text-center text-[rgba(109,109,109,1)]">
            لا توجد منتجات في السلة.
          </p>
        ) : (
          // <div className="overflow-hidden rounded-xl border border-gray-200">
          //   <div className="hidden grid-cols-5 gap-4 border-b border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 lg:grid">
          //     <div className="col-span-1 text-right">الصورة</div>
          //     <div className="col-span-3 text-right">المنتج</div>
          //     <div className="col-span-1 text-left">السعر</div>
          //   </div>

          //   <ul className="divide-y divide-gray-100">
          //     {items.map((item) => (
          //       <li key={`${item.id}-${item.color}-${item.size}`}>
          //         <div className="flex flex-col gap-4 px-4 py-4 lg:grid lg:grid-cols-5 lg:items-center lg:gap-4">
          //           <div className="flex shrink-0 justify-center lg:justify-start">
          //             <img
          //               src={item.image}
          //               alt={item.name}
          //               className="h-24 w-24 rounded-lg object-cover"
          //             />
          //           </div>
          //           <div className="min-w-0 text-right lg:col-span-3">
          //             <h3 className="font-bold text-black">{item.name}</h3>
          //             <p className="mt-1 line-clamp-3 text-sm text-[rgba(109,109,109,1)]">
          //               {item.details}
          //             </p>
          //             <p className="mt-2 text-xs text-gray-500">
          //               {item.quantity} × ${item.priceUSD}
          //             </p>
          //           </div>
          //           <div className="text-left lg:col-span-1">
          //             <div className="font-bold text-black">
          //               ${(item.priceUSD * item.quantity).toFixed(2)}
          //             </div>
          //             <div className="text-sm text-[rgba(109,109,109,1)]">
          //               {syLabel(item.priceUSD * item.quantity)}
          //             </div>
          //           </div>
          //         </div>
          //       </li>
          //     ))}
          //   </ul>

          //   <div className="border-t border-gray-200">
          //     <SummaryRow title="السعر الكامل" usdAmount={subtotalUSD} />
          //     <SummaryRow title="تكلفة الشحن" usdAmount={shippingUSD} />
          //     <SummaryRow title="الإجمالي النهائي" usdAmount={finalUSD} />
          //   </div>
          // </div>
          <div>
             <div className="hidden grid-cols-5 gap-4 border-b border-gray-200 bg-gray-50 px-4 py-3 mb-5 text-sm font-semibold text-gray-700 lg:grid">
              <div className="col-span-1 text-right">الصورة</div>
              <div className="col-span-3 text-right">المنتج</div>
              <div className="col-span-1 text-left">السعر</div>
            </div>

            <ul className="bg-[rgba(248,248,248,1)]">
              {items.map((item) => (
                <li key={`${item.id}-${item.color}-${item.size}`}>
                  <div className="flex flex-col gap-4 px-4 py-4 mb-5 border-b  border-primary lg:grid lg:grid-cols-5 lg:items-center lg:gap-4">
                    <div className="flex shrink-0 justify-center lg:justify-start">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-24 rounded-lg object-cover"
                      />
                    </div>
                    <div className="min-w-0 text-right lg:col-span-3">
                      <h3 className="font-bold text-black">{item.name}</h3>
                      <p className="mt-1 line-clamp-3 text-sm text-[rgba(109,109,109,1)]">
                        {item.details}
                      </p>
                      <p className="mt-2 text-xs text-gray-500">
                        {item.quantity} × ${item.priceUSD}
                      </p>
                    </div>
                    <div className="text-left lg:col-span-1">
                      <div className="font-bold text-black">
                        ${(item.priceUSD * item.quantity).toFixed(2)}
                      </div>
                      <div className="text-sm text-[rgba(109,109,109,1)]">
                        {syLabel(item.priceUSD * item.quantity)}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-gray-200">
              <SummaryRow title="السعر الكامل" usdAmount={subtotalUSD} />
              <SummaryRow title="تكلفة الشحن" usdAmount={shippingUSD} />
              <SummaryRow title="الإجمالي النهائي" usdAmount={finalUSD} />
            </div>
          </div>
        )}
      </section>

      {/* القسم الثالث */}
      <div className="flex justify-end" dir="rtl">
        <button
          type="button"
          onClick={handleConfirm}
          className="w-full rounded-lg bg-[rgba(18,18,18,1)] px-8 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 sm:w-auto"
        >
          تأكيد الدفع
        </button>
      </div>

      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white px-8 py-10 text-center shadow-xl">
            <div className="mb-4 flex justify-center text-5xl text-green-600">
              <FontAwesomeIcon icon={faCircleCheck} aria-hidden />
            </div>
            <h2 id="confirm-title" className="text-xl font-bold text-black">
              تم تأكيد الدفع
            </h2>
            <button
              type="button"
              onClick={() => setShowConfirmModal(false)}
              className="mt-8 w-full rounded-lg bg-[rgba(18,18,18,1)] py-2.5 text-sm font-medium text-white"
            >
              حسناً
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
