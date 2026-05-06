import { orders_api } from "@/api_factory/modules/orders";
import { useLoader } from "@/composables/core/useLoader";
import { useCustomToast } from "@/composables/core/useCustomToast";

export const useUpdateOrderStatus = () => {
  const loading = ref(false);
  const { startLoading, stopLoading } = useLoader();
  const { showToast } = useCustomToast();

  const updateStatus = async (orderId: string, status: string) => {
    loading.value = true;
    startLoading("Updating order...");
    try {
      const res: any = await orders_api.updateOrderStatus(orderId, status);
      if (res.type !== "ERROR") {
        showToast("Order status updated", "success");
        return res.data;
      }
    } finally {
      loading.value = false;
      stopLoading();
    }
  };

  return { loading, updateStatus };
};
