export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gov.sec.edgar" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gov-sec-edgar-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.govsecedgararchive" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGovSecEdgar" as const;
export const ONTOLOGY_DISPLAY_NAME = "SEC EDGAR Company Facts Archive" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving raw SEC EDGAR XBRL companyfacts JSON snapshots, source catalog entries, ingestion runs, integrity checks, and company filing records within the cloud-itonami DataLad dataset." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "govSecEdgarArchiveToRepositoryAnchor",
    "fromObject": "RawFactSnapshot",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "govSecEdgarArchiveToCanonicalParent",
    "fromObject": "RawFactSnapshot",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/gov-sec-edgar-archive-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RawFactSnapshot": "entityId",
  "SourceCatalogEntry": "entityId",
  "IngestionRun": "entityId",
  "IntegrityCheck": "entityId",
  "CompanyFiling": "entityId",
  "CaptureSnapshot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-company-filing": {
    "objectType": "CompanyFiling",
    "primaryKey": "entityId"
  },
  "record-ingestion-run": {
    "objectType": "IngestionRun",
    "primaryKey": "entityId"
  },
  "execute-integrity-check": {
    "objectType": "IntegrityCheck",
    "primaryKey": "entityId"
  },
  "capture-raw-snapshot": {
    "objectType": "CaptureSnapshot",
    "primaryKey": "entityId"
  },
  "upsert-catalog-entry": {
    "objectType": "SourceCatalogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
