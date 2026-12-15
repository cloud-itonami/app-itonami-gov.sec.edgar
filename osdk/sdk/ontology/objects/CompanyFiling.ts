import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RawFactSnapshot } from './RawFactSnapshot.js';
import type { SourceCatalogEntry } from './SourceCatalogEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CompanyFiling {
  export type PropertyKeys =
    | 'cik'
    | 'companyName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'filingCount'
    | 'governanceStatus'
    | 'isActive'
    | 'lastFilingDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly catalogEntries: SourceCatalogEntry.ObjectSet;
    readonly snapshots: RawFactSnapshot.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Cik'
     */
    readonly cik: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CompanyName'
     */
    readonly companyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingCount'
     */
    readonly filingCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastFilingDate'
     */
    readonly lastFilingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CompanyFiling, CompanyFiling.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CompanyFiling.Props = keyof CompanyFiling.Props,
  > = $Osdk.Instance<CompanyFiling, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CompanyFiling.Props = keyof CompanyFiling.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CompanyFiling extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CompanyFiling';
  primaryKeyApiName: 'cik';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CompanyFiling.ObjectSet;
    props: CompanyFiling.Props;
    linksType: CompanyFiling.Links;
    strictProps: CompanyFiling.StrictProps;
    requiredProps: 'cik';
    apiName: 'CompanyFiling';
    description: 'A US-registered company identified by its SEC Central Index Key (CIK), representing the subject of EDGAR filings.';
    displayName: 'SEC Filing Entity';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      catalogEntries: $ObjectMetadata.Link<SourceCatalogEntry, true>;
      snapshots: $ObjectMetadata.Link<RawFactSnapshot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cik';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Cik'
       */
      cik: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompanyName'
       */
      companyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingCount'
       */
      filingCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastFilingDate'
       */
      lastFilingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CompanyFiling';
    status: 'ACTIVE';
    titleProperty: 'cik';
    type: 'object';
    visibility: undefined;
  };
}

export const CompanyFiling = {
  type: 'object',
  apiName: 'CompanyFiling',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cik',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CompanyFiling',
  },
} satisfies CompanyFiling & { internalDoNotUseMetadata: { rid: string } } as CompanyFiling;
