import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestCultureCatalogItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    category: {
      displayName: 'Category';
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
    cultureItemId: {
      displayName: 'CultureItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    nameArabic: {
      displayName: 'NameArabic';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nameFrench: {
      displayName: 'NameFrench';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    summary: {
      displayName: 'Summary';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Adds a new item to the regional-culture catalog with mandatory source provenance and retrieval timestamp.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cultureItemId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nameArabic: ActionParam.PrimitiveType<'string'>;

    readonly nameFrench: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly summary?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new item to the regional-culture catalog with mandatory source provenance and retrieval timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestCultureCatalogItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestCultureCatalogItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new item to the regional-culture catalog with mandatory source provenance and retrieval timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cultureItemId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} nameArabic
 * @param {ActionParam.PrimitiveType<"string">} nameFrench
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"string">} [summary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestCultureCatalogItem extends ActionDefinition<ingestCultureCatalogItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestCultureCatalogItem';
    description: 'Adds a new item to the regional-culture catalog with mandatory source provenance and retrieval timestamp.';
    displayName: 'Ingest Culture Catalog Item';
    modifiedEntities: {
      RegionalCultureItem: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestCultureCatalogItem.ParamsDefinition;
    rid: 'ri.action.ingest-culture-catalog-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-culture-catalog-item';

    signatures: ingestCultureCatalogItem.Signatures;
  };
  apiName: 'ingestCultureCatalogItem';
  type: 'action';
  unsanitizedApiName: 'ingest-culture-catalog-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestCultureCatalogItem: ingestCultureCatalogItem = {
  apiName: 'ingestCultureCatalogItem',
  type: 'action',
  unsanitizedApiName: 'ingest-culture-catalog-item',
  osdkMetadata: $osdkMetadata,
};
