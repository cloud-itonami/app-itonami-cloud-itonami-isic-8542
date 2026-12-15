import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryAssessment } from './RegulatoryAssessment.js';
import type { CertificationRecord } from './CertificationRecord.js';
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

export namespace ChildPerformerPermit {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'expiryDate'
    | 'governanceStatus'
    | 'guardianConsentObtained'
    | 'issuedDate'
    | 'permitLevel'
    | 'screeningPassed'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly certificationRecords: CertificationRecord.ObjectSet;
    readonly regulatoryAssessment: $SingleLinkAccessor<RegulatoryAssessment>;
  }

  export interface Props {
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GuardianConsentObtained'
     */
    readonly guardianConsentObtained: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedDate'
     */
    readonly issuedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PermitLevel'
     */
    readonly permitLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningPassed'
     */
    readonly screeningPassed: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ChildPerformerPermit, ChildPerformerPermit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChildPerformerPermit.Props = keyof ChildPerformerPermit.Props,
  > = $Osdk.Instance<ChildPerformerPermit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChildPerformerPermit.Props = keyof ChildPerformerPermit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChildPerformerPermit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChildPerformerPermit';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChildPerformerPermit.ObjectSet;
    props: ChildPerformerPermit.Props;
    linksType: ChildPerformerPermit.Links;
    strictProps: ChildPerformerPermit.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ChildPerformerPermit';
    description: 'A permit issued to a minor cultural-education participant for performance activities.';
    displayName: 'Child Performer Permit';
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
      certificationRecords: $ObjectMetadata.Link<CertificationRecord, true>;
      regulatoryAssessment: $ObjectMetadata.Link<RegulatoryAssessment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GuardianConsentObtained'
       */
      guardianConsentObtained: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedDate'
       */
      issuedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitLevel'
       */
      permitLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningPassed'
       */
      screeningPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.ChildPerformerPermit';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ChildPerformerPermit = {
  type: 'object',
  apiName: 'ChildPerformerPermit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChildPerformerPermit',
  },
} satisfies ChildPerformerPermit & { internalDoNotUseMetadata: { rid: string } } as ChildPerformerPermit;
