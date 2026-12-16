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
    allPassed: {
      displayName: 'AllPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkIdentifier: {
      displayName: 'CheckIdentifier';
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
    entriesFailed: {
      displayName: 'EntriesFailed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    entriesPassed: {
      displayName: 'EntriesPassed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
  };

  /**
   * Initiates a SHA-256 verification pass across all source catalog entries against their corresponding files on disk.
   */
  export interface Params {
    readonly allPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entriesFailed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly entriesPassed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly entriesVerified: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a SHA-256 verification pass across all source catalog entries against their corresponding files on disk.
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
 * Initiates a SHA-256 verification pass across all source catalog entries against their corresponding files on disk.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allPassed]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} checkedAt
 * @param {ActionParam.PrimitiveType<"string">} checkIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [entriesFailed]
 * @param {ActionParam.PrimitiveType<"integer">} [entriesPassed]
 * @param {ActionParam.PrimitiveType<"integer">} entriesVerified
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeIntegrityCheck extends ActionDefinition<executeIntegrityCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeIntegrityCheck';
    description: 'Initiates a SHA-256 verification pass across all source catalog entries against their corresponding files on disk.';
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
