import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { WizardProvider } from './wizard/WizardContext'
import { WizardLayout } from './wizard/WizardLayout'
import { CharacterPage } from './pages/CharacterPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <WizardProvider>
              <WizardLayout />
            </WizardProvider>
          }
        />
        <Route path="/personagem/:id" element={<CharacterPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
