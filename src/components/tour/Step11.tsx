import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";

export default function Step11() {
  const { t } = useTranslation();

  return (
    <ContentTour title={t("start rate")}>
      <div className="tw-flex tw-w-[100%] tw-flex-col tw-items-center tw-justify-center">
        <div className="tw-mb-1 tw-text-center tw-text-2xl tw-uppercase">
          {t("Higher than start rate")}
        </div>
        <div className="tw-mb-1 tw-text-center tw-text-3xl tw-font-bold tw-uppercase">
          {t("UP POOL WINS")}
        </div>
        <div className="tw-mb-1 tw-text-center tw-text-2xl tw-uppercase">
          {t("Lower than start rate")}
        </div>
        <div className="tw-mb-1 tw-text-center tw-text-3xl tw-font-bold tw-uppercase">
          {t("DOWN POOL WINS")}
        </div>
      </div>
    </ContentTour>
  );
}
