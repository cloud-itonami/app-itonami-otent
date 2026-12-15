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
    courseDeg: {
      displayName: 'CourseDeg';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    mmsi: {
      displayName: 'Mmsi';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    positionedAt: {
      displayName: 'PositionedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    speedKnots: {
      displayName: 'SpeedKnots';
      multiplicity: false;
      nullable: false;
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
   * Marks a vessel track as stale when no AIS fix has been received within the configured TTL, removing it from the globe render.
   */
  export interface Params {
    readonly courseDeg?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mmsi: ActionParam.PrimitiveType<'integer'>;

    readonly positionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly speedKnots: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a vessel track as stale when no AIS fix has been received within the configured TTL, removing it from the globe render.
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
 * Marks a vessel track as stale when no AIS fix has been received within the configured TTL, removing it from the globe render.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [courseDeg]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} mmsi
 * @param {ActionParam.PrimitiveType<"timestamp">} [positionedAt]
 * @param {ActionParam.PrimitiveType<"double">} speedKnots
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselName
 */
export interface pruneVesselTrack extends ActionDefinition<pruneVesselTrack.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pruneVesselTrack';
    description: 'Marks a vessel track as stale when no AIS fix has been received within the configured TTL, removing it from the globe render.';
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
