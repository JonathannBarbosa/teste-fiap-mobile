import { createAsyncStorage } from '@react-native-async-storage/async-storage';

// AsyncStorage v3: banco próprio do app, compartilhado pela sessão e pelo aluno selecionado.
export const appStorage = createAsyncStorage('fiap-school');
