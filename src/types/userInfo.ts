export interface User {
  id: number;
  username: string | null;
  walletAddress: string;
  ratio: number;
  totalTransaction: number;
  totalTransactionWin: number;
  ratioRanking: number | null;
  totalTransactionOnDay: number;
}
