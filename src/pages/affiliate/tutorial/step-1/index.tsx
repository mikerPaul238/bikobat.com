import { useTranslation } from "react-i18next";
import useSimpleMediaQuery from "@utils/queryMedia";

export default function StepOne() {
  const { t } = useTranslation();
  const { isMobile } = useSimpleMediaQuery();

  return (
    <>
      <div className="tw-mb-[10rem] tw-mt-[3.3125rem] tw-flex tw-max-h-[15.75rem] tw-w-full tw-max-w-[75rem] tw-flex-col tw-items-center sm:tw-mb-[4.8125rem] sm:tw-flex-row sm:tw-justify-between">
        <div className="tw-flex tw-flex-col tw-items-center tw-gap-[0.625rem]">
          <img
            src="/svg/affiliate/one_person.png"
            alt="You"
            className="tw-max-h-[3rem] tw-max-w-[3rem] sm:tw-max-h-[8.25rem] sm:tw-max-w-[9.375rem]"
          />

          <span className="tw-text-[1.5rem] tw-text-white sm:tw-text-[2.5rem]/[3rem]">
            {t("You")}
          </span>
        </div>
        <img
          src={`/svg/affiliate/${isMobile ? "down_arrow" : "thick_arrow"}.png`}
          alt="Next"
          className="tw-mt-2 tw-max-h-[2.5rem] tw-max-w-[2.5rem] sm:tw-max-h-[4.5rem] sm:tw-max-w-[4rem]"
        />

        <div className="tw-flex tw-flex-row tw-items-center tw-gap-[0.625rem] sm:tw-flex-col">
          <img
            src="/svg/affiliate/group_tier_1.png"
            alt="You"
            className="tw-max-h-[3.25rem] tw-max-w-[5rem] sm:tw-order-1 sm:tw-max-h-[5.25rem] sm:tw-max-w-[9.125rem]"
          />

          <span className="tw-order-3 tw-text-[2.5rem]/[3rem] tw-font-bold tw-text-[#8AD603] sm:tw-order-2 sm:tw-text-[6.25rem]/[7.5rem]">
            20%
          </span>

          <span className="tw-text-[2.5rem]/[3rem] tw-text-white sm:tw-order-3">
            {t("Tier")} 01
          </span>
        </div>

        <img
          src={`/svg/affiliate/${isMobile ? "down_arrow" : "thick_arrow"}.png`}
          alt="Next"
          className="tw-mt-2 tw-max-h-[2.5rem] tw-max-w-[2.5rem] sm:tw-max-h-[4.5rem] sm:tw-max-w-[4rem]"
        />

        <div className="tw-flex tw-flex-row tw-items-center tw-gap-[0.625rem] sm:tw-flex-col">
          <img
            src="/svg/affiliate/group_tier_2.png"
            alt="You"
            className="tw-max-h-[3.25rem] tw-max-w-[5rem] sm:tw-order-1 sm:tw-max-h-[5.25rem] sm:tw-max-w-[9.125rem]"
          />

          <span className="tw-order-3 tw-text-[2.5rem]/[3rem] tw-font-bold tw-text-[#8AD603] sm:tw-order-2 sm:tw-text-[6.25rem]/[7.5rem]">
            10%
          </span>

          <span className="tw-text-[2.5rem]/[3rem] tw-text-white sm:tw-order-3">
            {t("Tier")} 02
          </span>
        </div>

        <img
          src={`/svg/affiliate/${isMobile ? "down_arrow" : "thick_arrow"}.png`}
          alt="Next"
          className="tw-mt-2 tw-max-h-[2.5rem] tw-max-w-[2.5rem] sm:tw-max-h-[4.5rem] sm:tw-max-w-[4rem]"
        />

        <div className="tw-flex tw-flex-row tw-items-center tw-gap-[0.625rem] sm:tw-flex-col">
          <img
            src="/svg/affiliate/group_tier_3.png"
            alt="You"
            className="tw-max-h-[3.25rem] tw-max-w-[5rem] sm:tw-order-1 sm:tw-max-h-[5.25rem] sm:tw-max-w-[9.125rem]"
          />

          <span className="tw-order-3 tw-text-[2.5rem]/[3rem] tw-font-bold tw-text-[#8AD603] sm:tw-order-2 sm:tw-text-[6.25rem]/[7.5rem]">
            50%
          </span>

          <span className="tw-text-[2.5rem]/[3rem] tw-text-white sm:tw-order-3">
            {t("Tier")} 03
          </span>
        </div>
      </div>

      <div className="tw-text-[1.2rem]/[1.4rem] tw-text-white sm:tw-mb-[2.9375rem] sm:tw-max-w-[66.6875rem] sm:tw-whitespace-pre sm:tw-text-[2rem]/[2.4rem]">
        {t(
          "Join Our Multi-Level Affiliate Program and Make Daily Passive Income.",
        )}
        {"\n"}
        {t(
          "Send links to your friends and get daily commissions straight to your wallet",
        )}
        .{"\n"} {t("Your profit is Part of Your Friends Paid earnings fees.")}
      </div>
    </>
  );
}
