import { translations, type Language, type TranslationKey } from '../locales';

export const skillCategories: { id: string; label: TranslationKey }[] = [
  { id: 'engine-repair', label: 'skillEngine' },
  { id: 'vehicle-diagnostics', label: 'skillDiagnostics' },
  { id: 'automotive-electrical', label: 'skillElectrical' },
  { id: 'transmission-repair', label: 'skillTransmission' },
  { id: 'brake-systems', label: 'skillBrakes' },
  { id: 'suspension-steering', label: 'skillSuspension' },
  { id: 'air-conditioning', label: 'skillAirConditioning' },
  { id: 'welding-fabrication', label: 'skillWelding' },
  { id: 'bodywork-painting', label: 'skillBodywork' },
  { id: 'preventive-maintenance', label: 'skillMaintenance' },
  { id: 'tyre-wheel', label: 'skillTyres' },
  { id: 'other', label: 'skillOther' },
];

export function getSkillCategoryLabel(id: string, language: Language) {
  const category = skillCategories.find((item) => item.id === id);
  return category ? translations[language][category.label] : id;
}
