import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";

export default function Step5() {
  const { t } = useTranslation();

  return (
    <ContentTour img="../svg/tour/step-5.svg">
      <div className="tw-flex tw-w-[100%] tw-flex-col tw-items-center tw-justify-center">
        <div className="tw-mb-1 tw-text-center tw-text-2xl tw-font-bold tw-uppercase">
          {t("Earnings Distribution")}
        </div>
        <div className="tw-mb-1 tw-text-center tw-text-xl tw-uppercase">
          {t(
            "At the End Of The Round, The Winners Will Get Their Earnings Directly To The Same Digital Wallet They Signed The Trade With.",
          )}
        </div>
      </div>
    </ContentTour>
  );
}
