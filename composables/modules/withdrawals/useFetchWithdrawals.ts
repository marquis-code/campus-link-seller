import { withdrawals_api } from "@/api_factory/modules/withdrawals";

export const useFetchWithdrawals = () => {
  const loading = ref(false);
  const withdrawals = ref<any[]>([]);

  const fetchWithdrawals = async () => {
    loading.value = true;
    try {
      const res: any = await withdrawals_api.getMyWithdrawals();
      if (res.type !== "ERROR") {
        withdrawals.value = res.data || [];
      }
    } finally {
      loading.value = false;
    }
  };

  return { loading, withdrawals, fetchWithdrawals };
};
