/* ============================================================
   CONTEÚDO DO APP — é aqui que se edita tudo.
   Para trocar um texto: edite entre aspas. Para publicar um PDF:
   coloque o arquivo na pasta "docs" e escreva o caminho em "arquivo",
   por exemplo:  arquivo: "docs/regimento-interno.pdf"
   Deixe  arquivo: null  enquanto o documento não estiver pronto.
   ============================================================ */
window.DADOS = {

  documentos: {
    convencao: { titulo: "Convenção do Condomínio",  arquivo: null, atualizado: "" },
    regimento: { titulo: "Regimento Interno",        arquivo: null, atualizado: "" }
  },

  /* data no formato AAAA-MM-DD; a lista aparece da mais nova para a mais antiga */
  atas: [
    { data: "2025-06-17", titulo: "Assembleia Geral Extraordinária — 17/06/2025", resumo: "", arquivo: null }
  ],

  /* foto: "docs/fotos/nome.jpg" (opcional). Sem foto, aparecem as iniciais. */
  funcionarios: [
    /* { nome: "Nome Sobrenome", cargo: "Porteiro", foto: null }, */
  ],

  torres: {
    arvores: { unidades: "101 a 1702", descricao: "" },
    frutos:  { unidades: "101 a 1703", descricao: "" },
    flores:  { unidades: "", descricao: "Torre prevista, ainda a construir." }
  },

  lazer: [
    { nome: "Espaço Pet",  descricao: "", horario: "", regras: "" },
    { nome: "Academia",    descricao: "", horario: "", regras: "" }
  ],

  /* situacao: "Planejada", "Em andamento" ou "Concluída". progresso: 0 a 100. */
  reformas: [
    /* { titulo: "Reforma da piscina", descricao: "…", situacao: "Em andamento", progresso: 40, previsao: "março/2027" }, */
  ]
};
