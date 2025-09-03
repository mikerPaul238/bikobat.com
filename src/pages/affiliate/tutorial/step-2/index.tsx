import { useTranslation } from "react-i18next";

export default function StepTwo() {
  const { t } = useTranslation();
  return (
    <>
      <div className="tw-mb-[4.8125rem] tw-mt-[3.3125rem] tw-flex tw-w-full tw-max-w-[75rem] tw-items-center tw-justify-between">
        <img
          src="/svg/affiliate/crypto_wallet.png"
          alt="Connect affiliate link"
          width={267}
          height={267}
          className="tw-mx-auto tw-max-h-[16.6875rem] tw-max-w-[16.6875rem]"
        />
      </div>

      <div className="tw-text-[1.2rem]/[1.4rem] tw-text-white sm:tw-mb-[2.9375rem] sm:tw-max-w-[66.6875rem] sm:tw-whitespace-pre sm:tw-text-[2rem]/[2.4rem]">
        {t(
          "Your Wallet is Your Affiliate ID, All your Earnings will be transferred to this wallet on",
        )}
        {"\n"}{" "}
        {t(
          "daily basis, be aware that all earnings from your affiliate link created on this wallet",
        )}{" "}
        {"\n"}
        {t("address will be transferred only to this wallet.")}
      </div>
    </>
  );
}
