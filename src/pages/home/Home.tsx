import { useContext, useEffect } from "react";
import Chat from "@components/chat";
import Header from "@components/header/Header";
import InvestSelect from "@components/invest-select/InvestSelect";
import PoolSideDown from "@components/pool-side/PoolSideDown";
import PoolSideUp from "@components/pool-side/PoolSideUp";
import Tour from "@components/tour/Tour";
import TradeCenter from "@components/trade-center/TradeCenter";
import { AppContext, AppContextType } from "@contexts/AppContext";
import { Drawer } from "@mui/material";
import useSimpleMediaQuery from "@utils/queryMedia";

import {
  chatModalStoreActions,
  useChatModalStore,
} from "@/store/use-modal-store";

import "./Home.css";

function Home() {
  const appContext: AppContextType | undefined = useContext(AppContext);
  const { isMobile, isTablet } = useSimpleMediaQuery();

  const showChatModal = useChatModalStore((state) => state.isOpened);

  useEffect(() => {
    const socket = new WebSocket(import.meta.env.VITE_BO_WS_URL);

    socket.addEventListener("open", (event) => {
      console.log("WebSocket connected");
    });

    socket.addEventListener("message", (event) => {
      try {
        const phase = JSON.parse(event.data);
        if (appContext) {
          appContext.setPhase(phase.text);
          if (phase?.text?.bids) {
            appContext.setBids(phase?.text?.bids || []);
          }
        }
      } catch (error) {
        console.log(error);
      }
    });

    return () => {
      socket.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Header />
      <div className="home">
        <PoolSideUp className="desktop" />
        <TradeCenter />
        <Tour />

        <PoolSideDown className="desktop" />
        <InvestSelect className="mobile" id={isMobile ? "step-2" : ""} />
        {!isTablet && !isMobile && <Chat className="" />}

        {(isTablet || isMobile) && (
          <Drawer
            open={showChatModal}
            onClose={chatModalStoreActions.onClose}
            anchor="right"
            className="[&>.MuiPaper-elevation]:tw-bg-transparent"
          >
            <Chat className="tw-ml-0 tw-h-full" />
          </Drawer>
        )}
      </div>
    </>
  );
}

export default Home;
