// Colmeia Feliz — fase 3 ("motivos para voltar"): estações do hemisfério sul, presente do dia, Seu Bento,
// Museu das Abelhas, Projetos da Vila, oficinas, Feira da Vila e área dos pais. Só dados e textos (pt, en, es).
(function () {
  const C = window.CF2, V = C.V = {};
  // estações pelo mês (0 = janeiro), hemisfério sul
  V.SEA = {
    ver: { ic: '☀️', n: ['Verão', 'Summer', 'Verano'], m: [11, 0, 1] },
    out: { ic: '🍂', n: ['Outono', 'Autumn', 'Otoño'], m: [2, 3, 4] },
    inv: { ic: '❄️', n: ['Inverno', 'Winter', 'Invierno'], m: [5, 6, 7] },
    pri: { ic: '🌸', n: ['Primavera', 'Spring', 'Primavera'], m: [8, 9, 10] }
  };
  // meses em que cada planta costuma florir no Sudeste e no Sul do Brasil: na florada ela dá mais néctar
  V.BLO = {
    laranjeira: [8, 9], macieira: [8, 9], jabuticabeira: [7, 8], mangueira: [6, 7, 8], pitangueira: [8, 9, 10],
    assapeixe: [5, 6, 7], margarida: [9, 10, 11], girassol: [11, 0, 1], trevo: [8, 9, 10], maracuja: [10, 11, 0, 1],
    cosmos: [0, 1, 2], manjericao: [11, 0, 1, 2], alecrim: [8, 9, 10, 11],
    // árvores nativas (fase 5): ipê-roxo e ingá no inverno, pau-brasil e araçá na primavera, manacá e jerivá no verão
    inga: [6, 7, 8], ipeRoxo: [5, 6, 7, 8], araca: [8, 9, 10, 11], jeriva: [11, 0, 1, 2, 3], pauBrasil: [8, 9, 10], manaca: [10, 11, 0, 1]
  };
  // árvores do cenário que florescem na estação (ipês, quaresmeira, flamboyant)
  V.SCN = [
    { m: [1, 2, 3], n: ['quaresmeira', 'glory tree', 'quaresmeira'], c: [0x9b59d0, 0x8247b8] },
    { m: [5, 6], n: ['ipê-roxo', 'pink trumpet tree', 'lapacho rosado'], c: [0xd27fd8, 0xb966c6] },
    { m: [7, 8], n: ['ipê-amarelo', 'yellow trumpet tree', 'lapacho amarillo'], c: [0xffd23f, 0xf5c400] },
    { m: [9], n: ['ipê-branco', 'white trumpet tree', 'lapacho blanco'], c: [0xffffff, 0xf1f1f1] },
    { m: [10, 11, 0], n: ['flamboyant', 'flame tree', 'flamboyán'], c: [0xff5a36, 0xe8452c] }
  ];
  // presente do dia: a mesma lista em roda, sem sorteio e sem sequência que zera
  V.GIFT = ['seed', 'coin', 'deco', 'pol', 'seed', 'coin', 'prp'];
  V.GDECO = ['vaso', 'floreira', 'lanterna', 'placa', 'pedras', 'toco', 'caminho', 'cerca', 'bebedouro', 'cogumeloLuz'];

  // museu: salas e o que entra em cada uma (as abelhas e plantas vêm do jogo; os bichos ficam aqui)
  V.ROOMS = [
    { k: 'abelhas', ic: '🐝', n: ['Abelhas', 'Bees', 'Abejas'], rw: 'vitrineFavo' },
    { k: 'flores', ic: '🌼', n: ['Flores', 'Flowers', 'Flores'], rw: 'arcoFlores' },
    { k: 'arvores', ic: '🌳', n: ['Árvores', 'Trees', 'Árboles'], rw: 'pomarMini' },
    { k: 'bichos', ic: '🦋', n: ['Bichos', 'Animals', 'Animales'], rw: 'ninhoGrande' }
  ];
  // borboletas e passarinhos: quando aparecem (q) e um fato curto e verdadeiro
  V.BUG = {
    monarca: { c: 0xff8a1f, q: 'sempre', n: ['Borboleta-monarca', 'Monarch butterfly', 'Mariposa monarca'], f: ['Tem asas laranja com veias pretas. A lagarta come a planta oficial-de-sala.', 'Orange wings with black veins. The caterpillar eats milkweed.', 'Alas naranjas con venas negras. La oruga come algodoncillo.'] },
    amarela: { c: 0xffd23f, q: 'sempre', n: ['Borboleta-amarela', 'Cloudless sulphur', 'Mariposa amarilla'], f: ['Gosta de pousar na lama molhada para beber água e sais.', 'Likes to land on wet mud to drink water and salts.', 'Le gusta posarse en el barro mojado para beber agua y sales.'] },
    couve: { c: 0xffffff, q: 'sempre', n: ['Borboleta-da-couve', 'Great southern white', 'Mariposa de la col'], f: ['É branquinha, e a lagarta dela come folhas de couve.', 'It is white, and its caterpillar eats kale leaves.', 'Es blanca, y su oruga come hojas de col.'] },
    julia: { c: 0xff6a2a, q: 'maracuja', n: ['Borboleta-júlia', 'Julia butterfly', 'Mariposa julia'], f: ['A lagarta dela come folhas de maracujá. Plante maracujá para ver a júlia!', 'Its caterpillar eats passion vine leaves. Plant passion flowers to see it!', 'Su oruga come hojas de maracuyá. ¡Planta maracuyá para verla!'] },
    morpho: { c: 0x3d7dff, q: 'fruta', n: ['Morpho-azul', 'Blue morpho', 'Morfo azul'], f: ['O azul das asas não é tinta: são escamas minúsculas que refletem a luz. Ela come fruta madura.', 'The blue is not paint: tiny scales reflect the light. It eats ripe fruit.', 'El azul no es pintura: escamas diminutas reflejan la luz. Come fruta madura.'] },
    estaladeira: { c: 0x9aa8b8, q: 'frutas', n: ['Borboleta-estaladeira', 'Cracker butterfly', 'Mariposa chasqueadora'], f: ['Faz um estalo com as asas quando voa e pousa de cabeça para baixo nos troncos.', 'Makes a cracking sound with its wings and rests head-down on tree trunks.', 'Hace un chasquido con las alas y se posa cabeza abajo en los troncos.'] }
  };
  V.BIRD = {
    sabia: { c: 0x8a7a5a, b: 0xe08a3a, q: 'sempre', n: ['Sabiá-laranjeira', 'Rufous-bellied thrush', 'Zorzal colorado'], f: ['É a ave-símbolo do Brasil e canta muito na primavera.', 'It is the national bird of Brazil and sings a lot in spring.', 'Es el ave símbolo de Brasil y canta mucho en primavera.'] },
    bemtevi: { c: 0x7a5a3a, b: 0xf6d32d, q: 'sempre', n: ['Bem-te-vi', 'Great kiskadee', 'Bienteveo'], f: ['O nome vem do canto, que parece dizer "bem-te-vi".', 'Its name comes from its call, which sounds like "bem-te-vi".', 'Su nombre viene de su canto, que suena como "bien-te-veo".'] },
    ticotico: { c: 0x8a6a4a, b: 0xd8cfc0, q: 'sempre', n: ['Tico-tico', 'Rufous-collared sparrow', 'Chingolo'], f: ['Tem um topetinho e cata sementes no chão.', 'It has a little crest and picks seeds from the ground.', 'Tiene un copete pequeño y busca semillas en el suelo.'] },
    sanhaco: { c: 0x8fa8c8, b: 0xb8c8dc, q: 'fruta', n: ['Sanhaço-cinzento', 'Sayaca tanager', 'Celestino'], f: ['Adora frutas maduras. Aparece quando as árvores dão fruta.', 'It loves ripe fruit. It shows up when the trees have fruit.', 'Le encanta la fruta madura. Aparece cuando los árboles tienen fruta.'] },
    tie: { c: 0xc8102e, b: 0xd82a40, q: 'agua', n: ['Tiê-sangue', 'Brazilian tanager', 'Tangara sangre'], f: ['Só existe no Brasil. O macho é vermelho bem forte. Gosta de bebedouro.', 'It lives only in Brazil. The male is bright red. It likes bird baths.', 'Solo vive en Brasil. El macho es rojo intenso. Le gustan los bebederos.'] },
    beijaflor: { c: 0x2fbf71, b: 0x2fbf71, q: 'flor', n: ['Beija-flor-tesoura', 'Swallow-tailed hummingbird', 'Colibrí tijereta'], f: ['Bate as asas tão rápido que parece parado no ar. A cauda tem forma de tesoura.', 'It beats its wings so fast it seems to stand still in the air. Its tail looks like scissors.', 'Bate las alas tan rápido que parece quieto en el aire. Su cola parece una tijera.'] }
  };
  // fatos das flores e árvores do sítio (as abelhas já têm o delas no jogo)
  V.PF = {
    margarida: ['O miolo amarelo da margarida é feito de centenas de florzinhas.', 'The yellow center of a daisy is made of hundreds of tiny flowers.', 'El centro amarillo de la margarita tiene cientos de florecitas.'],
    girassol: ['Enquanto é jovem, o girassol vira a cabeça seguindo o sol.', 'While young, the sunflower turns its head to follow the sun.', 'Mientras es joven, el girasol gira siguiendo al sol.'],
    lavanda: ['O cheiro da lavanda vem de óleos nas folhas e nas flores. As abelhas adoram.', 'Lavender smell comes from oils in its leaves and flowers. Bees love it.', 'El olor de la lavanda viene de aceites en hojas y flores. A las abejas les encanta.'],
    manjericao: ['Quando o manjericão floresce, vira um banquete de néctar para as abelhas.', 'When basil blooms, it becomes a nectar feast for bees.', 'Cuando la albahaca florece, es un banquete de néctar para las abejas.'],
    trevo: ['Cada bolinha branca do trevo é feita de dezenas de florzinhas.', 'Each white clover ball is made of dozens of tiny flowers.', 'Cada bolita blanca del trébol tiene decenas de florecitas.'],
    assapeixe: ['O assa-peixe floresce no inverno, quando quase não há flores para as abelhas.', 'Ironweed blooms in winter, when bees find few other flowers.', 'El assa-peixe florece en invierno, cuando las abejas encuentran pocas flores.'],
    maracuja: ['A flor do maracujá precisa de abelhas grandes, como a mamangava, para virar fruta.', 'Passion flowers need big bees, like carpenter bees, to become fruit.', 'La flor del maracuyá necesita abejas grandes, como el abejorro, para dar fruto.'],
    cosmos: ['O cosmos veio do México e hoje enfeita beiras de estrada no Brasil todo.', 'Cosmos came from Mexico and now brightens roadsides all over Brazil.', 'El cosmos vino de México y hoy adorna caminos en todo Brasil.'],
    orquidea: ['Muitas orquídeas não dão néctar: chamam as abelhas com perfume.', 'Many orchids have no nectar: they call bees with perfume.', 'Muchas orquídeas no dan néctar: llaman a las abejas con perfume.'],
    urucum: ['Das sementes do urucum sai a tinta vermelha do colorau.', 'Annatto seeds give the red color used in cooking.', 'De las semillas del achiote sale el color rojo para cocinar.'],
    alecrim: ['As abelhas fazem a própolis verde com a resina do alecrim-do-campo.', 'Bees make green propolis from the resin of this shrub.', 'Las abejas hacen el propóleo verde con la resina de este arbusto.'],
    laranjeira: ['O mel de laranjeira é clarinho e tem o cheiro das flores.', 'Orange blossom honey is light and smells like the flowers.', 'La miel de azahar es clarita y huele a las flores.'],
    macieira: ['Sem abelhas para levar o pólen, a macieira dá bem menos maçãs.', 'Without bees carrying pollen, an apple tree gives far fewer apples.', 'Sin abejas que lleven el polen, el manzano da muchas menos manzanas.'],
    limoeiro: ['A flor do limoeiro é branquinha e muito cheirosa.', 'Lemon blossoms are white and very fragrant.', 'La flor del limonero es blanca y muy perfumada.'],
    mangueira: ['A mangueira floresce no inverno, e cada cacho tem centenas de florzinhas.', 'Mango trees bloom in winter, and each cluster has hundreds of tiny flowers.', 'El mango florece en invierno y cada racimo tiene cientos de florecitas.'],
    aroeira: ['Os frutinhos vermelhos da aroeira são a pimenta-rosa.', 'The little red fruits of this tree are pink peppercorns.', 'Los frutitos rojos de este árbol son la pimienta rosa.'],
    jabuticabeira: ['As flores e as frutas da jabuticabeira nascem grudadas no tronco.', 'Jabuticaba flowers and fruits grow stuck to the trunk.', 'Las flores y frutas de la jabuticaba nacen pegadas al tronco.'],
    pitangueira: ['A pitanga é uma fruta nativa da Mata Atlântica.', 'Pitanga is a fruit native to the Atlantic Forest.', 'La pitanga es una fruta nativa de la Mata Atlántica.'],
    // nativas novas: Embrapa (ingá, araçá), USP-RP (pau-brasil), Museu da UFMG (ipê-roxo), Prefeitura de Poá (jerivá, manacá)
    inga: ['As flores do ingá parecem pompons de fios brancos, cheios de néctar. A fruta é uma vagem com polpa branca e docinha.', 'Ice-cream bean flowers look like white pompoms full of nectar. The fruit is a pod with sweet white pulp.', 'Las flores del pacay parecen pompones blancos llenos de néctar. El fruto es una vaina con pulpa blanca y dulce.'],
    ipeRoxo: ['No inverno o ipê-roxo perde as folhas e fica todo coberto de flores, com néctar para as abelhas.', 'In winter the pink ipê drops its leaves and gets covered in flowers, with nectar for the bees.', 'En invierno el lapacho rosado pierde las hojas y se cubre de flores, con néctar para las abejas.'],
    araca: ['O araçá é primo da goiaba e da pitanga. As abelhas visitam as flores brancas para buscar pólen.', 'Strawberry guava is a cousin of guava and pitanga. Bees visit its white flowers for pollen.', 'El guayabo fresa es primo de la guayaba y la pitanga. Las abejas visitan sus flores blancas por el polen.'],
    jeriva: ['O jerivá é uma palmeira nativa. As flores são ótimas para as abelhas, e os coquinhos alaranjados alimentam muitos bichos.', 'The queen palm is native to Brazil. Its flowers are great for bees, and its orange fruits feed many animals.', 'El pindó es una palmera nativa. Sus flores son muy buenas para las abejas y sus frutitos naranjas alimentan a muchos animales.'],
    pauBrasil: ['O Brasil ganhou o nome por causa do pau-brasil. As flores são amarelas, com uma pétala vermelha no meio, e as abelhas visitam.', 'Brazil was named after the brazilwood tree. Its yellow flowers have one red petal in the middle, and bees visit them.', 'Brasil recibió su nombre por el palo Brasil. Sus flores amarillas tienen un pétalo rojo en el medio y las abejas las visitan.'],
    manaca: ['As flores do manacá-da-serra nascem brancas, ficam rosas e depois roxas: a árvore parece ter três cores.', 'Manacá flowers open white, turn pink and then purple: the tree looks like it has three colors.', 'Las flores del manacá nacen blancas, se ponen rosas y después moradas: el árbol parece de tres colores.']
  };
  // Seu Bento, botânico: passa a cada 3 dias; se a criança não abrir o jogo, ele espera o próximo dia em que ela abrir
  V.BENTO = { n: ['Seu Bento, botânico', 'Mr. Bento, botanist', 'Don Bento, botánico'], c: 0x6b8e3a, hat: 0xd8b878, sk: 3, lvl: 4 };

  // oficinas: receitas (m = minutos no app; o protótipo roda 6 vezes mais rápido) e preço de venda
  V.OF = {
    velaria: { ic: '🕯️', n: ['Velaria', 'Candle shop', 'Velería'], r: ['vela', 'velaDec'] },
    padaria: { ic: '🍞', n: ['Padaria', 'Bakery', 'Panadería'], r: ['biscoito', 'pao', 'bolo'] },
    casacha: { ic: '🫖', n: ['Casa de Chá', 'Tea house', 'Casa de Té'], r: ['cha', 'chaEsp'] },
    doceria: { ic: '🍬', n: ['Doceria', 'Candy shop', 'Dulcería'], r: ['bala', 'pirulito'] }
  };
  V.PR = {
    vela: { ic: '🕯️', n: ['Vela de cera', 'Beeswax candle', 'Vela de cera'], in: { 'j:eu': 2 }, m: 10, v: 30 },
    velaDec: { ic: '🪔', n: ['Vela de própolis', 'Propolis candle', 'Vela de propóleo'], in: { 'j:eu': 1, prp: 2 }, m: 25, v: 60 },
    biscoito: { ic: '🍪', n: ['Biscoito de mel', 'Honey cookie', 'Galleta de miel'], in: { 'j:eu': 1 }, m: 2, v: 12 },
    pao: { ic: '🍞', n: ['Pão de mel', 'Honey bread', 'Pan de miel'], in: { 'j:eu': 2, 'pl:eu': 1 }, m: 6, v: 28 },
    bolo: { ic: '🍰', n: ['Bolo de mel', 'Honey cake', 'Pastel de miel'], in: { 'j:eu': 2, 'j:mandacaia': 1 }, m: 20, v: 70 },
    cha: { ic: '🍵', n: ['Chá com mel', 'Tea with honey', 'Té con miel'], in: { 'j:jatai': 1 }, m: 5, v: 38 },
    chaEsp: { ic: '🫖', n: ['Chá da Vila', 'Village tea', 'Té del Pueblo'], in: { 'j:jatai': 1, 'j:urucu': 1 }, m: 12, v: 95 },
    bala: { ic: '🍬', n: ['Bala de mel', 'Honey candy', 'Caramelo de miel'], in: { 'j:mirim': 2 }, m: 4, v: 105 },
    pirulito: { ic: '🍭', n: ['Pirulito de mel', 'Honey lollipop', 'Paleta de miel'], in: { 'j:mirim': 1, 'j:eu': 1 }, m: 8, v: 62 }
  };
  // Projetos da Vila: um por vez, em ordem; terminar muda o mapa para sempre
  V.PJ = [
    { k: 'velaria', lv: 4, ic: '🕯️', n: ['Consertar a Velaria', 'Fix the Candle shop', 'Arreglar la Velería'], d: ['A velha Velaria da Vila volta a fazer velas de cera.', 'The old village candle shop makes beeswax candles again.', 'La vieja velería vuelve a hacer velas de cera.'], need: { 'j:eu': 6, 'j:jatai': 2 }, rw: { of: 'velaria', c: 80 } },
    { k: 'padaria', lv: 6, ic: '🍞', n: ['Reabrir a Padaria', 'Reopen the Bakery', 'Reabrir la Panadería'], d: ['O forno a lenha volta a assar pão de mel.', 'The wood oven bakes honey bread again.', 'El horno de leña vuelve a hornear pan de miel.'], need: { 'j:eu': 10, 'p:vela': 2, 'pl:eu': 4 }, rw: { of: 'padaria', c: 120 } },
    { k: 'casacha', lv: 10, ic: '🫖', n: ['Abrir a Casa de Chá', 'Open the Tea house', 'Abrir la Casa de Té'], d: ['Dona Cecília se muda para a Vila e abre a Casa de Chá.', 'Ms. Cecília moves to the village and opens the Tea house.', 'Doña Cecilia se muda al pueblo y abre la Casa de Té.'], need: { 'j:jatai': 6, 'p:pao': 3, prp: 3 }, rw: { of: 'casacha', res: 'cecilia', c: 150 } },
    { k: 'restaurante', lv: 14, ic: '🍽️', n: ['Reabrir o Restaurante', 'Reopen the Restaurant', 'Reabrir el Restaurante'], d: ['O Restaurante da Vila compra mel de mandaçaia todo dia.', 'The village restaurant buys mandaçaia honey every day.', 'El restaurante del pueblo compra miel de mandaçaia cada día.'], need: { 'j:mandacaia': 6, 'p:pao': 2, 'p:cha': 2 }, rw: { dc: 'restaurante', c: 200 } },
    { k: 'ponte', lv: 18, ic: '🌉', n: ['Pontes de pedra', 'Stone bridges', 'Puentes de piedra'], d: ['Os pedreiros da Vila fazem pontes de pedra entre as ilhas vizinhas.', 'Village masons build stone bridges between neighboring islands.', 'Los albañiles del pueblo hacen puentes de piedra entre islas vecinas.'], need: { 'j:eu': 12, 'j:mandacaia': 4, prp: 6 }, rw: { br: 1, c: 250 } },
    { k: 'doceria', lv: 23, ic: '🍬', n: ['Reabrir a Doceria', 'Reopen the Candy shop', 'Reabrir la Dulcería'], d: ['A Doceria volta a fazer bala de mel com mel de mirim.', 'The candy shop makes honey candy with mirim honey again.', 'La dulcería vuelve a hacer caramelos con miel de mirim.'], need: { 'j:mirim': 8, 'j:jatai': 4, 'p:vela': 3 }, rw: { of: 'doceria', c: 300 } },
    { k: 'coreto', lv: 26, ic: '🎺', n: ['Coreto da Praça', 'Bandstand', 'Quiosco de música'], d: ['Seu Tonico, músico, se muda para a Vila e toca no coreto.', 'Mr. Tonico, a musician, moves in and plays at the bandstand.', 'Don Tonico, músico, se muda y toca en el quiosco.'], need: { 'j:urucu': 4, 'p:bala': 4, 'p:vela': 4, prp: 10 }, rw: { dc: 'coreto', res: 'tonico', c: 400 } }
  ];
  // moradores novos
  V.RES = {
    cecilia: { n: ['Dona Cecília', 'Ms. Cecília', 'Doña Cecilia'], c: 0xc79bff, hat: 0xffffff, sk: 4, ph: ['Chá de jataí com bolo? Está servido!', 'Jataí tea and cake? Help yourself!', '¿Té de jataí con pastel? ¡Sírvete!'], at: 'casacha' },
    tonico: { n: ['Seu Tonico, músico', 'Mr. Tonico, musician', 'Don Tonico, músico'], c: 0x3d6fd8, hat: 0x3b2412, sk: 1, ph: ['Essa música eu fiz para as abelhas!', 'I wrote this song for the bees!', '¡Esta canción la hice para las abejas!'], at: 'coreto' }
  };
  // Feira da Vila (domingo): metas contra o próprio jogo; o troféu é pelo esforço
  V.FEIRA = [
    { k: 'sell', ic: '🫙', n: ['Venda {n} potes', 'Sell {n} jars', 'Vende {n} frascos'], b: 6, l: .25 },
    { k: 'customer', ic: '🐻', n: ['Atenda {n} clientes', 'Serve {n} customers', 'Atiende {n} clientes'], b: 4, l: .15 },
    { k: 'prod', ic: '🧁', n: ['Faça {n} produtos nas oficinas', 'Make {n} workshop products', 'Haz {n} productos en los talleres'], b: 2, l: .06 },
    { k: 'honey', ic: '🍯', n: ['Colha mel {n} vezes', 'Harvest honey {n} times', 'Cosecha miel {n} veces'], b: 4, l: .2 },
    { k: 'plant', ic: '🌼', n: ['Plante {n} flores', 'Plant {n} flowers', 'Planta {n} flores'], b: 5, l: .2 },
    { k: 'post', ic: '📦', n: ['Entregue {n} pedidos do Correio', 'Deliver {n} mail orders', 'Entrega {n} pedidos del Correo'], b: 1, l: .03 }
  ];

  Object.assign(C.T, {
    vila: ['Vila', 'Village', 'Pueblo'],
    vilaT: ['A Vila', 'The Village', 'El Pueblo'],
    vilaIntro: ['A Vila muda com o relógio de verdade: estações, visitantes, projetos e a feira de domingo.', 'The village changes with the real clock: seasons, visitors, projects and the Sunday fair.', 'El pueblo cambia con el reloj de verdad: estaciones, visitas, proyectos y la feria del domingo.'],
    vilaLock: ['A Vila abre no nível {n}', 'The village opens at level {n}', 'El pueblo abre en el nivel {n}'],
    seaNow: ['{x} · florindo agora: {f}', '{x} · blooming now: {f}', '{x} · florece ahora: {f}'],
    seaNone: ['{x}', '{x}', '{x}'],
    seaTag: ['🌸 Da estação: mais néctar', '🌸 In season: more nectar', '🌸 De temporada: más néctar'],
    seaTree: ['Nas ilhas: {x} florido', 'On the islands: {x} in bloom', 'En las islas: {x} en flor'],
    // presente do dia
    giftT: ['Presente do dia', 'Today\'s gift', 'Regalo del día'],
    giftTxt: ['Um presentinho por você ter vindo hoje. Amanhã tem outro!', 'A little gift for coming today. There is another tomorrow!', 'Un regalito por venir hoy. ¡Mañana hay otro!'],
    giftGet: ['Abrir', 'Open', 'Abrir'],
    giftDone: ['Presente de hoje aberto. Volte amanhã!', 'Today\'s gift is open. Come back tomorrow!', 'Regalo de hoy abierto. ¡Vuelve mañana!'],
    gSeed: ['{n} sementes de {x}', '{n} {x} seeds', '{n} semillas de {x}'],
    gPol: ['{n} de pólen de {x}', '{n} {x} pollen', '{n} de polen de {x}'],
    gPrp: ['{n} de própolis', '{n} propolis', '{n} de propóleo'],
    // pólen e própolis
    pol: ['Pólen', 'Pollen', 'Polen'], prp: ['Própolis', 'Propolis', 'Propóleo'],
    polTxt: ['O pólen vem junto com o mel e serve para dar estrelas e dividir caixas.', 'Pollen comes with the honey and is used for stars and splitting boxes.', 'El polen viene con la miel y sirve para estrellas y dividir cajas.'],
    prpTxt: ['A própolis vem da resina que as abelhas tiram do alecrim-do-campo.', 'Propolis comes from the resin bees collect from rosemary shrubs.', 'El propóleo viene de la resina que las abejas sacan del arbusto romero de campo.'],
    needPol: ['Precisa de {n} de pólen de {x}', 'Needs {n} {x} pollen', 'Necesita {n} de polen de {x}'],
    needPrp: ['Precisa de {n} de própolis', 'Needs {n} propolis', 'Necesita {n} de propóleo'],
    split: ['Dividir', 'Split', 'Dividir'],
    splitT: ['Dividir a caixa ganha uma caixa nova da mesma abelha. Custa: {c}', 'Splitting gives you a new box of the same bee. Cost: {c}', 'Dividir te da una caja nueva de la misma abeja. Cuesta: {c}'],
    splitOk: ['A caixa foi dividida! Uma colônia nova chegou 🐝', 'The box was split! A new colony arrived 🐝', '¡La caja se dividió! Llegó una colonia nueva 🐝'],
    splitNeed: ['Para dividir, a caixa precisa de 1 estrela', 'To split, the box needs 1 star', 'Para dividir, la caja necesita 1 estrella'],
    // área dos pais
    parT: ['Área dos pais', 'Parents\' area', 'Área de padres'],
    parIn: ['👨‍👩‍👧 Área dos pais', '👨‍👩‍👧 Parents\' area', '👨‍👩‍👧 Área de padres'],
    parTxt: ['Aqui os adultos escolhem os avisos e o tempo de jogo. Tudo começa desligado.', 'Here adults choose notifications and play time. Everything starts off.', 'Aquí los adultos eligen avisos y tiempo de juego. Todo empieza apagado.'],
    ntT: ['Avisos no celular', 'Phone notifications', 'Avisos en el celular'],
    nt_cheia: ['🍯 Colmeias cheias', '🍯 Hives are full', '🍯 Colmenas llenas'],
    nt_ofic: ['🧁 Produto pronto na oficina', '🧁 Workshop product ready', '🧁 Producto listo en el taller'],
    nt_bento: ['🎒 Seu Bento chegou', '🎒 Mr. Bento arrived', '🎒 Llegó Don Bento'],
    ntOn: ['Ligado', 'On', 'Encendido'], ntOff: ['Desligado', 'Off', 'Apagado'],
    ntWeb: ['Os avisos funcionam no app de Android.', 'Notifications work in the Android app.', 'Los avisos funcionan en la app de Android.'],
    ntDenied: ['O celular não deixou mandar avisos. Dá para liberar nas configurações do Android.', 'The phone did not allow notifications. You can allow them in Android settings.', 'El celular no permitió avisos. Puedes permitirlos en los ajustes de Android.'],
    nb_cheia: ['Suas colmeias estão cheias de mel! 🍯', 'Your hives are full of honey! 🍯', '¡Tus colmenas están llenas de miel! 🍯'],
    nb_ofic: ['{x} ficou pronto na oficina 🧁', '{x} is ready at the workshop 🧁', '{x} está listo en el taller 🧁'],
    nb_bento: ['Seu Bento chegou com sementes novas 🎒', 'Mr. Bento arrived with new seeds 🎒', 'Don Bento llegó con semillas nuevas 🎒'],
    limT: ['Tempo de jogo por dia', 'Play time per day', 'Tiempo de juego por día'],
    limNone: ['Sem limite', 'No limit', 'Sin límite'],
    limMin: ['{n} min', '{n} min', '{n} min'],
    limToday: ['Hoje: {n} min jogados', 'Today: {n} min played', 'Hoy: {n} min jugados'],
    restT: ['Hora de descansar', 'Time to rest', 'Hora de descansar'],
    restTxt: ['As abelhas também descansam! O tempo de jogo de hoje acabou. Amanhã a gente continua 🐝', 'Bees rest too! Today\'s play time is over. See you tomorrow 🐝', '¡Las abejas también descansan! Se acabó el tiempo de hoy. Mañana seguimos 🐝'],
    restMore: ['Adulto: mais 15 minutos', 'Adult: 15 more minutes', 'Adulto: 15 minutos más'],
    // Seu Bento
    btHi: ['Olá! Sou o Seu Bento, botânico. Ando pelas vilas com sementes de plantas que as abelhas adoram.', 'Hello! I am Mr. Bento, a botanist. I travel with seeds of plants bees love.', '¡Hola! Soy Don Bento, botánico. Viajo con semillas de plantas que les encantan a las abejas.'],
    btBye: ['Volto daqui a uns dias. Se você não estiver, eu espero!', 'I will be back in a few days. If you are not here, I will wait!', 'Vuelvo en unos días. ¡Si no estás, te espero!'],
    btSeed: ['Sementes de {x} ×{n}', '{x} seeds ×{n}', 'Semillas de {x} ×{n}'],
    btUru: ['As abelhas grandes adoram urucum. Comigo sai mais barato que na Loja!', 'Big bees love annatto. It costs less with me than in the Shop!', '¡A las abejas grandes les encanta el achiote. Conmigo sale más barato que en la Tienda!'],
    btHere: ['🎒 Seu Bento está na Vila hoje', '🎒 Mr. Bento is in the village today', '🎒 Don Bento está en el pueblo hoy'],
    btGo: ['Ver', 'See', 'Ver'],
    btArr: ['Seu Bento chegou com sementes! 🎒', 'Mr. Bento arrived with seeds! 🎒', '¡Llegó Don Bento con semillas! 🎒'],
    // museu
    musT: ['Museu das Abelhas', 'Bee Museum', 'Museo de las Abejas'],
    musTxt: ['Tudo o que aparece pela primeira vez vem para cá. Toque para registrar e ler um fato.', 'Everything that shows up for the first time comes here. Tap to register and read a fact.', 'Todo lo que aparece por primera vez viene aquí. Toca para registrar y leer un dato.'],
    musReg: ['Registrar', 'Register', 'Registrar'],
    musNew: ['✨ Novo no museu: {x}!', '✨ New in the museum: {x}!', '✨ ¡Nuevo en el museo: {x}!'],
    musGot: ['Registrado no museu: {x}', 'Registered in the museum: {x}', 'Registrado en el museo: {x}'],
    musRoom: ['Sala {x} completa! Ganhou um enfeite exclusivo 🏛️', 'Room {x} complete! You won an exclusive decoration 🏛️', '¡Sala {x} completa! Ganaste un adorno exclusivo 🏛️'],
    musHint: ['Ainda não apareceu', 'Not seen yet', 'Aún no apareció'],
    musLock: ['Prêmio do museu', 'Museum prize', 'Premio del museo'],
    musN: ['{a} de {b}', '{a} of {b}', '{a} de {b}'],
    musRw: ['Prêmio: {x}', 'Prize: {x}', 'Premio: {x}'],
    q_sempre: ['Aparece de dia', 'Shows up in the daytime', 'Aparece de día'],
    q_maracuja: ['Aparece onde tem maracujá', 'Shows up where passion flowers grow', 'Aparece donde hay maracuyá'],
    q_fruta: ['Aparece quando uma árvore dá fruta', 'Shows up when a tree has fruit', 'Aparece cuando un árbol tiene fruta'],
    q_frutas: ['Aparece quando duas árvores dão fruta', 'Shows up when two trees have fruit', 'Aparece cuando dos árboles tienen fruta'],
    q_agua: ['Aparece quando tem bebedouro', 'Shows up when there is a bird bath', 'Aparece cuando hay bebedero'],
    q_flor: ['Aparece nas flores abertas', 'Shows up at open flowers', 'Aparece en las flores abiertas'],
    // projetos
    pjT: ['Projetos da Vila', 'Village projects', 'Proyectos del Pueblo'],
    pjTxt: ['Junte os itens do quadro. Cada projeto terminado muda a Vila para sempre.', 'Gather the items on the board. Each finished project changes the village forever.', 'Junta los objetos del tablero. Cada proyecto terminado cambia el pueblo para siempre.'],
    pjGive: ['Entregar', 'Give', 'Entregar'],
    pjDone: ['Projeto pronto: {x}! 🎉', 'Project done: {x}! 🎉', '¡Proyecto listo: {x}! 🎉'],
    pjAll: ['Todos os projetos da Vila estão prontos. Obrigado!', 'All village projects are done. Thank you!', 'Todos los proyectos del pueblo están listos. ¡Gracias!'],
    pjNext: ['Próximo projeto no nível {n}', 'Next project at level {n}', 'Próximo proyecto en el nivel {n}'],
    pjHave: ['tem {n}', 'have {n}', 'tienes {n}'],
    pjBr: ['{n} pontes de pedra novas!', '{n} new stone bridges!', '¡{n} puentes de piedra nuevos!'],
    pjNoBr: ['Quando você tiver ilhas vizinhas, as pontes de pedra saem de graça.', 'When you own neighboring islands, stone bridges are free.', 'Cuando tengas islas vecinas, los puentes de piedra son gratis.'],
    // oficinas e produtos
    ofT: ['Oficinas', 'Workshops', 'Talleres'],
    ofMake: ['Fazer', 'Make', 'Hacer'],
    ofBusy: ['Fazendo {x} · falta {t}', 'Making {x} · {t} left', 'Haciendo {x} · faltan {t}'],
    ofReady: ['{x} pronto!', '{x} ready!', '¡{x} listo!'],
    ofGet: ['Pegar', 'Collect', 'Recoger'],
    ofIdle: ['Parada. Escolha o que fazer.', 'Idle. Choose what to make.', 'Parado. Elige qué hacer.'],
    ofNeed: ['Faltam ingredientes', 'Missing ingredients', 'Faltan ingredientes'],
    ofLock: ['Abre com o projeto "{x}"', 'Opens with the "{x}" project', 'Abre con el proyecto "{x}"'],
    ofTime: ['{n} min', '{n} min', '{n} min'],
    pdT: ['Produtos', 'Products', 'Productos'],
    pdTxt: ['Produtos da oficina valem mais que o mel. Venda aqui ou guarde para os projetos e a feira.', 'Workshop products are worth more than honey. Sell them here or keep them for projects and the fair.', 'Los productos valen más que la miel. Véndelos aquí o guárdalos para proyectos y la feria.'],
    pdNone: ['Nenhum produto ainda. As oficinas fazem produtos com mel.', 'No products yet. Workshops turn honey into products.', 'Aún no hay productos. Los talleres hacen productos con miel.'],
    sell1: ['Vender', 'Sell', 'Vender'],
    // restaurante
    rsT: ['Restaurante da Vila', 'Village restaurant', 'Restaurante del Pueblo'],
    rsTxt: ['O cozinheiro compra até {n} potes de mandaçaia por dia, a {p} moedas cada.', 'The cook buys up to {n} mandaçaia jars a day, at {p} coins each.', 'El cocinero compra hasta {n} frascos de mandaçaia por día, a {p} monedas cada uno.'],
    rsLeft: ['Hoje ainda compra {n}', 'Still buys {n} today', 'Hoy aún compra {n}'],
    // feira
    feT: ['Feira da Vila', 'Village fair', 'Feria del Pueblo'],
    feTxt: ['Todo domingo tem feira! As metas são só suas, e o troféu é pelo seu esforço.', 'Every Sunday there is a fair! The goals are yours alone, and the trophy is for your effort.', '¡Cada domingo hay feria! Las metas son solo tuyas y el trofeo es por tu esfuerzo.'],
    feSoon: ['A próxima feira é no domingo.', 'The next fair is on Sunday.', 'La próxima feria es el domingo.'],
    feToday: ['🎪 Hoje tem Feira da Vila!', '🎪 Village fair today!', '🎪 ¡Hoy hay Feria del Pueblo!'],
    feRib: ['Fita da feira! +{c} moedas 🎀', 'Fair ribbon! +{c} coins 🎀', '¡Cinta de la feria! +{c} monedas 🎀'],
    feTro: ['Troféu da Feira pelo seu esforço! 🏆', 'Fair trophy for your effort! 🏆', '¡Trofeo de la Feria por tu esfuerzo! 🏆'],
    feGot: ['Troféu desta semana: já é seu 🏆', 'This week\'s trophy: it is yours 🏆', 'Trofeo de esta semana: ya es tuyo 🏆'],
    // anúncios novos
    b_ofic: ['Terminar a oficina agora', 'Finish the workshop now', 'Terminar el taller ahora'],
    b_oficT: ['O produto que está no forno fica pronto na hora', 'The product being made is ready right away', 'El producto en preparación queda listo al instante'],
    b_post: ['Mais tempo no Correio', 'More time for mail', 'Más tiempo en el Correo'],
    b_postT: ['Os pedidos do Correio ganham mais tempo', 'Mail orders get more time', 'Los pedidos del Correo tienen más tiempo'],
    // moradores
    resHi: ['{x} se mudou para a Vila! 🏡', '{x} moved to the village! 🏡', '¡{x} se mudó al pueblo! 🏡'],
    vilaOpen: ['A Vila abriu! 🏘️ Toque no botão da Vila para ver o quadro de projetos e o museu.', 'The village is open! 🏘️ Tap the village button to see the project board and the museum.', '¡Abrió el pueblo! 🏘️ Toca el botón del pueblo para ver el tablero y el museo.']
  });
})();
