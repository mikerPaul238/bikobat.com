import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";

export default function Step9() {
  const { t } = useTranslation();

  return (
    <ContentTour title={t("down")}>
      <div className="tw-mb-3 tw-text-center tw-text-3xl tw-font-bold tw-uppercase">
        {t("Pool Potential Profit Based on Players Trades")}
      </div>
    </ContentTour>
  );
}
