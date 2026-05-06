import { orders_api } from "@/api_factory/modules/orders";

export const useFetchOrders = () => {
  const orders = useState<any[]>("seller_orders", () => []);
  const loading = ref(false);

  const fetchOrders = async (params: any = {}) => {
    loading.value = true;
    try {
      const res: any = await orders_api.getMyOrders(params);
      if (res.type !== "ERROR") {
        orders.value = res.data.orders;
        return res.data;
      }
    } finally {
      loading.value = false;
    }
  };

  return { orders, loading, fetchOrders };
};
