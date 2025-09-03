import clsx from "clsx";

interface Props extends React.SVGProps<SVGSVGElement> {
  src: string;
  className?: string;
}

function AppIcon(props: Props) {
  const { src, className = "", ...other } = props;

  return (
    <svg className={clsx("tw-duration-300", className)} {...other}>
      <use href={src} {...(other as any)} />
    </svg>
  );
}

export default AppIcon;
