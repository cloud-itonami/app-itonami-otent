<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-otent — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-otent-v1`
- **Display Name**: Otent Spatial Observation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `otentSpatialObservationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `otentSpatialObservationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SatelliteTrack` (PK: `entityId`) — A satellite orbital track ingested from CelesTrak via the otent pipeline, representing a single satellite's position over time.
- `SeismicEvent` (PK: `entityId`) — An earthquake or seismic event recorded by USGS and ingested through the otent data lake pipeline.
- `AircraftPosition` (PK: `entityId`) — Aircraft position report ingested from OpenSky Network via the otent pipeline, representing live ADS-B data.
- `VesselTrack` (PK: `entityId`) — Maritime vessel track ingested from AIS data via the otent pipeline, representing ship movement over time.
- `WildfireObservation` (PK: `entityId`) — A wildfire observation ingested from NASA FIRMS via the otent pipeline, representing active fire detection.
- `WeatherForecastSlice` (PK: `entityId`) — A GFS weather forecast slice ingested via the otent pipeline, representing a temporal slice of atmospheric data for 3D rendering.
