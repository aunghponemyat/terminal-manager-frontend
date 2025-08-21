import { OidcClientSettings } from "oidc-client-ts";

export const API_URL = import.meta.env.VITE_API_URL;
export const APP_URL = import.meta.env.VITE_APP_URL;
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;
const model_array: string = import.meta.env.VITE_MODELS || "";
export const MODELS = model_array.split(",");

export const KEYCLOAK_CLIENT =
  import.meta.env.VITE_KEYCLOAK_CLIENT ?? "factory-manager-frontend";
export const KEYCLOAK_AUTHORITY =
  import.meta.env.VITE_KEYCLOAK_AUTHORITY ?? "https://keycloak.test/realms/dev";

export const oidcConfig: OidcClientSettings = {
  authority: KEYCLOAK_AUTHORITY,
  client_id: KEYCLOAK_CLIENT,
  redirect_uri: APP_URL,
  post_logout_redirect_uri: APP_URL,
};

export enum ERROR {
  SERVER = "Unable to reach server.",
  PARSE = "Error parsing response.",
  UNKNOWN = "Unknown error.",
}

export const ROWS_PER_PAGE = 6;
