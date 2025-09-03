import { t } from "i18next";

export default function StepThree() {
  return (
    <>
      <div className="tw-mb-[4.8125rem] tw-mt-[3.3125rem] tw-flex tw-w-full tw-max-w-[75rem] tw-items-center tw-justify-between">
        <img
          src="/svg/affiliate/user_connect.png"
          alt="Connect affiliate link"
          width={267}
          height={185}
          className="tw-mx-auto tw-max-h-[11.5625rem] tw-max-w-[16.6875rem]"
        />
      </div>

      <div className="tw-text-[1.2rem]/[1.4rem] tw-text-white sm:tw-mb-[2.9375rem] sm:tw-max-w-[66.6875rem] sm:tw-whitespace-pre sm:tw-text-[2rem]/[2.4rem]">
        {t(
          "Make sure you create different links to different social networks to maximize your",
        )}
        {"\n"}
        {t(
          "Optimization and don't forget to activate your social friend's attention to play the game",
        )}
        {"\n"}
        {t("on daily basis to maximize your daily earnings.")}
      </div>
    </>
  );
}
