import { withdrawals_api } from "@/api_factory/modules/withdrawals";
import { useCustomToast } from "@/composables/core/useCustomToast";

export const useUpdateBankDetails = () => {
  const loading = ref(false);
  const { showToast } = useCustomToast();

  const updateBankDetails = async (data: {
    bankName: string;
    bankAccountNumber: string;
    bankAccountName: string;
  }) => {
    loading.value = true;
    try {
      const res: any = await withdrawals_api.updateBankDetails(data);
      if (res.type !== "ERROR") {
        showToast({
          title: "Success",
          message: "Bank details updated successfully",
          toastType: "success",
        });
        return res.data;
      }
      return null;
    } finally {
      loading.value = false;
    }
  };

  return { loading, updateBankDetails };
};
