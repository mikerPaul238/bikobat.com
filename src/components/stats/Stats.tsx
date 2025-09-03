import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { AppContext, AppContextType } from "@contexts/AppContext";

import "./Stats.css";

function Stats() {
  const appContext: AppContextType | undefined = useContext(AppContext);
  const { t } = useTranslation();

  return (
    <div className="stats">
      <div className="stats--up">
        <div className="own-stats">
          <div className="investment">
            <div className="investment__title title-2">
              {t("Your investment")}
            </div>
            <div className="investment__value left title-1">
              {appContext?.investment}.0
              <img src="/svg/icons/Coin.svg" alt="CoinIcon" />
            </div>
          </div>
          <div className="potential">
            <div className="potential__title title-2">
              {t("Potential return")}
            </div>
            <div className="potential__value left title-1">
              {(appContext?.bullPotentialReturn || 0).toFixed(1)}
              <img src="/svg/icons/Coin.svg" alt="CoinIcon" />
            </div>
          </div>
        </div>
        <div className="payout">
          <div className="payout__title--up title-2">
            {t("Bull pool payout")}
          </div>
          <div className="payout__value--up title-1 payout--up">
            {appContext && appContext?.bids?.upPoolRate > 0
              ? appContext?.bids.upPoolRate.toFixed(0)
              : 200}
            <div className="payout__value--percent">%</div>
          </div>
        </div>
      </div>
      <div className="stats--down">
        <div className="payout">
          <div className="payout__title--down title-2">
            {t("Bear pool payout")}
          </div>
          <div className="payout__value--down title-1 payout--down">
            {appContext && appContext?.bids?.downPoolRate > 0
              ? appContext?.bids.downPoolRate.toFixed(0)
              : 200}
            <span className="payout__value--percent">%</span>
          </div>
        </div>
        <div className="own-stats">
          <div className="investment">
            <div className="investment__title title-2">
              {t("Your investment")}
            </div>
            <div className="investment__value right title-1">
              {appContext?.investment}.0
              <img src="/svg/icons/Coin.svg" alt="CoinIcon" />
            </div>
          </div>
          <div className="potential">
            <div className="potential__title title-2">
              {t("Potential return")}
            </div>
            <div className="potential__value right title-1">
              {(appContext?.bearPotentialReturn || 0).toFixed(1)}
              <img src="/svg/icons/Coin.svg" alt="CoinIcon" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
