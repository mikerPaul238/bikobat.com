import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Button,
  FormControl,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";

import "./Withdraw.css";

interface WithdrawModalProps {
  onClose: () => void;
}

interface Option {
  label: string;
  value: string;
  imageUrl: string;
}

function WithdrawModal({ onClose }: WithdrawModalProps) {
  const [selectedAsset, setSelectedAsset] = useState<string>("");
  const [assets, setAssets] = useState<Option[]>([]);
  const { t } = useTranslation();

  const handleModalClose = (event: React.MouseEvent) => {
    event.stopPropagation();
    onClose();
  };

  // Replace this with your actual backend API call to fetch asset data
  // Example data structure returned from the backend:
  const backendData: Option[] = [
    {
      value: "usdt",
      label: "USDT",
      imageUrl: "/svg/wallet/deposit/USDT.svg", // Import the image from the 'USDT' variable
    },
    // Add more assets
  ];

  useEffect(() => {
    setAssets(backendData);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAssetChange = (event: SelectChangeEvent<string>) => {
    setSelectedAsset(event.target.value);
  };

  return (
    <Box>
      <Modal open onClose={onClose}>
        <Box
          className="withdraw-container"
          sx={{
            position: "absolute",
            top: "50%",
            bgcolor: "#23232E",
            boxShadow: 24,
            color: "white",
            p: 3,
          }}
        >
          <Box
            className="close-button"
            onClick={handleModalClose}
            sx={{
              position: "absolute",
              top: "1em",
              right: "1em",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              src="/svg/wallet/CloseButton.svg"
              alt="CloseButton"
              className="closebutton-icon"
            />
          </Box>

          <div>
            <Box className="title-withdraw"> {t("Withdraw")} </Box>

            <Box
              sx={{
                marginBottom: "1em",
                fontSize: "14px",
              }}
            >
              {t("Chosse receiving asset")}
            </Box>
          </div>

          <FormControl fullWidth className="withdraw-asset">
            <Select
              value={selectedAsset}
              onChange={handleAssetChange}
              displayEmpty
              inputProps={{ "aria-label": "Choose asset" }}
              sx={{
                color: "white",
                borderRadius: "12px",
                borderColor: "#444459",
                border: "0.1em solid #444459",
              }}
            >
              <MenuItem value="" disabled>
                {t("Chosse asset")}
              </MenuItem>
              {assets.map((asset) => (
                <MenuItem key={asset.value} value={asset.value}>
                  <img
                    src="/svg/wallet/deposit/USDT.svg"
                    alt={asset.label}
                    style={{
                      marginRight: "0.5em",
                      width: "24px",
                      height: "24px",
                    }}
                  />
                  {asset.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "1em",
              }}
            >
              <div
                className="exchange-value"
                style={{
                  fontWeight: "bold",
                  fontSize: "12px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {t("Rate")}
                <img
                  src="/svg/wallet/Coin.svg"
                  alt="Coin"
                  style={{
                    marginLeft: "0.3em",
                    marginRight: "0.3em",
                    fontSize: "14px",
                  }}
                />
                1 COIN ={" "}
                <img
                  src="/svg/wallet/deposit/USDT.svg"
                  alt="USDT"
                  style={{
                    marginLeft: "0.3em",
                    marginRight: "0.3em",
                    fontSize: "14px",
                  }}
                />
                1 USDT
              </div>
            </div>
          </Box>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "1em",
              fontSize: "14px",
            }}
          >
            {t("Receiving wallet")}
          </div>

          <TextField
            fullWidth
            className="withdraw-address"
            placeholder="Paste BEP20 Wallet address"
            InputProps={{
              style: {
                color: "white",
                borderRadius: "12px",
                marginBottom: "0.5em",
                border: "0.1em solid #444459",
              },
            }}
          />

          <div
            className="amount-withdraw"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1em",
              marginTop: "1.5em",
              fontSize: "14px",
            }}
          >
            <div> {t("Amount withdraw")}</div>
            <div>
              {t("Available")}: 1,200
              <img
                src="/svg/wallet/Coin.svg"
                alt="Coin"
                style={{
                  marginLeft: "0.3em",
                  fontSize: "12px",
                  alignItems: "center",
                }}
              />
            </div>
          </div>

          <TextField
            fullWidth
            className="detail-withdraw"
            placeholder="1000"
            InputProps={{
              style: {
                color: "white",
                borderRadius: "12px",
                marginBottom: "0.5em",
                border: "0.1em solid #444459",
              },
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1em",
              fontSize: "14px",
              color: "#444459",
            }}
          >
            {t("Network fee")}: 1USDT
          </div>

          <Button
            className="withdraw"
            sx={{
              fontWeight: "bold",
              textTransform: "capitalize",
              color: "white",
              borderColor: "#444459",
              borderRadius: "12px",
              marginBottom: "0.5em",
              marginTop: "0.5",
              padding: "1em",
            }}
          >
            {t("Withdraw")}
          </Button>
        </Box>
      </Modal>
    </Box>
  );
}

export default WithdrawModal;
