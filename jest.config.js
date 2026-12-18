module.exports = {
  preset: '@react-native/jest-preset',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  // Pacotes RN publicados como ESM precisam passar pelo Babel no Jest.
  transformIgnorePatterns: [
    'node_modules/(?!((@react-native|react-native|@react-native-async-storage|@shopify/restyle|react-native-reanimated|react-native-worklets|react-native-safe-area-context)[\\/]))',
  ],
};
