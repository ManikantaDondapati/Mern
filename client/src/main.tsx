import { createRoot } from 'react-dom/client'
import React from 'react';
import './index.css'
import App from './App.tsx'
import ContextProvider from './context/ContextProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ContextProvider>
      <App />
    </ContextProvider>
  </React.StrictMode>
)
