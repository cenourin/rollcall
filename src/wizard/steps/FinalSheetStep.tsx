import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CharacterSheet } from '../../components/CharacterSheet'
import { CLASSES } from '../../data/classes'
import { RACES } from '../../data/races'
import { computeFinalAbilityScores, computeHitPoints } from '../../domain/calculations'
import { saveCharacter } from '../../services/characterRepository'
import { useWizard } from '../WizardContext'
import './steps.css'

type SaveStatus = 'idle' | 'saving' | 'error'

export function FinalSheetStep() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { character } = useWizard()
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')

  const race = RACES.find((r) => r.key === character.raceKey)
  const classDef = CLASSES.find((c) => c.key === character.classKey)

  async function handleSave() {
    if (!race || !classDef) return
    setSaveStatus('saving')
    try {
      const finalScores = computeFinalAbilityScores(character.abilityScores, race.abilityBonuses)
      const maxHp = computeHitPoints(classDef.hitDie, finalScores.con)
      const id = await saveCharacter({ ...character, currentHp: character.currentHp ?? maxHp })
      navigate(`/personagem/${id}`)
    } catch {
      setSaveStatus('error')
    }
  }

  return (
    <>
      <CharacterSheet character={character} />
      <footer className="wizard-nav">
        <button
          type="button"
          className="btn btn--primary"
          onClick={handleSave}
          disabled={saveStatus === 'saving'}
        >
          {saveStatus === 'saving' ? t('wizard.nav.saving') : t('wizard.nav.save')}
        </button>
        {saveStatus === 'error' && <p className="helper-text">{t('wizard.nav.saveError')}</p>}
      </footer>
    </>
  )
}
