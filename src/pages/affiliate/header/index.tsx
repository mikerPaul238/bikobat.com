/* eslint-disable import/no-extraneous-dependencies */
import { ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import ConnectWallet from "@components/connect-button/ConnectWallet";
import AlertDialog from "@components/dialog/Dialog";
import ErrorToaster from "@components/toaster/error";
import { AppContext, AppContextType } from "@contexts/AppContext";
import { FormLabel } from "@mui/material";
import { useAccountModal } from "@rainbow-me/rainbowkit";
import { config } from "@utils/wagmi";
import { getBalance } from "@wagmi/core";
import { useAccount } from "wagmi";

import "./Header.css";

interface Props {
  title: string;
  titleLeft?: ReactNode;
  titleRight?: ReactNode;
}

export default function Header(props: Props) {
  const { title, titleLeft, titleRight } = props;
  const appContext: AppContextType | undefined = useContext(AppContext);
  const [balance, setBalance] = useState(0);
  const [openGenerateDialog, setOpenGenerateDialog] = useState(false);
  const { openAccountModal } = useAccountModal();
  const account = useAccount();
  const { t } = useTranslation();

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
    fetchBalance();
  }, []);

  return (
    <>
      <div className="page-header tw-relative">
        <div className="header-box-generate">
          <Link to="/" className="back-btn">
            <img
              src="/svg/sub-header/back-button.svg"
              alt="back"
              width={40}
              height={40}
            />
          </Link>
          <button
            type="button"
            className="generate-btn tw-transition-opacity hover:tw-opacity-60"
            onClick={() => setOpenGenerateDialog(true)}
          >
            <img
              src="/svg/affiliate/generate-link.svg"
              width={206.5}
              height={64.5}
              alt="generate link"
            />
          </button>
        </div>

        <div className="header-center">
          <div className="balance-box">
            {account.isConnected ? (
              <>
                <button
                  onClick={fetchBalance}
                  type="button"
                  className="link-btn_img-box tw-transition-opacity hover:tw-opacity-60"
                >
                  <img
                    src="/svg/affiliate/circle-arrow.svg"
                    width={44}
                    height={44}
                    className="tw-aspect-square tw-h-full tw-w-full tw-object-cover"
                    alt="bikobat"
                  />
                </button>

                <div className="tw-flex tw-flex-col">
                  <span className="balance_content">{t("My balance")}</span>
                  <span className="balance_amount">${balance.toFixed(2)}</span>
                </div>

                <button
                  type="button"
                  onClick={openAccountModal}
                  className="link-btn_img-box tw-transition-opacity hover:tw-opacity-60"
                >
                  <img
                    src="/svg/affiliate/circle-wallet.svg"
                    width={44}
                    height={44}
                    className="tw-aspect-square tw-h-full tw-w-full tw-object-cover"
                    alt="bikobat"
                  />
                </button>
              </>
            ) : (
              <ConnectWallet />
            )}
          </div>
        </div>

        <div className="top-header-link right">
          <Link to="/faq" className="link-btn">
            <div className="link-btn_img-box">
              <img
                src="/svg/sub-header/Q&A-button.svg"
                alt="back"
                width={54}
                height={54}
                className="tw-aspect-square tw-h-full tw-w-full tw-object-cover"
              />
            </div>

            <p className="link-btn_content tw-text-yellow">{t("FAQ")}</p>
          </Link>

          <Link to="/affiliate/link-manager" className="link-btn">
            <div className="link-btn_img-box">
              <img
                src="/svg/sub-header/link.svg"
                alt="back"
                width={54}
                height={54}
                className="tw-aspect-square tw-h-full tw-w-full tw-object-cover"
              />
            </div>

            <p className="link-btn_content tw-text-yellow">
              {t("LINK MANAGER")}
            </p>
          </Link>

          <Link to="/affiliate/earning-report" className="link-btn">
            <div className="link-btn_img-box">
              <img
                src="/svg/sub-header/earning.svg"
                alt="back"
                width={54}
                height={54}
                className="tw-aspect-square tw-h-full tw-w-full tw-object-cover"
              />
            </div>

            <p className="link-btn_content tw-text-yellow">
              {t("Earnings Report")}
            </p>
          </Link>

          <Link to="/affiliate/dashboard" className="link-btn">
            <div className="link-btn_img-box">
              <img
                src="/svg/sub-header/dashboard.svg"
                alt="back"
                width={54}
                height={54}
                className="tw-aspect-square tw-h-full tw-w-full tw-object-cover"
              />
            </div>

            <p className="link-btn_content tw-text-yellow">{t("Dashboard")}</p>
          </Link>

          <button
            onClick={() => appContext?.setShowSidemenu({ right: true })}
            type="button"
            aria-label="Menu"
            className="menu-btn"
          >
            <div className="link-btn_img-box">
              <img
                src="/svg/sub-header/hamburger.svg"
                alt="back"
                width={54}
                height={54}
                className="tw-aspect-square tw-h-full tw-w-full tw-object-cover"
              />
            </div>
          </button>
        </div>
      </div>

      <div className="header-title tw-relative tw-text-center tw-font-semibold tw-text-green md:tw-mt-[25px]">
        {title}
        <div className="header-title-action-wrapper">
          {titleLeft}
          {titleRight}
        </div>
      </div>

      <AlertDialog
        open={openGenerateDialog}
        setOpen={setOpenGenerateDialog}
        title={t("Generate Affiliate Link")}
      >
        <div className="tw-mb-10 tw-flex tw-flex-col tw-gap-[9px]">
          <FormLabel className="tw-text-14/regular !tw-text-muted">
            {t("My Affiliate Link Nickname")}
          </FormLabel>
          <input
            placeholder={t("Name")}
            className="tw-min-h-[38px] tw-rounded-[10px] tw-border-none tw-bg-bg-1 tw-px-[14px] tw-py-[10px] tw-text-14/regular tw-text-white tw-outline-none"
          />
          <small className="tw-text-12/regular tw-text-muted">
            {t("6 to 15 Characters, Only english letters and numbers allowed.")}
          </small>
        </div>
      </AlertDialog>
    </>
  );
}
