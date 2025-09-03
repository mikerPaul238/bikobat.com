import React, {
  createContext,
  Dispatch,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import { Bid } from "@models/Bid";
import Phase from "@models/Phase";

import { TOUR_STEPS } from "@/constant/tourStep";
import { User } from "@/types/userInfo";

interface TourState {
  key: Date;
  run: boolean;
  continuous: boolean;
  loading: boolean;
  stepIndex: number;
  steps: typeof TOUR_STEPS;
}

type Action =
  | { type: "START" }
  | { type: "RESET" }
  | { type: "STOP" }
  | { type: "NEXT_OR_PREV"; payload: Partial<TourState> }
  | { type: "RESTART"; payload: undefined };

const INITIAL_STATE: TourState = {
  key: new Date(),
  run: false,
  continuous: true,
  loading: false,
  stepIndex: 0,
  steps: TOUR_STEPS,
};

const reducer = (
  // eslint-disable-next-line @typescript-eslint/default-param-last
  state: TourState = INITIAL_STATE,
  action: Action,
) => {
  switch (action.type) {
    case "START":
      return { ...state, run: true };
    case "RESET":
      return { ...state, stepIndex: 0 };
    case "STOP":
      return { ...state, run: false };
    case "NEXT_OR_PREV":
      localStorage.setItem("tour", "1");
      return { ...state, ...action.payload };
    case "RESTART":
      return {
        ...state,
        stepIndex: 0,
        run: true,
        loading: false,
        key: new Date(),
      };
    default:
      return state;
  }
};

export interface AppContextType {
  maxTime: number;
  setMaxTime: React.Dispatch<React.SetStateAction<number>>;
  showSidemenu: Record<string, boolean>;
  setShowSidemenu: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
  toggleDrawer: (
    anchor: string,
    open: boolean,
  ) => (event: React.KeyboardEvent | React.MouseEvent) => void;
  investment: number;
  setInvestment: React.Dispatch<React.SetStateAction<number>>;
  bullPoolPayout: number;
  setBullPoolPayout: React.Dispatch<React.SetStateAction<number>>;
  bearPoolPayout: number;
  setBearPoolPayout: React.Dispatch<React.SetStateAction<number>>;
  bullPotentialReturn: number;
  setBullPotentialReturn: React.Dispatch<React.SetStateAction<number>>;
  bearPotentialReturn: number;
  setBearPotentialReturn: React.Dispatch<React.SetStateAction<number>>;
  bullPlayers: number;
  setBullPlayers: React.Dispatch<React.SetStateAction<number>>;
  bearPlayers: number;
  setBearPlayers: React.Dispatch<React.SetStateAction<number>>;
  status: Record<string, any>;
  setStatus: React.Dispatch<React.SetStateAction<Record<string, any>>>;
  currentTime: number;
  phase: Phase;
  setPhase: React.Dispatch<React.SetStateAction<Phase>>;
  timeOfPhase: Record<string, number>;
  bids: Bid;
  setBids: React.Dispatch<React.SetStateAction<Bid>>;
  poolWin: string;
  setPoolWin: React.Dispatch<React.SetStateAction<string>>;
  audioEffect: Record<string, boolean>;
  setAudioEffect: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  tourState: TourState;
  dispatch: Dispatch<Action>;
  userInfo: User;
  setUserInfo: React.Dispatch<React.SetStateAction<User>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

function AppProvider({ children }: AppProviderProps) {
  const [showSidemenu, setShowSidemenu] = useState<Record<string, boolean>>({
    right: false,
  });
  const [maxTime, setMaxTime] = useState<number>(0);
  const [investment, setInvestment] = useState<number>(0);
  const [bullPlayers, setBullPlayers] = useState<number>(0);
  const [bearPlayers, setBearPlayers] = useState<number>(0);
  const [bullPoolPayout, setBullPoolPayout] = useState<number>(0);
  const [bearPoolPayout, setBearPoolPayout] = useState<number>(0);
  const [bullPotentialReturn, setBullPotentialReturn] = useState<number>(0);
  const [bearPotentialReturn, setBearPotentialReturn] = useState<number>(0);
  const [status, setStatus] = useState<Record<string, any>>({});
  const [phase, setPhase] = useState<Phase>({
    upAmount: 0,
    downAmount: 0,
  });
  const [bids, setBids] = useState<Bid>({
    upBids: [],
    downBids: [],
    totalUpPool: 0,
    totalDownPool: 0,
    upPoolRate: 0,
    downPoolRate: 0,
    timeToLive: 0,
    fee: 0,
    phaseId: 0,
  });
  const currentTime = new Date().getTime();
  const [poolWin, setPoolWin] = useState<string>("");
  const [audioEffect, setAudioEffect] = useState<Record<string, boolean>>({
    soundEffect: false,
    backgroundMusic: false,
    voiceover: false,
  });
  const [tourState, dispatch] = useReducer(reducer, INITIAL_STATE);
  const [userInfo, setUserInfo] = useState<User | null>(null);

  const timeOfPhase: Record<string, number> = useMemo(
    () => ({
      BET: 20,
      MINING: 10,
      DISTRIBUTE: 10,
    }),
    [],
  );

  const toggleDrawer = useCallback(
    (anchor: string, open: boolean) =>
      (event: React.KeyboardEvent | React.MouseEvent) => {
        if (
          (event as React.KeyboardEvent).key === "Tab" ||
          ((event as React.KeyboardEvent).key === "Shift" &&
            event.type === "keydown")
        ) {
          return;
        }

        setShowSidemenu({ ...showSidemenu, [anchor]: open });
      },
    [showSidemenu],
  );

  useEffect(() => {
    if (status.name === "BET") {
      setMaxTime(timeOfPhase.BET);
      if (bids.upPoolRate > 0 && bids.downPoolRate > 0) {
        setBullPotentialReturn((investment * bids.upPoolRate) / 100);

        setBearPotentialReturn((investment * bids.downPoolRate) / 100);
      } else {
        setBullPotentialReturn(investment * 2);
        setBearPotentialReturn(investment * 2);
      }
    } else if (status.name === "MINING") {
      setMaxTime(timeOfPhase.MINING);
    }
  }, [status, timeOfPhase]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (status.name === "BET" && investment) {
      setBullPoolPayout(
        Number(((bullPotentialReturn / investment) * 100).toFixed(0)),
      );
      setBearPoolPayout(
        Number(((bearPotentialReturn / investment) * 100).toFixed(0)),
      );
    }
  }, [status]); // eslint-disable-line react-hooks/exhaustive-deps

  const value = useMemo(
    () => ({
      maxTime,
      setMaxTime,
      showSidemenu,
      setShowSidemenu,
      toggleDrawer,
      investment,
      setInvestment,
      bullPoolPayout,
      setBullPoolPayout,
      bearPoolPayout,
      setBearPoolPayout,
      bullPotentialReturn,
      setBullPotentialReturn,
      bearPotentialReturn,
      setBearPotentialReturn,
      bullPlayers,
      setBullPlayers,
      bearPlayers,
      setBearPlayers,
      status,
      setStatus,
      currentTime,
      phase,
      setPhase,
      timeOfPhase,
      bids,
      setBids,
      poolWin,
      setPoolWin,
      audioEffect,
      setAudioEffect,
      tourState,
      dispatch,
      userInfo,
      setUserInfo,
    }),
    [
      maxTime,
      setMaxTime,
      showSidemenu,
      setShowSidemenu,
      toggleDrawer,
      investment,
      setInvestment,
      bullPoolPayout,
      setBullPoolPayout,
      bearPoolPayout,
      setBearPoolPayout,
      bullPotentialReturn,
      setBullPotentialReturn,
      bearPotentialReturn,
      setBearPotentialReturn,
      bullPlayers,
      setBullPlayers,
      bearPlayers,
      setBearPlayers,
      status,
      setStatus,
      currentTime,
      phase,
      setPhase,
      timeOfPhase,
      bids,
      setBids,
      poolWin,
      setPoolWin,
      audioEffect,
      setAudioEffect,
      tourState,
      dispatch,
      userInfo,
      setUserInfo,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export { AppContext, AppProvider };
