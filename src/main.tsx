import './style.css'
import { createRoot } from 'react-dom/client';

import App from "./app.tsx";


const rootElement = document.getElementById('root');
if (rootElement) {
    createRoot(rootElement).render(
        <App />
    );
}