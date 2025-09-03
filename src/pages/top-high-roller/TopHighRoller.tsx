import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Subheader from "@components/sub-header/Subheader";
import { AppContext, AppContextType } from "@contexts/AppContext";
import { Box } from "@mui/material";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { changeColorRow } from "@utils/chaneColorRow";
import axios from "axios";

interface LeaderboardData {
  id: number;
  name: string;
  trade: number;
  trade_win: number;
  win_ratio: number;
  profit: number;
}

function TopHighRoller(): JSX.Element {
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardData[]>([]);
  const appContext: AppContextType | undefined = useContext(AppContext);

  const { t } = useTranslation();
  const navigate = useNavigate();

  const getRandomScore = (): number => Math.floor(Math.random() * 101);

  const generateLeaderboardData = (count: number): LeaderboardData[] => {
    const data: LeaderboardData[] = [];
    for (let i = 0; i <= count; i += 1) {
      data.push({
        id: i,
        name: `0xFD5...1C26`,
        trade: getRandomScore(),
        trade_win: 10,
        win_ratio: 50,
        profit: 16969,
      });
    }
    return data;
  };

  useEffect(() => {
    if (leaderboardData.length === 0) {
      const initialData = generateLeaderboardData(500);
      setLeaderboardData(initialData);
    }
  }, [leaderboardData]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    axios
      .get<LeaderboardData[]>("https://api.example.com/leaderboard")
      .then((response) => {
        const { data } = response;
        setLeaderboardData(data);
      })
      .catch((error) => console.error("Error fetching data:", error)); // eslint-disable-line
  }, []);

  return (
    <div>
      <Subheader
        title={t("Top 10 high rollers")}
        showButton
        buttonTitle={t("Top 10 win ratio")}
        actionButton={() => navigate("/top-10-ratio")}
      />
      <div className="tw-grid tw-grid-cols-6 tw-py-4 tw-leading-normal lg:tw-mx-20">
        <div className=" tw-col-span-6 tw-mb-4 lg:tw-col-span-1 ">
          <div className="tw-flex tw-items-center tw-justify-center ">
            <img
              src="/svg/leaderboard/avatar.svg"
              alt="Avatar"
              width={70}
              height={70}
            />
            <div className="tw-ml-2 tw-flex tw-flex-col tw-items-center tw-justify-center">
              <div className="tw-text-base tw-font-normal tw-text-white">
                {t("Your place")}
              </div>
              <div className="tw-text-4xl tw-font-bold tw-text-yellow">#0</div>
            </div>
          </div>
        </div>
        <div className="tw-col-span-2 lg:tw-col-span-1 lg:tw-border-l lg:tw-border-solid lg:tw-border-gray">
          <div className="tw-flex tw-flex-col tw-items-center tw-justify-center ">
            <div className="tw-text-base tw-font-normal tw-text-white">
              {t("Your daily trades")}
            </div>
            <div className="tw-text-4xl tw-font-bold tw-text-yellow">{`${appContext?.userInfo?.totalTransactionOnDay || 0}/50`}</div>
          </div>
        </div>
        <div className=" tw-col-span-2 lg:tw-col-span-1 lg:tw-border-l lg:tw-border-solid lg:tw-border-gray">
          <div className="tw-flex tw-flex-col tw-items-center tw-justify-center">
            <div className="tw-text-base tw-font-normal tw-text-white">
              {t("Your win ratio")}
            </div>
            <div className="tw-text-4xl tw-font-bold tw-text-yellow">
              {appContext?.userInfo?.ratio?.toFixed(2) || 0}%
            </div>
          </div>
        </div>
        <div className=" tw-col-span-2 lg:tw-col-span-1 lg:tw-border-l lg:tw-border-solid lg:tw-border-gray">
          <div className="tw-flex tw-flex-col tw-items-center tw-justify-center ">
            <div className="tw-text-base tw-font-normal tw-text-white">
              {t("Ending time")}:
            </div>
            <div className="tw-text-4xl tw-font-bold tw-text-yellow">
              15:10:27
            </div>
          </div>
        </div>
        <div className="tw-col-span-6 tw-mt-4 tw-flex tw-flex-col tw-items-center tw-justify-start tw-gap-2 lg:tw-col-span-2 lg:tw-mt-1 lg:tw-border-l lg:tw-border-solid lg:tw-border-gray">
          <div className="tw-flex tw-items-center tw-justify-center tw-gap-2">
            <img src="/svg/treasure.svg" alt="treasure" />{" "}
            <div className="tw-text-base tw-font-normal tw-text-gray ">
              {t("Win tickets to the weekly and monthly jackpots!")}
            </div>
          </div>
          <div className="tw-flex tw-items-center tw-justify-center tw-gap-2">
            <img src="/svg/info.svg" alt="treasure" />{" "}
            <div className="tw-text-base tw-font-normal tw-text-gray ">
              {t("Condition to join the tournament: 50 daily trades")}
            </div>
          </div>
        </div>
      </div>
      <div className="table-responsive">
        <TableContainer component={Paper}>
          <Table className="table">
            <TableHead sx={{ borderBottom: "10px solid #0C0D13" }}>
              <TableRow>
                <TableCell sx={{ padding: { xs: 1 } }}>#</TableCell>
                <TableCell sx={{ padding: { xs: 1 } }}>
                  {t("Players")}
                </TableCell>
                <TableCell sx={{ padding: { xs: 1 } }}>
                  <div className="tw-flex tw-items-center tw-justify-center tw-gap-1">
                    <div>{t("Trades")}</div>
                    <img
                      className="tw-h-3 tw-w-3 sm:tw-h-4 sm:tw-w-4 lg:tw-h-5 lg:tw-w-5"
                      src="/svg/arrow-down-up.svg"
                      alt="arrow-down-up"
                    />
                  </div>
                </TableCell>
                <TableCell sx={{ padding: { xs: 1 } }}>
                  <div className="tw-flex tw-items-center tw-justify-center tw-gap-1">
                    <div>{t("Win")}</div>
                    <img
                      className="tw-h-3 tw-w-3 sm:tw-h-4 sm:tw-w-4 lg:tw-h-5 lg:tw-w-5"
                      src="/svg/arrow-down-up.svg"
                      alt="arrow-down-up"
                    />
                  </div>
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap", padding: { xs: 1 } }}>
                  <div className="tw-flex tw-items-center tw-justify-center tw-gap-1">
                    <div>{t("Win ratio")}</div>
                    <img
                      className="tw-h-3 tw-w-3 sm:tw-h-4 sm:tw-w-4 lg:tw-h-5 lg:tw-w-5"
                      src="/svg/arrow-down-up.svg"
                      alt="arrow-down-up"
                    />
                  </div>
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap", padding: { xs: 1 } }}>
                  <div className="tw-flex tw-items-center tw-justify-center tw-gap-1 tw-uppercase">
                    <div>{t("Prize (tickets)")}</div>
                    <img
                      className="tw-h-3 tw-w-3 sm:tw-h-4 sm:tw-w-4 lg:tw-h-5 lg:tw-w-5"
                      src="/svg/arrow-down-up.svg"
                      alt="arrow-down-up"
                    />
                  </div>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leaderboardData.map((row) => (
                <TableRow
                  key={row.id}
                  sx={{
                    background: changeColorRow(row.id),
                    borderBottom: "7px solid #0C0D13",
                  }}
                >
                  <TableCell sx={{ padding: { xs: 1 } }}>{row.id}</TableCell>
                  <TableCell sx={{ padding: { xs: 1 } }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                      }}
                    >
                      <img
                        src="/svg/leaderboard/avatar.svg"
                        alt="Avatar"
                        className="tier_avatar"
                      />
                      <div className="player-name">{row.name}</div>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ padding: { xs: 1 } }}>{row.trade}</TableCell>
                  <TableCell sx={{ padding: { xs: 1 } }}>
                    {row.trade_win}
                  </TableCell>
                  <TableCell
                    className="win_ratio"
                    sx={{
                      padding: { xs: 1 },
                    }}
                  >
                    <div
                      className={`tw-text-${row.win_ratio >= 50 ? "green" : "red"}`}
                    >
                      {row.win_ratio}%
                    </div>
                  </TableCell>
                  <TableCell sx={{ padding: { xs: 1 } }}>
                    {row.profit}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
}

export default TopHighRoller;
