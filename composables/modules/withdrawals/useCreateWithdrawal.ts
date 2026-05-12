import { withdrawals_api } from "@/api_factory/modules/withdrawals";
import { useCustomToast } from "@/composables/core/useCustomToast";

export const useCreateWithdrawal = () => {
  const loading = ref(false);
  const { showToast } = useCustomToast();

  const createWithdrawal = async (data: {
    amount: number;
    bankName?: string;
    bankAccountNumber?: string;
    bankAccountName?: string;
  }) => {
    loading.value = true;
    try {
      const res: any = await withdrawals_api.createWithdrawal(data);
      if (res.type !== "ERROR") {
        showToast({
          title: "Success",
          message: "Withdrawal request submitted successfully",
          toastType: "success",
        });
        return res.data;
      }
      return null;
    } finally {
      loading.value = false;
    }
  };

  return { loading, createWithdrawal };
};
