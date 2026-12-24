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
    mandato: "15/07/2025 a 14/07/2027 (eleição na AGE de 10/07/2025)",
    sindico:    { nome: "Carlos Frederico Vidal de Almeida",  unidade: "Apto 1201 · Torre Frutos",   tel: "(85) 99807-1414" },
    subsindico: { nome: "Olavo Augusto Athayde Pimentel",     unidade: "Apto 1201 · Torre Árvores",  tel: "(85) 98118-2225" },
    conselho: [
      { nome: "Afonso Cavalcante",   unidade: "Apto 401 · Torre Frutos" },
      { nome: "Antônio Rogério Brandão Filho (Tom Brandão)", unidade: "Apto 1002 · Torre Árvores" },
      { nome: "Alexandre Silveira",  unidade: "Apto 1402 · Torre Frutos" }
    ],
    suplentes: [
      { nome: "Lívia Linard",   unidade: "Apto 1602 · Torre Frutos" },
      { nome: "Natália Barros", unidade: "Apto 201 · Torre Frutos" },
      { nome: "Isaac Andrade",  unidade: "Apto 501 · Torre Árvores" }
    ],
    contatos: {
      email: "livinggardenresidencial@gmail.com",
      cnpj: "49.240.712/0001-77",
      pix: "49.240.712/0001-77", pixTipo: "chave CNPJ",
      whatsappAdm: "+55 85 99160-5055"
    }
  },

  /* Contratados: preencha nome, tel (opcional) e obs (ex.: dias de atendimento). */
  contratados: [
    { funcao: "Assessoria jurídica", nome: "JMM Advogados", tel: "", obs: "" },
    { funcao: "Jardineiro", nome: "", tel: "", obs: "" },
    { funcao: "Piscineiro", nome: "", tel: "", obs: "" }
  ],

  documentos: {
    convencao: { titulo: "Convenção do Condomínio",  arquivo: "docs/convencao.pdf", atualizado: "", arquivo2: "docs/convencao-original.pdf", arquivo2rot: "Documento original completo (como registrado)", nota: "Cópia para leitura, sem as páginas do registro de imóveis e com números de CPF e de identidade ocultados. O documento original completo (sem ocultações) está no segundo botão." },
    regimento: { titulo: "Regimento Interno",        arquivo: "docs/regimento-interno.pdf", atualizado: "" }
  },

  /* data no formato AAAA-MM-DD; a lista aparece da mais nova para a mais antiga.
     regimento: false = a ata não altera o Regimento. Quando alterar, registre a mudança em `alteracoes` (com em: "AGE de tal data"). */
  atas: [
    { data: "2026-11-17", titulo: "Assembleia Geral Extraordinária — 17/11/2026", resumo: "Torre Flores: aprovada a via judicial (21 × 2). Aquecimento das piscinas adulta e spa com a empresa Hidrosan: 50% pelo fundo de reserva e taxa extra de R$ 170,00 em 4 parcelas (R$ 680,00 por unidade) a partir de dez/2026. Aprovada a nomeação dos prepostos indicados pela Cerus para representar o condomínio nas audiências das ações de cobrança (19 × 2). Prestação de contas adiada, com parecer favorável do Conselho Consultivo (jun/2025 a mai/2026). Não altera o Regimento. (Cópia publicada com os CPFs dos prepostos tarjados.)", arquivo: "docs/atas/age-2026-11-17.pdf", regimento: false },
    { data: "2026-09-17", titulo: "Assembleia Geral Extraordinária — 17/09/2026", resumo: "Aprovado o ajuizamento de ação de obrigação de fazer contra a construtora para os reparos pendentes nas duas torres (20 × 9). Aprovada a comissão especial para estudar melhorias (21 × 7). Apresentadas, sem votação, as alternativas jurídicas sobre a Torre Flores e as áreas de lazer não entregues; o tema voltará à pauta da próxima assembleia. A contratação de auditoria independente foi retirada de votação. Não altera o Regimento.", arquivo: "docs/atas/age-2026-09-17.pdf", regimento: false },
    { data: "2026-05-12", titulo: "Assembleia Geral Extraordinária — 12/05/2026", resumo: "Contratação da assessoria jurídica JMM Advogados; reforma da entrada da quadra (Nobrecon Engenharia) com taxa extra em duas parcelas; prioridades futuras (brinquedoteca e salão infantil) mantidas em estudo. Altera o Regimento: nova redação do Art. 181 (reincidência e multa progressiva) e inclusão do Art. 181-A (fundo de reserva para despesas processuais).", arquivo: "docs/atas/age-2026-05-12.pdf", regimento: true },
    { data: "2026-02-19", titulo: "Assembleia Geral Extraordinária — 19/02/2026", resumo: "Contratação do jardineiro como pessoa jurídica (unanimidade). Previsão orçamentária de 2026 com reajuste de 8,01% na cota, a partir de março de 2026 (12 × 2). Hidrômetros individuais: empresa Com Água, com instalação em duas parcelas e cobrança do equipamento a partir de março. Não altera o Regimento.", arquivo: "docs/atas/age-2026-02-19.pdf", regimento: false },
    { data: "2025-11-03", titulo: "Assembleia Geral Extraordinária — 03/11/2025", resumo: "Individualização da medição de água aprovada (23 × 2); R$ 3.132,52 de contas de água de jan–out/2025 rateados em dezembro de 2025 (R$ 36,85 por unidade). Padronização de películas nas janelas e varandas: transparência de 70% (23 votos). Projetos do arquiteto Gadelha aceitos, com orçamentos a vir. Prioridades de reforma: 1º deck da piscina, 2º brinquedoteca, 3º aquecimento da piscina. Altera o Regimento: Art. 95 (parágrafo único sobre direção perigosa) e Art. 169 (hipótese de despesas emergenciais).", arquivo: "docs/atas/age-2025-11-03.pdf", regimento: true },
    { data: "2025-07-10", titulo: "Assembleia Geral Extraordinária — 10/07/2025", resumo: "Aprovação das contas de 2024/25 e eleição da gestão para 15/07/2025 a 14/07/2027: síndico Carlos Frederico Vidal de Almeida; subsíndico Olavo Pimentel; Conselho Consultivo com Afonso Cavalcante, Antônio Brandão e Alexandre Silveira. Não altera o Regimento. (Cópia publicada com os CPFs ocultados.)", arquivo: "docs/atas/age-2025-07-10.pdf", regimento: false },
    { data: "2025-03-26", titulo: "Assembleia Geral Extraordinária — 26/03/2025", resumo: "Equipamentos do Pet Place: doação e manutenção do espaço sem equipamentos. Kit básico para o deck aprovado (9 × 8). Estudo elétrico de R$ 8.000 reprovado. Hidrômetros: decisão adiada. Mantida a mão de obra terceirizada (8 × 6 × 4). Aprovado projeto de arquitetura para melhorias nas áreas de lazer, exceto o deck. Altera o Regimento: Art. 45 (horário de mudanças e de entrega e retirada de grandes volumes).", arquivo: "docs/atas/age-2025-03-26.pdf", regimento: true },
    { data: "2025-06-17", titulo: "Assembleia Geral Extraordinária — 17/06/2025", resumo: "Inspeção predial e acompanhamento da construtora; vigilância; ponto de coleta de dejetos de pets; paisagismo, lixeiras e calibrador; taxa extra de R$ 580,84 por unidade em três parcelas. Altera o Regimento: entrada de prestador de serviço na garagem (Art. 93, § 2º).", arquivo: "docs/atas/age-2025-06-17.pdf", regimento: true },
    { data: "2025-01-30", titulo: "Assembleia Geral Ordinária — 30/01/2025", resumo: "Previsão orçamentária de 2025 e reajuste da cota condominial, aprovados por unanimidade, com início em fevereiro de 2025. Não altera o Regimento.", arquivo: "docs/atas/ago-2025-01-30.pdf", regimento: false },
    { data: "2024-08-27", titulo: "Assembleia Geral Ordinária — 27/08/2024", resumo: "Contas de jun/2023 a mai/2024 aprovadas por unanimidade. Aferição dos hidrômetros: o conselho apresentará proposta final. Cobrança da água: taxa mínima para todas as unidades, com o condomínio arcando até R$ 3.000,00 quando o consumo ultrapassar a tarifa mínima e rateio igual do excedente, se houver. Altera o Regimento: Art. 161 (mais de uma reserva por mês para eventos de aniversariantes, as adicionais mediante pagamento).", arquivo: "docs/atas/ago-2024-08-27.pdf", regimento: true },
    { data: "2024-05-16", titulo: "Assembleia Geral Extraordinária — 16/05/2024", resumo: "Vencimento da cota condominial passa para o dia 15 de cada mês, a partir de junho/2024 (unanimidade). Equipamentos do playground aprovados com recursos do caixa (unanimidade). Equipamentos da academia aprovados (24 votos), com cota extra de R$ 4.620,00 por unidade em 10 parcelas de R$ 462,00, a partir de junho/2024. Não altera o Regimento.", arquivo: "docs/atas/age-2024-05-16.pdf", regimento: false },
    { data: "2023-10-09", titulo: "Assembleia Geral Extraordinária — 09/10/2023", resumo: "Teto de R$ 50.000 para câmeras, controle de acesso facial, interfones e alarmes (unanimidade). Aprovado o texto final do Regimento Interno, com 194 artigos, com votação separada dos artigos que geraram discussão (7º, 45, 81, 109, 110, 112, 114, 127, 128, 131, 142, 152, 153, 155 e 166); os demais foram homologados. É a ata que aprovou o Regimento hoje publicado.", arquivo: "docs/atas/age-2023-10-09.pdf", regimento: true },
    { data: "2024-03-12", titulo: "Assembleia Geral Extraordinária — 12/03/2024", resumo: "Reajuste de 6,93% na cota, a partir de abril/2024 (11 votos e 1 abstenção). Ar-condicionado dos elevadores: funcionamento das 06h às 00h. Resíduos de animais: descarte centralizado na área pet. Adesão ao consórcio de energia Beberibe (unanimidade). Guarda-volumes nas garagens (empresa Parking Box, unanimidade). Bebedouros na academia, deck da piscina, salão gourmet e salão kids. Playground e protetores de condensadores: apresentados, sem deliberação. Sem alteração formal de artigo do Regimento.", arquivo: "docs/atas/age-2024-03-12.pdf", regimento: false }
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
    { nome: "Aécio Soares da Silva", cargo: "Ronda", foto: "docs/fotos/aecio-soares-da-silva.jpg" },
    { nome: "Manuel Genilson Lucas da Silva", cargo: "ASG", foto: "docs/fotos/manuel-genilson-lucas-da-silva.jpg" },
    { nome: "Anderson Furtado da Silva", cargo: "Porteiro diurno", foto: "docs/fotos/anderson-furtado-da-silva.jpg" },
    { nome: "Carlos André Rodrigues", cargo: "Administração", foto: "docs/fotos/carlos-andre-rodrigues.jpg", whatsapp: "+55 85 99160-5055" }
    /* , { nome: "Nome Sobrenome", cargo: "Porteiro", foto: null } */
  ],

  torres: {
    arvores: { unidades: "101 a 1702", descricao: "17 pavimentos-tipo com 2 apartamentos por andar, de 4 suítes e 4 vagas de garagem. 3 elevadores (2 sociais e 1 de serviço).", planta: "189 m² privativos · 4 suítes · 4 vagas" },
    frutos:  { unidades: "101 a 1703", descricao: "17 pavimentos-tipo com 3 apartamentos por andar, de 3 suítes, gabinete e 3 vagas de garagem. 4 elevadores (3 sociais e 1 de serviço).", planta: "152 m² privativos · 3 suítes · 3 vagas" },
    flores:  { unidades: "", descricao: "Torre prevista, ainda a construir." }
  },

  /* Espaços com regras no Regimento. horario/reserva/regras resumem os artigos citados (arts). Fotos: ilustrações (perspectivas artísticas) do projeto original. */
  lazer: [
    { nome: "Piscinas e deck molhado", local: "Área externa", foto: "docs/lazer/piscina-raia.jpg", arts: [109, 117],
      descricao: "Piscina adulto com raia de 25 m, aqua kids, piscina baby, deck molhado, SPA e solarium.",
      horario: "Das 05h às 22h; quem estiver usando os equipamentos pode permanecer até 00h, em silêncio.",
      reserva: "Não precisa. Só o deck, para eventos particulares, é reservado.",
      regras: ["Ducha antes de entrar na água e traje adequado.", "O morador pode levar até 20 visitantes, sempre acompanhados por ele.", "Menores de 12 anos só com adulto responsável.", "Proibido comer ou beber dentro da piscina e usar vidro, óleo ou cremes."] },
    { nome: "Spa e sauna", local: "Ed. Frutos", foto: "docs/lazer/spa.jpg", arts: [166, 168],
      descricao: "Spa com jatos de hidromassagem, sauna e área de massagem.",
      horario: "Diariamente, das 08h às 22h, respeitados os horários de manutenção e limpeza.",
      reserva: "Por reserva; a reserva inclui o acesso privativo à sauna, à jacuzzi e à área de massagem.",
      regras: ["Até 6 convidados por reserva, cadastrados.", "Menores de 12 anos só com os pais ou responsáveis; de 12 a 17 anos, com autorização dos pais.", "Qualquer defeito nos equipamentos deve ser avisado logo à Administração."] },
    { nome: "Espaço Fitness (academia)", local: "Ed. Árvores", foto: "docs/lazer/fitness.jpg", arts: [127, 137],
      descricao: "Academia interna, com lavabos, e espaço de fitness ao ar livre.",
      horario: "Sem restrição de horário, com silêncio das 22h às 08h.",
      reserva: "Não precisa; a Administração pode organizar horários se a procura exigir.",
      regras: ["Uso restrito a moradores; 1 visitante só em caráter excepcional, entre 10h e 15h.", "Menores de 12 anos não usam os equipamentos.", "Calçado adequado, limpar o aparelho depois do uso e usar fone de ouvido.", "Proibida a prática de exercícios de alta intensidade no estilo Cross Fit."] },
    { nome: "Quadras de squash e poliesportiva", local: "Squash no Ed. Frutos · quadra na área externa", foto: "docs/lazer/squash.jpg", arts: [142, 149],
      descricao: "Quadra de squash com piso de madeira e quadra esportiva com alambrado.",
      horario: "Das 08h às 22h.",
      reserva: "Por ordem de chegada ou reserva, de 1 hora, com máximo de 2 horas por vez.",
      regras: ["Reserva com visitantes só de segunda a quinta-feira.", "Até 8 visitantes no squash e 20 na quadra poliesportiva, cadastrados na portaria.", "Proibido levar vidro, copos ou alimentos para as quadras.", "Uso comercial e competições só se promovidos pelo condomínio."] },
    { nome: "Playground", local: "Área externa", foto: "docs/lazer/playground.jpg", arts: [138, 141],
      descricao: "Playground temático e áreas de circulação.",
      horario: "Livre acesso.",
      reserva: "Não precisa.",
      regras: ["Crianças sempre acompanhadas por um responsável e dentro do limite de idade de cada brinquedo.", "Animais não podem permanecer no playground, salvo no colo ou em bolsa apropriada."] },
    { nome: "Espaço Pet", local: "Área externa", foto: "docs/lazer/pet.jpg", arts: [120, 126],
      descricao: "Espaço para os animais, com dog bar e brinquedos.",
      horario: "A qualquer hora.",
      reserva: "Não precisa; o animal deve estar com o tutor.",
      regras: ["O tutor recolhe imediatamente a sujeira do animal.", "Nas áreas comuns, animais de coleira; os pequenos podem ir no colo ou em bolsa.", "Animais cadastrados na Administração e com vacinas em dia."] },
    { nome: "Salão de festas infantil e Espaço Kids", local: "Ed. Árvores", foto: "docs/lazer/festas-infantil.jpg", arts: [150, 165],
      descricao: "Salão de festas infantil com copa de apoio e lavabos, junto ao Espaço Kids. Playground e quadra podem ser usados como extensão da festa.",
      horario: "Das 08h às 22h; depois disso, só dentro do salão, em silêncio, até 00h.",
      reserva: "O salão é reservado por moradores, para até 50 convidados. O Espaço Kids, sozinho, não precisa de reserva.",
      regras: ["Lista nominal de convidados e taxa de reserva, conforme o Regimento.", "Vistoria antes e depois do evento.", "Espaço Kids sem reserva: crianças até 12 anos, com adulto responsável.", "Não é permitido furar paredes e tetos nem tirar móveis do espaço."] },
    { nome: "Espaço Gourmet", local: "Ed. Frutos", foto: "docs/lazer/gourmet.jpg", arts: [150, 165],
      descricao: "Espaço gourmet com churrasqueira, para confraternizações.",
      horario: "Das 08h às 22h; convidados podem ficar em ambiente fechado até 02h, em silêncio.",
      reserva: "Por reserva, de moradores, para até 40 convidados.",
      regras: ["Não pode usar as áreas de circulação do condomínio como extensão do evento.", "Lista nominal de convidados, vistoria antes e depois e taxa conforme o Regimento.", "Proibido fumar dentro do salão e uso comercial."] }
  ],

  /* Relação do Memorial Descritivo do projeto original: o que foi PROJETADO, não necessariamente o que foi entregue. */
  projetoOriginal: [
    { fase: "Fase 1 — área externa", itens: ["Porte cochère", "Guarita com vidro blindado, eclusa de segurança e sala de espera", "Boulevard de entrada", "Praça de entrada com fonte e espelho d'água", "Boulevard social", "Solarium com espreguiçadeiras", "Piscina adulto com raia de 25 m", "Deck molhado", "Deck da meditação", "Spa com jatos de hidromassagem", "Aqua kids", "Piscina baby", "Solarium das mamães", "Praça gourmet", "Churrasqueira gourmet", "Praça de acesso ao Edifício Frutos", "Praça relax", "Praça da leitura", "Recanto melhor amigo", "Praça dos esportes", "Praça das babás", "Playground", "Coleta seletiva e lixeira", "Casa de gás"] },
    { fase: "Fase 1 — Ed. Frutos", itens: ["Recepções 1 e 2", "Quadra de squash", "Espaço gourmet", "Spa/relax com lavabos", "Sauna"] },
    { fase: "Fase 2 — área externa", itens: ["Pet place com dog bar", "Quadra esportiva", "Praça das mamães", "Praça de acesso ao Edifício Árvores", "Fitness ao ar livre"] },
    { fase: "Fase 2 — Ed. Árvores", itens: ["Recepção", "Fitness com lavabos", "Festas infantil com espaço kids, copa de apoio e lavabos", "Espaço kids", "Vestiários e copa de funcionários", "Administração"] },
    { fase: "Fase 3 — área externa", itens: ["Boulevard social", "Praça de acesso ao Edifício Flores", "Praça das festas", "Lounge do descanso", "Praça do skatista e mini half pipe", "Praça dos jogos", "Praça do luau", "Praça da contemplação", "Gazebo relax", "Solarium com espreguiçadeiras"] },
    { fase: "Fase 3 — Ed. Flores", itens: ["Recepção", "Salão de jogos com lavabos", "Salão de festas com copa de apoio e lavabos", "Espaço mulher", "Sala de estudos"] }
  ],

  /* ALTERAÇÕES DO REGIMENTO aprovadas em assembleia (texto vigente).
     tipo "altera": informe o novo texto, um item por parágrafo/alínea.
     tipo "revoga": o artigo aparece como revogado.  Exemplo:
     { art: 81, tipo: "altera", em: "AGE de 17/06/2025", nota: "", texto: ["Novo caput...", "a) ...", "§1º ..."] },
     { art: 99, tipo: "revoga", em: "AGO de 10/03/2024" } */
  alteracoes: [
    { art: 93, tipo: "acrescenta", em: "AGE de 17/06/2025", texto: ["§ 2º A entrada de prestador de serviço na garagem deverá ser autorizada pelo representante do apartamento contratante, ficando este responsável pela orientação do local adequado para estacionamento, bem como por qualquer infração a ser cometida."] },
    { art: 45, tipo: "altera", em: "AGE de 26/03/2025", texto: ["As mudanças, assim como entregas e retiradas de grandes volumes, poderão ser realizadas das 08h às 12h e 13h às 18h, exceto domingos e feriados."] },
    { art: 95, tipo: "acrescenta", em: "AGE de 03/11/2025", texto: ["Parágrafo Único. Independentemente do limite de velocidade, será considerada infração passível de notificação ou multa toda conduta que caracterize direção perigosa nas áreas comuns do condomínio, tais como: manobras bruscas, avanço repentino nas rampas ou curvas, desrespeito à sinalização interna, circulação com atenção reduzida e outras situações que coloquem em risco a segurança de pedestres, veículos ou estruturas do condomínio."] },
    { art: 169, tipo: "acrescenta", em: "AGE de 03/11/2025", nota: "A ata designa este dispositivo como § 3º; foi numerado como § 4º porque o § 3º já existia.", texto: ["§ 4º Caso o prejuízo causado gere situação de emergência, afetando funcionalidade essencial ou segurança, conforme parecer do Conselho Consultivo, o condomínio fica autorizado a arcar com as despesas emergenciais, se necessário utilizando o fundo de reserva, para posterior ressarcimento pelo responsável."] },
    { art: 161, tipo: "acrescenta", em: "AGO de 27/08/2024", nota: "A ata não traz a redação literal do dispositivo; o texto segue os termos aprovados e deve ser validado.", texto: ["Parágrafo Único. Para eventos de aniversariantes, será permitida mais de uma reserva por mês; as reservas adicionais aos moradores só serão permitidas mediante pagamento e deverão ser comprovadas junto à administração do condomínio."] },
    { art: "37-A", apos: 37, tipo: "inclui", em: "AGE de 03/11/2025", nota: "Redação elaborada a partir da ata; a validar.", texto: ["As películas aplicadas nas janelas e varandas das unidades deverão ter transparência de 70% (setenta por cento). Os condôminos que possuírem películas mais escuras deverão substituí-las, a fim de adequar-se ao padrão aprovado e preservar a uniformidade visual da fachada do condomínio."] },
    { art: "87-A", apos: 87, tipo: "inclui", em: "AGE de 12/03/2024", nota: "Redação elaborada a partir da ata; a validar.", texto: ["Os aparelhos de ar-condicionado dos elevadores funcionarão das 06h às 00h. Caso o custo de manutenção tenha aumento significativo, será convocada nova assembleia para reavaliar o horário."] },
    { art: "124-A", apos: 124, tipo: "inclui", em: "AGE de 12/03/2024 e AGE de 17/06/2025", nota: "Redação elaborada a partir das atas; a validar.", texto: ["Os resíduos de animais de estimação deverão ser descartados nos pontos de coleta destinados a esse fim: o do Espaço Pet e o localizado mais próximo à portaria, não sendo permitido o descarte nas demais lixeiras do condomínio."] },
    { art: 181, tipo: "altera", em: "AGE de 12/05/2026", texto: [
      "Considera-se reincidência a nova infração ao mesmo dispositivo deste Regimento praticada pela mesma unidade no prazo de 12 (doze) meses contados da data em que a penalidade anterior se tornar definitiva, assim entendida aquela contra a qual não caiba mais recurso na esfera condominial.",
      "§ 1º Em caso de reincidência, a multa será aplicada de forma progressiva sobre o valor base previsto para a infração, nos seguintes termos:",
      "I – 1ª reincidência: dobro da multa;",
      "II – 2ª reincidência: triplo da multa;",
      "III – 3ª reincidência: quádruplo da multa;",
      "IV – 4ª reincidência: quíntuplo da multa;",
      "V – 5ª reincidência e seguintes: ao valor da reincidência anterior soma-se o valor base da infração a cada nova ocorrência.",
      "§ 2º A aplicação de multa por reincidência não impede a adoção de outras medidas administrativas ou judiciais cabíveis.",
      "§ 3º Decorrido o prazo de 12 (doze) meses sem nova infração ao mesmo dispositivo, nova ocorrência será tratada como primeira reincidência, independentemente do histórico anterior da unidade.",
      "§ 4º Sem prejuízo da aplicação da gradação prevista neste artigo, nos casos de conduta considerada grave ou antissocial, o Síndico, após parecer do Conselho Consultivo, poderá decidir pela aplicação de multa em valor superior aos patamares progressivos estabelecidos, observado o limite legal aplicável."
    ] },
    { art: "181-A", apos: 181, tipo: "inclui", em: "AGE de 12/05/2026", texto: [
      "Fica autorizada a utilização do fundo de reserva para custeio de despesas processuais judiciais e extrajudiciais consideradas emergenciais e de interesse coletivo do condomínio, desde que previamente justificadas pelo Síndico e submetidas à ciência do Conselho Consultivo, devendo os valores utilizados serem posteriormente recompostos ao fundo, conforme deliberação assemblear."
    ] }
  ],

  /* situacao: "Planejada", "Em andamento" ou "Concluída". progresso: 0 a 100. */
  reformas: [
    /* { titulo: "Reforma da piscina", descricao: "…", situacao: "Em andamento", progresso: 40, previsao: "março/2027" }, */
  ]
};
