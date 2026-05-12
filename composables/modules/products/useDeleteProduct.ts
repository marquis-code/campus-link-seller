import { products_api } from "@/api_factory/modules/products";
import { useLoader } from "@/composables/core/useLoader";
import { useCustomToast } from "@/composables/core/useCustomToast";

export const useDeleteProduct = () => {
  const loading = ref(false);
  const { startLoading, stopLoading } = useLoader();
  const { showToast } = useCustomToast();

  const deleteProduct = async (id: string) => {
    loading.value = true;
    startLoading("Deleting product...");
    try {
      const res: any = await products_api.deleteProduct(id);
      if (res.type !== "ERROR") {
        showToast({
          title: "Success",
          message: "Product deleted successfully!",
          toastType: "success"
        });
        return true;
      }
    } finally {
      loading.value = false;
      stopLoading();
    }
    return false;
  };

  return { loading, deleteProduct };
};
