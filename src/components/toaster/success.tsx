import { useTranslation } from "react-i18next";

import "react-toastify/dist/ReactToastify.css";

interface Props {
  title?: string;
  message?: string;
}

function SuccessToaster(props: Props) {
  const { title, message } = props;
  const { t } = useTranslation();

  return (
    <div className="tw-relative tw-space-y-2 tw-rounded-[20px] tw-border tw-border-solid tw-border-[#8AD603] tw-bg-[#3F5C0B] tw-p-3">
      <div className="tw-flex tw-items-center tw-gap-2">
        <img src="/svg/success.svg" alt="" className="tw-h-5 tw-w-5" />

        <span className="tw-text-[14px] tw-font-bold tw-text-white">
          {title || t("Success")}
        </span>
      </div>

      <div className="tw-text-left tw-text-[14px] tw-text-white">{message}</div>
    </div>
  );
}

export default SuccessToaster;
