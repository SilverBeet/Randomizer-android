const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const config = {
  resolver: {
    extraNodeModules: {
      '@react-native-community/async-storage': path.resolve(
        __dirname,
        'node_modules/@react-native-async-storage/async-storage',
      ),
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
