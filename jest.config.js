module.exports = {
  preset: '@react-native/jest-preset',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  // Fixtures de teste não contam na cobertura do app.
  coveragePathIgnorePatterns: ['/node_modules/', '<rootDir>/test/'],
  // Pacotes RN publicados como ESM precisam passar pelo Babel no Jest.
  transformIgnorePatterns: [
    'node_modules/(?!((@react-native|react-native|@react-native-async-storage|@shopify/restyle|react-native-reanimated|react-native-worklets|react-native-safe-area-context)[\\/]))',
  ],
};
