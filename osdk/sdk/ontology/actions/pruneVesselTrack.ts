import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pruneVesselTrack {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    headingDegrees: {
      displayName: 'HeadingDegrees';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lastSeenAt: {
      displayName: 'LastSeenAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mmsi: {
      displayName: 'Mmsi';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    speedKnots: {
      displayName: 'SpeedKnots';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    vesselName: {
      displayName: 'VesselName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Remove stale vessel track data beyond the configured retention window.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headingDegrees: ActionParam.PrimitiveType<'double'>;

    readonly lastSeenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mmsi: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly speedKnots?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Remove stale vessel track data beyond the configured retention window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pruneVesselTrack.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pruneVesselTrack.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Remove stale vessel track data beyond the configured retention window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} headingDegrees
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSeenAt]
 * @param {ActionParam.PrimitiveType<"integer">} mmsi
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [speedKnots]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselName
 */
export interface pruneVesselTrack extends ActionDefinition<pruneVesselTrack.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pruneVesselTrack';
    description: 'Remove stale vessel track data beyond the configured retention window.';
    displayName: 'Prune Vessel Track';
    modifiedEntities: {
      VesselTrack: {
        created: true;
        modified: false;
      };
    };
    parameters: pruneVesselTrack.ParamsDefinition;
    rid: 'ri.action.prune-vessel-track';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'prune-vessel-track';

    signatures: pruneVesselTrack.Signatures;
  };
  apiName: 'pruneVesselTrack';
  type: 'action';
  unsanitizedApiName: 'prune-vessel-track';
  osdkMetadata: typeof $osdkMetadata;
}

export const pruneVesselTrack: pruneVesselTrack = {
  apiName: 'pruneVesselTrack',
  type: 'action',
  unsanitizedApiName: 'prune-vessel-track',
  osdkMetadata: $osdkMetadata,
};
