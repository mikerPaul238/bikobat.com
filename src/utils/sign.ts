import { signMessage } from "@wagmi/core";
import axios from "axios";

import { LocalStorageKeys } from "@/constant/local-storage-keys";

import { config } from "./wagmi";

export const sign = async (address: string) => {
  const timestampIn15Seconds = Date.now() + 15 * 1000;
  const apiUrl: string = import.meta.env.VITE_BO_API_URL;

  const message = await axios.post(`${apiUrl}/api/v1/web3-auth/message`, {
    address,
  });

  const signature = await signMessage(config, {
    message: message.data.data,
  });

  const signMeta = await axios.post(`${apiUrl}/api/v1/web3-auth/login`, {
    signature,
    address,
    message: message.data.data,
    timestamp: timestampIn15Seconds,
  });

  localStorage.setItem(LocalStorageKeys.JWT_TOKEN, signMeta.data.message);
  return signMeta.data.message;
};
