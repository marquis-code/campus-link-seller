import { auth_api } from "@/api_factory/modules/auth";
import { useUser } from "./user";

export const useFetchUser = () => {
  const { user, token } = useUser();

  const fetchUser = async (force = false) => {
    if (token.value && (!user.value || force)) {
      try {
        const res: any = await auth_api.me();
        if (res.type !== "ERROR") {
          user.value = res.data;
        }
      } catch (e) {
        token.value = null;
        user.value = null;
      }
    }
  };

  return { fetchUser };
};
