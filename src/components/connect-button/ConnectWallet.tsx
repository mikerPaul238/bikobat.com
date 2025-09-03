import { useTranslation } from "react-i18next";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function ConnectWallet() {
  const { t } = useTranslation();

  return (
    <ConnectButton.Custom>
      {({ openConnectModal, mounted }) => {
        return (
          <div
            {...(!mounted && {
              "aria-hidden": true,
              style: {
                opacity: 0,
                pointerEvents: "none",
                userSelect: "none",
              },
            })}
          >
            <button
              onClick={openConnectModal}
              type="button"
              className="tw-rounded-sm tw-bg-yellow tw-px-1 tw-py-1 tw-text-sm tw-transition-opacity hover:tw-opacity-60 hover:tw-opacity-70 lg:tw-rounded-2xl lg:tw-px-7 lg:tw-py-3 lg:tw-text-2xl"
            >
              {t("Connect wallet")}
            </button>
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
