import { orders_api } from "@/api_factory/modules/orders";
import { useLoader } from "@/composables/core/useLoader";

export const useFetchOrders = () => {
  const loading = ref(false);
  const orders = ref([]);
  const { startLoading, stopLoading } = useLoader();

  const fetchOrders = async (params: any = {}) => {
    loading.value = true;
    startLoading("Fetching orders...");
    try {
      const res: any = await orders_api.getOrders(params);
      if (res.type !== "ERROR") {
        orders.value = res.data.orders;
        return res.data;
      }
    } finally {
      loading.value = false;
      stopLoading();
    }
  };

  return { loading, orders, fetchOrders };
};
