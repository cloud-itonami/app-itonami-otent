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
    altitudeM: {
      displayName: 'AltitudeM';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    callsign: {
      displayName: 'Callsign';
      multiplicity: false;
      nullable: false;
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
    headingDeg: {
      displayName: 'HeadingDeg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    icao24: {
      displayName: 'Icao24';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportedAt: {
      displayName: 'ReportedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Refreshes the altitude, velocity and heading of an aircraft position record from the latest OpenSky ingest.
   */
  export interface Params {
    readonly altitudeM: ActionParam.PrimitiveType<'integer'>;

    readonly callsign: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headingDeg?: ActionParam.PrimitiveType<'double'> | null;

    readonly icao24: ActionParam.PrimitiveType<'string'>;

    readonly reportedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly velocityMs?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Refreshes the altitude, velocity and heading of an aircraft position record from the latest OpenSky ingest.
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
 * Refreshes the altitude, velocity and heading of an aircraft position record from the latest OpenSky ingest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} altitudeM
 * @param {ActionParam.PrimitiveType<"string">} callsign
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [headingDeg]
 * @param {ActionParam.PrimitiveType<"string">} icao24
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [velocityMs]
 */
export interface updateAircraftPosition extends ActionDefinition<updateAircraftPosition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateAircraftPosition';
    description: 'Refreshes the altitude, velocity and heading of an aircraft position record from the latest OpenSky ingest.';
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
