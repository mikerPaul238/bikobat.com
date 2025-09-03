import React, { useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import JoyRide, { ACTIONS, EVENTS, STATUS } from "react-joyride";
import { AppContext } from "@contexts/AppContext";

import NextButton from "./NextButton";
import SkipButton from "./SkipButton";

// Tour component
function Tour() {
  const { tourState, dispatch } = useContext(AppContext);
  const { t } = useTranslation();

  // Set once tour is viewed, skipped or closed
  const setTourViewed = () => {
    localStorage.setItem("tour", "1");
  };

  const callback = (data: any) => {
    const { action, index, type, status } = data;

    if (
      action === ACTIONS.CLOSE ||
      (status === STATUS.SKIPPED && tourState.run) ||
      status === STATUS.FINISHED
    ) {
      setTourViewed();
      dispatch({
        type: "STOP",
        payload: undefined,
      });
    } else if (type === EVENTS.STEP_AFTER || type === EVENTS.TARGET_NOT_FOUND) {
      dispatch({
        type: "NEXT_OR_PREV",
        payload: { stepIndex: index + (action === ACTIONS.PREV ? -1 : 1) },
      });
    }
  };

  useEffect(() => {
    // Auto start the tour if the tour is not viewed before
    if (!localStorage.getItem("tour")) {
      dispatch({
        type: "START",
        payload: undefined,
      });
    }
  }, []);

  return (
    <JoyRide
      {...tourState}
      callback={callback}
      showSkipButton
      hideCloseButton
      hideBackButton
      showCloseButton
      locale={{
        skip: (
          <SkipButton className="tw-w-[120px] tw-rounded-[10px] tw-bg-white tw-py-2 tw-font-bold  tw-uppercase tw-text-black" />
        ),
        next: <NextButton />,
        last: (
          <div className="tw-w-[100%]  tw-py-2 tw-font-bold  tw-uppercase">
            {t(`Let's start`)}
          </div>
        ),
      }}
      styles={{
        tooltipContainer: {
          textAlign: "left",
        },
        tooltip: {
          backgroundColor: "#8AD603",
        },
        buttonNext: {
          backgroundColor: "#18191F",
          width: "35%",
          borderRadius: "10px",
          outline: "none",
          textTransform: "uppercase",
          fontWeight: "bold",
        },
        options: {
          arrowColor: "#8AD603",
        },
      }}
    />
  );
}

export default Tour;
