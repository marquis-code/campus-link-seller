import { withdrawals_api } from "@/api_factory/modules/withdrawals";

export const useFetchEarningsSummary = () => {
  const loading = ref(false);
  const summary = ref<any>({
    totalEarnings: 0,
    pendingEarnings: 0,
    availableEarnings: 0,
    paidEarnings: 0,
    totalSales: 0,
  });

  const fetchSummary = async () => {
    loading.value = true;
    try {
      const res: any = await withdrawals_api.getEarningsSummary();
      if (res.type !== "ERROR") {
        summary.value = res.data || summary.value;
      }
    } finally {
      loading.value = false;
    }
  };

  return { loading, summary, fetchSummary };
};
