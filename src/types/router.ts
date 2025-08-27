export interface RouteConfig {
  path: string;
  element: React.ComponentType;
  loader?: () => Promise<any>;
  errorElement?: React.ComponentType;
  children?: RouteConfig[];
}

export interface LoaderData {
  [key: string]: any;
}

export interface RouteError {
  status?: number;
  statusText?: string;
  message?: string;
}
