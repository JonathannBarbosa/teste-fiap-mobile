import React from 'react';
import { ScrollView } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import App from '../App';
import { SESSION_KEY } from '../src/features/auth/session/sessionStorage';
import { SELECTED_STUDENT_KEY } from '../src/features/student/selectedStudentStorage';
import { appStorage as storage } from '../src/storage/appStorage';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

beforeEach(async () => {
  await storage.clear();
  await storage.setItem(SESSION_KEY, '{"responsavelId":1}');
  await storage.setItem(SELECTED_STUDENT_KEY, '{"responsavelId":1,"rm":12567}');
});
afterEach(() => jest.restoreAllMocks());

async function abrirBoletim() {
  await render(<App />);
  await screen.findByTestId('header-student-name');
  await fireEvent.press(screen.getByTestId('tab-boletim'));
  await screen.findByTestId('boletim-trimester-1');
}

describe('casca autenticada (009 FR-009)', () => {
  it('tocar na aba ativa volta ao topo', async () => {
    const scrollTo = jest.spyOn(ScrollView.prototype, 'scrollTo');
    await abrirBoletim();
    await fireEvent.press(screen.getByTestId('tab-boletim'));
    expect(scrollTo).toHaveBeenCalledWith({ y: 0, animated: true });
  });
});
