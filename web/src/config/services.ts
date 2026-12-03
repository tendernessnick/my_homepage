/**
 * Single maintainable external service configuration.
 * Mirrors historical site/js/config.js contract:
 * when TAXI_TABLEAU_URL is populated with an http(s):// URL,
 * all CN/EN NYC Taxi entries automatically upgrade to live links.
 */
export const SERVICE_CONFIG = {
  DEHAZE_DEMO_URL: "https://dehaze-demo2-312215-10-1477032709.sh.run.tcloudbase.com",
  WEATHER_APP_URL: "https://weather-helper-312215-10-1477032709.sh.run.tcloudbase.com/",
  DATAHELPER_DEMO_URL: "https://data-helper1-312215-10-1477032709.sh.run.tcloudbase.com/",
  TAXI_TABLEAU_URL: "",
  DEHAZE_API_BASE: "http://localhost:8000",
  SAMPLE_IMAGE: "assets/sample_hazy.jpg",
} as const;

export type ServiceKey = keyof typeof SERVICE_CONFIG;

export function resolveServiceUrl(key: ServiceKey): string {
  const raw = SERVICE_CONFIG[key];
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.href;
    }
  } catch {
    return "";
  }
  return "";
}

export interface CloudServiceMeta {
  id: string;
  name: string;
  key: ServiceKey;
  stack: string;
  healthPath: string;
  region: string;
}

export const CLOUDBASE_SERVICES: CloudServiceMeta[] = [
  {
    id: "data-helper",
    name: "Data Helper",
    key: "DATAHELPER_DEMO_URL",
    stack: "FastAPI · DuckDB · Vue3",
    healthPath: "",
    region: "ap-shanghai",
  },
  {
    id: "weather-helper",
    name: "Weather Helper",
    key: "WEATHER_APP_URL",
    stack: "React 19 · FastAPI · SWIRLS",
    healthPath: "",
    region: "ap-shanghai",
  },
  {
    id: "dehaze-demo2",
    name: "SE-CGAN Dehaze API",
    key: "DEHAZE_DEMO_URL",
    stack: "PyTorch · FastAPI · Docker",
    healthPath: "/health",
    region: "ap-shanghai",
  },
];
