import { GATEWAY_ENDPOINT_WITH_AUTH } from "../axios.config";

export const withdrawals_api = {
  getMyWithdrawals: () => {
    return GATEWAY_ENDPOINT_WITH_AUTH.get("/withdrawals/mine");
  },
  createWithdrawal: (data: { amount: number; bankName?: string; bankAccountNumber?: string; bankAccountName?: string }) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.post("/withdrawals", data);
  },
  getEarningsSummary: () => {
    return GATEWAY_ENDPOINT_WITH_AUTH.get("/earnings/summary");
  },
  updateBankDetails: (data: { bankName: string; bankAccountNumber: string; bankAccountName: string }) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.patch("/auth/me", data);
  },
};
