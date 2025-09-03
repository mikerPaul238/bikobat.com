import PhaseHistory from "@models/PhaseHistory";
import BaseOutput from "@models/responses/BaseOutput";
import axios, { AxiosResponse } from "axios";

class PhaseHistoryService {
  private static instance: PhaseHistoryService;

  private boApiUrl: string;

  private constructor() {
    this.boApiUrl = import.meta.env.VITE_BO_API_URL;
  }

  public static getInstance(): PhaseHistoryService {
    if (!PhaseHistoryService.instance) {
      PhaseHistoryService.instance = new PhaseHistoryService();
    }
    return PhaseHistoryService.instance;
  }

  public async getPhaseHistoryByPaging(
    page = 1,
    size = 10,
  ): Promise<BaseOutput<PhaseHistory[]>> {
    return axios
      .get(`${this.boApiUrl}/api/v1/phase-history`, {
        params: {
          page,
          size,
        },
      })
      .then((response: AxiosResponse<BaseOutput<PhaseHistory[]>>) => {
        return response?.data ?? {};
      })
      .catch((err) => {
        console.error(err); // eslint-disable-line no-console
        return {};
      });
  }
}

export default PhaseHistoryService;
