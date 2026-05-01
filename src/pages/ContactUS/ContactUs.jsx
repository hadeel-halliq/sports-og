import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faTelegram,
} from "@fortawesome/free-brands-svg-icons";

const MAP_EMBED_SRC =
  "https://maps.google.com/maps?q=Aleppo+Meridian,+Syria&t=&z=14&ie=UTF8&iwloc=&output=embed";

// animation for sections (split left/right)
const leftVariant = {
  hidden: { opacity: 0, x: -60 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const rightVariant = {
  hidden: { opacity: 0, x: 60 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// animation for normal sections
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

function IconLinkCircle({ href, label, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-white transition-opacity hover:opacity-85"
    >
      <FontAwesomeIcon icon={icon} className="text-lg" />
    </a>
  );
}

export default function ContactUs() {
  const [faqValue, setFaqValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const options = [
    { value: "where", label: "أين يقع المكان بالتفصيل؟" },
    { value: "products", label: "ما هي المنتجات المتوفرة" },
  ];

  const selectedLabel =
    options.find((opt) => opt.value === faqValue)?.label ||
    "اختر سؤالاً...";

  return (
    <div className="relative container mx-auto mt-28 px-4 pb-20 sm:px-6 lg:mt-32 lg:px-12">
      {/* القسم الأول */}
      <section
        className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16"
        dir="rtl"
      >
        <motion.div
          variants={rightVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h1 className="mb-4 text-3xl font-bold text-black">تواصل معنا</h1>
          <p className="mb-10 max-w-xl leading-relaxed text-[rgba(109,109,109,1)]">
            نحن جاهزون للإجابة على استفساراتك حول كل ما يخص منتجاتنا وتجهيزك
            للأفضل. انضم إلينا عبر منصات التواصل الاجتماعي لتبقى على اطلاع دائم
            بكل ما هو جديد.
          </p>

          <div className="space-y-8">
            <a
              href="https://maps.google.com/?q=Syria,+Aleppo"
              target="_blank"
              rel="noopener noreferrer"
              className="group block text-right transition-opacity hover:opacity-80"
            >
              <div className="mb-1 flex items-center justify-start gap-4 font-semibold text-black">
                <div className="bg-black rounded-full p-4 inline-flex items-center justify-center w-6 h-6">
                  <FontAwesomeIcon icon={faLocationDot} className="text-primary text-sm" />
                </div>
                <div>
                  <p>الموقع</p>
                  <p className="text-sm text-[rgba(109,109,109,1)]">سوريا، حلب</p>
                </div>
              </div>
            </a>

            <a
              href="tel:+963941234567"
              className="block text-right transition-opacity hover:opacity-80"
            >
              <div className="mb-1 flex items-center justify-start gap-4 font-semibold text-black">
                <div className="bg-black rounded-full p-4 inline-flex items-center justify-center w-6 h-6">
                  <FontAwesomeIcon icon={faPhone} className="text-primary" />
                </div>
                <div>
                  <p>رقم الموبايل</p>
                  <p className="text-sm text-[rgba(109,109,109,1)]" dir="ltr">
                    +963 941 234 567
                  </p>
                </div>
              </div>
            </a>

            <a
              href="mailto:support@storename.com"
              className="block text-right transition-opacity hover:opacity-80"
            >
              <div className="mb-1 flex items-center justify-start gap-4 font-semibold text-black">
                <div className="bg-black rounded-full p-4 inline-flex items-center justify-center w-6 h-6">
                  <FontAwesomeIcon icon={faEnvelope} className="text-primary" />
                </div>
                <div>
                  <p>البريد الإلكتروني</p>
                  <p className="text-sm text-[rgba(109,109,109,1)]" dir="ltr">
                    support@storename.com
                  </p>
                </div>
              </div>
            </a>
          </div>

          <div className="my-10 h-px w-full bg-[rgba(217,217,217,1)]" aria-hidden />

          <h2 className="mb-5 text-xl font-bold text-black">انضم إلينا</h2>
          <div className="flex flex-wrap justify-start gap-3">
            <IconLinkCircle href="https://facebook.com" label="فيسبوك" icon={faFacebookF} />
            <IconLinkCircle href="https://instagram.com" label="إنستغرام" icon={faInstagram} />
            <IconLinkCircle href="https://telegram.org" label="تيليغرام" icon={faTelegram} />
          </div>
        </motion.div>

        <motion.div
          variants={leftVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="rounded-2xl bg-[rgba(0,0,0,0.2)] p-6 sm:p-8"
          dir="rtl"
        >
          <h2 className="mb-6 text-xl font-bold text-black">أرسل رسالتك</h2>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="mb-2 block text-[16px] font-medium text-secondary">الاسم الكامل</label>
              <input
                type="text"
                placeholder="أدخل اسمك الكامل"
                className="w-full rounded-lg border border-gray-300/80 bg-white/90 px-4 py-3 text-sm outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-2 block text-[16px] font-medium text-secondary">البريد الإلكتروني</label>
              <input
                type="email"
                placeholder="example@email.com"
                dir="ltr"
                className="w-full rounded-lg border border-gray-300/80 bg-white/90 px-4 py-3 text-sm outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-2 block text-[16px] font-medium text-secondary">اكتب رسالتك</label>
              <textarea
                rows={5}
                placeholder="اكتب رسالتك هنا..."
                className="w-full resize-y rounded-lg border border-gray-300/80 bg-white/90 px-4 py-3 text-sm outline-none focus:border-black"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[rgba(18,18,18,1)] py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
            >
              إرسال
            </button>
          </form>
        </motion.div>
      </section>

      {/* القسم الثاني — الخريطة */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mb-16"
        dir="rtl"
      >
        <h2 className="mb-4 text-xl font-bold text-black">موقعنا</h2>
        <div className="aspect-[21/9] min-h-[220px] w-full overflow-hidden rounded-2xl bg-[rgba(248,248,248,1)]">
          <iframe
            title="خريطة — حلب الميرديان"
            src={MAP_EMBED_SRC}
            className="h-full min-h-[280px] w-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="mt-2 text-sm text-[rgba(109,109,109,1)]">حلب — الميرديان</p>
      </motion.section>

      {/* القسم الثالث — الأسئلة الشائعة */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="w-full sm:flex sm:flex-col md:flex md:flex-row justify-between gap-4"
        dir="rtl"
      >
        <h2 className="text-xl font-bold text-black">الأسئلة الشائعة</h2>

        <div className="relative w-full md:w-1/2">
          {/* Trigger */}
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-between cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-black"
          >
            <span>{selectedLabel}</span>
            <FontAwesomeIcon
              icon={faChevronDown}
              className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
            />
          </div>

          {/* Dropdown */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute z-10 mt-2 w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg"
              >
                {options.map((opt) => (
                  <motion.div
                    key={opt.value}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setFaqValue(opt.value);
                      setIsOpen(false);
                    }}
                    className="cursor-pointer px-4 py-3 text-sm hover:bg-gray-100"
                  >
                    {opt.label}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Answer */}
        <AnimatePresence mode="wait">
          {faqValue === "where" && (
            <motion.p
              key="where"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-2 md:mt-0 rounded-lg border border-gray-100 bg-[rgba(248,248,248,1)] px-4 py-3 text-sm leading-relaxed text-[rgba(109,109,109,1)]"
            >
              حلب الميرديان
            </motion.p>
          )}

          {faqValue === "products" && (
            <motion.p
              key="products"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-2 md:mt-0 rounded-lg border border-gray-100 bg-[rgba(248,248,248,1)] px-4 py-3 text-sm leading-relaxed text-[rgba(109,109,109,1)]"
            >
              كل المستلزمات الرياضية
            </motion.p>
          )}
        </AnimatePresence>
      </motion.section>
    </div>
  );
}
