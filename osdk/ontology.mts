import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSatelliteTrack = defineObject({
  apiName: "SatelliteTrack",
  displayName: "Satellite Track",
  pluralDisplayName: "Satellite Tracks",
  description: "A satellite orbital track ingested from CelesTrak via the otent pipeline, representing a single satellite's position over time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    satelliteName: str(),
    noradId: int(),
    ingestedAt: ts(),
    orbitType: str(),
    isOperational: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeismicEvent = defineObject({
  apiName: "SeismicEvent",
  displayName: "Seismic Event",
  pluralDisplayName: "Seismic Events",
  description: "An earthquake or seismic event recorded by USGS and ingested through the otent data lake pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    magnitude: dbl(),
    depthKm: dbl(),
    occurredAt: ts(),
    isFlagged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAircraftPosition = defineObject({
  apiName: "AircraftPosition",
  displayName: "Aircraft Position",
  pluralDisplayName: "Aircraft Positions",
  description: "Aircraft position report ingested from OpenSky Network via the otent pipeline, representing live ADS-B data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    icao24: str(),
    callsign: str(),
    altitudeMeters: dbl(),
    velocityMs: dbl(),
    lastSeenAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVesselTrack = defineObject({
  apiName: "VesselTrack",
  displayName: "Vessel Track",
  pluralDisplayName: "Vessel Tracks",
  description: "Maritime vessel track ingested from AIS data via the otent pipeline, representing ship movement over time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mmsi: int(),
    vesselName: str(),
    headingDegrees: dbl(),
    speedKnots: dbl(),
    lastSeenAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWildfireObservation = defineObject({
  apiName: "WildfireObservation",
  displayName: "Wildfire Observation",
  pluralDisplayName: "Wildfire Observations",
  description: "A wildfire observation ingested from NASA FIRMS via the otent pipeline, representing active fire detection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fireName: str(),
    confidence: dbl(),
    brightnessK: dbl(),
    detectedAt: ts(),
    isConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeatherForecastSlice = defineObject({
  apiName: "WeatherForecastSlice",
  displayName: "Weather Forecast Slice",
  pluralDisplayName: "Weather Forecast Slices",
  description: "A GFS weather forecast slice ingested via the otent pipeline, representing a temporal slice of atmospheric data for 3D rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    forecastHour: int(),
    pressurePa: dbl(),
    windSpeedMs: dbl(),
    windDirectionDegrees: dbl(),
    validAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSatelliteTrackHasObservation = defineLink({
  apiName: "satelliteTrackHasObservation",
  one: {
    object: objSatelliteTrack,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWildfireObservation,
    metadata: {
      apiName: "satelliteTrack",
      displayName: "satelliteTrack",
      pluralDisplayName: "satelliteTrack",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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

export const linkAircraftPositionOverWeatherSlice = defineLink({
  apiName: "aircraftPositionOverWeatherSlice",
  one: {
    object: objAircraftPosition,
    metadata: {
      apiName: "weatherSlices",
      displayName: "weatherSlices",
      pluralDisplayName: "weatherSlices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeatherForecastSlice,
    metadata: {
      apiName: "aircraftPosition",
      displayName: "aircraftPosition",
      pluralDisplayName: "aircraftPosition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWildfireObservationUnderWeatherSlice = defineLink({
  apiName: "wildfireObservationUnderWeatherSlice",
  one: {
    object: objWildfireObservation,
    metadata: {
      apiName: "weatherSlices",
      displayName: "weatherSlices",
      pluralDisplayName: "weatherSlices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeatherForecastSlice,
    metadata: {
      apiName: "wildfireObservation",
      displayName: "wildfireObservation",
      pluralDisplayName: "wildfireObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselTrackNearbySeismicEvent = defineLink({
  apiName: "vesselTrackNearbySeismicEvent",
  one: {
    object: objVesselTrack,
    metadata: {
      apiName: "seismicEvents",
      displayName: "seismicEvents",
      pluralDisplayName: "seismicEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeismicEvent,
    metadata: {
      apiName: "vesselTrack",
      displayName: "vesselTrack",
      pluralDisplayName: "vesselTrack",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "otentSpatialObservationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "otentSpatialObservationGovernedRecords",
      displayName: "otentSpatialObservationGovernedRecords",
      pluralDisplayName: "otentSpatialObservationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSatelliteTrack,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "otentSpatialObservationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "otentSpatialObservationDomainItems",
      displayName: "otentSpatialObservationDomainItems",
      pluralDisplayName: "otentSpatialObservationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSatelliteTrack,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestSatelliteTrack = defineCreateObjectAction({
  objectType: objSatelliteTrack,
  apiName: "ingest-satellite-track",
  displayName: "Ingest Satellite Track",
  description: "Ingest a new satellite orbital track from the R2 Data Catalog into the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    satelliteName: reqStr(),
    noradId: reqInt(),
    ingestedAt: reqTs(),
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
  description: "Flag a seismic event for manual review and escalation.",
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
  description: "Update the latest position data for an aircraft from ADS-B ingestion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    icao24: reqStr(),
    callsign: reqStr(),
    altitudeMeters: reqDbl(),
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
  description: "Remove stale vessel track data beyond the configured retention window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mmsi: reqInt(),
    vesselName: reqStr(),
    headingDegrees: reqDbl(),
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
  description: "Confirm a wildfire observation after ground-truth validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fireName: reqStr(),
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
  description: "Advance the weather forecast playback to the next temporal slice.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    forecastHour: reqInt(),
    pressurePa: reqDbl(),
    windSpeedMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
