module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // Config do Firebase lida do .env (specs/008-firebase research R3). Nos testes usa o
    // .env.example (vazio), para os testes não dependerem do .env local.
    [
      'module:react-native-dotenv',
      {
        moduleName: '@env',
        path: process.env.NODE_ENV === 'test' ? '.env.example' : '.env',
        allowUndefined: true,
      },
    ],
    'react-native-worklets/plugin',
  ],
};
