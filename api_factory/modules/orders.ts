import { GATEWAY_ENDPOINT_WITH_AUTH } from "../axios.config";

export const orders_api = {
  getMyOrders: (params: any = {}) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.get("/orders/seller/mine", { params });
  },
  updateOrderStatus: (orderId: string, status: string) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.patch(`/orders/${orderId}/status`, { status });
  },
};
