import { useMemo, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCartContext } from "../../context/CartContext";
import { mapProductToCartItem } from "../../utils/mapProductToCartItem";

import tishert from "../../assets/images/tishert.png";
import shoes from "../../assets/images/shoes.png";
import allcloth from "../../assets/images/allcloth.png";
import equipment from "../../assets/images/equipment.png";

const PRODUCTS = [
  {
    id: "search-1",
    title: "حذاء رياضي (Nike)",
    description:
      "حذاء رياضي لماركة عالمية، يساعدك على المشي بأريحية فائقة ويُعد من الأحذية المريحة للاستخدام اليومي.",
    priceUSD: 35,
    image: shoes,
    colors: ["black", "white", "blue"],
    sizes: [37, 38, 39, 40, 41, 42],
  },
  {
    id: "search-2",
    title: "تيشيرت رياضي",
    description: "خامة مريحة وخفيفة، مناسبة للتمارين والاستخدام اليومي.",
    priceUSD: 18,
    image: tishert,
    colors: ["black", "white"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "search-3",
    title: "طقم رياضي كامل",
    description: "طقم رياضي عملي بتصميم عصري وجودة ممتازة.",
    priceUSD: 60,
    image: allcloth,
    colors: ["black", "blue"],
    sizes: ["M", "L", "XL"],
  },
  {
    id: "search-5",
    title: "حذاء جري",
    description: "ثبات ممتاز وراحة أثناء الجري لمسافات طويلة.",
    priceUSD: 48,
    image: shoes,
    colors: ["white", "blue"],
    sizes: [38, 39, 40, 41, 42, 43],
  },
  {
    id: "search-6",
    title: "هودي رياضي",
    description: "مثالي للأجواء الباردة مع لمسة ناعمة ومظهر أنيق.",
    priceUSD: 40,
    image: tishert,
    colors: ["black", "gray"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "search-7",
    title: "طقم تمارين (OG)",
    description: "طقم مناسب للتمارين بمرونة عالية وتهوية ممتازة.",
    priceUSD: 55,
    image: allcloth,
    colors: ["black", "white"],
    sizes: ["M", "L", "XL"],
  }
];

function formatUSD(value) {
  return `$${Number(value).toFixed(2)}`;
}

export default function Search() {
  const [query, setQuery] = useState("");
  const { addToCart } = useCartContext();
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter((p) => {
      const haystack = `${p.title} ${p.description}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const handleAddToCart = (product) => {
    addToCart(
      mapProductToCartItem(
        {
          id: product.id,
          title: product.title,
          description: product.description,
          price: product.priceUSD,
          image: product.image,
          colors: product.colors,
          sizes: product.sizes,
        },
        [],
        []
      )
    );
    navigate("/cart");
  };

  return (
    <main className="mt-28 px-4 pb-14 sm:px-6 lg:px-12" dir="rtl">
      <header className="mx-auto max-w-3xl">
        <h1 className="text-right text-2xl font-bold text-black sm:text-3xl">
          البحث عن المنتجات
        </h1>
        <p className="mt-2 text-right text-sm text-[rgba(109,109,109,1)]">
          اكتب اسم المنتج أو وصفه للعثور عليه بسرعة.
        </p>

        <div className="mt-6">
          <label htmlFor="product-search" className="sr-only">
            بحث
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
              <SearchIcon size={18} aria-hidden />
            </span>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن منتج..."
              className="w-full rounded-2xl border border-gray-200 bg-white py-3 pr-10 pl-4 text-sm text-black shadow-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
            />
          </div>
        </div>
      </header>

      <section className="mx-auto mt-10 max-w-6xl" aria-label="نتائج البحث">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-[rgba(109,109,109,1)]">
            لا توجد منتجات تطابق بحثك.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-gray-50">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>

                <div className="p-4">
                  <h2 className="text-right text-base font-bold text-black line-clamp-1">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-right text-xs text-[rgba(109,109,109,1)] line-clamp-2">
                    {p.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="text-right">
                      <div className="text-sm font-bold text-black">
                        {formatUSD(p.priceUSD)}
                      </div>
                      <div className="text-[11px] text-gray-500">
                        السعر شامل عرض تجريبي
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(p)}
                      className="rounded-xl bg-[rgba(18,18,18,1)] px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
                    >
                      أضف إلى السلة
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
