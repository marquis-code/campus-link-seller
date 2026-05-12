import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, type Auth } from "firebase/auth";

// Keep instances outside the composable to ensure they are stable and only initialized once
let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let provider: GoogleAuthProvider | null = null;

export const useFirebase = () => {
  const config = useRuntimeConfig();

  const initFirebase = () => {
    // Return existing instances if already initialized
    if (app && auth && provider) return { auth, provider };

    const firebaseConfig = {
      apiKey: config.public.firebaseApiKey,
      authDomain: config.public.firebaseAuthDomain,
      projectId: config.public.firebaseProjectId,
      storageBucket: config.public.firebaseStorageBucket,
      messagingSenderId: config.public.firebaseMessagingSenderId,
      appId: config.public.firebaseAppId,
    };

    // Check if configuration is missing
    if (!firebaseConfig.apiKey) {
      console.warn("Firebase configuration is missing. Social login will not be available.");
      return { auth: null, provider: null };
    }

    try {
      app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
      auth = getAuth(app);
      provider = new GoogleAuthProvider();
      
      // Force account selection to avoid auto-login with the wrong account
      provider.setCustomParameters({ prompt: 'select_account' });
      
      return { auth, provider };
    } catch (e) {
      console.error("Firebase initialization failed:", e);
      return { auth: null, provider: null };
    }
  };

  const loginWithGoogle = async () => {
    const { auth, provider } = initFirebase();
    
    if (!auth || !provider) {
      throw new Error("Firebase is not configured. Please check your environment variables (VITE_FIREBASE_API_KEY, etc).");
    }

    try {
      const result = await signInWithPopup(auth, provider);
      // Return the ID token for backend verification
      return await result.user.getIdToken();
    } catch (error: any) {
      console.error("Firebase Social Login Failed:", error.code, error.message);
      throw error;
    }
  };

  return {
    loginWithGoogle,
  };
};
