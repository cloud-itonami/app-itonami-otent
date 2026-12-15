import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-otent under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSatelliteTrack = defineObject({
  apiName: "SatelliteTrack",
  displayName: "Satellite Track",
  pluralDisplayName: "Satellite Tracks",
  description: "A single satellite orbit track ingested from CelesTrak via the Oten catalog pipeline and stored as an Iceberg partition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noradId: int(),
    satelliteName: str(),
    orbitType: str(),
    ingestedAt: ts(),
    catalogVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeismicEvent = defineObject({
  apiName: "SeismicEvent",
  displayName: "Seismic Event",
  pluralDisplayName: "Seismic Events",
  description: "An earthquake or other seismic event sourced from USGS via the Oten ingestion pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    magnitude: dbl(),
    depthKm: dbl(),
    occurredAt: ts(),
    isTsunamiWarning: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAircraftPosition = defineObject({
  apiName: "AircraftPosition",
  displayName: "Aircraft Position",
  pluralDisplayName: "Aircraft Positions",
  description: "A live aircraft position report ingested from OpenSky Network and stored in the Iceberg catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    icao24: str(),
    callsign: str(),
    altitudeM: int(),
    velocityMs: dbl(),
    headingDeg: dbl(),
    reportedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWildfireObservation = defineObject({
  apiName: "WildfireObservation",
  displayName: "Wildfire Observation",
  pluralDisplayName: "Wildfire Observations",
  description: "A fire detection observation from NASA FIRMS ingested into the Oten data lake.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fireSatellite: str(),
    confidence: dbl(),
    brightnessK: dbl(),
    detectedAt: ts(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVesselTrack = defineObject({
  apiName: "VesselTrack",
  displayName: "Vessel Track",
  pluralDisplayName: "Vessel Tracks",
  description: "An AIS vessel track ingested from public maritime data and stored in the Iceberg catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mmsi: int(),
    vesselName: str(),
    speedKnots: dbl(),
    courseDeg: dbl(),
    positionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeatherForecastSlice = defineObject({
  apiName: "WeatherForecastSlice",
  displayName: "Weather Forecast Slice",
  pluralDisplayName: "Weather Forecast Slices",
  description: "A single GFS forecast time-slice (pressure, wind, rain) stored as an Iceberg partition for 3D weather rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelRun: str(),
    forecastHour: int(),
    pressurePa: dbl(),
    windSpeedMs: dbl(),
    precipitationMm: dbl(),
    validAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSeismicEventNearbyVessel = defineLink({
  apiName: "seismicEventNearbyVessel",
  one: {
    object: objSeismicEvent,
    metadata: {
      apiName: "nearbyVessels",
      displayName: "nearbyVessels",
      pluralDisplayName: "nearbyVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselTrack,
    metadata: {
      apiName: "seismicEvent",
      displayName: "seismicEvent",
      pluralDisplayName: "seismicEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAircraftPositionOverFire = defineLink({
  apiName: "aircraftPositionOverFire",
  one: {
    object: objAircraftPosition,
    metadata: {
      apiName: "overfiringAircraft",
      displayName: "overfiringAircraft",
      pluralDisplayName: "overfiringAircraft",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWildfireObservation,
    metadata: {
      apiName: "fireObservation",
      displayName: "fireObservation",
      pluralDisplayName: "fireObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWeatherSliceDrivesVessel = defineLink({
  apiName: "weatherSliceDrivesVessel",
  one: {
    object: objWeatherForecastSlice,
    metadata: {
      apiName: "affectedVessels",
      displayName: "affectedVessels",
      pluralDisplayName: "affectedVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselTrack,
    metadata: {
      apiName: "drivingForecast",
      displayName: "drivingForecast",
      pluralDisplayName: "drivingForecast",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWildfireObservationNearbyAircraft = defineLink({
  apiName: "wildfireObservationNearbyAircraft",
  one: {
    object: objWildfireObservation,
    metadata: {
      apiName: "nearbyAircraft",
      displayName: "nearbyAircraft",
      pluralDisplayName: "nearbyAircraft",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAircraftPosition,
    metadata: {
      apiName: "fireObservation",
      displayName: "fireObservation",
      pluralDisplayName: "fireObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestSatelliteTrack = defineCreateObjectAction({
  objectType: objSatelliteTrack,
  apiName: "ingest-satellite-track",
  displayName: "Ingest Satellite Track",
  description: "Creates or updates a satellite orbit track record from the Oten ingestion pipeline, writing to the R2 Iceberg catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noradId: reqInt(),
    satelliteName: reqStr(),
    orbitType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSeismicEvent = defineCreateObjectAction({
  objectType: objSeismicEvent,
  apiName: "flag-seismic-event",
  displayName: "Flag Seismic Event",
  description: "Marks a seismic event as requiring attention by setting the tsunami warning flag and triggering downstream propagation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventName: reqStr(),
    magnitude: reqDbl(),
    depthKm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateAircraftPosition = defineCreateObjectAction({
  objectType: objAircraftPosition,
  apiName: "update-aircraft-position",
  displayName: "Update Aircraft Position",
  description: "Refreshes the altitude, velocity and heading of an aircraft position record from the latest OpenSky ingest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    icao24: reqStr(),
    callsign: reqStr(),
    altitudeM: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmWildfireObservation = defineCreateObjectAction({
  objectType: objWildfireObservation,
  apiName: "confirm-wildfire-observation",
  displayName: "Confirm Wildfire Observation",
  description: "Sets the confirmed flag on a fire detection after ground-truth validation, enabling propagation to the globe renderer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fireSatellite: reqStr(),
    confidence: reqDbl(),
    brightnessK: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceWeatherSlice = defineCreateObjectAction({
  objectType: objWeatherForecastSlice,
  apiName: "advance-weather-slice",
  displayName: "Advance Weather Slice",
  description: "Advances the forecast hour on a GFS slice to the next model timestep, preparing it for 3D weather rendering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelRun: reqStr(),
    forecastHour: reqInt(),
    pressurePa: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPruneVesselTrack = defineCreateObjectAction({
  objectType: objVesselTrack,
  apiName: "prune-vessel-track",
  displayName: "Prune Vessel Track",
  description: "Marks a vessel track as stale when no AIS fix has been received within the configured TTL, removing it from the globe render.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mmsi: reqInt(),
    vesselName: reqStr(),
    speedKnots: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
