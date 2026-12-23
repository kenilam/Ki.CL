import React, { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';

// Core
import 'design/core';

// App
import { App } from '@/app';

(() => {
  const appRoot = document.querySelector('app-root');

  if (!appRoot) {
    return;
  }

  appRoot.removeAttribute('aria-busy');

  const root = ReactDOM.createRoot(appRoot);

  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
})();
