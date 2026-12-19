"use client";

import { useTranslations } from "next-intl";

export function Resume() {
  const t = useTranslations("cv");

  return (
    <div className="space-y-4 text-sm">
      <a
        href="https://res.cloudinary.com/getoutbcn/image/upload/v1797695340/CV_Pablo_del_Barrio_ES_j1goem.pdf"
        target="_blank"
        className="block border border-accent-green text-accent-green px-4 py-3 hover:bg-accent-green/10 text-center"
      >
        {t("spanish")}
      </a>
      <a
        href="https://res.cloudinary.com/getoutbcn/image/upload/v1797695364/CV_Pablo_del_Barrio_CA_qno3wf.pdf"
        target="_blank"
        className="block border border-accent-green text-accent-green px-4 py-3 hover:bg-accent-green/10 text-center"
      >
        {t("catalan")}
      </a>
      <a
        href="https://res.cloudinary.com/getoutbcn/image/upload/v1797696102/CV_Pablo_del_Barrio_EN_brekbr.pdf"
        target="_blank"
        className="block border border-accent-green text-accent-green px-4 py-3 hover:bg-accent-green/10 text-center"
      >
        {t("english")}
      </a>
    </div>
  );
}
