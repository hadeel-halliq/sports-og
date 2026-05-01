import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPenToSquare,
  faTrashCan,
} from "@fortawesome/free-regular-svg-icons";
import { Mail, Lock, User, Save } from "lucide-react";

import boy11 from "../../assets/images/boy11.png";

const INITIAL_USER = {
  name: "Ahmad Al Ahmad",
  email: "ahmad@example.com",
  password: "12345",
  avatar: boy11,
};

const ORDERS = [
  { id: "OG-10214", date: "2026-03-27", status: "تم التسليم", total: 78.5 },
  { id: "OG-10188", date: "2026-03-10", status: "قيد التجهيز", total: 42.0 },
  { id: "OG-10142", date: "2026-02-18", status: "ملغي", total: 19.99 },
  { id: "OG-10090", date: "2026-01-30", status: "تم التسليم", total: 120.0 },
];

function formatUSD(value) {
  return `$${Number(value).toFixed(2)}`;
}

function statusBadge(status) {
  const base =
    "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold";
  if (status === "تم التسليم") return `${base} bg-green-50 text-green-700`;
  if (status === "قيد التجهيز") return `${base} bg-amber-50 text-amber-700`;
  if (status === "ملغي") return `${base} bg-red-50 text-red-700`;
  return `${base} bg-gray-50 text-gray-700`;
}

function InputWithIcon({ id, label, value, onChange, type, Icon }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-right text-sm font-medium text-gray-800"
      >
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
          <Icon size={18} aria-hidden />
        </span>
        <input
          id={id}
          value={value}
          onChange={onChange}
          type={type}
          className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pr-10 pl-3 text-sm text-black shadow-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
        />
      </div>
    </div>
  );
}

export default function Profile() {
  const [form, setForm] = useState(INITIAL_USER);

  const orderStats = useMemo(() => {
    const delivered = ORDERS.filter((o) => o.status === "تم التسليم").length;
    const pending = ORDERS.filter((o) => o.status === "قيد التجهيز").length;
    return { delivered, pending, total: ORDERS.length };
  }, []);

  const onSave = (e) => {
    e.preventDefault();
  };

  return (
    <main className="mt-28 px-4 pb-14 sm:px-6 lg:px-12" dir="rtl">
      <div className="mx-auto max-w-6xl">
        <header className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <img
                src={form.avatar}
                alt={`صورة ${form.name}`}
                className="h-16 w-16 rounded-2xl object-cover ring-1 ring-gray-200"
              />
              <div className="min-w-0">
                <h1 className="text-right text-xl font-bold text-black sm:text-2xl line-clamp-1">
                  {form.name}
                </h1>
                <p className="mt-1 text-right text-sm text-[rgba(109,109,109,1)] line-clamp-1">
                  {form.email}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:w-auto">
              <div className="rounded-2xl bg-gray-50 px-4 py-3 text-center">
                <div className="text-xs text-gray-600">الطلبات</div>
                <div className="mt-1 text-lg font-bold text-black">
                  {orderStats.total}
                </div>
              </div>
              <div className="rounded-2xl bg-gray-50 px-4 py-3 text-center">
                <div className="text-xs text-gray-600">تم التسليم</div>
                <div className="mt-1 text-lg font-bold text-black">
                  {orderStats.delivered}
                </div>
              </div>
              <div className="rounded-2xl bg-gray-50 px-4 py-3 text-center">
                <div className="text-xs text-gray-600">قيد التجهيز</div>
                <div className="mt-1 text-lg font-bold text-black">
                  {orderStats.pending}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <section className="lg:col-span-1">
            <form
              onSubmit={onSave}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
              aria-label="معلومات الحساب"
            >
              <h2 className="text-right text-lg font-bold text-black">
                معلومات الحساب
              </h2>
              <p className="mt-1 text-right text-sm text-[rgba(109,109,109,1)]">
                حدّث بياناتك ثم اضغط حفظ التغييرات.
              </p>

              <div className="mt-5 space-y-4">
                <InputWithIcon
                  id="profile-name"
                  label="الاسم"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  Icon={User}
                />
                <InputWithIcon
                  id="profile-email"
                  label="البريد الإلكتروني"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  Icon={Mail}
                />
                <InputWithIcon
                  id="profile-password"
                  label="كلمة المرور"
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, password: e.target.value }))
                  }
                  Icon={Lock}
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[rgba(18,18,18,1)] px-4 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <Save size={18} aria-hidden />
                حفظ التغييرات
              </button>
            </form>
          </section>

          <section
            className="lg:col-span-2"
            aria-label="سجل الطلبات"
          >
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-right text-lg font-bold text-black">
                    سجل الطلبات
                  </h2>
                  <p className="mt-1 text-right text-sm text-[rgba(109,109,109,1)]">
                    عرض آخر الطلبات مع حالة الطلب والإجمالي.
                  </p>
                </div>
              </div>

              {/* Mobile / small screens: cards */}
              <div className="mt-6 grid grid-cols-1 gap-4 md:hidden">
                {ORDERS.map((o) => (
                  <article
                    key={o.id}
                    className="rounded-2xl border border-gray-100 bg-gray-50 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-right text-sm font-bold text-black">
                          {o.id}
                        </div>
                        <div className="mt-1 text-right text-xs text-gray-600">
                          {o.date}
                        </div>
                      </div>
                      <span className={statusBadge(o.status)}>{o.status}</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="text-right">
                        <div className="text-xs text-gray-600">الإجمالي</div>
                        <div className="mt-1 text-sm font-bold text-black">
                          {formatUSD(o.total)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-gray-700 shadow-sm ring-1 ring-gray-200 hover:bg-gray-100"
                          aria-label={`تعديل الطلب ${o.id}`}
                        >
                          <FontAwesomeIcon icon={faPenToSquare} />
                        </button>
                        <button
                          type="button"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-red-700 shadow-sm ring-1 ring-gray-200 hover:bg-red-50"
                          aria-label={`حذف الطلب ${o.id}`}
                        >
                          <FontAwesomeIcon icon={faTrashCan} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* md+ screens: table */}
              <div className="mt-6 hidden overflow-hidden rounded-2xl border border-gray-100 md:block">
                <table className="w-full border-collapse text-sm">
                  <thead className="bg-gray-50">
                    <tr className="text-gray-700">
                      <th className="px-4 py-3 text-right font-semibold">
                        رقم الطلب
                      </th>
                      <th className="px-4 py-3 text-right font-semibold">
                        التاريخ
                      </th>
                      <th className="px-4 py-3 text-right font-semibold">
                        الحالة
                      </th>
                      <th className="px-4 py-3 text-left font-semibold">
                        الإجمالي
                      </th>
                      <th className="px-4 py-3 text-left font-semibold">
                        إجراءات
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {ORDERS.map((o) => (
                      <tr key={o.id} className="bg-white">
                        <td className="px-4 py-3 text-right font-medium text-black">
                          {o.id}
                        </td>
                        <td className="px-4 py-3 text-right text-gray-700">
                          {o.date}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className={statusBadge(o.status)}>
                            {o.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-left font-bold text-black">
                          {formatUSD(o.total)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              className="inline-flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 text-xs font-medium text-gray-800 ring-1 ring-gray-200 hover:bg-gray-100"
                            >
                              <FontAwesomeIcon icon={faPenToSquare} />
                              تعديل
                            </button>
                            <button
                              type="button"
                              className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700 ring-1 ring-red-100 hover:bg-red-100"
                            >
                              <FontAwesomeIcon icon={faTrashCan} />
                              حذف
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
