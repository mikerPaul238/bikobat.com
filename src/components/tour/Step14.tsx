import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";

export default function Step14() {
  const { t } = useTranslation();

  return (
    <ContentTour>
      <div className="tw-flex tw-w-[100%] tw-flex-col tw-items-center tw-justify-center">
        <img
          src="../svg/polygon.svg"
          alt=""
          className="tw-absolute tw-top-[-20%] tw-max-h-[10rem] tw-max-w-[10rem] sm:tw-max-h-[20rem] sm:tw-max-w-[20rem]"
        />
        <div className="tw-mb-3 tw-mt-[3rem] tw-w-[20em]  tw-text-center tw-text-4xl tw-font-bold tw-uppercase sm:tw-mt-16 sm:tw-text-5xl">
          {t("POLYGON {MATIC}")}
        </div>
        <div className="tw-mb-1 tw-text-center tw-text-3xl tw-font-bold tw-uppercase">
          {t("The Official Token To Play The Game")}
        </div>
        <div className="tw-mb-1 tw-text-center tw-text-2xl tw-uppercase">
          {t(
            "To Play The Game You Need To Have Polygon {matic} Token In Your Digital Wallet.",
          )}
        </div>
      </div>
    </ContentTour>
  );
}
