/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext, AppContextType } from "@contexts/AppContext";
import { Box, Container } from "@mui/material";

interface Subheader {
  title: string;
  buttonTitle?: string;
  showButton: boolean;
  actionButton?: () => void;
}

function SubHeader({
  title,
  buttonTitle,
  showButton = true,
  actionButton,
}: Readonly<Subheader>) {
  const appContext: AppContextType | undefined = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <div className="header">
      <Container
        className="header-container"
        maxWidth="xxl"
        sx={{
          height: "4.8em",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box className="tw-w-1/3">
          <Box className="tw-flex tw-items-center tw-justify-start tw-gap-3">
            <img
              src="/svg/sub-header/back-button.svg"
              alt="back-button"
              className="tw-ml-2 tw-h-5 tw-w-5 tw-cursor-pointer hover:tw-opacity-60 md:tw-h-10 md:tw-w-10"
              onClick={() => navigate("/")}
            />
            {showButton && (
              <img
                src="/svg/sub-header/Q&A-button.svg"
                alt="Q&A"
                width={54}
                height={54}
                className="tw-hidden tw-cursor-pointer hover:tw-opacity-60 md:tw-block"
                onClick={() => navigate("/faq")}
              />
            )}
          </Box>
        </Box>
        <Box className="tw-w-1/3">
          <div className="tw-h-58 tw-whitespace-nowrap tw-text-lg  tw-font-bold tw-uppercase tw-text-green lg:tw-text-5xl">
            {title}
          </div>
        </Box>
        <Box className="tw-w-1/3">
          <Box className="tw-flex tw-justify-end tw-gap-3 ">
            {showButton && (
              <button
                className="tw-hidden tw-rounded-lg tw-bg-green tw-px-4 tw-text-lg tw-font-bold tw-uppercase tw-text-black tw-shadow-drop-shadow hover:tw-opacity-60 md:tw-block"
                type="button"
                onClick={actionButton}
              >
                {buttonTitle}
              </button>
            )}
            <button
              className="header-menu tw-mr-2"
              onClick={() => appContext?.setShowSidemenu({ right: true })}
              type="button"
              aria-label="Menu"
            >
              <img src="/svg/header/MenuButtonImage.svg" alt="MenuButton" />
            </button>
          </Box>
        </Box>
      </Container>
    </div>
  );
}

export default SubHeader;
