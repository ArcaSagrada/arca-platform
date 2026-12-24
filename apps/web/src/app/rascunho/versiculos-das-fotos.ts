import { CULTO_DE_ADORACAO, ESCOLA_DOMINICAL, SANTA_CEIA } from "./dados";

export type Versiculo = { texto: string; referencia: string };

/**
 * Versículo de cada foto do carrossel (lista aprovada pelo dono em 24/12/2026).
 * Almeida Revista e Corrigida, edição de 2009 (ARC, Sociedade Bíblica do Brasil), versículos inteiros, copiados
 * automaticamente das listas já conferidas do Na Bíblia e do Orai por Nós. NUNCA editar o texto à mão.
 * Só a primeira letra vira maiúscula, e entra ponto final quando o versículo termina no meio da frase.
 */
export const VERSICULOS: Record<string, Versiculo> = {
  "igreja-cheia": {
    texto:
      "Porque onde estiverem dois ou três reunidos em meu nome, aí estou eu no meio deles.",
    referencia: "Mateus 18:20 (ARC)",
  },
  coral: {
    texto:
      "E pôs um novo cântico na minha boca, um hino ao nosso Deus; muitos o verão, e temerão, e confiarão no Senhor.",
    referencia: "Salmos 40:3 (ARC)",
  },
  pulpito: {
    texto:
      "E disse-lhes: Ide por todo o mundo, pregai o evangelho a toda criatura.",
    referencia: "Marcos 16:15 (ARC)",
  },
  "festa-baloes": {
    texto: "Este é o dia que fez o Senhor; regozijemo-nos e alegremo-nos nele.",
    referencia: "Salmos 118:24 (ARC)",
  },
  "atentos-a-palavra": {
    texto:
      "Mas ele disse: Antes, bem-aventurados os que ouvem a palavra de Deus e a guardam.",
    referencia: "Lucas 11:28 (ARC)",
  },
  "arca-no-pulpito": {
    texto: "E conhecereis a verdade, e a verdade vos libertará.",
    referencia: "João 8:32 (ARC)",
  },
  oracao: {
    texto:
      "Perto está o Senhor de todos os que o invocam, de todos os que o invocam em verdade.",
    referencia: "Salmos 145:18 (ARC)",
  },
  "casa-de-deus": {
    texto:
      "Certamente que a bondade e a misericórdia me seguirão todos os dias da minha vida; e habitarei na Casa do Senhor por longos dias.",
    referencia: "Salmos 23:6 (ARC)",
  },
  "culto-de-frente": {
    texto:
      "Deus é Espírito, e importa que os que o adoram o adorem em espírito e em verdade.",
    referencia: "João 4:24 (ARC)",
  },
  "conjunto-lilas": {
    texto: "Bem-aventurados os limpos de coração, porque eles verão a Deus.",
    referencia: "Mateus 5:8 (ARC)",
  },
  "louvor-do-alto": {
    texto:
      "Bendize, ó minha alma, ao Senhor, e tudo o que há em mim bendiga o seu santo nome.",
    referencia: "Salmos 103:1 (ARC)",
  },
  "familia-reunida": {
    texto:
      "Nisto todos conhecerão que sois meus discípulos, se vos amardes uns aos outros.",
    referencia: "João 13:35 (ARC)",
  },
  "igreja-reunida": {
    texto: "Entrega o teu caminho ao Senhor; confia nele, e ele tudo fará.",
    referencia: "Salmos 37:5 (ARC)",
  },
};

/**
 * Versículo próprio de cada culto (pedido do dono em 24/12/2026): vale na foto daquele culto no carrossel e no ao vivo.
 * ARC 2009, comparados um a um com o banco do Na Bíblia e com o Bíblia Online. NUNCA editar o texto à mão.
 */
export const VERSICULOS_DOS_CULTOS: Record<string, Versiculo> = {
  [ESCOLA_DOMINICAL]: {
    texto: "Lâmpada para os meus pés é tua palavra e luz, para o meu caminho.",
    referencia: "Salmos 119:105 (ARC)",
  },
  [CULTO_DE_ADORACAO]: {
    texto:
      "Ó, vinde, adoremos e prostremo-nos! Ajoelhemos diante do Senhor que nos criou.",
    referencia: "Salmos 95:6 (ARC)",
  },
  [SANTA_CEIA.nome]: {
    texto:
      "Porque, todas as vezes que comerdes este pão e beberdes este cálice, anunciais a morte do Senhor, até que venha.",
    referencia: "1 Coríntios 11:26 (ARC)",
  },
  "Manhã com Deus com Propósito": {
    texto:
      "Pela manhã, ouvirás a minha voz, ó Senhor; pela manhã, me apresentarei a ti, e vigiarei.",
    referencia: "Salmos 5:3 (ARC)",
  },
  "Tarde com Deus com Propósito": {
    texto:
      "De tarde, e de manhã, e ao meio-dia, orarei; e clamarei, e ele ouvirá a minha voz.",
    referencia: "Salmos 55:17 (ARC)",
  },
  "Noite com Deus com Propósito": {
    texto:
      "Contudo, o Senhor mandará de dia a sua misericórdia, e de noite a sua canção estará comigo: a oração ao Deus da minha vida.",
    referencia: "Salmos 42:8 (ARC)",
  },
  "Culto de Aprendizado na Palavra": {
    texto: "Desvenda os meus olhos, para que veja as maravilhas da tua lei.",
    referencia: "Salmos 119:18 (ARC)",
  },
  "Culto de Ensino": {
    texto:
      "Toda Escritura divinamente inspirada é proveitosa para ensinar, para redarguir, para corrigir, para instruir em justiça.",
    referencia: "2 Timóteo 3:16 (ARC)",
  },
};
