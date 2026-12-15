export const REPO_FULL_NAME = "cloud-itonami/app-itonami-otent" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-otent-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.otentenchikaku" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOtent" as const;
export const ONTOLOGY_DISPLAY_NAME = "Oten Spatial Intelligence" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Oten (お天道様) globe application that reads satellite, seismic, aviation, fire, vessel and weather data from a Cloudflare R2 Iceberg Data Catalog and renders it on a WebGPU/WebGL2 globe." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/oten-tenchikaku-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SatelliteTrack": "entityId",
  "SeismicEvent": "entityId",
  "AircraftPosition": "entityId",
  "WildfireObservation": "entityId",
  "VesselTrack": "entityId",
  "WeatherForecastSlice": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-satellite-track": {
    "objectType": "SatelliteTrack",
    "primaryKey": "entityId"
  },
  "flag-seismic-event": {
    "objectType": "SeismicEvent",
    "primaryKey": "entityId"
  },
  "update-aircraft-position": {
    "objectType": "AircraftPosition",
    "primaryKey": "entityId"
  },
  "confirm-wildfire-observation": {
    "objectType": "WildfireObservation",
    "primaryKey": "entityId"
  },
  "advance-weather-slice": {
    "objectType": "WeatherForecastSlice",
    "primaryKey": "entityId"
  },
  "prune-vessel-track": {
    "objectType": "VesselTrack",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
