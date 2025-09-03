import { useTranslation } from "react-i18next";
import Subheader from "@components/sub-header/Subheader";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

function TradeHistory(): JSX.Element {
  const { t } = useTranslation();

  return (
    <div>
      <Subheader
        title={t("Trade history")}
        showButton
        buttonTitle={t("Refresh New Blockchain Data")}
      />
      <div className="table-responsive tw-mt-5">
        <TableContainer component={Paper}>
          <Table className="table">
            <TableHead sx={{ borderBottom: "10px solid #0C0D13" }}>
              <TableRow>
                <TableCell sx={{ padding: { xs: 1 } }}>{t("ID")}</TableCell>
                <TableCell sx={{ padding: { xs: 1 } }}>
                  <div className="tw-flex tw-items-center tw-justify-center tw-gap-1">
                    <div>{t("Date")}</div>
                    <img
                      className="tw-h-3 tw-w-3 sm:tw-h-4 sm:tw-w-4 lg:tw-h-5 lg:tw-w-5"
                      src="/svg/arrow-down-up.svg"
                      alt="arrow-down-up"
                    />
                  </div>
                </TableCell>
                <TableCell sx={{ padding: { xs: 1 } }}>
                  <div className="tw-flex tw-items-center tw-justify-center tw-gap-1">
                    <div>{t("Pool")}</div>
                    <img
                      className="tw-h-3 tw-w-3 sm:tw-h-4 sm:tw-w-4 lg:tw-h-5 lg:tw-w-5"
                      src="/svg/arrow-down-up.svg"
                      alt="arrow-down-up"
                    />
                  </div>
                </TableCell>
                <TableCell sx={{ padding: { xs: 1 } }}>
                  <div className="tw-flex tw-items-center tw-justify-center tw-gap-1">
                    <div>{t("Invesment")}</div>
                    <img
                      className="tw-h-3 tw-w-3 sm:tw-h-4 sm:tw-w-4 lg:tw-h-5 lg:tw-w-5"
                      src="/svg/arrow-down-up.svg"
                      alt="arrow-down-up"
                    />
                  </div>
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap", padding: { xs: 1 } }}>
                  <div className="tw-flex tw-items-center tw-justify-center tw-gap-1">
                    <div>{t("Status")}</div>
                    <img
                      className="tw-h-3 tw-w-3 sm:tw-h-4 sm:tw-w-4 lg:tw-h-5 lg:tw-w-5"
                      src="/svg/arrow-down-up.svg"
                      alt="arrow-down-up"
                    />
                  </div>
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap", padding: { xs: 1 } }}>
                  {t("Trade/win hash")}
                </TableCell>
              </TableRow>
            </TableHead>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
}

export default TradeHistory;
