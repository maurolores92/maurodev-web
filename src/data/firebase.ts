import type { FirebaseOptions } from "firebase/app";

type FirebaseSettings = {
    options: FirebaseOptions;
    /** reCAPTCHA Enterprise site key registered in App Check. */
    recaptchaSiteKey: string;
};

/**
 * Public identifiers of the Firebase web app (safe to ship to the browser).
 * The Gemini key is never here: it stays on Google's servers.
 * While this is null, the chat works only with its buttons.
 */
export const FIREBASE_SETTINGS: FirebaseSettings | null = null;
