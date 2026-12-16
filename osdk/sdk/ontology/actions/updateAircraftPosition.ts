import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateAircraftPosition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    altitudeMeters: {
      displayName: 'AltitudeMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    callsign: {
      displayName: 'Callsign';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    icao24: {
      displayName: 'Icao24';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastSeenAt: {
      displayName: 'LastSeenAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    velocityMs: {
      displayName: 'VelocityMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Update the latest position data for an aircraft from ADS-B ingestion.
   */
  export interface Params {
    readonly altitudeMeters: ActionParam.PrimitiveType<'double'>;

    readonly callsign: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly icao24: ActionParam.PrimitiveType<'string'>;

    readonly lastSeenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly velocityMs?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the latest position data for an aircraft from ADS-B ingestion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateAircraftPosition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateAircraftPosition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the latest position data for an aircraft from ADS-B ingestion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} altitudeMeters
 * @param {ActionParam.PrimitiveType<"string">} callsign
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} icao24
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSeenAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [velocityMs]
 */
export interface updateAircraftPosition extends ActionDefinition<updateAircraftPosition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateAircraftPosition';
    description: 'Update the latest position data for an aircraft from ADS-B ingestion.';
    displayName: 'Update Aircraft Position';
    modifiedEntities: {
      AircraftPosition: {
        created: true;
        modified: false;
      };
    };
    parameters: updateAircraftPosition.ParamsDefinition;
    rid: 'ri.action.update-aircraft-position';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-aircraft-position';

    signatures: updateAircraftPosition.Signatures;
  };
  apiName: 'updateAircraftPosition';
  type: 'action';
  unsanitizedApiName: 'update-aircraft-position';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateAircraftPosition: updateAircraftPosition = {
  apiName: 'updateAircraftPosition',
  type: 'action',
  unsanitizedApiName: 'update-aircraft-position',
  osdkMetadata: $osdkMetadata,
};
