import { Bid } from "@models/Bid";

interface ContractData {
  createdAt: number[];
  updatedAt: number[];
  id: number;
  startValue: number | null;
  lockValue: number | null;
  endValue: number | null;
  totalAmount: number | null;
  upAmount: number | null;
  downAmount: number | null;
  upPayout: number | null;
  downPayout: number | null;
  transactionAmount: number | null;
  retrieveAmount: number | null;
  startTime: number[];
  lockTime: number[];
  endTime: number[];
  isLock: boolean | null;
  status: number;
  startTimestamp: number;
  lockTimestamp: number;
  endTimestamp: number;
  contractPoolId: string;
  existedThreadHandleStart: boolean;
  existedThreadHandleLock: boolean;
  existedThreadHandleEnd: boolean;
}

type Phase = {
  id?: string;
  bids?: Bid[];
  currentTime?: Date;
  currentValue?: number;
  startValue?: number;
  lockValue?: number;
  endValue?: number;
  totalAmount?: number;
  upAmount: number;
  downAmount: number;
  transactionAmount?: number;
  retrieveAmount?: number;
  startTime?: Date;
  lockTime?: Date;
  endTime?: Date;
  isLock?: boolean;
  upPayout?: number;
  downPayout?: number;
  status?: number;
  contractPoolId?: string;
  oldPhase?: ContractData;
};

export default Phase;
