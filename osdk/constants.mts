export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gov.sec.edgar" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gov-sec-edgar-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.govsecedgararchive" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGovSecEdgar" as const;
export const ONTOLOGY_DISPLAY_NAME = "SEC EDGAR Company Facts Archive" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving raw SEC EDGAR XBRL companyfacts JSON snapshots and their source catalog metadata, enabling integrity verification and downstream market-intel ingestion." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gov-sec-edgar-archive-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CompanyFiling": "cik",
  "RawFactSnapshot": "snapshotId",
  "SourceCatalogEntry": "entryId",
  "IngestionRun": "runId",
  "IntegrityCheck": "checkId"
} as const;
export const ACTION_BINDINGS = {
  "register-company-filing": {
    "objectType": "CompanyFiling",
    "primaryKey": "cik"
  },
  "capture-raw-snapshot": {
    "objectType": "RawFactSnapshot",
    "primaryKey": "snapshotId"
  },
  "upsert-catalog-entry": {
    "objectType": "SourceCatalogEntry",
    "primaryKey": "entryId"
  },
  "record-ingestion-run": {
    "objectType": "IngestionRun",
    "primaryKey": "runId"
  },
  "execute-integrity-check": {
    "objectType": "IntegrityCheck",
    "primaryKey": "checkId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
