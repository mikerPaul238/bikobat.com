import { useContext, useEffect, useState } from "react";
import { AppContext, AppContextType } from "@contexts/AppContext";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";

import "./InvestSelect.css";

function InvestSelect(props: any) {
  const { className, id } = props;
  const appContext: AppContextType | undefined = useContext(AppContext);

  const items = [5, 10, 25, 50, 100, 250, 500];
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

   const handleItemClick = (item: any) => {
     setSelectedItem(item);
     appContext?.setInvestment(item);
   };

  useEffect(() => {
    if (appContext?.status.name === "BET" && appContext?.status?.value > 10) {
      setSelectedItem(null);
      appContext?.setInvestment(0);
    }
  }, [appContext?.status.name]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Box className="invest-container" id={id}>
      <List className={`invest-select ${className}`}>
        {items.map((item) => (
          <ListItem key={item}>
            <button
              type="button"
              className={`invest_btn title-3 ${
                item === selectedItem ? "selected" : ""
              }`}
              onClick={() => {
                if (appContext?.status.name === "BET")
                  handleItemClick(item);
              }}
            >
              {item}
            </button>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default InvestSelect;
