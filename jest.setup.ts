// Mocks oficiais: os módulos nativos não existem no Jest.
jest.mock('react-native-worklets', () =>
  require('react-native-worklets/src/mock'),
);

// Reanimated 4.8.1: no Jest o inicializador nativo chama `setCSSEventHandler`,
// que o runtime JS (JSReanimated) não implementa. Sem efeito nos testes.
jest.mock('react-native-reanimated/src/initializers', () => ({
  initializeReanimatedModule: () => undefined,
}));
jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock'),
);

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest'),
);

// Mock da documentação do react-native-bootsplash (specs/006-splash-screen/research.md R5).
jest.mock('react-native-bootsplash', () => ({
  hide: jest.fn().mockResolvedValue(undefined),
  isVisible: jest.fn(),
  useHideAnimation: jest.fn(),
}));
