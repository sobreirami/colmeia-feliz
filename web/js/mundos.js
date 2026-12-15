// Colmeia Feliz — fase 4 ("mundos"): seis biomas brasileiros, cada um com ilhas, cores, abelhas, plantas,
// bichos e uma regra própria. Viagem de balão entre os mundos. Só dados e textos (pt, en, es).
// Abelhas: As abelhas sem-ferrão dos biomas brasileiros (SBPC); Embrapa; Revista Pesquisa FAPESP; Jardim da Botânica USP-RP.
(function () {
  const C = window.CF2, S = C.W.sitio, M = C.M = {};

  // ---------- ilhas: os mesmos lugares do Sítio, com nomes do bioma ----------
  // cada ilha abre dentro da faixa de 15 níveis do mundo; preço x pm (o mundo novo custa mais)
  const ORD = ['apiario', 'jardim', 'praca', 'prado', 'meliponario', 'frutas', 'mata', 'arco', 'real', 'castelo'], OFF = [0, 0, 1, 2, 4, 6, 8, 11, 12, 14];
  const lands = (L0, pm, names, kit) => { const o = {}; ORD.forEach((id, i) => { o[id] = Object.assign({}, S.lands[id], { n: names[id], p: Math.round(S.lands[id].p * pm / 10) * 10, lvl: L0 + OFF[i], kit: (kit && kit[id]) || [] }) }); return o };
  // enfeites que vêm com cada ilha (fase 5): ficam nos mesmos lugares dos kits do Sítio (CF2.KIT), com os bichos e as coisas do bioma
  const loops = S.loops;

  // ---------- os mundos ----------
  Object.assign(C.W, {
    mata: {
      n: ['Mata Atlântica', 'Atlantic Forest', 'Mata Atlántica'], a: ['à', 'the', 'a la'], ic: '🌳', lvl: 30, R: 14, tree: 'mata', rule: 'resina', npc: null, hive: 'c_guaraipo',
      pal: { g: 0x63b24c, r1: 0x58a845, r2: 0x6fbf58, s: 0x8a5a33, k: 0x6b4226, rock: 0x8c9a86, lf1: 0x2f8a3a, lf2: 0x3fa04a, bu: 0x358f3d, trunk: 0x5e3d22, path: 0xb39468, water: 0x5ab8d8, dots: [0xff5a4a, 0xffd23f, 0xffffff, 0xc79bff] },
      lands: lands(30, 2, {
        apiario: ['Clareira das Abelhas', 'Bee Clearing', 'Claro de las Abejas'], jardim: ['Ilha das Bromélias', 'Bromeliad Island', 'Isla de las Bromelias'],
        praca: ['Ilha da Cachoeira', 'Waterfall Island', 'Isla de la Cascada'], prado: ['Ilha das Samambaias', 'Fern Island', 'Isla de los Helechos'],
        meliponario: ['Ilha do Guaraipo', 'Guaraipo Island', 'Isla del Guaraipo'], frutas: ['Ilha das Jabuticabas', 'Jabuticaba Island', 'Isla de las Jabuticabas'],
        mata: ['Ilha dos Jequitibás', 'Jequitibá Island', 'Isla de los Jequitibás'], arco: ['Ilha do Mico-leão', 'Lion Tamarin Island', 'Isla del Tití León'],
        real: ['Ilha da Serra do Mar', 'Serra do Mar Island', 'Isla de la Sierra del Mar'], castelo: ['Ilha do Tucano', 'Toucan Island', 'Isla del Tucán']
      }, { apiario: ['troncoNinho', 'hotel', 'bebedouro', 'placa'], jardim: ['bromelias', 'bromelias', 'vaso', 'floreira'], praca: ['cascata', 'pedras', 'sapo', 'banco'], prado: ['toco', 'cogumeloLuz', 'pedras', 'sapo'], meliponario: ['troncoNinho', 'troncoNinho', 'placa', 'hotel'], frutas: ['mesa', 'carrinho', 'banco'], mata: ['toco', 'cogumeloLuz', 'troncoNinho', 'sagui'], arco: ['mico', 'laguinho', 'bromelias'], real: ['pedras', 'cascata', 'toco'], castelo: ['tucano', 'sagui', 'bromelias', 'toco'] }), loops
    },
    caatinga: {
      n: ['Caatinga', 'Caatinga', 'Caatinga'], a: ['à', 'the', 'a la'], ic: '🌵', lvl: 45, R: 14, tree: 'caatinga', rule: 'seca', npc: 'jandira', hive: 'c_jandaira', rain: .12,
      pal: { g: 0xc8b86a, r1: 0xb8a85a, r2: 0xd6c47c, s: 0xc0824a, k: 0xa0693a, rock: 0xc9b8a0, lf1: 0x8fa65a, lf2: 0xa8b46a, bu: 0x8a9a4a, trunk: 0x8a7d70, path: 0xead6a6, water: 0x6cc6ff, dots: [0xffd23f, 0xffffff, 0xff9a1f, 0xff8fb1] },
      lands: lands(45, 2.5, {
        apiario: ['Ilha da Jandaíra', 'Jandaíra Island', 'Isla de la Jandaíra'], jardim: ['Ilha do Mandacaru', 'Mandacaru Island', 'Isla del Mandacarú'],
        praca: ['Ilha da Feira do Sertão', 'Backlands Fair Island', 'Isla de la Feria del Sertón'], prado: ['Ilha do Marmeleiro', 'Marmeleiro Island', 'Isla del Marmeleiro'],
        meliponario: ['Ilha das Umburanas', 'Umburana Island', 'Isla de las Umburanas'], frutas: ['Ilha do Umbu', 'Umbu Island', 'Isla del Umbú'],
        mata: ['Ilha do Angico', 'Angico Island', 'Isla del Angico'], arco: ['Ilha da Asa-branca', 'Picazuro Pigeon Island', 'Isla de la Paloma Picazuró'],
        real: ['Ilha do Lajedo', 'Rock Plateau Island', 'Isla del Lajedo'], castelo: ['Ilha do Juazeiro', 'Juazeiro Island', 'Isla del Juazeiro']
      }, { apiario: ['troncoNinho', 'bebedouro', 'placa', 'hotel'], jardim: ['mandacaru', 'mandacaru', 'pedras'], praca: ['carroca', 'banco', 'poco', 'lampiao'], prado: ['calango', 'pedras', 'toco'], meliponario: ['troncoNinho', 'troncoNinho', 'placa'], frutas: ['mesa', 'carrinho', 'poco'], mata: ['toco', 'tatu', 'pedras'], arco: ['asabranca', 'bebedouro', 'pedras'], real: ['pedras', 'pedras', 'calango'], castelo: ['tatu', 'asabranca', 'mandacaru', 'banco'] }), loops
    },
    amazonia: {
      n: ['Amazônia', 'Amazon', 'Amazonia'], a: ['à', 'the', 'a la'], ic: '🛶', lvl: 60, R: 14, tree: 'amazonia', rule: 'rio', npc: 'raul', hive: 'c_renda', rain: .5, boat: 1, river: { y: -.55, c: 0x4f8f86 },
      pal: { g: 0x4fae5a, r1: 0x3f9a4a, r2: 0x5ab85f, s: 0x7a4a2a, k: 0x5a3a1e, rock: 0x7d7a6a, lf1: 0x1f7a3a, lf2: 0x2f8f42, bu: 0x237f3a, trunk: 0x5a3a1e, path: 0xc9a16b, water: 0x4f8f86, dots: [0xff6f61, 0xffd23f, 0xff8fb1, 0xffffff] },
      lands: lands(60, 3, {
        apiario: ['Ilha da Uruçu', 'Uruçu Island', 'Isla de la Uruçu'], jardim: ['Ilha das Vitórias-régias', 'Giant Water Lily Island', 'Isla de las Victorias Regias'],
        praca: ['Ilha da Comunidade', 'Riverside Village Island', 'Isla de la Comunidad'], prado: ['Ilha do Igapó', 'Flooded Forest Island', 'Isla del Igapó'],
        meliponario: ['Ilha da Castanheira', 'Brazil Nut Island', 'Isla del Castaño'], frutas: ['Ilha do Açaí', 'Açaí Island', 'Isla del Asaí'],
        mata: ['Ilha da Sumaúma', 'Kapok Tree Island', 'Isla de la Ceiba'], arco: ['Ilha do Boto', 'River Dolphin Island', 'Isla del Delfín Rosado'],
        real: ['Ilha do Encontro das Águas', 'Meeting of Waters Island', 'Isla del Encuentro de las Aguas'], castelo: ['Ilha da Arara', 'Macaw Island', 'Isla del Guacamayo']
      }, { apiario: ['troncoNinho', 'hotel', 'placa', 'bebedouro'], jardim: ['laguinho', 'ponteEnf', 'vaso'], praca: ['palafita', 'banco', 'lampiao'], prado: ['laguinho', 'sapo', 'barquinho'], meliponario: ['troncoNinho', 'troncoNinho', 'placa'], frutas: ['mesa', 'carrinho', 'banco'], mata: ['preguica', 'toco', 'cogumeloLuz'], arco: ['boto', 'barquinho', 'pedras'], real: ['barquinho', 'ponteEnf', 'pedras'], castelo: ['arara', 'arara', 'preguica', 'toco'] }), loops
    },
    cerrado: {
      n: ['Cerrado', 'Cerrado', 'Cerrado'], a: ['ao', 'the', 'al'], ic: '🌾', lvl: 75, R: 14, tree: 'cerrado', rule: 'ipe', npc: null, hive: 'c_uamarela',
      pal: { g: 0xb6c25a, r1: 0xa8b24a, r2: 0xc6cf6a, s: 0xc0582a, k: 0x9a3a1e, rock: 0xb89a7a, lf1: 0x7a9a3a, lf2: 0x8fae4a, bu: 0x7a9a3a, trunk: 0x4f3424, path: 0xd98a5a, water: 0x6cc6ff, dots: [0xffd23f, 0xff8fb1, 0xffffff, 0xc79bff] },
      lands: lands(75, 3.5, {
        apiario: ['Ilha da Uruçu-amarela', 'Yellow Uruçu Island', 'Isla de la Uruçu Amarilla'], jardim: ['Ilha dos Ipês', 'Ipê Tree Island', 'Isla de los Lapachos'],
        praca: ['Ilha da Vereda', 'Vereda Island', 'Isla de la Vereda'], prado: ['Ilha do Campo Limpo', 'Open Grassland Island', 'Isla del Campo Abierto'],
        meliponario: ['Ilha do Pequi', 'Pequi Island', 'Isla del Pequí'], frutas: ['Ilha da Cagaita', 'Cagaita Island', 'Isla de la Cagaita'],
        mata: ['Ilha dos Buritis', 'Buriti Palm Island', 'Isla de los Buritíes'], arco: ['Ilha do Lobo-guará', 'Maned Wolf Island', 'Isla del Aguará Guazú'],
        real: ['Ilha da Chapada', 'Plateau Island', 'Isla de la Meseta'], castelo: ['Ilha do Cupinzeiro', 'Termite Mound Island', 'Isla del Termitero']
      }, { apiario: ['troncoNinho', 'hotel', 'bebedouro', 'placa'], jardim: ['seriema', 'banco', 'vaso'], praca: ['bica', 'banco', 'lampiao'], prado: ['cupinzeiro', 'seriema', 'pedras'], meliponario: ['troncoNinho', 'troncoNinho', 'placa'], frutas: ['mesa', 'carrinho', 'banco'], mata: ['laguinho', 'sapo', 'toco'], arco: ['loboguara', 'cupinzeiro', 'pedras'], real: ['pedras', 'pedras', 'cascata'], castelo: ['cupinzeiro', 'cupinzeiro', 'tamandua', 'seriema'] }), loops
    },
    pantanal: {
      n: ['Pantanal', 'Pantanal', 'Pantanal'], a: ['ao', 'the', 'al'], ic: '🐊', lvl: 90, R: 14, tree: 'pantanal', rule: 'cheia', npc: null, hive: 'c_plebeia', river: { y: -.7, c: 0x5a9fb4 },
      pal: { g: 0x7cc35a, r1: 0x6cb84a, r2: 0x8fd16a, s: 0x9a7a4a, k: 0x7a5a3a, rock: 0xa9a39a, lf1: 0x4a9a3a, lf2: 0x5aae4a, bu: 0x4a9a3a, trunk: 0x7a5a3a, path: 0xd9bf8a, water: 0x5a9fb4, dots: [0xff8fb1, 0xffd23f, 0xffffff, 0xc79bff] },
      lands: lands(90, 4, {
        apiario: ['Ilha da Mirim do Pantanal', 'Pantanal Mirim Island', 'Isla de la Mirim del Pantanal'], jardim: ['Ilha do Aguapé', 'Water Hyacinth Island', 'Isla del Camalote'],
        praca: ['Ilha da Fazenda Pantaneira', 'Pantanal Ranch Island', 'Isla de la Estancia Pantanera'], prado: ['Ilha da Baía', 'Lagoon Island', 'Isla de la Bahía'],
        meliponario: ['Ilha do Cumbaru', 'Cumbaru Island', 'Isla del Cumbarú'], frutas: ['Ilha do Tarumã', 'Tarumã Island', 'Isla del Tarumá'],
        mata: ['Ilha da Cordilheira', 'Wooded Ridge Island', 'Isla de la Cordillera'], arco: ['Ilha do Tuiuiú', 'Jabiru Island', 'Isla del Tuyuyú'],
        real: ['Ilha do Carandá', 'Carandá Palm Island', 'Isla del Carandá'], castelo: ['Ilha da Capivara', 'Capybara Island', 'Isla del Carpincho']
      }, { apiario: ['troncoNinho', 'hotel', 'bebedouro', 'placa'], jardim: ['laguinho', 'patinhos', 'vaso'], praca: ['carroca', 'vaca', 'porteira', 'banco'], prado: ['laguinho', 'jacare', 'sapo'], meliponario: ['troncoNinho', 'troncoNinho', 'placa'], frutas: ['mesa', 'carrinho', 'banco'], mata: ['toco', 'cogumeloLuz', 'pedras'], arco: ['tuiuiu', 'laguinho', 'chalana'], real: ['chalana', 'pedras', 'toco'], castelo: ['capivara', 'capivara', 'jacare', 'laguinho'] }), loops
    },
    pampa: {
      n: ['Pampa', 'Pampa', 'Pampa'], a: ['ao', 'the', 'a la'], ic: '🌬️', lvl: 105, R: 14, tree: 'pampa', rule: 'frio', npc: null, hive: 'c_mourela',
      pal: { g: 0x96d468, r1: 0x88cc5c, r2: 0xa6e078, s: 0xa8824f, k: 0x8a6a3f, rock: 0x9aa0a6, lf1: 0x4f9a45, lf2: 0x5fb04f, bu: 0x6fb85a, trunk: 0x6b4a2a, path: 0xd9c49a, water: 0x6cc6ff, dots: [0xffffff, 0xffd23f, 0xb58ae6, 0xff8fb1] },
      lands: lands(105, 4.5, {
        apiario: ['Ilha da Mourela', 'Mourella Island', 'Isla de la Mourella'], jardim: ['Ilha da Macela', 'Macela Island', 'Isla de la Marcela'],
        praca: ['Ilha do Galpão', 'Ranch House Island', 'Isla del Galpón'], prado: ['Ilha da Coxilha', 'Rolling Hills Island', 'Isla de la Cuchilla'],
        meliponario: ['Ilha da Gabiroba', 'Gabiroba Island', 'Isla de la Guabiroba'], frutas: ['Ilha do Butiá', 'Butiá Palm Island', 'Isla del Butiá'],
        mata: ['Ilha do Capão de Mato', 'Grove Island', 'Isla del Monte'], arco: ['Ilha do Quero-quero', 'Southern Lapwing Island', 'Isla del Tero'],
        real: ['Ilha da Lagoa', 'Lagoon Island', 'Isla de la Laguna'], castelo: ['Ilha da Ema', 'Rhea Island', 'Isla del Ñandú']
      }, { apiario: ['troncoNinho', 'hotel', 'bebedouro', 'placa'], jardim: ['floreira', 'vaso', 'banco'], praca: ['carroca', 'cuia', 'banco', 'lampiao'], prado: ['ovelha', 'ovelha', 'porteira', 'queroquero'], meliponario: ['troncoNinho', 'troncoNinho', 'placa'], frutas: ['mesa', 'carrinho', 'poco'], mata: ['toco', 'cogumeloLuz', 'graxaim'], arco: ['queroquero', 'pedras', 'cerca'], real: ['laguinho', 'patinhos', 'barquinho'], castelo: ['ema', 'ema', 'graxaim', 'porteira'] }), loops
    }
  });
  S.ic = '🏡'; S.rule = null; S.hive = 'madeira';
  // na Amazônia as ilhas se ligam por passarelas de palafita com barco
  C.BR.barco = { n: ['Passarela com barco', 'Boardwalk with a boat', 'Pasarela con bote'], p: 300 };
  M.ORDER = ['sitio', 'mata', 'caatinga', 'amazonia', 'cerrado', 'pantanal', 'pampa'];

  // ---------- abelhas novas (uma ou três por mundo) ----------
  // c corpo, s listras, size tamanho, speed velocidade, w mundo de origem, fav plantas favoritas, f fato curto e verdadeiro
  M.SP = {
    guaraipo: { w: 'mata', c: 0x2a2018, s: 0xc9a25a, size: .85, speed: 3, fav: ['quaresmeira', 'jabuticabeira'], n: ['Guaraipo', 'Guaraipo', 'Guaraipo'],
      f: ['Abelha sem ferrão da Mata Atlântica. A casa dela quase sempre tem mais de uma rainha!', 'A stingless bee of the Atlantic Forest. Its home almost always has more than one queen!', 'Abeja sin aguijón de la Mata Atlántica. ¡Su casa casi siempre tiene más de una reina!'] },
    irai: { w: 'mata', c: 0x1f1f1f, s: 0x8a6a3a, size: .5, speed: 4.4, fav: ['aroeira'], n: ['Iraí', 'Iraí', 'Iraí'],
      f: ['Fecha a portinha do ninho ao anoitecer e abre de manhã. Mora até em muros e tijolos na cidade.', 'It closes its nest door at dusk and opens it in the morning. It even lives in walls and bricks in town.', 'Cierra la puertita del nido al anochecer y la abre por la mañana. Vive hasta en muros y ladrillos de la ciudad.'] },
    bora: { w: 'mata', c: 0xc98a2a, s: 0x6b3d12, size: .65, speed: 4, fav: ['pitangueira'], n: ['Borá', 'Borá', 'Borá'],
      f: ['Mora em ocos de árvores. Como não tem ferrão, se defende com mordidinhas.', 'It lives in hollow trees. Since it has no sting, it defends itself with tiny bites.', 'Vive en huecos de árboles. Como no tiene aguijón, se defiende con mordisquitos.'] },
    jandaira: { w: 'caatinga', c: 0x8a5a2a, s: 0xf2c14e, size: .8, speed: 3, fav: ['catanduva', 'cajueiro'], n: ['Jandaíra', 'Jandaíra', 'Jandaíra'],
      f: ['Abelha da Caatinga que mora no oco da umburana. A rainha fica tão grande que nem consegue mais voar.', 'A Caatinga bee that lives inside hollow umburana trees. Its queen grows so big she can no longer fly.', 'Abeja de la Caatinga que vive en el hueco de la umburana. La reina crece tanto que ya no puede volar.'] },
    branca: { w: 'caatinga', c: 0x2b2b2b, s: 0xeeeeee, size: .55, speed: 4.4, fav: ['umbuzeiro'], n: ['Abelha-branca', 'Abelha-branca', 'Abeja blanca'],
      f: ['Vive na Caatinga e guarda o mel em potinhos de cera, como as outras abelhas sem ferrão.', 'It lives in the Caatinga and keeps honey in little wax pots, like other stingless bees.', 'Vive en la Caatinga y guarda la miel en potecitos de cera, como las otras abejas sin aguijón.'] },
    mosquito: { w: 'caatinga', c: 0x222222, s: 0x5a4a2a, size: .38, speed: 4.8, fav: ['chanana'], n: ['Abelha-mosquito', 'Mosquito bee', 'Abeja mosquito'],
      f: ['É tão pequena que parece um mosquito, mas é uma abelha que faz mel.', 'It is so small it looks like a mosquito, but it is a bee that makes honey.', 'Es tan pequeña que parece un mosquito, pero es una abeja que hace miel.'] },
    renda: { w: 'amazonia', c: 0x3a2416, s: 0xb5541e, size: 1, speed: 3, fav: ['urucum', 'acai'], n: ['Uruçu-boca-de-renda', 'Lace-mouth uruçu', 'Uruçu boca de encaje'],
      f: ['Uma uruçu grandona da Amazônia. O nome vem da entrada do ninho, que parece uma renda.', 'A big uruçu from the Amazon. Its name comes from its nest entrance, which looks like lace.', 'Una uruçu grandota de la Amazonia. El nombre viene de la entrada del nido, que parece encaje.'] },
    uamarela: { w: 'cerrado', c: 0x4a3220, s: 0xf2a516, size: .95, speed: 3, fav: ['ipe', 'cagaiteira'], n: ['Uruçu-amarela', 'Yellow uruçu', 'Uruçu amarilla'],
      f: ['Abelha do Cerrado ameaçada de extinção. O mel dela é um dos mais saborosos das nativas.', 'An endangered Cerrado bee. Its honey is one of the tastiest of the native bees.', 'Abeja del Cerrado en peligro de extinción. Su miel es de las más sabrosas de las nativas.'] },
    plebeia: { w: 'pantanal', c: 0x2a2018, s: 0xd9b37a, size: .4, speed: 4.8, fav: ['cumbaru', 'taruma'], n: ['Mirim do Pantanal', 'Pantanal mirim', 'Mirim del Pantanal'],
      f: ['Uma mirim pequenininha. O nome dela, catamarcensis, vem de Catamarca, na Argentina.', 'A tiny mirim bee. Its name, catamarcensis, comes from Catamarca, in Argentina.', 'Una mirim pequeñita. Su nombre, catamarcensis, viene de Catamarca, en Argentina.'] },
    mourela: { w: 'pampa', c: 0x2a3a5a, s: 0x5a7ac9, size: .5, speed: 4.4, fav: ['macela', 'gabirobeira'], n: ['Mourela', 'Mourella', 'Mourella'],
      f: ['Abelhinha dos campos do Sul, de cor azulada: caerulea quer dizer azul em latim.', 'A little bee of the southern grasslands, with a bluish color: caerulea means blue in Latin.', 'Abejita de los campos del Sur, de color azulado: caerulea significa azul en latín.'] }
  };
  // caixas: uma por abelha; lvl = nível do mundo; w = mundo onde se compra antes de levar a abelha no balão
  M.HT = {
    c_guaraipo: { w: 'mata', sp: 'guaraipo', lvl: 30, p: 420, cap: 16, jars: 2, bees: 3, box: 0x9a7a4a, n: ['Caixa de guaraipo', 'Guaraipo box', 'Caja de guaraipo'] },
    c_irai: { w: 'mata', sp: 'irai', lvl: 32, p: 380, cap: 12, jars: 1, bees: 4, box: 0xd8c8a0, n: ['Caixa de iraí', 'Iraí box', 'Caja de iraí'] },
    c_bora: { w: 'mata', sp: 'bora', lvl: 34, p: 340, cap: 14, jars: 2, bees: 3, box: 0xb5541e, n: ['Caixa de borá', 'Borá box', 'Caja de borá'] },
    c_jandaira: { w: 'caatinga', sp: 'jandaira', lvl: 45, p: 520, cap: 18, jars: 2, bees: 3, box: 0xd9b37a, n: ['Caixa de jandaíra', 'Jandaíra box', 'Caja de jandaíra'] },
    c_branca: { w: 'caatinga', sp: 'branca', lvl: 47, p: 480, cap: 14, jars: 1, bees: 4, box: 0xf2efe9, n: ['Caixa de abelha-branca', 'Abelha-branca box', 'Caja de abeja blanca'] },
    c_mosquito: { w: 'caatinga', sp: 'mosquito', lvl: 49, p: 450, cap: 12, jars: 1, bees: 5, box: 0x8fb6c9, n: ['Caixa de abelha-mosquito', 'Mosquito bee box', 'Caja de abeja mosquito'] },
    c_renda: { w: 'amazonia', sp: 'renda', lvl: 60, p: 700, cap: 22, jars: 3, bees: 3, box: 0x6b8e3a, n: ['Caixa de uruçu-boca-de-renda', 'Lace-mouth uruçu box', 'Caja de uruçu boca de encaje'] },
    c_uamarela: { w: 'cerrado', sp: 'uamarela', lvl: 75, p: 800, cap: 22, jars: 3, bees: 3, box: 0xe8b84a, n: ['Caixa de uruçu-amarela', 'Yellow uruçu box', 'Caja de uruçu amarilla'] },
    c_plebeia: { w: 'pantanal', sp: 'plebeia', lvl: 90, p: 850, cap: 14, jars: 2, bees: 5, box: 0x5ec8ff, n: ['Caixa de mirim do Pantanal', 'Pantanal mirim box', 'Caja de mirim del Pantanal'] },
    c_mourela: { w: 'pampa', sp: 'mourela', lvl: 105, p: 950, cap: 14, jars: 2, bees: 5, box: 0x7a8ec9, n: ['Caixa de mourela', 'Mourella box', 'Caja de mourella'] }
  };
  // mel de cada abelha nova: preço do pote e cores do pote [mel, borda, tampa]
  M.PRICE = { guaraipo: 26, irai: 22, bora: 16, jandaira: 30, branca: 24, mosquito: 28, renda: 34, uamarela: 38, plebeia: 36, mourela: 40 };
  M.HCOL = {
    guaraipo: ['#e0a040', '#8a5a10', '#6b8e3a'], irai: ['#f2d27a', '#a67c1a', '#4a78c2'], bora: ['#e8b04a', '#8a5a10', '#c9a16b'],
    jandaira: ['#f7c948', '#a8790a', '#d9774a'], branca: ['#fff1c9', '#c9a65a', '#9fd3ff'], mosquito: ['#ffe9a8', '#c9a200', '#8be37a'],
    renda: ['#d4781e', '#7a3a0c', '#e8d2a0'], uamarela: ['#ffb020', '#a86a00', '#ffd23f'], plebeia: ['#fff3b0', '#c9a200', '#5ec8ff'], mourela: ['#ffe7a0', '#b8860b', '#5a7ac9']
  };

  // ---------- plantas de cada bioma (w: onde dá para plantar) ----------
  M.FL = {
    chanana: { w: ['caatinga'], lvl: 45, n: ['Chanana', 'Yellow alder', 'Chanana'], cost: 30, nec: 6, pollen: 3, petal: 0xfff1d6, center: 0x3b2412, h: .8, grow: 40, bloom: 150 },
    marmeleiro: { w: ['caatinga'], lvl: 46, st: 'spike', n: ['Marmeleiro', 'Marmeleiro shrub', 'Marmeleiro'], cost: 34, nec: 7, pollen: 2, petal: 0xf4f4ea, center: 0xd8e0b0, h: 1.3, grow: 45, bloom: 150 },
    macela: { w: ['pampa'], lvl: 105, st: 'cluster', n: ['Macela', 'Macela', 'Marcela'], cost: 60, nec: 8, pollen: 3, petal: 0xffd23f, center: 0xf2c14e, h: .9, grow: 50, bloom: 170 }
  };
  M.TR = {
    quaresmeira: { w: ['mata'], lvl: 30, n: ['Quaresmeira', 'Glory tree', 'Quaresmeira'], cost: 90, blossom: 0x9b59d0, fruit: 0x7a5a3a, grow: 80, leaves: 40, bloom: 80, val: 30 },
    catanduva: { w: ['caatinga'], lvl: 45, n: ['Catanduva', 'Catanduva tree', 'Catanduva'], cost: 100, blossom: 0xfff2a8, fruit: 0x8a6a3a, grow: 80, leaves: 40, bloom: 85, val: 30 },
    angico: { w: ['caatinga'], lvl: 46, res: 1, n: ['Angico', 'Angico tree', 'Angico'], cost: 110, blossom: 0xfffbe0, fruit: 0x7a5a2a, grow: 85, leaves: 40, bloom: 85, val: 32 },
    umbuzeiro: { w: ['caatinga'], lvl: 47, n: ['Umbuzeiro', 'Umbu tree', 'Umbú'], cost: 120, blossom: 0xffffff, fruit: 0xb8d86a, grow: 90, leaves: 40, bloom: 85, val: 36 },
    jucazeiro: { w: ['caatinga'], lvl: 48, n: ['Jucazeiro', 'Brazilian ironwood', 'Palo hierro'], cost: 120, blossom: 0xffd23f, fruit: 0x5a3a1e, grow: 90, leaves: 40, bloom: 85, val: 34 },
    cajueiro: { w: ['caatinga'], lvl: 50, n: ['Cajueiro', 'Cashew tree', 'Marañón'], cost: 130, blossom: 0xffb3c8, fruit: 0xff6f2a, grow: 95, leaves: 40, bloom: 90, val: 40 },
    jenipapeiro: { w: ['amazonia'], lvl: 60, n: ['Jenipapeiro', 'Genipap tree', 'Jagua'], cost: 140, blossom: 0xfff6d6, fruit: 0x8a6a4a, grow: 95, leaves: 40, bloom: 90, val: 42 },
    acai: { w: ['amazonia'], lvl: 62, n: ['Açaizeiro', 'Açaí palm', 'Asaí'], cost: 150, blossom: 0xd8c88a, fruit: 0x3b1a4a, grow: 100, leaves: 40, bloom: 90, val: 46 },
    ipe: { w: ['cerrado'], sh: 'ipe', b2: 0xf5c400, bc: [0xfff3a0, 0xffd23f], lvl: 75, n: ['Ipê-amarelo', 'Yellow ipê', 'Lapacho amarillo'], cost: 160, blossom: 0xffd23f, fruit: 0x8a7a4a, grow: 100, leaves: 40, bloom: 95, val: 40 },
    cagaiteira: { w: ['cerrado'], lvl: 76, n: ['Cagaiteira', 'Cagaita tree', 'Cagaita'], cost: 160, blossom: 0xffffff, fruit: 0xf2e03a, grow: 100, leaves: 40, bloom: 95, val: 46 },
    pequizeiro: { w: ['cerrado'], lvl: 78, n: ['Pequizeiro', 'Pequi tree', 'Pequí'], cost: 170, blossom: 0xfff6d6, fruit: 0x8fb84a, grow: 105, leaves: 40, bloom: 95, val: 50 },
    cumbaru: { w: ['pantanal'], lvl: 90, n: ['Cumbaru', 'Baru tree', 'Cumbarú'], cost: 180, blossom: 0xe9c4ff, fruit: 0x8a6a3a, grow: 105, leaves: 40, bloom: 95, val: 52 },
    taruma: { w: ['pantanal'], lvl: 91, n: ['Tarumã', 'Tarumã tree', 'Tarumá'], cost: 180, blossom: 0xc9b8ff, fruit: 0x2b1a3a, grow: 105, leaves: 40, bloom: 95, val: 52 },
    gabirobeira: { w: ['pampa'], lvl: 105, n: ['Gabirobeira', 'Gabiroba tree', 'Guabiroba'], cost: 190, blossom: 0xffffff, fruit: 0xf2c14e, grow: 110, leaves: 40, bloom: 100, val: 56 }
  };
  Object.assign(C.V.BLO, {
    quaresmeira: [0, 1, 2, 3], catanduva: [11, 0, 1, 2, 3], angico: [8, 9, 10], umbuzeiro: [9, 10, 11], jucazeiro: [10, 11, 0], cajueiro: [7, 8, 9, 10],
    chanana: [0, 1, 2, 3, 4], marmeleiro: [1, 2, 3], jenipapeiro: [9, 10, 11], acai: [8, 9, 10, 11], ipe: [6, 7, 8], cagaiteira: [7, 8], pequizeiro: [7, 8, 9, 10],
    cumbaru: [9, 10, 11], taruma: [8, 9, 10], gabirobeira: [8, 9, 10], macela: [2, 3, 4]
  });
  Object.assign(C.V.PF, {
    quaresmeira: ['Floresce perto da Quaresma, por isso tem esse nome. As abelhas grandes vibram para soltar o pólen.', 'It blooms around Lent, which gives it its name. Big bees buzz to shake out the pollen.', 'Florece cerca de la Cuaresma, de ahí su nombre. Las abejas grandes vibran para soltar el polen.'],
    catanduva: ['Árvore da Caatinga que dá o pólen principal da jandaíra de dezembro a abril.', 'A Caatinga tree that gives the jandaíra bee its main pollen from December to April.', 'Árbol de la Caatinga que da el polen principal de la jandaíra de diciembre a abril.'],
    angico: ['Árvore da Caatinga que solta uma resina que as abelhas usam para fazer própolis.', 'A Caatinga tree with a resin that bees use to make propolis.', 'Árbol de la Caatinga con una resina que las abejas usan para hacer propóleo.'],
    umbuzeiro: ['Guarda água nas raízes para atravessar a seca. Dá o umbu, uma frutinha azedinha.', 'It stores water in its roots to get through the drought. It gives umbu, a tangy little fruit.', 'Guarda agua en las raíces para pasar la sequía. Da el umbú, una frutita ácida.'],
    jucazeiro: ['Também chamado de pau-ferro, tem a madeira duríssima e flores amarelas.', 'Also called ironwood, it has very hard wood and yellow flowers.', 'También llamado palo hierro, tiene madera durísima y flores amarillas.'],
    cajueiro: ['A parte que a gente chama de caju não é o fruto: o fruto de verdade é a castanha!', 'The part we call cashew apple is not the fruit: the real fruit is the nut!', 'La parte que llamamos marañón no es el fruto: ¡el fruto de verdad es la nuez!'],
    chanana: ['Uma florzinha que abre de manhã e fecha perto do meio-dia.', 'A little flower that opens in the morning and closes around noon.', 'Una florecita que abre por la mañana y cierra cerca del mediodía.'],
    marmeleiro: ['Arbusto da Caatinga que é uma das principais fontes de néctar das abelhas nativas.', 'A Caatinga shrub that is one of the main nectar sources for native bees.', 'Arbusto de la Caatinga que es una de las principales fuentes de néctar de las abejas nativas.'],
    jenipapeiro: ['Muitos povos indígenas usam o jenipapo para pintar a pele de preto-azulado.', 'Many Indigenous peoples use genipap to paint their skin blue-black.', 'Muchos pueblos indígenas usan la jagua para pintar la piel de negro azulado.'],
    acai: ['Palmeira da Amazônia. As abelhas sem ferrão visitam suas flores, e dela vem o açaí.', 'An Amazon palm. Stingless bees visit its flowers, and açaí berries come from it.', 'Palmera de la Amazonia. Las abejas sin aguijón visitan sus flores, y de ella viene el asaí.'],
    ipe: ['Na seca, perde as folhas e fica todo coberto de flores amarelas.', 'In the dry season it drops its leaves and gets covered in yellow flowers.', 'En la sequía pierde las hojas y se cubre de flores amarillas.'],
    cagaiteira: ['Árvore do Cerrado cheia de flores brancas que as abelhas adoram.', 'A Cerrado tree full of white flowers that bees love.', 'Árbol del Cerrado lleno de flores blancas que encantan a las abejas.'],
    pequizeiro: ['O pequi tem espinhos escondidos dentro: tem que comer com cuidado!', 'The pequi fruit hides spines inside: eat it carefully!', 'El pequí esconde espinas adentro: ¡hay que comerlo con cuidado!'],
    cumbaru: ['É o nome do baru no Pantanal. A castanha dele é comida por gente e por bichos.', 'It is what people in the Pantanal call the baru tree. Its nut feeds people and animals.', 'Así se llama el baru en el Pantanal. Su nuez alimenta a personas y animales.'],
    taruma: ['Na cheia, os frutos caem na água e viram comida de peixes.', 'During the flood, its fruits fall into the water and feed the fish.', 'En la creciente, los frutos caen al agua y alimentan a los peces.'],
    gabirobeira: ['Árvore do Sul que dá a gabiroba, uma frutinha amarela que os passarinhos adoram.', 'A southern tree that gives gabiroba, a little yellow fruit birds love.', 'Árbol del Sur que da la guabiroba, una frutita amarilla que encanta a los pájaros.'],
    macela: ['No Sul, muita gente colhe macela na Sexta-feira Santa para fazer chá.', 'In southern Brazil, many people pick macela on Good Friday to make tea.', 'En el sur de Brasil, mucha gente cosecha marcela el Viernes Santo para hacer té.']
  });

  // ---------- bichos de cada mundo: andam pelo mundo, entram no museu e viram enfeite na loja ----------
  M.Z = {
    mico: { w: 'mata', c: 0xff9a1f, n: ['Mico-leão-dourado', 'Golden lion tamarin', 'Tití león dorado'], f: ['Só vive na Mata Atlântica do Rio de Janeiro. Quase sumiu, e hoje está voltando com a ajuda de muita gente.', 'It lives only in the Atlantic Forest of Rio de Janeiro. It almost vanished, and now it is coming back with lots of help.', 'Solo vive en la Mata Atlántica de Río de Janeiro. Casi desapareció y hoy está volviendo con mucha ayuda.'] },
    tucano: { w: 'mata', c: 0xff8a1f, n: ['Tucano', 'Toucan', 'Tucán'], f: ['O bico enorme é leve e ajuda a esfriar o corpo no calor.', 'Its huge beak is light and helps cool its body in the heat.', 'Su enorme pico es liviano y ayuda a enfriar el cuerpo con el calor.'] },
    sagui: { w: 'mata', c: 0x8a7a6a, n: ['Sagui', 'Marmoset', 'Tití'], f: ['Pequeno e curioso, vive em grupo e adora frutas e a seiva das árvores.', 'Small and curious, it lives in groups and loves fruit and tree sap.', 'Pequeño y curioso, vive en grupo y le encantan las frutas y la savia de los árboles.'] },
    tatu: { w: 'caatinga', c: 0xb8865a, n: ['Tatu-bola', 'Three-banded armadillo', 'Tatú bolita'], f: ['Se enrola e vira uma bola para se proteger. Foi o mascote da Copa do Mundo de 2014.', 'It rolls into a ball to protect itself. It was the mascot of the 2014 World Cup.', 'Se enrolla como una pelota para protegerse. Fue la mascota del Mundial de 2014.'] },
    asabranca: { w: 'caatinga', c: 0x8a8a9a, n: ['Asa-branca', 'Picazuro pigeon', 'Paloma picazuró'], f: ['A pomba que inspirou a música Asa Branca, de Luiz Gonzaga.', 'The pigeon that inspired the song Asa Branca by Luiz Gonzaga.', 'La paloma que inspiró la canción Asa Branca, de Luiz Gonzaga.'] },
    calango: { w: 'caatinga', c: 0x7a9a4a, n: ['Calango', 'Calango lizard', 'Calango'], f: ['Lagarto do sertão que adora tomar sol nas pedras quentes.', 'A backlands lizard that loves sunbathing on hot rocks.', 'Lagarto del sertón al que le encanta tomar sol en las piedras calientes.'] },
    boto: { w: 'amazonia', c: 0xff9fbf, n: ['Boto-cor-de-rosa', 'Pink river dolphin', 'Delfín rosado'], f: ['É um golfinho de rio que vive na Amazônia e pode ser cor-de-rosa!', 'It is a river dolphin that lives in the Amazon and can be pink!', '¡Es un delfín de río que vive en la Amazonia y puede ser rosado!'] },
    arara: { w: 'amazonia', c: 0xe3262f, n: ['Arara-vermelha', 'Scarlet macaw', 'Guacamayo rojo'], f: ['Vive muitos anos e voa em casal pela floresta.', 'It lives for many years and flies through the forest in pairs.', 'Vive muchos años y vuela en pareja por la selva.'] },
    preguica: { w: 'amazonia', c: 0xa8916a, n: ['Preguiça', 'Sloth', 'Perezoso'], f: ['Mexe-se bem devagar e desce da árvore mais ou menos uma vez por semana.', 'It moves very slowly and climbs down its tree about once a week.', 'Se mueve muy despacio y baja del árbol más o menos una vez por semana.'] },
    loboguara: { w: 'cerrado', c: 0xd9661f, n: ['Lobo-guará', 'Maned wolf', 'Aguará guazú'], f: ['Come muita fruta, como a lobeira, e espalha as sementes pelo Cerrado.', 'It eats lots of fruit, like the wolf apple, and spreads the seeds across the Cerrado.', 'Come mucha fruta, como la fruta del lobo, y esparce las semillas por el Cerrado.'] },
    tamandua: { w: 'cerrado', c: 0x6a5a4a, n: ['Tamanduá-bandeira', 'Giant anteater', 'Oso hormiguero'], f: ['Não tem dentes: pega formigas e cupins com a língua comprida.', 'It has no teeth: it catches ants and termites with its long tongue.', 'No tiene dientes: atrapa hormigas y termitas con su lengua larga.'] },
    seriema: { w: 'cerrado', c: 0xc9b08a, n: ['Seriema', 'Red-legged seriema', 'Chuña'], f: ['Canta tão alto que dá para ouvir de muito longe.', 'It sings so loud you can hear it from far away.', 'Canta tan fuerte que se oye desde muy lejos.'] },
    capivara: { w: 'pantanal', c: 0xa8744a, n: ['Capivara', 'Capybara', 'Carpincho'], f: ['É o maior roedor do mundo e nada muito bem.', 'It is the largest rodent in the world and a great swimmer.', 'Es el roedor más grande del mundo y nada muy bien.'] },
    tuiuiu: { w: 'pantanal', c: 0xffffff, n: ['Tuiuiú', 'Jabiru stork', 'Tuyuyú'], f: ['É a ave símbolo do Pantanal.', 'It is the symbol bird of the Pantanal.', 'Es el ave símbolo del Pantanal.'] },
    jacare: { w: 'pantanal', c: 0x5a6a3a, n: ['Jacaré-do-pantanal', 'Yacare caiman', 'Yacaré'], f: ['Toma sol na beira da água para se aquecer.', 'It sunbathes at the water\'s edge to warm up.', 'Toma sol a la orilla del agua para calentarse.'] },
    queroquero: { w: 'pampa', c: 0xb8b8b0, n: ['Quero-quero', 'Southern lapwing', 'Tero'], f: ['Faz o ninho no chão e grita bem alto para proteger os filhotes.', 'It nests on the ground and shouts very loud to protect its chicks.', 'Hace el nido en el suelo y grita muy fuerte para proteger a sus pichones.'] },
    ema: { w: 'pampa', c: 0x9a948a, n: ['Ema', 'Greater rhea', 'Ñandú'], f: ['É a maior ave do Brasil. Quem choca os ovos é o pai!', 'It is the largest bird in Brazil. The father is the one who sits on the eggs!', 'Es el ave más grande de Brasil. ¡El que empolla los huevos es el papá!'] },
    graxaim: { w: 'pampa', c: 0x8a8a84, n: ['Graxaim-do-campo', 'Pampas fox', 'Zorro pampeano'], f: ['Uma raposinha dos campos do Sul que sai mais no fim da tarde e à noite.', 'A little fox of the southern grasslands that comes out mostly at dusk and at night.', 'Un zorrito de los campos del Sur que sale más al atardecer y de noche.'] }
  };
  // salas do museu de cada mundo: abelhas, plantas e bichos dele; o prêmio é um enfeite exclusivo
  M.ROOMS = [
    { k: 'w_mata', w: 'mata', ic: '🌳', n: ['Mata Atlântica', 'Atlantic Forest', 'Mata Atlántica'], rw: 'cachoeira' },
    { k: 'w_caatinga', w: 'caatinga', ic: '🌵', n: ['Caatinga', 'Caatinga', 'Caatinga'], rw: 'carranca' },
    { k: 'w_amazonia', w: 'amazonia', ic: '🛶', n: ['Amazônia', 'Amazon', 'Amazonia'], rw: 'vitoria' },
    { k: 'w_cerrado', w: 'cerrado', ic: '🌾', n: ['Cerrado', 'Cerrado', 'Cerrado'], rw: 'buriti' },
    { k: 'w_pantanal', w: 'pantanal', ic: '🐊', n: ['Pantanal', 'Pantanal', 'Pantanal'], rw: 'tuiuiuMad' },
    { k: 'w_pampa', w: 'pampa', ic: '🌬️', n: ['Pampa', 'Pampa', 'Pampa'], rw: 'carreta' }
  ];
  C.V.ROOMS.push(...M.ROOMS);

  // ---------- gente de cada mundo ----------
  M.NPC = {
    jandira: { w: 'caatinga', c: 0xd9774a, hat: 0xe8c66a, sk: 2, n: ['Dona Jandira', 'Dona Jandira', 'Doña Jandira'] },
    raul: { w: 'amazonia', c: 0x4a78c2, hat: 0xf2d48a, sk: 3, n: ['Seu Raúl', 'Seu Raúl', 'Don Raúl'] }
  };
  // nível máximo e títulos novos
  M.MAXL = 120;
  M.RANKS = [[35, ['Guardiã da Mata', 'Forest Guardian', 'Guardiana del Bosque']], [45, ['Flor do Sertão', 'Backlands Flower', 'Flor del Sertón']], [60, ['Canoa do Rio', 'River Canoe', 'Canoa del Río']],
    [75, ['Ipê Dourado', 'Golden Ipê', 'Lapacho Dorado']], [90, ['Asa do Tuiuiú', 'Jabiru Wing', 'Ala del Tuyuyú']], [105, ['Vento do Pampa', 'Pampa Wind', 'Viento de la Pampa']], [120, ['Lenda dos Biomas', 'Legend of the Biomes', 'Leyenda de los Biomas']]];
  // missões de cada mundo (vêm depois das do Sítio)
  M.MAIN = [];
  for (const w of ['mata', 'caatinga', 'amazonia', 'cerrado', 'pantanal', 'pampa']) {
    const W = C.W[w], sp = M.HT[W.hive].sp, k = M.ORDER.indexOf(w);
    M.MAIN.push({ ev: 'travel', tx: 'm_trip', w, own: 'w_' + w, n: 1, rw: { c: 500 * k } },
      { ev: 'hive', tx: 'm_wsp', w, sp, own: 'wsp_' + w, n: 2, rw: { c: 700 * k } },
      { ev: 'deco', tx: 'm_wdk', w, own: 'wdk_' + w, n: 2, rw: { c: 900 * k } })
  }

  Object.assign(C.T, {
    trip: ['Viagem de balão', 'Balloon trip', 'Viaje en globo'],
    tripTxt: ['Viaje entre os mundos quando quiser. Cada mundo continua fazendo mel enquanto você está em outro.', 'Travel between worlds whenever you like. Each world keeps making honey while you are in another one.', 'Viaja entre los mundos cuando quieras. Cada mundo sigue haciendo miel mientras estás en otro.'],
    tripGo: ['Viajar', 'Travel', 'Viajar'],
    tripHere: ['Você está aqui', 'You are here', 'Estás aquí'],
    tripTo: ['Viajando para: {x}', 'Traveling to: {x}', 'Viajando a: {x}'],
    tripHi: ['Boas-vindas {a} {x}! {i}', 'Welcome to {a} {x}! {i}', '¡Bienvenido {a} {x}! {i}'],
    tripHiS: ['De volta ao {x}! {i}', 'Back to the {x}! {i}', '¡De vuelta a la {x}! {i}'],
    tripOff: ['Enquanto você estava fora, as abelhas daqui fizeram {n} potes de mel 🍯', 'While you were away, the bees here made {n} jars of honey 🍯', 'Mientras no estabas, las abejas de aquí hicieron {n} frascos de miel 🍯'],
    tripLock: ['Abre no nível {n}', 'Opens at level {n}', 'Abre en el nivel {n}'],
    tripBees: ['Abelhas: {x}', 'Bees: {x}', 'Abejas: {x}'],
    tripNew: ['Mundo novo!', 'New world!', '¡Mundo nuevo!'],
    tripGift: ['Para começar, você ganhou uma caixa de {x} e mudas das plantas daqui.', 'To start, you got a {x} box and seedlings of local plants.', 'Para empezar, ganaste una caja de {x} y plantines de las plantas de aquí.'],
    tripRule: ['Regra deste mundo', 'This world\'s rule', 'Regla de este mundo'],
    wFull: ['{n} caixas cheias esperando', '{n} full hives waiting', '{n} cajas llenas esperando'],
    wBees: ['Abelhas daqui', 'Local bees', 'Abejas de aquí'],
    tripReady: ['Um mundo novo abriu! Toque no balão 🎈', 'A new world opened! Tap the balloon 🎈', '¡Se abrió un mundo nuevo! Toca el globo 🎈'],
    wHere: ['Só no mundo: {x}', 'Only in: {x}', 'Solo en: {x}'],
    wFrom: ['🎈 Veio de: {x}', '🎈 From: {x}', '🎈 Viene de: {x}'],
    wNeed: ['Compre a primeira caixa no mundo dela: {x}', 'Buy the first box in its home world: {x}', 'Compra la primera caja en su mundo: {x}'],
    wPlant: ['Essa planta só cresce no mundo: {x}', 'This plant only grows in: {x}', 'Esta planta solo crece en: {x}'],
    xw: ['🎈 {x}', '🎈 {x}', '🎈 {x}'],
    xwT: ['Pedido de outro mundo: leve o mel no balão!', 'Order from another world: bring the honey by balloon!', 'Pedido de otro mundo: ¡lleva la miel en globo!'],
    // regras
    r_resina: ['Árvores altas: na Mata, as abelhas que visitam árvores trazem resina para a própolis.', 'Tall trees: in the forest, bees that visit trees bring back resin for propolis.', 'Árboles altos: en el bosque, las abejas que visitan árboles traen resina para el propóleo.'],
    r_seca: ['Seca e chuva: chove pouco, mas depois da chuva todas as flores abrem de uma vez e as abelhas trazem o dobro de mel.', 'Drought and rain: it rarely rains, but after the rain every flower opens at once and bees bring double honey.', 'Sequía y lluvia: llueve poco, pero después de la lluvia todas las flores abren a la vez y las abejas traen el doble de miel.'],
    r_rio: ['Rios: as ilhas se ligam por passarelas de palafita e barcos, e chove quase todo dia.', 'Rivers: islands are linked by stilt walkways and boats, and it rains almost every day.', 'Ríos: las islas se unen con pasarelas sobre pilotes y botes, y llueve casi todos los días.'],
    r_ipe: ['Ipês na seca: de maio a setembro quase não chove, e de julho a setembro os ipês florescem e dão muito néctar.', 'Ipês in the dry season: from May to September it barely rains, and from July to September the ipês bloom with lots of nectar.', 'Lapachos en la sequía: de mayo a septiembre casi no llueve, y de julio a septiembre los lapachos florecen con mucho néctar.'],
    r_cheia: ['Cheia e vazante: de dezembro a março algumas ilhas ficam alagadas; de abril a junho a terra fica fértil e as flores crescem mais rápido.', 'Flood and ebb: from December to March some islands flood; from April to June the soil is rich and flowers grow faster.', 'Creciente y bajante: de diciembre a marzo algunas islas se inundan; de abril a junio la tierra es fértil y las flores crecen más rápido.'],
    r_frio: ['Inverno frio: de junho a agosto as abelhas esperam o sol esquentar, até as 10 h. Na primavera, as flores do campo dão mais néctar.', 'Cold winter: from June to August bees wait for the sun to warm up, until 10 am. In spring, field flowers give more nectar.', 'Invierno frío: de junio a agosto las abejas esperan que el sol caliente, hasta las 10. En primavera, las flores del campo dan más néctar.'],
    rainSeca: ['Choveu no sertão! Todas as flores abriram de uma vez 🌸', 'It rained in the backlands! Every flower opened at once 🌸', '¡Llovió en el sertón! Todas las flores abrieron a la vez 🌸'],
    floradaOn: ['Florada: mel em dobro por {n} min 🍯', 'Bloom: double honey for {n} min 🍯', 'Floración: miel doble por {n} min 🍯'],
    cheiaOn: ['Cheia no Pantanal: algumas ilhas estão alagadas 💧', 'Flood in the Pantanal: some islands are under water 💧', 'Creciente en el Pantanal: algunas islas están inundadas 💧'],
    cheiaT: ['Ilha alagada na cheia. Volta a secar em abril 💧', 'This island is flooded. It dries out in April 💧', 'Isla inundada. Se seca en abril 💧'],
    vazanteT: ['Vazante: terra fértil, as flores crescem mais rápido 🌱', 'Ebb season: rich soil, flowers grow faster 🌱', 'Bajante: tierra fértil, las flores crecen más rápido 🌱'],
    frioT: ['Manhã fria no Pampa 🥶 As abelhas esperam o sol esquentar, até as 10 h.', 'Cold morning in the Pampa 🥶 Bees wait for the sun to warm up, until 10 am.', 'Mañana fría en la Pampa 🥶 Las abejas esperan que caliente el sol, hasta las 10.'],
    primaT: ['Primavera no Pampa: as flores do campo dão mais néctar 🌼', 'Spring in the Pampa: field flowers give more nectar 🌼', 'Primavera en la Pampa: las flores del campo dan más néctar 🌼'],
    resinaT: ['Resina das árvores altas: +própolis', 'Resin from tall trees: +propolis', 'Resina de los árboles altos: +propóleo'],
    // gente
    jdHi: ['Oi! Sou a Dona Jandira, meliponicultora da Caatinga. Crio jandaíras desde menina.', 'Hi! I am Dona Jandira, a stingless beekeeper from the Caatinga. I have kept jandaíras since I was a girl.', '¡Hola! Soy Doña Jandira, meliponicultora de la Caatinga. Crío jandaíras desde niña.'],
    jdTeach: ['Uma caixa forte pode ser dividida em duas: metade das abelhas vai para a caixa nova e faz uma rainha nova. Aqui comigo, dividir custa a metade!', 'A strong box can be split in two: half the bees move to the new box and raise a new queen. Here with me, splitting costs half!', 'Una caja fuerte se puede dividir en dos: la mitad de las abejas va a la caja nueva y cría una reina nueva. ¡Aquí conmigo, dividir cuesta la mitad!'],
    jdNone: ['Quando uma caixa de nativa tiver pelo menos uma estrela, venha dividir comigo.', 'When a native bee box has at least one star, come split it with me.', 'Cuando una caja de nativa tenga al menos una estrella, ven a dividirla conmigo.'],
    jdGift: ['Tome, um presente para começar: {n} de própolis.', 'Here, a gift to get started: {n} propolis.', 'Toma, un regalo para empezar: {n} de propóleo.'],
    rlHi: ['Bom dia! Sou o Seu Raúl, barqueiro. Levo encomendas pelo rio de comunidade em comunidade.', 'Good morning! I am Seu Raúl, the boatman. I carry orders along the river from village to village.', '¡Buen día! Soy Don Raúl, el barquero. Llevo encargos por el río de comunidad en comunidad.'],
    rlGo: ['Levar os pedidos do Correio (+30 min em cada um)', 'Carry the mail orders (+30 min on each)', 'Llevar los pedidos del Correo (+30 min en cada uno)'],
    rlDone: ['O Seu Raúl levou os pedidos de barco! +30 min em cada um 🛶', 'Seu Raúl took the orders by boat! +30 min on each 🛶', '¡Don Raúl llevó los pedidos en bote! +30 min en cada uno 🛶'],
    rlBtn: ['Levar', 'Send', 'Llevar'],
    rlTomorrow: ['Hoje o barco já saiu. Amanhã tem mais!', 'The boat already left today. More tomorrow!', 'Hoy el bote ya salió. ¡Mañana hay más!'],
    rlNone: ['Não tem pedidos do Correio esperando agora.', 'There are no mail orders waiting right now.', 'No hay pedidos del Correo esperando ahora.'],
    rlFact: ['Sabia? Na Amazônia, muita gente vai para a escola e para a feira de barco.', 'Did you know? In the Amazon, many people go to school and to market by boat.', '¿Sabías? En la Amazonia, mucha gente va a la escuela y al mercado en bote.'],
    // missões
    m_trip: ['Viaje de balão para: {x}', 'Take the balloon to: {x}', 'Viaja en globo a: {x}'],
    m_wsp: ['Tenha {n} caixas de abelhas nativas em: {x}', 'Have {n} native bee boxes in: {x}', 'Ten {n} cajas de abejas nativas en: {x}'],
    m_wdk: ['Coloque {n} enfeites do mundo em: {x}', 'Place {n} local decorations in: {x}', 'Coloca {n} adornos del mundo en: {x}']
  });
})();
