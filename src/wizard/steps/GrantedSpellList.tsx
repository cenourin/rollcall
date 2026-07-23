import { useTranslation } from 'react-i18next'
import { SPELLS } from '../../data/spells'

/** inline list of spell names, each tagged as cantrip or leveled spell so it reads at a glance */
export function GrantedSpellList({ spellKeys }: { spellKeys: string[] }) {
  const { t } = useTranslation()

  return (
    <span className="granted-spell-list">
      {spellKeys.map((key) => {
        const isCantrip = SPELLS.find((s) => s.key === key)?.level === 0
        return (
          <span key={key} className="granted-spell-list__item">
            {t(`spell.${key}.name`)}
            <span className={'spell-tag' + (isCantrip ? ' spell-tag--cantrip' : '')}>
              {isCantrip ? t('wizard.spells.cantripBadge') : t('wizard.spells.spellBadge')}
            </span>
          </span>
        )
      })}
    </span>
  )
}
