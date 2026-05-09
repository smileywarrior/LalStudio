// Backend Service: Google OAuth / Drive Authentication
// All Google Sign-In logic is isolated here.
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { GOOGLE_WEB_CLIENT_ID } from '@env';

// Configure once when this module is imported
GoogleSignin.configure({
  scopes: [
    'https://www.googleapis.com/auth/drive.readonly',
    'https://www.googleapis.com/auth/drive.file',
  ],
  webClientId: GOOGLE_WEB_CLIENT_ID,
  offlineAccess: true,
});

/**
 * Initiates Google Sign-In and returns the user email and access tokens.
 */
export const signInWithGoogle = async () => {
  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    const tokens = await GoogleSignin.getTokens();
    const userEmail =
      userInfo?.data?.user?.email || userInfo?.user?.email || 'Unknown Email';
    return { success: true, email: userEmail, tokens };
  } catch (error) {
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      return { success: false, message: 'Login cancelled.' };
    } else if (error.code === statusCodes.IN_PROGRESS) {
      return { success: false, message: 'Login already in progress.' };
    } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      return { success: false, message: 'Play services not available or outdated.' };
    }
    return {
      success: false,
      message: 'Google Sign-In Error: ' + error.message,
    };
  }
};
