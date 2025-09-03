import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";

export default function Step12() {
  const { t } = useTranslation();

  return (
    <ContentTour title={t("live bitcoin rate")}>
      <div className="tw-mt-3 tw-text-center tw-text-2xl  tw-uppercase">
        {t("The live Bitcoin rate that announces the winners")}
      </div>
    </ContentTour>
  );
}
