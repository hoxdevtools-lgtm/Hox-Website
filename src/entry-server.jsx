import { renderToString } from 'react-dom/server';
import App from './App.jsx';

/** Called by prerender.js to bake the page into dist/index.html at build time. */
export function render() {
    return renderToString(<App />);
}
