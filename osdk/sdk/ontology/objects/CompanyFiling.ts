import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RawFactSnapshot } from './RawFactSnapshot.js';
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
    | 'canonicalTargetId'
    | 'cikIdentifier'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'entityName'
    | 'executionMode'
    | 'filingDate'
    | 'filingType'
    | 'governanceStatus'
    | 'isLatestFiling'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly rawSnapshot: $SingleLinkAccessor<RawFactSnapshot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CikIdentifier'
     */
    readonly cikIdentifier: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EntityName'
     */
    readonly entityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingDate'
     */
    readonly filingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingType'
     */
    readonly filingType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsLatestFiling'
     */
    readonly isLatestFiling: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CompanyFiling.ObjectSet;
    props: CompanyFiling.Props;
    linksType: CompanyFiling.Links;
    strictProps: CompanyFiling.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CompanyFiling';
    description: 'A logical record representing a single SEC filing event for a company, linking to the raw fact snapshot and catalog entry.';
    displayName: 'Company Filing';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      rawSnapshot: $ObjectMetadata.Link<RawFactSnapshot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CikIdentifier'
       */
      cikIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityName'
       */
      entityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingDate'
       */
      filingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingType'
       */
      filingType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsLatestFiling'
       */
      isLatestFiling: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CompanyFiling = {
  type: 'object',
  apiName: 'CompanyFiling',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CompanyFiling',
  },
} satisfies CompanyFiling & { internalDoNotUseMetadata: { rid: string } } as CompanyFiling;
