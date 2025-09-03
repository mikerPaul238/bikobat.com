import GraphArea from "@components/graph-area/GraphArea";
import InvestSelect from "@components/invest-select/InvestSelect";
import PoolsWrap from "@components/pools-wrap/PoolsWrap";
import Stats from "@components/stats/Stats";
import Timer from "@components/timer/Timer";
import { Box } from "@mui/material";
import useSimpleMediaQuery from "@utils/queryMedia";

import "./TradeCenter.css";

function TradeCenter() {
  const { isMobile } = useSimpleMediaQuery();
  return (
    <Box
      className="trade-center"
      sx={{
        width: { xs: "100%", sm: "60%" },
      }}
    >
      <Stats />
      <Timer />
      <GraphArea />
      <InvestSelect className="desktop" id={isMobile ? "" : "step-2"} />
      <PoolsWrap />
    </Box>
  );
}

export default TradeCenter;
