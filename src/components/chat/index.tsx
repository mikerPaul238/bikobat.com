import { useTranslation } from "react-i18next";
import AppIcon from "@components/app-icon";
import randomId from "@utils/random-id";
import renderWalletAddress from "@utils/render-wallet-address";
import clsx from "clsx";
import {
  chatModalStoreActions,
  useChatModalStore,
} from "store/use-modal-store";
import { useAccount } from "wagmi";

const FAKE_ARRAY = Array.from({ length: 4 }).map(() => randomId());

interface Props {
  className?: string;
}

function Chat(props: Props) {
  const { className } = props;

  const { t } = useTranslation();

  const account = useAccount();

  const isOpenedChat = useChatModalStore((state) => state.isOpened);

  const handleSendMessage = (e: any) => {
    e.preventDefault();
  };

  return (
    <div
      className={clsx(
        isOpenedChat
          ? "tw-visible tw-ml-4 tw-w-[236px] tw-min-w-[236px] tw-p-3 tw-opacity-100"
          : "tw-invisible tw-w-0 tw-min-w-0 tw-opacity-0",
        "tw-relative tw-flex tw-flex-col tw-rounded-[30px] tw-bg-bg-2 tw-shadow-drop-shadow tw-duration-300",
        className,
      )}
    >
      <div className="tw-relative tw-mb-5 tw-text-center">
        <span className="tw-text-20 tw-text-white">{t("Chat")}</span>

        {isOpenedChat && (
          <button
            className={clsx(
              "flex tw-absolute tw-right-2 tw-top-0 tw-bg-transparent hover:tw-opacity-60",
            )}
            onClick={chatModalStoreActions.onClose}
            type="button"
            aria-label="Cancel"
          >
            <AppIcon
              src="/svg/circel-cancel.svg#id"
              className="tw-h-[28px] tw-w-[28px] tw-text-[#F4D56F]"
              width="28"
              height="28"
              viewBox="0 0 28 28"
            />
          </button>
        )}
      </div>

      <div className="tw-flex-1 tw-space-y-2 tw-overflow-y-auto">
        {account.isConnected &&
          FAKE_ARRAY.map((item) => (
            <div key={item}>
              <div className="tw-mb-[5px] tw-flex tw-items-center tw-gap-[5px]">
                <img
                  src="/svg/header/UserAvatar.svg"
                  alt={item}
                  className="tw-aspect-square tw-h-[18px] tw-w-[18px]"
                />

                <span className="tw-mr-auto tw-text-12 tw-text-white tw-opacity-70">
                  {renderWalletAddress(item)}
                </span>

                <span className="tw-text-[10px] tw-text-white tw-opacity-40">
                  04:04 PM
                </span>
              </div>

              <div className="tw-rounded-[11px] tw-bg-[#1F2028] tw-px-[10px] tw-py-[6px] tw-text-left tw-text-[11px]/[1.5] tw-text-white">
                What’s the difference between staking coin or vesting for
                coinvwhat app is this
              </div>
            </div>
          ))}
      </div>

      <form className="tw-space-y-2 tw-pt-3">
        <div className="tw-relative tw-flex">
          <input
            type="text"
            placeholder="Send message"
            className="tw-min-h-8 tw-flex-1 tw-rounded-[10px] tw-border tw-border-solid tw-border-[#444459] tw-bg-transparent tw-px-3 tw-pr-8 tw-text-[13px] tw-font-semibold tw-text-white placeholder:tw-text-white placeholder:tw-opacity-50"
          />

          {isOpenedChat && (
            <button
              className="tw-absolute tw-right-0 tw-top-0 tw-flex tw-h-8 tw-w-8 tw-items-center tw-justify-center tw-bg-transparent"
              type="submit"
              aria-label="Send"
              onClick={handleSendMessage}
            >
              <img src="/svg/send-msg.svg" alt="" className="tw-h-4 tw-w-4" />
            </button>
          )}
        </div>

        <div className="tw-ml-4 tw-flex tw-items-center tw-gap-2">
          <div className="tw-h-2 tw-w-2 tw-rounded-full tw-bg-lime-500" />

          <div className="tw-text-[10px] tw-text-[#7C7C7C]">
            {t("ONLINE")}: <span className="tw-text-white">25</span>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Chat;
