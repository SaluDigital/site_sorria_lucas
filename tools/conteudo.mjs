// Todo o conteúdo editável do site está neste arquivo.
// Depois de alterar, rode na raiz do projeto:  node tools/build.mjs

export const clinica = {
  nome: 'Sorria Lucas',
  nomeCompleto: 'Sorria Lucas Odontologia',
  url: 'https://sorrialucas.com.br/',
  telefone: '(65) 99815-9510',
  telefoneE164: '+5565998159510',
  whatsapp: '5565998159510',
  instagram: 'https://www.instagram.com/sorrialucasodontologia/',
  instagramUser: '@sorrialucasodontologia',
  facebook: 'https://www.facebook.com/sorria.lucas.7',
  // Endereço igual ao da ficha do Google
  rua: 'Av. Mato Grosso, 807 E',
  bairro: 'Centro',
  cidade: 'Lucas do Rio Verde',
  uf: 'MT',
  cep: '78455-000',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Sorria+Lucas+Odontologia%2C+Av.+Mato+Grosso%2C+807+E%2C+Lucas+do+Rio+Verde+-+MT',
  mapaEmbed: 'https://maps.google.com/maps?q=Sorria+Lucas+Odontologia%2C+Lucas+do+Rio+Verde&z=15&output=embed',
  // Atualize de tempos em tempos conforme a ficha do Google
  google: { nota: '4,9', total: 117 },
  responsavel: { nome: 'Dra. Mayara Rossetto Bittencourt', titulo: 'Cirurgiã-Dentista', cro: 'CRO-MT 6701' },
};

// dia: 0 = domingo ... 6 = sábado  |  horas em formato 24h
export const horarios = [
  { rotulo: 'Segunda-feira', dias: [1], abre: 8, fecha: 19 },
  { rotulo: 'Terça a sexta', dias: [2, 3, 4, 5], abre: 8, fecha: 18 },
  { rotulo: 'Sábado', dias: [6], abre: 8, fecha: 12 },
];

// Deixe cro: null enquanto não tiver o número. O site mostra "a confirmar".
export const equipe = [
  {
    nome: 'Dra. Mayara Rossetto Bittencourt',
    especialidade: 'Endodontia',
    funcao: 'Responsável técnica',
    cro: 'CRO-MT 6701',
    foto: 'dra-mayara-bittencourt',
    larguras: [[400, 400], [800, 572]],
    altura: [572, 731],
  },
  {
    nome: 'Dr. Marcelo A. Bittencourt',
    especialidade: 'Implantodontia',
    cro: null,
    foto: 'dr-marcelo-bittencourt',
    larguras: [[400, 400], [582, 582]],
    altura: [582, 768],
  },
  {
    nome: 'Dr. Pablo F. Rossetto',
    especialidade: 'Prótese Dentária',
    cro: null,
    foto: 'dr-pablo-rossetto',
    larguras: [[400, 400], [800, 800]],
    altura: [800, 1055],
  },
];

// Para incluir um novo depoimento, preencha um dos espaços reservados:
// { nome: 'Nome', texto: 'Comentário...', estrelas: 5, fonte: 'Google' }
// Use "estrelas" apenas com a nota que a pessoa realmente deu.
export const depoimentos = [
  { nome: 'Natani Ferrari', texto: 'A melhor clínica com os melhores profissionais. 💗' },
  { nome: 'Janaina Glaucia Silva', texto: 'Super recomendo, muito bons e excelentes profissionais.' },
  { nome: 'Genival Oliveira', texto: 'Super recomendo, ótimo atendimento e profissionais.' },
  { nome: 'Priscilla Martinez', texto: 'A melhor clínica de Lucas, sem dúvida!!! Amei!!! 😍' },
  { reservado: true },
  { reservado: true },
];

// A ordem aqui é a ordem no menu e na página inicial.
// Os textos clínicos devem ser revisados pela responsável técnica antes da publicação.
export const tratamentos = [
  {
    slug: 'implantodontia',
    nome: 'Implantodontia',
    icone: 'implante',
    resumo: 'Implantes para voltar a mastigar e sorrir com segurança.',
    titulo: 'Implante dentário',
    seoTitulo: 'Implante Dentário em Lucas do Rio Verde | Sorria Lucas',
    seoDesc: 'Implantes dentários em Lucas do Rio Verde-MT: unitário, múltiplo, protocolo e enxerto ósseo. Agende sua avaliação na Sorria Lucas pelo WhatsApp.',
    chamada: 'O implante substitui o dente e a raiz por um pino de titânio que sustenta uma prótese fixa. Quando o caso permite, a cirurgia é guiada, sem cortes e sem pontos.',
    foto: ['consultorio-sorria-lucas', [640, 1130], [1130, 787], 'Consultório da Sorria Lucas com cadeira odontológica e janela para a rua'],
    indicado: ['Perda de um, vários ou todos os dentes', 'Próteses móveis que machucam ou se soltam', 'Dificuldade para mastigar alimentos mais firmes', 'Dentes condenados que precisam ser substituídos'],
    etapas: [
      ['Diagnóstico', 'Avaliamos a saúde da boca e, com exames de imagem, se há osso suficiente para receber o implante.'],
      ['Cirurgia', 'O pino de titânio é posicionado no osso, com anestesia local.'],
      ['Cicatrização', 'O osso se integra ao implante. O tempo varia de pessoa para pessoa.'],
      ['Confecção', 'Escolhemos a cor, fazemos a moldagem e o laboratório produz a coroa.'],
      ['Fixação', 'A prótese é instalada sobre o implante e a mordida é ajustada.'],
    ],
    tiposTitulo: 'Tipos de implante',
    tipos: [
      ['Implante unitário', 'Repõe um único dente sem desgastar os vizinhos.'],
      ['Implantes múltiplos', 'Para repor dois ou mais dentes, com coroas ou pontes fixas.'],
      ['Prótese protocolo', 'Uma arcada completa apoiada em implantes.'],
      ['Enxerto ósseo', 'Recupera o volume de osso quando ele não é suficiente.'],
    ],
    faq: [
      ['Implante dentário dói?', 'A cirurgia é feita com anestesia local, então você não sente dor durante o procedimento. Nos dias seguintes pode haver algum desconforto, controlado com a medicação indicada.'],
      ['Quanto tempo leva o tratamento?', 'Depende da quantidade e da qualidade do osso, do número de implantes e da cicatrização. Na avaliação você recebe uma previsão para o seu caso.'],
      ['Quem pode fazer implante?', 'A maioria dos adultos com boa saúde geral. Condições como diabetes descompensado e tabagismo precisam ser avaliadas antes.'],
    ],
  },
  {
    slug: 'protocolo',
    nome: 'Protocolo',
    icone: 'protocolo',
    resumo: 'Arcada completa e fixa sobre implantes.',
    titulo: 'Prótese protocolo',
    seoTitulo: 'Prótese Protocolo em Lucas do Rio Verde | Sorria Lucas',
    seoDesc: 'Prótese protocolo sobre implantes em Lucas do Rio Verde-MT: dentes fixos para quem perdeu a arcada. Agende sua avaliação na Sorria Lucas.',
    chamada: 'Uma arcada completa parafusada sobre implantes. Não sai do lugar para comer, falar ou rir.',
    indicado: ['Quem perdeu todos ou quase todos os dentes', 'Quem usa dentadura e sente que ela se mexe', 'Quem evita certos alimentos por insegurança'],
    etapas: [
      ['Avaliação', 'Exames de imagem mostram onde os implantes podem ser posicionados.'],
      ['Implantes', 'Os pinos são instalados no osso, geralmente de quatro a seis por arcada.'],
      ['Prótese provisória', 'Quando há estabilidade suficiente, é possível usar uma provisória enquanto o osso cicatriza.'],
      ['Prótese final', 'A prótese definitiva é parafusada e a mordida é ajustada.'],
    ],
    faq: [
      ['Qual a diferença para a dentadura?', 'A dentadura se apoia na gengiva e pode se mover. O protocolo é parafusado em implantes e só o dentista remove.'],
      ['Como faço a limpeza?', 'Com escova, fio específico ou irrigador, além das consultas periódicas de manutenção.'],
    ],
  },
  {
    slug: 'ortodontia',
    nome: 'Ortodontia',
    icone: 'ortodontia',
    resumo: 'Aparelhos e alinhadores para crianças, jovens e adultos.',
    titulo: 'Aparelho ortodôntico',
    seoTitulo: 'Ortodontia e Aparelho Dental em Lucas do Rio Verde | Sorria Lucas',
    seoDesc: 'Aparelho metálico, estético, autoligado, lingual e alinhador transparente em Lucas do Rio Verde-MT. Agende sua avaliação na Sorria Lucas.',
    chamada: 'Tratamento para crianças, jovens e adultos. Além de alinhar o sorriso, corrige a posição dos dentes e melhora a mastigação.',
    indicado: ['Dentes apinhados ou com espaços', 'Mordida cruzada, aberta ou profunda', 'Dificuldade de higienizar por causa da posição dos dentes', 'Desconforto ao mastigar'],
    etapas: [
      ['Avaliação', 'Examinamos a boca e definimos os exames necessários.'],
      ['Planejamento', 'Com moldagem ou escaneamento e radiografias, traçamos o plano.'],
      ['Montagem', 'Colamos os acessórios e instalamos fios leves.'],
      ['Correção', 'Arcos mais firmes entram em ação para corrigir a mordida.'],
      ['Acabamento', 'Fechamos os espaços restantes e, depois, a contenção mantém o resultado.'],
    ],
    tiposTitulo: 'Tipos de aparelho',
    tipos: [
      ['Fixo metálico', 'O mais conhecido, resistente e eficiente.'],
      ['Fixo estético', 'Peças na cor do dente ou translúcidas, mais discretas.'],
      ['Autoligado', 'Dispensa as borrachinhas, o que facilita a higiene.'],
      ['Lingual', 'Fica por trás dos dentes.'],
      ['Alinhador transparente', 'Placas removíveis e quase invisíveis.'],
    ],
    faq: [
      ['Adulto pode usar aparelho?', 'Sim. Com gengiva e osso saudáveis, é possível movimentar os dentes em qualquer idade.'],
      ['Quanto tempo dura o tratamento?', 'Varia conforme o caso. A previsão é dada depois do planejamento.'],
    ],
  },
  {
    slug: 'lentes-de-contato-dental',
    nome: 'Lentes de Contato Dental',
    icone: 'lentes',
    resumo: 'Lâminas finas que ajustam cor, formato e proporção.',
    titulo: 'Lentes de contato dental',
    seoTitulo: 'Lentes de Contato Dental em Lucas do Rio Verde | Sorria Lucas',
    seoDesc: 'Lentes de contato dental em Lucas do Rio Verde-MT com planejamento individual do sorriso. Agende sua avaliação na Sorria Lucas pelo WhatsApp.',
    chamada: 'Lâminas muito finas, coladas na frente dos dentes, para harmonizar o sorriso respeitando o seu rosto.',
    indicado: ['Manchas que o clareamento não resolve', 'Pequenos espaços entre os dentes', 'Dentes curtos, desgastados ou com formato irregular'],
    etapas: [
      ['Análise do sorriso', 'Avaliamos dentes, gengiva, mordida e o que você deseja mudar.'],
      ['Planejamento', 'O formato é desenhado antes, para você aprovar.'],
      ['Preparo', 'Quando necessário, um desgaste mínimo do esmalte, e a moldagem.'],
      ['Cimentação', 'As lentes são provadas, ajustadas e coladas.'],
    ],
    faq: [
      ['Precisa desgastar o dente?', 'Depende da posição e do formato de cada dente. Em alguns casos o desgaste é mínimo ou desnecessário, e isso é definido na avaliação.'],
      ['Quanto tempo duram?', 'Com boa higiene, sem hábitos como roer unhas e com revisões regulares, podem durar muitos anos.'],
    ],
  },
  {
    slug: 'clareamento-dental',
    nome: 'Clareamento',
    icone: 'clareamento',
    resumo: 'Dentes mais claros, com acompanhamento profissional.',
    titulo: 'Clareamento dental',
    seoTitulo: 'Clareamento Dental em Lucas do Rio Verde | Sorria Lucas',
    seoDesc: 'Clareamento dental de consultório e caseiro supervisionado em Lucas do Rio Verde-MT. Agende sua avaliação na Sorria Lucas pelo WhatsApp.',
    chamada: 'O clareamento devolve luminosidade ao sorriso. Feito com orientação, respeita o esmalte e controla a sensibilidade.',
    indicado: ['Dentes amarelados pela idade', 'Manchas de café, chá, vinho ou cigarro', 'Preparo do sorriso para uma data especial'],
    etapas: [
      ['Avaliação', 'Checamos cáries, gengiva e restaurações antes de clarear.'],
      ['Limpeza', 'Removemos placa e tártaro para o gel agir por igual.'],
      ['Clareamento', 'No consultório, em casa com moldeiras, ou combinando os dois.'],
      ['Manutenção', 'Orientamos como prolongar o resultado.'],
    ],
    faq: [
      ['Vou sentir sensibilidade?', 'Pode acontecer e costuma ser passageira. O protocolo é ajustado conforme a sua resposta.'],
      ['Restaurações também clareiam?', 'Não. Resinas e coroas mantêm a cor original e podem precisar de troca depois.'],
    ],
  },
  {
    slug: 'odontopediatria',
    nome: 'Odontopediatria',
    icone: 'infantil',
    resumo: 'Cuidado paciente e acolhedor para as crianças.',
    titulo: 'Dentista para crianças',
    seoTitulo: 'Odontopediatria em Lucas do Rio Verde | Sorria Lucas',
    seoDesc: 'Dentista para crianças em Lucas do Rio Verde-MT: prevenção e atendimento acolhedor. Agende a consulta do seu filho na Sorria Lucas.',
    chamada: 'A primeira experiência no dentista marca. Explicamos tudo no tempo da criança, para que cuidar dos dentes vire um hábito sem medo.',
    foto: ['atendimento-odontologico', [640, 1014], [1014, 739], 'Dentista da Sorria Lucas atendendo uma criança'],
    indicado: ['Primeiros dentinhos nascendo', 'Prevenção de cáries com flúor e selantes', 'Orientação sobre chupeta, mamadeira e escovação', 'Quedas e batidas que atingem os dentes'],
    etapas: [
      ['Acolhimento', 'A criança conhece o consultório e a equipe sem pressa.'],
      ['Exame', 'Avaliamos dentes, gengiva e desenvolvimento da mordida.'],
      ['Prevenção', 'Limpeza, flúor e, quando indicado, selantes.'],
      ['Orientação', 'Os pais saem sabendo como cuidar em casa.'],
    ],
    faq: [
      ['Quando levar pela primeira vez?', 'A recomendação é a partir do nascimento do primeiro dente, ou até o primeiro ano de vida.'],
      ['Dente de leite precisa de tratamento?', 'Sim. Ele guarda espaço para o permanente e é importante para mastigar e falar.'],
    ],
  },
  {
    slug: 'endodontia',
    nome: 'Endodontia',
    icone: 'canal',
    resumo: 'Tratamento de canal para aliviar a dor e preservar o dente.',
    titulo: 'Tratamento de canal',
    seoTitulo: 'Tratamento de Canal em Lucas do Rio Verde | Sorria Lucas',
    seoDesc: 'Endodontia em Lucas do Rio Verde-MT: tratamento de canal com anestesia para aliviar a dor e manter o seu dente. Agende pelo WhatsApp.',
    chamada: 'Quando a parte interna do dente inflama ou infecciona, o tratamento de canal remove a causa e permite manter o seu dente natural.',
    indicado: ['Dor espontânea ou que não passa', 'Sensibilidade prolongada ao quente ou ao frio', 'Dente escurecido', 'Inchaço ou bolinha na gengiva'],
    etapas: [
      ['Diagnóstico', 'Testes e radiografia identificam o dente e a causa.'],
      ['Limpeza dos canais', 'Com anestesia, removemos o tecido comprometido e desinfetamos.'],
      ['Obturação', 'Os canais são preenchidos e selados.'],
      ['Restauração', 'O dente é reconstruído para voltar a mastigar.'],
    ],
    faq: [
      ['Tratamento de canal dói?', 'É feito com anestesia local. A proposta é justamente acabar com a dor causada pela inflamação.'],
      ['Estou com dor. O que faço?', 'Entre em contato pelo WhatsApp para uma avaliação. Evite se automedicar. Com febre ou inchaço no rosto, procure atendimento imediato.'],
    ],
  },
  {
    slug: 'clinica-geral',
    nome: 'Clínica Geral',
    icone: 'geral',
    resumo: 'Avaliação, limpeza e restaurações para a família toda.',
    titulo: 'Clínica geral odontológica',
    seoTitulo: 'Dentista Clínico Geral em Lucas do Rio Verde | Sorria Lucas',
    seoDesc: 'Avaliação, limpeza, restaurações e prevenção para toda a família em Lucas do Rio Verde-MT. Agende sua consulta na Sorria Lucas.',
    chamada: 'É por aqui que tudo começa: prevenir, tratar cedo e acompanhar a saúde da boca de toda a família.',
    foto: ['kit-higiene-sorria-lucas', [480, 791], [791, 701], 'Sacola da Sorria Lucas com escova e creme dental'],
    indicado: ['Check-up periódico', 'Limpeza e remoção de tártaro', 'Cáries e restaurações', 'Gengiva que sangra'],
    etapas: [
      ['Conversa', 'Ouvimos sua queixa, seu histórico e seus receios.'],
      ['Exame', 'Avaliamos dentes e gengiva, com radiografia quando necessário.'],
      ['Plano', 'Explicamos o que precisa de atenção e o que pode esperar.'],
      ['Cuidado', 'Tratamos e combinamos o retorno.'],
    ],
    faq: [
      ['De quanto em quanto tempo devo ir?', 'Em geral a cada seis meses, mas o intervalo certo depende do seu risco de cárie e da saúde da gengiva.'],
    ],
  },
];
