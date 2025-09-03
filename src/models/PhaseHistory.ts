import Phase from "@models/Phase";

type PhaseHistory = Phase & {
  phaseId?: string;
};

export default PhaseHistory;
