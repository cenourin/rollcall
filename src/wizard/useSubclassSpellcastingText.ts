import { useTranslation } from 'react-i18next'
import type { ClassDefinition, SubclassDefinition } from '../types/character'
import { classifySubclassSpellcasting } from './subclassSpellcasting'

/** short pill for scanning at a glance (null when the subclass casts no extra spells), plus a full explanatory sentence */
export function useSubclassSpellcastingText() {
  const { t } = useTranslation()
  return (classDef: ClassDefinition, subclass: SubclassDefinition) => {
    const summary = classifySubclassSpellcasting(classDef, subclass)
    switch (summary.kind) {
      case 'own':
        return {
          badge: t('wizard.classDetails.subclassCasterBadge', { level: summary.level }),
          detail: t('wizard.classDetails.subclassSpellcastingOwn', { level: summary.level }),
        }
      case 'borrowed':
        return {
          badge: t('wizard.classDetails.subclassCasterBadge', { level: summary.level }),
          detail: t('wizard.classDetails.subclassSpellcastingBorrowed', {
            level: summary.level,
            spellList: t(`class.${summary.spellListClassKey}.name`),
          }),
        }
      case 'bonus':
        return {
          badge: t('wizard.classDetails.subclassBonusBadge'),
          detail: t('wizard.classDetails.subclassSpellcastingBonus'),
        }
      case 'classCasts':
        return { badge: null, detail: t('wizard.classDetails.subclassSpellcastingFromClass') }
      case 'noneWithResource':
        return { badge: null, detail: t('wizard.classDetails.subclassNoSpellcastingWithResource') }
      case 'none':
        return { badge: null, detail: t('wizard.classDetails.subclassNoSpellcasting') }
    }
  }
}
