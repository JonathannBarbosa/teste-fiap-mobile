import React from 'react';
import { Image, Pressable } from 'react-native';
import { useTheme } from '@shopify/restyle';
import Box from '../../components/Box';
import Text from '../../components/Text';
import type { Theme } from '../../theme/theme';

const logo = require('../../assets/images/logo.png');

type Props = {
  mostrarTrocarPerfil: boolean;
  onTrocarPerfil: () => void;
  onSair: () => void;
};

/** Barra "Ações" do Figma (nó 3:247): logo à esquerda, ações à direita. */
export default function HeaderActions({
  mostrarTrocarPerfil,
  onTrocarPerfil,
  onSair,
}: Props) {
  const theme = useTheme<Theme>();
  // Área de toque de 44 × 44 sem mudar o visual (research R8).
  const slop =
    (theme.sizes.touchTarget - theme.textVariants.action.lineHeight) / 2;
  const hitSlop = { top: slop, bottom: slop, left: slop, right: slop };

  return (
    <Box
      height={theme.sizes.actionsBarHeight}
      flexDirection="row"
      justifyContent="space-between"
      alignItems="flex-start"
      paddingHorizontal="s"
      paddingTop="s"
      backgroundColor="background"
    >
      <Image
        source={logo}
        resizeMode="contain"
        accessibilityIgnoresInvertColors
        style={{
          width: theme.sizes.headerLogoWidth,
          height: theme.sizes.headerLogoHeight,
        }}
      />
      <Box flexDirection="row">
        {mostrarTrocarPerfil ? (
          <Pressable
            testID="header-switch-profile"
            accessibilityRole="button"
            hitSlop={hitSlop}
            onPress={onTrocarPerfil}
          >
            <Text variant="action" maxFontSizeMultiplier={1.3}>
              TROCAR PERFIL
            </Text>
          </Pressable>
        ) : null}
        <Box marginLeft={mostrarTrocarPerfil ? 'actionGap' : 'none'}>
          {/* Ícone 10 × 10 do Figma entra quando a pendência P2 for resolvida (specs/002-cabecalho-rodape/research.md R11). */}
          <Pressable
            testID="header-sign-out"
            accessibilityRole="button"
            hitSlop={hitSlop}
            onPress={onSair}
          >
            <Text variant="action" maxFontSizeMultiplier={1.3}>
              SAIR
            </Text>
          </Pressable>
        </Box>
      </Box>
    </Box>
  );
}
