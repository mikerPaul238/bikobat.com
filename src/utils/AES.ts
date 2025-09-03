import CryptoJS from "crypto-js";

const AES_LOGIN_KEY = import.meta.env.VITE_AES_LOGIN_KEY;

export const encryptVerifyLogin = (plaintext: string) => {
  return CryptoJS.AES.encrypt(plaintext, AES_LOGIN_KEY);
};
