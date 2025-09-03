import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";

export default function Step4Mobile() {
  const { t } = useTranslation();

  return (
    <ContentTour img="../svg/tour/step-4.svg">
      <div className="tw-mb-3 tw-text-center tw-text-3xl tw-font-bold tw-uppercase">
        {t("Join Down Pool If You Think Bitcoin Is Going Down")}
      </div>
    </ContentTour>
  );
}
