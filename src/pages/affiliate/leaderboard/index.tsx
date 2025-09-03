import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  MenuItem,
  Select,
  SelectChangeEvent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import formatCurrency from "@utils/formatCurrency";

import Header from "../header";

import "../Affiliate.css";

interface HeadCell {
  id: string;
  label: string;
  colspan?: number;
}

interface User {
  avatar: string;
  country: string;
  tokenId: string;
}

interface AffiUser {
  id: number;
  address: User;
  tier01: number;
  tier02: number;
  tier03: number;
  totalPaidAmount: number;
}

function AffiliateLeaderBoardPage() {
  const { t } = useTranslation();
  const menuItems = [
    t("Yesterday"),
    t("Today"),
    t("This Week"),
    t("This Month"),
    t("All Time"),
  ];

  const headCells: HeadCell[] = [
    {
      id: "#",
      label: "#",
    },
    {
      id: "address",
      label: t("Address"),
      colspan: 5,
    },
    {
      id: "tier01",
      label: t("Tier 01"),
      colspan: 5,
    },
    {
      id: "tier02",
      label: t("Tier 02"),
      colspan: 5,
    },
    {
      id: "tier03",
      label: t("Tier 03"),
      colspan: 5,
    },
    {
      id: "totalamount",
      label: t("Total Paid Amount"),
    },
  ];
  const [filterDate, setFilterDate] = useState<string[]>([menuItems[1]]);
  const [userList, setUserList] = useState<AffiUser[]>([]);

  const generateAffiUserData = (count: number) => {
    const data: AffiUser[] = [];

    for (let i = 0; i <= count; i += 1) {
      data.push({
        id: i,
        address: {
          avatar: "/svg/jackpot/user-avatar.svg",
          country: "/svg/flag/south-korea.png",
          tokenId: `0x73bAf6...0be5320F7`,
        },
        tier01: 36.9,
        tier02: 0.0,
        tier03: 0.0,
        totalPaidAmount: 42.51,
      });
    }

    return data;
  };

  useEffect(() => {
    if (userList.length === 0) {
      const initData = generateAffiUserData(10);
      setUserList(initData);
    }
  }, [userList]);

  const handleChange = (event: SelectChangeEvent<typeof filterDate>) => {
    const {
      target: { value },
    } = event;
    setFilterDate(typeof value === "string" ? value.split(",") : value);
  };

  return (
    <div className="tw-flex tw-min-h-[100dvh] tw-min-w-[100dvw] tw-flex-col">
      <Header
        title="AFFILIATE LEADERBOARD"
        titleLeft={
          <Link
            to="/affiliate/link-manager"
            className="title-action tw-bg-yellow tw-text-bg-1 tw-transition-opacity hover:tw-opacity-60"
          >
            Become an Affiliate
          </Link>
        }
        titleRight={
          <Select
            displayEmpty
            size="small"
            defaultValue={menuItems}
            value={filterDate}
            onChange={handleChange}
            className="title-action tw-bg-yellow tw-text-bg-1 tw-transition-opacity hover:tw-opacity-60"
            sx={{
              ".MuiOutlinedInput-notchedOutline": { border: 0 },
              ".css-11u53oe-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input":
                {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "start",
                },
              "&.MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline":
                {
                  border: 0,
                },
              "&.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                {
                  border: 0,
                },
              boxShadow: "none",
              textAlign: "start",
              fontSize: "0.45em",
              fontWeight: "bold",
              paddingLeft: "0.5em",
              minWidth: "10.2em !important",
            }}
          >
            {menuItems.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </Select>
        }
      />

      <TableContainer className="affiliate-table tw-mb-[10em] tw-mt-[6em] tw-bg-bg-2 md:tw-mb-0 md:tw-mt-[1.5em]">
        <Table aria-label="spanning table">
          <TableHead>
            <TableRow>
              {headCells.map((headCell) => (
                <TableCell
                  key={headCell.id}
                  align="center"
                  className="!tw-text-11 !tw-text-white"
                  colSpan={headCell.colspan}
                >
                  {headCell.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {userList.map((user) => {
              return (
                <TableRow key={user.id} className="tw-bg-bg-1">
                  <TableCell
                    align="center"
                    className="table-item !tw-text-yellow"
                    component="th"
                    scope="row"
                  >
                    {user.id + 1}
                  </TableCell>
                  <TableCell
                    align="center"
                    className="table-item !tw-text-yellow"
                    component="th"
                    scope="row"
                    colSpan={5}
                  >
                    <div className="tw-flex tw-items-center tw-justify-center tw-gap-8">
                      <div className="tw-relative tw-h-[3em] tw-w-[3em]">
                        <img
                          src={user.address.avatar}
                          width={72}
                          height={72}
                          alt="bikobat"
                          className="tw-aspect-square tw-h-full tw-w-full  tw-object-contain"
                        />

                        <img
                          src={user.address.country}
                          width={30}
                          height={30}
                          alt="bikobat"
                          className="tw-absolute -tw-right-[0.5em] -tw-top-[0.25em] tw-aspect-square tw-h-[1.5em] tw-w-[1.5em] tw-rounded-full tw-object-contain"
                        />
                      </div>

                      <span className="tw-text-blue-400">
                        {user.address.tokenId}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell
                    align="center"
                    className="table-item tw-gap-[1em] !tw-text-green"
                    component="th"
                    scope="row"
                    colSpan={5}
                  >
                    {formatCurrency(user.tier01, "en-US", 2)}
                  </TableCell>
                  <TableCell
                    align="center"
                    className="table-item tw-gap-[1em] !tw-text-green"
                    component="th"
                    scope="row"
                    colSpan={5}
                  >
                    {formatCurrency(user.tier02, "en-US", 2)}
                  </TableCell>
                  <TableCell
                    align="center"
                    className="table-item tw- gap-[1em] !tw-text-green"
                    component="th"
                    scope="row"
                    colSpan={5}
                  >
                    {formatCurrency(user.tier03, "en-US", 2)}
                  </TableCell>
                  <TableCell
                    align="center"
                    className="table-item tw-gap-[1em] !tw-text-yellow"
                    component="th"
                    scope="row"
                  >
                    {formatCurrency(user.totalPaidAmount, "en-US", 2)}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

export default AffiliateLeaderBoardPage;
