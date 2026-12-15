// Colmeia Feliz 2.0: dados dos mundos, enfeites, museu e textos novos (PT / EN / ES).
// Só dados: o jogo (index.html) lê window.CF2. Cores em hexadecimal, ângulos em graus, distâncias em metros.
window.CF2 = {
  // Mundos. Todos usam os mesmos ids de ilha; muda o nome, a posição, a cor e o que vive em cada um.
  // a: ângulo em volta da ilha principal; d: distância do centro; D: distância das ilhas de fora (passam pela ilha "from").
  W: {
    sitio: {
      n: ['Sítio', 'Farm', 'Granja'], lvl: 1, R: 14,
      pal: { g: 0x8fd16a, r1: 0x82c75d, r2: 0x9bdc72, s: 0xb9824f, k: 0x9a6a3f, rock: 0xa9a39a, lf1: 0x58b84c, lf2: 0x6fcf5f, bu: 0x4fa845, trunk: 0x8a5a33, path: 0xd9bf8a, water: 0x6cc6ff, dots: [0xff8fb1, 0xffd23f, 0xffffff, 0xb58ae6] },
      lands: {
        apiario: { n: ['Ilha do Apiário', 'Apiary Island', 'Isla del Colmenar'], a: -10, d: 32, r: 12, p: 120, j: 0 },
        jardim: { n: ['Ilha das Flores', 'Flower Island', 'Isla de las Flores'], a: 247, d: 32, r: 12, p: 250, j: 4 },
        prado: { n: ['Ilha do Prado', 'Meadow Island', 'Isla de la Pradera'], a: 195.6, d: 32, r: 12, p: 400, j: 6, lvl: 6 },
        meliponario: { n: ['Ilha das Nativas', 'Native Bee Island', 'Isla de las Nativas'], a: 92.8, d: 32, r: 12, p: 600, j: 8, lvl: 9 },
        frutas: { n: ['Ilha das Frutas', 'Fruit Island', 'Isla de las Frutas'], a: 298.4, d: 32, r: 12, p: 800, j: 10, lvl: 12 },
        praca: { n: ['Ilha da Praça', 'Plaza Island', 'Isla de la Plaza'], a: 144.2, d: 32, r: 12, p: 300, j: 6, lvl: 8 },
        mata: { n: ['Ilha da Mata', 'Forest Island', 'Isla del Bosque'], a: 41.4, d: 32, r: 12, p: 1500, j: 15, lvl: 21, lots: 1 },
        arco: { n: ['Ilha Arco-íris', 'Rainbow Island', 'Isla Arcoíris'], a: 247, D: 60, r: 13, p: 15000, j: 30, lvl: 30, from: 'jardim' },
        real: { n: ['Ilha Real', 'Royal Island', 'Isla Real'], a: -10, D: 60, r: 13, p: 20000, j: 30, lvl: 30, from: 'apiario' },
        castelo: { n: ['Ilha do Castelo', 'Castle Island', 'Isla del Castillo'], a: 144.2, D: 60, r: 13, p: 25000, j: 30, lvl: 30, from: 'praca' }
      },
      // pontes extras entre ilhas vizinhas (fecham caminhos em círculo)
      loops: [['apiario', 'mata'], ['mata', 'meliponario'], ['meliponario', 'praca'], ['praca', 'prado'], ['prado', 'jardim'], ['jardim', 'frutas'], ['frutas', 'apiario']]
    }
  },
  // estilos de ponte: preço em moedas para construir ou trocar
  BR: {
    madeira: { n: ['Ponte de madeira', 'Wooden bridge', 'Puente de madera'], p: 150 },
    corda: { n: ['Ponte de corda', 'Rope bridge', 'Puente colgante'], p: 250 },
    pedra: { n: ['Ponte de pedra', 'Stone bridge', 'Puente de piedra'], p: 400 }
  },
  T: {
    arr: ['Arrumar', 'Arrange', 'Ordenar'],
    arrTip: ['Arraste canteiros, árvores, caixas e enfeites para qualquer espaço livre. Toque num enfeite para girar ou guardar.', 'Drag flower beds, trees, hives and decorations to any free spot. Tap a decoration to turn or store it.', 'Arrastra canteros, árboles, colmenas y adornos a cualquier espacio libre. Toca un adorno para girarlo o guardarlo.'],
    arrNo: ['Aqui não cabe', 'It does not fit here', 'Aquí no cabe'],
    arrOk: ['Mudou de lugar!', 'Moved!', '¡Cambió de lugar!'],
    arrHold: ['Arraste para mudar de lugar', 'Drag to move it', 'Arrastra para moverlo'],
    tbridges: ['Pontes', 'Bridges', 'Puentes'],
    brIntro: ['Ligue ilhas vizinhas com pontes. Os ajudantes e os visitantes cortam caminho por elas.', 'Link neighboring islands with bridges. Helpers and visitors take the shortcut.', 'Une islas vecinas con puentes. Los ayudantes y visitantes toman el atajo.'],
    brOf: ['{a} e {b}', '{a} and {b}', '{a} y {b}'],
    brBuild: ['Construir', 'Build', 'Construir'],
    brNow: ['Estilo atual', 'Current style', 'Estilo actual'],
    brChange: ['Trocar', 'Change', 'Cambiar'],
    brDone: ['Ponte pronta!', 'Bridge built!', '¡Puente listo!'],
    brNeed: ['Compre as duas ilhas primeiro', 'Buy both islands first', 'Compra las dos islas primero'],
    brNone: ['Compre ilhas vizinhas para ligar com pontes.', 'Buy neighboring islands to link them with bridges.', 'Compra islas vecinas para unirlas con puentes.'],
    landJars: ['e {n} potes de mel para a ponte', 'and {n} honey jars for the bridge', 'y {n} frascos de miel para el puente'],
    needJarsN: ['Faltam {n} potes de mel', '{n} more honey jars needed', 'Faltan {n} frascos de miel'],
    mainIsl: ['Ilha principal', 'Main island', 'Isla principal'],
    // ajudantes: casa, rotina, ilha de trabalho e salário em mel
    hWork: ['Ilha de trabalho', 'Work island', 'Isla de trabajo'],
    hAll: ['Todas', 'All', 'Todas'],
    hFav: ['Objeto favorito', 'Favorite thing', 'Objeto favorito'],
    hFavYes: ['Tem um nas suas ilhas! Fica todo feliz.', 'You have one on your islands! So happy.', '¡Tienes uno en tus islas! Está feliz.'],
    hFavNo: ['Tem na loja de enfeites', 'Find it in the decoration shop', 'Está en la tienda de adornos'],
    hSal: ['Salário: {n} moedas por dia, pago com os potes do mel que mais sobra', 'Wage: {n} coins a day, paid with jars of your most plentiful honey', 'Sueldo: {n} monedas al día, pagado con los frascos de la miel que más sobra'],
    hIdle: ['Procurando o que fazer', 'Looking for something to do', 'Buscando qué hacer'],
    hSleep: ['Dormindo em casa. Volta de manhã!', 'Sleeping at home. Back in the morning!', 'Durmiendo en casa. ¡Vuelve por la mañana!'],
    hUnpaid: ['Esperando o salário de hoje (mel ou moedas)', "Waiting for today's wage (honey or coins)", 'Esperando el sueldo de hoy (miel o monedas)'],
    hLunch: ['Almoçando. Já volta!', 'Having lunch. Back soon!', 'Almorzando. ¡Ya vuelve!'],
    hJob_hive: ['Colhendo mel', 'Harvesting honey', 'Cosechando miel'],
    hJob_plant: ['Cuidando das flores', 'Looking after the flowers', 'Cuidando las flores'],
    hJob_sell: ['Atendendo na barraca', 'Serving at the stall', 'Atendiendo en el puesto'],
    hJob_fruit: ['Colhendo frutas', 'Picking fruit', 'Recogiendo fruta'],
    hWalk: ['Dando uma volta', 'Taking a walk', 'Dando un paseo'],
    rainOn: ['Começou a chover! As abelhas voltaram para casa 🌧️', 'It started raining! The bees went home 🌧️', '¡Empezó a llover! Las abejas volvieron a casa 🌧️'],
    rainOff: ['A chuva regou as flores! Olha o arco-íris 🌈', 'The rain watered the flowers! Look at the rainbow 🌈', '¡La lluvia regó las flores! Mira el arcoíris 🌈'],
    rainOffN: ['A chuva regou as flores 🌧️', 'The rain watered the flowers 🌧️', 'La lluvia regó las flores 🌧️']
  }
};
