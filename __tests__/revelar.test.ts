import { deslocamento } from '../src/features/shell/revelar';

// Área visível do ScrollView: y 100 a 700 (009 FR-012).
const area = { y: 100, altura: 600 };

describe('deslocamento (009 FR-012)', () => {
  it('bloco que já cabe não rola', () => {
    expect(deslocamento({ y: 200, altura: 300 }, area, 16)).toBe(0);
  });

  it('rola o necessário para o fim do bloco caber, com margem', () => {
    // fim 800 + 16 - 700 = 116
    expect(deslocamento({ y: 500, altura: 300 }, area, 16)).toBe(116);
  });

  it('bloco maior que a área para com o topo na margem', () => {
    // topo 400 - 16 - 100 = 284
    expect(deslocamento({ y: 400, altura: 1200 }, area, 16)).toBe(284);
  });

  it('bloco que começa acima da área não rola para cima', () => {
    expect(deslocamento({ y: 50, altura: 1000 }, area, 16)).toBe(0);
  });
});
