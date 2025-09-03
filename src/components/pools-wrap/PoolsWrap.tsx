import PoolSideDown from "@components/pool-side/PoolSideDown";
import PoolSideUp from "@components/pool-side/PoolSideUp";
import { Box } from "@mui/material";

import "./PoolsWrap.css";

function PoolsWrap() {
  return (
    <Box className="pools-wrap mobile">
      <PoolSideUp />
      <PoolSideDown />
    </Box>
  );
}

export default PoolsWrap;
