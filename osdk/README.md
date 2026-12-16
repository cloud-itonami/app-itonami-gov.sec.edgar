<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-gov.sec.edgar — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-gov-sec-edgar-v1`
- **Display Name**: SEC EDGAR Company Facts Archive
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `govSecEdgarArchiveToRepositoryAnchor` -> `gov.RepositoryAnchor`, `govSecEdgarArchiveToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RawFactSnapshot` (PK: `entityId`) — An immutable byte-for-byte preservation of a SEC EDGAR companyfacts API response for a single CIK.
- `SourceCatalogEntry` (PK: `entityId`) — A catalog record in raw/source-catalog.edn tracking CIK, entity name, retrieval date, and SHA-256 for each archived companyfacts file.
- `IngestionRun` (PK: `entityId`) — A record of a single execution of the market-intel ingestion pipeline against the SEC EDGAR API.
- `IntegrityCheck` (PK: `entityId`) — A verification pass confirming SHA-256 digests in the source catalog match actual file contents on disk.
- `CompanyFiling` (PK: `entityId`) — A logical record representing a single SEC filing event for a company, linking to the raw fact snapshot and catalog entry.
- `CaptureSnapshot` (PK: `entityId`) — An action record tracking the capture of a raw JSON snapshot from the SEC EDGAR API during an ingestion run.
