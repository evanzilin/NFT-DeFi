import {
  CollctionDataType,
  CollectionMasterDataType,
  CollectionDataCache,
  ItemDataType,
  MasterDataType,
  OwnerData,
  ItemFileData,
} from "../types";
import { BACKEND_URL } from "../config";
import { TelegramInitData } from "@/types/telegram";
import {
  Account,
  ConnectAdditionalRequest,
  TonProofItemReplySuccess,
} from "@tonconnect/sdk";
import { LSService } from "./storage";
import { useTonConnect } from "@/hooks/useTonConnect";

export default abstract class BackendConnect {
  private headers: Record<string, string> = {};

  constructor(headers: Record<string, string>) {
    this.headers = headers;
  }

  protected async get(
    path: string,
    params?: Record<string, string | number | boolean | number[]>
  ): Promise<any> {
    let endpoint = `${BACKEND_URL}${path}`;
    // attaching params
    if (params) {
      const queryParams = new URLSearchParams();

      for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === "undefined") {
          continue;
        }
        if (Array.isArray(value)) {
          value.forEach((item) => {
            queryParams.append(`${key}[]`, String(item));
          });
        } else {
          queryParams.append(key, String(value));
        }
      }

      // add params to URL
      endpoint += `?${queryParams.toString()}`;
    }
    return new Promise(async (resolve, reject) => {
      try {
        const res = await fetch(endpoint, {
          method: "GET",
        });
        const json: any = await res.json();
        resolve(json);
      } catch (e: any) {
        console.log(Error(e));
        reject(e);
      }
    });
  }

  protected async post<T>(
    path: string,
    body: T | FormData,
    method: "POST" | "PUT" | "PATCH"
  ) {
    try {
      const endpoint = `${BACKEND_URL}${path}`;
      // const { recreatePayloadFunction } = useTonConnect();
      const headers: HeadersInit = {
        Accept: "application/json",
      };

      // Only add Content-Type for JSON bodies, not FormData
      if (!(body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
      }
      const token = LSService.getTonAuthToken();
      console.log("Found token:", token);
      /* if (!token && path.indexOf("payloadtoken") === -1) {
          try {
            console.log("Case no token")
            await recreatePayloadFunction(); // Get new auth token from wallet
            token = LSService.getTonAuthToken();
            console.log("After token:", token)
          } catch (e) {
            console.error(e);
          }
      } */
      const bodyToSend =
        body instanceof FormData
          ? (() => {
              body.append("token", String(token));
              return body;
            })()
          : { ...body, token };
      const response = await fetch(endpoint, {
        method: method,
        mode: "cors",
        // credentials: "include",
        body:
          bodyToSend instanceof FormData
            ? bodyToSend
            : JSON.stringify({ ...body, token }),
        headers: new Headers(headers),
      });

      if (!response.ok) {
        const json = await response.json();
        throw new Error(json?.error);
      }

      return await response.json();
    } catch (e: any) {
      throw new Error(e);
    }
  }

  protected setAccessToken(accessToken: string) {
    this.headers.Authorization = `${accessToken}`;
  }
}
