"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value;

    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);

    router.replace(newPath);
  };

  return (
    <select
      value={locale}
      onChange={handleChange}
      className="px-3 h-10 rounded-sm text-sm font-medium outline-none"
      style={{
        border: "2px solid var(--border-color)",
        background: "var(--card-bg)",
        color: "var(--text)",
        boxShadow: "2px 2px 0 var(--border-color)",
        cursor: "pointer",
        transition: "transform 0.15s, box-shadow 0.15s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform =
          "translate(-1px,-1px)";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "3px 3px 0 var(--border-color)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "2px 2px 0 var(--border-color)";
      }}
    >
      <option value="en">English</option>
      <option value="ar">العربية</option>
    </select>
  );
}