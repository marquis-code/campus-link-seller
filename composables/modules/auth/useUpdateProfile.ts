import { ref } from "vue";
import { auth_api } from "@/api_factory/modules/auth";
import { useLoader } from "@/composables/core/useLoader";
import { useCustomToast } from "@/composables/core/useCustomToast";
import { useFetchUser } from "@/composables/modules/auth/useFetchUser";

export const useUpdateProfile = () => {
  const loading = ref(false);
  const { startLoading, stopLoading } = useLoader();
  const { showToast } = useCustomToast();
  const { fetchUser } = useFetchUser();

  const updateProfile = async (payload: any) => {
    loading.value = true;
    startLoading("Updating profile...");
    try {
      const res: any = await auth_api.updateProfile(payload);
      if (res.type !== "ERROR") {
        showToast({ title: "Success", message: "Profile updated successfully!", toastType: "success" });
        await fetchUser(true); // refresh user data
        return res.data;
      }
      throw new Error(res.data?.message || 'Failed to update profile');
    } catch (error: any) {
      showToast({ title: "Error", message: error.message || "Failed to update profile", toastType: "error" });
    } finally {
      loading.value = false;
      stopLoading();
    }
  };

  return { loading, updateProfile };
};
