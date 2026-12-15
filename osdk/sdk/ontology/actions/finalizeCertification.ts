import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerHash: {
      displayName: 'AuditLedgerHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    certificationDate: {
      displayName: 'CertificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completionPercentage: {
      displayName: 'CompletionPercentage';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinalized: {
      displayName: 'IsFinalized';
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
   * Finalizes a student certification record, computing completion percentage and writing the audit ledger hash.
   */
  export interface Params {
    readonly auditLedgerHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly certificationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly completionPercentage: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes a student certification record, computing completion percentage and writing the audit ledger hash.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes a student certification record, computing completion percentage and writing the audit ledger hash.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditLedgerHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} certificationDate
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"double">} completionPercentage
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeCertification extends ActionDefinition<finalizeCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeCertification';
    description: 'Finalizes a student certification record, computing completion percentage and writing the audit ledger hash.';
    displayName: 'Finalize Certification';
    modifiedEntities: {
      CertificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeCertification.ParamsDefinition;
    rid: 'ri.action.finalize-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-certification';

    signatures: finalizeCertification.Signatures;
  };
  apiName: 'finalizeCertification';
  type: 'action';
  unsanitizedApiName: 'finalize-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeCertification: finalizeCertification = {
  apiName: 'finalizeCertification',
  type: 'action',
  unsanitizedApiName: 'finalize-certification',
  osdkMetadata: $osdkMetadata,
};
