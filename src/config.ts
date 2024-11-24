export const OFFCHAIN_CONTENT_PREFIX = 0x01;
export const BACKEND_URL = process.env.BACKEND_URL;
export const defaultEndpoint = `https://${
  process.env.NETWORK === "testnet" ? "testnet." : ""
}toncenter.com/api/v2/jsonRPC`;
export const tonMainfestUrl = process.env.MANIFEST_URL;
export const masterTonContract = process.env.MASTER_CONTRACT || ""; // "EQBC2lmYlEC1jUkUNB20jhhZvw4r6JvCf-M63fDaiHvx1hTh"; // "EQBU5E4lX6cHG8ZIUU5D14lMEEEJO22Uko5kyfs3X5wwlSKj";
>>>>>>> 2f081518ba8b6a91f8f50c35ae61f5fc8c42c14f
