import { app_version } from "@/config";

export class LSService {
  private static readonly tonAuthTokenKey = "tonAuthKey";
  private static readonly authVersionKey = "authVersionKey";

  public static updateAuthVersion() {
    localStorage.setItem(this.authVersionKey, app_version);
  }

  public static getAuthVersion() {
    return localStorage.getItem(this.authVersionKey);
  }

  public static getTonAuthToken(): string | null {
    return localStorage.getItem(this.tonAuthTokenKey);
  }

  public static setTonAuthToken(token: string) {
    localStorage.setItem(this.tonAuthTokenKey, token);
  }

  public static deleteTonAuthToken() {
    localStorage.removeItem(this.tonAuthTokenKey);
  }
}
