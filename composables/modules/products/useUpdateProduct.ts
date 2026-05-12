import { products_api } from "@/api_factory/modules/products";
import { useLoader } from "@/composables/core/useLoader";

export const useUpdateProduct = () => {
  const loading = ref(false);
  const { startLoading, stopLoading } = useLoader();

  const updateProduct = async (id: string, payload: any) => {
    loading.value = true;
    startLoading("Updating product...");
    try {
      const res: any = await products_api.updateProduct(id, payload);
      if (res.type !== "ERROR") {
        return res.data;
      }
      throw new Error(res.data?.message || 'Failed to update product');
    } finally {
      loading.value = false;
      stopLoading();
    }
  };

  return { loading, updateProduct };
};
