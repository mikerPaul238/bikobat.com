import { Dispatch, SetStateAction } from "react";
import { useTranslation } from "react-i18next";
import { SxProps } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { Theme } from "@mui/material/styles";
import clsx from "clsx";

import "./Dialog.css";

interface Props {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  sx?: SxProps<Theme>;
  className?: string;
  title: string;
  children?: JSX.Element;
}

export default function AlertDialog(props: Props) {
  const { open, setOpen, sx, className, title, children } = props;

  const handleClose = () => {
    setOpen(false);
  };

  const { t } = useTranslation();

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      PaperProps={{ sx: { borderRadius: "1.75em", background: "none" } }}
    >
      <DialogContent
        sx={sx}
        className={clsx("dialog-content tw-bg-bg-2", className)}
      >
        <div>
          <DialogTitle className="title tw-flex tw-justify-between !tw-p-0">
            {title}

            <button type="button" onClick={handleClose}>
              <img
                src="/svg/icons/Close.svg"
                width={28}
                height={28}
                className="!tw-text-white"
                alt="close"
              />
            </button>
          </DialogTitle>

          {children}
        </div>

        <Button
          variant="contained"
          onClick={handleClose}
          className="tw-min-h-12 tw-w-full !tw-bg-[#8AD603] tw-py-3 !tw-text-16 !tw-text-bg-1"
        >
          {t("Create Link")}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
