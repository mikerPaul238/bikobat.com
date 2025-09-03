import React from "react";
import ReactDOM from "react-dom/client";
import { I18nextProvider } from "react-i18next";
import { Web3Provider } from "@components/web3-provider/Web3Provider";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import i18n from "@utils/i18n";

import { AppProvider } from "./contexts/AppContext";
import App from "./App";

import "./index.css";

const mainTheme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 480,
      md: 960,
      lg: 1280,
      xl: 1920,
    },
  },
});

const rootElement = document.getElementById("root");
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <I18nextProvider i18n={i18n}>
        <ThemeProvider theme={mainTheme}>
          <Web3Provider>
            <AppProvider>
              <App />
            </AppProvider>
          </Web3Provider>
        </ThemeProvider>
      </I18nextProvider>
    </React.StrictMode>,
  );
}
