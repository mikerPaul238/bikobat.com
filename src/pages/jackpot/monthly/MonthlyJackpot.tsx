import { useContext, useEffect, useState } from "react";
import Countdown from "react-countdown";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import AppIcon from "@components/app-icon";
import JackPosition from "@components/positon_jack";
import RankBadge from "@components/rank-badge";
import { AppContext, AppContextType } from "@contexts/AppContext";
import { getTimeDifference } from "@utils/Constants";
import formatCurrency from "@utils/formatCurrency";

import Header from "../header";
import WeeklyCard from "../weekly-card";

function MonthlyJackpot(): JSX.Element {
  const { t } = useTranslation();
  const [loadingdata, setLoadingdata] = useState(true);
  const [listData, setListData] = useState("");
  const domainApi = import.meta.env.VITE_BO_API_URL;
  const appContext: AppContextType | undefined = useContext(AppContext);
  const yourTickit = appContext?.userInfo?.monthlyTicket;
  // console.log(appContext?.userInfo, "weeklyTicket")
  useEffect(() => {
    fetchDataAsync();
  }, []);

  const fetchDataAsync = async () => {
    setLoadingdata(true);
    try {
      const response = await fetch(`${domainApi}/api/v1/jackpot?type=2`);
      const result = await response.json();
      if (result?.code === 200) {
        setListData(result?.data);
        setLoadingdata(false);
      } else {
        setListData("");
        setLoadingdata(false);
      }
    } catch (error) {
      setLoadingdata(false);
    }
  };
  const givenTime = new Date(listData?.endTime);
  const timeDifference = getTimeDifference(givenTime);

  function convertTimeToSeconds(time: any) {
    const timeParts = time.split(":");
    const days = parseInt(timeParts[0]) * 24 * 60 * 60;
    const hours = parseInt(timeParts[1]) * 60 * 60;
    const minutes = parseInt(timeParts[2]) * 60;
    const seconds = parseInt(timeParts[3]);

    return days + hours + minutes + seconds;
  }

  const timeDifferenceInSeconds = convertTimeToSeconds(timeDifference);

  return (
    <div className="tw-min-h-[100vh] tw-bg-black">
      <Header
        className="tw-pb-0"
        title={t("Monthly Jackpot")}
        background="/svg/jackpot/page-header-bg.svg"
        left={
          <>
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

              <span>{t("FAQ")}</span>
            </Link>

            <Link
              to="/jackpot/monthly-history"
              className="header-link tw-m-0 tw-hidden tw-text-yellow tw-transition-opacity hover:tw-opacity-60 md:tw-flex"
            >
              <img
                src="/svg/sub-header/history-button.svg"
                alt="back"
                width={54}
                height={54}
              />

              <span>{t("HISTORY")}</span>
            </Link>
          </>
        }
        right={
          <Link
            to="/jackpot/weekly"
            type="button"
            aria-label="Menu"
            className="header-jackpot-switch-btn tw-bg-green tw-text-bg-2"
          >
            {t("Weekly Jackpot")}
          </Link>
        }
        bottom={
          <div className="header-bottom">
            <div className="header-bottom_left">
              <div className="player-avatar">
                <img
                  src="/svg/jackpot/user-avatar.svg"
                  width={72}
                  height={72}
                  alt="bikobat"
                />
              </div>

              <div className="player-weekly-status">
                <div className="trades-meter">
                  <div className="images">
                    <div className="progressing">
                      <RankBadge
                        rank="5"
                        size="1"
                        leftIcon={
                          <AppIcon
                            width="2em"
                            height="2em"
                            className="badge-left_icon"
                            src="/svg/icons/wheet.svg#id"
                          />
                        }
                        rightIcon={
                          <AppIcon
                            width="2em"
                            height="2em"
                            className="badge-right_icon"
                            src="/svg/icons/wheet.svg#id"
                          />
                        }
                      />
                    </div>
                    <div className="progressing">
                      <RankBadge
                        rank="4"
                        size="1"
                        leftIcon={
                          <AppIcon
                            width="2em"
                            height="2em"
                            className="badge-left_icon"
                            src="/svg/icons/wheet.svg#id"
                          />
                        }
                        rightIcon={
                          <AppIcon
                            width="2em"
                            height="2em"
                            className="badge-right_icon"
                            src="/svg/icons/wheet.svg#id"
                          />
                        }
                      />
                    </div>
                    <div className="progressing">
                      <RankBadge
                        rank="3"
                        size="1"
                        leftIcon={
                          <AppIcon
                            width="2em"
                            height="2em"
                            className="badge-left_icon"
                            src="/svg/icons/wheet.svg#id"
                          />
                        }
                        rightIcon={
                          <AppIcon
                            width="2em"
                            height="2em"
                            className="badge-right_icon"
                            src="/svg/icons/wheet.svg#id"
                          />
                        }
                      />
                    </div>
                    <div className="progressing">
                      <RankBadge
                        rank="2"
                        size="1"
                        leftIcon={
                          <AppIcon
                            width="2em"
                            height="2em"
                            className="badge-left_icon"
                            src="/svg/icons/wheet.svg#id"
                          />
                        }
                        rightIcon={
                          <AppIcon
                            width="2em"
                            height="2em"
                            className="badge-right_icon"
                            src="/svg/icons/wheet.svg#id"
                          />
                        }
                      />
                    </div>
                    <div className="progressing">
                      <RankBadge
                        rank="1"
                        size="1"
                        leftIcon={
                          <AppIcon
                            width="2em"
                            height="2em"
                            className="badge-left_icon"
                            src="/svg/icons/wheet.svg#id"
                          />
                        }
                        rightIcon={
                          <AppIcon
                            width="2em"
                            height="2em"
                            className="badge-right_icon"
                            src="/svg/icons/wheet.svg#id"
                          />
                        }
                      />
                    </div>
                  </div>
                  <JackPosition
                    data={listData?.type}
                    yourTickit={yourTickit}
                    typeInProgres="inprogresMonth"
                  />
                </div>

                <div className="title">
                  <span>{t("YOUR WEEKLY JACKPOT STATUS")}</span>
                </div>
              </div>
            </div>

            <div className="trades-wallet-timer-wrap">
              <div className="player-weekly-trades">
                <div className="amount">{yourTickit || t("Loading...")}</div>
                <div className="title">{t("YOUR WEEKLY TICKETS")}</div>
              </div>

              {
                loadingdata == undefined || loadingdata == true || listData.length == 0 ? (
                  <div className="jackpot-amt">
                    <div className="amt tw-text-yellow">
                      {t("Loading...")}
                    </div>
                    <div className="title">{t("JACKPOT PRIZES")}</div>
                  </div>
                ) : (
                  <div className="jackpot-amt">
                    <div className="amt tw-text-yellow">
                      {formatCurrency(Number(listData?.benefit), "en-US", 3, 3)}
                    </div>
                    <div className="title">{t("JACKPOT PRIZES")}</div>
                  </div>
                )
              }

              {loadingdata == true || listData.length == 0 ? (
                <div className="jackpot-timer">
                  <div className="timer-wrap">
                    <div className="hours">
                      <span>
                        {t("Loading...")}
                      </span>
                    </div>
                  </div>
                  <div className="title">{t("ENDING TIME")}:</div>
                </div>
              ) : (
                <div className="jackpot-timer">
                  <div className="timer-wrap">
                    <div className="hours">
                      <span>
                        <Countdown
                          date={Date.now() + timeDifferenceInSeconds * 1000}
                        />
                      </span>
                    </div>
                  </div>
                  <div className="title">{t("ENDING TIME")}:</div>
                </div>
              )}
            </div>
          </div>
        }
      />

      <div className="weekly-card-list tw-mb-[0.6em] tw-flex tw-flex-col tw-gap-[0.4em] tw-px-[1em] md:tw-mt-11">
        {listData?.conditions?.map((item: any, index: any) => {
          return (
            <WeeklyCard
              key={index}
              rankBadge={item.no}
              badge="/svg/jackpot/progressing-1.svg"
              weeklyAmount={item.minTicket ? item.minTicket : 0}
              ticketAmount={item.minTicket ? item.minTicket : 0}
              rank={item.totalPlayer}
              prize={item.benefit}
            />
          );
        })}
      </div>
    </div>
  );
}

export default MonthlyJackpot;
