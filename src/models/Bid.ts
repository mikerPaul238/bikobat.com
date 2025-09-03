export interface PoolTransaction {
  poolId: number;
  upOrDown: boolean;
  value: number;
  wallet: string;
  txHash: string;
  userId: number;
}

export type Bid = {
  phaseId: number;
  upBids: PoolTransaction[];
  downBids: PoolTransaction[];
  totalUpPool: number;
  fee: number | null;
  totalDownPool: number;
  upPoolRate: number;
  downPoolRate: number;
  timeToLive: number;
};
