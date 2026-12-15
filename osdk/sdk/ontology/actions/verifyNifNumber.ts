import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyNifNumber {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cultureItemId: {
      displayName: 'CultureItemId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nifNumber: {
      displayName: 'NifNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nifVerified: {
      displayName: 'NifVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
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
   * Verifies the entity's NIF against the Algerian tax registry and updates the nifVerified flag.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cultureItemId?: ActionParam.PrimitiveType<'string'> | null;

    readonly currentPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly iso3166Code?: ActionParam.PrimitiveType<'string'> | null;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly nifNumber: ActionParam.PrimitiveType<'string'>;

    readonly nifVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies the entity's NIF against the Algerian tax registry and updates the nifVerified flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyNifNumber.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyNifNumber.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies the entity's NIF against the Algerian tax registry and updates the nifVerified flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [cultureItemId]
 * @param {ActionParam.PrimitiveType<"string">} [currentPhase]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"string">} [iso3166Code]
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} nifNumber
 * @param {ActionParam.PrimitiveType<"boolean">} nifVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyNifNumber extends ActionDefinition<verifyNifNumber.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyNifNumber';
    description: "Verifies the entity's NIF against the Algerian tax registry and updates the nifVerified flag.";
    displayName: 'Verify NIF Number';
    modifiedEntities: {
      MarketEntryEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyNifNumber.ParamsDefinition;
    rid: 'ri.action.verify-nif-number';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-nif-number';

    signatures: verifyNifNumber.Signatures;
  };
  apiName: 'verifyNifNumber';
  type: 'action';
  unsanitizedApiName: 'verify-nif-number';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyNifNumber: verifyNifNumber = {
  apiName: 'verifyNifNumber',
  type: 'action',
  unsanitizedApiName: 'verify-nif-number',
  osdkMetadata: $osdkMetadata,
};
