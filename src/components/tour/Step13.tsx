import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";

export default function Step13() {
  const { t } = useTranslation();

  return (
    <ContentTour title={t("profits")}>
      <div className="tw-mt-3 tw-text-center tw-text-xl tw-uppercase sm:tw-text-2xl">
        {t(
          "The Profits are Divided Equally Subject To The Investment Ratio of The Investors In The Pools Minus The Earnings Fees Commission(up to 10 %). The winners get their profits immediately into their digital wallets.",
        )}
      </div>
    </ContentTour>
  );
}
