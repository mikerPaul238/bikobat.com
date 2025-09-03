import React from "react";
import { useTranslation } from "react-i18next";

import ContentTour from "./ContentTour";
import ModalDisclaimer from "./ModalDisclaimer";

export default function Step7() {
  const { t } = useTranslation();

  return (
    <ContentTour title={t("Disclaimer")}>
      <ModalDisclaimer />
    </ContentTour>
  );
}
