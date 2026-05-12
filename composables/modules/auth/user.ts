import { watch } from 'vue'

// Initialize state outside the composable so it's shared and stable
const userState = () => useState<any>("user_data", () => {
  if (import.meta.client) {
    const stored = localStorage.getItem("user_data");
    try {
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }
  return null;
});

const tokenState = () => useState<string | null>("auth_token", () => {
  const cookie = useCookie("auth_token");
  return cookie.value || null;
});

// Flag to ensure watchers are only set up once
let watchersInitialized = false;

export const useUser = () => {
  const user = userState();
  const token = tokenState();

  if (import.meta.client && !watchersInitialized) {
    watchersInitialized = true;
    
    watch(user, (val) => {
      if (val) {
        localStorage.setItem("user_data", JSON.stringify(val));
      } else {
        localStorage.removeItem("user_data");
      }
    }, { deep: true });

    watch(token, (val) => {
      const cookie = useCookie("auth_token", { maxAge: 60 * 60 * 24 * 7, path: '/' });
      cookie.value = val;
      if (val) {
        localStorage.setItem("auth_token", val);
      } else {
        localStorage.removeItem("auth_token");
      }
    });
  }

  const logOut = () => {
    user.value = null;
    token.value = null;
    if (import.meta.client) {
      localStorage.removeItem("user_data");
      localStorage.removeItem("auth_token");
    }
    const cookie = useCookie("auth_token");
    cookie.value = null;
    navigateTo("/login");
  };

  return {
    user,
    token,
    logOut,
  };
};
