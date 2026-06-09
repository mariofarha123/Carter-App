import { createStorefrontApiClient } from "@shopify/storefront-api-client";
import Constants from "expo-constants";

const extra = Constants.expoConfig?.extra;

export const shopifyClient = createStorefrontApiClient({
  storeDomain: extra?.SHOPIFY_DOMAIN,
  apiVersion: extra?.SHOPIFY_API_VERSION,
  publicAccessToken: extra?.SHOPIFY_TOKEN,
});

export async function getCollections() {
  const query = `
    query getCollections {
      collections(first: 50) {
        edges {
          node {
            id
            title
            handle
            description
            image {
              url
            }
          }
        }
      }
    }
  `;

  try {
    const response = await shopifyClient.request(query);
    return response.data.collections.edges.map((edge: any) => edge.node);
  } catch (error) {
    console.error("Error fetching collections:", error);
    return [];
  }
}

export async function getProducts(collectionHandle?: string) {
  const query = collectionHandle
    ? `
    query getProducts($handle: String!) {
      collection(handle: $handle) {
        products(first: 20) {
          edges {
            node {
              id
              title
              handle
              publishedAt
              featuredImage {
                url
              }
              priceRange {
                minVariantPrice {
                  amount
                  currencyCode
                }
                maxVariantPrice {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    }
  `
    : `
    query getProducts {
      products(first: 20) {
        edges {
          node {
            id
            title
            handle
            publishedAt
            featuredImage {
              url
            }
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
              maxVariantPrice {
                amount
                currencyCode
              }
            }
          }
        }
      }
    }
  `;

  try {
    const variables = collectionHandle ? { handle: collectionHandle } : {};
    const response = await shopifyClient.request(query, variables as any);
    const products = collectionHandle
      ? response.data.collection?.products.edges || []
      : response.data.products.edges || [];
    return products.map((edge: any) => edge.node);
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getShopMetafields(namespace?: string) {
  const query = namespace
    ? `
    query getShopMetafields($ns: String!) {
      shop {
        metafields(first: 50, namespace: $ns) {
          edges {
            node {
              id
              namespace
              key
              value
              type
            }
          }
        }
      }
    }
  `
    : `
    query getShopMetafields {
      shop {
        metafields(first: 50) {
          edges {
            node {
              id
              namespace
              key
              value
              type
            }
          }
        }
      }
    }
  `;

  try {
    const variables = namespace ? { ns: namespace } : {};
    const response = await shopifyClient.request(query, variables as any);
    const edges = response.data.shop?.metafields?.edges || [];
    return edges.map((edge: any) => edge.node);
  } catch (error) {
    console.error("Error fetching shop metafields:", error);
    return [];
  }
}
