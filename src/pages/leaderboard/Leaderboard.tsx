import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "@components/header/Header";
import { Box } from "@mui/material";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import axios from "axios";

import "./Leaderboard.css";

interface LeaderboardData {
  id: number;
  name: string;
  trade: number;
  trade_win: number;
  win_ratio: number;
  profit: number;
}

function Leaderboard(): JSX.Element {
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardData[]>([]);
  const { t } = useTranslation();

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

  const changeColorRow = (id: number) => {
    if (id <= 5) {
      return `linear-gradient(to right, #18191F ${100 - id * 10}%, #0C0D13 ${
        id * 10
      }%)`;
    }
    if (id > 5 && id <= 10) {
      return `linear-gradient(to left, #0C0D13 ${id * 10}%, #18191F ${
        100 - id * 10
      }%)`;
    }
    return "#0C0D13";
  };

  return (
    <div>
      <Header />
      <div className="leaderboard">{t("Leaderboard")}</div>
      <div className="table-responsive">
        <TableContainer component={Paper}>
          <Table className="table">
            <TableHead sx={{ borderBottom: "10px solid #0C0D13" }}>
              <TableRow>
                <TableCell sx={{ padding: { xs: 1 } }}>#</TableCell>
                <TableCell sx={{ padding: { xs: 1 } }}>
                  {t("Players")}
                </TableCell>
                <TableCell sx={{ padding: { xs: 1 } }}>{t("Trades")}</TableCell>
                <TableCell sx={{ padding: { xs: 1 } }}>{t("Tier")}</TableCell>
                <TableCell sx={{ whiteSpace: "nowrap", padding: { xs: 1 } }}>
                  {t("Trade win")}
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap", padding: { xs: 1 } }}>
                  {t("Win ratio")}
                </TableCell>
                <TableCell sx={{ padding: { xs: 1 } }}>{t("Profit")}</TableCell>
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
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <img
                        src="/svg/leaderboard/tier.svg"
                        alt="Tier"
                        className="tier_image"
                      />
                    </Box>
                  </TableCell>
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

export default Leaderboard;
