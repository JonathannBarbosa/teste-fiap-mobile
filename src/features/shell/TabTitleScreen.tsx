import React from 'react';
import Box from '../../components/Box';
import PageTitle from './PageTitle';

/**
 * Conteúdo provisório da aba BOLETIM: só o título, até a feature 004 (FR-013 da 002).
 */
export default function TabTitleScreen({ title }: { title: string }) {
  return (
    <Box flex={1} paddingTop="titleTop">
      <PageTitle>{title}</PageTitle>
    </Box>
  );
}
