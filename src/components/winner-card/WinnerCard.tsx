import AppIcon from "@components/app-icon";
import clsx from "clsx";

import "./WinnerCard.css";

interface Props {
  className?: string;
  size?: "sm" | "md";
  avatar: string;
  rank: string;
  title: string;
  amount: string;
  userId: string;
  cardRow?: boolean;
}

function WinnerCard(props: Props) {
  const {
    className,
    size = "md",
    avatar,
    rank,
    title,
    amount,
    userId,
    cardRow,
  } = props;

  return (
    <div className={clsx("winner-card tw-bg-bg-2", className, size)}>
      <div
        className={`winner-card-wrapper ${cardRow ? "card-row" : "card-col"}`}
      >
        <div className="winner-avatar">
          <img
            src="/svg/jackpot/laurel-wreath.svg"
            width={121.69}
            height={169.35}
            alt="bikobat"
            className="laurel-wreath laurel-wreath_left"
          />

          <div className="avatar">
            <img
              className="user-avatar"
              src={avatar}
              width={120}
              height={120}
              alt="bikobat"
            />

            <div className="rank">
              <AppIcon
                src={`/svg/icons/${rank}.svg#id`}
                width={40.74}
                height={47.5}
                className="tw-text-green"
              />
            </div>
          </div>
          <img
            src="/svg/jackpot/laurel-wreath.svg"
            width={121.69}
            height={169.35}
            alt="bikobat"
            className="laurel-wreath laurel-wreath_right"
          />
        </div>

        <div className="winner-content">
          <div className="title">{title}</div>
          <div className="amount">{amount}</div>
          <p className="user-id tw-text-green">{userId}</p>
        </div>
      </div>
    </div>
  );
}

export default WinnerCard;
