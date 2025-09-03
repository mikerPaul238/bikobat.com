import { useContext, useEffect, useState } from "react";
import CountUp from "react-countup";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { AppContext, AppContextType } from "@contexts/AppContext";
import PhaseHistory from "@models/PhaseHistory";
import BaseOutput from "@models/responses/BaseOutput";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import PhaseHistoryService from "@services/PhaseHistoryService";

import "./Results.css";

function ResultsMobile() {
  const [phaseHistoryList, setPhaseHistoryList] = useState<PhaseHistory[]>([]);
  const appContext: AppContextType | undefined = useContext(AppContext);
  const [hoveredIndex, setHoveredIndex] = useState(-1);
  const { t } = useTranslation();

  useEffect(() => {
    PhaseHistoryService.getInstance()
      .getPhaseHistoryByPaging(1, 7)
      .then((res: BaseOutput<PhaseHistory[]>) => {
        let dtos: PhaseHistory[] = [];
        if (res?.data) {
          dtos = [...res.data];
        } else {
          console.error(res?.errors); // eslint-disable-line no-console
        }
        setPhaseHistoryList(dtos);
      })
      .catch((err) => {
        console.error(err); // eslint-disable-line no-console
        setPhaseHistoryList([]);
      });
  }, [appContext?.status?.name]);

  const getIconForChange = (
    lockValue: number | undefined,
    endValue: number | undefined,
  ) => {
    if (lockValue === undefined || endValue === undefined) return null;

    const change = lockValue - endValue;
    if (change < 0) {
      return <img src="/svg/icons/UpGreen.svg" alt="Up" />;
    }
    if (change > 0) {
      return <img src="/svg/icons/DownRed.svg" alt="Down" />;
    }
    return <img src="/svg/icons/sign.svg" alt="Down" />;
  };

  function formatNumber(number: any) {
    const roundedNumber = Number(number).toFixed(3);
    return roundedNumber.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  const handleOutsideClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (!target.closest(".results__item")) {
      setHoveredIndex(-1);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  return (
    <Box
      sx={{ display: { xs: "flex", sm: "none" } }}
      className={`results-mobile ${
        appContext?.status.name === "DISTRIBUTE" && "results-index"
      }`}
    >
      <List className="results">
        <Link to="/jackpot/weekly" className="box_link_jackpot">
          <div className="box_style_jackpot">
            <div className="item_jackpot_gold">
              <p>Jackpot</p>
              <div className="box_icon_golder">
                <img src="/img/icon_gold.png" alt="icon gold" />
              </div>
            </div>
            <div className="item_number_value_jackpot">
              <p>$</p>
              <CountUp duration={3} end={600000} />
            </div>
          </div>
        </Link>
        <div className="box_target_and_total_pay">
          <div className="box_check_target_volumn">
            <div className="ratio_24h_win box_ratio_win_1">
              <p>24H WIN RATIO:</p>
              <p>49.41%</p>
            </div>
            <div className="space_volumns space_volumns_1" />
            <div className="ratio_24h_win box_ratio_win_2">
              <p>LIVE PLAYER:</p>
              <p>226</p>
            </div>
            <div className="space_volumns space_volumns_2" />
            <div className="ratio_24h_win box_ratio_win_3">
              <p>24H WINS PAID:</p>
              <p>$17,801,543</p>
            </div>
            <div className="space_volumns space_volumns_3" />
            <div className="ratio_24h_win box_ratio_win_4">
              <p>ALL TIME WINS PAID:</p>
              <p>$17,801,543</p>
            </div>
          </div>
          <div className="box_check_target_volumn">
            {[...phaseHistoryList].reverse().map((ph, index: number) => (
              <ListItem key={ph.id}>
                <div
                  className="results__item"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(-1)}
                >
                  {getIconForChange(ph?.startValue, ph?.endValue)}
                </div>
                {hoveredIndex === index && (
                  <div className={`round-history number-${index}`}>
                    <div className="total">
                      <div className="total-text">{t("Total")}: </div>
                      <div className="total-value">
                        {ph.upAmount + ph.downAmount}
                      </div>
                      <img src="/svg/icons/Coin.svg" alt="" />
                    </div>
                    <div className="start-rate">
                      <div className="start-rate-text">{t("Start rate")}</div>
                      <div className="start-rate-value">
                        {formatNumber(ph?.startValue)}
                      </div>
                    </div>
                    <div
                      className={`end-rate ${
                        ph?.startValue &&
                        ph?.endValue &&
                        ph.startValue - ph.endValue < 0
                          ? "green"
                          : "red"
                      }`}
                    >
                      <div className="end-rate-text">{t("End rate")}</div>
                      <div className="end-rate-value">
                        {formatNumber(ph?.endValue)}
                      </div>
                    </div>
                    <div className="triangle" />
                  </div>
                )}
              </ListItem>
            ))}
          </div>
        </div>
      </List>
      <div className="pool-mobile title-1">
        <div className="bull-pool">
          <div className="bull-players">
            <div className="bull-player">{appContext?.bullPlayers}</div>
            <div className="bull-title">{t("Players")}</div>
          </div>
          <div className="bull-invest">{appContext?.bids.totalUpPool}</div>
        </div>
        <div className="bear-pool">
          <div className="bear-invest">{appContext?.bids?.totalDownPool}</div>
          <div className="bear-players">
            <div className="bear-player">{appContext?.bearPlayers}</div>
            <div className="bear-title">{t("Players")}</div>
          </div>
        </div>
      </div>
    </Box>
  );
}

export default ResultsMobile;
