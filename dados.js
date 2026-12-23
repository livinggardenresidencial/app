/* ============================================================
   CONTEÚDO DO APP — é aqui que se edita tudo.
   Para trocar um texto: edite entre aspas. Para publicar um PDF:
   coloque o arquivo na pasta "docs" e escreva o caminho em "arquivo",
   por exemplo:  arquivo: "docs/regimento-interno.pdf"
   Deixe  arquivo: null  enquanto o documento não estiver pronto.
   ============================================================ */
window.DADOS = {

  /* Acesso (barreira leve): login = número do apartamento, senha = nome da torre.
     andares / aptosPorAndar definem quais apartamentos são aceitos (ex.: 101 a 1702).
     Para abrir o app sem login, deixe  torres: [].
     ATENÇÃO: não é segurança real; o conteúdo continua público no repositório. */
  acesso: { torres: [
    { nome: "Árvores", senha: "arvores", andares: 17, aptosPorAndar: 2 },
    { nome: "Frutos",  senha: "frutos",  andares: 17, aptosPorAndar: 3 }
  ] },

  gestao: {
    sindico:    { nome: "Carlos Frederico", unidade: "Apto 1201 · Torre Frutos",   tel: "(85) 98118-2225" },
    subsindico: { nome: "Olavo Pimentel",   unidade: "Apto 1201 · Torre Árvores",  tel: "(85) 9807-1414" },
    conselho: [
      { nome: "Alexandre",   unidade: "Apto 1402 · Torre Frutos" },
      { nome: "Tom Brandão", unidade: "Apto 1002 · Torre Árvores" },
      { nome: "Afonso",      unidade: "Apto 401 · Torre Frutos" }
    ],
    contatos: {
      email: "livinggardenresidencial@gmail.com",
      cnpj: "49.240.712/0001-77",
      pix: "49.240.712/0001-77", pixTipo: "chave CNPJ",
      whatsappAdm: "+55 85 9160-5055"
    }
  },

  /* Contratados: preencha nome, tel (opcional) e obs (ex.: dias de atendimento). */
  contratados: [
    { funcao: "Advogado",   nome: "", tel: "", obs: "" },
    { funcao: "Jardineiro", nome: "", tel: "", obs: "" },
    { funcao: "Piscineiro", nome: "", tel: "", obs: "" }
  ],

  documentos: {
    convencao: { titulo: "Convenção do Condomínio",  arquivo: null, atualizado: "" },
    regimento: { titulo: "Regimento Interno",        arquivo: "docs/regimento-interno.pdf", atualizado: "" }
  },

  /* data no formato AAAA-MM-DD; a lista aparece da mais nova para a mais antiga */
  atas: [
    { data: "2025-06-17", titulo: "Assembleia Geral Extraordinária — 17/06/2025", resumo: "", arquivo: null }
  ],

  /* foto: "docs/fotos/nome.jpg" (opcional; cargo ASG = Auxiliar de Serviços Gerais). Sem foto, aparecem as iniciais. */
  funcionarios: [
    { nome: "Jean Carlos", cargo: "ASG", foto: "docs/fotos/jean-carlos.jpg" },
    { nome: "Francisco Marcos", cargo: "ASG", foto: "docs/fotos/francisco-marcos.jpg" },
    { nome: "Gilmario Ferreira Lima", cargo: "Ronda", foto: "docs/fotos/gilmario-ferreira-lima.jpg" },
    { nome: "Wladson Gondim da Silva", cargo: "Porteiro diurno", foto: "docs/fotos/wladson-gondim-da-silva.jpg" },
    { nome: "Rafael Silva de Sousa", cargo: "Porteiro noturno", foto: "docs/fotos/rafael-silva-de-sousa.jpg" },
    { nome: "Alonso Oliveira", cargo: "Vigilante", foto: "docs/fotos/alonso-oliveira.jpg" },
    { nome: "Sérgio Eduardo Vieira Rodrigues", cargo: "Porteiro noturno", foto: "docs/fotos/sergio-eduardo-vieira-rodrigues.jpg" },
    { nome: "Aécio Soares da Silva", cargo: "", foto: "docs/fotos/aecio-soares-da-silva.jpg" },   /* cargo a informar */
    { nome: "Manuel Genilson Lucas da Silva", cargo: "ASG", foto: "docs/fotos/manuel-genilson-lucas-da-silva.jpg" },
    { nome: "Anderson Furtado da Silva", cargo: "Porteiro diurno", foto: "docs/fotos/anderson-furtado-da-silva.jpg" },
    { nome: "Carlos André Rodrigues", cargo: "Administração", foto: "docs/fotos/carlos-andre-rodrigues.jpg", whatsapp: "+55 85 9160-5055" }
    /* , { nome: "Nome Sobrenome", cargo: "Porteiro", foto: null } */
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

  /* ALTERAÇÕES DO REGIMENTO aprovadas em assembleia (texto vigente).
     tipo "altera": informe o novo texto, um item por parágrafo/alínea.
     tipo "revoga": o artigo aparece como revogado.  Exemplo:
     { art: 81, tipo: "altera", em: "AGE de 17/06/2025", nota: "", texto: ["Novo caput...", "a) ...", "§1º ..."] },
     { art: 99, tipo: "revoga", em: "AGO de 10/03/2024" } */
  alteracoes: [],

  /* situacao: "Planejada", "Em andamento" ou "Concluída". progresso: 0 a 100. */
  reformas: [
    /* { titulo: "Reforma da piscina", descricao: "…", situacao: "Em andamento", progresso: 40, previsao: "março/2027" }, */
  ]
};
