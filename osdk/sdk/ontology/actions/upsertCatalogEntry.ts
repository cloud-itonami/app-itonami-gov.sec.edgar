import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace upsertCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogVersion: {
      displayName: 'CatalogVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    cik: {
      displayName: 'Cik';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    companyName: {
      displayName: 'CompanyName';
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
    entryId: {
      displayName: 'EntryId';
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
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sha256Hash: {
      displayName: 'Sha256Hash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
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
   * Create or update a source-catalog.edn entry, recomputing SHA-256 from the actual file on disk.
   */
  export interface Params {
    readonly catalogVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly cik: ActionParam.PrimitiveType<'string'>;

    readonly companyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sha256Hash?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a source-catalog.edn entry, recomputing SHA-256 from the actual file on disk.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: upsertCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<upsertCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a source-catalog.edn entry, recomputing SHA-256 from the actual file on disk.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [catalogVersion]
 * @param {ActionParam.PrimitiveType<"string">} cik
 * @param {ActionParam.PrimitiveType<"string">} companyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} retrievedAt
 * @param {ActionParam.PrimitiveType<"string">} [sha256Hash]
 * @param {ActionParam.PrimitiveType<"string">} [snapshotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface upsertCatalogEntry extends ActionDefinition<upsertCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'upsertCatalogEntry';
    description: 'Create or update a source-catalog.edn entry, recomputing SHA-256 from the actual file on disk.';
    displayName: 'Upsert Catalog Entry';
    modifiedEntities: {
      SourceCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: upsertCatalogEntry.ParamsDefinition;
    rid: 'ri.action.upsert-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'upsert-catalog-entry';

    signatures: upsertCatalogEntry.Signatures;
  };
  apiName: 'upsertCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'upsert-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const upsertCatalogEntry: upsertCatalogEntry = {
  apiName: 'upsertCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'upsert-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
