import { products_api } from "@/api_factory/modules/products";
import { useLoader } from "@/composables/core/useLoader";
import { useCustomToast } from "@/composables/core/useCustomToast";

export const useUploadImage = () => {
  const loading = ref(false);
  const { startLoading, stopLoading } = useLoader();
  const { showToast } = useCustomToast();

  const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    
    loading.value = true;
    startLoading("Uploading image...");
    try {
      const res: any = await products_api.uploadImage(formData);
      if (res.type !== "ERROR") {
        return res.data;
      }
    } finally {
      loading.value = false;
      stopLoading();
    }
  };

  return { loading, uploadImage };
};
