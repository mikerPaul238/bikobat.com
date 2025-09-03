import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext, AppContextType } from "@contexts/AppContext";
import clsx from "clsx";

import "./Header.css";

interface Props {
  title: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  bottom?: React.ReactNode;
  background?: string;
  className?: string;
  backLink?: string;
}

export default function Header(props: Props) {
  const { title, left, right, bottom, background, className, backLink } = props;
  const appContext: AppContextType | undefined = useContext(AppContext);

  return (
    <div
      className={clsx(
        `weekly-header tw-bg-[url('${background}')] tw-bg-cover tw-bg-center tw-bg-no-repeat`,
        className,
      )}
    >
      <div className="header-top">
        <div className="tw-flex tw-items-center tw-gap-[1em]">
          <Link to={backLink || "/"} className="back-btn tw-m-0">
            <img
              src="/svg/sub-header/back-button.svg"
              alt="back"
              width={40}
              height={40}
            />
          </Link>

          {left}
        </div>

        <div className="header-title tw-text-center tw-font-semibold tw-uppercase tw-text-green">
          {title}
        </div>

        <div className="tw-flex tw-items-center tw-gap-[1em]">
          {right}

          <button
            onClick={() => appContext?.setShowSidemenu({ right: true })}
            type="button"
            aria-label="Menu"
          >
            <div className="link-btn_img-box">
              <img
                src="/svg/sub-header/hamburger.svg"
                alt="back"
                width={54}
                height={54}
                className="tw-aspect-square tw-h-full tw-w-full tw-object-cover"
              />
            </div>
          </button>
        </div>
      </div>

      {bottom}
    </div>
  );
}
