import { createStorefrontApiClient } from "@shopify/storefront-api-client";
import Constants from "expo-constants";

const extra = Constants.expoConfig?.extra;

export const shopifyClient = createStorefrontApiClient({
  storeDomain: extra?.SHOPIFY_DOMAIN,
  apiVersion: extra?.SHOPIFY_API_VERSION,
  publicAccessToken: extra?.SHOPIFY_TOKEN,
});
