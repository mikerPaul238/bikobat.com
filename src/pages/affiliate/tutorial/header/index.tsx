import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

interface Props {
  count: number;
}

export default function AffiliateHeader(props: Props) {
  const { t } = useTranslation();
  const { count } = props;

  const onRenderHeaderLogoLink = useMemo(() => {
    switch (count) {
      case 1: {
        return {
          img: "/svg/step_coin_1.png",
          label: t("MULTI-LEVEL AFFILIATE PROGRAM"),
        };
      }

      case 2: {
        return {
          img: "/svg/step_coin_2.png",
          label: t("CONNECT YOUR WALLET!"),
        };
      }

      case 3: {
        return {
          img: "/svg/step_coin_3.png",
          label: t("CREATE AFFILIATE LINK"),
        };
      }

      default: {
        return { img: "", label: "" };
      }
    }
  }, [count, t]);

  return (
    <header className="tw-flex tw-w-full tw-items-center tw-p-3 sm:tw-min-h-[9.25rem] sm:tw-p-6">
      <div className="sm:text-left tw-flex-1">
        <img
          src={onRenderHeaderLogoLink.img}
          alt="Step 1"
          className="tw-max-h-[2rem] tw-max-w-[2rem] sm:tw-max-h-[6.25rem] sm:tw-min-w-[6.5625rem]"
        />
      </div>

      <span className="tw-text-[1rem] tw-font-bold tw-text-[#8AD603] sm:tw-text-[4rem]">
        {onRenderHeaderLogoLink.label}
      </span>

      <div className="tw-flex-1 sm:tw-text-right">
        <Link
          to="/affiliate/dashboard"
          className="tw-duration-300 hover:tw-opacity-75"
        >
          <img
            src="/svg/affiliate-close.svg"
            alt=""
            className="tw-max-h-10 tw-max-w-10"
            width={40}
            height={40}
          />
        </Link>
      </div>
    </header>
  );
}
