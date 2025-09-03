/* eslint-disable import/no-extraneous-dependencies */
import { useCallback, useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import ErrorToaster from "@components/toaster/error";
import { AppContext, AppContextType } from "@contexts/AppContext";
import { Button } from "@mui/material";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { useAccountModal } from "@rainbow-me/rainbowkit";
import { sign } from "@utils/sign";
import { config } from "@utils/wagmi";
import { getBalance } from "@wagmi/core";
import { chatModalStoreActions } from "store/use-modal-store";
import { useAccount } from "wagmi";

import { LocalStorageKeys } from "@/constant/local-storage-keys";

import ConnectWallet from "../connect-button/ConnectWallet";
import Wallet from "../wallet/Wallet";

import "./Header.css";

function Header() {
  const appContext: AppContextType | undefined = useContext(AppContext);

  // State variable to manage wallet visibility
  const [isWalletVisible, setIsWalletVisible] = useState(false);
  const [balance, setBalance] = useState(0);
  const { t } = useTranslation();
  const account = useAccount();
  const { openAccountModal } = useAccountModal();

  const token = localStorage.getItem(LocalStorageKeys.JWT_TOKEN);

  const fetchBalance = useCallback(async () => {
    try {
      if (account.address) {
        const asset = await getBalance(config, { address: account.address });
        setBalance(Number(asset.formatted));
      }
    } catch (error) {
      toast(
        <ErrorToaster
          title={t("Metamask error")}
          message={t("Error when get balance from Metamask")}
        />,
      );
    }
  }, [account.address, t]);

  useEffect(() => {
    if (account?.address && account.isConnected && !token) {
      sign(account?.address);
    }
  }, [account?.address, account.isConnected, token]);

  useEffect(() => {
    fetchBalance();
  }, [appContext?.status.name, fetchBalance]);

  return (
    <div>
      <div className="header">
        <Container
          className="header-container"
          maxWidth="xxl"
          sx={{
            height: "4.8em",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{
              display: { xs: "none", sm: "flex" },
            }}
          >
            <Link to="/" className="header-logo">
              <img
                src="/svg/logo-with-text.svg"
                alt="CoinArena"
                className="tw-block"
              />
            </Link>
          </Box>
          <Box
            className="header-middle"
            sx={{ display: { xs: "none", sm: "flex" } }}
          >
            <Link to="/affiliate/dashboard" className="header-btn--left">
              <img src="/svg/start-earning.svg" alt="StartEarning" />
            </Link>
            <div className="header-balance-box title-1">
              {account.isConnected ? (
                <>
                  <Button className="header-refresh" onClick={fetchBalance}>
                    <img
                      src="/svg/header/Refresh.svg"
                      alt=""
                      className="tw-w-5 md:tw-w-10"
                    />
                  </Button>
                  <div className="header-balance">
                    <div className="header-mybalance">{t("My balance")}</div>
                    <div className="header-balance-number">
                      ${balance.toFixed(2)}
                    </div>
                  </div>
                  <Button className="header-refresh" onClick={openAccountModal}>
                    <img
                      src="/svg/header/Wallet.svg"
                      alt=""
                      className="tw-w-5 md:tw-w-10"
                    />
                  </Button>
                </>
              ) : (
                <ConnectWallet />
              )}
            </div>

            <Link to="/jackpot/weekly" className="header-btn--right">
              <img src="/svg/gold-pool.svg" alt="GoldPool" />
            </Link>
          </Box>
          <Box className="header-mobile">
            <Box sx={{ display: { xs: "flex", sm: "none" } }}>
              <Link to="/" className="header-gold-pool">
                <img src="/svg/logo_fox_mini.png" alt="" />
              </Link>
            </Box>
            <Box sx={{ display: { xs: "flex", sm: "none" } }}>
              <Link to="/jackpot/monthly" className="header-gold-pool">
                <img src="/svg/header/GoldPoolIcon.svg" alt="" />
              </Link>
            </Box>
            <Box className="box_login_wallet">
              {account?.isConnected ? (
                <Box>
                  <div className="header-balance-number">
                    ${balance.toFixed(2)}
                  </div>
                </Box>
              ) : (
                <div>
                  <ConnectWallet />
                </div>
              )}
            </Box>
            <Box sx={{ display: { xs: "none", sm: "flex" } }}>
              <Link to="/" className="header-user-avatar">
                <img src="/svg/header/UserAvatar.svg" alt="UserAvatar" />
              </Link>
            </Box>
            <button
              className="header-chat tw-bg-transparent"
              onClick={chatModalStoreActions.onToggle}
              type="button"
              aria-label="Chat"
            >
              <img src="/svg/header/Chat.svg" alt="Chat" />
            </button>
            <button
              className="header-menu tw-bg-transparent"
              onClick={() => appContext?.setShowSidemenu({ right: true })}
              type="button"
              aria-label="Menu"
            >
              <img src="/svg/header/MenuButtonImage.svg" alt="MenuButton" />
            </button>
          </Box>
        </Container>

        {isWalletVisible && (
          <Wallet onClose={() => setIsWalletVisible(false)} />
        )}
      </div>
    </div>
  );
}

export default Header;
