import { products_api } from "@/api_factory/modules/products";
import { useLoader } from "@/composables/core/useLoader";

export const useFetchMyProducts = () => {
  const loading = ref(false);
  const products = ref([]);
  const { startLoading, stopLoading } = useLoader();

  const fetchMyProducts = async () => {
    loading.value = true;
    startLoading("Fetching your products...");
    try {
      const res: any = await products_api.getMyProducts();
      if (res.type !== "ERROR") {
        products.value = res?.data?.products || [];
        return res.data;
      }
    } finally {
      loading.value = false;
      stopLoading();
    }
  };

  return { loading, products, fetchMyProducts };
};
