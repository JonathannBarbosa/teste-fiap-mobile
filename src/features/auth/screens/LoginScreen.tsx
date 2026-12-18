import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import {
  AccessibilityInfo,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import { useTheme } from '@shopify/restyle';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  ReduceMotion,
} from 'react-native-reanimated';
import Box from '../../../components/Box';
import EyeIcon from '../../../components/EyeIcon';
import PrimaryButton from '../../../components/PrimaryButton';
import Text from '../../../components/Text';
import UnderlineField from '../../../components/UnderlineField';
import type { Theme } from '../../../theme/theme';
import { authenticate } from '../domain/authenticate';
import { formatCpf, onlyDigits } from '../domain/cpf';
import { useAuth } from '../state/AuthContext';

const logo = require('../../../assets/images/logo.png');

const CPF_LENGTH = 11;
const CPF_MASKED_LENGTH = 14;
const ERROR_MESSAGE = 'Usuário ou senha inválida.\nPode tentar novamente?';

// Animações (FR-012, research R10): até 400 ms, respeitando redução de movimento.
const ENTER_MS = 300;
const ENTER_STAGGER_MS = 60;
const FEEDBACK_MS = 200;

const enter = (index: number) =>
  FadeInDown.duration(ENTER_MS)
    .delay(index * ENTER_STAGGER_MS)
    .reduceMotion(ReduceMotion.System);

type Status = 'idle' | 'loading' | 'error';

export default function LoginScreen() {
  const theme = useTheme<Theme>();
  const { signIn } = useAuth();
  const [cpf, setCpf] = useState('');
  const [senha, setSenha] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const senhaRef = useRef<ComponentRef<typeof TextInput>>(null);
  const submitting = useRef(false);

  const canSubmit =
    cpf.length === CPF_LENGTH && senha.length > 0 && status !== 'loading';

  useEffect(() => {
    if (status === 'error' && Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibility(ERROR_MESSAGE);
    }
  }, [status]);

  const onChangeCpf = useCallback(
    (text: string) => {
      const digits = onlyDigits(text);
      setCpf(digits);
      setStatus(current => (current === 'error' ? 'idle' : current));
      if (digits.length === CPF_LENGTH && cpf.length < CPF_LENGTH) {
        senhaRef.current?.focus();
      }
    },
    [cpf.length],
  );

  const onChangeSenha = useCallback((text: string) => {
    setSenha(text);
    setStatus(current => (current === 'error' ? 'idle' : current));
  }, []);

  const submit = useCallback(async () => {
    if (!canSubmit || submitting.current) {
      return;
    }
    submitting.current = true;
    setStatus('loading');
    try {
      const result = await authenticate(cpf, senha);
      if (result.ok) {
        setSenha('');
        await signIn(result.responsavel);
      } else {
        setStatus('error');
      }
    } finally {
      submitting.current = false;
    }
  }, [canSubmit, cpf, senha, signIn]);

  const onSubmit = useCallback(() => {
    submit().catch(() => setStatus('error'));
  }, [submit]);

  return (
    <Box flex={1} backgroundColor="background">
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={{
            paddingTop: theme.spacing.logoTop,
            paddingHorizontal: theme.spacing.xl,
          }}
          keyboardShouldPersistTaps="handled"
          bounces={false}
        >
          <Animated.View entering={enter(0)} style={styles.center}>
            <Image
              source={logo}
              style={{
                width: theme.sizes.logoWidth,
                height: theme.sizes.logoHeight,
              }}
              resizeMode="contain"
              accessibilityRole="image"
              accessibilityLabel="FIAP School"
            />
          </Animated.View>

          <Animated.View entering={enter(1)}>
            <Box marginTop="logoToField">
              <UnderlineField
                testID="login-cpf"
                accessibilityLabel="CPF"
                label="CPF"
                value={formatCpf(cpf)}
                onChangeText={onChangeCpf}
                keyboardType="number-pad"
                returnKeyType="next"
                onSubmitEditing={() => senhaRef.current?.focus()}
                submitBehavior="submit"
                maxLength={CPF_MASKED_LENGTH}
                autoComplete="off"
                importantForAutofill="no"
                editable={status !== 'loading'}
              />
            </Box>
          </Animated.View>

          <Animated.View entering={enter(2)}>
            <Box marginTop="l">
              <UnderlineField
                ref={senhaRef}
                testID="login-senha"
                accessibilityLabel="Senha"
                label="SENHA"
                value={senha}
                masked={!senhaVisivel}
                trailing={
                  <Pressable
                    testID="login-senha-toggle"
                    onPress={() => setSenhaVisivel(v => !v)}
                    accessibilityRole="button"
                    accessibilityLabel={
                      senhaVisivel ? 'Ocultar senha' : 'Mostrar senha'
                    }
                    style={[
                      styles.center,
                      {
                        width: theme.sizes.touchTarget,
                        height: theme.sizes.touchTarget,
                      },
                    ]}
                  >
                    <EyeIcon open={senhaVisivel} />
                  </Pressable>
                }
                onChangeText={onChangeSenha}
                autoCorrect={false}
                autoCapitalize="none"
                spellCheck={false}
                keyboardType={
                  Platform.OS === 'android' ? 'visible-password' : 'default'
                }
                textContentType="password"
                returnKeyType="go"
                onSubmitEditing={onSubmit}
                editable={status !== 'loading'}
              />
            </Box>
          </Animated.View>

          {status === 'error' ? (
            <Animated.View
              entering={FadeIn.duration(FEEDBACK_MS).reduceMotion(
                ReduceMotion.System,
              )}
              exiting={FadeOut.duration(FEEDBACK_MS).reduceMotion(
                ReduceMotion.System,
              )}
            >
              <Box marginTop="m">
                <Text
                  testID="login-error"
                  variant="feedback"
                  accessibilityLiveRegion="polite"
                >
                  {ERROR_MESSAGE}
                </Text>
              </Box>
            </Animated.View>
          ) : null}
        </ScrollView>

        <Animated.View entering={enter(3)}>
          <PrimaryButton
            testID="login-submit"
            label="FAZER LOGIN"
            onPress={onSubmit}
            disabled={!canSubmit}
            loading={status === 'loading'}
          />
        </Animated.View>
      </KeyboardAvoidingView>
    </Box>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center' },
});
