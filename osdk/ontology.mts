import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRawFactSnapshot = defineObject({
  apiName: "RawFactSnapshot",
  displayName: "Raw Fact Snapshot",
  pluralDisplayName: "Raw Fact Snapshots",
  description: "An immutable byte-for-byte preservation of a SEC EDGAR companyfacts API response for a single CIK.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cikIdentifier: str(),
    entityName: str(),
    snapshotTimestamp: ts(),
    sha256Digest: str(),
    byteLength: int(),
    isByteIdentical: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A catalog record in raw/source-catalog.edn tracking CIK, entity name, retrieval date, and SHA-256 for each archived companyfacts file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cikIdentifier: str(),
    entityName: str(),
    retrievalDate: ts(),
    sha256Digest: str(),
    catalogVersion: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestionRun = defineObject({
  apiName: "IngestionRun",
  displayName: "Ingestion Run",
  pluralDisplayName: "Ingestion Runs",
  description: "A record of a single execution of the market-intel ingestion pipeline against the SEC EDGAR API.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runIdentifier: str(),
    startedAt: ts(),
    completedAt: ts(),
    cikCountProcessed: int(),
    allByteIdentical: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrityCheck = defineObject({
  apiName: "IntegrityCheck",
  displayName: "Integrity Check",
  pluralDisplayName: "Integrity Checks",
  description: "A verification pass confirming SHA-256 digests in the source catalog match actual file contents on disk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkIdentifier: str(),
    checkedAt: ts(),
    entriesVerified: int(),
    entriesPassed: int(),
    entriesFailed: int(),
    allPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyFiling = defineObject({
  apiName: "CompanyFiling",
  displayName: "Company Filing",
  pluralDisplayName: "Company Filings",
  description: "A logical record representing a single SEC filing event for a company, linking to the raw fact snapshot and catalog entry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cikIdentifier: str(),
    filingType: str(),
    filingDate: ts(),
    entityName: str(),
    isLatestFiling: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaptureSnapshot = defineObject({
  apiName: "CaptureSnapshot",
  displayName: "Capture Snapshot",
  pluralDisplayName: "Capture Snapshots",
  description: "An action record tracking the capture of a raw JSON snapshot from the SEC EDGAR API during an ingestion run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cikIdentifier: str(),
    capturedAt: ts(),
    responseStatus: str(),
    sha256Digest: str(),
    isReusedResponse: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasRawSnapshot = defineLink({
  apiName: "hasRawSnapshot",
  one: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "rawSnapshots",
      displayName: "rawSnapshots",
      pluralDisplayName: "rawSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawFactSnapshot,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedByRun = defineLink({
  apiName: "producedByRun",
  one: {
    object: objRawFactSnapshot,
    metadata: {
      apiName: "ingestionRuns",
      displayName: "ingestionRuns",
      pluralDisplayName: "ingestionRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIngestionRun,
    metadata: {
      apiName: "rawSnapshot",
      displayName: "rawSnapshot",
      pluralDisplayName: "rawSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifiedByCheck = defineLink({
  apiName: "verifiedByCheck",
  one: {
    object: objSourceCatalogEntry,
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
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRelatesToFiling = defineLink({
  apiName: "relatesToFiling",
  one: {
    object: objRawFactSnapshot,
    metadata: {
      apiName: "companyFilings",
      displayName: "companyFilings",
      pluralDisplayName: "companyFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyFiling,
    metadata: {
      apiName: "rawSnapshot",
      displayName: "rawSnapshot",
      pluralDisplayName: "rawSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggeredCapture = defineLink({
  apiName: "triggeredCapture",
  one: {
    object: objIngestionRun,
    metadata: {
      apiName: "captureSnapshots",
      displayName: "captureSnapshots",
      pluralDisplayName: "captureSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaptureSnapshot,
    metadata: {
      apiName: "ingestionRun",
      displayName: "ingestionRun",
      pluralDisplayName: "ingestionRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "govSecEdgarArchiveToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "govSecEdgarArchiveGovernedRecords",
      displayName: "govSecEdgarArchiveGovernedRecords",
      pluralDisplayName: "govSecEdgarArchiveGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawFactSnapshot,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "govSecEdgarArchiveToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "govSecEdgarArchiveDomainItems",
      displayName: "govSecEdgarArchiveDomainItems",
      pluralDisplayName: "govSecEdgarArchiveDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawFactSnapshot,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCompanyFiling = defineCreateObjectAction({
  objectType: objCompanyFiling,
  apiName: "register-company-filing",
  displayName: "Register Company Filing",
  description: "Registers a new SEC filing event for a company, linking it to the corresponding raw fact snapshot and source catalog entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cikIdentifier: reqStr(),
    filingType: reqStr(),
    filingDate: reqTs(),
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
  description: "Creates or updates an ingestion run record capturing pipeline execution metadata including CIK count and byte-identity status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runIdentifier: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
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
  description: "Initiates a SHA-256 verification pass across all source catalog entries against their corresponding files on disk.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkIdentifier: reqStr(),
    checkedAt: reqTs(),
    entriesVerified: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureRawSnapshot = defineCreateObjectAction({
  objectType: objCaptureSnapshot,
  apiName: "capture-raw-snapshot",
  displayName: "Capture Raw Snapshot",
  description: "Records the capture of a raw JSON response from the SEC EDGAR companyfacts API for a specific CIK.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cikIdentifier: reqStr(),
    capturedAt: reqTs(),
    responseStatus: reqStr(),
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
  description: "Creates or updates a source catalog entry with the current SHA-256 digest computed from the actual file on disk.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cikIdentifier: reqStr(),
    entityName: reqStr(),
    retrievalDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
