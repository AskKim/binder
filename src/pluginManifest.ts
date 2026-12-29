/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Printable Binder Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/binder`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/binder',
  version: '0.1.0-alpha.1',
  moduleId: 'binder',
  kind: 'panel',
  title: 'Printable Binder Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@domain/alerts",
  "@domain/carrierGenetics",
  "@domain/geneticsEngine",
  "@domain/grandChampionLabel",
  "@domain/inputSanitization",
  "@domain/models",
  "@domain/pairingLabel",
  "@domain/pedigreeAncestorCell",
  "@domain/pedigreeCalculator",
  "@domain/pedigreePrintStyles",
  "@domain/showResults",
  "@domain/speciesMemo",
  "@domain/themePalette",
  "ModuleOwned"
]),
  sourceFileCount: 11,
  sourceFiles: Object.freeze([
  "src/components/print-preview/BinderOptionsPanel.tsx",
  "src/domain/binder.ts",
  "src/domain/binderDividerTabs.ts",
  "src/domain/binderSections.ts",
  "src/domain/binderSections/animalDossiers.ts",
  "src/domain/binderSections/coverPage.ts",
  "src/domain/binderSections/emptyDossierFallback.ts",
  "src/domain/binderSections/shared.ts",
  "src/domain/binderSections/speciesOverview.ts",
  "src/domain/binderSections/types.ts",
  "src/domain/themePaletteBinder.ts"
]),
});
