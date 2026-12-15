import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmWildfireObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brightnessK: {
      displayName: 'BrightnessK';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    confidence: {
      displayName: 'Confidence';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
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
    fireSatellite: {
      displayName: 'FireSatellite';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
  };

  /**
   * Sets the confirmed flag on a fire detection after ground-truth validation, enabling propagation to the globe renderer.
   */
  export interface Params {
    readonly brightnessK: ActionParam.PrimitiveType<'double'>;

    readonly confidence: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fireSatellite: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the confirmed flag on a fire detection after ground-truth validation, enabling propagation to the globe renderer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmWildfireObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmWildfireObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the confirmed flag on a fire detection after ground-truth validation, enabling propagation to the globe renderer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} brightnessK
 * @param {ActionParam.PrimitiveType<"double">} confidence
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fireSatellite
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmWildfireObservation extends ActionDefinition<confirmWildfireObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmWildfireObservation';
    description: 'Sets the confirmed flag on a fire detection after ground-truth validation, enabling propagation to the globe renderer.';
    displayName: 'Confirm Wildfire Observation';
    modifiedEntities: {
      WildfireObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmWildfireObservation.ParamsDefinition;
    rid: 'ri.action.confirm-wildfire-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-wildfire-observation';

    signatures: confirmWildfireObservation.Signatures;
  };
  apiName: 'confirmWildfireObservation';
  type: 'action';
  unsanitizedApiName: 'confirm-wildfire-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmWildfireObservation: confirmWildfireObservation = {
  apiName: 'confirmWildfireObservation',
  type: 'action',
  unsanitizedApiName: 'confirm-wildfire-observation',
  osdkMetadata: $osdkMetadata,
};
