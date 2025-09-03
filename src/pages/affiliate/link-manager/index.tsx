/* eslint-disable jsx-a11y/control-has-associated-label */
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import AppIcon from "@components/app-icon";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import formatCurrency from "@utils/formatCurrency";
import randomId from "@utils/random-id";

import Header from "../header";

import "../Affiliate.css";

interface HeadCell {
  id: string;
  label: string;
  colspan?: number;
}

function createData(
  id: string,
  dateCreated: string,
  name: string,
  link: string,
  friendsRegistered: number,
  earnToday: number,
  earningsTotal: number,
) {
  return {
    id,
    dateCreated,
    name,
    link,
    friendsRegistered,
    earnToday,
    earningsTotal,
  };
}

const headCells: HeadCell[] = [
  {
    id: "dateCreated",
    label: "date created",
    colspan: 1,
  },
  {
    id: "name",
    label: "name",
  },
  {
    id: "link",
    label: "link",
  },
  {
    id: "friendsRegistered",
    label: "friends registered",
  },
  {
    id: "earnToday",
    label: "earn today",
  },
  {
    id: "earningsTotal",
    label: "earning total",
  },
];

const data = [
  createData(randomId(), "11.06.24", "bikobat", "https://bikobat.com", 0, 0, 0),
  createData(randomId(), "11.06.24", "bikobat", "https://bikobat.com", 0, 0, 0),
  createData(
    randomId(),
    "11.06.24",
    "bikobat",
    "https://bikobat.com",
    0,
    10,
    0,
  ),
  createData(randomId(), "11.06.24", "bikobat", "https://bikobat.com", 0, 0, 0),
];

function AffiliateLinkManagerPage() {
  const { t } = useTranslation();
  return (
    <div className="tw-flex tw-min-h-[100dvh] tw-min-w-[100dvw] tw-flex-col">
      <Header title={t("REFERRAL PROGRAM LINK MANAGER")} />

      <div className="tw-flex tw-flex-1 tw-flex-col tw-gap-[.9375rem] tw-text-white">
        <h2 className="tw-text-16">0 {t("Links Created")}</h2>

        <TableContainer className="affiliate-table tw-min-h-11 tw-bg-bg-2">
          <Table aria-label="spanning table">
            <TableHead>
              <TableRow>
                {headCells.map((headCell) => (
                  <TableCell
                    key={headCell.id}
                    align="center"
                    className="!tw-text-11"
                    colSpan={headCell.colspan}
                    sortDirection="desc"
                  >
                    <TableSortLabel
                      sx={{
                        color: "white !important",
                        textTransform: "uppercase",
                      }}
                    >
                      {headCell.label}
                    </TableSortLabel>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row) => {
                return (
                  <TableRow key={row.id} className="tw-bg-bg-1">
                    <TableCell
                      align="center"
                      className="!tw-h-[4.7em] !tw-border-none !tw-text-11 !tw-text-yellow"
                      component="th"
                      scope="row"
                    >
                      {row.dateCreated}
                    </TableCell>
                    <TableCell
                      align="center"
                      className="!tw-h-[4.7em] !tw-border-none !tw-text-11 !tw-text-yellow"
                      component="th"
                      scope="row"
                    >
                      {row.name}
                    </TableCell>
                    <TableCell
                      align="center"
                      className="!tw-flex !tw-h-[4.7em] tw-items-center tw-gap-[0.6em] !tw-border-none !tw-text-start !tw-text-11 !tw-text-yellow"
                      component="th"
                      scope="row"
                    >
                      <div className="tw-w-max">{row.link}</div>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(row.link);
                        }}
                        className="tw-transition-opacity hover:tw-opacity-60"
                      >
                        <AppIcon
                          width={24}
                          hanging={24}
                          className="tw-h-[1.4em] tw-w-[1.4em] tw-text-yellow"
                          src="/svg/icons/copy-to-clipboard.svg#id"
                          viewBox="0 0 24 24"
                        />
                      </button>
                    </TableCell>
                    <TableCell
                      align="center"
                      className="!tw-h-[4.7em] !tw-border-none !tw-text-11 !tw-text-yellow"
                      component="th"
                      scope="row"
                    >
                      {row.friendsRegistered}
                    </TableCell>
                    <TableCell
                      align="center"
                      className="!tw-h-[4.7em] tw-gap-[1em] !tw-border-none !tw-text-11 !tw-text-green"
                      component="th"
                      scope="row"
                    >
                      <small className="currency-symbol">$</small>
                      {formatCurrency(row.earnToday, "en-US", 2)}
                    </TableCell>
                    <TableCell
                      align="center"
                      className="!tw-h-[4.7em] tw-gap-[1em] !tw-border-none !tw-text-11 !tw-text-green"
                      component="th"
                      scope="row"
                    >
                      <small className="currency-symbol">$</small>
                      {formatCurrency(row.earningsTotal, "en-US", 2)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </div>

      <div className="nav_bottom tw-flex tw-bg-bg-2 md:tw-hidden">
        <Link to="/" className="link-btn">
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

          <p className="link-btn_content tw-text-yellow">{t("LINK MANAGER")}</p>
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
            {t("Earning report")}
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
      </div>
    </div>
  );
}

export default AffiliateLinkManagerPage;
