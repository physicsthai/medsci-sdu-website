CREATE TABLE `ai_connections` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`userId` integer NOT NULL,
	`toolName` text NOT NULL,
	`apiKey` text,
	`baseUrl` text,
	`model` text,
	`isActive` integer DEFAULT true NOT NULL,
	`lastTestedAt` integer,
	`testStatus` text,
	`settings` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `ai_screening_phase` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`projectId` integer NOT NULL,
	`virtualScreeningResults` text,
	`selectedCompounds` text,
	`molecularDockingResults` text,
	`targetProteins` text,
	`bindingAffinityScores` text,
	`networkPharmacologyResults` text,
	`synergisticEffects` text,
	`aiAnalysisSummary` text,
	`recommendedCompounds` text,
	`isCompleted` integer DEFAULT false NOT NULL,
	`completedAt` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `ai_screening_phase_projectId_unique` ON `ai_screening_phase` (`projectId`);--> statement-breakpoint
CREATE TABLE `idea_generation_phase` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`projectId` integer NOT NULL,
	`productCategory` text NOT NULL,
	`targetAudience` text,
	`problemStatement` text,
	`desiredOutcome` text,
	`marketResearch` text,
	`competitorAnalysis` text,
	`initialBudget` text,
	`notes` text,
	`isCompleted` integer DEFAULT false NOT NULL,
	`completedAt` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idea_generation_phase_projectId_unique` ON `idea_generation_phase` (`projectId`);--> statement-breakpoint
CREATE TABLE `launch_phase` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`projectId` integer NOT NULL,
	`finalProductName` text,
	`productDescription` text,
	`finalFormulation` text,
	`packagingDetails` text,
	`targetMarket` text,
	`marketingStrategy` text,
	`pricingStrategy` text,
	`distributionChannels` text,
	`launchDate` integer,
	`manufacturingPartner` text,
	`qualityCertifications` text,
	`launchChecklist` text,
	`postLaunchMonitoring` text,
	`isCompleted` integer DEFAULT false NOT NULL,
	`completedAt` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `launch_phase_projectId_unique` ON `launch_phase` (`projectId`);--> statement-breakpoint
CREATE TABLE `optimization_phase` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`projectId` integer NOT NULL,
	`bioavailabilityScore` integer,
	`absorptionOptimization` text,
	`formulationSuggestions` text,
	`compatibilityMatrix` text,
	`interactionWarnings` text,
	`finalFormula` text,
	`dosageRecommendations` text,
	`deliveryMethod` text,
	`optimizationNotes` text,
	`isCompleted` integer DEFAULT false NOT NULL,
	`completedAt` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `optimization_phase_projectId_unique` ON `optimization_phase` (`projectId`);--> statement-breakpoint
CREATE TABLE `project_activity_log` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`projectId` integer NOT NULL,
	`userId` integer NOT NULL,
	`action` text NOT NULL,
	`phase` text,
	`details` text,
	`createdAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `project_documents` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`projectId` integer NOT NULL,
	`phase` text NOT NULL,
	`category` text NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`fileUrl` text NOT NULL,
	`fileKey` text NOT NULL,
	`fileType` text,
	`fileSize` integer,
	`uploadedBy` integer NOT NULL,
	`tags` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `projects` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`userId` integer NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`currentPhase` text DEFAULT 'idea_generation' NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`targetLaunchDate` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `regulatory_check_phase` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`projectId` integer NOT NULL,
	`compoundType` text,
	`fdaRequirements` text,
	`efsaRequirements` text,
	`thaifdaRequirements` text,
	`requiredDocuments` text,
	`submittedDocuments` text,
	`pendingDocuments` text,
	`allowedClaims` text,
	`restrictedClaims` text,
	`recommendedClaimType` text,
	`regulatoryNotes` text,
	`approvalStatus` text,
	`isCompleted` integer DEFAULT false NOT NULL,
	`completedAt` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `regulatory_check_phase_projectId_unique` ON `regulatory_check_phase` (`projectId`);--> statement-breakpoint
CREATE TABLE `research_reports` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`projectId` integer NOT NULL,
	`userId` integer NOT NULL,
	`reportType` text NOT NULL,
	`title` text NOT NULL,
	`language` text DEFAULT 'th' NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`chapter1` text,
	`chapter2` text,
	`chapter3` text,
	`chapter4` text,
	`chapter5` text,
	`abstract` text,
	`keywords` text,
	`references` text,
	`targetJournal` text,
	`journalGuidelines` text,
	`authorName` text,
	`institution` text,
	`coAuthors` text,
	`exportUrl` text,
	`aiToolsUsed` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `safety_assessment_phase` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`projectId` integer NOT NULL,
	`qsarResults` text,
	`toxicityPredictions` text,
	`absorptionData` text,
	`distributionData` text,
	`metabolismData` text,
	`excretionData` text,
	`toxicityData` text,
	`overallSafetyScore` integer,
	`riskAssessment` text,
	`safetyRecommendations` text,
	`isCompleted` integer DEFAULT false NOT NULL,
	`completedAt` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `safety_assessment_phase_projectId_unique` ON `safety_assessment_phase` (`projectId`);--> statement-breakpoint
CREATE TABLE `substantiation_phase` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`projectId` integer NOT NULL,
	`approachType` text,
	`literatureReferences` text,
	`effectiveDoseFindings` text,
	`clinicalEvidenceSummary` text,
	`digitalTwinResults` text,
	`virtualPatientOutcomes` text,
	`efficacyPredictions` text,
	`substantiationDocuments` text,
	`claimsSupported` text,
	`isCompleted` integer DEFAULT false NOT NULL,
	`completedAt` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `substantiation_phase_projectId_unique` ON `substantiation_phase` (`projectId`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`openId` text NOT NULL,
	`name` text,
	`email` text,
	`loginMethod` text,
	`role` text DEFAULT 'user' NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`lastSignedIn` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_openId_unique` ON `users` (`openId`);