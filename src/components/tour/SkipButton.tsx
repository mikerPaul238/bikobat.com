import { useTranslation } from "react-i18next";

export default function SkipButton({ className }: { className: string }) {
  const { t } = useTranslation();

  return (
    <button type="button" className={className}>
      {t("Skip")}
    </button>
  );
}
