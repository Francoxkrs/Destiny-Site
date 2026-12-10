// Cânone do Black Destiny — fonte única de dados do site (e, no futuro, do bot).
// Espelha o documento "Black Destiny — Cânone v1". Ao mudar uma regra, mude aqui.

export const site = {
  nome: 'Black Destiny',
  tagline: 'Toda alma volta. Nenhuma volta igual.',
  discord: 'https://discord.gg/S7ejKvhdjs',
};

// Ordem e metadados das páginas de sistema (usados no menu, índice e "próxima página").
export const capitulos = [
  { id: 'comecar', kanji: '始', nome: 'Começar', texto: 'Criar o Marcado, entender a ficha e dar os primeiros passos.' },
  { id: 'mundo', kanji: '目覚', nome: 'O Mundo', texto: 'Diamond, o reino que esgotou a própria terra, seus lugares e quem manda nele.' },
  { id: 'personagem', kanji: '前世', nome: 'Personagem', texto: 'Família, raça, Milagres, atributos e o quanto o corpo aguenta.' },
  { id: 'magia', kanji: '魔導', nome: 'Magia', texto: 'Grimório, feitiços, Classes de Mago, Mana e Discos.' },
  { id: 'progressao', kanji: '道', nome: 'Progressão', texto: 'Treinos, Estudos, Pontos de Estágio e o caminho do 9º ao 1º Estágio.' },
  { id: 'aventura', kanji: '狩', nome: 'Aventura', texto: 'Missões, caçadas e as criaturas de Diamond.' },
  { id: 'sustento', kanji: '生業', nome: 'Sustento', texto: 'Ofício, minas, forja, terra e Yuls num reino que está acabando.' },
];

// essencial = "Em 30 segundos": três linhas com o que importa de cada página.
export const paginas = [
  { slug: 'comecar', cap: 'comecar', num: '01', titulo: 'Começar', resumo: 'Criação de personagem e Ficha', essencial: ['Entre no Discord e use /criar-personagem.', 'O bot gera três modelos; você gira Magias, Conhecimentos e Grimório e escolhe um.', 'Escreva a história, receba a ficha e acorde em Diamond.'] },
  { slug: 'mundo', cap: 'mundo', num: '02', titulo: 'O Mundo', resumo: 'Diamond, suas regiões e os quatro reinos', essencial: ['Todo personagem renasce em Diamond, o reino que esgotou a própria terra.', 'A Coroa, o Lapidário e os Veios separam Realeza, Nobreza e Plebe; o Fosso é o mercado negro.', 'Clover, Spades e Heart são os reinos de onde as almas vieram.'] },
  { slug: 'mapa', cap: 'mundo', num: '03', titulo: 'Mapa de Diamond', resumo: 'Os 51 canais, a mana de cada um e as viagens', essencial: ['Cada região é uma categoria do Discord, e cada lugar tem uma placa com o que vale ali.', 'A mana muda de lugar para lugar: Forte nas Câmaras e na Fenda de Clover, Rala no Fosso, Morta nas Valas e nos Planaltos.', 'Viajar entre regiões leva de 2 a 70 minutos reais, conforme a estrada e o jeito de ir.'] },
  { slug: 'vivo', cap: 'mundo', num: '04', titulo: 'Diamond vivo', resumo: 'Territórios, esquadrões, cabeças a prêmio, segredos e clima', essencial: ['Cada lugar tem 100 pontos de influência; quem passa de 50 domina.', 'Méritos e Antiméritos põem preço na sua cabeça, e quem não tem patente caça pelo Mural Livre.', 'Todo lugar esconde segredos, e o clima de cada região vira às 6h.'] },
  { slug: 'generais', cap: 'mundo', num: '05', titulo: 'Carreiras', resumo: 'Generais Brilhantes e Veio Negro', essencial: ['Servir ao Rei como General Brilhante ou lucrar no Veio Negro.', 'Cada lado tem três patentes e sua moeda de honra.', 'O posto de General pode ser tomado em desafio.'] },
  { slug: 'familias', cap: 'personagem', num: '06', titulo: 'Famílias', resumo: 'Classes sociais e as 25 linhagens', essencial: ['A família da vida passada define a Classe Social, a região onde você renasce e o dinheiro inicial.', 'Cada família tem magias típicas, heranças e às vezes um Marco num Estágio.', 'Na criação, a família vem sorteada no modelo: Comuns pesam 6, Raras pesam 1.'] },
  { slug: 'racas', cap: 'personagem', num: '07', titulo: 'Raças', resumo: 'Humanos, Anões, Bruxas, Elfos e Híbridos', essencial: ['Humanos são a maioria; Anões e Bruxas são raros na criação.', 'Cada raça tem traços próprios; Bruxas já nascem sob a Maldição da Rainha.', 'Elfos só aparecem pela família Licht ou por Reencarnação Élfica.'] },
  { slug: 'milagres', cap: 'personagem', num: '08', titulo: 'Milagres e Traços', resumo: 'As bênçãos raras da mana e o Feitiço de Alma', essencial: ['Milagres são bênçãos raras: no máximo dois por Marcado e três Marcados por Milagre.', 'Traços são talentos menores: até 3, nenhum com mais de 1 Acréscimo.', 'O Traço Alma Indomável abre o Feitiço de Alma, uma técnica única por personagem.'] },
  { slug: 'atributos', cap: 'personagem', num: '09', titulo: 'Atributos', resumo: 'Acréscimos e confronto sem dados', essencial: ['Três atributos do corpo (Força, Resistência, Velocidade) e três da mana.', 'Classificações são patamares; Acréscimos marcam a diferença dentro deles.', 'Num confronto não se rola nada: compara-se classificação, depois Acréscimos.'] },
  { slug: 'ferimentos', cap: 'personagem', num: '10', titulo: 'Ferimentos', resumo: 'A trilha de vida, curas e curadores', essencial: ['Cada golpe que passa a Resistência ocupa uma casa da Trilha de Ferimentos: 3 Leves, 2 Moderados, 1 Grave, 1 Crítico.', 'Ferimentos acumulam, sobem de grau e pioram sem tratamento.', 'Curar exige Conhecimento, feitiço ou um Mago Curandeiro.'] },
  { slug: 'magia', cap: 'magia', num: '11', titulo: 'Magia', resumo: 'Magias, Grimórios e Feitiços', essencial: ['Cada personagem tem uma magia, e cada magia tem vagas limitadas.', 'O Grimório guarda os feitiços; existem cinco tipos.', 'Você escreve o feitiço e o Conselho Mágico aprova pelo bot.'] },
  { slug: 'classes', cap: 'magia', num: '12', titulo: 'Classes de Mago', resumo: 'Nove estilos e as trilhas de cada um', essencial: ['A Classe de Mago é o seu estilo de luta: oito no total.', 'Cada uma tem uma passiva e uma trilha de três ramos; você gasta 4 pontos nela.', 'O Mago Curandeiro é a classe dos curadores (ver Ferimentos).'] },
  { slug: 'mana', cap: 'magia', num: '13', titulo: 'Mana', resumo: 'Reserva, custo, Técnicas de Mana e Runas', essencial: ['A Mana é a reserva que paga os feitiços; o Controle dá desconto de até 50%.', 'Com Mana zero vem a Exaustão Mágica.', 'Técnicas de Mana se aprendem fora do Grimório, por Estágio e Controle.', 'Diamond tem técnicas próprias, como a Respiração de Mana, e leva as Runas mais longe que qualquer reino.'] },
  { slug: 'discos', cap: 'magia', num: '14', titulo: 'Discos', resumo: 'Discos de Engaste: os chips de Diamond', essencial: ['Discos são runas gravadas em cristal e engastadas no corpo: cada um faz uma coisa só, sem gastar Mana.', 'O corpo aguenta 2 discos (mais 1 no 6º e no 3º Estágio) e uma Rejeição limitada.', 'Só os Discos Autorais do Mago Artífice dão Acréscimo, e os mais fortes têm Instabilidade: no limite, o efeito colateral acontece.'] },
  { slug: 'progressao', cap: 'progressao', num: '15', titulo: 'Progressão', resumo: 'Treinos, Estudos e Estágios', essencial: ['Treinos sobem atributos; Estudos dão Conhecimentos.', 'Pontos de Estágio levam do 9º ao 1º Estágio.', 'A partir do 7º Estágio cada Estágio pede Cristais de Mana, e cada Estágio tem um teto de atributo físico.'] },
  { slug: 'estagios', cap: 'progressao', num: '16', titulo: 'Estágios', resumo: 'Alcance, destruição, custo e o que cada Estágio destrava', essencial: ['O Estágio é o nível do feitiço: tudo sobe junto a cada Estágio.', 'Cada Estágio tem alcance, destruição, temperatura, cura e custo.', 'Com +10 Acréscimos, o feitiço vale como o do Estágio seguinte.'] },
  { slug: 'conhecimentos', cap: 'progressao', num: '17', titulo: 'Conhecimentos', resumo: 'Comuns, Incomuns e Perdidos', essencial: ['Conhecimentos são o que o personagem sabe fazer fora da magia.', 'Comuns se estudam em Bibliotecas; Incomuns e Perdidos vêm de giros, Cápsulas e eventos.', 'Eles abrem Profissões e a cura de Ferimentos.'] },
  { slug: 'missoes', cap: 'aventura', num: '18', titulo: 'Missões', resumo: 'Do Rank F ao Rank S, pelo bot', essencial: ['O bot publica as missões por Rank, de F a S.', 'Cada jogador faz até 2 missões a cada 24 horas.', 'Missões pagam Méritos ou Antiméritos, Yuls e Cristais.'] },
  { slug: 'criaturas', cap: 'aventura', num: '19', titulo: 'Criaturas', resumo: 'Domação, Assimilação e Familiares', essencial: ['Toda criatura tem um Rank, como as missões.', 'Domar exige cenas escritas, não sorte.', 'Assimilação e Familiar das Bruxas são vínculos mais fundos.'] },
  { slug: 'profissoes', cap: 'sustento', num: '20', titulo: 'Profissões', resumo: 'Doze ofícios, licenças e salário', essencial: ['Uma Profissão principal (e uma secundária no 6º Estágio), aberta por um Conhecimento e uma licença.', 'Cada Jornada de Trabalho (um post de 500 caracteres, até 3 por ciclo) paga o salário do grau.', 'Aprendiz, Oficial e Mestre: só o Mestre faz Obras-Primas e abre Corporação.'] },
  { slug: 'mineracao', cap: 'sustento', num: '21', titulo: 'Mineração', resumo: 'Jazidas, Minas Profundas e refino', essencial: ['Cada Jornada numa jazida rende uma quantidade fixa de Recursos, sem dados.', 'Toda jazida tem uma Reserva e se esgota; o Achado vem a cada 10 Jornadas.', 'As Minas Profundas pagam mais e cobram em Ferimentos.'] },
  { slug: 'itens', cap: 'sustento', num: '22', titulo: 'Itens Mágicos', resumo: 'Qualidade, forja e encantamentos', essencial: ['Material, artesão e encantamentos definem um item.', 'A qualidade vai de Comum (+0) a Obra-Prima (+2 Acréscimos).', 'Encantamentos são gravados com Pó de Cristal, que vem das minas.'] },
  { slug: 'terras', cap: 'sustento', num: '23', titulo: 'Terras', resumo: 'Lotes, minas, estufas e feudos', essencial: ['Quase toda a terra de Diamond morreu: o Vigor do solo decide o que ela produz.', 'Compre um lote, construa Oficina, Loja ou Estufa e dê bônus ao seu ofício.', 'Toda terra paga 2% do valor por semana ao Tesouro.'] },
  { slug: 'economia', cap: 'sustento', num: '24', titulo: 'Economia', resumo: 'Yuls, mercado, impostos e contratos', essencial: ['Tudo é contado em Yuls; Cristais valem como ouro.', 'O preço muda por região e por evento; o Fosso não cobra imposto.', 'Contratos registrados no bot valem como lei, e quebrá-los custa caro.'] },
];

export const regioes = [
  { nome: 'A Coroa', quem: 'Realeza e alto comando', texto: 'Valcristal, a capital. O Palácio de Cristal, a Forja dos Generais Brilhantes e a Torre dos Grimórios. Almas da Realeza renascem aqui.' },
  { nome: 'O Lapidário', quem: 'Nobreza e cientistas', texto: 'Cidades-laboratório, academias e as Câmaras de Mana, a principal zona de Forte Mana do reino. Almas da Nobreza renascem aqui.' },
  { nome: 'Os Veios', quem: 'Plebe', texto: 'Vilarejos mineiros em volta de minas esgotadas. Fome, Doença de Mana e trabalho forçado. Almas da Plebe renascem aqui.' },
  { nome: 'O Fosso', quem: 'Ninguém admite', texto: 'Mercado negro nas galerias abaixo dos Veios. Cápsulas de Conhecimento, contrabando de Cristais e o Veio Negro.' },
  { nome: 'Fronteira Cinzenta', quem: 'Soldados e contrabandistas', texto: 'A divisa com Clover e a Zona Neutra. Postos militares, ruínas, rotas de fuga e a Fenda de Clover, por onde vaza a mana densa do vizinho.' },
];

export const eventosDiamond = [
  ['Exame da Forja', 'Seleção anual dos Generais Brilhantes.'],
  ['Colheita Cristalina', 'Expedição às últimas jazidas; recompensa em Cristais.'],
  ['Inverno da Fome', 'Crise de suprimentos; missões de escolta e de saque.'],
  ['Exposição Real', 'Competição de pesquisa no Lapidário; recompensa em Conhecimentos.'],
  ['Ofensiva da Fronteira', 'Guerra aberta contra Clover.'],
];

/* ==========================================================================
   Mapa de Diamond (2026-11-21): os 51 canais de RP que o bot cria com o
   /regioes, as zonas de mana e o deslocamento (/viajar). Fonte: o bot
   (mapa/canais.ts e canon/viagem.ts).
   ========================================================================== */

// Grau de mana de cada lugar. Treino de Controle = % por treino.
export const zonasMana = [
  { grau: 'forte', nome: 'Forte Mana', controle: '+3% nas Câmaras; +2% na Fenda', concentracao: 'Em dobro', efeito: 'Concentração em dobro, Treino de Controle rende +3% nas Câmaras de Mana e +2% na Fenda de Clover, e o Método de Mana funciona.', onde: 'As Câmaras de Mana do Lapidário e a Fenda de Clover, na Fronteira.' },
  { grau: 'comum', nome: 'Mana Comum', controle: '+1%', concentracao: 'Normal', efeito: 'Nenhum efeito. É a mana da maior parte do reino.', onde: 'A Coroa, o Lapidário, os Veios e a Fronteira, fora das exceções.' },
  { grau: 'rala', nome: 'Mana Rala', controle: '+1%', concentracao: 'Normal', efeito: 'A Respiração de Mana recupera só 3%, mesmo com pó de cristal no ar.', onde: 'Todo o Fosso e a Boca das Profundas, nos Veios.' },
  { grau: 'morta', nome: 'Mana Morta', controle: 'Não funciona', concentracao: 'Não recupera', efeito: 'A Concentração não recupera nada, o Treino de Controle não funciona e a Respiração de Mana falha.', onde: 'As Valas do Fosso e os Planaltos Mortos da Fronteira.' },
];

export const lugaresRegras = [
  ['Canais e fóruns', 'Cada região é uma categoria do Discord. Alguns lugares são canais; outros são fóruns, e cada post do fórum é um lugar menor. A placa fixada no topo diz o que vale ali.'],
  ['Quem entra', 'Alguns lugares mostram no topo da placa quem pode entrar, como a Realeza no Palácio. O bot não apaga mensagem: a cena só vale para quem cabe na placa.'],
  ['Mana do lugar', 'O /treinar controle e a Concentração leem a mana do canal onde a cena acontece. Forte Mana só vale para quem está naquela região e não está viajando.'],
  ['Perigo', 'Só aparecem criaturas nos lugares com Perigo, e só dos Ranks escritos na placa.'],
  ['Ofícios, minas e mercado', 'A placa diz quais ofícios fazem Jornada ali, o grau da jazida, se há mercado e quais terras estão à venda.'],
];

export const lugares = [
  {
    "nome": "A Coroa",
    "kanji": "王冠",
    "quem": "Realeza e alto comando",
    "mana": "comum",
    "resumo": "Almas da Realeza renascem aqui.",
    "mercado": "Minério e Cristal ×1,3; comida e madeira ×1; itens mágicos ×0,9",
    "lugares": [
      {
        "nome": "Portões de Valcristal",
        "texto": "A muralha de cristal e o único portão aberto ao público. Os guardas pedem nome, motivo e, às vezes, um suborno. Quem chega de fora passa por aqui."
      },
      {
        "nome": "Praça das facetas",
        "texto": "O coração de Valcristal: um relógio de cristal que marca as horas com luz, bancos de pedra polida e todo mundo vendo todo mundo."
      },
      {
        "nome": "Taverna do último brilho",
        "texto": "Taverna fina de paredes espelhadas. O vinho é caro, os segredos também, e a taverneira lembra de todo rosto que já passou pela porta."
      },
      {
        "nome": "Valcristal",
        "texto": "A capital. Avenidas de cristal polido, guardas em cada esquina e o barulho de uma cidade que finge que o reino não está morrendo. As missões dos Generais são anunciadas na praça."
      },
      {
        "nome": "Palácio de cristal",
        "texto": "Sede do trono de Diamond. Audiências, bailes e conspirações. Só entra quem foi chamado.",
        "quem": "Realeza e convidados",
        "dentro": [
          {
            "nome": "Salão do Trono",
            "texto": "Onde o rei recebe audiências e distribui favores. Uma palavra errada aqui custa caro.",
            "quem": "Realeza e convidados"
          },
          {
            "nome": "Salão dos Espelhos",
            "texto": "Bailes, alianças de família e intrigas. Cada espelho tem alguém escutando do outro lado.",
            "quem": "Realeza e convidados"
          },
          {
            "nome": "Jardins de Vidro",
            "texto": "Flores de cristal que nunca murcham, porque nunca viveram. Bom para conversas que não podem ser ouvidas.",
            "quem": "Realeza e convidados"
          },
          {
            "nome": "Câmara do Conselho",
            "texto": "O Conselho decide o que o Tesouro da Coroa paga e quando um evento começa.",
            "quem": "Realeza",
            "eventos": "Todos: os eventos são anunciados aqui"
          },
          {
            "nome": "Masmorra de Cristal",
            "texto": "Celas de cristal sob o palácio. Sonegadores pegos pagam o triplo ou ficam aqui."
          }
        ]
      },
      {
        "nome": "Forja dos generais",
        "texto": "Quartel dos Generais Brilhantes. Treino, patentes, experimentos e o Exame da Forja.",
        "dentro": [
          {
            "nome": "Pátio da Forja",
            "texto": "Treino físico sob o olhar dos Tenentes. Força, Resistência e Velocidade, até alguém cair."
          },
          {
            "nome": "Arena do Exame",
            "texto": "Onde o Exame da Forja escolhe os Recrutas Brilhantes. No resto do ano, duelos marcados.",
            "eventos": "Exame da Forja"
          },
          {
            "nome": "Salão das Patentes",
            "texto": "Méritos, promoções e a disputa pelos sete postos de General.",
            "quem": "Generais Brilhantes e recrutas"
          },
          {
            "nome": "Arsenal Brilhante",
            "texto": "Armas e armaduras da Coroa. Ferreiros Oficiais e Mestres pegam encomendas pagas pelo Tesouro.",
            "oficios": [
              "Ferreiro"
            ]
          },
          {
            "nome": "Alas das Tropas",
            "texto": "As alas das Tropas de Reconhecimento, de Abate e de Conquista. Daqui saem as missões militares.",
            "quem": "Generais Brilhantes e recrutas"
          },
          {
            "nome": "Sala de Procedimentos",
            "texto": "Onde a Forja faz seus soldados. Mesas de ferro, frascos rotulados e gente que não lembra o próprio nome.",
            "quem": "Generais Brilhantes e recrutas",
            "perigo": "C, B"
          }
        ]
      },
      {
        "nome": "Torre dos grimórios",
        "texto": "Onde os grimórios são registrados, estudados e, às vezes, confiscados. Feitiços novos passam por aqui."
      },
      {
        "nome": "Grande arquivo",
        "texto": "O Grande Arquivo de Valcristal, a maior biblioteca de Diamond.",
        "dentro": [
          {
            "nome": "Salão de Leitura",
            "texto": "Mesas longas, silêncio e bibliotecários que cobram multa por página dobrada.",
            "estudo": "Todos os Conhecimentos Comuns"
          },
          {
            "nome": "Ala Científica",
            "texto": "O único lugar fora das Academias que ensina Científico. Os livros ficam presos por correntes.",
            "estudo": "Científico"
          },
          {
            "nome": "Sala Rúnica",
            "texto": "Paredes cobertas de runas antigas. Quem aprende a lê-las entende a Matriz Rúnica.",
            "estudo": "Runas de Diamond e Leitor de Runas"
          },
          {
            "nome": "Cofre Lacrado",
            "texto": "Atrás de três portas seladas, os Conhecimentos que a Coroa quer esquecidos.",
            "quem": "Só com autorização da Staff",
            "estudo": "Conhecimentos Perdidos"
          }
        ]
      },
      {
        "nome": "Paço das corporações",
        "texto": "Cartórios e tribunais da Coroa. Licenças de ofício, Contratos com Notário, impostos, julgamentos e a Casa do Tesouro.",
        "oficios": [
          "Notário",
          "Magistrado"
        ]
      },
      {
        "nome": "Avenida lapidada",
        "texto": "Lojas finas, joalheiros e casas de família. Tudo é caro, e quem compra aqui quer ser visto comprando.",
        "oficios": [
          "Mercador"
        ],
        "mercado": true,
        "terras": "Lote Urbano 20.000; Feudos só pela Coroa"
      },
      {
        "nome": "Sala de guerra",
        "texto": "O quartel fechado dos Generais Brilhantes. Mapas na mesa, ordens do Rei e os relatórios das sentinelas. Cada Tropa tem o seu tópico.",
        "quem": "Os Generais Brilhantes",
        "topicos": [
          "Tropas de Reconhecimento",
          "Tropas de Abate",
          "Tropas de Conquista"
        ]
      },
      {
        "nome": "Moradas da coroa",
        "texto": "As casas, os lotes e os feudos da Coroa. Cada Terra comprada aqui vira um post do dono, onde ele recebe quem quiser.",
        "quem": "O dono recebe as visitas",
        "moradas": true
      }
    ]
  },
  {
    "nome": "O Lapidário",
    "kanji": "研磨",
    "quem": "Nobreza e cientistas",
    "mana": "comum",
    "resumo": "Almas da Nobreza renascem aqui.",
    "mercado": "Minério e Cristal ×1; comida e madeira ×1,2; itens mágicos ×1",
    "lugares": [
      {
        "nome": "Estação do trilho",
        "texto": "Onde o Trilho de Cristal para, entre vapor e vidro. Quem chega ao Lapidário desce aqui e é olhado de cima a baixo."
      },
      {
        "nome": "Praça dos jalecos",
        "texto": "Praça de pedra branca cercada de laboratórios. Pesquisadores discutem em voz alta e aprendizes vendem anotações roubadas."
      },
      {
        "nome": "Salão de chá refratário",
        "texto": "Chá servido em xícaras de cristal que mudam de cor com o humor de quem bebe. A Nobreza vem aqui para ser vista conversando."
      },
      {
        "nome": "Cidades laboratório",
        "texto": "Ruas limpas, chaminés de vidro e gente de jaleco. Aqui Diamond transforma o que sobrou de mana em ciência."
      },
      {
        "nome": "Câmaras de mana",
        "texto": "As zonas de Forte Mana do reino. Disputadas, vigiadas e caras.",
        "mana": "forte",
        "controle": "+3% por Treino de Controle, em todas as Câmaras",
        "dentro": [
          {
            "nome": "Câmara Pública",
            "texto": "Fila na porta e entrada paga por cena. Quase sempre lotada."
          },
          {
            "nome": "Câmara de Ressonância",
            "texto": "As paredes devolvem a mana de quem treina. Feita para o Treino de Controle e o Método de Mana."
          },
          {
            "nome": "Câmara Selada",
            "texto": "Reservada às famílias que pagam por ela. Silenciosa e sempre vazia.",
            "quem": "Nobreza e Realeza"
          },
          {
            "nome": "Câmara Rachada",
            "texto": "Abandonada depois de um acidente. A mana ainda é forte, mas o Gás de Mana vaza: sem Máscara de Filtro, Doença de Mana em 3 turnos.",
            "perigo": "D, C"
          }
        ]
      },
      {
        "nome": "Academias",
        "texto": "As Academias do Lapidário, onde a Nobreza estuda e pesquisa.",
        "dentro": [
          {
            "nome": "Academia Arcana",
            "texto": "Salas de aula em anfiteatro e professores que nunca viram os Veios.",
            "estudo": "Todos os Comuns, menos Científico"
          },
          {
            "nome": "Escola de Medicina",
            "texto": "Onde se formam os Médicos de Diamond. Os cadáveres de estudo vêm de algum lugar.",
            "estudo": "Medicinal e Medicina Avançada"
          },
          {
            "nome": "Escola de Engenharia",
            "texto": "Máquinas a meio caminho, plantas espalhadas e o cheiro de óleo queimado.",
            "oficios": [
              "Engenheiro"
            ],
            "estudo": "Científico e Engenharia"
          },
          {
            "nome": "Ateliê de Lapidação",
            "texto": "Bancadas de lapidar, lentes e Pó de Cristal no ar. Aluga Laboratório por Jornada.",
            "oficios": [
              "Lapidador de Cristais"
            ]
          },
          {
            "nome": "Salão da Exposição Real",
            "texto": "Onde as pesquisas competem pela atenção da Coroa. No resto do ano, palestras.",
            "eventos": "Exposição Real"
          }
        ]
      },
      {
        "nome": "Estufas de mana",
        "texto": "Estufas que cultivam comida e ervas raras em terra morta. Algumas foram abandonadas e ninguém sabe o que cresce nelas.",
        "oficios": [
          "Cultivador de Estufa"
        ],
        "terras": "Estufa de Mana 25.000; Lote Urbano 10.000",
        "eventos": "Inverno da Fome"
      },
      {
        "nome": "Enfermaria arcana",
        "texto": "O único lugar de Diamond com Cirurgia Arcana: trata Ferimento IV, corrige Sequelas e implanta próteses.",
        "oficios": [
          "Médico"
        ]
      },
      {
        "nome": "Oficina de engaste",
        "texto": "Onde os Discos de Engaste são lapidados e encaixados no corpo. Também grava encantamentos em itens.",
        "oficios": [
          "Engenheiro",
          "Lapidador de Cristais"
        ]
      },
      {
        "nome": "Forjas abandonadas",
        "texto": "Forjas desligadas nos fundos do Lapidário, cheias de sucata de máquina. Ainda quentes, e ninguém volta de lá sem marca.",
        "perigo": "C, B"
      },
      {
        "nome": "Moradas do lapidário",
        "texto": "Os lotes e as estufas do Lapidário. Cada Terra comprada aqui vira um post do dono, onde ele recebe quem quiser.",
        "quem": "O dono recebe as visitas",
        "moradas": true
      }
    ]
  },
  {
    "nome": "Os Veios",
    "kanji": "鉱脈",
    "quem": "Plebe",
    "mana": "comum",
    "resumo": "Almas da Plebe renascem aqui.",
    "mercado": "Minério e Cristal ×0,8; comida e madeira ×1,5; itens mágicos ×1,3",
    "lugares": [
      {
        "nome": "Boca da estrada",
        "texto": "Onde a estrada de cascalho entra nos Veios, entre carroças de minério e gente indo embora. Daqui se vê a fumaça de todas as chaminés."
      },
      {
        "nome": "Praça do poço",
        "texto": "Um poço velho no meio da vila, onde todo mundo busca água e notícia. Os panfletos aparecem pregados aqui de madrugada."
      },
      {
        "nome": "Taverna da picareta torta",
        "texto": "Cerveja aguada, mesas tortas e mineiros que bebem o salário do dia. Briga é comum; dedo-duro, raro."
      },
      {
        "nome": "Vilarejos mineiros",
        "texto": "Casas de pedra em volta de minas esgotadas. Fome, Doença de Mana e trabalho forçado. É aqui que a maioria acorda.",
        "terras": "Barraco 800; Lote Urbano 3.000",
        "eventos": "Inverno da Fome"
      },
      {
        "nome": "As minas",
        "texto": "As jazidas dos Veios, da mais pobre à porta das Minas Profundas.",
        "dentro": [
          {
            "nome": "Poços Esgotados",
            "texto": "Galerias que já deram tudo. Sobra carvão, para quem tiver paciência.",
            "oficios": [
              "Mineiro"
            ],
            "jazida": "Esgotada"
          },
          {
            "nome": "Mina Comunitária",
            "texto": "Aberta a quem tiver picareta. Rende pouco, e a Reserva é de todos.",
            "oficios": [
              "Mineiro"
            ],
            "jazida": "Pobre"
          },
          {
            "nome": "Concessões",
            "texto": "Jazidas Comuns com escritura da Coroa. Só o dono ou quem tem Contrato com ele trabalha aqui.",
            "quem": "Donos e arrendatários",
            "oficios": [
              "Mineiro"
            ],
            "terras": "Concessão de Mina 15.000",
            "jazida": "Comum"
          },
          {
            "nome": "Galeria de Prospecção",
            "texto": "Túneis novos, abertos às cegas. 3 Jornadas procurando um veio, e a Staff revela o que foi achado.",
            "quem": "Mineiro Oficial ou Mestre",
            "oficios": [
              "Mineiro"
            ]
          },
          {
            "nome": "Boca das Profundas",
            "texto": "A descida para as Minas Profundas. Expedições de Rank D a A, com narrador: desabamento, Gás de Mana e criaturas.",
            "mana": "rala",
            "eventos": "Colheita Cristalina",
            "perigo": "D, C, B, A"
          }
        ]
      },
      {
        "nome": "Fornalhas",
        "texto": "Fornos comunitários onde o minério vira Lingote de Ferro e Fio Rúnico. Ferreiros consertam o que quebrou.",
        "oficios": [
          "Ferreiro"
        ]
      },
      {
        "nome": "Feira dos veios",
        "texto": "Boticas, Bestas Comuns e barracas de tudo. Tudo se troca, até favor.",
        "oficios": [
          "Mercador",
          "Boticário"
        ],
        "mercado": true
      },
      {
        "nome": "Biblioteca dos veios",
        "texto": "Ensina a quem não pode pagar uma academia. Os livros são velhos e faltam páginas.",
        "estudo": "Esgrima, Arquearia, Combate e Herbalístico"
      },
      {
        "nome": "Barracões da doença",
        "texto": "Onde os doentes de Mana e os feridos pobres esperam. Boticários tratam Ferimento I e II por pouco.",
        "oficios": [
          "Boticário"
        ]
      },
      {
        "nome": "Moradas dos veios",
        "texto": "Os barracos, os lotes e as concessões dos Veios. Cada Terra comprada aqui vira um post do dono, onde ele recebe quem quiser.",
        "quem": "O dono recebe as visitas",
        "moradas": true
      }
    ]
  },
  {
    "nome": "O Fosso",
    "kanji": "奈落",
    "quem": "Ninguém admite",
    "mana": "rala",
    "resumo": "Abaixo dos Veios. Não cobra imposto.",
    "mercado": "Minério e Cristal ×1,2 sem imposto; comida ×1; itens ×1,5, inclusive proibidos",
    "lugares": [
      {
        "nome": "A descida",
        "texto": "A escada de pedra que leva dos Veios para o Fosso. Quem desce não pergunta; quem sobe não conta o que viu."
      },
      {
        "nome": "Balcão do mural",
        "texto": "O canto dos Caçadores no Fosso. Cartazes de procurado pregados uns sobre os outros e um agenciador que paga em dia, desde que o serviço venha feito."
      },
      {
        "nome": "Toca do lampião",
        "texto": "A taverna clandestina do Fosso, iluminada por um lampião roubado da Coroa. Ninguém usa o nome verdadeiro."
      },
      {
        "nome": "Galerias",
        "texto": "Túneis abaixo dos Veios, iluminados por lâmpadas roubadas. Cada curva tem dono."
      },
      {
        "nome": "Mercado negro",
        "texto": "O mercado sem imposto das galerias. Paga-se mais, pergunta-se menos.",
        "mercado": true,
        "dentro": [
          {
            "nome": "Balcão das Cápsulas",
            "texto": "Cápsulas de Conhecimento, Aleatórias e Direcionadas. A Perdida é por encomenda.",
            "mercado": true
          },
          {
            "nome": "Câmbio de Cristais",
            "texto": "Cristais comprados e vendidos sem a Taxa de Cristal da Coroa.",
            "oficios": [
              "Contrabandista"
            ],
            "mercado": true
          },
          {
            "nome": "Leilão Mudo",
            "texto": "Itens proibidos e Quimeras. Ninguém fala, todos levantam a mão.",
            "mercado": true
          },
          {
            "nome": "Fosso das Apostas",
            "texto": "Lutas num poço de pedra, com aposta em Yuls. Às vezes de gente, às vezes de Quimera."
          },
          {
            "nome": "Agulheiro",
            "texto": "Cirurgias e próteses clandestinas, mais baratas que na Enfermaria. O risco vem de brinde.",
            "oficios": [
              "Médico"
            ]
          }
        ]
      },
      {
        "nome": "Covil do veio negro",
        "texto": "O quartel do Veio Negro, de todos que estão contra os Generais. Paga em Antiméritos e contrabando. Cada ala tem o seu tópico.",
        "quem": "O Veio Negro (Rebeldes e Desgarrados)",
        "terras": "Toca 2.000",
        "topicos": [
          "Rebeldes",
          "Desgarrados"
        ]
      },
      {
        "nome": "Minas ilegais",
        "texto": "Veios achados sem Concessão. Sem imposto, mas uma missão de General pode fechar tudo de uma vez.",
        "oficios": [
          "Mineiro",
          "Contrabandista"
        ],
        "jazida": "Pobre"
      },
      {
        "nome": "As valas",
        "texto": "Onde o Fosso joga o que não quer mais: corpos, lixo de laboratório e coisas que ainda se mexem.",
        "mana": "morta",
        "perigo": "E, D, C"
      },
      {
        "nome": "Moradas do fosso",
        "texto": "As tocas do Fosso, sem escritura e sem endereço. Cada Toca vira um post do dono, onde ele recebe quem souber chegar.",
        "quem": "O dono recebe as visitas",
        "moradas": true
      }
    ]
  },
  {
    "nome": "Fronteira Cinzenta",
    "kanji": "灰境",
    "quem": "Soldados e contrabandistas",
    "mana": "comum",
    "resumo": "A divisa com Clover e a Zona Neutra.",
    "mercado": null,
    "lugares": [
      {
        "nome": "Pedágio cinzento",
        "texto": "A barreira na estrada para a Fronteira. Quem paga passa; quem não paga dá a volta pela mata."
      },
      {
        "nome": "Estalagem da encruzilhada",
        "texto": "Estalagem de beira de estrada onde viajantes, desertores e Caçadores dividem a mesma sopa. O mural da porta tem os cartazes da semana."
      },
      {
        "nome": "Fogueira dos desertores",
        "texto": "Uma fogueira que nunca apaga, num descampado longe dos postos. Desertores dos dois lados contam histórias que ninguém pode confirmar."
      },
      {
        "nome": "Postos militares",
        "texto": "Fortes de pedra cinza na linha com Clover. Daqui saem as escoltas, e durante a Ofensiva da Fronteira é daqui que Diamond ataca.",
        "eventos": "Ofensiva da Fronteira"
      },
      {
        "nome": "Zona neutra",
        "texto": "Terra de ninguém entre os reinos.",
        "dentro": [
          {
            "nome": "Acampamento de Refugiados",
            "texto": "Gente de Spades que fugiu com o que coube nas costas. Desconfiam de todo mundo."
          },
          {
            "nome": "Mercado de Trocas",
            "texto": "Madeira de Clover, comida e contrabando. Sem a Coroa olhando, o preço é o que se combinar.",
            "oficios": [
              "Mercador",
              "Contrabandista"
            ]
          },
          {
            "nome": "Ponte Partida",
            "texto": "A passagem para Clover, metade derrubada na última guerra. Atravessar é fácil, voltar nem tanto.",
            "perigo": "D, C"
          },
          {
            "nome": "Fenda de Clover",
            "texto": "Uma rachadura na terra por onde a mana densa de Clover vaza. Forte Mana, mas quem fica muito sai Embriagado de Mana.",
            "mana": "forte",
            "perigo": "C, B"
          }
        ]
      },
      {
        "nome": "Ruínas",
        "texto": "Cidades antigas que a guerra apagou. Um Veio Virgem só aparece aqui por conquista.",
        "perigo": "D, C, B"
      },
      {
        "nome": "Mata de cinzas",
        "texto": "O último bosque de Diamond, cinza de fuligem. Caça, Madeira e Bestas que não gostam de visita.",
        "oficios": [
          "Mateiro"
        ],
        "perigo": "F, E, D"
      },
      {
        "nome": "Rotas de fuga",
        "texto": "Trilhas de contrabandistas para sair de Diamond sem ser visto.",
        "oficios": [
          "Contrabandista"
        ]
      },
      {
        "nome": "Planaltos mortos",
        "texto": "Planaltos áridos onde a mana morreu. Nada cresce, mas muita coisa caça.",
        "mana": "morta",
        "perigo": "B, A"
      }
    ]
  }
];

// Deslocamento entre regiões (/viajar). Dentro da mesma região, andar é livre.
export const viagem = {
  texto: 'Viajar entre regiões leva minutos reais, curtos o bastante para não travar o RP. Enquanto viaja, o Marcado não está em nenhuma das duas regiões. Dentro da mesma região, andar entre os lugares é livre e instantâneo.',
  estradas: [
    ['Avenida de Cristal', 'A Coroa ↔ O Lapidário', '1 trecho', 'Tem Trilho de Cristal'],
    ['Estrada das Chaminés', 'O Lapidário ↔ Os Veios', '1 trecho', 'Tem Trilho de Cristal'],
    ['Estrada Cinzenta', 'Os Veios ↔ Fronteira Cinzenta', '1 trecho', ''],
    ['Estrada Real da Fronteira', 'A Coroa ↔ Fronteira Cinzenta', '2 trechos', 'Corta caminho por fora dos Veios'],
    ['Descida das Galerias', 'Os Veios ↔ O Fosso', '10 min fixos', 'Sempre a pé pelas galerias, sem gastar Mana. O Fosso só se alcança por aqui.'],
  ],
  modos: [
    ['A pé', '30 min', '—', 'Qualquer um'],
    ['Montaria', '20 min', '30 Yuls', 'Aluga na estrada; de graça com uma criatura vinculada'],
    ['Trilho de Cristal', '10 min', '20 Yuls', 'Só entre a Coroa, o Lapidário e os Veios'],
    ['Vassoura', '15 min', '5% da Mana', 'Qualquer mago com Mana'],
    ['Voo mágico', '10 min', '10% da Mana', 'Magias que voam ou correm: Vento, Asas, Algodão, Areia, Relâmpago, Vórtice, Gravidade, Luz e Estrelas'],
    ['Portal', '2 min', '20% da Mana', 'Magias espaciais: Espacial Ofensiva, Espacial Defensiva e Chaves'],
  ],
  // Tempo total de cada viagem (A pé, Montaria, Trilho, Vassoura, Voo, Portal).
  tempos: [
    ['A Coroa ↔ O Lapidário', '30', '20', '10', '15', '10', '2'],
    ['A Coroa ↔ Os Veios', '60', '40', '20', '30', '20', '4'],
    ['A Coroa ↔ O Fosso', '70', '50', '—', '40', '30', '6'],
    ['A Coroa ↔ Fronteira Cinzenta', '60', '40', '—', '30', '20', '4'],
    ['O Lapidário ↔ Os Veios', '30', '20', '10', '15', '10', '2'],
    ['O Lapidário ↔ O Fosso', '40', '30', '—', '25', '20', '4'],
    ['O Lapidário ↔ Fronteira Cinzenta', '60', '40', '—', '30', '20', '4'],
    ['Os Veios ↔ O Fosso', '10', '10', '—', '10', '10', '2'],
    ['Os Veios ↔ Fronteira Cinzenta', '30', '20', '—', '15', '10', '2'],
    ['O Fosso ↔ Fronteira Cinzenta', '40', '30', '—', '25', '20', '4'],
  ],
  regras: [
    ['Por trecho', 'O tempo e a Mana são por trecho de estrada. A Mana é uma porcentagem da Mana máxima; sem Mana suficiente, a viagem por magia não sai.'],
    ['Disco Estribo', 'Com o Estribo engastado, a viagem leva metade do tempo. Não vale na descida ao Fosso nem no Portal.'],
    ['Disco Cartógrafo', 'Grava toda rota: a viagem leva 25% menos, e soma com o Estribo. Também não vale na descida ao Fosso nem no Portal.'],
    ['Sobrecarga', 'Quem carrega mais do que a Força aguenta viaja 50% mais devagar a pé, de montaria, de vassoura ou em voo.'],
    ['Morada', 'Sem viagem registrada, o Marcado está na região da sua morada: a da Classe Social, ou a da Terra onde mora.'],
    ['Staff', 'A Staff pode levar um personagem a outra região quando a cena pede (prisão, resgate, evento).'],
  ],
};

// Criaturas que aparecem sozinhas nos lugares de RP (bot, functions/criaturas/aparicoes.ts). Rank S: uma por mês.
export const aparicoes = {
  texto: 'Oito vezes por dia, entre 10h e 2h da madrugada (Brasília), uma criatura do bestiário aparece num lugar de RP com Perigo. O bot avisa no canal, e quem estiver por perto decide o que fazer.',
  regras: [
    ['Onde', 'Só nos lugares com Perigo, e só criaturas dos Ranks escritos na placa. Canais com conversa nas últimas 24 horas têm preferência. Há pelo menos 1 hora entre uma aparição e a próxima.'],
    ['Enfrentar', 'Até 4 Marcados entram no grupo. Um narrador assume, abre um tópico de caça e narra a criatura; a cena termina com Vencida ou Fugiu.'],
    ['Observar', 'Quem só observa anota a espécie no caderno de campo. Não dá bônus, mas fica registrado.'],
    ['Se ninguém vier', 'Sem grupo em 30 minutos, ou sem narrador em 2 horas, a criatura vai embora.'],
    ['Domação', 'Vencer conta como a primeira cena de Domação daquela criatura.'],
    ['Fora dos limites', 'A caça não dá Méritos nem Acréscimos e não gasta o limite de missões. Dá XP do Passe e 1 Inscrição do Altar por semana.'],
    ['Aviso', 'Quando sai uma de Rank B, A ou S, o bot marca o cargo de alerta para quem quer caçar.'],
  ],
  // Rank, chance de ser o Rank sorteado, Yuls divididos no grupo, material para cada um.
  ranks: [
    ['F', '35%', '50', '1 Couro de Besta ou Parte Mágica'],
    ['E', '25%', '120', '2'],
    ['D', '18%', '250', '1'],
    ['C', '12%', '500', '1'],
    ['B', '1 em metade dos dias', '1.200', '2'],
    ['A', '1 a cada 4 dias', '3.000', '3'],
    ['S', '1 por mês', '8.000', '4'],
  ],
  material: 'Bestas Comuns deixam Couro de Besta; as outras deixam Parte Mágica de Criatura.',
};

// Inventário do bot (/inventario): quanto se carrega e o que se equipa.
export const carga = {
  texto: 'O bot conta o que o Marcado leva consigo em espaços. A Força decide quantos espaços ele aguenta; os Acréscimos de Força enchem o caminho até a classificação seguinte.',
  forca: [['Comum', 10], ['Incomum', 15], ['Sobre-Humana', 20], ['Extrema', 30], ['Colossal', 40], ['Monstruosa', 55], ['Titânica', 70], ['Transcendental', 100]],
  espacos: [
    ['Item', '1 espaço cada (arma, armadura, ferramenta, prótese)'],
    ['Consumível', '5 por espaço (poções, rações prontas)'],
    ['Recursos', '10 por espaço; Cristais, Pó de Cristal e Núcleo Branco, 25 por espaço'],
    ['Equipado', 'Não ocupa espaço'],
  ],
  regras: [
    ['Sobrecarga', 'Acima do limite: -1 Acréscimo de Velocidade e viagens 50% mais lentas.'],
    ['Travado', 'Acima de 150% do limite, o Marcado não consegue pegar mais nada.'],
    ['Guardar em casa', 'O excesso fica numa Terra: Barraco e Toca guardam 20 espaços; Lote, Concessão e Estufa de Mana, 40; Feudo, 100; com um Armazém, sem limite.'],
  ],
  equipamento: [
    ['Arma principal', 'Arma'],
    ['Arma secundária', 'Arma'],
    ['Armadura', 'Armadura'],
    ['Catalisador', 'Catalisador'],
    ['Ferramenta', 'Ferramenta'],
    ['Prótese', 'Prótese'],
  ],
  equipamentoTexto: 'Seis espaços de equipamento. O bônus de qualidade e de encantamento dos itens equipados entra nos Acréscimos do atributo, até o teto de 10.',
};

// Recompensas de Boost: refeitas em 2026-11-28 (pedido do Silas: o forte fica nos Cristais Prismáticos; quem mantém o Boost ganha mais).
// Mesmos números do bot (canon/recompensas.ts: PACOTES, BOOST_MENSAL, MARCOS_BOOST). Tudo cai na /bolsa; as Inscrições vão para a conta.
export const apoio = {
  texto: 'Quem dá Boost recebe um pacote na /bolsa e, enquanto mantém, ganha todo mês e a cada marco. Os giros, rerolls e escolhas valem na criação do personagem ou depois, na ficha aprovada, com prévia antes de confirmar.',
  pacotes: [
    { nome: 'Ao dar Boost', preco: 'Uma vez por conta', vip: false, itens: ['2 Rerolls de Família (escolhe a Classe Social e gira)', '2 Giros de Magia', '2 Inscrições do Altar', '1.000 Yuls', '2 Skip Treino'], nota: 'Entregue sozinho quando o cargo de Boost aparece. Segundo Boost (a Staff libera, porque o Discord não diz quantos cada um deu): mais 1 Giro de Magia sem Comum, 1 Giro de Grimório, 1 Reroll de Classe de Mago, 2 Inscrições e 1.000 Yuls.' },
    { nome: 'Todo mês', preco: 'Com o Boost ativo', vip: false, itens: ['1 Inscrição do Altar', '400 Yuls', 'Com dois Boosts: 2 Inscrições e 800 Yuls'], nota: 'Cai na virada do mês enquanto o Boost estiver no servidor.' },
    { nome: 'Quem mantém', preco: 'Meses seguidos', vip: false, itens: ['1 mês: Giro de Magia e 1 Inscrição', '2 meses: Reroll de Raça e 1 Skip Treino', '3 meses: Giro de Linhagem, 2 Inscrições e o título "Pilar de Diamond"', '6 meses: Espaço de feitiço e 1 Cápsula de Conhecimento', '9 meses: Reroll de Milagre de família e 2 Inscrições', '12 meses: Família à escolha (menos Sorteio e Realeza), 5 Inscrições e o título "Pedra Angular"'], nota: 'Cada marco vem uma vez por conta e fica com você. Tirou o Boost: perde o que não usou do pacote e a contagem recomeça do zero.' },
  ],
  itens: [
    ['Giros', 'Magia, Magia sem Comum, Grimório, Cápsula de Conhecimento e Giro de Linhagem. Gire no /bolsa girar ou na criação; o resultado fica salvo para usar quando quiser.'],
    ['Rerolls e escolhas', 'Refazem ou escolhem Raça, Família, Classe de Mago, Magia ou o Milagre da linhagem. Escolhas de Magia e Família só valem se houver vaga.'],
    ['Skip Treino', 'Libera um treino do ciclo e encerra o treino em andamento.'],
    ['Treino creditado', 'Conta um treino num atributo sem a ação escrita.'],
    ['Espaço de feitiço', 'Uma página a mais no Grimório.'],
    ['PE, Yuls e Cristais', 'Usados com /bolsa usar depois que a ficha é aprovada.'],
  ],
  tetos: [
    ['PE de recompensa', 'Até 5 por personagem; o que passar vira 3 Treinos creditados cada.'],
    ['Espaços de feitiço extras', 'Até 3; o que passar vira 500 Yuls cada.'],
    ['Cristais Brancos de recompensa', 'Até 2; o que passar vira 1 Skip Treino cada.'],
    ['Traço de recompensa', 'Até 1; o que passar vira uma Troca de Traço.'],
  ],
  gratuitas: [
    ['Link do servidor no perfil', '3 Treinos creditados e 1 Espaço de feitiço'],
    ['Tag do servidor', '+1 PE, 1 Treino creditado e 2 Rerolls de Classe de Mago'],
    ['Avaliação no Disboard', '2 Treinos creditados, +1 PE e 2 Giros de Magia sem Comum'],
    ['30 Bumps', '6 Treinos creditados (no máximo 2 por atributo)'],
    ['35 Bumps', '1 Espaço de feitiço intermediário e 3 Skip Treino'],
    ['Nível 50 no servidor', '5 Méritos'],
  ],
};

export const reinos = [
  {
    nome: 'Diamond', simbolo: '◆', pos: 'Oeste', foco: true,
    texto: 'Esgotou a própria terra e sobrevive de ciência, guerra e dos últimos Cristais de Mana. É aqui que toda alma renasce.',
    dados: { extensao: 180000, populacao: 1650000, densidade: '9,17', riqueza: '240.000.000 (em queda)', mana: 'Baixa', cobertura: 'Baixa', desenvolvimento: 'Alto (científico)', ambientes: 'Planaltos áridos, minas esgotadas, cidades-laboratório', povo: 'Humanos' },
  },
  {
    nome: 'Clover', simbolo: '♣', pos: 'Leste',
    texto: 'O reino mais populoso e o alvo preferido de Diamond. Dividido entre Região Nobre, Comum e Esquecida; berço dos Cavaleiros Mágicos.',
    dados: { extensao: 260000, populacao: 5200000, densidade: '20,00', riqueza: '610.000.000', mana: 'Alta', cobertura: 'Alta', desenvolvimento: 'Alto', ambientes: 'Planícies, florestas, cidades muradas', povo: 'Humanos' },
  },
  {
    nome: 'Heart', simbolo: '♥', pos: 'Sul',
    texto: 'Florestas, rios e mana abundante. Seus magos têm aptidão excepcional. Diamond cobiça sua mana e teme seus espíritos.',
    dados: { extensao: 230000, populacao: 1200000, densidade: '5,22', riqueza: '390.000.000', mana: 'Excepcional', cobertura: 'Muito alta', desenvolvimento: 'Excepcional', ambientes: 'Florestas, rios e lagos', povo: 'Humanos' },
  },
  {
    nome: 'Spades', simbolo: '♠', pos: 'Norte',
    texto: 'O maior reino, frio e montanhoso, hoje dominado por uma organização terrorista. Seus refugiados chegam a Diamond pela Zona Neutra.',
    dados: { extensao: 540000, populacao: 2700000, densidade: '5,00', riqueza: '480.000.000', mana: 'Moderada', cobertura: 'Média', desenvolvimento: 'Alto', ambientes: 'Tundras, montanhas, fortalezas', povo: 'Humanos' },
  },
];

export const racas = [
  {
    nome: 'Humanos', atributos: ['Comum', 'Comum', 'Comum', 'Pela classe', 'Pela classe', 'Pela classe'], obtencao: 'Modelos do /criar-personagem (comum)',
    texto: 'A raça mais numerosa e dispersa do mundo, definida pela adaptação. A ligação com a mana é limitada, e por isso os Humanos aprenderam a estudá-la e a usá-la em tudo, da guerra à medicina.',
    habilidades: [
      ['Espírito Inconformado', 'Na criação, o modelo Humano recebe 1 giro extra de Magia e 1 de Conhecimento, só para ele.'],
      ['Elo Humano', 'Com quatro ou mais aliados Humanos na mesma cena e grupo: +1 Acréscimo em Força, Resistência e Velocidade.'],
    ],
  },
  {
    nome: 'Anões', atributos: ['Incomum', 'Incomum', 'Comum', 'I', 'II', '10%'], obtencao: 'Modelos (raro), sorteios e eventos',
    texto: 'Quase extintos depois de séculos caçados pelos Humanos. Em Diamond, são capturados para os laboratórios; um Anão Marcado vive escondido. Forja, comida farta e verdade definem seu povo.',
    habilidades: [
      ['Discernimento Anão', 'Distingue o verdadeiro do falso; mentiras não funcionam contra ele.'],
      ['Visão Verdadeira', 'Enxerga através de ilusões enquanto tiver mais Mana atual que quem as mantém.'],
      ['Glutão', 'Uma refeição farta recupera 25% da Mana máxima, uma vez por cena.'],
      ['Limitações', 'Nunca passa de 1,50 m, nem por magia. Só pertence a famílias anãs.'],
    ],
  },
  {
    nome: 'Bruxas', atributos: ['Comum', 'Comum', 'Comum', 'II', 'I', '10%'], obtencao: 'Modelos (raro), sorteios e eventos',
    texto: 'Criadas pela magia da Rainha das Bruxas e educadas nas artes obscuras. Uma Bruxa Marcada renasce longe da Floresta das Bruxas e, por isso, já nasce sob a Maldição da Rainha.',
    habilidades: [
      ['Aptidão Arcana', 'Na criação, o modelo Bruxa recebe 2 giros extras de Magia, só para ele.'],
      ['Pacto Familiar', 'Cria um familiar com um feitiço que não ocupa espaço no Grimório.'],
      ['Conhecimento Proibido', 'Começa com Artes Obscuras, sem ocupar espaço.'],
      ['Maldição da Rainha', 'Não pode gerar filhos.'],
    ],
  },
  {
    nome: 'Elfos', atributos: ['Sobre-Humana', 'Sobre-Humana', 'Sobre-Humana', 'III', 'V', '35%'], obtencao: 'Família Licht, Reencarnação Élfica, sorteios e eventos',
    texto: 'A raça mais dotada de magia que já existiu, exterminada pelos Humanos. Foram os primeiros Marcados conhecidos. Em Diamond, são caçados como cobaias de valor inestimável.',
    habilidades: [
      ['Comunhão com a Mana', 'Regenera Mana em dobro e paga metade do custo de tudo.'],
      ['Aprendizado Natural', 'Aprende Técnicas de Mana sozinho, com metade dos treinos.'],
      ['Refinamento Superior', 'Manipula a magia com a precisão de um Estágio acima.'],
      ['Corpo Mágico', 'Acessa a Forma Mágica um Estágio antes.'],
      ['Conhecimento Proibido', 'Começa com Artes Obscuras e Artes Demoníacas, sem ocupar espaços.'],
    ],
  },
  {
    nome: 'Híbridos', atributos: ['Comum', 'Comum', 'Comum', 'Pela classe', 'Pela classe', 'Pela classe'], obtencao: 'O primeiro Híbrido da Pappitson, famílias que aceitam híbridos, sorteios e eventos',
    texto: 'Filhos de duas raças: Humano com Anão, Bruxa ou Elfo, ou duas raças que não são humanas, como Anão com Elfo. Carregam o dom de um povo e a desconfiança dos dois. Em Diamond, onde Anões e Bruxas são cobaias, um Híbrido Marcado esconde metade de quem é.',
    habilidades: [
      ['Sangue Dividido', 'Com um lado Humano: escolhe uma habilidade da outra raça. Sem lado Humano: escolhe uma habilidade de cada raça. Nunca as Limitações nem a Maldição da Rainha.'],
      ['Atributos de duas raças', 'Com um lado Humano, os atributos mágicos vêm da classe social, como num Humano. Sem lado Humano, cada atributo usa o menor valor entre as duas raças (Anão com Elfo: Força e Resistência Incomum, Velocidade Comum, Poder Mágico I, Mana II, Controle 10%), e a classe social só define dinheiro e região.'],
      ['Adaptável', 'Na criação, o modelo Híbrido recebe 1 giro extra de Magia ou de Conhecimento, só para ele.'],
      ['Entre Dois Povos', 'Famílias de sangue puro (Enoteca, Frankenstein, Alonargez) não aceitam Híbridos.'],
      ['Despertar Anão', 'Um Híbrido de Anão pode despertar o Milagre Hibridismo (ver Milagres).'],
    ],
  },
];

export const classesSociais = [
  { nome: 'Plebe', regiao: 'Os Veios', dinheiro: '200 Yuls', pm: 'I', mana: 'I', controle: '0%' },
  { nome: 'Nobreza', regiao: 'O Lapidário', dinheiro: '1.000 Yuls', pm: 'I', mana: 'II', controle: '5%' },
  { nome: 'Realeza', regiao: 'A Coroa', dinheiro: '5.000 Yuls', pm: 'II', mana: 'II', controle: '10%' },
];

// classe: Realeza | Nobreza | Plebe ; raridade: Comum | Rara | Sorteio
export const familias = [
  { nome: 'Kira', classe: 'Realeza', origem: 'Clover', raca: 'Humanos', raridade: 'Rara', lema: 'Família governante de Clover, juízes do trono.', magias: 'Balança; Luz só para o primeiro Marcado', heranca: ['Conhecimento em Retórica', 'Zona de Mana um Estágio antes'], marco: '4º Estágio: Conhecimento em Arcanologia', giro: '15% de Amado pela Mana' },
  { nome: 'Vermillion', classe: 'Realeza', origem: 'Clover', raca: 'Humanos', raridade: 'Rara', lema: 'Linhagem real de sangue quente.', magias: 'Fogo, Plantas, Cerejeira', heranca: ['Conhecimento em Combate', 'Força e Resistência +1 classificação'], marco: '5º Estágio: Milagre Mana Distinta (Mana Quente), se não tiver Milagre' },
  { nome: 'Silva', classe: 'Realeza', origem: 'Clover', raca: 'Humanos', raridade: 'Rara', lema: 'Casa real ligada aos Elfos, obcecada por controle.', magias: 'Mercúrio, Névoa, Água', heranca: ['Percepção de Mana', 'Conhecimento em Magia', 'Forma Mágica um Estágio antes'], giro: '20% de Milagre Vaso Defeituoso', marco: '8º Estágio: o primeiro com Água recebe o feitiço Leviatã, que vale como o de um Estágio acima' },
  { nome: 'Grinberryal', classe: 'Realeza', origem: 'Spades', raca: 'Humanos', raridade: 'Sorteio', vagas: 3, lema: 'Antiga família real de Spades, derrubada pela Tríade.', magias: 'Sol, Lua, Estrelas (se não houver usuário)', heranca: ['Milagre Amado pela Mana', 'Mana +1 nível', 'Conhecimento em Magia'], marco: '6º Estágio: pode reivindicar a coroa de Spades em evento' },
  { nome: 'Lolopechka', classe: 'Realeza', origem: 'Heart', raca: 'Humanos', raridade: 'Rara', lema: 'Reina em Heart, protegida pelo espírito da água.', magias: 'Água', heranca: ['Percepção de Mana', 'Matriz Rúnica sem requisito', 'Conhecimento em Magia'], marco: '7º Estágio: o primeiro com Água pode firmar pacto com Undine' },
  { nome: 'Zogratis', classe: 'Realeza', origem: 'Spades', raca: 'Humanos', raridade: 'Sorteio', vagas: 3, lema: 'Tomaram Spades e lideram a Tríade.', magias: 'Sangue, Ossos, Corpo', heranca: ['Grimório Demoníaco', 'Conhecimento em Artes Demoníacas', 'Força e Resistência +1 classificação', 'Traço Presença Impactante'], marco: '4º Estágio: pode disputar a liderança da Tríade' },
  { nome: 'Faust', classe: 'Nobreza', origem: 'Clover', raca: 'Humanos', raridade: 'Sorteio', lema: 'Estudaram demônios até serem destruídos por um.', magias: 'Sombras, Luz', heranca: ['Conhecimento em Artes Demoníacas', 'Conhecimento em Oratória', 'Poder Mágico +1 nível'], marco: '7º Estágio: o Grimório vira Demoníaco' },
  { nome: 'Libardirt', classe: 'Nobreza', origem: 'Diamond', raca: 'Humanos', raridade: 'Rara', lema: 'Cientistas reais de Diamond, mestres da costura de grimórios.', magias: 'Recombinação, Gel', heranca: ['Conhecimento Científico', 'Costura Grimórios na metade do tempo e do custo', 'Laboratório próprio (Câmara de Mana)'], giro: '50% de trocar a magia por Modificação', marco: '6º Estágio: Conhecimento em Ciências Aplicadas' },
  { nome: 'Vangeance', classe: 'Nobreza', origem: 'Clover', raca: 'Humanos', raridade: 'Comum', lema: 'Um atributo mágico incomum e um capitão lendário.', magias: 'Plantas, Cerejeira', heranca: ['Poder Mágico +1 nível'], giro: 'Árvore do Mundo', marco: '4º Estágio: Milagre Dupla Alma (1 vaga), de qualquer raça' },
  { nome: 'Boismortier', classe: 'Nobreza', origem: 'Clover', raca: 'Humanos', raridade: 'Comum', lema: 'Artistas de magia poderosa e desgastante.', magias: '—', heranca: ['+1 Acréscimo em todos os feitiços'], giro: '40% de Pintura; 10% de Reencarnação Élfica; 10% de Amado pela Mana' },
  { nome: 'Voltia', classe: 'Nobreza', origem: 'Clover', raca: 'Humanos', raridade: 'Comum', lema: 'Sentem a mana por instinto e vivem pela batalha.', magias: 'Relâmpago', heranca: ['Percepção de Mana', 'Conhecimento em Combate', 'Método de Mana e Forma Mágica com metade dos treinos'], marco: '7º Estágio: Fúria de Batalha' },
  { nome: 'Roselei', classe: 'Nobreza', origem: 'Clover', raca: 'Humanos', raridade: 'Comum', lema: 'Marcados por uma maldição que atravessa gerações.', magias: 'Roseiras, Terra, Plantas', heranca: ['Corpo Amaldiçoado', 'Método de Mana e Forma Mágica um Estágio antes'], giro: '10% de Reencarnação Élfica' },
  { nome: 'Agrippa', classe: 'Plebe', origem: 'Clover', raca: 'Humanos', raridade: 'Comum', lema: 'Pele pálida, olhos anelados e a Magia de Maldição.', magias: 'Veneno', heranca: ['Conhecimento em Maldição', 'Feitiços de Maldição +1 Acréscimo', 'Anulam a parte ruim do Corpo Amaldiçoado'], marco: 'Os 3 primeiros criam uma maldição própria' },
  { nome: 'Ideale', classe: 'Plebe', origem: 'Clover', raca: 'Humanos', raridade: 'Comum', lema: 'Os primeiros plebeus a vestir um manto de cavaleiro.', magias: 'Fogo, Fumaça', heranca: ['Conhecimento em Armadilha', '+4 espaços só para Armadilha'], giro: '40% de Matriz Rúnica; 8% de Amado pela Mana' },
  { nome: 'Lichita', classe: 'Plebe', origem: 'Clover', raca: 'Humanos', raridade: 'Comum', lema: 'Uma mulher que se isolou para não sugar a mana dos outros.', magias: '—', heranca: ['Resistência +1 classificação'], giro: '15% Sem Magia; com magia, 25% de Doença de Mana', marco: '8º Estágio: o primeiro Sem Magia recebe o Demônio da Antimagia' },
  { nome: 'Sukehiro', classe: 'Plebe', origem: 'Terra do Sol', raca: 'Humanos', raridade: 'Sorteio', lema: 'Estrangeiros que lutam com lâmina e Ki.', magias: '—', heranca: ['Leitura de Ki', 'Conhecimento em Esgrima', 'Força +1 classificação', 'Katana de qualidade Incomum'], marco: '5º Estágio: os dois primeiros podem receber Escuridão' },
  { nome: 'Swallowtail', classe: 'Plebe', origem: 'Clover', raca: 'Humanos', raridade: 'Rara', lema: 'Seladores antigos de Clover. A última da linhagem passou séculos selada no corpo de uma ave.', magias: 'Selamento', heranca: ['Função Perdida Selamento, sem requisito', 'Selo Rúnico sem requisito de Estágio', 'Conhecimento em Magia'], marco: '5º Estágio: Forma Selada. Vira uma ave por até 1 cena: não lança feitiços, e ninguém sente a sua mana' },
  { nome: 'Valerian', classe: 'Plebe', origem: 'Spades', raca: 'Humanos', raridade: 'Rara', lema: 'Curam com qualquer magia.', magias: 'Corpo', heranca: ['Conhecimento Medicinal', 'Reversão: qualquer feitiço recebe Restauração', '+1 classificação num atributo físico'] },
  { nome: 'Frankenstein', classe: 'Plebe', origem: 'Diamond', raca: 'Anões', raridade: 'Comum', lema: 'Anões escravizados nos laboratórios de Diamond.', magias: '—', heranca: ['Força e Resistência +1 classificação', 'Arma pesada de qualidade Épica', 'Não pode ser Mago Artífice'] },
  { nome: 'Pappitson', classe: 'Plebe', origem: 'Clover', raca: 'Anões', raridade: 'Comum', lema: 'Anões antigos escondidos entre plebeus.', magias: '—', heranca: ['Resistência +1 classificação', 'Estudos e Técnicas pela metade'], marco: '7º Estágio: Hibridismo e Magia de Comida' },
  { nome: 'Alonargez', classe: 'Plebe', origem: 'Reino Subterrâneo', raca: 'Anões', raridade: 'Rara', lema: 'A família real dos Anões, criadores da ciência.', magias: '—', heranca: ['Resistência +1 classificação', 'Traço Resistência a Malefícios', 'Conhecimento Científico', 'Poder Mágico +1 nível'], marco: '6º Estágio: Magia de Forja (3 primeiros)' },
  { nome: 'Enoteca', classe: 'Plebe', origem: 'Floresta das Bruxas', raca: 'Bruxas', raridade: 'Comum', lema: 'A família real das Bruxas.', magias: 'Fios', heranca: ['Conhecimento em Maldição', 'Mana +1 nível'], giro: '30% de trocar a magia por Sangue', marco: '6º Estágio: Fio Vermelho do Destino; 4º: Rainha das Bruxas' },
  { nome: 'Trinity', classe: 'Plebe', origem: 'Floresta das Bruxas', raca: 'Bruxas', raridade: 'Rara', lema: 'Linhagem apagada, construtora das defesas da floresta.', magias: 'Barreiras', heranca: ['Traço Presença Impactante', 'Conhecimento em Magia', '+3 espaços só para Criação'], giro: '15% de Amado pela Mana' },
  { nome: 'Unsworth', classe: 'Plebe', origem: 'Clover', raca: 'Bruxas', raridade: 'Comum', lema: 'Bruxas que fugiram e fizeram nome entre os humanos.', magias: 'Ilusão (qualquer Unsworth pode ter)', heranca: ['Percepção de Mana', 'Uma varinha'], marco: '7º Estágio: Conhecimento em Magia', giro: 'Sonhos; se já houver usuário, vira Ilusão' },
  { nome: 'Licht', classe: 'Plebe', origem: 'Elfos', raca: 'Elfos', raridade: 'Sorteio', lema: 'Almas élficas que voltam escondidas em corpos novos.', magias: 'Luz, Espadas', heranca: ['+3 feitiços iniciais', 'Poder Mágico +1 nível', 'Forma Mágica um Estágio antes'], giro: '45% de Terceiro Olho', marco: '6º Estágio: Conhecimento em Arcanologia' },
];

// Trilhas v2 (2026-11-18): as mesmas regras de src/data/trilhas/regras.json e do bot (trilha/regras.ts).
export const trilhaRegras = [
  ['Raiz', 'A passiva da classe. Todo mago da classe tem desde a criação, de graça.'],
  ['Três ramos e três Elos', 'Cada ramo tem 7 nós: 2 entradas no Grau I, 2 nós no Grau II, um Grau III, um Grau IV e o Ápice. Os 3 Elos ligam dois ramos e pedem o Grau III dos dois. São 24 habilidades por classe.'],
  ['Custo e Estágio', 'Grau I e II custam 1 Ponto de Trilha; Grau III e IV, 2; Ápice, 3; Elo, 2. O Grau II abre no 7º Estágio, o III no 5º, o IV no 4º, e o Ápice e os Elos no 3º.'],
  ['Pontos de Trilha', '2 na criação e mais a cada Estágio (2 no 7º, 5º e 3º; 1 nos outros): 13 no 1º Estágio. A Staff pode dar até 2 Pontos de Feito por feitos de RP, que não se compram. Pontos não gastos ficam guardados.'],
  ['Ápice', 'Pede o Grau IV e os dois nós de Grau II do ramo: quem chega lá pagou o ramo inteiro (11 PT). A árvore toda custa 39, então ninguém fecha tudo.'],
  ['Teto de Acréscimos', 'Nenhum nó dá mais de 1 Acréscimo por aplicação, e tudo o que vem da trilha soma no máximo +2 no mesmo teste, golpe ou feitiço.'],
  ['Redefinir', 'No lançamento da v2 todo mundo remonta a árvore de graça. Depois, só com Cristais Prismáticos (Redefinir a trilha, na loja da conta).'],
  ['Trocar de Classe', 'O /classe leva ao mestre da classe nova, num lugar de Diamond. Ele passa 3 provas (missões Rank D, C e B); feitas as 3, a troca custa 5.000 Yuls. A trilha zera e os pontos voltam. Uma troca a cada 30 dias.'],
];

const C = (nome, papel, conhecimento, passiva, trilha) => ({ nome, papel, conhecimento, passiva, trilha });
const R = (ramo, a, b, c, estrela = false) => ({ ramo, nos: [a, b, c], estrela });

export const classesMago = [
  C('Mago Arcano', 'Magia pura e feitiços à distância', 'Conhecimento em Magia', ['Fluxo Refinado', 'Feitiços externalizados custam 10% menos Mana.'], [
    R('Potência', ['Foco', 'Um feitiço externalizado preparado por 1 turno ganha +1 Acréscimo.'], ['Sobrecarga Arcana', 'Pague +50% de Mana para ganhar +1 Acréscimo, uma vez por feitiço.'], ['Arquimago', '+1 Acréscimo em feitiços externalizados, e mantém dois feitiços sustentados.'], true),
    R('Alcance', ['Fio Longo', 'O alcance dos externalizados conta como o de um Estágio acima.'], ['Área Ampliada', 'A área conta como a de um Estágio acima, por +20% de Mana.'], ['Tempestade Arcana', 'Uma vez por cena, um feitiço atinge todos os alvos que você escolher na área, sem perder Acréscimos.']),
    R('Contrafeitiço', ['Leitura', 'Ao ver um feitiço, sabe o tipo dele e o Estágio de quem lançou.'], ['Anular', 'Na reação, pague o custo de um feitiço lançado num Estágio abaixo do seu para anulá-lo.'], ['Espelho Arcano', 'Uma vez por cena, o feitiço anulado volta contra quem o lançou.']),
  ]),
  C('Mago de Batalha', 'Linha de frente, armas e corpo reforçado', 'Combate ou Esgrima', ['Corpo de Guerra', 'Reforço Corporal recebe 100% dos Acréscimos do Poder Mágico.'], [
    R('Bastião', ['Provocar', 'Para atacar outra pessoa na cena, o inimigo precisa ter Controle maior que o seu.'], ['Muralha Viva', 'Toma no lugar de um aliado ao lado o golpe que ia nele, e o golpe perde 1 Acréscimo.'], ['Mago de Vanguarda', '+1 Acréscimo permanente de Resistência. Enquanto ele está de pé, aliados atrás dele não podem ser alvo de projéteis.'], true),
    R('Arsenal', ['Arma Vinculada', 'A arma escolhida volta à mão com um gesto e nunca é tirada dele.'], ['Corte de Mana', 'O golpe da arma solta uma onda de mana que chega à metade do alcance do seu Estágio.'], ['Mestre de Armas', 'Usa qualquer arma como se tivesse o Conhecimento dela e ataca duas vezes por turno com arma.']),
    R('Fúria', ['Avanço', '+1 Acréscimo de Velocidade no turno em que avança contra um alvo.'], ['Sangue Quente', 'Com qualquer Ferimento, +1 Acréscimo de Força. Com Ferimento III, também +1 de Velocidade.'], ['Inquebrável', 'Uma vez por cena, ignora todos os efeitos de Ferimento por 3 turnos; eles pesam quando a fúria acaba. Com o Milagre Fúria de Batalha, uma vez por arco ignora também um Ferimento IV, o fatal, e sai da cena vivo, com Ferimento III.']),
  ]),
  C('Mago das Sombras', 'Espionagem, infiltração e assassinato', 'Conhecimento em Oratória ou Armadilha', ['Passo Silencioso', 'Só é percebido por quem tem Controle maior que o seu; enquanto ninguém na cena o percebeu, +1 Acréscimo de Velocidade. Rotas do Submundo: viagem a pé leva metade do tempo. Contratos Ocultos: vê no quadro de missões os contratos de espionagem e assassinato, que pagam 50% a mais.'], [
    R('Infiltração', ['Mil Rostos', 'Copia rosto, voz e jeito de alguém que observou por uma cena, e quem sente a sua mana acha que ela está um nível abaixo. Ganha uma Identidade Falsa: nome, família e Classe Social de fachada, que é o que os outros veem na /ficha.'], ['Passe Livre', 'Entra em qualquer região e lugar fechado (a Coroa, as academias do Lapidário, as Tocas) sem convite, Riqueza ou patente. 1 vez por cena, se sair da vista de todos por 1 turno, volta a ser imperceptível.'], ['Ninguém', '2 vezes por cena, apaga a própria mana e some por 1 turno até para quem tem Controle maior, e pode levar 1 aliado junto. O ataque seguinte conta como contra alvo desprevenido. Fora da luta não pode ser rastreado: Rastro, Registrador, Sentinela e marcas não pegam ele.']),
    R('Assassinato', ['Ponto Fraco', 'Depois de observar o alvo por 1 turno, o ataque ignora 1 Acréscimo de Resistência.'], ['Veneno de Mana', 'Prepara 2 doses por Jornada sem ser Boticário. 1 vez por cena, a lâmina envenenada faz o alvo gastar 20% a mais de Mana e perder 1 Acréscimo de Velocidade por 2 turnos.'], ['Lâmina Oculta', 'O primeiro ataque contra um alvo desprevenido tem +1 Acréscimo, não permite reação e causa um Ferimento um grau acima. Ao derrubar alguém, volta a ser imperceptível.'], true),
    R('Rede', ['Rastro', 'Ouve conversas até o alcance do seu Estágio e segue o rastro de quem tocou por um dia. Pode seguir uma criatura que fugiu há menos de 2 h e reabrir a cena. Vê o quadro de missões do dia seguinte 1 h antes dos outros.'], ['Mercado Negro', 'Compra e vende pelo preço do Fosso em qualquer região, sem Taxa de Cristal nem Dízimo, vende itens proibidos e compra Discos Ilegais e Brutos com 30% de desconto. Pode fazer a Jornada de Informante, que paga salário de Oficial sem Profissão.'], ['Rede de Informantes', 'Mantém até 5 marcas (informantes) que dizem onde cada pessoa está e avisam no privado quando ela viaja, e para onde. Aviso 15 min antes de cada criatura aparecer, com o canal. 1 vez por ciclo, pede à Staff um segredo de um NPC ou de uma missão.']),
  ]),
  C('Mago Balístico', 'Projéteis e longo alcance', 'Conhecimento em Arquearia', ['Trajetória', 'Projéteis com alcance dobrado e +1 Acréscimo de Velocidade.'], [
    R('Precisão', ['Mira', 'Parado por 1 turno, o próximo disparo tem +1 Acréscimo de Velocidade.'], ['Ricochete', 'O projétil muda de direção uma vez e passa por cobertura.'], ['Artilheiro Arcano', 'O disparo carregado tem +1 Acréscimo de Força e alcance triplicado.'], true),
    R('Volume', ['Rajada', 'Divide o feitiço em até 3 projéteis, cada um com 1 Acréscimo a menos.'], ['Chuva', 'Os projéteis cobrem uma área com metade do alcance do seu Estágio.'], ['Bombardeio', 'Uma vez por cena, a Rajada sai sem perder Acréscimos.']),
    R('Supressão', ['Tiro de Aviso', 'O alvo atingido que não reagir perde o movimento no próximo turno.'], ['Cravar', 'Um acerto prende um membro e causa Ferimento I.'], ['Zona Morta', 'Por 2 turnos, qualquer inimigo que se mover na área leva um disparo automático.']),
  ]),
  C('Mago Curandeiro', 'Cura e suporte', 'Conhecimento Medicinal', ['Mãos Restauradoras', 'Restauração custa 20% menos e cura 1 turno mais rápido.'], [
    R('Restauração', ['Triagem', 'Vê a Trilha de Ferimentos de quem toca e estabiliza sem kit.'], ['Cura Profunda', 'Trata Ferimento II no campo, em combate.'], ['Sacerdote da Mana', 'Trata Ferimentos III e transfere até 20% da Mana por turno a um aliado.'], true),
    R('Proteção', ['Barreira', 'Um escudo num aliado anula 1 Acréscimo do próximo golpe nele.'], ['Bênção', 'Um aliado ganha +1 Acréscimo de Resistência por 2 turnos.'], ['Voto de Vida', 'Uma vez por cena, devolve um aliado do Ferimento IV ao III na hora.']),
    R('Corrupção', ['Toque Seco', 'O alvo tocado não recebe cura por feitiço até o fim da cena.'], ['Toque Debilitante', 'O alvo tocado perde 1 Acréscimo por 2 turnos.'], ['Mão que Tira', 'Inverte uma cura: o alvo recebe um Ferimento um grau acima do que tinha.']),
  ]),
  C('Mago do Caos', 'Potência bruta e instável', 'Conhecimento em Debilitação', ['Mana Indomável', '+1 Acréscimo em todos os feitiços, que custam 10% a mais.'], [
    R('Explosão', ['Pavio Curto', 'No fim, o feitiço explode numa área com um quarto do alcance do seu Estágio.'], ['Reação em Cadeia', 'Ao derrubar um alvo, o feitiço salta para outro.'], ['Arauto do Caos', 'Uma vez por cena, lança um feitiço como se estivesse um Estágio acima, pagando o dobro.'], true),
    R('Entropia', ['Ruído', 'Feitiços inimigos no seu alcance custam 10% a mais.'], ['Desfazer', 'Ao colidir com um feitiço inimigo, faz ele valer como o de um Estágio abaixo.'], ['Caos Absoluto', 'Uma vez por cena, todos os feitiços na área perdem 1 Acréscimo, e os seus ganham 1.']),
    R('Preço', ['Pagar com Sangue', 'Troca o custo de um feitiço por um Ferimento I.'], ['Contrato', 'Aceita um Ferimento II para que o feitiço valha como o de um Estágio acima.'], ['Sem Limite', 'No turno em que recebe Ferimento III, o próximo feitiço não custa Mana.']),
  ]),
  C('Mago Conjurador', 'Invocações, golens e familiares', 'Conhecimento em Conjuração', ['Legião', '+2 no limite de conjurados; cada um com +1 Acréscimo.'], [
    R('Pacto', ['Pacto de Sangue', 'Um conjurado permanente, com nome e memória, que sobe de Estágio junto com você.'], ['Olhos Emprestados', 'Vê, ouve e fala pelo familiar, a qualquer distância.'], ['Avatar', 'Uma vez por cena, troca de lugar com o familiar e lança feitiços pela boca dele até o fim da cena.']),
    R('Horda', ['Enxame', 'Cria até 10 conjurados pequenos, sem Acréscimo, que contam como 1 no limite.'], ['Sacrifício', 'Desfaz um conjurado para recuperar metade da Mana dele, ou para fazê-lo explodir com a força do seu Estágio.'], ['Mestre Invocador', 'Os conjurados duram 3 turnos depois de o Grimório fechar, e a horda age antes de todos na cena.'], true),
    R('Possessão', ['Vestir', 'Um conjurado envolve o seu corpo como armadura e passa a você os Acréscimos de Resistência dele.'], ['Fusão', 'Une dois conjurados num só, maior, que soma os Acréscimos dos dois.'], ['Quimera', 'Por 3 turnos, você se funde com um conjurado e ganha o corpo, os sentidos e os Acréscimos dele.']),
  ]),
  C('Mago Artífice', 'Forja, engenharia, Discos e itens mágicos', 'Produção ou Científico', ['Oficina Ambulante', 'Itens que ele equipa contam como uma qualidade acima para o bônus (até Épica). Forja, encanta e engasta sem Profissão, e essas Jornadas levam 20% menos (soma com a Oficina). Reparo de Campo: 1 vez por cena, conserta na hora um item rachado, dele ou de um aliado ao lado.'], [
    R('Forja', ['Mão de Mestre', 'Forja itens uma qualidade acima do que o grau da Profissão permite (sem Profissão conta como Aprendiz). Todo item que forja gasta metade do material e sai com 1 encantamento sem gastar Pó de Cristal.'], ['Têmpera de Batalha', '2 vezes por cena, reforja no meio da luta a arma ou a armadura dele ou de um aliado: +1 Acréscimo naquele item até o fim da cena (Item Mágico, passa o teto), e o item ganha o Traço de uma Parte de Criatura que ele carregue.'], ['Arma-Assinatura', 'Forja a arma da vida dele: nasce no Despertar da Ressonância, tem duas formas (golpe e disparo, troca sem gastar ação), +1 Acréscimo nas duas, e o Despertar dela dura a cena toda. 1 vez por mês forja uma Obra-Prima sem ser Mestre, e 1 vez na vida transforma uma Obra-Prima dele numa Relíquia.'], true),
    R('Engenharia', ['Bancada de Discos', '+1 Encaixe de Disco, e cada disco nele tem 1 de Rejeição a menos. Engasta discos em qualquer um sem Cirurgia Arcana e lapida discos até Facetado numa Jornada. Leva 3 engenhocas por cena (fumaça, gancho, clarão), usadas sem gastar a ação.'], ['Disco Autoral', 'Inventa discos que não estão na lista, 1 por Estágio, escritos com a Staff. Só os discos dele podem dar Acréscimo (até +1 cada, num atributo físico) e marcam metade da Instabilidade. Pode vender ou engastar esses discos em outros jogadores.'], ['Arsenal Vivo', 'Veste uma Armadura Arcana com 3 feitiços gravados (um por peça, cada um solto 1 vez por cena sem gastar ação), +1 Acréscimo de Resistência e 3 encaixes de disco próprios que não contam Rejeição. Lapida discos Brilhantes. 1 vez por cena, Sobrecarga Total: por 3 turnos todos os discos dele têm efeito dobrado e não marcam Instabilidade.']),
    R('Núcleo', ['Runa de Gatilho', 'Grava até 2 feitiços em objetos, e cada um dispara sozinho numa condição que ele escolhe. Paga o custo do feitiço ao gravar; o disparo sai de graça. A Mana fica presa na runa até ela disparar ou até o fim do dia.'], ['Forja Ressonante', 'Abre o Despertar de itens de outros jogadores e tira Cristais engastados sem perder. Cada serviço conta como Jornada e paga salário de Mestre, além do que ele cobrar.'], ['Autômato de Forja', 'Constrói um golem que luta ao lado dele, com a arma e a armadura que ele forjar e 2 encaixes de disco. A cada item que desmonta no golem, ele aprende 1 Traço ou encantamento desse item (até 5). Destruído, volta em 1 Jornada. Não conta no limite de conjurados.']),
  ]),
  // Mago do Vazio (2026-11-27, aprovado pelo Silas): só para Corpo Vazio e Antimagia; não sai no giro
  { ...C('Mago do Vazio', 'Sem mana: caça magos e apaga a magia em volta', 'Conhecimento Corporal', ['Fome do Vazio', 'Ganha o Vácuo: cada feitiço lançado a até 10 m, por qualquer pessoa, enche 1 (máximo 5); feitiço que você apaga ou desvia enche 2. Some no fim da cena. Com o Vácuo cheio, o próximo golpe atravessa qualquer Defesa feita com feitiço do seu Estágio ou abaixo.'], [
    R('Predador', ['Presa', 'Marca um alvo por cena. Os feitiços da Presa enchem 2 de Vácuo.'], ['Colado', 'Gasta 1 de Vácuo: quando a Presa se afasta por magia, você chega junto no mesmo turno.'], ['Fim da Linhagem', 'Gasta 5 de Vácuo: um golpe que, se acertar, faz a Presa não lançar feitiço no próximo turno.']),
    R('Carne Viva', ['Transbordo', 'Gasta 1 de Vácuo para +1 classificação num atributo físico até o fim do turno.'], ['Golpe Oco', 'Os golpes de mão empurram e derrubam quem está no seu Estágio ou abaixo.'], ['Corpo Proibido', 'Gasta 5 de Vácuo: por 3 turnos ignora Ferimentos I e II e age duas vezes por turno. Depois, Ferimento III.']),
    R('Zona Morta', ['Ar Pesado', 'Feitiços lançados a até 3 m de você custam 20% a mais de Mana.'], ['Zona Morta', 'Gasta 3 de Vácuo: por 2 turnos, uma área de 10 m onde todo feitiço custa o dobro de Mana.'], ['Mundo sem Magia', 'Gasta 5 de Vácuo: por 2 turnos, ninguém a até 20 m lança feitiço do seu Estágio ou abaixo.'], true),
  ]), restrita: ['Corpo Vazio', 'Antimagia'] },
];

export const milagres = [
  { nome: 'Mana Distinta', texto: 'A mana tem uma natureza própria: densa, quente, cortante. Definida com o Conselho Mágico.', efeitos: ['Todos os feitiços carregam a propriedade.', 'Uma vez por cena, +1 Acréscimo num atributo coerente com ela.'] },
  { nome: 'Anomalia Mágica', texto: 'Entende a magia por instinto e tem menos limites que os outros.', efeitos: ['Técnicas de Mana com metade dos treinos e alcance ampliado.', 'Feitiços custam 20% menos e começam com Maestria 2.', 'Lutas extremas contam como treinos de Técnica.'] },
  { nome: 'Dupla Alma', texto: 'Duas almas dividem o mesmo corpo, acorrentadas uma à outra.', efeitos: ['Alma Forte e Alma Fraca, cada uma com magia e grimório.', 'A troca custa o turno e troca feitiços e personalidade.', 'A Alma Forte pode se disfarçar da outra.'] },
  { nome: 'Insignificância', restricao: 'Só Plebe', texto: 'Nasceu quase sem mana num mundo onde a magia é tudo. No lugar da força, engenho.', efeitos: ['Mana um nível abaixo da classe (mínimo 50).', 'Matriz Rúnica sem requisito e sem limite de runas.', 'Percepção de Mana desde o início.', 'Nobres subestimam suas armadilhas.'] },
  { nome: 'Vaso Defeituoso', texto: 'Correntes enferrujadas: falta controle e sobra potência.', efeitos: ['Cada nível de Mana vale o dobro.', 'Poder Mágico +1 nível.', 'Começa com -10% de Controle (mínimo 0%) e nunca passa de 70%.', 'Treinos de Controle rendem metade.'] },
  { nome: 'Amado pela Mana', texto: 'A mana reconhece o personagem e flui com mais naturalidade ao seu redor. É o único Milagre com seis vagas.', efeitos: ['Mana e Poder Mágico +1 nível.', 'Treinos mágicos e de Controle contam em dobro.', 'Pode receber um Grimório Lendário.'] },
  { nome: 'Tengentsu', texto: 'Técnica ocular do País do Sol que lê o Ki. O preço é a própria magia.', efeitos: ['Vê com precisão tudo ao redor no presente.', 'Lê intenções; nunca é pego desprevenido.', 'Renuncia à mana: sem feitiços nem Técnicas.'] },
  { nome: 'Corpo Amaldiçoado', restricao: 'Roselei, Boost ou sorteio', texto: 'Uma bênção de nascença paga com uma perda do mesmo tamanho. O corpo é mais forte num ponto e amaldiçoado nesse mesmo ponto.', efeitos: ['+1 Acréscimo permanente num atributo à escolha, físico ou mágico.', 'O jogador escreve a maldição ligada a esse atributo, maior que a bênção, e o Conselho Mágico aprova.', 'A família Agrippa anula a parte ruim.'] },
  { nome: 'Fúria de Batalha', restricao: 'Voltia (7º Estágio), Boost ou sorteio', texto: 'O corpo pede luta. A adrenalina cresce quando o combate fica sério e explode quando a morte chega perto.', efeitos: ['Em combate: +1 Acréscimo em Força, Velocidade e Poder Mágico.', 'Imune a Presença Impactante.', 'Com Ferimento III ou pior, entra em Fúria: +1 classificação em todos os atributos por 4 turnos. Depois desmaia.'] },
  { nome: 'Doença de Mana', restricao: 'Lichita (giro)', texto: 'Uma doença antiga dos Veios. O corpo suga a mana de quem está perto, sem querer, e não escolhe entre amigo e inimigo.', efeitos: ['No próprio turno, drena 20 de Mana de cada pessoa a até 1/3 do alcance da magia. Fora de combate, bem menos.', 'Drena 2 Acréscimos de Resistência por turno de quem estiver a até 1/4 do alcance.', 'Os próprios Ferimentos agravam um grau mais rápido.'] },
  { nome: 'Reencarnação Élfica', restricao: 'Giro de Linhagem, Boost, sorteios e eventos', texto: 'Uma alma élfica dorme dentro do Marcado, esperando a hora de voltar.', efeitos: ['Enquanto o elfo dorme: +1 Acréscimo em Mana, Poder Mágico e Controle.', 'Quando a Reencarnação acontece em evento: +1 nível em todos os atributos mágicos, mas o elfo controla o corpo até a alma dele sair.', 'Depois, o personagem pode virar Elfo (ver Raças).'] },
  { nome: 'Hibridismo', restricao: 'Pappitson (7º Estágio) ou sorteio', texto: 'O sangue anão antigo acorda com o ódio. O Marcado se conecta ao seu anão interior e vira outra coisa por alguns turnos.', efeitos: ['Ativado por uma emoção negativa forte e plausível, causada por outro ser.', 'Troca a magia por uma segunda, Lendária ou menor e inversa à original (Água vira Fogo, Fogo vira Plantas), por 5 turnos.', '+1 classificação em todos os atributos durante esses 5 turnos.'] },
  { nome: 'Olhos Fragmentados de Ecos', restricao: 'Sorteios e eventos', texto: 'Os olhos se partiram em facetas que enxergam os ecos do instante seguinte.', efeitos: ['Sabe a ação do alvo antes de escolher a própria reação.', 'Funciona uma vez a cada 3 turnos.', 'Ilusões e disfarces aparecem como ecos tortos: o portador sabe que há algo errado, não o quê.'] },
  { nome: 'Corpo Vazio', restricao: 'Sorteios e eventos', texto: 'Não tem mana nenhuma. Em troca, o corpo é recompensado ao extremo.', efeitos: ['Sobe uma classificação em Força, Velocidade e Resistência, e ganha +3 Acréscimos em cada uma.', 'Sentidos aguçados; nenhum sentido de mana o detecta.', 'Ferimentos curam no dobro da velocidade.', 'Nunca usa feitiço, disco, Técnica ou item que peça mana.', 'Corpo que cresce: Força, Velocidade e Resistência passam uma classificação do teto físico do Estágio.', 'Pode seguir a Classe Mago do Vazio.'] },
  { nome: 'Absorção e Emissão', restricao: 'Só em Diamond', texto: 'Um corpo refeito em cirurgia para engolir magia alheia e devolvê-la.', efeitos: ['Absorve feitiços que atingem o corpo e guarda a Mana.', 'Emite a energia como ataque do mesmo Estágio do feitiço absorvido.', 'Perde a própria magia; excesso causa Ferimento II.'] },
];

// Limites dos Milagres (Silas, 2026-11-07 e 2026-11-08), iguais aos do bot.
export const milagresRegras = [
  ['Dois por Marcado', 'No máximo dois Milagres: um da linhagem (Giro de Linhagem ou herança da família) e um do Despertar no 1º Estágio, de sorteios ou de eventos.'],
  ['Três portadores', 'Cada Milagre existe em no máximo três Marcados ao mesmo tempo. Com as vagas ocupadas, ele sai dos giros até uma vaga abrir. O /vagas mostra quem ocupa cada uma.'],
  ['Amado pela Mana: seis', 'A exceção é o Amado pela Mana, que tem seis portadores. Na Boismortier ele sai por chance no giro, não vem garantido.'],
  ['Herança ocupa vaga', 'Quem herda um Milagre da família, como a Grinberryal, também ocupa uma das três vagas. Ninguém perde o Milagre que já tem, mas ele para de sair para os outros.'],
  ['Maldição não conta', 'O Corpo Amaldiçoado da Roselei é a maldição da família: não ocupa vaga nem conta no limite de dois.'],
  ['Quem já passou do limite', 'Fichas antigas com Milagre a mais não perdem nada. A Staff vê a lista no bot e decide caso a caso.'],
];

export const tracos = [
  ['Físico Superior', '+1 Acréscimo de Força'],
  ['Agilidade Inigualável', '+1 Acréscimo de Velocidade'],
  ['Resistência Suprema', '+1 Acréscimo de Resistência'],
  ['Vigor Superior', '+0,5 de Resistência e ignora Ferimentos II'],
  ['Controle Corporal', '+0,5 em Reforço Corporal; ignora um Ferimento III por 3 turnos'],
  ['Mira Divina', 'Alcance +12%; ponto fraco dá +1 Acréscimo; teleguiados no 6º Estágio'],
  ['Sentidos Apurados', 'Um sentido alcança 35 m (visão, 50 m) e detecta furtivos'],
  ['Inteligência Avançada', 'Após 4 turnos, prevê movimentos e acha a fraqueza de um feitiço'],
  ['Presença Impactante', 'Uma vez por cena, -1 Acréscimo em oponentes por 3 turnos'],
  ['Determinação Total', 'Imune a Presença Impactante; Estudos 10% mais rápidos'],
  ['Resistência a Malefícios', '+1 de Resistência contra veneno, maldição e queimadura'],
  ['Alma Indomável', '+0,5% extra em cada treino de Controle; ao despertar, abre o Feitiço de Alma, numa das Vias ou num desenhado pelo jogador'],
  ['Ligação Natural', 'Entende criaturas; Domação com uma cena a menos, +1 no limite de vinculadas e Assimilação 2 turnos mais longa'],
];

export const classificacoes = [
  { nome: 'Comum', forca: 'Objetos frágeis', resistencia: 'Impactos do dia a dia', vel: 10 },
  { nome: 'Incomum', forca: 'Portas de madeira e móveis', resistencia: 'Golpes que feririam um humano', vel: 20 },
  { nome: 'Sobre-Humana', forca: 'Portas reforçadas e paredes simples', resistencia: 'Golpes que quebram paredes frágeis', vel: 40 },
  { nome: 'Extrema', forca: 'Paredes inteiras e pequenos pilares', resistencia: 'Golpes que derrubam paredes', vel: 70 },
  { nome: 'Colossal', forca: 'Grande parte de uma casa pequena', resistencia: 'Ataques que destroem partes de uma casa', vel: 100 },
  { nome: 'Monstruosa', forca: 'Uma casa de médio porte', resistencia: 'Ataques que destroem uma casa média', vel: 140 },
  { nome: 'Titânica', forca: 'Um prédio pequeno', resistencia: 'Ataques que derrubam um prédio', vel: 175 },
  { nome: 'Transcendental', forca: 'Vários prédios', resistencia: 'Devastação de área', vel: 200 },
];

export const manaNiveis = [100, 200, 350, 550, 800, 1100, 1450, 1850, 2200, 2500];
export const romanos = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

export const controleFaixas = [
  ['0–10%', 1], ['11–25%', 3], ['26–35%', 5], ['36–45%', 7], ['46–55%', 9],
  ['56–65%', 10], ['66–75%', 11], ['76–85%', 12], ['86–95%', 13], ['96–100%', 15],
];

export const acrescimosFaixas = [
  ['1–2', 'Vantagem muito pequena, perceptível em confrontos equilibrados'],
  ['3–4', 'Vantagem moderada sobre quem tem o mesmo atributo-base'],
  ['5–6', 'Vantagem elevada; supera claramente a mesma classificação'],
  ['7–8', 'Vantagem superior; perto do limite da classificação'],
  ['9', 'Quase na classificação seguinte'],
  ['10', 'Sobe uma classificação completa enquanto mantidos'],
];

export const ferimentos = [
  ['I', 'Leve', 'Só por Acréscimos', 'Nenhum efeito mecânico'],
  ['II', 'Moderado', '1 classificação', '-1 Acréscimo nos atributos físicos'],
  ['III', 'Grave', '2 classificações', '-1 classificação nos atributos físicos e Sangramento'],
  ['IV', 'Crítico', '3 ou mais', 'Incapacitado; morte só quando a cena permite'],
];

export const tecnicas = [
  { nome: 'Percepção de Mana', estagio: '8º', controle: '10%', texto: 'Sente presenças, feitiços e o fluxo de mana num raio de 50 m.' },
  { nome: 'Pele de Mana', estagio: '7º', controle: '20%', texto: 'Envolve o corpo em mana: +1 Acréscimo de Resistência contra magia. 10 de Mana por turno.' },
  { nome: 'Matriz Rúnica', estagio: '6º', controle: '30%', texto: 'Prepara até 5 runas com feitiços gravados, ativadas sem gastar a ação principal.' },
  { nome: 'Método de Mana', estagio: '5º', controle: '40%', texto: 'Puxa a mana do ambiente: regenera 5% por turno mesmo lançando. Em Diamond, só em Zonas de Forte Mana.' },
  { nome: 'Zona de Mana', estagio: '4º', controle: '50%', texto: 'Espalha a própria mana em 20 m e lança feitiços de qualquer ponto dela.' },
  { nome: 'Forma Mágica', estagio: '2º', controle: '70%', texto: 'Funde corpo e magia: +1 Acréscimo nos atributos da magia, e os feitiços valem como os de um Estágio acima. 50 de Mana por turno.' },
  // Novas (2026-11-27)
  { nome: 'Supressão de Mana', estagio: '8º', controle: '15%', texto: 'Esconde a própria mana de quem sente mana até você lançar um feitiço. É a versão legal do Disco Fantasma, e Percepção Profunda a vê a até 20 m.' },
  { nome: 'Fio de Mana', estagio: '7º', controle: '20%', texto: 'Liga você a um aliado a até 20 m: passa até 10% da sua Mana para ele por turno, gastando a sua ação.' },
  { nome: 'Pulso', estagio: '6º', controle: '30%', texto: 'Solta a mana de uma vez em volta do corpo: empurra quem está a até 3 m e desfaz a preparação de um feitiço. 1 vez por cena, 20 de Mana.' },
  { nome: 'Ponto de Mana', estagio: '5º', controle: '40%', texto: 'Concentra a mana num golpe ou projétil: ele atravessa a Pele de Mana e as barreiras de quem está no seu Estágio ou abaixo. 25 de Mana, 1 vez por turno.' },
  { nome: 'Leitura do Fluxo', estagio: '4º', controle: '50%', texto: 'Vê para onde a mana do alvo corre: sabe qual função de feitiço (Ataque, Defesa, Barreira...) ele vai usar no próximo turno. Contra quem tem Supressão de Mana, não funciona.' },
  { nome: 'Coração de Mana', estagio: '3º', controle: '60%', texto: '1 vez por dia, recupera 40% da Mana de uma vez, fora do turno. Depois disso não regenera Mana pelo resto da cena.' },
  { nome: 'Coroa de Mana', estagio: '1º', controle: '85%', requer: 'Forma Mágica', texto: 'O topo do Fluxo. Por 3 turnos, a Forma Mágica não paga Mana e um feitiço por turno não pode ser anulado. 1 vez por dia; no fim, Ferimento I de esgotamento.' },
  // Avançadas: partem de uma Técnica que você já domina
  { nome: 'Percepção Profunda', estagio: '6º', controle: '35%', requer: 'Percepção de Mana', avancada: true, texto: 'A Percepção vai a 150 m e atravessa paredes. Sente quem esconde a mana (Supressão de Mana, Disco Fantasma) a até 20 m e reconhece a assinatura de mana de quem já viu.' },
  { nome: 'Manto de Mana', estagio: '5º', controle: '45%', requer: 'Pele de Mana', avancada: true, texto: 'A Pele de Mana passa a valer também contra golpes físicos carregados de mana e não cai quando você leva Ferimento II. 15 de Mana por turno (em vez de 10). Não soma com a Pele.' },
  { nome: 'Matriz Expandida', estagio: '4º', controle: '55%', requer: 'Matriz Rúnica', avancada: true, texto: 'A Matriz Rúnica guarda 8 runas preparadas e ativa até 2 no mesmo turno.' },
  { nome: 'Método Profundo', estagio: '3º', controle: '65%', requer: 'Método de Mana', avancada: true, texto: 'O Método de Mana funciona em qualquer lugar de Diamond (3% por turno, mesmo lançando) e chega a 8% numa Zona de Forte Mana.' },
  { nome: 'Domínio de Zona', estagio: '2º', controle: '75%', requer: 'Zona de Mana', avancada: true, texto: 'A Zona de Mana chega a 50 m. Você escolhe quem ela afeta e sente tudo o que se move dentro dela: ninguém te pega de surpresa lá dentro.' },
];

export const magias = [
  { raridade: 'Comum', vagas: 15, chance: 45, lista: ['Fogo', 'Água', 'Terra', 'Vento', 'Relâmpago', 'Plantas', 'Névoa', 'Asas'] },
  { raridade: 'Incomum', vagas: 10, chance: 27, lista: ['Correntes', 'Gelo', 'Óleo Negro', 'Fios', 'Espelhos', 'Fumaça', 'Cristal', 'Algodão', 'Ferro', 'Recombinação', 'Globo Ocular', 'Butoh', 'Gel'] },
  { raridade: 'Rara', vagas: 7, chance: 15, lista: ['Som', 'Ilusão', 'Música', 'Pele', 'Roseiras', 'Mosquito', 'Ossos', 'Cabelo', 'Areia', 'Mercúrio', 'Aço', 'Veneno'] },
  { raridade: 'Épica', vagas: 5, chance: 9, lista: ['Feral', 'Olhos', 'Legião', 'Memória', 'Balança', 'Vórtice', 'Sangue', 'Bússola', 'Cerejeira', 'Sombras', 'Dados'] },
  { raridade: 'Lendária', vagas: 3, chance: 4, lista: ['Modificação', 'Espadas', 'Selamento', 'Pintura', 'Imitação', 'Corte', 'Barreiras', 'Fungos', 'Cadáver', 'Catalisadora', 'Permeação', 'Corpo', 'Espacial Defensiva'] },
  { raridade: 'Exclusiva', vagas: null, chance: null, lista: ['Tempo', 'Estrelas', 'Sol', 'Lua', 'Original', 'Transmutação', 'Árvore do Mundo', 'Fio Vermelho do Destino', 'Sonhos', 'Jogos', 'Almas', 'Antimagia', 'Chaves', 'Gravidade', 'Escuridão', 'Transcrição Mágica', 'Forja', 'Espacial Ofensiva', 'Comida', 'Luz', 'Ar'] },
];

export const grimorios = [
  { nome: 'Comum', iniciais: '3', ganho: '+1', max: '10', mana: '0', distancia: '10 m', obtencao: 'Giro (92%)', texto: 'O modelo tradicional: registro e manifestação da magia. Em Diamond, a capa traz um diamante.' },
  { nome: 'Lendário', iniciais: '4', ganho: '+1, e +1 no 6º, 4º e 2º', max: '14', mana: '250', distancia: '30 m', obtencao: 'Giro (8%), sorteios e eventos', texto: 'Versão raríssima, sinal de potencial excepcional. Trevo de quatro folhas em Clover; diamante puro em Diamond.' },
  { nome: 'Sem Capa', iniciais: '4', ganho: '+2', max: '20', mana: '150', distancia: '3 km', obtencao: 'Sorteios', texto: 'Folhas soltas que flutuam ao redor do usuário, sempre abertas. Não pode ser fechado.' },
  { nome: 'Demoníaco', iniciais: '4 + 4 demoníacos', ganho: 'Como o Lendário', max: '14 + 4', mana: '500 negativa', distancia: '30 m', obtencao: 'Sorteios, eventos e famílias', texto: 'Um Lendário corrompido pelo desespero. Pode abrigar um Demônio.' },
  { nome: 'Costurado', iniciais: '3', ganho: '+1', max: '10', mana: '0', distancia: '10 m', obtencao: 'Criação, sorteios e eventos', texto: 'Dois Grimórios Comuns de magias diferentes costurados em um. Duas magias e duas Funções por feitiço.' },
];

export const estagios = [
  { n: '9º', req: 'Inicial', ganhos: '2 Pontos de Trilha da criação; feitiços do 9º Estágio', teto: 'Sobre-Humana' },
  { n: '8º', req: '3 PE', ganhos: '+1 Ponto de Trilha; Percepção de Mana; feitiços sobem para o 8º', teto: 'Sobre-Humana' },
  { n: '7º', req: '7 PE · 1 Cristal Branco', ganhos: '+2 Pontos de Trilha (Grau II); Pele de Mana; Despertar de Traço', teto: 'Extrema' },
  { n: '6º', req: '12 PE · 3 Brancos · Controle 20%', ganhos: '+1 Ponto de Trilha; Matriz Rúnica; +1 Encaixe de Disco; +1 criatura; Profissão secundária', teto: 'Extrema' },
  { n: '5º', req: '17 PE · 5 Brancos', ganhos: '+2 Pontos de Trilha (Grau III); Método de Mana; Despertar de Traço', teto: 'Colossal' },
  { n: '4º', req: '23 PE · 12 Brancos · Controle 40%', ganhos: '+1 Ponto de Trilha (Grau IV); Zona de Mana; disputa de General', teto: 'Colossal' },
  { n: '3º', req: '30 PE · 4 Cristais Negros', ganhos: '+2 Pontos de Trilha (Ápice e Elos); Despertar de Traço; +1 Encaixe; +1 criatura', teto: 'Monstruosa' },
  { n: '2º', req: '37 PE · 8 Negros · Controle 60%', ganhos: '+1 Ponto de Trilha; Forma Mágica', teto: 'Monstruosa' },
  { n: '1º', req: '44 PE · 2 Cristais Dourados', ganhos: '+1 Ponto de Trilha (13 no total); Despertar: escolhe um Milagre, se houver vaga', teto: 'Titânica' },
];

// Teto de classificação física por Estágio (bot: limiteFisicoPorEstagio). Com um Ápice da trilha, o teto vira Transcendental.
export const tetoFisico = {
  texto: 'Cada Estágio tem um teto de classificação física. Treinos além do teto não sobem Força, Resistência nem Velocidade até o próximo Estágio. Quem já passou do teto mantém o que conquistou.',
  apice: 'Com um Ápice da trilha, o teto vira Transcendental.',
};

// O Estágio é o nível do feitiço (o Grau saiu em 2026-11-05).
export const nivelFeitico = [
  { n: '9º', alcance: 10, destroi: 'Móveis e portas de madeira', temp: '100 °C ou −10 °C', cura: 'Fecha um Ferimento I', custo: 20 },
  { n: '8º', alcance: 20, destroi: 'Portas reforçadas e paredes simples', temp: '250 °C ou −25 °C', cura: 'Fecha dois Ferimentos I', custo: 40 },
  { n: '7º', alcance: 35, destroi: 'Paredes inteiras e pequenos pilares', temp: '500 °C ou −50 °C', cura: 'Fecha um Ferimento II', custo: 70 },
  { n: '6º', alcance: 50, destroi: 'Abre um rombo numa casa pequena', temp: '800 °C ou −80 °C', cura: 'Ferimento II em combate', custo: 110 },
  { n: '5º', alcance: 80, destroi: 'Grande parte de uma casa pequena', temp: '1.200 °C ou −120 °C', cura: 'Ferimento III fora de combate', custo: 160 },
  { n: '4º', alcance: 120, destroi: 'Uma casa de médio porte', temp: '1.800 °C ou −160 °C', cura: 'Ferimento III em combate', custo: 220 },
  { n: '3º', alcance: 200, destroi: 'Um casarão ou a muralha de uma vila', temp: '2.500 °C ou −200 °C', cura: 'Para o Sangramento e cura sequelas leves', custo: 290 },
  { n: '2º', alcance: 350, destroi: 'Um prédio pequeno', temp: '3.500 °C ou −240 °C', cura: 'Tira do Ferimento IV', custo: 400 },
  { n: '1º', alcance: 500, destroi: 'Um prédio grande ou uma torre de castelo', temp: '5.000 °C ou −270 °C', cura: 'Devolve um membro perdido', custo: 500 },
];
export const nivelAcima = { n: 'Transcendental', destroi: 'Vários prédios', texto: 'Acima do 1º Estágio. Só se alcança com Acréscimos, Forma Mágica ou Milagre.' };

export const nivelRegras = [
  ['Tudo sobe junto', 'Todo feitiço do mago sobe sozinho a cada Estágio: alcance, destruição, temperatura e cura. O custo sobe junto.'],
  ['Alcance', 'Até onde a magia chega depois de sair, como um disparo. Não é até onde o mago consegue conjurar.'],
  ['O que destrói', 'O que o feitiço derruba no mundo real, no mesmo estilo das classificações de Força. A mesma linha vale para defesa: uma muralha do 5º Estágio aguenta o que um feitiço do 5º derruba.'],
  ['Choque entre feitiços', 'Vence o feitiço do Estágio mais alto. Se os Estágios empatam, vencem os Acréscimos.'],
  ['Lançar mais fraco', 'O mago pode lançar como se estivesse em qualquer Estágio por onde já passou, e paga o custo daquele Estágio.'],
  ['Poder Mágico', 'Cada Acréscimo empurra o feitiço para a linha do Estágio seguinte. Com +10, ele vale como o do Estágio seguinte em alcance, destruição, temperatura e cura, e o custo continua o do seu Estágio. O Poder Mágico dá até 6; os outros vêm de Afinidade, Classe, Milagres e Traços.'],
  ['Custo', 'Cerca de 20% da reserva que um mago costuma ter naquele Estágio: uns 5 feitiços cheios. Descontos de Controle, Maestria e Classe se somam até 50%. Sustentados pagam de novo a cada 3 turnos.'],
];

// O que cada Estágio destrava, juntando todas as páginas.
export const destravaEstagio = [
  { n: '9º', itens: [['Classes', '2 Pontos de Trilha (criação)'], ['Grimório', 'Feitiços iniciais do Grimório'], ['Mana', 'Respiração de Mana e Corpo Seco'], ['Discos', '2 Encaixes'], ['Criaturas', '1 criatura vinculada; doma Rank F e E'], ['Missões', 'Ranks F e E']] },
  { n: '8º', itens: [['Classes', '+1 Ponto de Trilha'], ['Mana', 'Percepção de Mana, Leitura Rúnica, Supressão de Mana e Faro de Besta'], ['Criaturas', 'Doma Rank D'], ['Missões', 'Ranks E e D']] },
  { n: '7º', itens: [['Classes', '+2 Pontos de Trilha; abre o Grau II'], ['Mana', 'Pele de Mana, Fio de Mana e Sede de Cristal'], ['Traços', 'Despertar de Traço'], ['Missões', 'Rank D']] },
  { n: '6º', itens: [['Classes', '+1 Ponto de Trilha'], ['Mana', 'Matriz Rúnica, Runa Condicional, Eco de Veio, Passo Cintilante, Pulso, Olho de Lapidário e Percepção Profunda'], ['Milagres', 'Requisito do Feitiço de Alma'], ['Discos', '+1 Encaixe'], ['Criaturas', '+1 vinculada; doma Rank C; Assimilação Parcial'], ['Profissões', 'Profissão secundária; pode virar Mestre'], ['Carreiras', 'Tenente Brilhante ou Lapidador'], ['Missões', 'Rank C']] },
  { n: '5º', itens: [['Classes', '+2 Pontos de Trilha; abre o Grau III'], ['Mana', 'Método de Mana, Couraça de Pó, Inscrição, Runa em Cadeia, Ponto de Mana, Manto de Mana, Runa de Disco e Ritmo de Caça'], ['Traços', 'Despertar de Traço'], ['Criaturas', 'Doma Rank B'], ['Missões', 'Rank B']] },
  { n: '4º', itens: [['Classes', '+1 Ponto de Trilha; abre o Grau IV'], ['Mana', 'Zona de Mana, Selo Rúnico, Voto de Cristal, Leitura do Fluxo, Matriz Expandida, Eco Profundo e Rastro Cintilante'], ['Carreiras', 'General Brilhante ou Quilate, se houver posto'], ['Missões', 'Rank B']] },
  { n: '3º', itens: [['Classes', '+2 Pontos de Trilha; abre o Ápice e os Elos'], ['Mana', 'Coração de Mana, Método Profundo, Sangue Cristalino, Couraça de Cristal e Círculo Rúnico'], ['Traços', 'Despertar de Traço'], ['Discos', '+1 Encaixe'], ['Criaturas', '+1 vinculada; doma Rank A; Assimilação Total'], ['Missões', 'Rank A']] },
  { n: '2º', itens: [['Classes', '+1 Ponto de Trilha'], ['Mana', 'Forma Mágica e Domínio de Zona'], ['Missões', 'Rank A']] },
  { n: '1º', itens: [['Classes', '+1 Ponto de Trilha (13 no total)'], ['Mana', 'Coroa de Mana'], ['Milagres', 'Despertar: o segundo Milagre, se ainda não tiver um do Despertar e houver vaga'], ['Missões', 'Rank S']] },
];

export const treinos = [
  { tipo: 'Físico', sobe: 'Força, Resistência ou Velocidade', duracao: '2 horas', limite: '2 por ciclo', acao: '500 caracteres' },
  { tipo: 'Mágico', sobe: 'Mana ou Poder Mágico', duracao: '1 hora', limite: '2 por ciclo', acao: '400 caracteres' },
  { tipo: 'Controle', sobe: '+1% (+2% em Forte Mana, +3% nas Câmaras de Mana; não funciona em Mana Morta)', duracao: '1 hora', limite: '1 por ciclo', acao: '600 caracteres' },
  { tipo: 'Técnica', sobe: 'Uma Técnica de Mana', duracao: '1 hora', limite: '1 por ciclo', acao: '800 caracteres' },
];

export const conhecimentos = {
  comuns: [
    ['Esgrima', '+1 Acréscimo em Força, Velocidade ou Resistência usando lâmina', 2],
    ['Arquearia', '+1 Acréscimo em Força, Velocidade ou Resistência com arma de disparo', 2],
    ['Combate', '+1 Acréscimo em Força, Velocidade ou Resistência desarmado', 2],
    ['Corporal', '+1 Treino Físico por ciclo (conta como 2); Função Reforço; ciclo de 23 h', 4],
    ['Magia', '+1 Treino Mágico por ciclo (conta como 2); +1% em Controle; Função Barreira', 4],
    ['Medicinal', 'Função Restauração; trata Ferimentos I e II; curas 1 turno mais rápidas', 3],
    ['Debilitação', 'Função Enfraquecimento; debilitações +1 turno', 3],
    ['Conjuração', 'Até 3 conjurados; Função Comunicação', 4],
    ['Produção', 'Sistema de Criação; produções 20% mais rápidas', 4],
    ['Herbalístico', 'Poções; +0,2 Acréscimo e +1 turno por poção', 4],
    ['Oratória', 'Lábia, detecção de mentiras e retórica', 3],
    ['Científico', 'Criações científicas; costura Grimórios', '5 · Grande Arquivo'],
  ],
  incomuns: [
    ['Artes Obscuras', 'Mana Negativa do Submundo; +1 Acréscimo em Feitiços Obscuros'],
    ['Esgrima Avançada', '+1 em Força, Velocidade e Resistência com lâmina; +0,5 de Velocidade no golpe'],
    ['Balística', '+1 em Força, Velocidade e Resistência com disparo; +0,5 de Velocidade preparado'],
    ['Arcanologia', '+2 Treinos Mágicos (contam 4); +2% em Controle; +1 nos feitiços; ciclo de 20 h'],
    ['Medicina Avançada', 'Trata Ferimentos III; curas 3 turnos mais rápidas; diagnóstico'],
    ['Debilitação Avançada', 'Debilitações +2 turnos e +1 Acréscimo; combina efeitos'],
    ['Alta Conjuração', 'Até 10 conjurados, cada um com +1 Acréscimo'],
    ['Engenharia', 'Máquinas e estruturas; produção 50% mais rápida; Criação 20% mais barata'],
    ['Botânica Arcana', 'Poções com plantas mágicas; +0,3 Acréscimo e +3 turnos por poção'],
    ['Fisiologia', '+2 Treinos Físicos (contam 4); Reforço com +1 Acréscimo; ciclo de 20 h'],
    ['Estratégia Marcial', 'Analisa estilos; +1 Acréscimo distribuído com plano; adapta-se em 3 turnos'],
    ['Retórica', 'Distingue verdade e mentira; convence NPCs; tutorias de graça'],
    ['Ciências Aplicadas', 'Criações especializadas; experimentos 50% mais rápidos (sorteios e eventos)'],
    ['Maldição', 'Função Maldição com +1 Acréscimo (sorteios e eventos)'],
    ['Cirurgia Arcana', 'Trata Ferimentos IV, corrige Sequelas e implanta próteses (só no Lapidário)'],
    ['Armadilha', 'Função Armadilha com +1 Acréscimo (sorteios e eventos)'],
    ['Anti-Maldição', 'Função Anti-Maldição com +1; +1 de Resistência contra maldições (sorteios e eventos)'],
  ],
  perdidos: [
    ['Artes Demoníacas', 'Pactos e invocações de Demônios; inclui Artes Obscuras'],
    ['Ressurreição', 'Função Ressurreição'],
    ['Selamento', 'Funções Selamento e Restrição; Restrição 20% mais barata'],
  ],
};

export const capsulas = [
  ['Aleatória', '80% Comum, 20% Incomum; pode repetir', '300 Yuls'],
  ['Direcionada Comum', 'O Conhecimento Comum escolhido', '1.500 Yuls'],
  ['Direcionada Incomum', 'O Incomum escolhido', '5.000 Yuls'],
  ['Perdida', 'Um Conhecimento Perdido, sob encomenda', '30.000+ Yuls'],
];

export const ranks = [
  { r: 'F', perigo: 'Baixíssimo', estagio: '9º', grupo: '1–4', meritos: 1, yuls: 100, cristais: '—' },
  { r: 'E', perigo: 'Baixo', estagio: '9º–8º', grupo: '1–4', meritos: 2, yuls: 250, cristais: '—' },
  { r: 'D', perigo: 'Real', estagio: '8º–7º', grupo: '2–4', meritos: 3, yuls: 500, cristais: '—' },
  { r: 'C', perigo: 'Moderado', estagio: '6º', grupo: '2–5', meritos: 5, yuls: 1000, cristais: '1 Branco' },
  { r: 'B', perigo: 'Alto', estagio: '5º–4º', grupo: '3–5', meritos: 8, yuls: 2500, cristais: '2 Brancos' },
  { r: 'A', perigo: 'Extremo', estagio: '3º–2º', grupo: '3–6', meritos: 12, yuls: 6000, cristais: '1 Negro' },
  { r: 'S', perigo: 'Mundial', estagio: '1º+', grupo: '4–8', meritos: 20, yuls: 15000, cristais: '1 Dourado' },
];

// ——— Textos e regras que as páginas usam (seções 2, 9, 10, 11, 12, 14, 15 e 16 do Cânone) ———

export const segundaVida = {
  titulo: 'A Segunda Vida',
  texto: 'Ninguém sabe por que certas almas voltam, nem por que todas voltam em Diamond. Toda alma que volta traz no corpo uma Marca, um sinal que a mana de Diamond reconhece, e por isso os renascidos são chamados de Marcados. Um Marcado lembra fragmentos da vida anterior: um nome de família, uma magia, um juramento. O resto ele precisa descobrir.',
};

export const primeirosPassos = [
  ['Entre no servidor', 'Leia as regras de RP e apresente-se.'],
  ['Use /criar-personagem', 'O bot gera três modelos com Raça, Família e Classe de Mago definidas. Você gira Magias, Conhecimentos e Grimório e distribui os resultados entre os três. No fim, escolhe um.'],
  ['Na câmara de criação', 'O /criar-personagem abre um canal só seu (a Staff também vê). Um passo por vez: os Três Destinos, o nome, idade, gênero e epíteto (esses três dá para pular), a imagem e a revisão. Você responde escrevendo no canal. Ao enviar, o canal fecha e a ficha vai para o Conselho Mágico; se pedirem ajustes, ele abre de novo.'],
  ['A história fica para depois', 'A vida passada e o renascimento vão para a aba Pessoal da /ficha, onde a Staff também registra os Impactos de Eventos. Mudar nome, imagem ou história depois: Pedir alteração, na mesma aba.'],
  ['Receba a ficha', 'O bot gera a ficha em imagem com /ficha.'],
  ['Comece em Diamond', 'Almas da Realeza renascem na Coroa, da Nobreza no Lapidário e da Plebe nos Veios.'],
  ['Escolha um caminho', 'Treine, estude no Grande Arquivo, faça Missões de Rank F e prepare-se para o Exame da Forja, ou desça ao Fosso e ao Veio Negro.'],
];

export const cristais = [
  { nome: 'Cristal Branco', raridade: 'Raro', uso: '7º ao 4º Estágio', texto: 'Brota nas últimas jazidas. Move a economia legal do reino.' },
  { nome: 'Cristal Negro', raridade: 'Raríssimo', uso: '3º e 2º Estágio', texto: 'Formado onde a mana morreu. Vale mais que uma vida nos Veios.' },
  { nome: 'Cristal Dourado', raridade: 'Lenda', uso: '1º Estágio', texto: 'Ninguém vivo admite ter visto um. Todos os reis o procuram.' },
];

export const atributos = [
  { nome: 'Força', grupo: 'Físico', escala: 'Classificação', texto: 'O que o personagem destrói.' },
  { nome: 'Resistência', grupo: 'Físico', escala: 'Classificação', texto: 'O que o personagem aguenta.' },
  { nome: 'Velocidade', grupo: 'Físico', escala: 'Classificação', texto: 'Quem age primeiro e se a esquiva funciona.' },
  { nome: 'Poder Mágico', grupo: 'Mágico', escala: 'I a VI', texto: 'Amplifica o atributo que a magia usa: o nível é o número de Acréscimos.' },
  { nome: 'Mana', grupo: 'Mágico', escala: 'I a X', texto: 'A reserva de energia mágica.' },
  { nome: 'Controle Mágico', grupo: 'Mágico', escala: '0 a 100%', texto: 'A precisão no uso da mana. Reduz o custo e libera Estágios e Técnicas.' },
];

export const confronto = [
  ['Classificação', 'A classificação efetiva do atributo de ataque contra o de defesa: Força contra Resistência, Velocidade contra Velocidade.'],
  ['Acréscimos', 'Se as classificações empatam, vencem os Acréscimos restantes de cada lado.'],
  ['Circunstâncias', 'Surpresa, terreno, região atingida, Conhecimentos aplicáveis e a qualidade da ação escrita.'],
  ['Empate total', 'Os dois efeitos se anulam, ou o narrador decide pela coerência da cena.'],
];

export const turno = [
  ['Ação principal', 'Atacar, lançar um feitiço ou usar uma Técnica.'],
  ['Movimento', 'Deslocar-se, reposicionar-se, abrir distância.'],
  ['Reação', 'Defender ou esquivar.'],
];

export const manaRegras = [
  { nome: 'Reserva', texto: 'A reserva máxima vem do nível de Mana. Grimórios Lendários, Sem Capa e Demoníacos guardam Mana extra nas páginas, que o personagem usa como se fosse sua.' },
  { nome: 'Custo', texto: 'O custo depende do Estágio em que o feitiço é lançado (ver Estágios). O desconto do Controle Mágico e os outros descontos se somam, até um máximo de 50%. Feitiços sustentados pagam de novo a cada 3 turnos.' },
  { nome: 'Regeneração', texto: '10% da reserva por hora real fora de combate; 5% por turno de Concentração em combate; o dobro em Zona de Forte Mana, e nada em Mana Morta. Uma noite inteira de descanso recupera tudo.' },
  { nome: 'Esgotamento', texto: 'Com Mana zero vem a Exaustão Mágica: -1 classificação em todos os atributos físicos até recuperar 25%. Dá para forçar um último feitiço com Mana Vital, ao preço de um Ferimento III.' },
  { nome: 'Afinidade', texto: 'Cada personagem tem uma magia, e todos os feitiços pertencem a ela. Quando o ambiente favorece a magia (água perto de um rio, cristal numa mina), os feitiços recebem +1 Acréscimo.' },
];


export const tiposFeitico = [
  ['Externalizado', 'A magia sai do corpo e age no mundo. Recebe 100% dos Acréscimos do Poder Mágico.'],
  ['Reforço Corporal', 'A magia envolve o próprio corpo. Recebe 50%, arredondado para baixo.'],
  ['Criação', 'Produz objetos, estruturas ou armas.'],
  ['Conjuração', 'Produz seres que agem sozinhos. Exige Conhecimento em Conjuração.'],
];

export const funcoes = {
  basicas: ['Ataque', 'Defesa', 'Criação', 'Mobilidade'],
  avancadas: ['Barreira', 'Reforço', 'Restauração', 'Enfraquecimento', 'Comunicação', 'Armadilha', 'Maldição', 'Anti-Maldição'],
  perdidas: ['Selamento', 'Restrição', 'Ressurreição'],
};


// Funções Mágicas por extenso (pedido de jogador no fórum, 2026-11-27): o que cada uma faz, os números base, os limites
// e o que dá para fazer SEM ela. Conhecimento libera a Função (bot: functions/canon/magia.ts FUNCOES) e soma por cima
// destes números. Regras gerais que valem para todas: nivelRegras (Choque entre feitiços, O que destrói, Custo).
export const funcoesRegras = [
  ['Nível', 'O nível de um feitiço é o Estágio em que ele é lançado. Com +10 Acréscimos, vale como o Estágio seguinte.'],
  ['Choque', 'Quando duas Funções se encontram (Ataque contra Defesa, Restrição contra quem tenta escapar), vence o nível mais alto. Empatou, vencem os Acréscimos.'],
  ['Turno', 'Durações em turnos contam a partir do turno em que o feitiço acerta. "Sustentado" paga a Mana de novo a cada 3 turnos e acaba quando o Grimório fecha ou a cena termina.'],
  ['Uma por feitiço', 'Cada feitiço tem uma Função. Só o Grimório Costurado põe duas no mesmo feitiço.'],
];

export const funcoesDetalhe = [
  {
    nome: 'Ataque', grupo: 'basica', libera: 'Todos têm',
    faz: 'Fere e destrói: disparo, corte, explosão, golpe carregado de magia.',
    numeros: ['Força pela linha "O que destrói" do Estágio e alcance do Estágio (9º: 10 m; 5º: 80 m; 1º: 500 m).', 'Instantâneo, ou sustentado (uma lâmina que fica na mão, uma chuva que continua).', 'Externalizado recebe todos os Acréscimos do Poder Mágico; Reforço Corporal, metade.'],
    limites: ['Só fere e destrói. Empurrar, queimar o chão ou derrubar uma parede entram na narração; tirar Acréscimo, prender ou curar, não.', 'Contra uma Defesa ou Barreira, vale o Choque.'],
    sem: 'Todo Marcado tem. É a Função que as outras não substituem: nenhuma outra causa Ferimento acima de I.',
  },
  {
    nome: 'Defesa', grupo: 'basica', libera: 'Todos têm',
    faz: 'Bloqueia, desvia ou apara o que vem em você: escudo na mão, parede curta, couraça para um golpe.',
    numeros: ['Aguenta o que um feitiço do mesmo Estágio derruba (uma muralha do 5º segura um ataque do 5º).', 'Dura 1 turno, ou sustentada.', 'Pode ser lançada como reação ao golpe.'],
    limites: ['Cobre só você e o que está colado em você.', 'Um golpe de nível acima atravessa.'],
    sem: 'Todo Marcado tem. Para proteger outra pessoa, uma área ou deixar a proteção de pé, é preciso Barreira.',
  },
  {
    nome: 'Criação', grupo: 'basica', libera: 'Todos têm',
    faz: 'Produz objetos, estruturas e armas: ponte, gaiola, espada, escada.',
    numeros: ['O que é criado aguenta o que um feitiço do mesmo Estágio derruba.', 'Dura até o fim da cena, até o Grimório fechar ou até ficar mais longe que a distância do Grimório.'],
    limites: ['Arma criada usa os Acréscimos do feitiço, não ganha os seus.', 'Não cria seres que agem sozinhos: isso é o Tipo Conjuração, com o Conhecimento.', 'Não cria remédio que cura nem veneno que enfraquece: precisa de Restauração ou Enfraquecimento.'],
    sem: 'Todo Marcado tem.',
  },
  {
    nome: 'Mobilidade', grupo: 'basica', libera: 'Todos têm',
    faz: 'Desloca você: voo, salto, impulso, deslize, passo curto pelo espaço (este só em magias espaciais).',
    numeros: ['Em combate, até o alcance do Estágio num turno.', 'Fora de combate, voo e portal mudam o tempo do /viajar: Voo mágico 10 min por trecho (10% da Mana), Portal 2 min (20%).'],
    limites: ['Leva você e o que você carrega no colo. Arrastar alguém que não quer é Restrição.', 'Não atravessa Barreira nem Selamento.'],
    sem: 'Todo Marcado tem. Sem magia de voo ou portal, o /viajar vai a pé, montado ou de trilho.',
  },
  {
    nome: 'Barreira', grupo: 'avancada', libera: 'Conhecimento em Magia ou Arcanologia',
    faz: 'Proteção que fica de pé e cobre outras pessoas: domo, muralha, escudo posto num aliado.',
    numeros: ['Cobre uma área de raio até metade do alcance do Estágio (9º: 5 m; 5º: 40 m; 1º: 250 m), ou um aliado à vista.', 'Sustentada: paga a Mana de novo a cada 3 turnos.', 'Segura tudo do mesmo nível ou abaixo; um golpe de nível acima quebra a Barreira.'],
    limites: ['Uma Barreira sua de pé por vez.', 'Parada: quem a lançou pode andar, a Barreira não vai junto.'],
    sem: 'Só Defesa: protege você mesmo, por 1 turno. Aliado e área ficam descobertos.',
    conhecimento: [['Magia', 'libera'], ['Arcanologia', 'libera e +1 Acréscimo nos feitiços']],
  },
  {
    nome: 'Reforço', grupo: 'avancada', libera: 'Conhecimento Corporal ou Fisiologia',
    faz: 'Fortalece: um atributo físico (Força, Resistência ou Velocidade) ganha os Acréscimos do feitiço.',
    numeros: ['O bônus é o Acréscimo do feitiço, num físico à escolha, e dura a cena. Aparece na /acrescimos.', 'Feitiço Externalizado com Reforço passa 100%; Tipo Reforço Corporal passa metade, arredondada para baixo (100% com Corpo de Guerra).', 'Teto de 10 Acréscimos por atributo, somando tudo.'],
    limites: ['Lançar o mesmo feitiço de novo renova a duração; feitiços diferentes somam, até o teto.', 'Reforçar um aliado ou um objeto vale na cena, com o mesmo valor.'],
    sem: 'Só o Tipo Reforço Corporal envolve o seu próprio corpo, com metade dos Acréscimos. Sem a Função, não dá para reforçar ninguém além de você nem passar os 100%.',
    conhecimento: [['Corporal', 'libera'], ['Fisiologia', 'libera e +1 Acréscimo no Reforço']],
  },
  {
    nome: 'Restauração', grupo: 'avancada', libera: 'Conhecimento Medicinal ou Medicina Avançada',
    faz: 'Cura Ferimentos com magia.',
    numeros: ['Cada Estágio cura o que a linha "Cura" diz: 9º fecha um Ferimento I; 6º trata Ferimento II em combate; 4º trata III em combate; 1º devolve um membro.', 'Tempo: Ferimento I em 1 turno, II em 3, III em 5. Mínimo 1 turno.', 'Custa a Mana do Estágio usado.'],
    limites: ['Não devolve Mana, não tira Maldição e não traz ninguém da morte.', 'Quem foi atingido por Toque Seco não recebe cura por feitiço até o fim da cena.'],
    sem: 'Sem a Função, magia não cura (a família Valerian é a exceção). Sobra estabilizar com kit médico, que só segura o agravamento por 1 cena, ou tratar I e II pelo Conhecimento Medicinal, sem magia.',
    conhecimento: [['Medicinal', 'libera; cura 1 turno mais rápido'], ['Medicina Avançada', 'libera; trata III; cura 3 turnos mais rápido'], ['Mãos Restauradoras (Curandeiro)', '20% mais barata; 1 turno mais rápido']],
  },
  {
    nome: 'Enfraquecimento', grupo: 'avancada', libera: 'Conhecimento em Debilitação ou Debilitação Avançada',
    faz: 'Debilita: o alvo perde Acréscimos num atributo (físico ou Poder Mágico), ou fica lento, cego, surdo ou tonto.',
    numeros: ['Base: -1 Acréscimo num atributo, ou um estado, por 2 turnos.', 'Mínimo 1 turno, máximo 2 turnos sem Conhecimento.', 'Alvo de Estágio acima: 1 turno a menos para cada Estágio de diferença (nunca menos de 1).', 'Estado vale como -1 Acréscimo: lento tira de Velocidade; cego e tonto, da reação.'],
    limites: ['O mesmo efeito não acumula no mesmo alvo: lançar de novo renova a duração.', 'Ninguém perde mais de 3 Acréscimos no mesmo atributo por Enfraquecimento, somando todas as fontes.', 'Não causa Ferimento acima de I.'],
    sem: 'O feitiço só fere. Tirar Acréscimo de alguém sem a Função só com Técnica ou trilha (Toque Debilitante, Presença Impactante) ou causando Ferimento.',
    conhecimento: [['Debilitação', 'libera; +1 turno (base 3, máximo 3)'], ['Debilitação Avançada', 'libera; +2 turnos e +1 Acréscimo (base 4 turnos, -2); junta dois efeitos no mesmo feitiço. Substitui a Comum']],
  },
  {
    nome: 'Comunicação', grupo: 'avancada', libera: 'Conhecimento em Conjuração ou Alta Conjuração',
    faz: 'Liga mentes: mensagem de mente a mente, ver e ouvir pelos olhos de um conjurado, manter o grupo em contato.',
    numeros: ['Liga até 4 pessoas (o tamanho de um grupo de missão).', 'Alcance do Estágio. Um conjurado mensageiro leva o recado a qualquer lugar da mesma região.', 'Sustentada, até o fim da cena.'],
    limites: ['Só passa o que a pessoa manda: não lê pensamento nem memória.', 'Quem não aceita a ligação não recebe.'],
    sem: 'Falar em voz alta e mandar alguém. Os conjurados não levam recado nem mostram o que veem.',
    conhecimento: [['Conjuração', 'libera; até 3 conjurados'], ['Alta Conjuração', 'libera; até 10 conjurados, cada um com +1 Acréscimo']],
  },
  {
    nome: 'Armadilha', grupo: 'avancada', libera: 'Conhecimento em Armadilha (sorteios e eventos)',
    faz: 'Deixa um feitiço armado num lugar, que dispara sozinho quando a condição escrita acontece: pisar, tocar, cruzar uma linha.',
    numeros: ['Armar gasta o turno e a Mana do feitiço; disparar não gasta ação.', 'Até 3 armadas por vez, até o fim da cena.', '+1 Acréscimo no disparo, pelo Conhecimento.'],
    limites: ['Quem tem Controle Mágico maior que o seu sente a mana da armadilha.', 'O disparo usa a Função escrita no feitiço (só Grimório Costurado junta Armadilha com outra).'],
    sem: 'O feitiço age na hora em que é lançado. Para algo que fica gravado por dias, só as runas da Matriz Rúnica (Inscrição dura 1 semana).',
    conhecimento: [['Armadilha', 'libera; +1 Acréscimo'], ['Ideale', 'família: +4 espaços no Grimório só para Armadilha']],
  },
  {
    nome: 'Maldição', grupo: 'avancada', libera: 'Conhecimento em Maldição (sorteios e eventos)',
    faz: 'Um efeito que gruda no alvo e passa da cena: um Acréscimo a menos, uma proibição (não consegue mentir, não consegue tocar no Grimório), uma marca que denuncia onde ele está.',
    numeros: ['Pega ao tocar ou acertar o alvo.', 'Dura 3 cenas ou até cumprir a condição escrita, o que vier antes.', 'Tira no máximo 1 Acréscimo, ou impõe uma proibição.', '+1 Acréscimo, pelo Conhecimento.'],
    limites: ['Uma Maldição sua por alvo.', 'Alvo de Estágio acima: dura 1 cena.', 'Não mata nem causa Ferimento.', 'Anti-Maldição desfaz.'],
    sem: 'Todo efeito acaba junto com o feitiço ou a cena.',
    conhecimento: [['Maldição', 'libera; +1 Acréscimo'], ['Agrippa e Enoteca', 'famílias que já nascem com o Conhecimento']],
  },
  {
    nome: 'Anti-Maldição', grupo: 'avancada', libera: 'Conhecimento em Anti-Maldição (sorteios e eventos)',
    faz: 'Desfaz Maldições e protege contra elas. Não é a magia Antimagia: é uma Função que qualquer magia pode ter.',
    numeros: ['Desfaz a Maldição de nível igual ou menor que o do feitiço.', 'Contra Maldição de nível acima, corta 1 cena da duração.', 'Como proteção: sustentada, a próxima Maldição de nível igual ou menor não pega.'],
    limites: ['Não mexe em Selamento nem em Restrição: essas são Perdidas e pedem o Conhecimento em Selamento.', 'Não cura Ferimento.'],
    sem: 'A Maldição fica até a condição ou o prazo acabar.',
    conhecimento: [['Anti-Maldição', 'libera; +1 Acréscimo e +1 de Resistência contra Maldições']],
  },
  {
    nome: 'Selamento', grupo: 'perdida', libera: 'Conhecimento Perdido em Selamento',
    faz: 'Tranca algo num selo: um feitiço, um objeto, uma porta, uma criatura, uma parte do corpo.',
    numeros: ['Fica até alguém quebrar ou até quem selou soltar. Não depende da cena.', 'Sela feitiço, objeto ou lugar do mesmo nível ou abaixo.', 'Ser vivo só se estiver preso (Restrição) ou com Ferimento III ou pior.', 'Quebrar o selo pede um Ataque de nível acima.'],
    limites: ['Até 3 selos seus de pé por vez.'],
    sem: 'Nada fica preso depois da cena. Criação faz uma gaiola, mas ela some e pode ser quebrada no mesmo nível.',
    conhecimento: [['Selamento', 'libera Selamento e Restrição'], ['Swallowtail', 'família: Selamento sem requisito']],
  },
  {
    nome: 'Restrição', grupo: 'perdida', libera: 'Conhecimento Perdido em Selamento',
    faz: 'Impede o alvo de fazer uma coisa: se mover, lançar feitiço ou abrir o Grimório.',
    numeros: ['Alvo de nível abaixo: até 3 turnos. Mesmo nível: 1 turno. Acima: não pega.', 'O alvo pode tentar escapar a cada turno: vale o Choque, com a Força dele contra o feitiço.', 'Com o Conhecimento em Selamento, custa 20% menos.'],
    limites: ['Uma coisa proibida por feitiço.', 'Anti-Maldição não desfaz.'],
    sem: 'Segurar alguém só na força ou com uma corrente de Criação, que ele quebra se tiver nível para isso.',
    conhecimento: [['Selamento', 'libera; Restrição 20% mais barata']],
  },
  {
    nome: 'Ressurreição', grupo: 'perdida', libera: 'Conhecimento Perdido em Ressurreição',
    faz: 'Traz um morto de volta.',
    numeros: ['Só em evento, com a Staff.', 'O corpo precisa estar inteiro e a morte ter sido na mesma cena.', 'Gasta toda a Mana de quem lança. Quem volta acorda com Ferimento III e uma Sequela.'],
    limites: ['Uma vez por alma.'],
    sem: 'Morte é morte. Antes dela, só Voto de Vida (Curandeiro) tira alguém do Ferimento IV.',
    conhecimento: [['Ressurreição', 'libera']],
  },
];

export const maestria = [['0', 'Feitiço recém-criado'], ['1', 'Custa 10% menos Mana'], ['2', '+1 Acréscimo'], ['3', 'Lançado sem encantamento e mais 10% de desconto']];

export const treinosFisicos = [['Incomum', 3], ['Sobre-Humana', 6], ['Extrema', 9], ['Colossal', 12], ['Monstruosa', 15], ['Titânica', 18], ['Transcendental', 27]];
export const treinosMana = [3, 6, 9, 12, 15, 18, 21, 24, 27]; // níveis II a X
export const treinosPoder = [9, 18, 27, 36, 45]; // níveis II a VI

export const pontosEstagio = [
  ['1 PE', 'por classificação física subida'],
  ['1 PE', 'por nível de Mana subido'],
  ['2 PE', 'por nível de Poder Mágico subido'],
  ['1 PE', 'a cada 10% de Controle Mágico ganho'],
];

export const bibliotecas = [
  { nome: 'Biblioteca dos Veios', onde: 'Os Veios', ensina: 'Esgrima, Arquearia, Combate e Herbalístico' },
  { nome: 'Academias do Lapidário', onde: 'O Lapidário', ensina: 'Todos os Conhecimentos Comuns, menos o Científico' },
  { nome: 'Grande Arquivo de Valcristal', onde: 'A Coroa', ensina: 'Todos os Conhecimentos Comuns, inclusive o Científico' },
];

export const generais = {
  texto: 'A força militar de elite de Diamond nasce de experimentos. Crianças e jovens passam por procedimentos, treinos e condições extremas; muitos não sobrevivem, e os que sobrevivem são educados para obedecer, combater e eliminar. Os Marcados que se apresentam ao Exame da Forja passam por uma versão abreviada desse processo.',
  cultura: 'Força, obediência e opressão. A posição na hierarquia depende de quem a ocupa e pode ser tomada em desafio. Uma ordem direta do Rei não pode ser recusada por ninguém.',
  exame: 'Seleção anual na Coroa. Quem passa entra como Recruta Brilhante. As regras de cada edição são publicadas pelo bot.',
  patentes: [
    ['I', 'Recruta Brilhante', 'Aprovação no Exame da Forja'],
    ['II', 'Tenente Brilhante', '30 Méritos e 6º Estágio'],
    ['III', 'General Brilhante', '4º Estágio e um posto vago, por indicação do Rei ou vitória em desafio. Há 7 postos'],
  ],
  vaga: 'Quando um posto de General fica vago, quem se considera apto pode reivindicá-lo. Com um só candidato, ele luta pelo posto; com vários, há uma disputa eliminatória. Um General também pode perder o posto para quem o derrotar.',
  tropas: [
    { nome: 'Tropas de Reconhecimento', funcao: 'Reconhecimento e inteligência militar', atuacao: 'Territórios externos e áreas estratégicas', comando: 'Oficiais de Diamond' },
    { nome: 'Tropas de Abate', funcao: 'Eliminação de alvos prioritários', atuacao: 'Operações de alto risco', comando: 'Oficiais de Diamond' },
    { nome: 'Tropas de Conquista', funcao: 'Conquista e ocupação territorial', atuacao: 'Invasões, cercos e guerras', comando: 'Generais Brilhantes' },
  ],
};

export const veioNegro = {
  texto: 'O sindicato que controla o Fosso: contrabando de Cristais, Cápsulas de Conhecimento, roubo de pesquisas e fuga de cobaias. Para o Veio Negro, Diamond já está morto, e quem sobrevive é quem lucra com o cadáver.',
  moeda: 'Antiméritos (Estrelas Negras)',
  patentes: [
    ['I', 'Pedra Bruta', 'Indicação de um membro e um trabalho de teste'],
    ['II', 'Lapidador', '30 Antiméritos e 6º Estágio'],
    ['III', 'Quilate', '4º Estágio e um posto vago, por indicação ou desafio. Há 3 postos'],
  ],
};

export const missaoFluxo = [
  ['Quadro', 'O bot publica as missões do dia por Rank, separadas para Generais Brilhantes e Veio Negro. O quadro vira à meia-noite.', '/missão quadro'],
  ['Solicitação', 'O jogador pega uma missão do quadro ou pede uma personalizada. A Staff aprova no fórum de pedidos e define os objetivos.', '/missão solicitar'],
  ['Narração', 'A missão aprovada ganha um post no fórum de missões, onde o narrador conduz o RP. Suas missões ativas e o limite de 24 h ficam no bot.', '/missão minhas'],
  ['Conclusão', 'O narrador registra o resultado, o bot entrega as recompensas e a missão vai para o histórico e para o post de Missões concluídas.', '/missão concluir'],
];

export const missaoRegras = {
  exemplos: 'F e E são tarefas do dia a dia (escoltas, entregas, pequenos furtos); D e C envolvem criminosos, magos hostis e resgates; B e A enfrentam ameaças mágicas e organizações poderosas; S decide o destino de regiões inteiras.',
  requisitos: 'Cada missão pode exigir atributos, Conhecimentos ou Técnicas específicos, definidos na publicação. Uma missão fracassada não dá recompensa; a partir do Rank B, o fracasso também tira metade dos Méritos ou Antiméritos que ela daria.',
  limite: 'Cada jogador participa de até 2 missões a cada 24 horas, contadas a partir da primeira, solo ou em grupo. A única exceção são Missões de Evento abertas para quem está no período de espera; elas não reiniciam a contagem.',
  interferencia: 'Um grupo pode invadir a missão de outro (Generais contra Veio Negro, ou o contrário) só com justificativa prévia dentro do RP: uma informação obtida em cena, um motivo para estar na região. O que o jogador viu fora do personagem não vale. Se o invasor cumpre o objetivo, fica com as recompensas e o grupo original as perde; se fracassa, sofre as consequências da cena, que podem incluir captura, prisão ou morte.',
};

export const criacao = {
  modelos: [
    ['Raça', 'Humanos 85%, Anões 8%, Bruxas 7%. Elfos só aparecem pela família Licht ou por Reencarnação Élfica.'],
    ['Família', 'Sorteada entre as da raça. Famílias Comuns pesam 6, Raras pesam 1 e as de Sorteio nunca aparecem.'],
    ['Classe de Mago', 'Sorteada entre as oito comuns, com mais chance para a classe que combina com a família. O Mago do Vazio não sai no sorteio.'],
  ],
  giros: [
    ['Magia', '1 por Destino', 'Cada Destino já vem com uma magia (com vaga). Humano gira +1 e Bruxa +2: fica a mais rara.'],
    ['Conhecimento', '2 por Destino', '80% Comum, 20% Incomum. Humano gira +1 e fica com os 2 melhores.'],
    ['Grimório', '1 por Destino', '92% Comum, 8% Lendário.'],
    ['Giro de Linhagem', 'Conforme a família', 'Já vem girado na carta da família que tem.'],
    ['Giros extras', 'Bônus de chegada e bolsa', 'Você gira na criação e escolhe para qual Destino vai cada resultado.'],
  ],
  escolha: [
    'O jogador fica com um dos três Destinos prontos; os outros dois são descartados.',
    'Na câmara de criação, um passo por vez: nome, idade, gênero e epíteto (os três últimos são opcionais) e a imagem, por arquivo, link ou no chat; o bot tira o fundo se precisar. A vida passada e o renascimento vão depois para a aba Pessoal da ficha.',
    'O Conselho Mágico aprova, e a ficha é criada.',
    'O /criar-personagem só pode ser usado uma vez por conta; refazer exige liberação da Staff.',
  ],
  ficha: [
    ['Identidade', 'Nome, imagem, raça, família da vida passada, classe social, Classe de Mago e Milagre'],
    ['Patamar', 'Estágio, Pontos de Estágio e patente'],
    ['Mana', 'Barra com a Mana atual e a máxima'],
    ['Atributos', 'Força, Resistência e Velocidade com classificação e Acréscimos; Poder Mágico, Mana e Controle'],
    ['Magia', 'Magia, Grimório e feitiços usados sobre o total'],
    ['Saber', 'Conhecimentos (x de 6), Traços (x de 3) e Técnicas'],
    ['Carreira', 'Méritos ou Antiméritos, Yuls, Cristais e os treinos disponíveis no ciclo'],
  ],
};

export const sincronia = 'Um vínculo entre dois ou três personagens que já passaram juntos por duas situações de vida ou morte (uma delas em evento) e por duas lutas entre si com motivo real. Desperta numa situação de risco de vida. Enquanto ativa, os envolvidos recuperam 50% da Mana uma vez, recebem +1 Acréscimo em Força e Velocidade, coordenam ações sem falar e podem criar feitiços de união.';

export const exclusivasAntigas = 'Prodígio e Adorado pela Mana viraram o Milagre Amado pela Mana; Dupla Alma, Tengentsu e Absorção e Emissão são Milagres; Berserk virou o Milagre Fúria de Batalha (Voltia); Corpo Amaldiçoado (Roselei), Doença de Mana (Lichita), Reencarnação Élfica (Giro de Linhagem) e Hibridismo (Pappitson) continuam como Milagres.';

// Utilitário: transforma um nome em caminho de arquivo (para os espaços de imagem).
// ——— Criaturas (proposta para o Silas revisar) ———
export const criaturas = {
  texto: 'Diamond secou a própria terra, e as criaturas que sobraram ou fugiram para as bordas do reino ou beberam mana demais. Toda criatura tem um Rank, como as missões, e atributos como os de um personagem: classificações físicas, Acréscimos e, nas mágicas, uma magia própria.',
  tipos: [
    ['Bestas Comuns', 'Animais sem mana: corvos, cabras de planalto, cães de mina. Domáveis desde o 9º Estágio.', 'F a E'],
    ['Bestas Mágicas', 'Animais que carregam mana e uma Habilidade Natural ligada a ela. Mais raras em Diamond, comuns perto da Fronteira.', 'D a A'],
    ['Quimeras', 'Criaturas montadas nos laboratórios do Lapidário a partir de várias outras. Instáveis e cobiçadas; muitas escapam para o Fosso.', 'C a A'],
    ['Espíritos e Lendas', 'Seres de mana pura ou bestas antigas. Só aparecem em eventos e nunca são domados à força.', 'B a S'],
    ['Anomalias', 'Coisas que a mana fez sozinha: um campo que vigia, uma pintura, uma peça de teatro, um pedido. Não são animais. Raramente se domam, e cada uma guarda uma história.', 'C a S'],
  ],
  bestiario: [
    { nome: 'Arauto-de-Fuligem', cientifico: 'Corvus cinerarius', img: 'arauto-de-fuligem', rank: 'F', tipo: 'Besta Comum', onde: 'Fronteira Cinzenta', fisico: 'Comum', natural: 'Mensageiro: leva bilhetes até 5 km e volta sozinho. As penas soltam fuligem, e o rastro dele no céu é como os Veios avisam que vem gente.' },
    { nome: 'Farejador-de-Grisu', cientifico: 'Canis grisuphilus', img: 'farejador-de-grisu', rank: 'F', tipo: 'Besta Comum', onde: 'Os Veios', fisico: 'Comum', natural: 'Faro de Grisu: sente gás de mina e desabamento antes de acontecer. Todo poço dos Veios tem um, e nenhum mineiro desce sem ele.' },
    { nome: 'Chifre-Espiral', cientifico: 'Capra helicoceros', img: 'chifre-espiral', rank: 'E', tipo: 'Besta Comum', onde: 'Planaltos áridos', fisico: 'Incomum', natural: 'Montaria de Encosta: escala paredes de pedra com o cavaleiro. Os chifres crescem um anel por seca que a cabra sobrevive.' },
    { nome: 'Lobo Olho-de-Brasa', cientifico: 'Lupus limitaneus', img: 'lobo-olho-de-brasa', rank: 'D', tipo: 'Besta Mágica', onde: 'Fronteira Cinzenta', fisico: 'Incomum (+4 em Velocidade)', natural: 'Matilha: +1 Acréscimo para cada aliado lutando ao lado. Os olhos acendem quando ele sente mana, e é assim que a matilha escolhe a presa.' },
    { nome: 'Alva-da-Névoa', cientifico: 'Crystallophis nebularis', img: 'alva-da-nevoa', rank: 'C', tipo: 'Besta Mágica', onde: 'Jazidas profundas', fisico: 'Sobre-Humana', natural: 'Escamas de Cristal: +1 de Resistência contra feitiços. Exala uma névoa de pó de cristal que esconde quem estiver a até 10 m dela.' },
    { nome: 'Monólito-Andante', cientifico: 'Lithopodus muscosus', img: 'monolito-andante', rank: 'C', tipo: 'Besta Mágica', onde: 'Planaltos mortos', fisico: 'Sobre-Humana (+4 em Resistência)', natural: 'Último Musgo: carrega nas costas um dos últimos musgos vivos de Diamond. Uma Terra onde ele descansa por uma semana sobe um grau de Vigor.' },
    { nome: 'Vigia do Roçado', cientifico: 'Helianthomorpha vigilans', img: 'vigia-do-rocado', ficha: 'vigia-do-rocado', rank: 'C', tipo: 'Anomalia', onde: 'Roçados abandonados dos Veios', fisico: 'Extrema (mãos e raízes)', natural: 'Olhos do Campo: vê tudo a 40 m da Raiz-Mãe e imita vozes conhecidas para atrair quem passa. De dia é fraca; à noite arrasta a presa para baixo da terra.' },
    { nome: 'Rubrossigilo', cientifico: 'Ignifer stigmatus', img: 'rubrossigilo', rank: 'B', tipo: 'Besta Mágica', onde: 'Forjas abandonadas do Lapidário', fisico: 'Extrema', natural: 'Sigilos Ardentes: cada golpe acende uma marca no alvo; na terceira marca, o alvo sofre um Ferimento I extra de queimadura.' },
    { nome: 'Manticorno de Enxerto', cientifico: 'Chimaera lapidaria', img: 'manticorno-de-enxerto', rank: 'B', tipo: 'Quimera', onde: 'O Lapidário e o Fosso', fisico: 'Extrema', natural: 'Enxerto: juba de leão, chifres de carneiro e cauda de escorpião costurados por um cientista. Tem duas Habilidades Naturais, mas perde o controle com Ferimento III.' },
    { nome: 'Sentinela de Musgo', cientifico: 'Lithophylax muscosus', img: 'sentinela-de-musgo', ficha: 'sentinela-de-musgo', rank: 'B', tipo: 'Construto', onde: 'Ruínas da Fronteira Cinzenta', fisico: 'Colossal', natural: 'Doutrina de Posto: dispara pedras a 300 m de trás da laje-escudo e não se convence de nada. Só desliga com a palavra de rendição, que ninguém lembra.' },
    { nome: 'O Derrame', cientifico: 'Iridomana fluens', img: 'o-derrame', ficha: 'o-derrame', rank: 'B', tipo: 'Anomalia', onde: 'Zonas de Forte Mana', fisico: 'Colossal (Chicote de Película)', natural: 'Ciclo de Matizes: muda de cor e de elemento a cada turno e, no sétimo, solta a Gota Branca. Quem aprende o ciclo vence; quem o alimenta com feitiços, não.' },
    { nome: 'Malware', cientifico: 'Galvanomorpha cristallophaga', img: 'malware', ficha: 'malware', rank: 'A', tipo: 'Anomalia', onde: 'Minas esgotadas dos Veios e Câmaras de Mana', fisico: 'Monstruosa', natural: 'Assimilação Galvânica: come cristal e metal, corrompe golens e aprende o estilo de quem o enfrenta. Escolhe um alvo e o persegue por dias.' },
    { nome: 'O Painel', cientifico: 'Pigmentum mutabilis', img: 'painel', ficha: 'painel', secreto: true, rank: 'A', tipo: 'Anomalia', onde: 'Galeria 31, no fundo do Fosso', fisico: 'Desconhecido', natural: 'Uma pintura rupestre viva: cinco feras pintadas por cinco gerações, uma sobre a outra, e um homem ajoelhado diante delas. Ninguém sabe o que a faz sair da parede.', galeria: [['painel-cao', 'Cão de Coração Vermelho'], ['painel-sol', 'Sol-Olho'], ['painel-touro', 'Touro das Mãos'], ['painel-gigante', 'Gigante do Incêndio'], ['painel-garca', 'Garça de Fumaça']] },
    { nome: 'O Rei de Amarelo', cientifico: 'Textus flavus', img: 'rei-de-amarelo', ficha: 'rei-de-amarelo', secreto: true, rank: 'A', tipo: 'Anomalia', onde: 'O Teatro Pálido, em Valcristal', fisico: 'Desconhecido', natural: 'Uma peça de dois atos que ganhou forma. "Por teres olhado para aquilo que olha de volta, já não és teu." Não leia a Peça em voz alta.' },
    { nome: 'Ossuário Errante', cientifico: 'Umbra ossilegens', img: 'ossuario-errante', rank: 'A', tipo: 'Espírito', onde: 'As valas do Fosso', fisico: 'Colossal', natural: 'Coleta os Mortos: cada pessoa ou criatura que morre a até 30 m dele vira mais um braço; +1 Acréscimo de Força por morte na cena (máx. +5).' },
    { nome: 'Hydra Negra', cientifico: 'Hydra nigrignis', img: 'hydra-negra', ficha: 'hydra-negra', rank: 'A', tipo: 'Besta Mágica', onde: 'Minas inundadas e pântanos de cinza dos Veios e do Fosso', fisico: 'Monstruosa', natural: 'Fogo Púrpura: cada mordida queima e envenena, e quanto mais fraco o alvo, mais fundo o fogo vai. As cabeças cortadas voltam em dois turnos, a não ser que o pescoço seja queimado ou congelado.' },
    { nome: 'Dragão Negro', cientifico: 'Draco umbrifer', img: 'dragao-negro', ficha: 'dragao-negro', rank: 'B–S', tipo: 'Anomalia', onde: 'Vales dos Veios, do crepúsculo à meia-noite', fisico: 'Colossal a Titânica, conforme a sombra', natural: 'Nível de Sombra: fica mais forte a cada luz que apaga. Sob luz plena nem existe; no breu total, é Rank S.' },
    { nome: 'O Eclipsado', cientifico: 'Solaris apostata', img: 'eclipsado', ficha: 'eclipsado', secreto: true, rank: 'S', tipo: 'Anomalia', onde: 'Sob a Forja, no Palácio de Cristal', fisico: 'Desconhecido', natural: 'Um general com um sol no lugar da cabeça. Em Valcristal dizem que houve um ano com dois sóis; nos Veios, um inverno com três colheitas.' },
    { nome: 'A Coroa de Mãos', cientifico: 'Chirocrator exactor', img: 'coroa-de-maos', ficha: 'coroa-de-maos', secreto: true, rank: 'S', tipo: 'Anomalia', onde: 'A Escadaria do Portão da Coroa, em Valcristal', fisico: 'Desconhecido', natural: 'Um credor cortês com doze mãos no halo. Nunca mente sobre o preço e sempre pergunta a mesma coisa: "O que você pede?"' },
    { nome: 'Desgarrado', cientifico: 'Miasmathropus desertor', img: 'desgarrado', ficha: 'desgarrado', rank: 'S', tipo: 'Lenda', onde: 'Fossas, minas abandonadas e campos de batalha antigos', fisico: 'Titânica (Couraça de Miasma)', natural: 'Couraça de Miasma: uma armadura de névoa púrpura que se refaz em dois turnos e se solta em membros a mais. Dizem que cada Desgarrado já foi gente, engolido pela própria armadura.' },
    { nome: 'Saena', cientifico: 'Anastasis selenae', img: 'saena', ficha: 'saena', rank: 'S', tipo: 'Espírito', onde: 'A bruma do luar, só na lua cheia', fisico: 'Desconhecido', natural: 'Mãe dos Fracos: dá a quem a invoca o que a alma mais quer, desde que seja ligado à própria magia. Toda dádiva vira um contrato, e todo contrato tem preço.' },
    { nome: 'Qadosh', cientifico: 'Hieros caelestis', img: 'qadosh', ficha: 'qadosh', rank: 'S', tipo: 'Espírito', onde: 'Os sonhos de quem nasceu enfermo', fisico: 'Desconhecido', natural: 'O Hierós: o mais próximo de um anjo. Une-se a quem é puro de alma e corpo e eleva a magia ao estado de Éden, onde o impossível acontece.' },
    { nome: 'Devorador-de-Veios', cientifico: 'Vermis manivorax', img: 'devorador-de-veios', rank: 'S', tipo: 'Lenda', onde: 'Onde a mana morreu', fisico: 'Titânica', natural: 'Devora Mana: feitiços a até 20 m custam o dobro. Dizem que foi ele, e não a mineração, que secou Diamond.' },
  ],
  rupestre: 'Ninguém em Diamond desenhou estas criaturas. Os registros vêm das paredes das cavernas abaixo dos Veios, pintados com ocre e carvão por alguém que viu tudo isto muito antes do reino existir. As de Rank S nunca foram pintadas: o que se sabe delas vem de quem sobreviveu para contar.',
  patrocinadoras: {
    texto: 'Antes de Diamond secar, três coisas já moravam embaixo dele. Não têm Rank, não aparecem nas paredes das cavernas e ninguém as doma. São as Patrocinadoras: escolhem um Marcado e acompanham a segunda vida dele.',
    lista: [
      { nome: 'Gan', img: 'gan', epiteto: 'A Que Empresta', dominio: 'Dívida e fortuna', aparencia: 'Uma boca dourada sem rosto, cercada de moedas que giram como luas pequenas.' },
      { nome: 'Org', img: 'org', epiteto: 'A Que Cresce', dominio: 'Carne, criaturas e o que ainda está vivo', aparencia: 'Uma massa verde de raízes e olhos que se move por baixo da terra morta.' },
      { nome: 'Preg', img: 'preg', epiteto: 'A Que Rasga', dominio: 'Caos, guerra e o céu vermelho', aparencia: 'Um rosto verde em cacos, um olho azul que não pisca e um sorriso de vidro quebrado, recortado contra um céu vermelho.' },
    ],
    regras: [
      ['Quem escolhe', 'A Patrocinadora escolhe; o jogador não pede. A escolha acontece em evento da Staff ou como prêmio especial.'],
      ['Uma por vida', 'Um personagem tem no máximo uma Patrocinadora, e ela não troca.'],
    ],
  },
  domacao: [
    ['Encontro', 'A criatura aparece numa missão, num evento ou numa cena de caça com narrador. Fora disso, não existe criatura para domar.'],
    ['Aproximação', 'Dois caminhos. Confiança: cenas de aproximação (alimentar, curar, proteger), sem ferir a criatura. Subjugação: vencer o confronto sem matar, deixando-a em Ferimento III. Criatura subjugada começa Arisca.'],
    ['Laço', 'Um ritual de vínculo: o personagem gasta 50 de Mana por Rank acima de F (F custa 25) e marca a criatura com a própria mana. Bestas Comuns dispensam o ritual.'],
    ['Registro', 'O narrador registra a criatura na ficha, com Rank, atributos e Habilidade Natural. A partir daí ela acompanha o personagem e tem ficha própria.'],
  ],
  cenas: [['F', '1', '9º'], ['E', '2', '9º'], ['D', '3', '8º'], ['C', '4', '6º'], ['B', '5', '5º'], ['A', '7', '3º'], ['S', 'Só em evento', '1º']],
  limite: 'Cada personagem mantém 1 criatura vinculada, mais 1 no 6º Estágio e mais 1 no 3º. O Traço Ligação Natural soma +1. Conjurados e o familiar de uma Bruxa não contam nesse limite.',
  vinculo: [
    ['Arisca', 'Recém-subjugada. Obedece ordens simples e foge com Ferimento II.'],
    ['Domada', 'Recém-vinculada (ou Arisca depois de 3 cenas juntos). Luta, carrega e vigia.'],
    ['Leal', 'Depois de 5 missões ou cenas narradas juntos. Age sozinha a favor do dono e entende ordens complexas.'],
    ['Elo', 'Depois de 10 cenas e uma situação de vida ou morte enfrentada juntos. Libera a Assimilação.'],
  ],
  regras: [
    ['Ação em combate', 'A criatura age no turno do dono, com ação e reação próprias. Ordens dadas no meio da cena custam o movimento do dono.'],
    ['Treino', '1 Treino de Criatura por ciclo, de 1 hora e 400 caracteres. Sobe Força, Resistência ou Velocidade da criatura na mesma tabela dos Treinos Físicos.'],
    ['Teto', 'Uma criatura nunca passa a classificação física mais alta que o Rank dela permite: F e E param em Incomum, D em Sobre-Humana, C em Extrema, B em Colossal, A em Monstruosa.'],
    ['Ferimentos e morte', 'Criaturas usam a mesma tabela de Ferimentos. Uma criatura morta não volta; o vínculo quebra e o dono sofre Ferimento I.'],
    ['Maus-tratos', 'Criatura ferida pelo dono ou abandonada numa cena cai um nível de vínculo. Abaixo de Arisca, ela foge.'],
    ['Comércio', 'Bestas Comuns são vendidas nos Veios. Quimeras só pelo Veio Negro, no Fosso, ou com Conhecimento Científico, no Lapidário.'],
  ],
  assimilacao: {
    texto: 'Quando o vínculo chega a Elo, a mana do dono e a da criatura aprendem a ocupar o mesmo corpo. A criatura some dentro do personagem, e o corpo dele assume a forma dela: asas, garras, escamas, faro.',
    graus: [
      { nome: 'Assimilação Parcial', req: '6º Estágio · Controle 30% · Vínculo Elo', custo: '15 de Mana por turno', duracao: 'Até 5 turnos', efeitos: ['Uma parte da criatura no corpo (asas, garras, olhos, escamas).', '+2 Acréscimos num atributo físico ligado a essa parte.', 'Usa a Habilidade Natural da criatura.'] },
      { nome: 'Assimilação Total', req: '3º Estágio · Controle 60% · Vínculo Elo', custo: '40 de Mana por turno', duracao: 'Até 5 turnos', efeitos: ['O corpo inteiro vira um híbrido com a criatura.', 'Em cada atributo físico, usa a classificação da criatura se ela for maior.', '+1 Acréscimo nos feitiços coerentes com a criatura.', 'Usa a Habilidade Natural e se move como ela (voo, escalada, mergulho).'] },
    ],
    custos: [
      ['Exaustão Bestial', 'Ao sair da Assimilação: -1 Acréscimo nos atributos físicos por 3 turnos, e a criatura fica fora da cena.'],
      ['Dano dividido', 'Ferimentos sofridos durante a Assimilação passam para os dois. Se a criatura morrer nesse estado, o dono sofre Ferimento III.'],
      ['Uma de cada vez', 'Só uma criatura assimilada por vez e uma Assimilação por cena.'],
      ['Mana zero', 'Se a Mana acabar, a Assimilação se desfaz na hora e a Exaustão dobra para 6 turnos.'],
    ],
    treino: 'Para aprender cada grau, o personagem precisa de 6 Treinos de Técnica feitos ao lado da criatura (Elfos e a Anomalia Mágica pela metade, como nas Técnicas de Mana).',
  },
  familiar: {
    texto: 'Uma Bruxa não doma: ela pactua. O Pacto Familiar cria um feitiço próprio que dá corpo a um familiar, um ser feito da mana dela e moldado pela magia que ela carrega. O feitiço não ocupa espaço no Grimório.',
    regras: [
      ['Quem pode', 'Só Bruxas, de qualquer família (Enoteca, Trinity, Unsworth ou outra). Um familiar por Bruxa.'],
      ['Forma', 'Definida com o Conselho Mágico, coerente com a magia: uma aranha de fios, um gato de névoa, uma coruja de barreiras.'],
      ['Estágio', 'O feitiço do familiar acompanha o Estágio da Bruxa, como qualquer feitiço dela.'],
      ['Atributos', 'Classificações físicas uma abaixo das da Bruxa (mínimo Comum) e +1 Acréscimo por nível de Poder Mágico dela, distribuídos na criação.'],
      ['Traço da Magia', 'Uma habilidade tirada da magia da Bruxa: teia de Fios, sono de Sonhos, escudo de Barreiras. Definida com o Conselho Mágico.'],
      ['Ligação', 'Fala com a Bruxa pela mente até a distância do Grimório dela e enxerga o que o familiar enxerga uma vez por cena.'],
      ['Invocação', 'Aparece com o Grimório aberto e pelo custo do feitiço. Fica até a Bruxa dispensar, dormir ou ficar sem Mana.'],
      ['Morte', 'Um familiar destruído volta depois de 24 horas reais, com a memória intacta. A Bruxa sofre Ferimento I na hora.'],
    ],
    marcos: [
      ['6º Estágio', 'O familiar ganha um segundo Traço da Magia.'],
      ['3º Estágio', 'Assimilação Familiar: a Bruxa assimila o familiar sem precisar do vínculo Elo e sem custo de Mana por turno.'],
      ['Pacto com uma criatura', 'Em vez de criar um familiar, a Bruxa pode pactuar com uma criatura já domada e Leal. Ela vira o familiar: mantém os próprios atributos, ganha o Traço da Magia e sai do limite de vinculadas.'],
    ],
  },
};

/* ==========================================================================
   Sistemas novos (2026-11-04): Ferimentos, Feitiço de Alma, Profissões,
   Mineração, Itens Mágicos, Terras e Economia. Aprovados pelo Silas no plano.
   ========================================================================== */

export const feridas = {
  texto: 'Os quatro graus de Ferimento formam a Trilha de Ferimentos, a barra de vida do personagem. Cada golpe que passa da Resistência ocupa uma casa; as casas cheias transbordam para o grau de cima, e um ferimento sem tratamento piora sozinho.',
  trilha: [['I', 'Leve', 3], ['II', 'Moderado', 2], ['III', 'Grave', 1], ['IV', 'Crítico', 1]],
  regras: [
    ['Acúmulo', 'Se o grau já está cheio, o ferimento novo sobe um grau. Quatro golpes leves seguidos viram um Moderado: é assim que danos pequenos e repetidos derrubam alguém mais forte.'],
    ['Pior grau', 'Os efeitos não somam casa por casa: vale o pior grau marcado, mais -1 Acréscimo extra se houver dois graus diferentes ocupados.'],
    ['Região atingida', 'Um II ou III num braço pesa só na Força daquele braço; numa perna, na Velocidade; na cabeça, no Controle (-5% enquanto durar).'],
    ['Traços', 'Vigor Superior ignora Ferimentos II e Controle Corporal ignora um III por 3 turnos, como já era.'],
  ],
  agravamento: [
    ['I', 'Nada', 'Sim, no fim da cena'],
    ['II', 'Vira III se o personagem lutar ou fizer Treino Físico antes de tratar', 'Sim, após 24 h reais de descanso'],
    ['III', 'Sangramento: vira IV após 6 turnos em combate ou 12 h reais fora dele', 'Não; precisa de Medicina Avançada ou Sacerdote da Mana'],
    ['IV', 'Morte ou Sequela ao fim da cena, se ninguém estabilizar', 'Não; precisa de Cirurgia'],
  ],
  diamond: 'Em Diamond pesa mais: nos Veios não há médicos, então o tratamento custa Yuls ou depende de outro jogador. Quem tem Doença de Mana agrava um grau mais rápido, e quem está Desnutrido já começa a cena com uma casa de Ferimento I marcada.',
  sequelas: 'Sobreviver a um Ferimento IV sem Cirurgia deixa uma marca permanente: cicatriz, perda de um olho ou de um membro, falha de mana. O jogador escolhe a Sequela com o narrador. Algumas só se corrigem com uma prótese do Lapidário.',
  tratar: [
    ['Estabilizar', 'Para o Agravamento por 1 cena', 'Qualquer um com kit médico; Medicinal sem kit', '1 turno'],
    ['Tratar I e II', 'Remove o ferimento', 'Conhecimento Medicinal ou Função Restauração', 'I: 1 turno · II: 3 turnos'],
    ['Tratar III', 'Desce para II', 'Medicina Avançada ou Sacerdote da Mana', '5 turnos'],
    ['Cirurgia', 'Desce IV para III; evita ou corrige uma Sequela', 'Cirurgia Arcana', '1 cena fora de combate'],
  ],
  bonus: 'Os bônus continuam somando: Medicinal cura 1 turno mais rápido, Medicina Avançada 3, Mãos Restauradoras 1, Consultório 1. O mínimo é 1 turno. Curar com feitiço custa a Mana do Estágio usado, e cada Estágio cura o que a tabela de Estágios diz.',
  curandeiro: [
    ['Mãos Restauradoras', 'Passiva · criação', 'Restauração custa 20% menos e cura 1 turno mais rápido.'],
    ['Triagem', 'Trilha · Restauração I', 'Vê a Trilha de Ferimentos de quem toca e estabiliza sem kit.'],
    ['Sacerdote da Mana', 'Trilha · Ápice de Restauração · 3º Estágio', 'Trata Ferimentos III e transfere até 20% da Mana por turno.'],
    ['Voto de Vida', 'Trilha · Ápice de Proteção · 3º Estágio', 'Uma vez por cena, devolve um aliado do Ferimento IV ao III na hora.'],
  ],
  conhecimentos: [
    ['Medicinal', 'Comum', 'Trata I e II; estabiliza sem kit'],
    ['Herbalístico', 'Comum', 'Poções de cura: removem um I fora de combate'],
    ['Medicina Avançada', 'Incomum', 'Trata III; diagnostica doenças e maldições'],
    ['Cirurgia Arcana', 'Incomum · só no Lapidário', 'Trata IV, corrige Sequelas, implanta próteses'],
    ['Ressurreição', 'Perdido', 'Volta da morte, só em evento'],
  ],
  extras: 'A família Valerian cura com qualquer magia, e o Milagre Absorção e Emissão causa Ferimento II quando passa do limite. Os dois se encaixam sem mudança. Na ficha do bot, a trilha aparece como uma barra de 7 casas.',
};

export const feiticoAlma = {
  texto: 'O Traço Alma Indomável deixa o personagem criar um único Feitiço de Alma: uma técnica pessoal que dobra as regras da própria magia, como a corrente de alma de um plebeu sem mana ou uma maga que vira a própria magia. O Traço respeita o teto dos Traços; o poder está no feitiço, e ele custa caro.',
  ganho: [
    ['O Traço', '+0,5% extra em cada treino de Controle, e nada além disso até despertar. Ocupa uma das 3 vagas de Traço.'],
    ['Despertar', 'Numa cena de vida ou morte, com narrador, estando em Ferimento III ou com Mana abaixo de 25%. Como a Sincronia, não se compra nem se gira.'],
    ['Requisitos', '6º Estágio e 30% de Controle. O feitiço é desenhado com o Conselho Mágico e fica preso à magia do personagem.'],
    ['Limite', 'Um Feitiço de Alma por personagem, usado uma vez por cena.'],
  ],
  vias: [
    { nome: 'Vínculo', inspiracao: 'A corrente de alma', efeito: 'Prende o lançador e um alvo numa regra: a Mana dos dois fica igual à do menor, ou nenhum dos dois lança feitiços, ou nenhum foge. Dura até um cair.', preco: 'A regra vale para o lançador também; quebrar a corrente antes do fim dá Ferimento III.' },
    { nome: 'Fusão', inspiracao: 'Virar a própria mana', efeito: 'O corpo vira a própria magia por 3 turnos: golpes físicos o atravessam, +1 classificação no atributo da magia, e os feitiços valem como os de um Estágio acima.', preco: '100 de Mana por turno; ao terminar, Exaustão Mágica e um Ferimento II.' },
    { nome: 'Ruptura', inspiracao: 'A regra quebrada', efeito: 'Quebra uma regra da própria magia uma vez por cena: o fogo que congela, a corrente que corta mana.', preco: 'Custa o dobro do feitiço, e o feitiço seguinte sai com -1 Acréscimo.' },
    { nome: 'Própria', inspiracao: 'A sua alma, as suas regras', efeito: 'O jogador desenha o próprio Feitiço de Alma, fora das três Vias: o que ele faz, o que inspira e o que custa. Precisa caber na magia do personagem e ter um preço do tamanho do poder.', preco: 'Definido com o Conselho Mágico, nunca menor que o das outras Vias: Mana alta por turno, Ferimento, Exaustão ou uma regra que vale contra o próprio lançador.' }
  ],
  diamond: 'O Vínculo favorece quem tem pouca mana. Em Diamond, onde o reino tem Mana Baixa e a Plebe nasce com Mana I, ele dá ao fraco uma arma contra o nobre; com o Milagre Insignificância, pode ser a assinatura de um personagem inteiro. A Fusão é o contrário: só quem tem reserva grande aguenta.',
};

export const profissoes = {
  texto: 'A Profissão é o que o personagem faz quando não está lutando. Ela pede um Conhecimento, precisa de uma licença que a Classe Social facilita ou dificulta, rende Yuls por ciclo e produz os Recursos e os itens que movem o Mercado.',
  regras: [
    ['Quantas', 'Uma Profissão principal. Uma secundária a partir do 6º Estágio.'],
    ['Licença', 'Emitida pela Corporação do ofício, na Coroa: 200 Yuls para a classe nativa do ofício e 1.000 para as outras. Ofícios do Fosso não têm licença nem pagam imposto, mas podem render prisão.'],
    ['Jornada de Trabalho', 'Um post de RP de 500 caracteres, até 3 por ciclo de 24 h (somando todas as Profissões). Cada uma rende o salário do grau e conta para subir de grau.'],
    ['Pedidos do Mundo', 'Todo dia às 6h cada região abre 2 encomendas de NPC, com 3 dias de prazo (/pedidos no bot). Cada unidade entregue paga o preço de compra da região, sem Dízimo, e ninguém entrega mais de 60% sozinho. Quando o pedido fecha, quem entregou ganha +30%, +1 Jornada no grau da Profissão e influência para a facção no lugar da entrega.'],
    ['Serviços', 'Trabalhar para outro Marcado vale como ofício: cada serviço paga o salário do grau e soma +1 Jornada, fora das 3 do dia (até 3 serviços por dia). Médico: tratar Ferimento de outro pelo /saude. Notário: taxa de 5% (10 a 500 Yuls) em cada Contrato que registra. Magistrado: 10% do imposto semanal das terras, dividido entre os Magistrados. Mercador: Banca que vende mesmo com ele fora (/mercado banca). Mateiro: aviso antes de cada criatura e o dobro de Partes.'],
    ['Carreiras', 'Generais e membros do Veio Negro podem ter ofício. A Forja paga soldo; o Veio Negro paga em Antiméritos e contrabando.'],
  ],
  graus: [
    ['I', 'Aprendiz', 'Licença', '100 Yuls por Jornada'],
    ['II', 'Oficial', '10 Jornadas', '200 Yuls por Jornada'],
    ['III', 'Mestre', '30 Jornadas, 6º Estágio e uma Obra-Prima avaliada pela Staff', '400 Yuls por Jornada; ensina Aprendizes e abre Corporação'],
  ],
  lista: [
    { nome: 'Mineiro', conhecimento: 'Nenhum', classe: 'Plebe', onde: 'Os Veios', produz: 'Minério e Cristais residuais' },
    { nome: 'Mateiro', conhecimento: 'Arquearia ou Combate', classe: 'Plebe', onde: 'Fronteira Cinzenta', produz: 'Couro, carne, Partes de Criaturas (o dobro na caçada) e rastreio das criaturas' },
    { nome: 'Ferreiro', conhecimento: 'Produção', classe: 'Plebe', onde: 'Os Veios', produz: 'Lingotes, armas, armaduras e ferramentas' },
    { nome: 'Boticário', conhecimento: 'Herbalístico', classe: 'Plebe', onde: 'Os Veios', produz: 'Poções, remédios e consumíveis' },
    { nome: 'Cultivador de Estufa', conhecimento: 'Herbalístico ou Botânica Arcana', classe: 'Nobreza', onde: 'O Lapidário', produz: 'Comida e ervas raras' },
    { nome: 'Médico', conhecimento: 'Medicinal', classe: 'Nobreza', onde: 'O Lapidário', produz: 'Trata Ferimentos de outros (serviço), cirurgias' },
    { nome: 'Engenheiro', conhecimento: 'Científico ou Engenharia', classe: 'Nobreza', onde: 'O Lapidário', produz: 'Máquinas, catalisadores, próteses e encantamentos' },
    { nome: 'Lapidador de Cristais', conhecimento: 'Científico', classe: 'Nobreza', onde: 'O Lapidário', produz: 'Lentes, Núcleos, Pó de Cristal e Discos Virgens' },
    { nome: 'Mercador', conhecimento: 'Oratória', classe: 'Nobreza', onde: 'Qualquer cidade', produz: 'Compra e revende; Banca que vende com ele fora' },
    { nome: 'Notário', conhecimento: 'Retórica', classe: 'Realeza', onde: 'A Coroa', produz: 'Registra Contratos e Escrituras; 5% de taxa' },
    { nome: 'Magistrado', conhecimento: 'Retórica', classe: 'Realeza', onde: 'A Coroa', produz: 'Julga e fica com 10% do imposto das terras' },
    { nome: 'Contrabandista', conhecimento: 'Oratória', classe: 'Nenhuma', onde: 'O Fosso', produz: 'Recursos sem imposto, itens proibidos e Discos Brutos' },
  ],
  ligacoes: [
    ['Classe Social', 'A Plebe começa perto das minas, a Nobreza das academias, a Realeza dos cartórios. Trocar de mundo custa caro, mas é possível.'],
    ['Conhecimentos', 'Quem compra uma Cápsula ou estuda numa Biblioteca agora tem um motivo econômico para isso.'],
    ['Terras', 'Uma Oficina, Loja, Estufa, Laboratório ou Consultório na própria terra dá bônus ao ofício.'],
    ['Sistema de Criação', 'Ferreiro, Boticário, Engenheiro e Lapidador são o Sistema de Criação: tudo o que eles fazem segue a página Itens Mágicos.'],
  ],
};

export const mineracao = {
  texto: 'Minerar sustenta os Veios e abastece as forjas. Cada Jornada numa jazida rende uma quantidade fixa de Recursos, sem dados, e toda jazida se esgota. Para achar coisa melhor é preciso descer mais fundo, onde a mina cobra em Ferimentos.',
  jazidas: [
    ['Esgotada', '1 Carvão', '—', 'Sem fim', 'A maioria dos Veios'],
    ['Pobre', '2 Ferro Cinzento', '1 Cobre Rúnico', '40', 'Veios, minas comunitárias'],
    ['Comum', '3 Ferro Cinzento, 1 Cobre Rúnico', '1 Pó de Cristal', '30', 'Concessões de Mina'],
    ['Rica', '3 Ferro Cinzento, 1 Cobre Rúnico, 1 Quartzo de Mana', '1 Cristal Branco', '20', 'Concessões raras, prêmios de evento'],
    ['Veio Virgem', 'Como a Rica, mais 1 Ferro Estelar', '1 Cristal Branco e 1 Obsidiana Viva', '10', 'Só por Prospecção ou conquista na Fronteira'],
  ],
  reserva: 'Toda jazida tem uma Reserva, contada em Jornadas. Quando ela acaba, a jazida desce um grau. É o problema de Diamond em escala pequena.',
  modificadores: [
    ['Ferramenta', 'Uma picareta Incomum ou melhor rende +1 do Recurso Comum por Jornada; uma Rara encurta o Achado para 8 Jornadas.'],
    ['Magia', 'Terra, Cristal, Ferro e Aço contam como Afinidade: +1 do Recurso Incomum da jazida.'],
    ['Força', 'Com Força Colossal ou maior, o Mineiro faz uma 4ª Jornada de mina por ciclo, mas essa extra gasta Reserva em dobro.'],
    ['Grau do ofício', 'Oficial ganha +1 Ferro Cinzento por Jornada. Mestre lê a rocha e sabe quantas Jornadas a Reserva ainda tem.'],
  ],
  profundas: 'Abaixo das galerias esgotadas ficam as Minas Profundas, perto do Fosso. Uma expedição é uma missão pelo bot, com narrador, de Rank D a A. A recompensa é dividida pelo grupo: Obsidiana Viva no Rank B, Cristal Negro no Rank A.',
  perigos: [
    ['Desabamento', 'Ferimento II em todos, ou III em quem está na frente', 'Resistência Extrema ou um Engenheiro no grupo'],
    ['Gás de Mana', 'Doença de Mana após 3 turnos', 'Pele de Mana ou máscara de Engenheiro'],
    ['Criaturas das profundezas', 'Confronto com uma criatura do Bestiário', 'Combate; um Mateiro no grupo'],
    ['Escuridão total', '-1 Acréscimo em Velocidade sem luz', 'Lanterna de Quartzo, magia de luz ou fogo'],
  ],
  prospeccao: 'Um Mineiro Oficial ou Mestre pode gastar 3 Jornadas procurando um veio novo numa região. No fim, a Staff revela o que ele achou conforme a região e o Renome, sem sorteio. A jazida nova precisa de Concessão da Coroa (um Contrato com Notário) ou vira mina ilegal do Veio Negro.',
  refino: [
    ['3 Ferro Cinzento + 1 Carvão', '1 Lingote de Ferro', 'Ferreiro', '1 Jornada'],
    ['2 Cobre Rúnico', '1 Fio Rúnico (conduz mana)', 'Ferreiro ou Engenheiro', '1 Jornada'],
    ['2 Quartzo de Mana', '1 Lente de Quartzo', 'Lapidador', '1 Jornada'],
    ['1 Cristal Branco', '1 Núcleo Branco ou 3 Pó de Cristal', 'Lapidador com Laboratório', '2 Jornadas'],
    ['2 Ferro Estelar', '1 Lingote Estelar', 'Ferreiro Mestre', '2 Jornadas'],
    ['1 Lente de Quartzo + 1 Fio Rúnico', '1 Disco Virgem (a runa entra no engaste)', 'Lapidador', '1 Jornada'],
    ['1 Quartzo de Mana + 1 Cobre Rúnico', '2 Discos Brutos (sem imposto)', 'Contrabandista', '1 Jornada'],
    ['1 Núcleo de Besta + 1 Fio Rúnico', '1 Disco Bestial', 'Lapidador Oficial', '2 Jornadas'],
  ],
  escolha: 'O Cristal Branco tem dois destinos que competem: subir de Estágio ou virar o núcleo de um item Épico. Cada um que sai da mina obriga uma escolha.',
};

/** Traço que cada Parte de Criatura dá ao item (o mesmo do bot, canon/diamond.ts). */
export const TRACOS_CRIATURA = [
  ['Arauto-de-Fuligem', 'Fuligem: 1 vez por cena, solta uma nuvem preta que tapa a visão por 1 turno.'],
  ['Farejador-de-Grisu', 'Faro: avisa o dono de gás, desabamento ou emboscada 1 turno antes.'],
  ['Chifre-Espiral', 'Encosta: o dono não escorrega nem cai de paredes e telhados enquanto usa o item.'],
  ['Lobo Olho-de-Brasa', 'Brasa: o golpe queima; o Ferimento sobe um grau contra quem não resiste a fogo.'],
  ['Alva-da-Névoa', 'Escama de Cristal: +0,5 de Resistência contra feitiços.'],
  ['Monólito-Andante', 'Peso de Pedra: ignora o primeiro empurrão ou derrubada da cena.'],
  ['Vigia do Roçado', 'Olhos do Campo: o dono não é pego desprevenido a até 10 m.'],
  ['Rubrossigilo', 'Sigilo Ardente: na terceira vez que acerta o mesmo alvo na cena, causa um Ferimento I extra de queimadura.'],
  ['Manticorno de Enxerto', 'Enxerto: o item ganha uma segunda função (ferrão, chifre ou garra) que se usa sem trocar de arma.'],
  ['Sentinela de Musgo', 'Posto: parado por 1 turno, o próximo golpe ou disparo chega ao dobro do alcance.'],
  ['O Derrame', 'Matiz: 1 vez por cena, o dono troca o elemento do golpe ou do feitiço que passa pelo item.'],
  ['Malware', 'Assimilação: 1 vez por cena, copia por 1 turno o encantamento de um item inimigo que encostou.'],
  ['O Painel', 'Rupestre: o item guarda 1 cena vista e mostra a imagem dela a quem tocar.'],
  ['O Rei de Amarelo', 'Máscara Pálida: 1 vez por cena, quem olha o dono nos olhos perde a próxima reação.'],
  ['Ossuário Errante', 'Coleta: +0,5 Acréscimo de Força por alvo derrubado na cena (até +1).'],
  ['Hydra Negra', 'Fogo Púrpura: 1 vez por cena, o golpe acende uma chama roxa que tira 1 Acréscimo de Velocidade do alvo até o fim da cena.'],
  ['Dragão Negro', 'Breu: no escuro, o item rende +0,5 Acréscimo a mais.'],
  ['O Eclipsado', 'Sol Negro: 1 vez por arco, o golpe apaga toda a luz da cena por 1 turno.'],
  ['A Coroa de Mãos', 'Dívida: quem o dono acerta paga em Mana o preço do próximo feitiço dele.'],
  ['Desgarrado', 'Miasma: 1 vez por cena, um Ferimento I recebido fica guardado na névoa e só chega no fim da cena.'],
  ['Saena', 'Contrato: 1 vez por arco, empresta ao dono um feitiço que ele nunca aprendeu, por um preço escrito com a Staff.'],
  ['Qadosh', 'Éden: 1 vez por arco, transforma uma coisa em outra que não deveria ser (cobre em ouro, água em vinho).'],
  ['Devorador-de-Veios', 'Fome: feitiços inimigos a até 5 m do item custam 20% a mais.'],
];

export const itens = {
  texto: 'Todo item tem três partes: o material define a qualidade máxima, o artesão define a qualidade que consegue fazer, e os encantamentos gravam mana no objeto. Cada item rastreia de volta a uma mina, uma caçada ou uma estufa.',
  qualidades: [
    ['Comum', 'Nenhum', 'Ferro, couro, madeira', 'Aprendiz', 'Nenhum', '100'],
    ['Incomum', '+0,5 Acréscimo', 'Lingote de Ferro + Fio Rúnico', 'Oficial', '1 padrão', '800'],
    ['Rara', '+1 Acréscimo', 'Lingote Estelar ou Parte Mágica de Criatura', 'Oficial com Oficina', '1 padrão + 1 próprio', '4.000'],
    ['Épica', '+1,5 Acréscimo', 'Material Raro + Núcleo Branco', 'Mestre', '1 padrão + 2 próprios', '15.000'],
    ['Obra-Prima', '+2 Acréscimos e uma propriedade única', 'Obsidiana Viva ou Cristal Negro', 'Mestre, aprovado pela Staff', '1 padrão + 3 próprios', 'Só por encomenda'],
  ],
  nota: 'A Katana de qualidade Incomum dos Sukehiro já segue esta escala. Os bônus contam no teto de 10 Acréscimos por atributo, como tudo.',
  tipos: [
    ['Armas', 'Ferreiro', 'Força ou Velocidade com a arma; soma com Esgrima, Arquearia e Combate'],
    ['Armaduras', 'Ferreiro', 'Resistência; uma Rara ou melhor absorve o primeiro Ferimento I da cena'],
    ['Catalisadores', 'Engenheiro ou Lapidador', 'Acréscimos dos feitiços da própria magia (anéis, cajados, amuletos)'],
    ['Ferramentas', 'Ferreiro ou Engenheiro', 'A profissão: picareta, kit médico, kit de forja'],
    ['Próteses', 'Engenheiro + Médico com Cirurgia Arcana', 'Corrigem uma Sequela; as Raras ou melhores aceitam encantamento'],
    ['Consumíveis', 'Boticário', 'Poções, bombas e óleos de uso único, pela regra do Herbalístico'],
  ],
  encantamentos: [
    ['Afiado', '+0,5 Acréscimo extra de Força com a arma', '1 Pó de Cristal'],
    ['Leve', '+0,5 Acréscimo de Velocidade ao usar', '1 Pó de Cristal'],
    ['Condutor', 'Canaliza a magia do dono: +0,5 Acréscimo nos feitiços lançados através dele', '2 Pó de Cristal + Fio Rúnico'],
    ['Reservatório', 'Guarda 50 de Mana (100 num Épico) que o dono usa como sua', '2 Pó de Cristal + Lente de Quartzo'],
    ['Rúnico', 'Guarda um feitiço do dono, solto sem gastar a ação principal, 1 vez por cena', '3 Pó de Cristal'],
    ['Resguardo', '+0,5 de Resistência contra magia', '2 Pó de Cristal'],
    ['Vital', 'Uma vez por cena, cura um Ferimento I do dono', '2 Pó de Cristal + Erva rara'],
  ],
  quemEncanta: 'Item Comum não leva encantamento. Do Incomum para cima, o item leva 1 encantamento padrão, desta lista, gravado com Pó de Cristal por um Engenheiro ou um Mago Artífice. Da Rara para cima, entram os encantamentos próprios, que os jogadores criam.',
  espacos: [
    ['Comum', 'Nenhum encantamento', ''],
    ['Incomum', '1 padrão', 'Nenhum próprio'],
    ['Rara', '1 padrão', '1 próprio'],
    ['Épica', '1 padrão', '2 próprios'],
    ['Obra-Prima', '1 padrão', '3 próprios'],
  ],
  criado: {
    texto: 'Da Rara para cima, o encantamento é magia de verdade: fogo, veneno, reflexo, eco de feitiço. Não existe lista pronta. O próprio jogador inventa o efeito e grava no item, sem precisar de Profissão. O preço é o material: quanto mais forte o efeito, mais caro, e o material some na gravação.',
    passos: [
      'O jogador escreve o efeito no fórum de criação: o que faz, quantas vezes por cena e em que tipo de item vai.',
      'A Staff aprova e marca o grau.',
      'O jogador junta o material e faz a Jornada de gravação. O encantamento fica no item e no histórico dele, com o nome de quem criou.',
    ],
    graus: [
      ['Menor', 'Utilidade ou efeito pequeno: voltar à mão, não fazer barulho, -1 Acréscimo no alvo por 1 turno', 'Item Rara ou melhor', '3 Pós de Cristal + 1 Parte de criatura F a D + 1 Recurso do tema (Erva, Lingote, Couro...)', '1 Jornada'],
      ['Maior', 'Efeito de combate: Ferimento extra, veneno, reflexo, eco de feitiço, 1 vez por cena', 'Item Épico ou melhor', '5 Pós + 1 Parte de criatura C ou B + 1 Cristal Branco', '2 Jornadas'],
      ['Lendário', 'Efeito que muda a cena: um Estágio acima, apagar a luz, contrato, 1 vez por arco', 'Só Obra-Prima', '8 Pós + 1 Parte de criatura A ou S + 1 Cristal Negro ou Dourado', '3 Jornadas'],
    ],
    regras: [
      ['A Parte dá o tema', 'Fogo pede Parte de criatura de fogo, gelo pede de gelo. A Staff recusa o efeito que não combina com a Parte.'],
      ['Falha', 'Antes de gravar, rola-se um d100. Com 15 ou menos (Menor), 25 ou menos (Maior) ou 40 ou menos (Lendário), o material se perde e o item racha.'],
      ['Engenheiro e Mago Artífice', 'Gastam metade dos Pós e não rolam falha. Só eles gravam um encantamento Lendário no item de outra pessoa.'],
      ['Copiar', 'Um encantamento criado pode ser gravado de novo por outra pessoa pelo mesmo custo, ou o criador pode vender a receita por Contrato.'],
      ['Limite', 'Os espaços de encantamento próprio do item continuam valendo: Rara 1, Épica 2, Obra-Prima 3.'],
    ],
  },
  desgaste: [
    ['Rachar', 'Um item usado contra algo duas classificações acima dele racha e perde o bônus até ser consertado.'],
    ['Conserto', '1 Jornada de um Ferreiro e 20% do material original. O Mago Artífice conserta na hora, 1 vez por cena, com o Reparo de Campo.'],
    ['Sobrecarga', 'Força o item além do limite: +1 Acréscimo naquele uso, e ele racha no fim da cena.'],
    ['Histórico', 'Itens Raros ou melhores têm nome e histórico no bot: quem fez e de que mina veio o material. Um item roubado pode ser rastreado.'],
  ],
  avancado: {
    texto: 'Além do material e do artesão, um item pode carregar a criatura de onde veio, cristais engastados e a história de quem o usa. São cinco camadas que se somam à qualidade.',
    camadas: [
      ['Essência de Criatura', 'Cada criatura vencida deixa uma Parte. O item forjado com ela herda o Traço da espécie, e o Rank da criatura limita a qualidade que o item pode ter.'],
      ['Engastes de Cristal', 'Itens Raros têm 1 engaste, Épicos 2 e Obras-Primas 3. Um Lapidador ou um Mago Artífice engasta numa Jornada. Só o Artífice tira um Cristal sem quebrar.'],
      ['Ressonância', 'Cada Marcado escolhe um item Raro ou melhor para crescer com ele. As missões concluídas com o item equipado sobem a Ressonância em três níveis.'],
      ['Sobrecarga', '+1 Acréscimo naquele uso; o item racha no fim da cena e precisa de conserto.'],
      ['Relíquias', 'Itens únicos, com uma propriedade que nenhum outro tem e um preço ou maldição. Saem das criaturas de Rank B, A e S (as Relíquias de Criatura, logo abaixo), de eventos, de missões S e da Arma-Assinatura do Mago Artífice, 1 vez na vida.'],
    ],
    engastes: [
      ['Cristal Branco', '+0,5 Acréscimo no atributo do item'],
      ['Cristal Negro', '+1 Acréscimo no atributo do item; o dono ganha 1 de Corrupção por cena em que usa o item'],
      ['Cristal Dourado', 'Uma propriedade única, escrita com a Staff (só de evento)'],
    ],
    ressonancia: [
      ['Vínculo', '3 missões', 'O item toma a cor e o elemento da magia do dono.'],
      ['Nome', '8 missões', 'O dono batiza o item e escolhe 1 propriedade de uma lista, com a Staff.'],
      ['Despertar', '15 missões', '1 vez por cena, por 3 turnos, o item libera uma forma nova com +1 Acréscimo e uma habilidade escrita com a Staff. Um Mago Artífice com Forja Ressonante abre o Despertar.'],
    ],
    partes: [
      ['F e E', 'até Incomum'],
      ['D e C', 'até Rara'],
      ['B', 'até Épica'],
      ['A e S', 'até Obra-Prima'],
    ],
    tracos: TRACOS_CRIATURA,
    bot: 'No bot: /equipamento vincular, nomear, despertar, sobrecarga e partes; /profissao jornada para forjar com Parte, engastar e abrir o Despertar.',
  },
  compra: 'Comuns e Incomuns estão nas lojas de NPC; Raros, só com artesãos jogadores ou na Coroa; Épicos e Obras-Primas, só por Contrato de Encomenda. O Fosso vende de tudo, inclusive itens proibidos, por ×1,5 do preço de Mercado.',
};

export const terras = {
  texto: 'Em Diamond a terra é o bem mais disputado porque quase toda ela morreu. O jogador compra um lote, constrói o que o ofício precisa e paga para mantê-lo vivo. A falta de terra boa também explica a guerra: Diamond quer as terras férteis de Clover.',
  tipos: [
    ['Barraco', 'Os Veios', 'Qualquer um', '800 Yuls', 'Moradia; corta o custo de vida pela metade. Guarda 20 espaços.'],
    ['Lote Urbano', 'Qualquer cidade', 'Qualquer um', '3.000 (Veios), 10.000 (Lapidário), 20.000 (Coroa)', '1 construção. Guarda 40 espaços.'],
    ['Concessão de Mina', 'Os Veios', 'Nobreza, ou Plebe com Contrato com um nobre', '15.000 Yuls', 'Uma jazida Comum (ver Mineração). 2 construções.'],
    ['Estufa de Mana', 'O Lapidário', 'Nobreza e Realeza', '25.000 Yuls', 'Comida e ervas mesmo em terra morta. 3 construções.'],
    ['Feudo', 'A Coroa e a Fronteira', 'Realeza, ou General Brilhante como prêmio', 'Só por concessão do Rei (vale 100.000 para o imposto)', 'Vários lotes; cobra imposto de NPCs. 5 construções; guarda 100 espaços.'],
    ['Toca', 'O Fosso', 'Membros do Veio Negro', '2.000 Yuls, sem escritura', 'Esconderijo e loja ilegal; 1 construção, sem imposto. Guarda 20 espaços.'],
  ],
  vigor: [
    ['Morta', 'Nada brota.'],
    ['Exausta', 'Produz metade.'],
    ['Fraca', 'Produz o normal.'],
    ['Viva', 'Produz o dobro. Raríssima em Diamond; terras conquistadas em Clover nascem Vivas.'],
  ],
  vigorTexto: 'O Vigor sobe com um Cultivador de Estufa ou um Cristal Branco enterrado, e cai com eventos como a Colheita Cristalina.',
  construcoes: [
    ['Oficina', 'Produções 20% mais rápidas (soma com o Mago Artífice)', 'Ferreiro, Engenheiro', '2.000'],
    ['Loja', 'Vende aos mercadores com +10% (/loja vender no post da terra) e a jogadores pelo /negociar', 'Mercador, qualquer um', '2.500'],
    ['Estufa', 'Produz 2 Rações e 2 Ervas medicinais por semana (Estufa de Mana: +1 Erva rara; com Cultivador: +1 Erva medicinal)', 'Cultivador, Boticário', '3.000'],
    ['Laboratório', 'Pesquisa e refino de Cristais', 'Lapidador, Engenheiro', '5.000'],
    ['Consultório', 'Cirurgias e tratamento cobrado; cura 1 turno mais rápido', 'Médico', '4.000'],
    ['Armazém', 'Guarda Recursos sem limite e sem perda no Inverno da Fome', 'Mercador, Mineiro', '2.000'],
  ],
  manter: [
    ['Imposto territorial', '2% do valor da propriedade por semana, pago ao Tesouro.'],
    ['Atraso', '2 semanas sem pagar tiram uma construção; 4 semanas, a Coroa toma a terra.'],
    ['Proteção', 'O Veio Negro pode cobrar proteção nos Veios. Recusar abre uma missão de defesa.'],
    ['Herança', 'Uma terra pode ser vendida, arrendada ou deixada de herança por Contrato. Quando o personagem morre, ela vai para o próximo Marcado do mesmo jogador, com 50% de imposto.'],
  ],
};

export const economia = {
  texto: 'Tudo o que vem da terra está acabando em Diamond: comida, madeira, minério e Cristais ficam caros, e quem controla esses Recursos controla o reino.',
  moedas: [
    ['Yul', 'A moeda legal de todos os reinos. Tudo no bot é contado em Yuls.'],
    ['Cristais de Mana', 'Não são moeda, mas valem como ouro. A Coroa compra todo Cristal Branco por 3.000 Yuls; no Fosso pagam 4.000, sem perguntas.'],
    ['Antiméritos', 'A moeda do Veio Negro. Só vale no Fosso.'],
  ],
  riquezas: [
    ['Miserável', 'Menos de 200 Yuls', 'Guardas desconfiam; só consegue Contratos no Fosso'],
    ['Pobre', '200 a 2.000', 'Normal nos Veios'],
    ['Confortável', '2.000 a 20.000', 'Entra nas academias do Lapidário'],
    ['Rico', '20.000 a 200.000', 'Preços -5% com mercadores; alvo de extorsão'],
    ['Opulento', 'Mais de 200.000', 'Audiência com a Coroa; pode financiar missões'],
  ],
  riquezasTexto: 'O patrimônio (Yuls, Cristais, terras e itens) coloca o personagem numa faixa, que muda como os NPCs o tratam.',
  comercio: [
    ['Com NPC', 'Compra pelo preço de mercado e vende por metade.'],
    ['Entre jogadores', 'Livre, pelo bot, com o preço que combinarem. A venda paga o Dízimo.'],
    ['Loja própria', 'Uma Loja na própria terra vende aos mercadores com +10% sobre a venda normal (metade do preço, menos o Dízimo). No bot: /loja vender dentro do post da terra, ou /mercado vender.'],
  ],
  regioes: [
    ['Os Veios', '×0,8', '×1,5', '×1,3'],
    ['O Lapidário', '×1', '×1,2', '×1'],
    ['A Coroa', '×1,3', '×1', '×0,9'],
    ['O Fosso', '×1,2, sem imposto', '×1', '×1,5, inclusive proibidos'],
  ],
  eventos: 'Eventos mexem nos preços por um ciclo inteiro: no Inverno da Fome a comida vale ×3; na Colheita Cristalina o Cristal cai para ×0,7; na Ofensiva da Fronteira armas e poções valem ×2.',
  tesouro: 'O Tesouro da Coroa (240.000.000 Yuls, em queda) paga os soldos dos Generais e as recompensas das missões, e recebe os impostos. Se cair abaixo de 200.000.000 num evento, as recompensas em Yuls das missões dos Generais caem 25% até ele subir de novo.',
  impostos: [
    ['Dízimo', '10% Plebe, 15% Nobreza, 20% Realeza, sobre salário e venda', 'O bot, na hora'],
    ['Territorial', '2% do valor da propriedade por semana', 'O bot, toda semana'],
    ['Taxa de Cristal', '20% sobre Cristais vendidos fora da Coroa', 'Fiscais; no Fosso não há'],
  ],
  sonegar: 'Vender no Fosso não paga imposto. Quem é pego, por missão de General ou denúncia, paga o triplo ou vai preso.',
  contratosTexto: 'Um acordo entre personagens, registrado no bot e assinado pelos dois. Com um Notário presente, ele vale na Coroa; sem Notário, vale só entre as partes.',
  contratos: [
    ['Emprego', 'Um Mestre Ferreiro paga 60 Yuls por Jornada a um Aprendiz'],
    ['Empréstimo', '5.000 Yuls, devolvidos como 6.000 em 4 semanas'],
    ['Arrendamento', 'Usa a mina de um nobre e entrega metade do minério'],
    ['Encomenda', 'Uma espada Rara por 4.000 Yuls, entregue em 2 semanas'],
    ['Escolta', 'Protege uma carga até a Fronteira'],
    ['Sociedade', 'Dois sócios dividem o lucro de uma Loja'],
    ['Venda de Terra', 'A terra passa ao comprador quando ele assina e paga'],
  ],
  quebra: 'Quebrar um Contrato registrado dá multa igual ao valor dele, paga à outra parte, e marca a ficha: nenhum Contrato com Notário por 4 semanas. Um Contrato proposto e não assinado expira em 3 dias, e o bot avisa as duas partes quando um prazo está perto.',
  recursos: [
    ['Carvão', 'Comum', 'Minas', '5'],
    ['Ferro Cinzento', 'Comum', 'Minas', '10'],
    ['Água limpa (barril)', 'Comum', 'Poços, Estufas', '10'],
    ['Ração (1 semana)', 'Comum', 'Estufas, caça', '30'],
    ['Erva medicinal', 'Comum', 'Estufas', '25'],
    ['Couro de Besta', 'Comum', 'Caça', '50'],
    ['Madeira', 'Incomum', 'Fronteira, importada de Clover', '60'],
    ['Cobre Rúnico', 'Incomum', 'Minas Pobres a Ricas', '40'],
    ['Quartzo de Mana', 'Incomum', 'Minas Ricas', '80'],
    ['Pó de Cristal', 'Incomum', 'Refino, Achados', '150'],
    ['Erva rara', 'Rara', 'Estufa de Mana', '120'],
    ['Parte Mágica de Criatura', 'Rara', 'Caça de criaturas mágicas', '300'],
    ['Disco Bruto (em branco)', 'Incomum', 'Veio Negro, no Fosso', '150'],
    ['Disco Lapidado (em branco)', 'Rara', 'Oficinas do Lapidário', '400'],
    ['Ferro Estelar', 'Rara', 'Veios Virgens, meteoritos', '400'],
    ['Obsidiana Viva', 'Épica', 'Minas Profundas', '1.200'],
    ['Cristal Branco', 'Rara', 'Achados, missões C e B', '3.000'],
    ['Cristal Negro', 'Épica', 'Minas Profundas, missões A', '25.000'],
    ['Cristal Dourado', 'Lenda', 'Só em evento', 'Não se vende'],
  ],
  custoVida: [
    ['Os Veios', '50 Yuls por semana'],
    ['O Lapidário', '200 Yuls por semana'],
    ['A Coroa', '600 Yuls por semana'],
    ['O Fosso', '50 Yuls por semana'],
  ],
  cobranca: 'O bot cobra tudo de uma vez toda segunda-feira, à meia-noite de Brasília: o custo de vida da região onde o Marcado mora e o imposto de cada terra. A produção das Estufas entra na mesma hora.',
  desnutrido: 'Quem não paga o sustento fica Desnutrido: uma casa de Ferimento I fica marcada até ele comer. Um Barraco próprio corta o custo pela metade. É assim que a fome dos Veios aparece na ficha, não só no texto.',
};

// Glossário: termo, definição curta, página (e seção) onde está a regra.
export const glossario = [
  ['Achado', 'Recurso garantido a cada 10 Jornadas na mesma jazida.', 'mineracao#jazidas'],
  ['Acréscimo', 'Valor extra num atributo, a partir de 0,1. Classes, Traços e Conhecimentos dão no máximo 1 por aplicação; 10 sobem uma classificação.', 'atributos#acrescimos'],
  ['Afinidade', 'Quando o ambiente favorece a magia: +1 Acréscimo.', 'mana'],
  ['Agravamento', 'Ferimento sem tratamento que piora sozinho.', 'ferimentos#agravamento'],
  ['Alma Indomável', 'Traço que abre o Feitiço de Alma.', 'milagres#feitico-de-alma'],
  ['Antiméritos', 'A moeda de honra do Veio Negro, as Estrelas Negras.', 'generais'],
  ['Cápsula de Conhecimento', 'Compra de um Conhecimento sem estudar.', 'conhecimentos#capsulas'],
  ['Classe de Mago', 'O estilo de combate do personagem.', 'classes'],
  ['Classe Social', 'Plebe, Nobreza ou Realeza: define região, dinheiro e atributos iniciais.', 'familias'],
  ['Classificação', 'Patamar de um atributo físico, de Comum a Transcendental.', 'atributos'],
  ['Concessão', 'Direito de explorar uma jazida, dado pela Coroa por Contrato.', 'mineracao#prospeccao'],
  ['Confronto', 'Comparação sem dados: classificação, depois Acréscimos, depois circunstâncias.', 'atributos#confronto'],
  ['Contrato', 'Acordo entre personagens registrado no bot.', 'economia#contratos'],
  ['Controle Mágico', 'Precisão no uso da mana, de 0 a 100%.', 'atributos'],
  ['Cristal de Mana', 'Branco, Negro ou Dourado: exigido nos Estágios altos e valioso no Mercado.', 'progressao'],
  ['Custo de vida', 'Sustento semanal: 50, 200 ou 600 Yuls conforme a região.', 'economia#recursos'],
  ['Desnutrido', 'Quem não paga o sustento: uma casa de Ferimento I marcada.', 'economia#recursos'],
  ['Dízimo', 'Imposto sobre salário e venda: 10, 15 ou 20%.', 'economia#impostos'],
  ['Encantamento', 'Efeito gravado num item com Pó de Cristal.', 'itens#encantamentos'],
  ['Estágio', 'Nível de poder do personagem, do 9º ao 1º.', 'progressao'],
  ['Exaustão Mágica', 'Mana zero: -1 classificação nos atributos físicos.', 'mana'],
  ['Feitiço de Alma', 'Técnica única que dobra as regras da própria magia.', 'milagres#feitico-de-alma'],
  ['Ferimento', 'Dano de I (Leve) a IV (Crítico), marcado na Trilha.', 'ferimentos'],
  ['Ápice', 'O último nó de um ramo da trilha de Classe; um por personagem, no 3º Estágio.', 'classes#trilha'],
  ['Alcance', 'Até onde a magia chega depois de sair. Cresce a cada Estágio.', 'estagios'],
  ['Ponto de Trilha', 'Ponto para abrir um nó da árvore da Classe: 13 até o 1º Estágio, mais até 2 de Feito.', 'classes#trilha'],
  ['Grimório', 'O livro que guarda os feitiços.', 'magia'],
  ['Jazida', 'Mina com grau e Reserva; rende Recursos por Jornada.', 'mineracao#jazidas'],
  ['Jornada de Trabalho', 'Post de 500 caracteres por ciclo que paga o salário do ofício.', 'profissoes#regras'],
  ['Licença', 'Permissão para exercer um ofício, emitida pela Corporação.', 'profissoes#regras'],
  ['Maestria', 'Domínio de um feitiço, de 0 a 3.', 'magia'],
  ['Méritos', 'A moeda de honra dos Generais Brilhantes.', 'generais'],
  ['Milagre', 'Bênção rara que muda as regras do personagem. Até dois por Marcado; cada um em até três Marcados.', 'milagres'],
  ['Minas Profundas', 'Expedições de Rank D a A abaixo das galerias esgotadas.', 'mineracao#minas-profundas'],
  ['Obra-Prima', 'A qualidade máxima de um item: +2 Acréscimos.', 'itens#qualidade'],
  ['Poder Mágico', 'De I a VI: o nível é o número de Acréscimos da magia.', 'atributos'],
  ['Pó de Cristal', 'Recurso que paga os encantamentos.', 'economia#recursos'],
  ['Qualidade', 'Comum, Incomum, Rara, Épica ou Obra-Prima.', 'itens#qualidade'],
  ['Recursos', 'Materiais da economia: minério, cristal, comida, ervas.', 'economia#recursos'],
  ['Reserva', 'Quantas Jornadas uma jazida aguenta antes de descer um grau.', 'mineracao#jazidas'],
  ['Marcado', 'Alma de outro reino que renasce em Diamond com uma Marca no corpo. Todo personagem é um Marcado.', 'mundo'],
  ['Sequela', 'Marca permanente de quem sobrevive a um Ferimento IV sem cirurgia.', 'ferimentos#agravamento'],
  ['Sincronia', 'Vínculo entre dois ou três personagens forjado em perigo.', 'milagres'],
  ['Técnica de Mana', 'Uso da mana fora do Grimório, como Percepção ou Zona de Mana.', 'mana#tecnicas'],
  ['Disco', 'Runa gravada em cristal e engastada no corpo; faz uma coisa só, sem gastar Mana.', 'discos'],
  ['Encaixe', 'Quantos Discos o corpo aguenta: 2, mais 1 no 6º e no 3º Estágio.', 'discos#regras'],
  ['Rejeição', 'O peso de um Disco no corpo; passar do limite causa Cristalização.', 'discos#regras'],
  ['Instabilidade', 'Marcas de uso dos Discos fortes; no limite, o efeito colateral acontece.', 'discos#regras'],
  ['Respiração de Mana', 'Técnica de Diamond que tira mana do pó de cristal do ar.', 'mana#diamond'],
  ['Técnica Rúnica', 'Técnica que leva a Matriz Rúnica mais longe: runas condicionais, inscritas, em cadeia.', 'mana#runas'],
  ['Traço', 'Talento menor: até 3, nenhum com mais de 1 Acréscimo.', 'milagres'],
  ['Trilha de Ferimentos', 'A barra de vida: 3 Leves, 2 Moderados, 1 Grave, 1 Crítico.', 'ferimentos#trilha'],
  ['Vigor', 'O quanto uma terra produz: Morta, Exausta, Fraca ou Viva.', 'terras#vigor'],
  ['Yul', 'A moeda de todos os reinos.', 'economia#moedas'],
  ['Forte Mana', 'Lugar onde a mana é densa: Concentração em dobro e Treino de Controle +2% (+3% nas Câmaras de Mana).', 'mapa#zonas'],
  ['Mana Rala', 'Lugar de mana fraca, como o Fosso: a Respiração de Mana rende pouco.', 'mapa#zonas'],
  ['Mana Morta', 'Lugar onde a mana morreu: sem Concentração e sem Treino de Controle.', 'mapa#zonas'],
  ['Placa', 'A mensagem fixada de cada lugar de RP: quem entra, mana, perigo, ofícios e terras.', 'mapa#placas'],
  ['Viagem', 'Ir de uma região a outra com o /viajar: de 2 a 70 minutos reais.', 'mapa#viagem'],
  ['Aparição', 'Criatura que surge sozinha num lugar com Perigo, 8 vezes por dia.', 'criaturas#aparicoes'],
  ['Carga', 'Quantos espaços o Marcado carrega, pela Força.', 'itens#carga'],
  ['Bolsa', 'Onde ficam os giros e recompensas de Boost, do Passe e dos eventos.', 'comecar#apoio'],
];

/* ==========================================================================
   Sistemas exclusivos de Diamond (2026-11-05): Discos de Engaste, Técnicas
   de Mana de Diamond e Técnicas Rúnicas. Aprovados pelo Silas no documento.
   ========================================================================== */

export const discos = {
  texto: 'O Lapidário aprendeu a cortar Cristais de Mana em discos finos e gravar neles uma runa. Um disco engastado no corpo (nuca, antebraço, peito, olho) faz uma coisa só, sempre, sem gastar a Mana do dono. Os Generais Brilhantes saem da Forja cheios deles, a Nobreza compra discos lapidados e a Plebe dos Veios se vira com discos brutos do Veio Negro.',
  regras: [
    ['Encaixes', 'Todo corpo aguenta 2 discos. +1 Encaixe no 6º Estágio e +1 no 3º.'],
    ['Rejeição', 'Cada disco tem Rejeição de 1 a 3. O corpo aguenta Rejeição 5, +1 por classificação de Resistência acima de Comum.'],
    ['Cristalização', 'Passar do limite de Rejeição deixa uma Sequela permanente: a pele em volta do disco vira cristal e o personagem perde 5% de Controle por ponto acima.'],
    ['Instabilidade', 'Os discos mais fortes ganham 1 marca a cada uso. Quando as marcas chegam ao limite do disco, o efeito colateral acontece na hora. As marcas somem no começo de cada ciclo. É um contador, não sorte: o jogador sempre sabe quanto falta.'],
    ['Sobrecarga', '1 vez por cena, o disco rende o dobro por 1 turno. Custa 1 Ferimento I na hora e conta 2 marcas de Instabilidade.'],
    ['Engaste e Desengaste', 'Com Cirurgia Arcana, Conhecimento Científico ou a Bancada de Discos do Mago Artífice, em 1 cena fora de combate. Tirar um disco não devolve o Encaixe até o fim do ciclo.'],
    ['Clínica de Engaste', 'Sem cirurgião por perto, a clínica do Lapidário engasta em você pelo preço da lapidação mais 150 Yuls (/disco clinica). Discos Brutos e Ilegais, só na banca do Veio Negro, no Fosso.'],
    ['Disco Virgem', 'O cristal já cortado, sem runa. Com um no inventário, o engaste sai 400 Yuls mais barato; um Disco Bruto paga o Bruto. O Lapidador faz o Virgem e o Contrabandista faz o Bruto na Jornada; o Balcão do Ateliê e o Câmbio do Fosso vendem. Troca e vende como qualquer Recurso.'],
    ['Núcleo de Besta', 'Criaturas de Rank B e A largam 1 Núcleo de Besta para cada um do grupo que as vence (Rank S: 2). O Lapidador Oficial transforma Núcleo + Fio Rúnico num Disco Bestial, e o Balcão do Ateliê compra os dois.'],
    ['Valem no bot', 'Cartógrafo: viagens 25% mais curtas (soma com o Estribo). Lente de Mana: +1 pista ao investigar segredos mágicos. Leitor de Runas e Chave-Mestra valem como Arcanologia e Selamento nos segredos. Sentinela: aviso no privado 5 minutos antes de uma criatura aparecer. Disco Fantasma: as sentinelas da facção inimiga não notam você.'],
    ['Sem Acréscimos', 'Nenhum disco da lista dá Acréscimo. Eles dão funções: sentidos, memória, mana guardada, truques. A exceção são os Discos Autorais do Mago Artífice (até +1, num atributo físico).'],
  ],
  lapidacao: [
    ['Bruto', 'Veio Negro, no Fosso', '+1', '150 Yuls'],
    ['Lapidado', 'Oficinas do Lapidário', 'Normal', '400 Yuls'],
    ['Facetado', 'Libardirt e contratos da Coroa', 'Normal, efeito +50%', '1.200 Yuls + Pó de Cristal'],
    ['Brilhante', 'A Forja, eventos e o Arsenal Vivo do Mago Artífice', '-1', 'Não está à venda; o Artífice com Arsenal Vivo lapida por 1.200 Yuls e 2 Pós de Cristal'],
  ],
  linhas: [
    ['Sentidos', 'O que o corpo não percebe sozinho.'],
    ['Mente', 'Memória, línguas mortas e conversa à distância.'],
    ['Transporte', 'Para quem cruza o reino seco.'],
    ['Mana', 'Mana guardada, feitiços prontos e gravados.'],
    ['Corpo', 'Aguentar o que mataria um corpo comum.'],
    ['Ilegal', 'Apreendidos pela Guarda da Coroa. Ser pego com um dá multa ou missão punitiva.'],
  ],
  lista: [
    { nome: 'Lente de Mana', linha: 'Sentidos', onde: 'Olho', rejeicao: 1, efeito: 'Vê o fluxo de mana a até 30 m e nota feitiços sendo preparados.' },
    { nome: 'Olho Térmico', linha: 'Sentidos', onde: 'Olho', rejeicao: 1, efeito: 'Enxerga calor através de fumaça, poeira e escuridão.' },
    { nome: 'Sentinela', linha: 'Sentidos', onde: 'Nuca', rejeicao: 1, efeito: 'Acorda o dono quando algo com mana chega a 20 m; ninguém o pega dormindo.' },
    { nome: 'Disco de Pulso', linha: 'Sentidos', onde: 'Ouvido', rejeicao: 1, efeito: 'Ouve batimentos a até 5 m: percebe medo, pressa e nervosismo. Não detecta mentira.' },
    { nome: 'Leitor de Runas', linha: 'Sentidos', onde: 'Olho', rejeicao: 1, efeito: 'Lê qualquer runa, escrita antiga e as pinturas das cavernas; vê quantos turnos faltam para uma runa armada disparar.' },
    { nome: 'Disco de Memória', linha: 'Mente', onde: 'Nuca', rejeicao: 2, efeito: 'Guarda 1 Conhecimento Comum tirado de uma Cápsula de Conhecimento.' },
    { nome: 'Cartógrafo', linha: 'Mente', onde: 'Nuca', rejeicao: 1, efeito: 'Grava toda rota percorrida; o dono nunca se perde e desenha mapas exatos.' },
    { nome: 'Registrador', linha: 'Mente', onde: 'Olho', rejeicao: 2, efeito: 'Grava 1 cena com imagem e som; vale como prova em Contratos e julgamentos.' },
    { nome: 'Âncora', linha: 'Mente', onde: 'Nuca', rejeicao: 2, efeito: '1 vez por cena, ignora uma ilusão, um sono ou um controle mental.' },
    { nome: 'Par Ressonante', linha: 'Mente', onde: 'Ouvido', rejeicao: 1, efeito: 'Vendido em pares: os dois portadores falam pela mente a até 1 km.' },
    { nome: 'Estribo', linha: 'Transporte', onde: 'Perna', rejeicao: 2, efeito: 'Liga o portador a uma montaria, carroça ou barco: o veículo anda o dobro e não cansa, e viagens entre regiões de Diamond levam metade do tempo.' },
    { nome: 'Bateria de Mana', linha: 'Mana', onde: 'Peito', rejeicao: 3, efeito: 'Guarda até 100 de Mana para usar depois; recarrega fora de combate.', instavel: '3 descargas no ciclo: explode. Ferimento III no peito, a Mana guardada se perde e o disco quebra.' },
    { nome: 'Conduíte', linha: 'Mana', onde: 'Antebraço', rejeicao: 2, efeito: '1 feitiço escolhido custa 15% menos Mana.' },
    { nome: 'Gatilho', linha: 'Mana', onde: 'Antebraço', rejeicao: 2, efeito: 'Guarda 1 feitiço próprio já pronto e solta como reação, sem gastar o turno.', instavel: '3 marcas: o feitiço guardado dispara sozinho, no turno que o narrador escolher.' },
    { nome: 'Disco de Gravação', linha: 'Mana', onde: 'Antebraço', rejeicao: 3, efeito: 'Grava 1 feitiço de outra pessoa, lançado como do 8º Estágio ou abaixo (com permissão dela); usa 1 vez por cena.', instavel: '2 marcas: o feitiço sai descontrolado e acerta o alvo mais próximo, aliado ou não.' },
    { nome: 'Selo', linha: 'Mana', onde: 'Mão', rejeicao: 1, efeito: 'Marca uma porta, um baú ou um grimório: só o dono abre sem arrombar.' },
    { nome: 'Filtro', linha: 'Corpo', onde: 'Peito', rejeicao: 1, efeito: 'Imune a gás de mina, poeira tóxica e venenos comuns.' },
    { nome: 'Hemostático', linha: 'Corpo', onde: 'Peito', rejeicao: 2, efeito: 'Ferimentos III não sangram por 1 cena: o Agravamento para.' },
    { nome: 'Disco Bestial', linha: 'Corpo', onde: 'Antebraço', rejeicao: 2, efeito: 'Feito de um Núcleo de Besta: guarda uma versão pequena da Habilidade Natural da criatura de onde veio o Núcleo. Pede 1 Disco Bestial do Lapidador no inventário para engastar.' },
    { nome: 'Coração de Reserva', linha: 'Corpo', onde: 'Peito', rejeicao: 2, efeito: 'Ao chegar no Ferimento IV, fica de pé por mais 2 turnos antes de cair.', instavel: '1 uso: depois disso o disco racha e precisa ser trocado.' },
    { nome: 'Disco Fantasma', linha: 'Ilegal', onde: 'Nuca', rejeicao: 2, efeito: 'Esconde a mana do dono de quem sente mana.' },
    { nome: 'Mímico', linha: 'Ilegal', onde: 'Rosto', rejeicao: 3, efeito: 'Cópia total de alguém que o portador tocou: rosto, corpo, voz, cheiro e assinatura de mana, por 1 cena. Só não copia a magia nem as memórias.', instavel: '2 marcas: o portador se perde na cópia e, por 1 cena, acredita ser a pessoa copiada.' },
    { nome: 'Chave-Mestra', linha: 'Ilegal', onde: 'Mão', rejeicao: 2, efeito: 'Abre Selos e fechaduras comuns em 1 turno.' },
    { nome: 'Disco Berserk', linha: 'Ilegal', onde: 'Nuca', rejeicao: 3, efeito: 'Sobrecarga sem custo de Ferimento, mas o dono não distingue aliado de inimigo naquele turno.', instavel: '2 marcas: apaga e acorda com Ferimento II, sem lembrar a cena.' },
  ],
};

export const tecnicasDiamond = {
  texto: 'O reino secou e a mana no ar ficou rala. Quem vive aqui aprendeu a tirar mana de onde quase não tem. Seguem as regras das outras Técnicas de Mana (Treinos de Técnica; Elfos e Anomalia Mágica pela metade). Estrangeiros não as aprendem.',
  lista: [
    { nome: 'Respiração de Mana', estagio: '9º', controle: '10%', quem: 'Qualquer Marcado', texto: 'Respira o pó de cristal do ar e recupera 3% de Mana por turno sem lançar feitiço (6% numa Zona de Forte Mana). Fora de Diamond, onde a mana é densa, fica Embriagado de Mana: -5% de Controle até se acostumar (3 cenas). Com uma Bateria de Mana engastada, o que passar do máximo vai para a bateria.' },
    { nome: 'Corpo Seco', estagio: '9º', controle: '10%', quem: 'Só Plebe, ou quem viveu 1 mês real nos Veios', texto: 'O corpo aprende a gastar quase nada: aguenta 3 dias sem comida e água sem ficar Desnutrido, e a parte de comida do custo de vida cai pela metade.' },
    { nome: 'Eco de Veio', estagio: '6º', controle: '30%', quem: 'Qualquer Marcado', texto: 'Encosta a mão na pedra e sente o que se move a até 50 m pela vibração da mana no chão. Na Mineração, revela o grau de uma jazida sem gastar Jornada.' },
    { nome: 'Passo Cintilante', estagio: '6º', controle: '30%', quem: 'Qualquer Marcado', texto: 'Solta mana pelas solas e reaparece a até 10 m, como reação. No máximo 2 vezes por cena e nunca em turnos seguidos. Custa 20 de Mana e dobra no segundo uso da cena (40).' },
    { nome: 'Couraça de Pó', estagio: '5º', controle: '40%', quem: 'Qualquer Marcado', texto: 'Junta o pó de cristal do ar numa casca na pele por 3 turnos: o primeiro Ferimento I de cada turno é anulado. 20 de Mana por turno; não funciona molhado.' },
    { nome: 'Sede de Cristal', estagio: '7º', controle: '20%', quem: 'Qualquer Marcado', texto: 'Gasta 1 Pó de Cristal do inventário para recuperar 15% de Mana, fora do turno. No máximo 3 vezes por cena.' },
    { nome: 'Olho de Lapidário', estagio: '6º', controle: '30%', quem: 'Qualquer Marcado', texto: 'Vê a qualidade de um item, os discos engastados de alguém (nome e lapidação) e a Rejeição que eles somam.' },
    { nome: 'Sangue Cristalino', estagio: '3º', controle: '60%', quem: 'Qualquer Marcado', texto: 'O corpo aceita o cristal: cada disco engastado tem -1 de Rejeição (mínimo 1).' },
    { nome: 'Eco Profundo', estagio: '4º', controle: '55%', quem: 'Quem domina Eco de Veio', requer: 'Eco de Veio', avancada: true, texto: 'Sente pela pedra a até 200 m e ouve conversas através de paredes de rocha. Na Mineração, revela também a Reserva da jazida.' },
    { nome: 'Rastro Cintilante', estagio: '4º', controle: '55%', quem: 'Quem domina Passo Cintilante', requer: 'Passo Cintilante', avancada: true, texto: 'O Passo Cintilante vai a 20 m, leva junto um aliado que você toca e sai até 3 vezes por cena sem dobrar o custo (20 de Mana). Continua nunca em turnos seguidos.' },
    { nome: 'Couraça de Cristal', estagio: '3º', controle: '65%', quem: 'Quem domina Couraça de Pó', requer: 'Couraça de Pó', avancada: true, texto: 'A casca dura 5 turnos e funciona molhada. Anula o primeiro Ferimento I de cada turno, ou um Ferimento II uma vez por cena. 25 de Mana por turno.' },
  ],
};

export const runas = {
  texto: 'Um disco é uma runa gravada em cristal. Diamond leva a Matriz Rúnica mais longe que qualquer reino: os runistas do Lapidário gravam runas em pedra, em metal (Cobre e Fio Rúnico) e no próprio corpo. Tudo aqui parte da Matriz Rúnica (6º Estágio, Controle 30%, até 5 runas preparadas). Quem tem o Milagre Insignificância aprende estas técnicas sem o requisito de Estágio.',
  lista: [
    { nome: 'Leitura Rúnica', estagio: '8º', controle: '15%', texto: 'Lê runas alheias: sabe o que cada uma faz e quando dispara. Com 1 turno de toque, desarma uma runa de quem está no seu Estágio ou abaixo. Não exige a Matriz.' },
    { nome: 'Runa Condicional', estagio: '6º', controle: '30%', texto: 'A runa dispara sozinha quando uma condição declarada acontece ("quando alguém abrir esta porta", "quando eu cair"). Fica armada até o fim da cena.' },
    { nome: 'Inscrição', estagio: '5º', controle: '40%', texto: 'Grava a runa numa parede, arma ou objeto, e ela dura 1 semana real. Serve para armadilhas, proteção de Terras e armas com feitiço. Custa 1 Fio Rúnico por runa.' },
    { nome: 'Runa em Cadeia', estagio: '5º', controle: '40%', texto: 'Liga até 3 runas preparadas: quando uma dispara, as outras disparam juntas no mesmo turno.' },
    { nome: 'Selo Rúnico', estagio: '4º', controle: '50%', texto: 'Grava uma runa de selo num grimório, num feitiço ativo ou numa criatura: o alvo fica selado por 3 turnos, ou até alguém desarmar a runa. Custa 2 runas da Matriz.' },
    { nome: 'Voto de Cristal', estagio: '4º', controle: '50%', texto: 'Grava no próprio corpo uma runa de restrição declarada em cena (ex.: "só uso um feitiço nesta luta"). Enquanto cumprir, um feitiço escolhido dobra de alcance ou custa metade da Mana. Quebrar o voto racha a runa: Ferimento II na hora.' },
    { nome: 'Runa de Disco', estagio: '5º', controle: '40%', texto: 'Grava uma runa da Matriz num disco engastado: o disco dispara o próprio efeito sozinho quando a condição declarada acontece. Não conta marca de Instabilidade nesse disparo.' },
    { nome: 'Círculo Rúnico', estagio: '3º', controle: '60%', texto: 'Ritual de 3 turnos que cobre um lugar inteiro (uma casa, uma Terra, um acampamento): alarme, proteção ou selo contra entrada por 1 semana real. Custa 3 Fios Rúnicos.' },
  ],
};

// Técnicas de Caçada: nascem de quem vive atrás das criaturas que aparecem nos chats de RP.
export const tecnicasCacada = {
  texto: 'Técnicas de quem caça as criaturas que aparecem nos chats de RP. Seguem as regras das outras Técnicas de Mana.',
  lista: [
    { nome: 'Faro de Besta', estagio: '8º', controle: '15%', texto: 'Sente criaturas a até 1 km. Quando uma criatura aparece num chat de RP da sua região, você sabe o Rank dela antes de entrar na cena.' },
    { nome: 'Ritmo de Caça', estagio: '5º', controle: '40%', texto: 'Contra criaturas, o primeiro golpe ou feitiço da cena não pode ser esquivado. Contra Rank S, só depois de 1 turno estudando o bicho.' },
  ],
};

// Técnicas Proibidas: só se aprendem no Fosso. Nunca há mentor nem Pergaminho à venda; a Staff dá pela cena.
export const tecnicasProibidas = {
  texto: 'Técnicas que a Coroa caça. Só se aprendem no Fosso: por um segredo do /investigar, com o Veio Negro ou numa cena da Staff, que dá a Técnica direto. Ser visto usando uma rende cartaz no Mural.',
  lista: [
    { nome: 'Queima de Vida', estagio: '5º', controle: '40%', texto: 'Queima o próprio corpo como combustível: toma 1 Ferimento I e recupera 20% de Mana na hora. No máximo 2 vezes por cena.' },
    { nome: 'Sorver', estagio: '3º', controle: '60%', texto: 'Ao tocar um alvo caído ou preso, tira até 15% da Mana dele e soma à sua. 1 vez por alvo por cena.' },
  ],
};

// Ordem de leitura para quem acabou de chegar.
export const comecePorAqui = [
  ['mundo', 'Onde você vai acordar.'],
  ['familias', 'Quem a sua alma foi.'],
  ['atributos', 'Como se luta sem dados.'],
  ['profissoes', 'Como se vive em Diamond.'],
  ['comecar', 'Como criar o personagem.'],
];

export const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

