import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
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
  tier01: number,
  tier02: number,
  tier03: number,
  totalAmount: number,
  status: boolean,
) {
  return {
    id,
    dateCreated,
    tier01,
    tier02,
    tier03,
    totalAmount,
    status,
  };
}

function EarningReport() {
  const { t } = useTranslation();
  const headCells: HeadCell[] = [
    {
      id: "date",
      label: t("Date"),
    },
    {
      id: "tier01",
      label: `${t("Tier")} 01`,
    },
    {
      id: "tier02",
      label: `${t("Tier")} 02`,
    },
    {
      id: "tier03",
      label: `${t("Tier")} 03`,
    },
    {
      id: "totalamount",
      label: t("Total Amount"),
    },
    {
      id: "status",
      label: t("Status"),
    },
  ];

  const data = [
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, false),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.24", 0, 0, 0, 0, true),
    createData(randomId(), "11.06.25", 0, 0, 0, 0, true),
  ];

  return (
    <div className="tw-flex tw-min-h-[100dvh] tw-min-w-[100dvw] tw-flex-col">
      <Header title={t("REFERRAL PROGRAM Earnings Report")} />

      <TableContainer className="affiliate-table tw-mb-[10em] tw-mt-[.9375rem] tw-bg-bg-2 md:tw-mb-0">
        <Table aria-label="spanning table">
          <TableHead>
            <TableRow>
              {headCells.map((headCell) => (
                <TableCell
                  key={headCell.id}
                  align="center"
                  className="!tw-text-11"
                  colSpan={headCell.colspan}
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
                    className="table-item !tw-text-yellow"
                    component="th"
                    scope="row"
                  >
                    {row.dateCreated}
                  </TableCell>
                  <TableCell
                    align="center"
                    className="table-item tw-gap-[1em] !tw-text-green"
                    component="th"
                    scope="row"
                  >
                    <small className="currency-symbol">$</small>
                    {formatCurrency(row.tier01, "en-US", 2)}
                  </TableCell>
                  <TableCell
                    align="center"
                    className="table-item tw-gap-[1em] !tw-text-green"
                    component="th"
                    scope="row"
                  >
                    <small className="currency-symbol">$</small>
                    {formatCurrency(row.tier02, "en-US", 2)}
                  </TableCell>
                  <TableCell
                    align="center"
                    className="table-item tw-gap-[1em] !tw-text-green"
                    component="th"
                    scope="row"
                  >
                    <small className="currency-symbol">$</small>
                    {formatCurrency(row.tier03, "en-US", 2)}
                  </TableCell>
                  <TableCell
                    align="center"
                    className="table-item tw-gap-[1em] !tw-text-green"
                    component="th"
                    scope="row"
                  >
                    <small className="currency-symbol">$</small>
                    {formatCurrency(row.totalAmount, "en-US", 2)}
                  </TableCell>
                  <TableCell
                    align="center"
                    className={`table-item tw-gap-[1em  ${row.status ? "!tw-text-yellow" : "!tw-text-red"}`}
                    component="th"
                    scope="row"
                  >
                    {row.status ? "Active" : "Disabled"}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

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

export default EarningReport;
