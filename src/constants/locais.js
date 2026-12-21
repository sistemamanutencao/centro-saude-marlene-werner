/* Ambientes confirmados e opções genéricas para cadastro progressivo.
   Lado A/B é referência complementar, nunca pavimento independente. */
const LOCAIS_POR_ANDAR_MANUTENCAO = Object.freeze({
  "Subsolo (SS)": Object.freeze(["Área geral do subsolo", "Entrada Pró-Rim", "Área técnica", "Corredor", "Outro ambiente (cadastrar)" ]),
  "Térreo": Object.freeze(["Studio Nobre", "Hall/recepção", "Corredor de ligação A-B", "Área técnica", "Outro ambiente (cadastrar)"]),
  "1º andar": Object.freeze(["Ambiente não cadastrado", "Corredor de ligação A-B", "Área técnica", "Outro ambiente (cadastrar)"]),
  "2º andar": Object.freeze(["ITC", "Corredor de ligação A-B", "Área técnica", "Outro ambiente (cadastrar)"]),
  "3º andar": Object.freeze(["Pró-Rim", "Corredor de ligação A-B", "Área técnica", "Outro ambiente (cadastrar)"]),
  "4º andar": Object.freeze(["Ambiente não cadastrado", "Corredor de ligação A-B", "Área técnica", "Outro ambiente (cadastrar)"]),
  "5º andar": Object.freeze(["Pró-Rim", "Associação", "Corredor de ligação A-B", "Área técnica", "Outro ambiente (cadastrar)"]),
  "6º andar": Object.freeze(["Lapidare", "Corredor de ligação A-B", "Área técnica", "Outro ambiente (cadastrar)"]),
  "7º andar": Object.freeze(["IOA", "Corredor de ligação A-B", "Área técnica", "Outro ambiente (cadastrar)"]),
  "8º andar": Object.freeze(["Telhado inferior", "Telhado superior", "Acesso técnico", "Outro ambiente (cadastrar)"])
});

const REFERENCIAS_LADO_MANUTENCAO = Object.freeze(["Não se aplica", "Lado A", "Lado B", "Corredor de ligação A-B"]);

const ATIVOS_FIXOS_INICIAIS = Object.freeze([
  { codigo: "ELEV-01", nome: "Elevador 1", local: "Circulação vertical - lado A", observacao: "Atende todos os pavimentos e acesso inferior das telhas do telhado." },
  { codigo: "ELEV-02", nome: "Elevador 2", local: "Circulação vertical - lado B", observacao: "Atende todos os pavimentos e acesso acima do telhado." },
  { codigo: "ELEV-03", nome: "Elevador 3", local: "Circulação vertical - lado B", observacao: "Atende todos os pavimentos e acesso acima do telhado." }
]);
