import React from 'react';
import DataErrorScreen from '../features/auth/screens/DataErrorScreen';

type State = { erro: boolean; tentativa: number };

/**
 * Erro inesperado ao desenhar: tela de erro com "TENTAR NOVAMENTE", que remonta os filhos com
 * uma key nova (specs/009-melhorias FR-006, research R3).
 */
export default class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = { erro: false, tentativa: 0 };

  static getDerivedStateFromError(): Partial<State> {
    return { erro: true };
  }

  private tentarDeNovo = () => {
    this.setState(s => ({ erro: false, tentativa: s.tentativa + 1 }));
  };

  render() {
    if (this.state.erro) {
      return <DataErrorScreen onRetry={this.tentarDeNovo} />;
    }
    return (
      <React.Fragment key={this.state.tentativa}>
        {this.props.children}
      </React.Fragment>
    );
  }
}
