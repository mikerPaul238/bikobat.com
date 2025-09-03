import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useCounter } from "@uidotdev/usehooks";

import AffiliateHeader from "./header";
import StepOne from "./step-1";
import StepTwo from "./step-2";
import StepThree from "./step-3";
// import StepOne from "./step-3";

function AffiliateTutorialPage() {
  const { t } = useTranslation();
  const [count, { increment }] = useCounter(1);

  const onRenderStep = useMemo(() => {
    switch (count) {
      case 1: {
        return <StepOne />;
      }

      case 2: {
        return <StepTwo />;
      }

      case 3: {
        return <StepThree />;
      }

      default: {
        return <StepOne />;
      }
    }
  }, [count]);

  return (
    <div className="tw-flex tw-h-[100dvh] tw-w-[100dvw] tw-flex-col tw-items-center">
      <AffiliateHeader count={count} />

      {onRenderStep}

      {count < 3 ? (
        <button
          type="button"
          onClick={increment}
          className="tw-mt-4 tw-min-h-12 tw-min-w-[10.9375rem] tw-rounded-[0.625rem] tw-bg-[#8AD603] tw-text-[1.5rem] tw-font-bold tw-text-[#0C0D13] tw-duration-300 hover:tw-opacity-85"
        >
          {t("Next")}
        </button>
      ) : (
        <div>
          <Link
            className="tw-mt-4 tw-flex tw-min-h-12 tw-min-w-[10.9375rem] tw-items-center tw-justify-center tw-rounded-[0.625rem] tw-bg-[#8AD603] tw-text-[1.5rem] tw-font-bold tw-text-[#0C0D13] tw-duration-300 hover:tw-opacity-85"
            to="/affiliate/dashboard"
          >
            {t("Next")}
          </Link>
        </div>
      )}
    </div>
  );
}

export default AffiliateTutorialPage;
