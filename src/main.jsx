
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google'

createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId='132142970338-6ld8snv6gfqttaclhic1rnu749jtbufe.apps.googleusercontent.com'>
      <App />
      </GoogleOAuthProvider>
)
