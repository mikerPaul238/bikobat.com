import { useTranslation } from "react-i18next";
import { Container, Divider } from "@mui/material";

import Header from "../header";

function AffiliateDashboardPage() {
  const { t } = useTranslation();

  return (
    <div className="tw-flex tw-min-h-[100dvh] tw-min-w-[100dvw] tw-flex-col">
      <Header title={t("REFERRAL PROGRAM DASHBOARD")} />

      <Container className="tw-p-[15px] tw-text-white">
        <div className="tw-flex tw-max-w-[1178px] tw-flex-col tw-gap-6">
          <div className="tw-grid tw-min-h-[215px] tw-gap-6 md:tw-grid-cols-2">
            <div className="tw-flex tw-flex-col tw-items-center tw-rounded-xl tw-bg-bg-2 tw-py-5">
              <img
                src="/svg/affiliate/coins-stack.svg"
                width={102}
                height={90}
                alt="coin stack"
              />
              <span className="tw-text-48 tw-text-green">0.000</span>
              <small className="tw-text-16/regular">{t("Earned Today")}</small>
            </div>

            <div className="tw-flex tw-flex-col tw-items-center tw-rounded-xl tw-bg-bg-2 tw-py-5">
              <img
                src="/svg/affiliate/earning-stats.svg"
                width={102}
                height={90}
                alt="coin stack"
              />
              <span className="tw-text-48 tw-text-green">0.000</span>
              <small className="tw-text-16/regular">
                {t("Total Earnings (Paid)")}
              </small>
            </div>
          </div>

          <div className="tw-grid tw-grid-cols-1 tw-gap-6 md:tw-grid-cols-2 lg:tw-grid-cols-3">
            <div className="tw-flex tw-min-h-[239px] tw-flex-col tw-items-center tw-gap-3 tw-rounded-xl tw-bg-bg-2 tw-py-5">
              <img
                src="/svg/affiliate/group-tier-1.svg"
                width={155.68}
                height={90}
                alt="group tier"
              />
              <small>{t("Friends Tier")} 01 (%)</small>
              <div className="tw-flex tw-min-h-[66px] tw-min-w-[234px] tw-justify-between">
                <div className="tw-flex tw-flex-col">
                  <span className="tw-text-36/regular tw-text-green">
                    0.000
                  </span>
                  <small className="tw-text-16/regular">{t("Today")}</small>
                </div>

                <Divider
                  orientation="vertical"
                  className="!tw-border-[#45464F]"
                />

                <div className="tw-flex tw-flex-col">
                  <span className="tw-text-36/regular tw-text-green">
                    0.000
                  </span>
                  <small className="tw-text-16/regular">
                    {t("Total")} ({t("Paid")})
                  </small>
                </div>
              </div>
            </div>

            <div className="tw-flex tw-min-h-[239px] tw-flex-col tw-items-center tw-gap-3 tw-rounded-xl tw-bg-bg-2 tw-py-5">
              <img
                src="/svg/affiliate/group-tier-2.svg"
                width={155.68}
                height={90}
                alt="group tier"
              />
              <small>{t("Friends Tier")} 02 (%)</small>
              <div className="tw-flex tw-min-h-[66px] tw-min-w-[234px] tw-justify-between">
                <div className="tw-flex tw-flex-col">
                  <span className="tw-text-36/regular tw-text-green">
                    0.000
                  </span>
                  <small className="tw-text-16/regular">{t("Today")}</small>
                </div>

                <Divider
                  orientation="vertical"
                  className="!tw-border-[#45464F]"
                />

                <div className="tw-flex tw-flex-col">
                  <span className="tw-text-36/regular tw-text-green">
                    0.000
                  </span>
                  <small className="tw-text-16/regular">
                    {t("Total")} ({t("Paid")})
                  </small>
                </div>
              </div>
            </div>

            <div className="tw-flex tw-min-h-[239px] tw-flex-col tw-items-center tw-gap-3 tw-rounded-xl tw-bg-bg-2 tw-py-5 md:tw-col-span-2 lg:tw-col-span-1">
              <img
                src="/svg/affiliate/group-tier-3.svg"
                width={155.68}
                height={90}
                alt="group tier"
              />
              <small>{t("Friends Tier")} 03 (%)</small>
              <div className="tw-flex tw-min-h-[66px] tw-min-w-[234px] tw-justify-between">
                <div className="tw-flex tw-flex-col">
                  <span className="tw-text-36/regular tw-text-green">
                    0.000
                  </span>
                  <small className="tw-text-16/regular">{t("Today")}</small>
                </div>

                <Divider
                  orientation="vertical"
                  className="!tw-border-[#45464F]"
                />

                <div className="tw-flex tw-flex-col">
                  <span className="tw-text-36/regular tw-text-green">
                    0.000
                  </span>
                  <small className="tw-text-16/regular">
                    {t("Total")} ({t("Paid")})
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default AffiliateDashboardPage;
