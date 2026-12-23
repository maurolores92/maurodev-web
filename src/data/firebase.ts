import type { FirebaseOptions } from "firebase/app";

type FirebaseSettings = {
    options: FirebaseOptions;
    /** reCAPTCHA Enterprise site key registered in App Check. */
    recaptchaSiteKey: string;
};

/**
 * Public identifiers of the Firebase web app (safe to ship to the browser).
 * The Gemini key is never here: it stays on Google's servers.
 * If this is null, the chat works only with its buttons.
 */
export const FIREBASE_SETTINGS: FirebaseSettings | null = {
    options: {
        apiKey: "AIzaSyDmU1skz_HKemAb-ITCfnuEgO7heuoEPb8",
        authDomain: "maurodev-web.firebaseapp.com",
        projectId: "maurodev-web",
        storageBucket: "maurodev-web.firebasestorage.app",
        messagingSenderId: "225148628033",
        appId: "1:225148628033:web:30f5020012cc7d02862ac0",
    },
    recaptchaSiteKey: "6Lc1aE8uAAAAANgf9fI8jNxIg1FjFvKO0sW61-PW",
};
