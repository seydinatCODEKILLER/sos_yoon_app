import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GoogleOAuthProvider } from '@react-oauth/google'
import './index.css'
import App from './app/App.tsx'
import { GOOGLE_ACTIF, GOOGLE_CLIENT_ID } from './features/auth/lib/google'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {GOOGLE_ACTIF ? (
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID} locale="fr">
        <App />
      </GoogleOAuthProvider>
    ) : (
      <App />
    )}
  </StrictMode>,
)