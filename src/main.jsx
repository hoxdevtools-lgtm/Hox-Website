import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/styles.css';
import { logConsoleWelcome } from './utils/consoleWelcome.js';
import { registerServiceWorker } from './utils/serviceWorker.js';

const container = document.getElementById('root');

const tree = (
    <StrictMode>
        <App />
    </StrictMode>
);

// `npm run build` prerenders the markup into #root, so a production load
// hydrates it. `npm run dev` serves an empty shell and renders from scratch.
if (container.hasChildNodes()) {
    hydrateRoot(container, tree);
} else {
    createRoot(container).render(tree);
}

registerServiceWorker();
logConsoleWelcome();
