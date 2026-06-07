export interface FbAppConfig {
  api: FbApiConfig;
  auth: FbAuthConfig;
}

export interface FbApiConfig {
  baseUrl: string;
  prefix: string;
  scalarUrl?: string;
  endpoints: FbApiEndpointMap;
}

export interface FbAuthConfig {
  defaultDeviceName: string;
}

export type FbApiEndpointMap = {
  [key: string]: string | FbApiEndpointMap;
};
