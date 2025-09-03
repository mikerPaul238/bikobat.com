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

import "./Deposit.css";

interface Asset {
  value: string;
  label: string;
  imageUrl: string;
}

interface DepositModalProps {
  onClose: () => void;
}

function DepositModal({ onClose }: DepositModalProps) {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<string>("");
  const { t } = useTranslation();

  const handleModalClose = (event: React.MouseEvent) => {
    event.stopPropagation();
    onClose();
  };

  useEffect(() => {
    // Replace this with your actual backend API call to fetch asset data
    // Example data structure returned from the backend:
    const backendData: Asset[] = [
      {
        value: "usdt",
        label: "USDT",
        imageUrl: "/svg/wallet/deposit/USDT.svg", // Import the image from the 'USDT' variable
      },
      // Add more assets
    ];
    setAssets(backendData);
  }, []);

  const handleAssetChange = (event: SelectChangeEvent<string>) => {
    setSelectedAsset(event.target.value);
  };

  return (
    <Box>
      <Modal open onClose={onClose}>
        <Box
          className="deposit-container"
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
            <Box className="title-deposit">{t("Deposit")}</Box>

            <Box
              sx={{
                marginBottom: "1em",
                fontSize: "14px",
              }}
            >
              {t("Chosse asset to top up")}
            </Box>

            <FormControl fullWidth className="asset-list">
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
                      src={asset.imageUrl}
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
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1em",
                fontSize: "14px",
              }}
            >
              <div> {t("Amount")}</div>
              <div>{t("Available")}: 1,200 USDT</div>
            </div>
          </div>

          <TextField
            fullWidth
            className="amount-detail"
            placeholder="100"
            InputProps={{
              style: {
                color: "white",
                borderRadius: "12px",
                marginBottom: "1em",
                border: "0.1em solid #444459",
              },
            }}
          />

          <Button
            className="deposit"
            sx={{
              fontWeight: "bold",
              textTransform: "capitalize",
              color: "white",
              borderColor: "#444459",
              borderRadius: "12px",
              marginBottom: "0.5em",
              padding: "0.8em",
            }}
          >
            {t("Deposit")}
          </Button>
        </Box>
      </Modal>
    </Box>
  );
}

export default DepositModal;
