import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeIntegrityCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkId: {
      displayName: 'CheckId';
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
    entriesVerified: {
      displayName: 'EntriesVerified';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    mismatchesFound: {
      displayName: 'MismatchesFound';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    performedAt: {
      displayName: 'PerformedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    runId: {
      displayName: 'RunId';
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
  };

  /**
   * Run a SHA-256 verification pass across all catalog entries and record the results.
   */
  export interface Params {
    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entriesVerified: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mismatchesFound: ActionParam.PrimitiveType<'integer'>;

    readonly passed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly performedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a SHA-256 verification pass across all catalog entries and record the results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeIntegrityCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeIntegrityCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a SHA-256 verification pass across all catalog entries and record the results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} entriesVerified
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} mismatchesFound
 * @param {ActionParam.PrimitiveType<"boolean">} [passed]
 * @param {ActionParam.PrimitiveType<"timestamp">} performedAt
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeIntegrityCheck extends ActionDefinition<executeIntegrityCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeIntegrityCheck';
    description: 'Run a SHA-256 verification pass across all catalog entries and record the results.';
    displayName: 'Execute Integrity Check';
    modifiedEntities: {
      IntegrityCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: executeIntegrityCheck.ParamsDefinition;
    rid: 'ri.action.execute-integrity-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-integrity-check';

    signatures: executeIntegrityCheck.Signatures;
  };
  apiName: 'executeIntegrityCheck';
  type: 'action';
  unsanitizedApiName: 'execute-integrity-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeIntegrityCheck: executeIntegrityCheck = {
  apiName: 'executeIntegrityCheck',
  type: 'action',
  unsanitizedApiName: 'execute-integrity-check',
  osdkMetadata: $osdkMetadata,
};
