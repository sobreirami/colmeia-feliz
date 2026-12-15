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

// ---------- Fase 5: ilhas mais vivas ----------
// Expansões dentro das ilhas: mais canteiros (pl), lugares de árvore (tr) e lugares de caixa (hv). "at" é a placa. Posições em metros a partir do centro da ilha.
// A ordem não pode mudar: os canteiros, as árvores e os lugares de caixa novos entram no fim da lista do save. Preço do Sítio; nos outros mundos sobe como as ilhas.
// Apiário, Meliponário e Ilha Real crescem com lugares de caixa, não com canteiros. As três entradas de canteiro dessas ilhas ("to") não aparecem mais:
// ficam só para não mudar a posição dos outros canteiros no save, e quem já tinha comprado ganha a expansão nova ("to").
window.CF2.EXP2 = [
  { id: 'apiario_c', l: 'apiario', to: 'apiario_h', p: 500, at: [5.6, 5.4], pl: [[-3.3, 5.6], [-1.1, 5.6], [1.1, 5.6], [3.3, 5.6]] },
  { id: 'jardim_c', l: 'jardim', p: 400, at: [4.6, 5.4], pl: [[-2.2, 4.4], [0, 4.4], [2.2, 4.4], [-2.2, 6.6], [0, 6.6], [2.2, 6.6]] },
  { id: 'jardim_t', l: 'jardim', p: 450, at: [-6.6, -0.2], tr: [[-6.2, 3], [6.2, 2.8]] },
  { id: 'prado_c', l: 'prado', p: 700, at: [0, -4.6], pl: [[-4.4, -2.2], [-4.4, 0], [-4.4, 2.2], [4.4, -2.2], [4.4, 0], [4.4, 2.2]] },
  { id: 'melip_c', l: 'meliponario', to: 'melip_h', p: 900, at: [5.4, 5.6], pl: [[-3.3, 5.4], [-1.1, 5.4], [1.1, 5.4], [3.3, 5.4]] },
  { id: 'melip_t', l: 'meliponario', p: 900, at: [-1, -5.8], tr: [[-5.6, -0.4], [6, 1.4]] },
  { id: 'frutas_t', l: 'frutas', p: 1400, at: [3.8, 6.6], tr: [[0, -0.4], [-6.4, 2.8], [6.4, 2.8], [0, 6.4]] },
  { id: 'mata_t', l: 'mata', p: 2200, at: [6.8, 3.2], tr: [[-4.8, 6.2], [-1.6, 6.4], [1.6, 6.4], [4.8, 6.2]] },
  { id: 'arco_c', l: 'arco', p: 8000, at: [5.6, 1.4], pl: [[-2.2, -3.6], [0, -3.6], [2.2, -3.6], [-2.2, 3.6], [0, 3.6], [2.2, 3.6]] },
  { id: 'real_c', l: 'real', to: 'real_h', p: 7000, at: [6.6, 4], pl: [[-3.3, 5.6], [-1.1, 5.6], [1.1, 5.6], [3.3, 5.6]] },
  { id: 'castelo_c', l: 'castelo', p: 9000, at: [0, 6.6], n: ['Jardim Real: mais 8 canteiros', 'Royal Garden: 8 more beds', 'Jardín Real: 8 canteros más'],
    pl: [[-3.3, 1.2], [-1.1, 1.2], [1.1, 1.2], [3.3, 1.2], [-3.3, 3.4], [-1.1, 3.4], [1.1, 3.4], [3.3, 3.4]] },
  { id: 'castelo_t', l: 'castelo', p: 6000, at: [-7.4, -1.2], tr: [[-6.4, 2.2], [6.4, 2.2]] },
  { id: 'apiario_h', l: 'apiario', p: 500, at: [5.6, 5.4], hv: [[-3.4, 6], [0, 6], [3.4, 6]] },
  { id: 'melip_h', l: 'meliponario', p: 900, at: [5.4, 5.6], hv: [[-3.4, 5.8], [0, 5.8], [3.4, 5.8]] },
  { id: 'real_h', l: 'real', p: 7000, at: [6.6, 4], hv: [[-3.4, 6], [0, 6], [3.4, 6]] }
];
// Enfeites que já vêm com cada ilha do Sítio: [enfeite, x, z, giro]. Nos outros mundos a ilha usa os mesmos lugares com os bichos e coisas de lá.
window.CF2.KIT = {
  apiario: [['bebedouro', 5.8, -1.4, 0], ['placa', -0.2, -4.6, 0], ['observacao', 6, 2, 3], ['bancoFavo', -6, 4.4, 0], ['hotel', 3.6, -5, 0]],
  jardim: [['arco', 0, -2.2, 0], ['pergolado', -4.8, -6, 0], ['floreira', -4.6, 1.2, 1], ['floreira', 4.6, 0.8, 1], ['carrinho', 3.6, -6.8, 0], ['vaso', -3.6, 5.6, 0], ['vaso', 3.6, -4.6, 0]],
  prado: [['espantalho', 0, 4.6, 0], ['vaca', -5.8, 5, 1], ['ovelha', -3.4, 6.4, 0], ['porteira', 6.4, 4.6, 1], ['carroca', -6.2, -4.8, 0], ['galinha', 3.6, 6.6, 0]],
  meliponario: [['troncoNinho', 0, 0.2, 0], ['troncoNinho', -5.6, 3.4, 0], ['hotel', 2.6, -4.6, 0], ['placa', -2.6, -4.8, 0], ['toco', 6.4, -1.2, 0], ['pedras', -6.4, 6.4, 0]],
  frutas: [['mesa', -3.6, 6.2, 0], ['carrinho', 3.4, 0.6, 1], ['poco', -4.8, -5.8, 0], ['banco', 4.6, -5, 0], ['cerca', 6.6, -1.6, 1]],
  praca: [['chafariz', 0, 4.6, 0], ['banco', -4.6, 4.6, 1], ['banco', 4.6, 4.2, 1], ['poste', -2.6, 6.8, 0], ['poste', 2.6, 6.8, 0], ['poste', -5.6, -4.2, 0], ['poste', 5.6, -3.4, 0]],
  mata: [['cascata', 4.4, -5.4, 0], ['cogumeloLuz', -6.6, 1.8, 0], ['toco', 6.8, 0.6, 0], ['sapo', 2.6, -4.4, 0], ['troncoNinho', -2.6, -4.6, 0]],
  arco: [['arcoiris', 0, -7, 0], ['laguinho', -5.8, 4.4, 0], ['patinhos', -5.6, 1.4, 0], ['vaso', 4.4, -2, 0], ['vaso', -4.4, -2, 0]],
  real: [['estatua', 0, -5.4, 0], ['torre', -6.4, -3.4, 0], ['poste', -5.4, 2, 0], ['poste', 5.4, 2, 0], ['chafariz', 6.2, -4.6, 0]],
  castelo: [['poste', -5, -1.4, 0], ['poste', 5, -1.4, 0], ['banco', -6.4, 5.6, 1], ['banco', 6.6, 5, 1], ['cercaViva', -3.4, 7.2, 0], ['cercaViva', 3.4, 7.2, 0]]
};
Object.assign(window.CF2.T, {
  xpl: ['Mais {n} canteiros', '{n} more flower beds', '{n} canteros más'],
  xtr: ['Lugar para mais {n} árvores', 'Room for {n} more trees', 'Espacio para {n} árboles más'],
  xNew: ['Tem espaço novo para plantar!', 'New room to plant!', '¡Hay espacio nuevo para plantar!'],
  xhv: ['Lugar para mais {n} caixas', 'Room for {n} more hives', 'Espacio para {n} colmenas más'],
  xNewP: ['{x}: {n} canteiros novos! 🌱', '{x}: {n} new flower beds! 🌱', '{x}: ¡{n} canteros nuevos! 🌱'],
  xNewT: ['{x}: lugar para {n} árvores novas! 🌳', '{x}: room for {n} new trees! 🌳', '{x}: ¡lugar para {n} árboles nuevos! 🌳'],
  xNewH: ['{x}: {n} lugares novos para caixas! 🐝', '{x}: {n} new spots for hives! 🐝', '{x}: ¡{n} lugares nuevos para colmenas! 🐝'],
  kitT: ['As ilhas ganharam enfeites novos! 🎀', 'The islands got new decorations! 🎀', '¡Las islas recibieron adornos nuevos! 🎀'],
  kitNew: ['A ilha nova já veio enfeitada! 🎀', 'The new island came decorated! 🎀', '¡La isla nueva ya vino adornada! 🎀'],
  fechar: ['Fechar', 'Close', 'Cerrar'],
  more: ['Mais', 'More', 'Más'],
  homeV: ['Voltar para a ilha', 'Back to the island', 'Volver a la isla'],
  toTitle: ['Tela inicial', 'Title screen', 'Pantalla inicial'],
  dangerT: ['Recomeçar o jogo', 'Restart the game', 'Reiniciar el juego'],
  dangerTx: ['Apaga o jogo deste aparelho e começa do zero. Não dá para desfazer.', 'Erases the game on this device and starts from scratch. It cannot be undone.', 'Borra el juego de este aparato y empieza de cero. No se puede deshacer.'],
  falta: ['Faltam', 'Need', 'Faltan'],
  cfShort: ['OK?', 'OK?', '¿OK?'],
  goB: ['Ir', 'Go', 'Ir'],
  qLeft: ['mais {n} {n:missão|missões}', '{n} more {n:quest|quests}', '{n} {n:misión|misiones} más'],
  treePick: ['Qual árvore plantar aqui?', 'Which tree to plant here?', '¿Qué árbol plantar aquí?'],
  plantB: ['Plantar', 'Plant', 'Plantar'],
  hvFill: ['Enchendo: {a} de {b}', 'Filling: {a} of {b}', 'Llenando: {a} de {b}'],
  hvTip: ['A caixa dá mel quando enche. Volte quando aparecer "Cheia!"', 'The hive gives honey when it is full. Come back when it says "Full!"', 'La colmena da miel cuando se llena. Vuelve cuando diga "¡Llena!"'],
  shopSignT: ['Barraca aberta', 'Stall open', 'Puesto abierto'],
  shopCloseQ: ['Fechar a barraca agora? Quem está esperando vai embora.', 'Close the stall now? Anyone waiting will leave.', '¿Cerrar el puesto ahora? Quien esté esperando se irá.'],
  shopKeep: ['Deixar aberta', 'Keep it open', 'Dejarlo abierto'],
  shopCloseB: ['Fechar a barraca', 'Close the stall', 'Cerrar el puesto'],
  rotL: ['Girar para a esquerda', 'Turn left', 'Girar a la izquierda'],
  rotR: ['Girar para a direita', 'Turn right', 'Girar a la derecha'],
  natTag: ['Nativa do Brasil', 'Native to Brazil', 'Nativa de Brasil'],
  dspAdega: ['+{n} na adega do castelo', '+{n} in the castle cellar', '+{n} en la bodega del castillo'],
  cstTxt: ['A Rainha das abelhas mora aqui. A adega do castelo guarda mais {n} potes de mel, e todo dia a Rainha faz um pedido.', 'The Queen bee lives here. The castle cellar stores {n} more honey jars, and every day the Queen places an order.', 'La Reina de las abejas vive aquí. La bodega del castillo guarda {n} frascos de miel más, y cada día la Reina hace un pedido.'],
  cstHi: ['O Castelo de Mel é seu! A adega guarda mais {n} potes 👑', 'The Honey Castle is yours! The cellar stores {n} more jars 👑', '¡El Castillo de Miel es tuyo! La bodega guarda {n} frascos más 👑'],
  rqT: ['Pedido da Rainha', "The Queen's order", 'Pedido de la Reina'],
  rqTxt: ['Ela pede o mel que você tem de sobra e paga o dobro.', 'She asks for the honey you have the most of and pays double.', 'Pide la miel que más te sobra y paga el doble.'],
  rqGo: ['Entregar', 'Deliver', 'Entregar'],
  rqNeed: ['Ainda faltam potes para o pedido', 'Not enough jars for the order yet', 'Aún faltan frascos para el pedido'],
  rqDone: ['Entregue! A Rainha faz outro pedido amanhã.', 'Delivered! The Queen will ask again tomorrow.', '¡Entregado! La Reina pide otra vez mañana.'],
  rqThanks: ['A Rainha agradece! +{c} 🪙', 'The Queen thanks you! +{c} 🪙', '¡La Reina te lo agradece! +{c} 🪙'],
  rqGiftN: ['Presente da Rainha a cada {n} pedidos: {k} de {n}', 'A royal gift every {n} orders: {k} of {n}', 'Regalo de la Reina cada {n} pedidos: {k} de {n}'],
  rqGift: ['Presente da Rainha: {x}! 🎁', 'A gift from the Queen: {x}! 🎁', '¡Regalo de la Reina: {x}! 🎁'],
  rqHint: ['A Rainha fez um pedido no Castelo de Mel 👑', 'The Queen placed an order at the Honey Castle 👑', 'La Reina hizo un pedido en el Castillo de Miel 👑']
});
