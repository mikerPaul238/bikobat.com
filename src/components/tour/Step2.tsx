import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";

export default function Step2() {
  const { t } = useTranslation();

  return (
    <ContentTour img="../svg/tour/step-2.svg">
      <div className="tw-text-cente tw-mb-3 tw-text-3xl tw-font-bold  tw-uppercase">
        {t("Select Your Investment")}
      </div>
    </ContentTour>
  );
}
