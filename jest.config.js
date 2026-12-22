module.exports = {
  preset: '@react-native/jest-preset',
  moduleNameMapper: {
    '^@react-native-community/async-storage$':
      '@react-native-async-storage/async-storage/jest/async-storage-mock',
  },
};
