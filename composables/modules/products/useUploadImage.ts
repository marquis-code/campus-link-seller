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

  const uploadMultipleImages = async (files: File[]) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });
    
    loading.value = true;
    startLoading("Uploading images...");
    try {
      const res: any = await products_api.uploadMultipleImages(formData);
      if (res.type !== "ERROR") {
        return res.data; // This should be an array of { url, publicId }
      }
    } finally {
      loading.value = false;
      stopLoading();
    }
  };

  const uploadAvatar = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    
    loading.value = true;
    startLoading("Uploading avatar...");
    try {
      const res: any = await products_api.uploadAvatar(formData);
      if (res.type !== "ERROR") {
        return res.data;
      }
    } finally {
      loading.value = false;
      stopLoading();
    }
  };

  return { loading, uploadImage, uploadMultipleImages, uploadAvatar };
};
