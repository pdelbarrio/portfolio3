"use client";

import { useTranslations } from "next-intl";

export function Resume() {
  const t = useTranslations("cv");

  return (
    <div className="space-y-4 text-sm">
      <a
        href="https://res.cloudinary.com/getoutbcn/image/upload/v1789488757/PablodelBarrioCVCastellano2026_bmjesb.pdf"
        target="_blank"
        className="block border border-accent-green text-accent-green px-4 py-3 hover:bg-accent-green/10 text-center"
      >
        {t("spanish")}
      </a>
      <a
        href="https://res.cloudinary.com/getoutbcn/image/upload/v1789488779/PablodelBarrioCVCatala2026_njvedg.pdf"
        target="_blank"
        className="block border border-accent-green text-accent-green px-4 py-3 hover:bg-accent-green/10 text-center"
      >
        {t("catalan")}
      </a>
      <a
        href="https://res.cloudinary.com/getoutbcn/image/upload/v1787049473/PablodelBarrioEnglishCV2026_y59q92.pdf"
        target="_blank"
        className="block border border-accent-green text-accent-green px-4 py-3 hover:bg-accent-green/10 text-center"
      >
        {t("english")}
      </a>
    </div>
  );
}
