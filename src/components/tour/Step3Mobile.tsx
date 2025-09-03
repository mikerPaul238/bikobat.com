import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";

export default function Step3Mobile() {
  const { t } = useTranslation();

  return (
    <ContentTour img="../svg/tour/step-3.svg">
      <div className="tw-mb-3 tw-text-center tw-text-3xl tw-font-bold  tw-uppercase">
        {t("Join Up Pool If You Think Bitcoin Is Going Up")}
      </div>
    </ContentTour>
  );
}
