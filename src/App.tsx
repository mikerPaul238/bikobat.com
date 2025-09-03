import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Sidemenu from "@components/side-menu/Sidemenu";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import AffiliateDashboardPage from "@pages/affiliate/dashboard";
import EarningReport from "@pages/affiliate/earning-report/EarningReport";
import AffiliateLeaderBoardPage from "@pages/affiliate/leaderboard";
import AffiliateLinkManagerPage from "@pages/affiliate/link-manager";
import AffiliateTutorialPage from "@pages/affiliate/tutorial";
import Contact from "@pages/contact/Contact";
import Faq from "@pages/faq/Faq";
import Home from "@pages/home/Home";
import MonthlyHistory from "@pages/jackpot/(history)/monthly-history/MonthlyHistory";
import WeeklyHistory from "@pages/jackpot/(history)/weekly-history/WeeklyHistory";
import MonthlyWinners from "@pages/jackpot/(winners)/monthly-winners/MonthlyWinners";
import WeeklyWinners from "@pages/jackpot/(winners)/weekly-winners/WeelyWinners";
import MonthlyJackpot from "@pages/jackpot/monthly/MonthlyJackpot";
import WeeklyJackpot from "@pages/jackpot/weekly/WeeklyJackpot";
import Leaderboard from "@pages/leaderboard/Leaderboard";
import PrivacyPolicy from "@pages/privacy-policy/PrivacyPolicy";
import TopHighRoller from "@pages/top-high-roller/TopHighRoller";
import TopRatio from "@pages/top-ratio/TopRatio";
import TradeHistory from "@pages/trade-history/TradeHistory";

import "./App.css";

function CloseButton({ closeToast }: any) {
  return (
    <button
      className="tw-absolute tw-right-4 tw-top-4  !tw-mt-0 tw-flex tw-bg-transparent"
      onClick={closeToast}
      aria-label="Close"
      type="button"
    >
      <img src="/svg/close.svg" alt="" className="tw-h-3 tw-w-3" />
    </button>
  );
}

const theme = createTheme({
  typography: {
    fontFamily: "Barlow, sans-serif",
  },
});
function App() {
  return (
    <div className="App">
      <Router>
        <ThemeProvider theme={theme}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/top-10-ratio" element={<TopRatio />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/trade-history" element={<TradeHistory />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/contact-us" element={<Contact />} />
            <Route
              path="/affiliate/dashboard"
              element={<AffiliateDashboardPage />}
            />
            <Route
              path="/affiliate/leaderboard"
              element={<AffiliateLeaderBoardPage />}
            />
            <Route
              path="/affiliate/link-manager"
              element={<AffiliateLinkManagerPage />}
            />
            <Route
              path="/affiliate/tutorial"
              element={<AffiliateTutorialPage />}
            />
            <Route
              path="/affiliate/earning-report"
              element={<EarningReport />}
            />
            <Route path="/jackpot/weekly" element={<WeeklyJackpot />} />
            <Route path="/jackpot/weekly-history" element={<WeeklyHistory />} />
            <Route path="/jackpot/monthly" element={<MonthlyJackpot />} />
            <Route
              path="/jackpot/monthly-history"
              element={<MonthlyHistory />}
            />
            <Route
              path="/jackpot/monthly-winners"
              element={<MonthlyWinners />}
            />
            <Route path="/jackpot/weekly-winners" element={<WeeklyWinners />} />
            <Route path="/top-10-high-roller" element={<TopHighRoller />} />
          </Routes>
          <Sidemenu />
        </ThemeProvider>
      </Router>

      <ToastContainer
        className="[&>div]:tw-bg-transparent [&>div]:tw-p-0 [&>div]:tw-shadow-none"
        autoClose={3000}
        closeButton={CloseButton}
        limit={5}
        hideProgressBar
        newestOnTop
      />
    </div>
  );
}

export default App;
