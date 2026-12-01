const SOURCE = `federation({
  name: 'kicl',
  shareStrategy: 'loaded-first',
  remotes: {
    api: { type: 'module', name: 'api', entry: '/api/client/mf-manifest.json' },
    design: { type: 'module', name: 'design', entry: '/design/client/mf-manifest.json' },
  },
  shared: {
    react: { singleton: true, eager: true, requiredVersion: '^19.0.0' },
    'react-dom': { singleton: true, eager: true, requiredVersion: '^19.0.0' },
    '@apollo/client': { singleton: true, eager: true, requiredVersion: '^4.0.0' },
    'react-router-dom': { singleton: true, eager: true, requiredVersion: '^7.0.0' },
    'react-hook-form': { singleton: true, requiredVersion: '^7.0.0' },
    i18next: { singleton: true, eager: true, requiredVersion: '^26.0.0' },
    'react-i18next': { singleton: true, eager: true, requiredVersion: '^17.0.0' },
  },
});`;

export { SOURCE };
