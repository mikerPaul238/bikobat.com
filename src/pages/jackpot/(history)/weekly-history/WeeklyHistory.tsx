import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import AppIcon from "@components/app-icon";
import RankBadge from "@components/rank-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import formatCurrency from "@utils/formatCurrency";
import axios from "axios";

import Header from "../../header";

import "../JackpotHistory.css";

interface UserData {
  id: number;
  date: string;
  name: string;
  place: string;
  prize: number;
}

function WeeklyHistory(): JSX.Element {
  const [listData, setListData] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
  const apiUrl: string = import.meta.env.VITE_BO_API_URL;

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${apiUrl}/api/v1/jackpot/history?type=2`,
      );
      if (response.data.code == 200) {
        setListData(response?.data?.data);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
  };
  return (
    <div className="tw-min-h-[100vh] tw-bg-black">
      <Header
        backLink="/jackpot/weekly-winners"
        className="tw-bg-bg-2 tw-pb-[1.125em]"
        title={t("Weekly Winners History")}
      />

      <div className="table-responsive tw-mt-8">
        <TableContainer>
          <Table className="table spanning" aria-label="spanning table">
            <TableHead>
              <TableRow>
                <TableCell colSpan={1} className="!tw-py-[0.5em] tw-uppercase">
                  {t("Date")}
                </TableCell>
                <TableCell className="!tw-py-[0.5em] !tw-text-start tw-uppercase">
                  {t("Winner")}
                </TableCell>
                <TableCell className="!tw-py-[0.5em] tw-uppercase">
                  {t("Place")}
                </TableCell>
                <TableCell className="!tw-py-[0.5em] tw-uppercase">
                  {t("Prize")}
                </TableCell>
              </TableRow>
            </TableHead>

            {isLoading ? (
              <p>{t("Loading...")}</p>
            ) : (
              <TableBody>
                {listData?.results?.map((item: any, index: any) => {
                  const itemAddress = item.walletAddress;
                  const trimmeStrings = `${itemAddress.substring(0, 5)}...${itemAddress.substring(itemAddress.length - 4)}`;
                  return (
                    // <h1>kadksadksa</h1>
                    <TableRow key={item.id}>
                      <TableCell className="!tw-p-[0.5em]">21/2/2023</TableCell>
                      <TableCell className="!tw-p-[0.5em]">
                        <div className="tw-flex tw-items-center tw-gap-2">
                          <img
                            src="/svg/jackpot/user-avatar.svg"
                            width={44}
                            height={44}
                            alt="bikobat"
                            className="tw-aspect-square tw-h-full tw-max-h-[2.5em] tw-w-full tw-max-w-[2.5em] tw-object-contain"
                          />
                          <span>{trimmeStrings}</span>
                        </div>
                      </TableCell>
                      <TableCell className="!tw-p-3">
                        <div className="progressing  tw-flex tw-w-full tw-justify-center">
                          <RankBadge
                            rank={item.no}
                            size="0.8"
                            color="yellow"
                            leftIcon={
                              <AppIcon
                                width="1.75em"
                                height="1.75em"
                                className="badge-left_icon"
                                src="/svg/icons/wheet.svg#id"
                              />
                            }
                            rightIcon={
                              <AppIcon
                                width="1.75em"
                                height="1.75em"
                                className="badge-right_icon"
                                src="/svg/icons/wheet.svg#id"
                              />
                            }
                          />
                        </div>
                      </TableCell>
                      <TableCell className="!tw-p-3">
                        {formatCurrency(item.benefit)}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            )}
          </Table>
        </TableContainer>
      </div>
    </div>
  );
}

export default WeeklyHistory;
