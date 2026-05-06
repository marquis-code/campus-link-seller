import { products_api } from "@/api_factory/modules/products";
import { useLoader } from "@/composables/core/useLoader";
import { useCustomToast } from "@/composables/core/useCustomToast";

export const useAddProduct = () => {
  const loading = ref(false);
  const { startLoading, stopLoading } = useLoader();
  const { showToast } = useCustomToast();

  const addProduct = async (data: any) => {
    loading.value = true;
    startLoading("Creating product...");
    try {
      const res: any = await products_api.createProduct(data);
      if (res.type !== "ERROR") {
        showToast("Product created successfully!", "success");
        return res.data;
      }
    } finally {
      loading.value = false;
      stopLoading();
    }
  };

  return { loading, addProduct };
};
