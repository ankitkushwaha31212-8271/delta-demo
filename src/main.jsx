import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import UseMemoHookExample from './HooksExample/UseMemoHookExample'
// import UseEffectExample from './HooksExample/UseEffectExample'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
   {/* <UseEffectExample/> */}
   {/* <UseMemoHookExample/> */}
  </StrictMode>,
)
