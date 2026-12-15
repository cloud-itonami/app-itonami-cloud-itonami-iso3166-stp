import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRegistryRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    companyRegistrationNumber: {
      displayName: 'CompanyRegistrationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredEntityName: {
      displayName: 'RegisteredEntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Queries the DGRN Guiché Único para Empresas to verify or refresh the commercial/company registration status for a supplier.
   */
  export interface Params {
    readonly companyRegistrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredEntityName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Queries the DGRN Guiché Único para Empresas to verify or refresh the commercial/company registration status for a supplier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRegistryRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRegistryRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Queries the DGRN Guiché Único para Empresas to verify or refresh the commercial/company registration status for a supplier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} companyRegistrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [jurisdictionCode]
 * @param {ActionParam.PrimitiveType<"string">} registeredEntityName
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyRegistryRecord extends ActionDefinition<verifyRegistryRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRegistryRecord';
    description: 'Queries the DGRN Guiché Único para Empresas to verify or refresh the commercial/company registration status for a supplier.';
    displayName: 'Verify Registry Record';
    modifiedEntities: {
      RegistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRegistryRecord.ParamsDefinition;
    rid: 'ri.action.verify-registry-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-registry-record';

    signatures: verifyRegistryRecord.Signatures;
  };
  apiName: 'verifyRegistryRecord';
  type: 'action';
  unsanitizedApiName: 'verify-registry-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRegistryRecord: verifyRegistryRecord = {
  apiName: 'verifyRegistryRecord',
  type: 'action',
  unsanitizedApiName: 'verify-registry-record',
  osdkMetadata: $osdkMetadata,
};
