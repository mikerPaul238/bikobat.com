import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";

export default function Step6() {
  const { t } = useTranslation();

  return (
    <ContentTour img="../svg/tour/step-6.svg">
      <div className="tw-flex tw-flex-col tw-items-center tw-justify-center">
        <div className="tw-mb-1 tw-text-center tw-text-3xl tw-font-bold tw-uppercase">
          {t("Connect Your Wallet")}
        </div>
        <div className="tw-mb-3 tw-text-center tw-text-3xl tw-font-bold tw-uppercase">
          {t("or Create Social Wallet")}
        </div>
      </div>
    </ContentTour>
  );
}
