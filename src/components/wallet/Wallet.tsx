import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";

import DepositModal from "../walletdeposit/Deposit";
import WithdrawModal from "../walletwithdraw/Withdraw";

import "./Wallet.css";

interface WalletProps {
  onClose: () => void;
}

function Wallet({ onClose }: WalletProps) {
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const { t } = useTranslation();

  const handleDeposit = () => {
    setIsDepositModalOpen(true);
    console.log("Deposit button clicked"); // eslint-disable-line no-console
  };

  const handleCloseDepositModal = () => {
    setIsDepositModalOpen(false);
  };

  const handleWithdraw = () => {
    setIsWithdrawModalOpen(true);
    console.log("Withdraw button clicked"); // eslint-disable-line no-console
  };

  const handleCloseWithdrawModal = () => {
    setIsWithdrawModalOpen(false);
  };

  const handleTransfer = () => {
    // Logic for transfer button
    console.log("Transfer button clicked"); // eslint-disable-line no-console
  };

  const handleHistory = () => {
    // Logic for history button
    console.log("History button clicked"); // eslint-disable-line no-console
  };

  return (
    <Box>
      <Modal open onClose={onClose}>
        <Box
          className="main-container"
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
            onClick={onClose}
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
            <Box
              className="title-wallet"
              sx={{
                fontWeight: "bold",
                height: "28px",
                display: "flex",
                alignItems: "center",
                marginBottom: "1em",
              }}
            >
              {t("Wallet")}
            </Box>

            <Box
              sx={{
                marginBottom: "1em",
                fontSize: "14px",
              }}
            >
              {t("View, deposit or withdraw token")}
            </Box>
            <Box
              sx={{
                border: "1px solid #444459",
                padding: "1em",
                borderRadius: "12px",
                marginBottom: "1em",
              }}
            >
              <div
                className="balance-title"
                style={{
                  marginBottom: "0.5em",
                  fontSize: "16px",
                }}
              >
                {t("My balance")}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <div
                  className="balance-value"
                  style={{
                    fontSize: "24px",
                  }}
                >
                  1125
                </div>
                <img
                  src="/svg/wallet/Coin.svg"
                  alt="Coin"
                  style={{
                    marginLeft: "0.5rem",
                  }}
                />
              </div>
            </Box>
          </div>
          <div>
            <Button
              className="deposit-button"
              variant="outlined"
              color="primary"
              onClick={handleDeposit}
              sx={{
                fontWeight: "bold",
                color: "white",
                borderColor: "#444459",
                borderRadius: "12px",
                marginBottom: "1em",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <img
                src="/svg/wallet/Deposit.svg"
                alt="Deposit"
                className="deposit-icon"
              />
              <div
                style={{
                  marginLeft: "7em",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {t("Deposit")}
              </div>

              {/* Deposit Modal */}
              {isDepositModalOpen && (
                <DepositModal onClose={handleCloseDepositModal} />
              )}
            </Button>

            <Button
              className="withdraw-button"
              variant="outlined"
              color="primary"
              onClick={handleWithdraw}
              sx={{
                fontWeight: "bold",
                color: "white",
                borderColor: "#444459",
                borderRadius: "12px",
                marginBottom: "1em",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <img
                src="/svg/wallet/Withdraw.svg"
                alt="Withdraw"
                className="withdraw-icon"
              />
              <div
                style={{
                  marginLeft: "6.5em",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {t("Withdraw")}
              </div>

              {/* Withdraw Modal */}
              {isWithdrawModalOpen && (
                <WithdrawModal onClose={handleCloseWithdrawModal} />
              )}
            </Button>

            <Button
              className="transfer-button"
              variant="outlined"
              color="primary"
              onClick={handleTransfer}
              sx={{
                fontWeight: "bold",
                color: "white",
                borderColor: "#444459",
                borderRadius: "12px",
                marginBottom: "1em",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <img
                src="/svg/wallet/Transfer.svg"
                alt="Transfer"
                className="transfer-icon"
              />
              <div
                style={{
                  marginLeft: "6.5em",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {t("Transfer")}
              </div>
            </Button>

            <Button
              className="history-button"
              variant="outlined"
              color="primary"
              onClick={handleHistory}
              sx={{
                fontWeight: "bold",
                color: "white",
                borderColor: "#444459",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <img
                src="/svg/wallet/History.svg"
                alt="History"
                className="history-icon"
              />
              <div
                style={{
                  marginLeft: "7em",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {t("History")}
              </div>
            </Button>
          </div>
        </Box>
      </Modal>
    </Box>
  );
}

export default Wallet;
