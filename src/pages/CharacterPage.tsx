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
        setCharacter(loaded)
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
    // only current HP is editable post-save (PRD Fase 1, P0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character?.currentHp])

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
      <CharacterSheet character={character} />
      <div className="character-page__hp-editor field-group">
        <label htmlFor="current-hp">{t('characterPage.currentHp')}</label>
        <input
          id="current-hp"
          type="number"
          value={character.currentHp ?? 0}
          onChange={(e) =>
            setCharacter({ ...character, currentHp: e.target.valueAsNumber || 0 })
          }
        />
        <span className="helper-text character-page__save-status">
          {saveStatus === 'saving' && t('characterPage.saving')}
          {saveStatus === 'saved' && t('characterPage.saved')}
          {saveStatus === 'error' && t('characterPage.saveError')}
        </span>
      </div>
    </div>
  )
}
