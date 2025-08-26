const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Fix for recharts issue with es-toolkit
config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  'es-toolkit': path.resolve(__dirname, 'node_modules/es-toolkit'),
};

config.transformer.getTransformOptions = async () => ({
  transform: {
    experimentalImportSupport: false,
    inlineRequires: true,
  },
});

module.exports = config;