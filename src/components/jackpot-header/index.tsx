import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { AppContext, AppContextType } from "@contexts/AppContext";

import { RouteNames } from "@/types/routes";

function JackpotHeader() {
  const { t } = useTranslation();

  const appContext: AppContextType = useContext(AppContext);

  return (
    <header className="tw-w-full tw-bg-red tw-bg-[url(/img/bg-jackpot.png)] tw-bg-contain tw-bg-center tw-pb-[97px] [&_a]:tw-m-0">
      <div className="tw-mb-[20px] tw-flex tw-items-center tw-px-6 tw-py-[18px]">
        <div className="tw-flex tw-flex-1 tw-items-center tw-gap-5">
          <Link to={RouteNames.HOME}>
            <img
              src="/svg/sub-header/back-button.svg"
              alt=""
              className="tw-h-10 tw-w-10"
            />
          </Link>

          <Link
            to={RouteNames.FAQ}
            className="tw-flex tw-items-center tw-gap-3"
          >
            <img
              src="/svg/sub-header/Q&A-button.svg"
              alt=""
              className="tw-h-[54px] tw-w-[54px]"
            />
          </Link>

          <Link
            to={RouteNames.WEEKLY_JACKPOT_HISTORY}
            className="tw-flex tw-items-center tw-gap-3"
          >
            <img
              src="/svg/sub-header/history.svg"
              alt=""
              className="tw-h-[54px] tw-w-[54px]"
            />
          </Link>
        </div>

        <span className="tw-text-[48px]/[57.6px] tw-font-semibold tw-uppercase tw-text-[#8AD603]">
          {t("Weekly Jackpot")}
        </span>

        <div className="tw-flex tw-flex-1 tw-items-center tw-justify-end tw-gap-6">
          <Link
            to={RouteNames.WEEKLY_JACKPOT_HISTORY}
            className="tw-rounded-[10px] tw-bg-green tw-px-[36px] tw-py-[10px] tw-text-[20px]/[24px] tw-font-bold tw-text-bg-1 tw-duration-300 hover:tw-opacity-75"
          >
            {t("Monthly Jackpot")}
          </Link>

          <button
            type="button"
            className="tw-flex tw-items-center tw-gap-3 tw-bg-transparent"
            aria-label="Menu"
          >
            <img
              src="/svg/header/hamburgers.svg"
              alt=""
              className="tw-h-[54px] tw-w-[54px]"
            />
          </button>
        </div>
      </div>

      <div className="tw-flex tw-items-end tw-px-6">
        <div className="tw-flex tw-items-center tw-gap-3">
          <img
            src="/svg/leaderboard/avatar.svg"
            alt="avatar"
            className="tw-h-[72px] tw-w-[72px]"
          />
        </div>
      </div>
    </header>
  );
}

export default JackpotHeader;
