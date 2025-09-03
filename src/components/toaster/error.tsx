import { useTranslation } from "react-i18next";

import "react-toastify/dist/ReactToastify.css";

interface Props {
  title?: string;
  message: string;
}

function ErrorToaster(props: Props) {
  const { title, message } = props;
  const { t } = useTranslation();

  return (
    <div className="tw-relative tw-space-y-2 tw-rounded-[20px] tw-border tw-border-solid tw-border-[#EF3B51] tw-bg-[#73202A] tw-p-3">
      <div className="tw-flex tw-items-center tw-gap-2">
        <img src="/svg/error.svg" alt="" className="tw-h-5 tw-w-5" />

        <span className="tw-text-[14px] tw-font-bold tw-text-white">
          {title || t("Error")}
        </span>
      </div>

      <div className="tw-text-left tw-text-[14px] tw-text-white">{message}</div>
    </div>
  );
}

export default ErrorToaster;
