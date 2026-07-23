import { useTranslation } from 'react-i18next'
import { Check, ChevronRight } from 'lucide-react'
import { useWizard } from './WizardContext'
import { isStepComplete } from './validation'
import { RaceStep } from './steps/RaceStep'
import { ClassStep } from './steps/ClassStep'
import { SubclassStep } from './steps/SubclassStep'
import { BackgroundStep } from './steps/BackgroundStep'
import { AbilityScoresStep } from './steps/AbilityScoresStep'
import { SkillsStep } from './steps/SkillsStep'
import { EquipmentStep } from './steps/EquipmentStep'
import { SpellsStep } from './steps/SpellsStep'
import { FinalSheetStep } from './steps/FinalSheetStep'
import './WizardLayout.css'

const STEP_COMPONENTS = {
  race: RaceStep,
  class: ClassStep,
  subclass: SubclassStep,
  background: BackgroundStep,
  abilityScores: AbilityScoresStep,
  skills: SkillsStep,
  equipment: EquipmentStep,
  spells: SpellsStep,
  finalSheet: FinalSheetStep,
}

function LanguageSwitcher() {
  const { i18n } = useTranslation()
  return (
    <select
      className="language-switcher"
      value={i18n.language}
      onChange={(e) => i18n.changeLanguage(e.target.value)}
      aria-label="Language"
    >
      <option value="pt-BR">{i18n.t('language.pt-BR')}</option>
      <option value="en">{i18n.t('language.en')}</option>
    </select>
  )
}

export function WizardLayout() {
  const { t } = useTranslation()
  const { steps, currentStepIndex, currentStep, character, dispatch } = useWizard()
  const StepComponent = STEP_COMPONENTS[currentStep]
  const canGoNext = isStepComplete(currentStep, character)
  const isSecondToLastStep = currentStepIndex === steps.length - 2

  const nextButtonLabel = isSecondToLastStep ? (
    t('wizard.nav.finish')
  ) : (
    <>
      {t('wizard.nav.next')}
      <ChevronRight size={16} aria-hidden="true" />
    </>
  )

  return (
    <div className="wizard-layout">
      <header className="wizard-header">
        <h1 className="wizard-brand">
          {t('app.name')}
          <span className="wizard-brand__badge">{t('app.betaBadge')}</span>
        </h1>
        <LanguageSwitcher />
      </header>

      <nav aria-label={t('wizard.stepperNav')}>
        <ol className="wizard-timeline">
          {steps.map((step, index) => {
            const isClickable = index <= currentStepIndex
            const isActive = index === currentStepIndex
            const isDone = index < currentStepIndex
            return (
              <li
                key={step}
                className={
                  'wizard-timeline__item' +
                  (isActive ? ' wizard-timeline__item--active' : '') +
                  (isDone ? ' wizard-timeline__item--done' : '')
                }
              >
                <button
                  type="button"
                  className="wizard-timeline__button"
                  disabled={!isClickable}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => dispatch({ type: 'GO_TO_STEP', index })}
                >
                  <span className="wizard-timeline__circle">
                    {isDone ? <Check size={14} aria-hidden="true" /> : index + 1}
                  </span>
                  <span className="wizard-timeline__label">{t(`wizard.steps.${step}`)}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </nav>

      {currentStep !== 'finalSheet' && (
        <div className="wizard-nav-top">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => dispatch({ type: 'GO_NEXT' })}
            disabled={!canGoNext}
          >
            {nextButtonLabel}
          </button>
        </div>
      )}

      <main className="wizard-content">
        <StepComponent />
      </main>

      {currentStep !== 'finalSheet' && (
        <footer className="wizard-nav">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => dispatch({ type: 'GO_BACK' })}
            disabled={currentStepIndex === 0}
          >
            {t('wizard.nav.back')}
          </button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => dispatch({ type: 'GO_NEXT' })}
            disabled={!canGoNext}
          >
            {nextButtonLabel}
          </button>
        </footer>
      )}
    </div>
  )
}
