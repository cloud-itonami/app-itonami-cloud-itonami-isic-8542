import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8542 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStudentIntakeRecord = defineObject({
  apiName: "StudentIntakeRecord",
  displayName: "Student Intake Record",
  pluralDisplayName: "Student Intake Records",
  description: "A student enrolled in a cultural-education program, tracked from initial intake through completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    enrollmentDate: ts(),
    programTrack: str(),
    jurisdictionCode: str(),
    isMinor: bool(),
    attendanceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction cultural-education or child-performer regulatory assessment record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    jurisdictionCode: str(),
    complianceStatus: str(),
    riskScore: dbl(),
    requiresPermit: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChildPerformerPermit = defineObject({
  apiName: "ChildPerformerPermit",
  displayName: "Child Performer Permit",
  pluralDisplayName: "Child Performer Permits",
  description: "A permit issued to a minor cultural-education participant for performance activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    issuedDate: ts(),
    expiryDate: ts(),
    permitLevel: str(),
    screeningPassed: bool(),
    guardianConsentObtained: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationRecord = defineObject({
  apiName: "CertificationRecord",
  displayName: "Certification Record",
  pluralDisplayName: "Certification Records",
  description: "Finalized certification or progress record for a student completing a cultural-education program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificationDate: ts(),
    certificationLevel: str(),
    completionPercentage: dbl(),
    auditLedgerHash: str(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionProfile = defineObject({
  apiName: "JurisdictionProfile",
  displayName: "Jurisdiction Profile",
  pluralDisplayName: "Jurisdiction Profiles",
  description: "A jurisdictional profile containing regulatory rules and requirements for cultural-education operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    minAgeForPerformance: int(),
    permitMandatory: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording a governance or operational event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorIdentity: str(),
    payloadHash: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStudentEnrolledInAssessment = defineLink({
  apiName: "studentEnrolledInAssessment",
  one: {
    object: objStudentIntakeRecord,
    metadata: {
      apiName: "regulatoryAssessments",
      displayName: "regulatoryAssessments",
      pluralDisplayName: "regulatoryAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "studentRecords",
      displayName: "studentRecords",
      pluralDisplayName: "studentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentTriggersPermit = defineLink({
  apiName: "assessmentTriggersPermit",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "childPerformerPermits",
      displayName: "childPerformerPermits",
      pluralDisplayName: "childPerformerPermits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChildPerformerPermit,
    metadata: {
      apiName: "regulatoryAssessment",
      displayName: "regulatoryAssessment",
      pluralDisplayName: "regulatoryAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPermitSupportsCertification = defineLink({
  apiName: "permitSupportsCertification",
  one: {
    object: objChildPerformerPermit,
    metadata: {
      apiName: "certificationRecords",
      displayName: "certificationRecords",
      pluralDisplayName: "certificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationRecord,
    metadata: {
      apiName: "childPerformerPermit",
      displayName: "childPerformerPermit",
      pluralDisplayName: "childPerformerPermit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionGovernsAssessment = defineLink({
  apiName: "jurisdictionGovernsAssessment",
  one: {
    object: objJurisdictionProfile,
    metadata: {
      apiName: "regulatoryAssessments",
      displayName: "regulatoryAssessments",
      pluralDisplayName: "regulatoryAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "jurisdictionProfiles",
      displayName: "jurisdictionProfiles",
      pluralDisplayName: "jurisdictionProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCertificationLoggedInAudit = defineLink({
  apiName: "certificationLoggedInAudit",
  one: {
    object: objCertificationRecord,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "certificationRecords",
      displayName: "certificationRecords",
      pluralDisplayName: "certificationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterStudentIntake = defineCreateObjectAction({
  objectType: objStudentIntakeRecord,
  apiName: "register-student-intake",
  displayName: "Register Student Intake",
  description: "Creates a new student intake record with enrollment date, program track, and jurisdiction assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    enrollmentDate: reqTs(),
    programTrack: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "conduct-regulatory-assessment",
  displayName: "Conduct Regulatory Assessment",
  description: "Initiates and records a per-jurisdiction regulatory assessment for a student or program.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    jurisdictionCode: reqStr(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueChildPerformerPermit = defineCreateObjectAction({
  objectType: objChildPerformerPermit,
  apiName: "issue-child-performer-permit",
  displayName: "Issue Child Performer Permit",
  description: "Issues a child-performer permit after successful screening and guardian consent verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issuedDate: reqTs(),
    expiryDate: reqTs(),
    permitLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeCertification = defineCreateObjectAction({
  objectType: objCertificationRecord,
  apiName: "finalize-certification",
  displayName: "Finalize Certification",
  description: "Finalizes a student certification record, computing completion percentage and writing the audit ledger hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificationDate: reqTs(),
    certificationLevel: reqStr(),
    completionPercentage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateJurisdictionProfile = defineCreateObjectAction({
  objectType: objJurisdictionProfile,
  apiName: "update-jurisdiction-profile",
  displayName: "Update Jurisdiction Profile",
  description: "Updates regulatory parameters for a jurisdiction including age thresholds and permit requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    minAgeForPerformance: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable, hash-verified entry to the audit ledger for governance traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
