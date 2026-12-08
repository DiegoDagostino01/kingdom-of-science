import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { TECH_TREE } from './data/techTree';
import { validateTree } from './logic/graph';
import './index.css';

if (import.meta.env.DEV) validateTree(TECH_TREE);

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
