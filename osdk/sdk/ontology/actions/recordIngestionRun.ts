import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordIngestionRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allByteIdentical: {
      displayName: 'AllByteIdentical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    archiveDir: {
      displayName: 'ArchiveDir';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cikCount: {
      displayName: 'CikCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Log a completed ingestion pipeline execution with timing, CIK count, and byte-identity status.
   */
  export interface Params {
    readonly allByteIdentical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly archiveDir?: ActionParam.PrimitiveType<'string'> | null;

    readonly cikCount: ActionParam.PrimitiveType<'integer'>;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a completed ingestion pipeline execution with timing, CIK count, and byte-identity status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordIngestionRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordIngestionRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a completed ingestion pipeline execution with timing, CIK count, and byte-identity status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allByteIdentical]
 * @param {ActionParam.PrimitiveType<"string">} [archiveDir]
 * @param {ActionParam.PrimitiveType<"integer">} cikCount
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordIngestionRun extends ActionDefinition<recordIngestionRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordIngestionRun';
    description: 'Log a completed ingestion pipeline execution with timing, CIK count, and byte-identity status.';
    displayName: 'Record Ingestion Run';
    modifiedEntities: {
      IngestionRun: {
        created: true;
        modified: false;
      };
    };
    parameters: recordIngestionRun.ParamsDefinition;
    rid: 'ri.action.record-ingestion-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-ingestion-run';

    signatures: recordIngestionRun.Signatures;
  };
  apiName: 'recordIngestionRun';
  type: 'action';
  unsanitizedApiName: 'record-ingestion-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordIngestionRun: recordIngestionRun = {
  apiName: 'recordIngestionRun',
  type: 'action',
  unsanitizedApiName: 'record-ingestion-run',
  osdkMetadata: $osdkMetadata,
};
