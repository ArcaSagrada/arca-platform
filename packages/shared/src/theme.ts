/** Identidade visual compartilhada entre web e mobile. */
export const cores = {
  primaria: "#1F3A5F", // azul profundo (águas / céu)
  primariaEscura: "#142843",
  destaque: "#C9A227", // dourado (aliança)
  madeira: "#7A5230", // madeira da arca
  fundo: "#FAF7F2",
  superficie: "#FFFFFF",
  texto: "#1C1C1C",
  textoSuave: "#5B6472",
  borda: "#E7E1D6",
} as const;

export type Cores = typeof cores;
