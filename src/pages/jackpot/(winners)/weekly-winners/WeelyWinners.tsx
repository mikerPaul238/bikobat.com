import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import axios from "axios";
import WinnerCard from "@components/winner-card/WinnerCard";
import useSimpleMediaQuery from "@utils/queryMedia";

import Header from "../../header";

import "../WinnerJackpot.css";

function WeeklyWinners(): JSX.Element {
  const { isMobile } = useSimpleMediaQuery();
  const { t } = useTranslation();
  const [listData, setListData] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const apiUrl: string = import.meta.env.VITE_BO_API_URL;

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${apiUrl}/api/v1/jackpot/history?type=1`,
      );
      if (response.data.code == 200) {
        setListData(response?.data?.data);
      }
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  const paramStartDate = new Date(listData?.startAt);
  const dayDate = paramStartDate?.getDate().toString().padStart(2, '0');
  const itemDateStart = dayDate;
  const itemDateEnd = new Date(listData?.endAt).toLocaleDateString('en-GB');

  return (
    <div className="tw-flex tw-min-h-[100vh] tw-flex-col tw-bg-black tw-bg-[url('/svg/jackpot/weekly-winner-bg.svg')] tw-bg-cover tw-bg-center tw-bg-no-repeat tw-pb-[1em]">
      <Header
        className="tw-pb-0 md:tw-pb-24"
        title={isLoading ? "Loading..." : `${t("weekly winners")} ${itemDateStart} - ${itemDateEnd}`}
        left={
          <Link
            to="/faq"
            className="header-link tw-m-0 tw-hidden tw-text-yellow tw-transition-opacity hover:tw-opacity-60 md:tw-flex"
          >
            <img
              src="/svg/sub-header/Q&A-button.svg"
              alt="back"
              width={54}
              height={54}
            />

            <span>FAQ</span>
          </Link>
        }
        right={
          <Link
            to="/jackpot/monthly-winners"
            type="button"
            aria-label="Menu"
            className="header-jackpot-switch-btn tw-bg-green tw-text-bg-2"
          >
            Monthly Winners
          </Link>
        }
      />

      <div className="tw-mt-[2em] tw-px-[2em] sm:tw-my-auto">
        {isLoading == true || listData.length == 0 ? (
          <p>Loading...</p> 
        ) : (
          <div className="winner-card-list">
            <div className="tw-order-2 tw-mt-9 tw-flex tw-gap-[2em] sm:tw-order-1 sm:tw-mt-0 md:tw-gap-[2.5em]">
              <WinnerCard
                title="winner prize"
                amount={listData?.results[3]?.benefit}
                avatar="/svg/jackpot/user-avatar.svg"
                rank={listData?.results[3]?.no}
                userId={`${listData?.results[3]?.walletAddress.substring(0, 5)}...${listData?.results[3]?.walletAddress.substring(listData?.results[3]?.walletAddress.length - 4)}`}
                size="sm"
                className="tw-flex-1 sm:tw-mt-[4.8em]"
              />
              <WinnerCard
                title="winner prize"
                amount={listData?.results[1]?.benefit}
                avatar="/svg/jackpot/user-avatar.svg"
                rank={listData?.results[1]?.no}
                userId={`${listData?.results[1]?.walletAddress.substring(0, 5)}...${listData?.results[1]?.walletAddress.substring(listData?.results[1]?.walletAddress.length - 4)}`}
                size="sm"
                className="tw-flex-1 sm:tw-mt-[2.4em]"
              />
            </div>

            {isMobile ? (
              <WinnerCard
                title="winner prize"
                amount={listData?.results[0]?.benefit}
                avatar="/svg/jackpot/user-avatar.svg"
                rank={listData?.results[0]?.no}
                userId={`${listData?.results[0]?.walletAddress.substring(0, 5)}...${listData?.results[0]?.walletAddress.substring(listData?.results[0]?.walletAddress.length - 4)}`}
                className="tw-order-1 sm:tw-order-2 md:tw-mt-0"
                cardRow
              />
            ) : (
              <WinnerCard
                title="winner prize"
                amount={listData?.results[0]?.benefit}
                avatar="/svg/jackpot/user-avatar.svg"
                rank={listData?.results[0]?.no}
                userId={`${listData?.results[0]?.walletAddress.substring(0, 5)}...${listData?.results[0]?.walletAddress.substring(listData?.results[0]?.walletAddress.length - 4)}`}
                className="tw-order-1 tw-mt-[6em] sm:tw-mt-0 md:tw-order-2"
              />
            )}

            <div className="tw-order-3 tw-mt-9 tw-flex tw-gap-[2em] sm:tw-order-3 sm:tw-mt-0 md:tw-mb-0 md:tw-gap-[2.5em]">
              <WinnerCard
                title="winner prize"
                amount={listData?.results[2]?.benefit}
                avatar="/svg/jackpot/user-avatar.svg"
                rank={listData?.results[2]?.no}
                userId={`${listData?.results[2]?.walletAddress.substring(0, 5)}...${listData?.results[2]?.walletAddress.substring(listData?.results[2]?.walletAddress.length - 4)}`}
                size="sm"
                className="tw-flex-1 sm:tw-mt-[2.4em]"
              />
              <WinnerCard
                title="winner prize"
                amount={listData?.results[4]?.benefit}
                avatar="/svg/jackpot/user-avatar.svg"
                rank={listData?.results[4]?.no}
                userId={`${listData?.results[4]?.walletAddress.substring(0, 5)}...${listData?.results[4]?.walletAddress.substring(listData?.results[4]?.walletAddress.length - 4)}`}
                size="sm"
                className="tw-flex-1 sm:tw-mt-[4.8em]"
              />
            </div>
          </div>
        )}

        <div className="tw-mx-auto tw-flex tw-w-max tw-max-w-full tw-flex-wrap tw-gap-[1.5em]">
          <Link
            to="/"
            className="action-link tw-bg-bg-2 tw-text-white tw-transition-opacity hover:tw-opacity-60"
          >
            {t("Share Results")}
          </Link>

          <Link
            to="/jackpot/weekly-history"
            className="action-link tw-bg-green tw-text-bg-2 tw-transition-opacity hover:tw-opacity-60"
          >
            {t("Winners History")}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default WeeklyWinners;
