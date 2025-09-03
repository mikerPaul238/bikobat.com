import { ReactNode } from "react";
import AppIcon from "@components/app-icon";
import clsx from "clsx";

interface Props {
  rank: string;
  size: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  color?: string;
}

function RankBadge(props: Props) {
  const { rank, size, className, leftIcon, rightIcon, color = "white" } = props;

  return (
    <section
      className={clsx(
        `tw-flex tw-h-full tw-w-max tw-items-center tw-justify-center tw-gap-1 tw-text-${color}`,
        className,
      )}
    >
      {leftIcon}
      <AppIcon
        width={`${size}em`}
        height={`${size}em`}
        className={`tw-text-${color}`}
        src={`/svg/icons/${rank}.svg#id`}
      />
      {rightIcon}
    </section>
  );
}

export default RankBadge;
