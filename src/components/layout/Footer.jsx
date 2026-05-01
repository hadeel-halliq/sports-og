import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTelegram,
} from "@fortawesome/free-brands-svg-icons";
import whiteLogo from "../../assets/images/whiteLogo.png";

const navLinks = [
  { label: "الرئيسية", to: "/" },
  { label: "من نحن", to: "/about" },
  { label: "المنتجات", to: "/products" },
  { label: "اتصل بنا", to: "/contact" },
];

const secondaryLinks = [
  { label: "جديد", to: "/products" },
  { label: "عروض", to: "/products" },
  { label: "رجال", to: "/products" },
  { label: "نساء", to: "/products" },
  { label: "معدات", to: "/products" },
  { label: "إكسسوارات", to: "/products" },
  { label: "جملة ومفرق", to: "/products" },
];

const linkUnderline =
  "inline-block border-b border-[rgba(189,189,189,1)] pb-0.5 text-sm transition-opacity hover:opacity-90 sm:text-base";

const social = [
  {
    icon: faFacebookF,
    href: "https://www.facebook.com",
    label: "Facebook",
  },
  {
    icon: faInstagram,
    href: "https://www.instagram.com",
    label: "Instagram",
  },
  {
    icon: faTelegram,
    href: "https://t.me",
    label: "Telegram",
  },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-primary">
      <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-12 border-t border-t-primary">
        <div
          className="grid grid-cols-1 gap-10 py-10 sm:gap-12 md:grid-cols-2 md:gap-10 lg:grid-cols-3 items-center"
          dir="rtl"
        >
          {/* القسم 1: صورة + أيقونات */}
          <div className="flex flex-col items-center gap-5 md:items-start">
            <img
              src={whiteLogo}
              alt="OG-Sports"
              className="h-auto w-[100px] rounded object-contain sm:w-[120px] lg:w-[140px]"
            />
            <div className="flex flex-row items-center justify-center gap-3 sm:gap-4">
              {social.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition hover:scale-105 hover:shadow-md"
                >
                  <FontAwesomeIcon icon={icon} className="text-[1.05rem]" />
                </a>
              ))}
            </div>
          </div>

          {/* القسم 2: روابط */}
          <div className="flex flex-col items-center gap-6 md:items-start">
            <nav
              className="flex flex-wrap justify-center gap-x-4 gap-y-3 sm:justify-start md:gap-x-5"
              aria-label="روابط رئيسية"
            >
              {navLinks.map(({ label, to }) => (
                <Link key={to} to={to} >
                  {label}
                </Link>
              ))}
            </nav>
            <nav
              className="flex flex-wrap justify-center gap-x-3 gap-y-2 sm:justify-start"
              aria-label="روابط إضافية"
            >
              {secondaryLinks.map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  className="text-xs text-primary/90 transition hover:text-primary sm:text-sm"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* القسم 3: ابدأ معنا */}
          <div className="flex flex-col items-center gap-3 md:col-span-2 md:items-start lg:col-span-1">
            <h2 className="text-base font-semibold sm:text-lg">ابدأ معنا</h2>
            <label htmlFor="footer-email" className="sr-only">
              البريد الإلكتروني
            </label>
            <input
              id="footer-email"
              type="email"
              name="email"
              placeholder="البريد الإلكتروني"
              autoComplete="email"
              className="w-full max-w-sm rounded-lg border border-[rgba(189,189,189,0.5)] bg-black/40 px-4 py-2.5 text-sm text-primary placeholder:text-primary/50 outline-none transition focus:border-[rgba(189,189,189,1)] focus:ring-1 focus:ring-[rgba(189,189,189,0.6)] md:max-w-none"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto w-10/12 max-w-5xl border-t border-[rgba(189,189,189,0.35)]" />

      <p className="px-4 py-6 text-center text-sm text-primary/90" dir="rtl">
        © 2026 متجر OG-Sports. جميع الحقوق محفوظة.
      </p>
    </footer>
  );
}
