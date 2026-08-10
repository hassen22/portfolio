import './index.css';
import { createRoot } from 'react-dom/client';
import { AppRouter } from './AppRouter';
import React from 'react';

createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <AppRouter />
    </React.StrictMode>,
);
