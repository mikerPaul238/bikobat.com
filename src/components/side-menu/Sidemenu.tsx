/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/no-unstable-nested-components */
import {
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ConnectWallet from "@components/connect-button/ConnectWallet";
import PlayAudio from "@components/play-audio";
import IOSSwitch from "@components/switch-button/IOSSwitch";
import ErrorToaster from "@components/toaster/error";
import InfoToaster from "@components/toaster/info";
import { AppContext, AppContextType } from "@contexts/AppContext";
import { MenuItem, Select } from "@mui/material";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { sign } from "@utils/sign";
import { config } from "@utils/wagmi";
import { disconnect } from "@wagmi/core";
import axios from "axios";
import { useAccount } from "wagmi";

import { LocalStorageKeys } from "@/constant/local-storage-keys";

import { ItemSideMenu, SidemenuData } from "./config";

import "./Sidemenu.css";

interface MutilLanguage {
  name: string;
  imgSrc: string;
  title: string;
}

interface SettingState {
  soundEffect: boolean;
  voiceover: boolean;
  backgroundMusic: boolean;
}

function Sidemenu() {
  const appContext: AppContextType | undefined = useContext(AppContext);

  const [language, setLanguage] = useState<string>(
    localStorage.getItem(LocalStorageKeys.Language) || "en",
  );
  const navigate = useNavigate();

  const { t, i18n } = useTranslation();
  const interactRef = useRef<boolean>(false);
  const account = useAccount();

  const token = localStorage.getItem(LocalStorageKeys.JWT_TOKEN);
  const apiUrl: string = import.meta.env.VITE_BO_API_URL;

  const encodedAddress = `${account?.address?.slice(0, 4)}...${account?.address?.slice(-4)}`;

  const handleChange = (event: any) => {
    setLanguage(event.target.value);
    i18n.changeLanguage(event.target.value);
    localStorage.setItem(LocalStorageKeys.Language, event.target.value);
  };

  const handleSetting = (title: keyof SettingState) => {
    localStorage.setItem(
      title,
      appContext?.audioEffect[title] === true ? "false" : "true",
    );
    appContext?.setAudioEffect({
      ...appContext?.audioEffect,
      [title]: !appContext.audioEffect[title],
    });
  };

  const handleClick = (item: ItemSideMenu) => {
    if (item.switch) return;

    if (item.href) {
      navigate(item.href);
    }

    if (item.text === t("Tutorial")) {
      localStorage.removeItem("tour");

      appContext?.dispatch({
        type: "RESTART",
        payload: undefined,
      });
      navigate("/");
    }
    appContext?.setShowSidemenu({ right: false });
  };
  const sidemenuData: SidemenuData[] = [
    {
      header: t("Daily Contest"),
      items: [
        {
          text: t("Top 10 High Rollers"),
          icon: "/svg/sidemenu/trophy.svg",
          href: "/top-10-high-roller",
        },
        {
          text: t("Top 10 Win Ratio"),
          icon: "/svg/sidemenu/trophy.svg",
          href: "/top-10-ratio",
        },
      ],
    },
    {
      header: t("Leaderboard"),
      items: [
        {
          text: t("Top Winners (Net Profit)"),
          icon: "/svg/sidemenu/trophy.svg",
          href: "/leaderboard",
        },
      ],
    },
    {
      header: t("Jackpot"),
      items: [
        {
          text: t("Weekly Jackpot"),
          icon: "/svg/sidemenu/calendar.svg",
          href: "/jackpot/weekly",
        },
        {
          text: t("Weekly Winners"),
          icon: "/svg/sidemenu/trophy.svg",
          href: "/jackpot/weekly-winners",
        },
        {
          text: t("Monthly Jackpot"),
          icon: "/svg/sidemenu/calendar-clock.svg",
          href: "/jackpot/monthly",
        },
        {
          text: t("Monthly Winners"),
          icon: "/svg/sidemenu/trophy.svg",
          href: "/jackpot/monthly-winners",
        },
        {
          text: t("History"),
          icon: "/svg/sidemenu/history.svg",
          href: "/jackpot/weekly-history",
        },
      ],
    },
    {
      header: t("Referral Program"),
      items: [
        {
          text: t("LINK MANAGER"),
          icon: "/svg/sidemenu/link.svg",
          href: "/affiliate/link-manager",
        },
        {
          text: t("Earnings Report"),
          icon: "/svg/sidemenu/hand-coins.svg",
          href: "/affiliate/earning-report",
        },
        {
          text: t("Dashboard"),
          icon: "/svg/sidemenu/gauge.svg",
          href: "/affiliate/dashboard",
        },
        {
          text: t("Affiliate Leaderboard"),
          icon: "/svg/sidemenu/layout-dashboard.svg",
          href: "/affiliate/leaderboard",
        },
        {
          text: t("Affiliate Program Tutorial"),
          icon: "/svg/sidemenu/message-circle-question.svg",
          href: "/affiliate/tutorial",
        },
      ],
    },
    {
      header: t("My Activity"),
      items: [
        {
          text: t("Trades History"),
          icon: "/svg/sidemenu/history.svg",
          href: "/trade-history",
        },
      ],
    },
    {
      header: t("Info"),
      items: [
        {
          text: t("FAQ"),
          icon: "/svg/sidemenu/message-circle-question.svg",
          href: "/faq",
        },
        { text: t("Tutorial"), icon: "/svg/sidemenu/mail-question.svg" },
        {
          text: t("Privacy Policy"),
          icon: "/svg/sidemenu/siren.svg",
          href: "/privacy-policy",
        },
        {
          text: t("Contact Us"),
          icon: "/svg/sidemenu/headset.svg",
          href: "/contact-us",
        },
      ],
    },
    {
      header: t("Settings"),
      items: [
        { text: t("Sound Effects"), switch: true, title: "soundEffect" },
        { text: t("Voiceover"), switch: true, title: "voiceover" },
        { text: t("Background Music"), switch: true, title: "backgroundMusic" },
      ],
    },
  ];

  const mutilLanguage: MutilLanguage[] = [
    { name: "en", imgSrc: "/svg/flag/English.svg", title: "English" },
    { name: "kr", imgSrc: "/svg/flag/south-korea.png", title: "Korea" },
    { name: "cn", imgSrc: "/svg/flag/china.png", title: "Chinese" },
  ];

  const disConnectWallet = async () => {
    if (account.isConnected) {
      localStorage.removeItem(LocalStorageKeys.JWT_TOKEN);
      await disconnect(config);
      appContext?.setShowSidemenu({ right: false });
    }
  };

  const onCheckToEnableMusics = useCallback(() => {
    const backgroundMusic =
      localStorage.getItem(LocalStorageKeys.SettingBackgroundMusic) === "true";
    const soundEffect =
      localStorage.getItem(LocalStorageKeys.SettingSoundEffect) === "true";
    const voiceover =
      localStorage.getItem(LocalStorageKeys.SettingVoiceover) === "true";

    if (backgroundMusic || soundEffect || voiceover) {
      if (interactRef.current) {
        appContext?.setAudioEffect({
          soundEffect,
          voiceover,
          backgroundMusic,
        });
      } else {
        toast(<InfoToaster message="Click here to enable background music" />, {
          onClick() {
            toast.dismiss();
            interactRef.current = true;
            onCheckToEnableMusics();
          },
        });
      }
    }
  }, [appContext]);

  PlayAudio({
    sound: "/audio/ambience.mp3",
    isEnabled: appContext?.audioEffect.backgroundMusic!,
    isLoop: true,
    isAutoplay: true,
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const result = await axios.get(`${apiUrl}/api/v1/user/info`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (result.data && account.isConnected) {
          appContext?.setUserInfo(result.data.data);
        }
      } catch (error) {
        if (error?.message === "Network Error") {
          toast(<ErrorToaster message={t("Network Error")} />);
          localStorage.removeItem(LocalStorageKeys.JWT_TOKEN);
          setTimeout(() => sign(account?.address), 1000);
        }
      }
    };
    fetchUserData();
  }, []);

  useEffect(() => {
    if (
      appContext?.status?.name === "BET" &&
      appContext.status.value === 21 &&
      appContext?.audioEffect.voiceover
    ) {
      new Audio("/audio/voice_place_your_trade.mp3").play();
    }

    if (
      appContext?.status?.name === "BET" &&
      appContext.status.value === 21 &&
      appContext?.audioEffect.soundEffect
    ) {
      new Audio("/audio/new_round.mp3").play();
    }

    if (
      appContext?.status?.name === "MINING" &&
      appContext.status.value === 11 &&
      appContext?.audioEffect.voiceover
    ) {
      new Audio("/audio/voice_no_more_trades.mp3").play();
    }

    if (
      appContext?.status?.name === "DISTRIBUTE" &&
      appContext.status.value === 0 &&
      appContext?.audioEffect.soundEffect
    ) {
      new Audio("/audio/gained_profits.mp3").play();
    }

    if (
      appContext?.status?.name === "DISTRIBUTE" &&
      appContext.status.value === 0 &&
      appContext?.audioEffect.voiceover
    ) {
      if (appContext.poolWin === "up") {
        new Audio("/audio/distributing_up_payouts.mp3").play();
      } else if (appContext.poolWin === "down") {
        new Audio("/audio/distributing_down_payouts.mp3").play();
      } else {
        new Audio("/audio/distributing_payouts.mp3").play();
      }
    }
  }, [appContext?.status.name]);

  useEffect(() => {
    if (
      appContext?.status?.name === "BET" &&
      appContext.status.value === 5 &&
      appContext?.audioEffect.soundEffect
    ) {
      new Audio("/audio/last_trade_chance.mp3").play();
    }
    if (
      appContext?.status?.name === "MINING" &&
      appContext.status.value === 5 &&
      appContext?.audioEffect.soundEffect
    ) {
      new Audio("/audio/nearing_expiry.mp3").play();
    }
  }, [appContext?.status.value]);

  useEffect(() => {
    onCheckToEnableMusics();
  }, []);

  return (
    <div>
      <Fragment key="right">
        <Drawer
          anchor="right"
          open={appContext?.showSidemenu.right}
          onClose={appContext?.toggleDrawer("right", false)}
        >
          <Box>
            <List className="sidemenu">
              <div className="sidemenu-header">
                <Select
                  value={language}
                  onChange={handleChange}
                  inputProps={{
                    "aria-label": "Language",
                    MenuProps: {
                      MenuListProps: {
                        sx: {
                          backgroundColor: "#18191F",
                        },
                      },
                    },
                  }}
                  sx={{
                    border: "1px solid #0C0D13",
                    "& .MuiOutlinedInput-input": {
                      paddingRight: "10px!important",
                    },
                  }}
                  IconComponent={() => (
                    <img
                      src="/svg/icons/Vector.svg"
                      className="language-icon"
                      alt=""
                    />
                  )}
                >
                  {mutilLanguage.map((item) => (
                    <MenuItem
                      key={`select-language-${item.name}`}
                      value={item.name}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          color: "white",
                          padding: "5px",
                        }}
                      >
                        <img
                          src={item.imgSrc}
                          alt={item.title}
                          height={25}
                          width={25}
                        />
                        <div className="language-title tw-text-sm lg:tw-text-xl">
                          {item.title}
                        </div>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
                <button
                  type="button"
                  aria-label="Exit"
                  className="sidemenu-exit tw-bg-transparent"
                  onClick={appContext?.toggleDrawer("right", false)}
                >
                  <img src="/svg/sidemenu/Exit.svg" alt="" />
                </button>
              </div>
              <div className="sidemenu-user">
                {account.isConnected ? (
                  <>
                    <div className="user">
                      <div className="user-info-wrapper">
                        <img src="/svg/header/UserAvatar.svg" alt="" />
                        <div className="user-info">
                          <div className="user-id">{encodedAddress}</div>
                          <div className="user-rank">
                            {`${t("Rank")} ${appContext?.userInfo?.ratioRanking || 0}`}
                          </div>
                        </div>
                      </div>
                      <div className="user-icon">
                        <img src="/svg/sidemenu/UserIcon.svg" alt="" />
                      </div>
                    </div>
                    <div className="user-link-wrapper">
                      <div className="user-link" id="myId">
                        https://bikobat.com
                      </div>
                      <img src="/svg/sidemenu/Copy.svg" alt="" />
                    </div>
                  </>
                ) : (
                  <div className="tw-flex tw-justify-center">
                    <div className="tw-font-[500]">
                      <ConnectWallet />
                    </div>
                  </div>
                )}
              </div>
              {sidemenuData.map((menu) => (
                <div key={menu.header} className="sidemenu-menu title-2">
                  <div className="sidemenu-item-header">{menu.header}</div>
                  <List>
                    {menu.items.map((item) => (
                      <ListItem disablePadding key={item.text}>
                        <ListItemButton
                          className="sidemenu-item"
                          onClick={() => handleClick(item)}
                        >
                          {item?.icon && <img src={item.icon} alt="" />}
                          <ListItemText
                            primary={
                              <div className="tw-text-white">{item.text}</div>
                            }
                          />
                          {item.title && item.switch && (
                            <IOSSwitch
                              sx={{ marginRight: "8em" }}
                              checked={
                                appContext?.audioEffect[
                                  item.title as keyof SettingState
                                ]
                              }
                              onClick={() =>
                                handleSetting(item.title as keyof SettingState)
                              }
                            />
                          )}
                        </ListItemButton>
                      </ListItem>
                    ))}
                  </List>
                </div>
              ))}
              <ListItem sx={{ display: "flex", justifyContent: "center" }}>
                <ListItemButton
                  onClick={disConnectWallet}
                  sx={{
                    backgroundColor: "#8AD603",
                    marginX: "8px",
                    marginBottom: "15px",
                    borderRadius: "10px",
                    display: "flex",
                    justifyContent: "center",
                    paddingY: "10px",
                    color: "#0C0D13",
                    fontWeight: "700",
                    lineHeight: "24px",
                    transition: "opacity 0.3s",
                    "&:hover": {
                      backgroundColor: "#8AD603",
                      opacity: 0.6,
                    },
                  }}
                >
                  {t("Disconnect wallet")}
                </ListItemButton>
              </ListItem>
            </List>
          </Box>
        </Drawer>
      </Fragment>
    </div>
  );
}

export default Sidemenu;
