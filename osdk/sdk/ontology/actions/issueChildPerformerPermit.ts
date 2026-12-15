import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueChildPerformerPermit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    guardianConsentObtained: {
      displayName: 'GuardianConsentObtained';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedDate: {
      displayName: 'IssuedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    permitLevel: {
      displayName: 'PermitLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningPassed: {
      displayName: 'ScreeningPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Issues a child-performer permit after successful screening and guardian consent verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guardianConsentObtained?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly permitLevel: ActionParam.PrimitiveType<'string'>;

    readonly screeningPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a child-performer permit after successful screening and guardian consent verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueChildPerformerPermit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueChildPerformerPermit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a child-performer permit after successful screening and guardian consent verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [guardianConsentObtained]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedDate
 * @param {ActionParam.PrimitiveType<"string">} permitLevel
 * @param {ActionParam.PrimitiveType<"boolean">} [screeningPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueChildPerformerPermit extends ActionDefinition<issueChildPerformerPermit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueChildPerformerPermit';
    description: 'Issues a child-performer permit after successful screening and guardian consent verification.';
    displayName: 'Issue Child Performer Permit';
    modifiedEntities: {
      ChildPerformerPermit: {
        created: true;
        modified: false;
      };
    };
    parameters: issueChildPerformerPermit.ParamsDefinition;
    rid: 'ri.action.issue-child-performer-permit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-child-performer-permit';

    signatures: issueChildPerformerPermit.Signatures;
  };
  apiName: 'issueChildPerformerPermit';
  type: 'action';
  unsanitizedApiName: 'issue-child-performer-permit';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueChildPerformerPermit: issueChildPerformerPermit = {
  apiName: 'issueChildPerformerPermit',
  type: 'action',
  unsanitizedApiName: 'issue-child-performer-permit',
  osdkMetadata: $osdkMetadata,
};
