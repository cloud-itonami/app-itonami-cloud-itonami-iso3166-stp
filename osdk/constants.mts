export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-stp" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.stpmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Stp" as const;
export const ONTOLOGY_DISPLAY_NAME = "São Tomé & Príncipe Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Actors-pattern ontology for São Tomé and Príncipe public-sector market-entry and procurement compliance, covering the Governor, registry, audit ledger, and phase orchestration for DGRN commercial-regi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/stp-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryApplication": "entityId",
  "ComplianceCheck": "entityId",
  "AuditLedgerEntry": "entityId",
  "RegistryRecord": "entityId",
  "PhaseDefinition": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "evaluate-compliance-check": {
    "objectType": "ComplianceCheck",
    "primaryKey": "entityId"
  },
  "advance-application-phase": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "verify-registry-record": {
    "objectType": "RegistryRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
