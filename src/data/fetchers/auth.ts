import type { Auth } from "firebase/auth";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";

export type LoginResult = {
  uid: string;
  email: string | null;
  displayName: string | null;
  token?: string;
};

export async function loginWithEmail(
  auth: Auth,
  email: string,
  password: string
): Promise<LoginResult> {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;
    const token = await user.getIdToken?.();
    console.log("loginWithEmail: user", user, "token", token);
    return {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      token,
    };
  } catch (err: unknown) {
    const { code, message } = normalizeFirebaseError(err);
    const e: Error & { code?: string } = new Error(String(message));
    e.code = String(code);
    throw e;
  }
}

export async function signUpWithEmail(
  auth: Auth,
  email: string,
  password: string,
  displayName?: string
): Promise<LoginResult> {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;
    if (displayName && displayName.trim()) {
      try {
        await updateProfile(user, { displayName: displayName.trim() });
      } catch (e) {
        console.warn("updateProfile (displayName) failed", e);
      }
    }
    try {
      await sendEmailVerification(user);
    } catch (err) {
      console.warn("sendEmailVerification failed", err);
    }
    const token = await user.getIdToken?.();
    console.log("signUpWithEmail: user", user, "token", token);
    return {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      token,
    };
  } catch (err: unknown) {
    const { code, message } = normalizeFirebaseError(err);
    const e: Error & { code?: string } = new Error(String(message));
    e.code = String(code);
    throw e;
  }
}

function normalizeFirebaseError(err: unknown) {
  let code = "unknown";
  let message = "An unknown error occurred";
  if (err && typeof err === "object") {
    const e = err as Record<string, unknown>;
    if (typeof e.code === "string") code = e.code;
    if (typeof e.message === "string") message = e.message;
  }
  // Map a few Firebase codes to friendlier messages
  switch (code) {
    case "auth/configuration-not-found":
      message =
        "Authentication configuration not found for this project. Enable the requested sign-in method (Email/Password) in the Firebase console.";
      break;
    case "auth/operation-not-allowed":
      message =
        "This sign-in method is disabled for your Firebase project. Enable it in the Firebase console (Authentication -> Sign-in method).";
      break;
    case "auth/wrong-password":
      message = "Incorrect password. Please try again.";
      break;
    case "auth/user-not-found":
      message = "No account found with that email address.";
      break;
    default:
      break;
  }

  return { code, message };
}
