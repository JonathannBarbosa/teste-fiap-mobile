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

// Keychain/Keystore em memória (specs/010-dados-offline research R1).
jest.mock('react-native-keychain', () => {
  const itens = new Map<string, { username: string; password: string }>();
  return {
    ACCESSIBLE: {
      WHEN_UNLOCKED_THIS_DEVICE_ONLY: 'AccessibleWhenUnlockedThisDeviceOnly',
    },
    STORAGE_TYPE: { AES_GCM_NO_AUTH: 'KeystoreAESGCM_NoAuth' },
    setGenericPassword: jest.fn(
      async (username: string, password: string, o?: { service?: string }) => {
        itens.set(o?.service ?? '', { username, password });
        return { service: o?.service ?? '', storage: 'keychain' };
      },
    ),
    getGenericPassword: jest.fn(async (o?: { service?: string }) => {
      const item = itens.get(o?.service ?? '');
      return item ? { ...item, service: o?.service ?? '' } : false;
    }),
    resetGenericPassword: jest.fn(async (o?: { service?: string }) =>
      itens.delete(o?.service ?? ''),
    ),
  };
});

// Menu nativo (009 FR-020): no Jest vira um View com as ações e o callback nas props.
jest.mock('@react-native-menu/menu', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    MenuView: ({ children, ...props }: { children?: unknown }) =>
      React.createElement(View, props, children),
  };
});
