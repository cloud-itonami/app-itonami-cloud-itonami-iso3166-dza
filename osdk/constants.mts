export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-dza" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dzamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Dza" as const;
export const ONTOLOGY_DISPLAY_NAME = "Algeria Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the People's Democratic Republic of Algeria public-sector market-entry and procurement compliance domain, covering entity registration, NIF verification, statute compliance, regional-cult" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dza-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryEntity": "entityId",
  "StatuteComplianceRecord": "complianceId",
  "RegionalCultureItem": "cultureItemId",
  "MarketEntryPhase": "phaseId",
  "ComplianceGovernor": "governorId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "verify-nif-number": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "record-statute-compliance": {
    "objectType": "StatuteComplianceRecord",
    "primaryKey": "complianceId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "ingest-culture-catalog-item": {
    "objectType": "RegionalCultureItem",
    "primaryKey": "cultureItemId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
