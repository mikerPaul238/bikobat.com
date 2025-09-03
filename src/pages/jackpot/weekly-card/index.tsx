import { useTranslation } from "react-i18next";
import AppIcon from "@components/app-icon";
import RankBadge from "@components/rank-badge";
import formatCurrency from "@utils/formatCurrency";

import "./WeeklyCard.css";

interface Props {
  weeklyAmount: string;
  ticketAmount: string;
  rank: string;
  rankBadge: string;
  prize: string;
}

function WeeklyCard(props: Props) {
  const { weeklyAmount, ticketAmount, rankBadge, rank, prize } = props;
  const { t } = useTranslation();
  return (
    <div className="weekly-card tw-bg-bg-2">
      <div className="tw-flex tw-w-[35%] tw-items-center tw-gap-2 tw-py-[.2em] md:tw-gap-12 lg:tw-gap-20 xl:tw-gap-[5em]">
        <div className="images !tw-min-w-max">
          <div className="progressing">
            <RankBadge
              rank={rankBadge}
              size="1.5"
              leftIcon={
                <AppIcon
                  width="2.5em"
                  height="2.5em"
                  className="badge-left_icon"
                  src="/svg/icons/wheet.svg#id"
                />
              }
              rightIcon={
                <AppIcon
                  width="2.5em"
                  height="2.5em"
                  className="badge-right_icon"
                  src="/svg/icons/wheet.svg#id"
                />
              }
            />
          </div>
        </div>

        <div className="weekly-card_condition">
          <div className="title">{t("Condition")}</div>

          <div className="content">
            <div className="amount">+{weeklyAmount}</div>
            <span className="text">
              {t("Weekly")} <br /> {t("Tickets")}
            </span>
          </div>
        </div>
      </div>

      <div className="weekly-card_participate tw-w-[25%]">
        <span>{t("Participate From")}</span>
        <div className="content tw-flex tw-justify-center">
          <div className="amount tw-text-yellow">+{ticketAmount}</div>
          <span className="text">{t("Tickets")}</span>
        </div>
      </div>

      <div className="weekly-card_rank tw-flex tw-w-[25%]">
        <div className="title">{t("Players")}</div>
        <div className="amount">{rank}</div>
      </div>

      <div className="weekly-card_prize tw-flex tw-w-[25%]">
        <div className="title">{t("Prize")}</div>
        <div className="amount tw-text-yellow">
          {formatCurrency(Number(prize))}
        </div>
      </div>
    </div>
  );
}

export default WeeklyCard;
