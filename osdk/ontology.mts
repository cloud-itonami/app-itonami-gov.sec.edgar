import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-gov.sec.edgar under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCompanyFiling = defineObject({
  apiName: "CompanyFiling",
  displayName: "SEC Filing Entity",
  pluralDisplayName: "SEC Filing Entitys",
  description: "A US-registered company identified by its SEC Central Index Key (CIK), representing the subject of EDGAR filings.",
  primaryKeyPropertyApiName: "cik",
  titlePropertyApiName: "cik",
  implementsInterfaces: interfaceMapping,
  properties: {
    cik: str(),
    companyName: str(),
    filingCount: int(),
    lastFilingDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRawFactSnapshot = defineObject({
  apiName: "RawFactSnapshot",
  displayName: "Raw Company Facts Snapshot",
  pluralDisplayName: "Raw Company Facts Snapshots",
  description: "An immutable JSON snapshot of SEC EDGAR companyfacts API response for a single CIK, stored verbatim without transformation.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    cik: str(),
    retrievedAt: ts(),
    sha256Hash: str(),
    byteSize: int(),
    isVerified: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A single entry in the source-catalog.edn file recording CIK, company name, retrieval date, and SHA-256 for a raw fact snapshot.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    cik: str(),
    companyName: str(),
    retrievedAt: ts(),
    sha256Hash: str(),
    catalogVersion: int(),
    snapshotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestionRun = defineObject({
  apiName: "IngestionRun",
  displayName: "Ingestion Pipeline Run",
  pluralDisplayName: "Ingestion Pipeline Runs",
  description: "A single execution of the market-intel ingestion pipeline that writes raw companyfacts snapshots to this archive repository.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    cikCount: int(),
    allByteIdentical: bool(),
    archiveDir: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrityCheck = defineObject({
  apiName: "IntegrityCheck",
  displayName: "Integrity Verification",
  pluralDisplayName: "Integrity Verifications",
  description: "A verification record confirming that stored SHA-256 hashes in the source catalog match the actual file contents on disk.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    performedAt: ts(),
    entriesVerified: int(),
    mismatchesFound: int(),
    passed: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCikHasSnapshot = defineLink({
  apiName: "cikHasSnapshot",
  one: {
    object: objCompanyFiling,
    metadata: {
      apiName: "snapshots",
      displayName: "snapshots",
      pluralDisplayName: "snapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawFactSnapshot,
    metadata: {
      apiName: "filing",
      displayName: "filing",
      pluralDisplayName: "filing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cik",
});

export const linkCikHasCatalogEntry = defineLink({
  apiName: "cikHasCatalogEntry",
  one: {
    object: objCompanyFiling,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "filing",
      displayName: "filing",
      pluralDisplayName: "filing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cik",
});

export const linkSnapshotLinkedToCatalogEntry = defineLink({
  apiName: "snapshotLinkedToCatalogEntry",
  one: {
    object: objRawFactSnapshot,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "snapshots",
      displayName: "snapshots",
      pluralDisplayName: "snapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkRunProducedSnapshots = defineLink({
  apiName: "runProducedSnapshots",
  one: {
    object: objIngestionRun,
    metadata: {
      apiName: "snapshots",
      displayName: "snapshots",
      pluralDisplayName: "snapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawFactSnapshot,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunTriggeredIntegrityCheck = defineLink({
  apiName: "runTriggeredIntegrityCheck",
  one: {
    object: objIngestionRun,
    metadata: {
      apiName: "integrityChecks",
      displayName: "integrityChecks",
      pluralDisplayName: "integrityChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrityCheck,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const actionRegisterCompanyFiling = defineCreateObjectAction({
  objectType: objCompanyFiling,
  apiName: "register-company-filing",
  displayName: "Register Company Filing",
  description: "Register a new SEC-identified company (CIK) into the archive ontology with initial metadata.",
  status: "active",
  parameterConfiguration: {
    cik: reqStr(),
    companyName: reqStr(),
    filingCount: reqInt(),
    lastFilingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureRawSnapshot = defineCreateObjectAction({
  objectType: objRawFactSnapshot,
  apiName: "capture-raw-snapshot",
  displayName: "Capture Raw Snapshot",
  description: "Record a new raw companyfacts JSON snapshot with its SHA-256 hash and retrieval metadata.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    cik: reqStr(),
    retrievedAt: reqTs(),
    sha256Hash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpsertCatalogEntry = defineCreateObjectAction({
  objectType: objSourceCatalogEntry,
  apiName: "upsert-catalog-entry",
  displayName: "Upsert Catalog Entry",
  description: "Create or update a source-catalog.edn entry, recomputing SHA-256 from the actual file on disk.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    cik: reqStr(),
    companyName: reqStr(),
    retrievedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordIngestionRun = defineCreateObjectAction({
  objectType: objIngestionRun,
  apiName: "record-ingestion-run",
  displayName: "Record Ingestion Run",
  description: "Log a completed ingestion pipeline execution with timing, CIK count, and byte-identity status.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    cikCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteIntegrityCheck = defineCreateObjectAction({
  objectType: objIntegrityCheck,
  apiName: "execute-integrity-check",
  displayName: "Execute Integrity Check",
  description: "Run a SHA-256 verification pass across all catalog entries and record the results.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    performedAt: reqTs(),
    entriesVerified: reqInt(),
    mismatchesFound: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
