import { ref } from "vue";
import { auth_api } from "@/api_factory/modules/auth";
import { useLoader } from "@/composables/core/useLoader";
import { useCustomToast } from "@/composables/core/useCustomToast";

export const useChangePassword = () => {
  const loading = ref(false);
  const { startLoading, stopLoading } = useLoader();
  const { showToast } = useCustomToast();

  const changePassword = async (payload: any) => {
    loading.value = true;
    startLoading("Changing password...");
    try {
      const res: any = await auth_api.changePassword(payload);
      if (res.type !== "ERROR") {
        showToast({ title: "Success", message: "Password changed successfully. Please log in again.", toastType: "success" });
        return true;
      }
      throw new Error(res.data?.message || 'Failed to change password');
    } catch (error: any) {
      showToast({ title: "Error", message: error.message || "Failed to change password", toastType: "error" });
      return false;
    } finally {
      loading.value = false;
      stopLoading();
    }
  };

  return { loading, changePassword };
};
