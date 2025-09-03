import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";

export default function Step10() {
  const { t } = useTranslation();

  return (
    <ContentTour title={t("pool round")}>
      <div className="tw-flex tw-w-[100%] tw-flex-col tw-items-center tw-justify-center">
        <div className="tw-mb-1 tw-text-center tw-text-3xl tw-font-bold tw-uppercase">
          30 {t("SEC")}
        </div>
        <div className="tw-mb-1 tw-text-center tw-text-2xl tw-uppercase">
          {t("Time to place a trade and join the pool")}
        </div>
        <div className="tw-mb-1 tw-text-center tw-text-3xl tw-font-bold tw-uppercase">
          15 {t("SEC")}
        </div>
        <div className="tw-mb-1 tw-text-center tw-text-2xl tw-uppercase">
          {t("Knock Out time and winners announcement")}
        </div>
      </div>
    </ContentTour>
  );
}
