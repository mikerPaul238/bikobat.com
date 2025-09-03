/* eslint-disable no-nested-ternary */
/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable import/no-extraneous-dependencies */
import { useContext, useEffect, useState } from "react";
import Confetti from "react-confetti";
import ReactCountryFlag from "react-country-flag";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import ErrorToaster from "@components/toaster/error";
import { AppContext, AppContextType } from "@contexts/AppContext";
import { Box, ImageList, ImageListItem } from "@mui/material";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import { useWindowSize } from "@uidotdev/usehooks";
import BidEnum from "@utils/BidEnum";
import { countryCodes } from "@utils/Constants";
import useSimpleMediaQuery from "@utils/queryMedia";
import { sign } from "@utils/sign";
import { config } from "@utils/wagmi";
import { getChainId, switchChain, writeContract } from "@wagmi/core";
import axios from "axios";
import { parseEther } from "viem";
import { useAccount } from "wagmi";

import abi from "@/constant/api.json";
import { adressContract } from "@/constant/contractAdress";
import { LocalStorageKeys } from "@/constant/local-storage-keys";

import "./PoolSide.css";

const { BEAR, BULL } = BidEnum;

interface Transaction {
  poolId: number | null;
  upOrDown: boolean;
  value: number;
  wallet: string;
  txHash: string;
  userId: number;
}

type PoolSideProps = {
  poolSide: string;
  className?: any;
};

function PoolSide({ poolSide, className }: Readonly<PoolSideProps>) {
  const appContext: AppContextType | undefined = useContext(AppContext);
  const size = useWindowSize();
  const { openConnectModal } = useConnectModal();
  const poolSideType = poolSide === "up" ? BULL : BEAR;
  const [totalInvestment, setTotalInvestment] = useState(0);
  const [investPoolDown, setInvestPoolDown] = useState(0);
  const [investPoolUp, setInvestPoolUp] = useState(0);
  const [showDiv, setShowDiv] = useState(false);
  const [myCountryCode, setMyCountryCode] = useState("");
  const { t } = useTranslation();
  const { isMobile } = useSimpleMediaQuery();
  const firstTour = localStorage.getItem("tour");
  const apiUrl: string = import.meta.env.VITE_BO_API_URL;
  let token = localStorage.getItem(LocalStorageKeys.JWT_TOKEN);
  const account = useAccount();
  const chainId = getChainId(config);

  const bullPlayer = appContext?.bids?.upBids?.length || 0;
  const bearPlayer = appContext?.bids?.downBids?.length || 0;
  const totalUpPool = appContext?.bids?.totalUpPool || 0;
  const totalDownPool = appContext?.bids?.totalDownPool || 0;
  const totalOldUpPool = appContext?.phase?.oldPhase?.upAmount || 0;
  const totalOldDownPool = appContext?.phase?.oldPhase?.downAmount || 0;

  const oldDownPayout = appContext?.phase?.oldPhase?.downPayout || 0;
  const oldUpPayuout = appContext?.phase?.oldPhase?.upPayout || 0;

  const idPool = appContext?.phase.contractPoolId;
  const isEnabledSoundEffect = appContext?.audioEffect.soundEffect;

  const totalAmount =
    totalOldUpPool === 0 || totalOldDownPool === 0
      ? 0
      : totalOldUpPool + totalOldDownPool;

  const listUser =
    poolSideType === BULL
      ? appContext?.bids?.upBids
      : appContext?.bids?.downBids;

  // maybe will use if want to make user always display first
  // const userBids = listUser?.map((user) => user.wallet === account.address);

  function calculateTotalValue(
    walletAddress: string,
    transactions: Transaction[],
  ): number {
    if (!transactions) return 0;

    return transactions
      .filter((transaction) => transaction.wallet === walletAddress)
      .reduce((total, transaction) => total + transaction.value, 0);
  }

  const moneyWinPayout = () => {
    if (totalOldUpPool === 0 || totalOldDownPool === 0) {
      return poolSide === "up" ? investPoolUp : investPoolDown;
    }

    if (poolSideType === BULL) return (oldUpPayuout * investPoolUp) / 100;

    return (oldDownPayout * investPoolDown) / 100;
  };

  const moneyLostPayout = () => {
    if (totalOldUpPool === 0 || totalOldDownPool === 0) {
      return poolSide === "up" ? investPoolUp : investPoolDown;
    }

    if (poolSideType === BULL) return investPoolUp;

    return investPoolDown;
  };
  const handleTransaction = async (side: string, amount: string) => {
    if (!account.isConnected) {
      openConnectModal?.();
      return;
    }
    try {
      if (!token) {
        token = await sign(account?.address);
      }

      if (account.chainId !== chainId) {
        await switchChain(config, { chainId });
      }

      const tx = await writeContract(config, {
        address: adressContract,
        abi,
        functionName: "makeTrade",
        args: [[idPool, side === "up"]],
        value: parseEther(amount),
      });

      await axios.post(
        `${apiUrl}/api/v1/transactions`,
        {
          tx,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
    } catch (error) {
      if (error?.message === "Network Error") {
        toast(<ErrorToaster message={t("Network Error")} />);
        localStorage.removeItem(LocalStorageKeys.JWT_TOKEN);
        setTimeout(() => sign(account?.address), 1000);
      } else if (error.name === "ContractFunctionExecutionError") {
        const errorParts = error.cause.shortMessage.split("\n");
        toast(
          <ErrorToaster
            title={t("Contract error")}
            message={errorParts[errorParts.length - 1]}
          />,
        );
      } else if (error?.shortMessage) {
        toast(
          <ErrorToaster
            title={t("Wallet error")}
            message={error.shortMessage}
          />,
        );
      } else {
        toast(<ErrorToaster message={t("Something went wrong")} />);
      }
    }
  };

  function formatNumber(number: number) {
    const roundedNumber = number.toFixed(1);
    return roundedNumber.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  const handleBidding = () => {
    if (isEnabledSoundEffect) {
      const audioElement = new Audio("/audio/new_invest.mp3");
      audioElement.play();
    }

    if (appContext?.investment && appContext.investment > 0) {
      handleTransaction(poolSide, appContext.investment.toString());
    }
  };

  const showPayOut = () => {
    if (
      (investPoolDown > 0 && poolSide === "down") ||
      (investPoolUp > 0 && poolSide === "up")
    )
      return true;
    return false;
  };

  useEffect(() => {
    if (!appContext?.bids.phaseId) return;
    if (poolSideType === BULL) {
      appContext?.setBullPlayers(bullPlayer);
    } else if (poolSideType === BEAR) appContext?.setBearPlayers(bearPlayer);

    setTotalInvestment(
      poolSideType === BEAR ? totalDownPool || 0 : totalUpPool || 0,
    );
  }, [appContext?.bids]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (appContext && appContext.status.name === "DISTRIBUTE") {
      timer = setTimeout(() => {
        setShowDiv(true);
      }, 100);
    }
    if (
      appContext &&
      appContext.status.name === "BET" &&
      appContext.status.value > 1
    ) {
      appContext.setPoolWin("");
    } else {
      setShowDiv(false);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [appContext?.status.name]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!appContext?.phase?.oldPhase) return;

    const oldStartValue = appContext?.phase.oldPhase?.startValue || 0;
    const oldEndValue = appContext?.phase.oldPhase?.endValue || 0;

    if (oldStartValue - oldEndValue > 0) {
      appContext.setPoolWin("down");
    } else if (oldStartValue - oldEndValue < 0) {
      appContext.setPoolWin("up");
    } else appContext.setPoolWin("draw");
  }, [appContext?.phase?.oldPhase]);

  useEffect(() => {
    const fetchMyCountryCode = async () => {
      try {
        const response = await axios.get("https://ipinfo.io/json");
        const code = response.data.country;
        setMyCountryCode(code);
      } catch (error) {
        setMyCountryCode("US");
      }
    };

    fetchMyCountryCode();
  }, []);

  useEffect(() => {
    setInvestPoolDown(
      calculateTotalValue(account.address, appContext?.bids?.downBids),
    );
    setInvestPoolUp(
      calculateTotalValue(account.address, appContext?.bids?.upBids),
    );
  }, [appContext?.phase.currentTime]);

  const poolResultPc = () => {
    if (appContext?.poolWin === "draw") {
      return (
        <>
          <div className="result">{t("DRAW")}</div>
          {showPayOut() && (
            <div className="pool-result__payout">
              <div className="pool-result__title">{t("Your pool payout")}</div>
              <div className="pool-result__value">
                <div className="pool-result__num">
                  +
                  {poolSide === "up"
                    ? formatNumber(investPoolUp)
                    : formatNumber(investPoolDown)}
                </div>
                <img src="/svg/icons/Coin.svg" alt="" />
              </div>
            </div>
          )}
        </>
      );
    }

    if (poolSide === appContext?.poolWin) {
      return (
        <>
          <Confetti
            width={size.width! / 4}
            height={size.height!}
            numberOfPieces={100}
            className="confetti"
          />
          <div className="result win">{`${appContext?.poolWin === "up"
            ? appContext?.bullPlayers
            : appContext?.bearPlayers
            } ${t("WINNERS")}`}</div>
          <div className="total-pool win">{formatNumber(totalAmount)}</div>
          {showPayOut() && (
            <div className="pool-result__payout">
              <div className="pool-result__title">{t("Your pool payout")}</div>
              <div className="pool-result__value">
                <div className="pool-result__num">
                  +{moneyWinPayout().toFixed(2)}
                </div>
                <img src="/svg/icons/Coin.svg" alt="" />
              </div>
            </div>
          )}
        </>
      );
    }

    return (
      <>
        <div className="result lose">
          {`${appContext?.poolWin === "down"
            ? appContext?.bullPlayers
            : appContext?.bearPlayers
            } ${t("LOSERS")}`}
        </div>
        <div className="total-pool lose">{formatNumber(0)}</div>
        {showPayOut() && (
          <div className="pool-result__payout">
            <div className="pool-result__title">
              {totalOldUpPool === 0 || totalOldDownPool === 0
                ? t("Your pool payout")
                : t("Your lost")}
            </div>
            <div className="pool-result__value">
              <div className="pool-result__num">
                {`${totalOldUpPool === 0 || totalOldDownPool === 0 ? "+" : "-"}${moneyLostPayout().toFixed(2)}`}
              </div>
              <img src="/svg/icons/Coin.svg" alt="" />
            </div>
          </div>
        )}
      </>
    );
  };
  const poolResultMobile = () => {
    if (appContext?.poolWin === "draw") {
      return (
        <div className="pool-result-mobile border-lose title-1">
          <div className="result">{t("DRAW")}</div>
          <div className="total-pool">{formatNumber(0)}</div>
        </div>
      );
    }

    if (poolSide === appContext?.poolWin) {
      return (
        <div className="pool-result-mobile border-win title-1">
          <div className="result win">{`${appContext?.poolWin === "up"
            ? appContext?.bullPlayers
            : appContext?.bearPlayers
            } WINNERS`}</div>
          <div className="total-pool win">{formatNumber(totalAmount)}</div>
        </div>
      );
    }

    return (
      <div className="pool-result-mobile border-lose title-1">
        <div className="result lose">
          {`${appContext?.poolWin === "down"
            ? appContext?.bullPlayers
            : appContext?.bearPlayers
            } LOSERS`}
        </div>
        <div className="total-pool lose">{formatNumber(0)}</div>
      </div>
    );
  };

  const poolResultNumberMobile = () => {
    if (!showPayOut()) return "";

    if (
      appContext?.poolWin === "draw" ||
      totalOldUpPool === 0 ||
      totalOldDownPool === 0
    ) {
      return (
        <div className="pool-result__payout title-1">
          <div className="pool-result__value">
            <div className="pool-result__num">
              +
              {poolSide === "up"
                ? formatNumber(investPoolUp)
                : formatNumber(investPoolDown)}
            </div>
            <img src="/svg/icons/Coin.svg" alt="" />
          </div>
        </div>
      );
    }

    if (poolSide === appContext?.poolWin) {
      return (
        <div className="pool-result__payout title-1">
          <div className="pool-result__value">
            <div className="pool-result__num">
              +{moneyWinPayout().toFixed(2)}
            </div>
            <img src="/svg/icons/Coin.svg" alt="" />
          </div>
        </div>
      );
    }

    if (poolSide !== appContext?.poolWin) {
      return (
        <div className="pool-result__payout title-1">
          <div className="pool-result__value">
            <div className="pool-result__num">
              {`${totalOldUpPool === 0 || totalOldDownPool === 0 ? "+" : "-"}${moneyLostPayout().toFixed(2)}`}
            </div>
            <img src="/svg/icons/Coin.svg" alt="" />
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Box
      className={`pool-side pool-side--${poolSide} ${className.className}`}
      sx={{ display: "flex" }}
    >
      <div
        className={`pool pool--${poolSide}  ${firstTour ? "tw-z-1" : "tw-z-[999]"}`}
      >
        {showDiv && appContext?.status.name === "DISTRIBUTE" && (
          <>
            {poolResultNumberMobile()}
            <Box
              className="pool-result title-1"
              sx={{ display: { xs: "none", sm: "flex" } }}
            >
              {poolResultPc()}
            </Box>
          </>
        )}
        <Box
          className={`pool-header pool-header--${poolSide}`}
          sx={{ display: { xs: "none", sm: "flex" } }}
        >
          <Box
            className="pool-header__title"
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            <div className="pool__title title-1">
              {poolSide === "up" ? "BULL" : "BEAR"} {t("Pool")}
            </div>
            <div className={`pool__icon icon--${poolSide}`} />
          </Box>
          <div className="pool-content">
            <div className={`pool-size--${poolSide} title-1`}>
              {totalInvestment}
            </div>
            <div className={`pool-player--${poolSide}`}>
              <div className="pool-player__title title-1">{t("Players")}</div>
              <div className="pool-player__num title-1">
                {poolSide === "up" ? bullPlayer : bearPlayer}
              </div>
            </div>
          </div>
        </Box>
        <div className={`pool-players pool-player--${poolSide}`}>
          <div className="scroll">
            <ImageList className="pool-player-position ">
              {!isMobile &&
                listUser?.map(
                  (item, index) => {
                    const countryCode =
                      countryCodes[index % countryCodes?.length];
                    return (
                      <ImageListItem key={item.wallet}>
                        <img
                          src={
                            item.wallet === account.address
                              ? `/svg/header/UserAvatar.svg`
                              : `https://i.pravatar.cc/150?u=${item.wallet}`
                          }
                          className={`avatar avatar--${poolSide}`}
                          alt="avatar"
                        />
                        <div className="pool-player-country">
                          <ReactCountryFlag
                            countryCode={
                              item.wallet === account.address
                                ? myCountryCode
                                : countryCode
                            }
                            svg
                            style={{
                              position: "absolute",
                              zoom: "1.4",
                              height: "200%",
                              top: "-50%",
                              left: "-35%",
                            }}
                            title={
                              item.wallet === account.address
                                ? myCountryCode
                                : countryCode
                            }
                          />
                        </div>

                        <div className="pool-player-invest title-1">
                          <div>{item.value}</div>
                          <img src="/svg/icons/Coin.svg" alt="CoinIcon" />
                        </div>
                      </ImageListItem>
                    );
                  },
                )}
            </ImageList>
          </div>
        </div>
        {appContext?.status.name !== "DISTRIBUTE" && (
          <div className={`pool-mytrade pool-mytrade--${poolSide}`}>
            <div className="pool-mytrade__title title-1">{t("My trade")}</div>
            <div className="pool-mytrade__num title-1">
              {poolSide === "up" ? investPoolUp : investPoolDown}
            </div>
          </div>
        )}
      </div>
      {showDiv &&
        appContext?.status.name === "DISTRIBUTE" &&
        poolResultMobile()}
      <div
        className={`pool-trade__btn btn--${poolSide} ${appContext?.status.name === "MINING" ? "btn-active" : ""
          }`}
      >
        <button
          type="button"
          className={`btn-fill btn-fill--${poolSide}`}
          id={isMobile ? "" : `steps-${poolSide}`}
          onClick={handleBidding}
        >
          {poolSide === "up" ? (
            <img src="/svg/icons/UpWhite.svg" alt="" />
          ) : (
            <img src="/svg/icons/DownWhite.svg" alt="" />
          )}
        </button>
        <button
          type="button"
          className={`btn-fill-mobile btn-fill--${poolSide}`}
          id={isMobile ? `steps-${poolSide}` : ""}
          onClick={handleBidding}
        >
          {poolSide === "up" ? (
            <img src="/svg/icons/UpWhite.svg" alt="" />
          ) : (
            <img src="/svg/icons/DownWhite.svg" alt="" />
          )}
        </button>
      </div>
    </Box>
  );
}

export default PoolSide;
