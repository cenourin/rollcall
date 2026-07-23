import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CharacterSheet } from '../components/CharacterSheet'
import { loadCharacter, updateCharacter } from '../services/characterRepository'
import type { Character } from '../types/character'
import '../wizard/steps/steps.css'
import './CharacterPage.css'

type LoadState = 'loading' | 'ready' | 'notFound' | 'error'
type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

export function CharacterPage() {
  const { id } = useParams<{ id: string }>()
  const { t } = useTranslation()
  const [character, setCharacter] = useState<Character | null>(null)
  const [loadState, setLoadState] = useState<LoadState>('loading')
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const skipNextSave = useRef(true)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    skipNextSave.current = true
    setLoadState('loading')
    loadCharacter(id)
      .then((loaded) => {
        if (cancelled) return
        // characters saved before these counters existed have them undefined in
        // the stored JSON — default so the number inputs below stay controlled
        setCharacter(
          loaded && {
            ...loaded,
            tempHp: loaded.tempHp ?? 0,
            spellSlotsUsedLevel1: loaded.spellSlotsUsedLevel1 ?? 0,
            ragesUsed: loaded.ragesUsed ?? 0,
            hpGains: loaded.hpGains ?? [],
          },
        )
        setLoadState(loaded ? 'ready' : 'notFound')
      })
      .catch(() => {
        if (!cancelled) setLoadState('error')
      })
    return () => {
      cancelled = true
    }
  }, [id])

  useEffect(() => {
    if (!character || !id || loadState !== 'ready') return
    if (skipNextSave.current) {
      skipNextSave.current = false
      return
    }
    setSaveStatus('saving')
    const timeout = setTimeout(() => {
      updateCharacter(id, character)
        .then(() => setSaveStatus('saved'))
        .catch(() => setSaveStatus('error'))
    }, 600)
    return () => clearTimeout(timeout)
    // only name and these session counters are editable post-save (PRD Fase 1, P0/P1) —
    // race/class/equipment/spells stay read-only, changing those goes through the wizard
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    character?.name,
    character?.currentHp,
    character?.tempHp,
    character?.spellSlotsUsedLevel1,
    character?.ragesUsed,
    character?.hpGains,
  ])

  useEffect(() => {
    if (saveStatus !== 'saved') return
    const timeout = setTimeout(() => setSaveStatus('idle'), 2000)
    return () => clearTimeout(timeout)
  }, [saveStatus])

  if (loadState === 'loading') {
    return <p className="helper-text character-page__status">{t('characterPage.loading')}</p>
  }
  if (loadState === 'notFound') {
    return <p className="helper-text character-page__status">{t('characterPage.notFound')}</p>
  }
  if (loadState === 'error' || !character) {
    return <p className="helper-text character-page__status">{t('characterPage.error')}</p>
  }

  return (
    <div className="character-page">
      <CharacterSheet
        character={character}
        editable
        onFieldChange={(patch) => setCharacter({ ...character, ...patch })}
        saveStatus={saveStatus}
      />
    </div>
  )
}
