import { useContext, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { AppContext, AppContextType } from "@contexts/AppContext";

import "./Timer.css";

function Timer() {
  const appContext: AppContextType | undefined = useContext(AppContext);
  const [showTitle, setShowTitle] = useState(true);
  const timePhase = useRef({ startTime: 0, lockTime: 0, endTime: 0 });
  const { t } = useTranslation();
  const FULL_DASH_ARRAY = 283;

  const getTimeStamp = (date: any) => {
    const newDate = new Date(date);
    return newDate.getTime();
  };

  const currentTime: number = getTimeStamp(appContext?.phase?.currentTime)
    ? getTimeStamp(appContext?.phase?.currentTime)
    : 0;

  if (appContext?.phase.startTime) {
    timePhase.current = {
      startTime: getTimeStamp(appContext.phase.startTime!),
      lockTime: getTimeStamp(appContext.phase.lockTime!),
      endTime: getTimeStamp(appContext.phase.endTime!),
    };
  }

  const timestampToSecond = (time1: number, time2: number) => {
    return Math.floor((time1 - time2) / 1000);
  };

  const checkPhase = () => {
    switch (appContext?.phase.status) {
      case 1:
        return {
          name: "BET",
          value:
            20 - timestampToSecond(currentTime, timePhase.current.startTime),
        };
      case 2:
        return {
          name: "MINING",
          value:
            10 - timestampToSecond(currentTime, timePhase.current.lockTime),
        };
      case 0:
        return {
          name: "DISTRIBUTE",
          value: 10 - timestampToSecond(currentTime, timePhase.current.endTime),
        };
      default:
        return {
          name: "DISTRIBUTE",
          value: 0,
        };
    }
  };

  const maxTime: number = appContext?.maxTime ? appContext?.maxTime : 1;

  useEffect(() => {
    appContext?.setStatus(checkPhase());
  }, [checkPhase().value]); // eslint-disable-line react-hooks/exhaustive-deps

  function calculateTimeFraction() {
    const rawTimeFraction = (appContext?.status.value || 0) / maxTime;
    return rawTimeFraction - (1 / maxTime) * (1 - rawTimeFraction);
  }

  function setCircleDasharray() {
    const circleDasharray = `${calculateTimeFraction() * FULL_DASH_ARRAY} 283`;
    const remainingPath = document.getElementById("base-timer-path-remaining");
    if (remainingPath) {
      remainingPath.setAttribute("stroke-dasharray", circleDasharray);
    }
  }

  function startTimer() {
    if (appContext?.status.value > 0) {
      setCircleDasharray();
    }
  }

  const calculateColor = () => {
    const green = [138, 214, 3];
    const red = [239, 59, 81];

    if (
      !appContext ||
      appContext.maxTime === undefined ||
      appContext.status.value === undefined
    ) {
      return "rgb(0, 0, 0)";
    }

    const linearColor = green.map((greenValue, index) => {
      const redValue = red[index];
      const currentValue =
        redValue +
        ((greenValue - redValue) / maxTime) * (appContext?.status.value || 0);
      return Math.round(currentValue);
    });

    return `rgb(${linearColor.join(",")})`;
  };

  useEffect(() => {
    if (
      appContext?.status.name === "BET" ||
      appContext?.status.name === "MINING"
    ) {
      startTimer();
    }
    if (appContext?.status.name === "MINING") {
      setTimeout(() => {
        setShowTitle(false);
      }, 2000);
    } else if (appContext?.status.value === 1) {
      setShowTitle(true);
    }
  }, [checkPhase().value]); // eslint-disable-line react-hooks/exhaustive-deps

  let contentToRender;

  const baseTimer = (
    <div className="base-timer step-timer">
      <svg
        className="base-timer__svg"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="base-timer__circle">
          <circle className="base-timer__path-elapsed" cx="50" cy="50" r="45" />
          <path
            id="base-timer-path-remaining"
            className="base-timer__path-remaining"
            style={{ color: calculateColor() }}
            d={`
          M 50, 50
          m -45, 0
          a 45,45 0 1,0 90,0
          a 45,45 0 1,0 -90,0
        `}
          />
        </g>
      </svg>
      <span
        className="base-timer__label title-1"
        style={{
          color: calculateColor(),
        }}
      >
        {appContext?.status.value}
        <span className="base-timer__sec title-2">{t("Sec")}</span>
      </span>
    </div>
  );

  if (appContext?.status.name === "BET") {
    contentToRender = baseTimer;
  } else if (appContext?.status.name === "MINING") {
    contentToRender = (
      <>
        {showTitle && (
          <div className="waiting step-timer">
            <div className="waiting__title title-2">
              {t("Waiting")} <br />
              {t("For mining")}
            </div>
          </div>
        )}
        {baseTimer}
      </>
    );
  } else if (appContext?.status.name === "DISTRIBUTE") {
    contentToRender = (
      <div className="distribute step-timer">
        <div className="distribute__title title-2">
          {t("Distributing")}
          <br />
          {t("Payout")}
        </div>
      </div>
    );
  } else {
    contentToRender = (
      <div className="distribute step-timer">
        <div className="distribute__title title-2">
          {t("Distributing")}
          <br />
          {t("Completed")}
        </div>
      </div>
    );
  }

  return contentToRender;
}

export default Timer;
