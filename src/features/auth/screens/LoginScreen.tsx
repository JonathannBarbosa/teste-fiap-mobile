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
import PrimaryButton from '../../../components/PrimaryButton';
import Text from '../../../components/Text';
import UnderlineField from '../../../components/UnderlineField';
import type { Theme } from '../../../theme/theme';
import { entrar, modoDados, type TipoLogin } from '../data/dataSource';
import { isValidEmail } from '../domain/email';
import { formatCpf, onlyDigits } from '../domain/cpf';
import { readLoginType, saveLoginType } from '../session/loginTypeStorage';
import { useAuth } from '../state/AuthContext';

const logo = require('../../../assets/images/logo.png');

const CPF_LENGTH = 11;
const CPF_MASKED_LENGTH = 14;
const ERROR_MESSAGE = 'Usuário ou senha inválida.\nPode tentar novamente?';
const NETWORK_MESSAGE = 'Sem conexão. Tente novamente.';
const TOO_MANY_MESSAGE =
  'Muitas tentativas.\nAguarde alguns minutos e tente novamente.';

// Animações (FR-012, research R10): até 400 ms, respeitando redução de movimento.
const ENTER_MS = 300;
const ENTER_STAGGER_MS = 60;
const FEEDBACK_MS = 200;

const enter = (index: number) =>
  FadeInDown.duration(ENTER_MS)
    .delay(index * ENTER_STAGGER_MS)
    .reduceMotion(ReduceMotion.System);

type Status = 'idle' | 'loading' | 'error' | 'network' | 'blocked';

export default function LoginScreen() {
  const theme = useTheme<Theme>();
  const { signIn } = useAuth();
  // Modo firebase: login por e-mail (008 FR-004); modo json: CPF (001).
  // Com Firebase, o seletor "CPF | E-MAIL" escolhe o tipo (008 FR-001); sem Firebase, só CPF.
  const comSeletor = modoDados() === 'firebase';
  const [tipo, setTipo] = useState<TipoLogin>('cpf');
  const tipoEscolhido = useRef(false);

  // Abre no último tipo usado, salvo se o responsável já tocou no seletor (009 FR-018).
  useEffect(() => {
    if (!comSeletor) {
      return;
    }
    let ativo = true;
    readLoginType().then(salvo => {
      if (ativo && salvo && !tipoEscolhido.current) {
        setTipo(salvo);
      }
    });
    return () => {
      ativo = false;
    };
  }, [comSeletor]);
  const porEmail = comSeletor && tipo === 'email';
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const senhaRef = useRef<ComponentRef<typeof TextInput>>(null);
  const submitting = useRef(false);

  const identificadorOk = porEmail
    ? isValidEmail(email)
    : cpf.length === CPF_LENGTH;
  const canSubmit = identificadorOk && senha.length > 0 && status !== 'loading';
  const temErro =
    status === 'error' || status === 'network' || status === 'blocked';
  const mensagemErro =
    status === 'network'
      ? NETWORK_MESSAGE
      : status === 'blocked'
      ? TOO_MANY_MESSAGE
      : ERROR_MESSAGE;

  useEffect(() => {
    if (temErro && Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibility(mensagemErro);
    }
  }, [temErro, mensagemErro]);

  const onChangeCpf = useCallback(
    (text: string) => {
      const digits = onlyDigits(text);
      setCpf(digits);
      setStatus(current => (current === 'loading' ? current : 'idle'));
      if (digits.length === CPF_LENGTH && cpf.length < CPF_LENGTH) {
        senhaRef.current?.focus();
      }
    },
    [cpf.length],
  );

  const onChangeEmail = useCallback((text: string) => {
    setEmail(text);
    setStatus(current => (current === 'loading' ? current : 'idle'));
  }, []);

  const onChangeSenha = useCallback((text: string) => {
    setSenha(text);
    setStatus(current => (current === 'loading' ? current : 'idle'));
  }, []);

  const submit = useCallback(async () => {
    if (!canSubmit || submitting.current) {
      return;
    }
    submitting.current = true;
    setStatus('loading');
    try {
      const result = porEmail
        ? await entrar('email', email, senha)
        : await entrar('cpf', cpf, senha);
      if (result.ok) {
        setSenha('');
        if (comSeletor) {
          await saveLoginType(porEmail ? 'email' : 'cpf');
        }
        await signIn(result.responsavel);
      } else {
        setStatus(
          result.reason === 'network'
            ? 'network'
            : result.reason === 'too_many_attempts'
            ? 'blocked'
            : 'error',
        );
      }
    } finally {
      submitting.current = false;
    }
  }, [canSubmit, porEmail, comSeletor, email, cpf, senha, signIn]);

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
            {comSeletor ? (
              <Box
                flexDirection="row"
                justifyContent="center"
                marginTop="m"
                accessibilityRole="tablist"
              >
                {(['cpf', 'email'] as const).map((opcao, i) => (
                  <React.Fragment key={opcao}>
                    {i > 0 ? (
                      <Text
                        variant="label"
                        color="textDisabled"
                        accessible={false}
                        importantForAccessibility="no"
                        accessibilityElementsHidden
                      >
                        {'  |  '}
                      </Text>
                    ) : null}
                    <Pressable
                      testID={`login-tipo-${opcao}`}
                      accessibilityRole="tab"
                      accessibilityState={{ selected: tipo === opcao }}
                      disabled={status === 'loading'}
                      onPress={() => {
                        tipoEscolhido.current = true;
                        setTipo(opcao);
                        setStatus('idle');
                      }}
                      hitSlop={12}
                    >
                      <Text
                        variant="label"
                        color={tipo === opcao ? 'primary' : 'textPrimary'}
                      >
                        {opcao === 'cpf' ? 'CPF' : 'E-MAIL'}
                      </Text>
                    </Pressable>
                  </React.Fragment>
                ))}
              </Box>
            ) : null}
            <Box marginTop={comSeletor ? 'm' : 'logoToField'}>
              {porEmail ? (
                <UnderlineField
                  testID="login-email"
                  accessibilityLabel="E-mail"
                  label="E-MAIL"
                  value={email}
                  onChangeText={onChangeEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  spellCheck={false}
                  textContentType="username"
                  autoComplete="email"
                  importantForAutofill="yes"
                  returnKeyType="next"
                  onSubmitEditing={() => senhaRef.current?.focus()}
                  submitBehavior="submit"
                  editable={status !== 'loading'}
                />
              ) : (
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
                  textContentType="username"
                  autoComplete="username"
                  importantForAutofill="yes"
                  editable={status !== 'loading'}
                />
              )}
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
                masked
                onChangeText={onChangeSenha}
                autoCorrect={false}
                autoCapitalize="none"
                spellCheck={false}
                keyboardType={
                  Platform.OS === 'android' ? 'visible-password' : 'default'
                }
                textContentType="password"
                autoComplete="current-password"
                importantForAutofill="yes"
                returnKeyType="go"
                onSubmitEditing={onSubmit}
                editable={status !== 'loading'}
              />
            </Box>
          </Animated.View>

          {temErro ? (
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
                  {mensagemErro}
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
  center: { alignItems: 'center' },
});
