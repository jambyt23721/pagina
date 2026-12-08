// mangaweb/data.js - Cargador dinámico de mangas.json, metadatos editoriales y diccionario ES/EN

window.MANGA_I18N = {
  es: {
    navUpdates: 'Actualizaciones',
    navFeatured: 'Destacados',
    navList: 'Lista de Mangas',
    navFavorites: 'Favoritos',
    searchPlaceholder: 'Buscar manga o autor...',
    heroTag: 'SIMULPUB / ESTRENO',
    heroReadBtn: 'Leer Capítulo',
    heroDetailBtn: 'Ver Ficha',
    updatesTitle: 'Actualizaciones Diarias',
    updatesSubtitle: 'Capítulos conectados con el directorio local en mangas.json',
    tabToday: 'Hoy',
    tabYesterday: 'Ayer',
    tabWeek: 'Esta semana',
    hottestTitle: 'Más Populares',
    hottestSubtitle: 'HOTTEST',
    viewsLabel: 'vistas',
    badgeNew: 'NUEVO',
    badgeToday: 'HOY',
    badgeUp: 'UP',
    featuredHeroTitle: 'Selección Editorial MANGA PULSE',
    featuredHeroSub: 'Series imprescindibles, simulpubs de alto impacto y clásicos modernos listos para leer.',
    listHeroTitle: 'Directorio Completo de Mangas',
    listHeroSub: 'Explora todas las series cargadas desde mangas.json por género, carpeta o popularidad.',
    favoritesHeroTitle: 'Mi Biblioteca y Favoritos',
    favoritesHeroSub: 'Tus series guardadas e historial reciente de lectura en este navegador.',
    allGenres: 'Todos',
    sortPopular: 'Ordenar: Hottest',
    sortAZ: 'Ordenar: A - Z',
    sortRecent: 'Ordenar: Recientes',
    seriesAuthor: 'Autor',
    seriesSchedule: 'Publicación',
    seriesFolder: 'Carpeta local',
    seriesAddFav: '+ Añadir a Favoritos',
    seriesAddedFav: '✓ En Favoritos',
    seriesReadFirst: 'Leer Cap. #001',
    seriesReadLatest: 'Leer Último Capítulo',
    seriesSynopsis: 'Sinopsis',
    seriesChapters: 'Lista de Capítulos',
    seriesChaptersNote: 'Rutas locales conectadas al formato {ruta}/01.jpg (.jpg, .png, .webp)',
    seriesJumpPlaceholder: 'Ej. 1 o 150',
    seriesJumpBtn: 'Abrir Cap.',
    seriesComments: 'Comentarios de Lectores',
    seriesCommentPlaceholder: 'Comparte tu reacción sobre el último capítulo (sin spoilers)...',
    seriesCommentBtn: 'Publicar Comentario',
    backToList: '← Volver',
    readerBackSeries: 'Volver a la Serie',
    readerModeRTL: 'Manga (Der → Izq)',
    readerModeVert: 'Scroll Vertical',
    readerSpreadSingle: '1 Página',
    readerSpreadDouble: '2 Páginas',
    readerPrevChap: 'Cap. Anterior',
    readerNextChap: 'Cap. Siguiente',
    readerPrevPage: '← Pág. Siguiente',
    readerNextPage: 'Pág. Anterior →',
    readerEndBanner: '¡Has completado este capítulo!',
    readerEndSub: 'Continúa con el siguiente capítulo o vuelve a la ficha de la serie.',
    readerLoading: 'Buscando páginas secuenciales en la carpeta local...',
    readerEmptyTitle: 'Este capítulo todavía no tiene páginas cargadas en su carpeta local',
    readerEmptyHint: 'Coloca imágenes numeradas (01.jpg, 02.jpg, 03.jpg... o formatos .png / .webp) dentro de la ruta indicada:',
    readerReloadBtn: 'Buscar de nuevo',
    continueReading: 'Continuar Leyendo',
    emptyFavorites: 'Aún no tienes series guardadas en Favoritos. Toca el botón "+ Añadir a Favoritos" dentro de cualquier manga.',
    exploreCatalog: 'Explorar Catálogo',
    searchResultsFor: 'Resultados de búsqueda para',
    noResults: 'No se encontraron mangas con ese título o autor.',
    clearSearch: 'Limpiar búsqueda',
    statusOngoing: 'En emisión',
    statusEnded: 'Finalizado',
    footerTagline: 'Lectura digital conectada con carpetas locales y optimizada para manga japonés en español e inglés.',
    footerNav: 'Explorar',
    footerLegal: 'Aviso Legal',
    footerLegalText: 'Plataforma de lectura conectada a mangas.json. Coloca tus imágenes locales dentro de cada subcarpeta de capítulo.'
  },
  en: {
    navUpdates: 'Updates',
    navFeatured: 'Featured',
    navList: 'Manga List',
    navFavorites: 'Favorites',
    searchPlaceholder: 'Search manga or author...',
    heroTag: 'SIMULPUB / NEW RELEASE',
    heroReadBtn: 'Read Chapter',
    heroDetailBtn: 'View Series',
    updatesTitle: 'Daily Updates',
    updatesSubtitle: 'Chapters connected directly to your local mangas.json folders',
    tabToday: 'Today',
    tabYesterday: 'Yesterday',
    tabWeek: 'This Week',
    hottestTitle: 'Most Popular',
    hottestSubtitle: 'HOTTEST',
    viewsLabel: 'views',
    badgeNew: 'NEW',
    badgeToday: 'TODAY',
    badgeUp: 'UP',
    featuredHeroTitle: 'MANGA PULSE Editorial Picks',
    featuredHeroSub: 'Must-read simulpubs, high-octane shonen hits, and modern classics ready to read.',
    listHeroTitle: 'Complete Manga Directory',
    listHeroSub: 'Browse all series loaded from mangas.json by genre, folder, or Hottest ranking.',
    favoritesHeroTitle: 'My Library & Favorites',
    favoritesHeroSub: 'Your saved series and recent reading history stored locally in this browser.',
    allGenres: 'All',
    sortPopular: 'Sort: Hottest',
    sortAZ: 'Sort: A - Z',
    sortRecent: 'Sort: Latest',
    seriesAuthor: 'Author',
    seriesSchedule: 'Schedule',
    seriesFolder: 'Local folder',
    seriesAddFav: '+ Add to Favorites',
    seriesAddedFav: '✓ In Favorites',
    seriesReadFirst: 'Read Ch. #001',
    seriesReadLatest: 'Read Latest Chapter',
    seriesSynopsis: 'Synopsis',
    seriesChapters: 'Chapter List',
    seriesChaptersNote: 'Local paths mapped to {path}/01.jpg (.jpg, .png, .webp)',
    seriesJumpPlaceholder: 'e.g. 1 or 150',
    seriesJumpBtn: 'Open Ch.',
    seriesComments: 'Reader Comments',
    seriesCommentPlaceholder: 'Share your thoughts on the latest chapter (no spoilers)...',
    seriesCommentBtn: 'Post Comment',
    backToList: '← Back',
    readerBackSeries: 'Back to Series',
    readerModeRTL: 'Manga (Right → Left)',
    readerModeVert: 'Vertical Scroll',
    readerSpreadSingle: '1 Page',
    readerSpreadDouble: '2 Pages',
    readerPrevChap: 'Prev Chapter',
    readerNextChap: 'Next Chapter',
    readerPrevPage: '← Next Page',
    readerNextPage: 'Prev Page →',
    readerEndBanner: 'You finished this chapter!',
    readerEndSub: 'Continue to the next chapter or return to the series detail page.',
    readerLoading: 'Scanning local chapter folder for sequential pages...',
    readerEmptyTitle: 'Este capítulo todavía no tiene páginas cargadas en su carpeta local',
    readerEmptyHint: 'Add sequentially numbered images (01.jpg, 02.jpg, 03.jpg... or .png / .webp) inside:',
    readerReloadBtn: 'Retry Scan',
    continueReading: 'Continue Reading',
    emptyFavorites: 'You do not have any saved series yet. Click "+ Add to Favorites" on any manga detail page.',
    exploreCatalog: 'Browse Catalog',
    searchResultsFor: 'Search results for',
    noResults: 'No manga matched that title or author.',
    clearSearch: 'Clear search',
    statusOngoing: 'Ongoing',
    statusEnded: 'Completed',
    footerTagline: 'Digital manga reader connected to local chapter folders in Spanish & English.',
    footerNav: 'Explore',
    footerLegal: 'Legal Notice',
    footerLegalText: 'Local manga library showcase powered by mangas.json. Place local page images inside each chapter directory.'
  }
};

// Metadatos editoriales enriquecidos (portadas, banners, sinopsis y géneros) vinculados por título / carpeta
window.MANGA_EDITORIAL_META = {
  'one piece': {
    slug: 'one-piece',
    featuredHero: true,
    featuredTagEs: 'SIMULPUB / ESTRENO MUNDIAL',
    featuredTagEn: 'SIMULPUB / WORLD PREMIERE',
    heroAccent: '#E60012',
    updateBucket: 'today',
    status: 'ongoing',
    genres: ['Acción', 'Aventura', 'Fantasía'],
    genresEn: ['Action', 'Adventure', 'Fantasy'],
    scheduleEs: 'Cada Domingo',
    scheduleEn: 'Every Sunday',
    chapterTitleEs: 'La Biblioteca de la Búho',
    chapterTitleEn: 'The Owl Library',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30013-BeslEMqiPhlk.jpg',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/30013-hbbRZqC5MjYh.jpg',
    synopsisEs: '¡Sigue las aventuras de Monkey D. Luffy y su tripulación de los Sombrero de Paja en busca del mayor tesoro jamás escondido por Gol D. Roger! Tras zarpar hacia las tierras legendarias de Elbaph, secretos ancestrales del Siglo Vacío comienzan a revelarse.',
    synopsisEn: 'Join Monkey D. Luffy and the Straw Hat crew in their legendary quest for the One Piece! Reaching the fabled land of Elbaph, ancient secrets of the Void Century begin to unfold.'
  },
  'jujutsu kaisen': {
    slug: 'jujutsu-kaisen',
    featuredHero: false,
    heroAccent: '#E60012',
    updateBucket: 'week',
    status: 'completed',
    genres: ['Acción', 'Sobrenatural'],
    genresEn: ['Action', 'Supernatural'],
    scheduleEs: 'Serie Finalizada',
    scheduleEn: 'Completed Series',
    chapterTitleEs: 'A Partir de Ahora',
    chapterTitleEn: 'From Here On Out',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx101517-H3TdM3g5ZUe9.jpg',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/101517-FrJtb3Th3HtF.jpg',
    synopsisEs: 'Yuji Itadori ingiere el dedo maldito de Ryomen Sukuna para salvar a sus compañeros, sumergiéndose en la escuela de hechicería jujutsu hasta la batalla decisiva en Shinjuku.',
    synopsisEn: 'Yuji Itadori swallows a cursed talisman—the finger of Ryomen Sukuna—plunging into the ruthless world of Jujutsu sorcerers all the way to the Shinjuku Showdown.'
  },
  'chainsaw man': {
    slug: 'chainsaw-man',
    featuredHero: false,
    heroAccent: '#E60012',
    updateBucket: 'yesterday',
    status: 'ongoing',
    genres: ['Acción', 'Sobrenatural', 'Drama'],
    genresEn: ['Action', 'Supernatural', 'Drama'],
    scheduleEs: 'Martes Quincenal',
    scheduleEn: 'Biweekly Tuesdays',
    chapterTitleEs: 'El Pánico del Demonio de la Guerra',
    chapterTitleEn: 'Panic of the War Devil',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx105778-euxXZEIfDY2u.png',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/105778-ppHaMwown6c9.jpg',
    synopsisEs: 'Denji fusiona su corazón con Pochita, el demonio motosierra, pasando de cazador endeudado a protagonista involuntario de una guerra apocalíptica entre los Cuatro Jinetes y el Demonio de la Vejez.',
    synopsisEn: 'Denji fused his heart with Pochita, the Chainsaw Devil, spiraling from a broke devil hunter into the eye of an apocalyptic storm between the Four Horsemen and primal fears.'
  },
  'kagurabachi': {
    slug: 'kagurabachi',
    featuredHero: true,
    featuredTagEs: 'SIMULPUB / ACCIÓN TOP',
    featuredTagEn: 'SIMULPUB / TOP ACTION',
    heroAccent: '#E60012',
    updateBucket: 'today',
    status: 'ongoing',
    genres: ['Acción', 'Sobrenatural'],
    genresEn: ['Action', 'Supernatural'],
    scheduleEs: 'Cada Domingo',
    scheduleEn: 'Every Sunday',
    chapterTitleEs: 'Espada Encantada vs Hishaku',
    chapterTitleEn: 'Enchanted Blade vs Hishaku',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx169355-5pqzh1Wb4NOQ.png',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/169355-MzURKZ3veXa7.jpg',
    synopsisEs: 'El joven Chihiro Rokuhira despierta cada mañana con un odio fresco en su corazón. Entrenado como herrero por su legendario padre, empuña la séptima espada encantada Enten para recuperar las hojas robadas.',
    synopsisEn: 'Young Chihiro awakens every day with fresh hatred in his heart, wielding the seventh enchanted blade Enten to reclaim the stolen swords and cut down the Hishaku syndicate.'
  },
  'sakamoto days': {
    slug: 'sakamoto-days',
    featuredHero: true,
    featuredTagEs: 'SIMULPUB / ESTRENO',
    featuredTagEn: 'SIMULPUB / NEW CHAPTER',
    heroAccent: '#FFC107',
    updateBucket: 'today',
    status: 'ongoing',
    genres: ['Acción', 'Comedia'],
    genresEn: ['Action', 'Comedy'],
    scheduleEs: 'Cada Domingo',
    scheduleEn: 'Every Sunday',
    chapterTitleEs: 'Fuga en la Prisión Subterránea',
    chapterTitleEn: 'Underground Prison Breakout',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx125828-p78Z8SflkfmO.jpg',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/125828-wnmpFCNg0WkK.jpg',
    synopsisEs: 'Taro Sakamoto fue el sicario más temido del bajo mundo hasta que se enamoró y abrió una tienda de conveniencia. Cuando los asesinos amenazan la paz de su familia, las balas vuelven a volar.',
    synopsisEn: 'Taro Sakamoto was once the most feared hitman in history until he fell in love and opened a neighborhood convenience store. When rival assassins threaten his peaceful family life, unbelievable action erupts.'
  },
  'dandadan': {
    slug: 'dandadan',
    featuredHero: true,
    featuredTagEs: 'SIMULPUB / FENÓMENO GLOBAL',
    featuredTagEn: 'SIMULPUB / GLOBAL HIT',
    heroAccent: '#E60012',
    updateBucket: 'today',
    status: 'ongoing',
    genres: ['Acción', 'Ciencia Ficción', 'Comedia'],
    genresEn: ['Action', 'Sci-Fi', 'Comedy'],
    scheduleEs: 'Cada Lunes',
    scheduleEn: 'Every Monday',
    chapterTitleEs: 'La Maldición del Estadio Cósmico',
    chapterTitleEn: 'Curse of the Cosmic Stadium',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx132029-prGF4gePdSKv.jpg',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/132029-V1x9JAh3G8QK.jpg',
    synopsisEs: 'Momo Ayase cree en los fantasmas pero no en los alienígenas; Okarun cree en los ovnis pero niega lo oculto. Al investigar ambos mundos, desatan un caos delirante de yokais furiosos y poderes psíquicos.',
    synopsisEn: 'Momo Ayase believes in ghosts but denies aliens; Okarun believes in UFOs but scoffs at spirits. Investigating eerie hotspots plunges them into wild battles with yokai and extraterrestrials.'
  },
  'boruto: two blue vortex': {
    slug: 'boruto-tbv',
    featuredHero: false,
    heroAccent: '#E60012',
    updateBucket: 'yesterday',
    status: 'ongoing',
    genres: ['Acción', 'Aventura', 'Fantasía'],
    genresEn: ['Action', 'Adventure', 'Fantasy'],
    scheduleEs: 'Día 20 de cada mes',
    scheduleEn: '20th Monthly',
    chapterTitleEs: 'El Árbol Divino Jura',
    chapterTitleEn: 'God Tree Jura',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx168468-FEo5x1ZZyWj4.png',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/168468-y1v4LyF4e4Jm.jpg',
    synopsisEs: 'Tres años después de que las memorias del mundo fueran alteradas por Omnipotencia, Boruto regresa a Konoha convertido en un shinobi solitario para enfrentar a las encarnaciones conscientes del Diez Colas.',
    synopsisEn: 'Three years after Omnipotence rewrote the world’s memories, Boruto Uzumaki returns to Konoha to confront the sentient God Tree incarnations threatening all shinobi.'
  },
  'spy×family': {
    slug: 'spy-x-family',
    featuredHero: false,
    heroAccent: '#FFC107',
    updateBucket: 'today',
    status: 'ongoing',
    genres: ['Acción', 'Comedia'],
    genresEn: ['Action', 'Comedy'],
    scheduleEs: 'Domingos Quincenal',
    scheduleEn: 'Biweekly Sundays',
    chapterTitleEs: 'Misión Secreta en Edén',
    chapterTitleEn: 'Secret Mission at Eden',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx108556-NHjkz0BNJhLx.jpg',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/108556-iCiPfU0GU4OM.jpg',
    synopsisEs: 'El súper espía Twilight forma una familia falsa para infiltrarse en una prestigiosa academia, sin sospechar que su esposa es una asesina profesional y su hija adoptiva es telépata.',
    synopsisEn: 'Master spy Twilight builds a fake family for Operation Strix—unaware that his new wife is an elite assassin and his adopted daughter is a telepath.'
  },
  'kaiju no. 8': {
    slug: 'kaiju-no-8',
    featuredHero: false,
    heroAccent: '#E60012',
    updateBucket: 'yesterday',
    status: 'ongoing',
    genres: ['Acción', 'Ciencia Ficción'],
    genresEn: ['Action', 'Sci-Fi'],
    scheduleEs: 'Jueves Quincenal',
    scheduleEn: 'Biweekly Thursdays',
    chapterTitleEs: 'Golpe al Núcleo de Meireki',
    chapterTitleEn: 'Strike at Meireki’s Core',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx120760-MtXvMgujLBpe.jpg',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/120760-f81MiocMQK03.jpg',
    synopsisEs: 'Kafka Hibino trabaja limpiando restos de monstruos gigantes hasta que un parásito le otorga el poder de transformarse en el formidable Kaiju Número 8.',
    synopsisEn: 'Kafka Hibino cleans up monster aftermath for a living until a bizarre parasite turns him into the humanoid powerhouse known as Kaiju No. 8.'
  },
  '[oshi no ko]': {
    slug: 'oshi-no-ko',
    featuredHero: false,
    heroAccent: '#E60012',
    updateBucket: 'week',
    status: 'completed',
    genres: ['Drama', 'Misterio'],
    genresEn: ['Drama', 'Mystery'],
    scheduleEs: 'Serie Finalizada',
    scheduleEn: 'Completed Series',
    chapterTitleEs: 'Estrella Bajo los Focos',
    chapterTitleEn: 'Star Under the Spotlight',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx117195-r3kf8eF0xkDJ.png',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/117195-VVYq1EEOwR0K.jpg',
    synopsisEs: 'En el deslumbrante y despiadado mundo del espectáculo japonés, Aqua y Ruby Hoshino se adentran en la industria del entretenimiento para desvelar una oscura verdad.',
    synopsisEn: 'In the dazzling, cutthroat entertainment industry, twins Aqua and Ruby step onto the stage to uncover the truth behind their past.'
  },
  'black clover': {
    slug: 'black-clover',
    featuredHero: false,
    heroAccent: '#E60012',
    updateBucket: 'week',
    status: 'ongoing',
    genres: ['Acción', 'Fantasía'],
    genresEn: ['Action', 'Fantasy'],
    scheduleEs: 'Jump GIGA Trimestral',
    scheduleEn: 'Seasonal Jump GIGA',
    chapterTitleEs: 'El Grimore Anti-Magia',
    chapterTitleEn: 'Anti-Magic Grimoire Unbound',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx86123-Ill8uBdtvWrR.png',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/86123-vPWHXqCLYv86.jpg',
    synopsisEs: 'En un reino donde la magia lo es todo, Asta nació sin maná. Armado con su grimorio de cinco hojas junto a los Toros Negros, desafía al mismísimo Rey Mago.',
    synopsisEn: 'In a kingdom where magic rules everything, Asta was born without mana. Armed with his five-leaf Anti-Magic grimoire and the Black Bulls, he battles to become the Wizard King.'
  },
  'blue box (ao no hako)': {
    slug: 'blue-box',
    featuredHero: false,
    heroAccent: '#FFC107',
    updateBucket: 'today',
    status: 'ongoing',
    genres: ['Romance', 'Deportes'],
    genresEn: ['Romance', 'Sports'],
    scheduleEs: 'Cada Domingo',
    scheduleEn: 'Every Sunday',
    chapterTitleEs: 'Promesa en el Torneo Nacional',
    chapterTitleEn: 'Promise at Nationals',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx132182-maXh2QzYPrqR.jpg',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/132182-1jdVSMx8ShXd.jpg',
    synopsisEs: 'Taiki Inomata juega al bádminton en el instituto Eimei y admira cada mañana a Chinatsu Kano, la estrella del baloncesto femenino. Un giro inesperado los lleva a vivir bajo el mismo techo.',
    synopsisEn: 'Badminton player Taiki Inomata admires girls’ basketball ace Chinatsu Kano every morning—until an unexpected twist puts them under the same roof chasing Nationals.'
  },
  'choujin x': {
    slug: 'choujin-x',
    featuredHero: false,
    heroAccent: '#E60012',
    updateBucket: 'week',
    status: 'ongoing',
    genres: ['Acción', 'Sobrenatural', 'Misterio'],
    genresEn: ['Action', 'Supernatural', 'Mystery'],
    scheduleEs: 'Irregular / Mensual',
    scheduleEn: 'Irregular / Monthly',
    chapterTitleEs: 'La Torre de los Profetas',
    chapterTitleEn: 'Tower of the Prophets',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx126693-hEqUWtBfUHyc.jpg',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/126693-MuGVrfQfbEx8.jpg',
    synopsisEs: 'En la prefectura de Yamato, humanos superpoderosos llamados Choujin alteran el destino de la sociedad. Tokio Kurohara obtiene la transformación del Buitre tras enfrentar una amenaza mortal.',
    synopsisEn: 'In Yamato Prefecture, superpowered beings known as Choujin reshape society. Tokio Kurohara awakens his Vulture transformation in a desperate bid to survive.'
  },
  'ruridragon': {
    slug: 'ruri-dragon',
    featuredHero: false,
    heroAccent: '#FFC107',
    updateBucket: 'yesterday',
    status: 'ongoing',
    genres: ['Comedia', 'Fantasía', 'Drama'],
    genresEn: ['Comedy', 'Fantasy', 'Drama'],
    scheduleEs: 'Domingos Quincenal',
    scheduleEn: 'Biweekly Sundays',
    chapterTitleEs: 'Electricidad en el Club Escolar',
    chapterTitleEn: 'Electricity in the School Club',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx150440-QdBFoMh4YHsK.jpg',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/150440-xvrwegI0XlIR.jpg',
    synopsisEs: 'Una mañana cualquiera, Ruri Aoki despierta con dos cuernos de dragón en la frente. Entre llamas inesperadas y electricidad en clase, intenta llevar una vida adolescente normal.',
    synopsisEn: 'One ordinary morning, high schooler Ruri Aoki wakes up with dragon horns on her forehead, juggling fire sneezes and sparks in class.'
  },
  'undead unluck': {
    slug: 'undead-unluck',
    featuredHero: false,
    heroAccent: '#FFC107',
    updateBucket: 'today',
    status: 'ongoing',
    genres: ['Acción', 'Ciencia Ficción', 'Comedia'],
    genresEn: ['Action', 'Sci-Fi', 'Comedy'],
    scheduleEs: 'Cada Domingo',
    scheduleEn: 'Every Sunday',
    chapterTitleEs: 'Ragnarok: El Último Bucle',
    chapterTitleEn: 'Ragnarok: The Final Loop',
    cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx114791-Rj07uWUnsgLY.jpg',
    banner: 'https://s4.anilist.co/file/anilistcdn/media/manga/banner/114791-NPjwp1AgS0d3.jpg',
    synopsisEs: 'Fuuko tiene el poder de atraer mala suerte mortal a cualquiera que toque, y Andy es un zombi inmortal que anhela morir. Juntos forman la Unión para desafiar las Reglas del universo.',
    synopsisEn: 'Fuuko inflicts catastrophic unluck on anyone she touches, while Andy is an immortal Undead craving the greatest death. Together they defy the cosmic Rules of the Union.'
  }
};

// Respaldo de base idéntico al esquema de mangas.json por si el navegador bloquea fetch() en modo file://
const FALLBACK_MANGAS_JSON = {
  plataforma: 'MANGA PULSE',
  total_mangas: 15,
  mangas: [
    { id: 1, titulo: 'ONE PIECE', autor: 'Eiichiro Oda', etiqueta: 'HOY', vistas: '1.84M', total_capitulos: 1134, ultimo_capitulo: '#1134', carpeta_manga: 'mangas/ONE_PIECE', patron_capitulo: '{num:03d}_ONE_PIECE' },
    { id: 2, titulo: 'Jujutsu Kaisen', autor: 'Gege Akutami', etiqueta: 'COMPLETO', vistas: '1.58M', total_capitulos: 271, ultimo_capitulo: '#271', carpeta_manga: 'mangas/Jujutsu_Kaisen', patron_capitulo: '{num:03d}_Jujutsu_Kaisen' },
    { id: 3, titulo: 'Chainsaw Man', autor: 'Tatsuki Fujimoto', etiqueta: 'NUEVO', vistas: '1.34M', total_capitulos: 187, ultimo_capitulo: '#187', carpeta_manga: 'mangas/Chainsaw_Man', patron_capitulo: '{num:03d}_Chainsaw_Man' },
    { id: 4, titulo: 'Kagurabachi', autor: 'Takeru Hokazono', etiqueta: 'NUEVO', vistas: '1.12M', total_capitulos: 62, ultimo_capitulo: '#062', carpeta_manga: 'mangas/Kagurabachi', patron_capitulo: '{num:03d}_Kagurabachi' },
    { id: 5, titulo: 'SAKAMOTO DAYS', autor: 'Yuto Suzuki', etiqueta: 'HOY', vistas: '945K', total_capitulos: 194, ultimo_capitulo: '#194', carpeta_manga: 'mangas/SAKAMOTO_DAYS', patron_capitulo: '{num:03d}_SAKAMOTO_DAYS' },
    { id: 6, titulo: 'Dandadan', autor: 'Yukinobu Tatsu', etiqueta: 'UP', vistas: '890K', total_capitulos: 178, ultimo_capitulo: '#178', carpeta_manga: 'mangas/Dandadan', patron_capitulo: '{num:03d}_Dandadan' },
    { id: 7, titulo: 'BORUTO: TWO BLUE VORTEX', autor: 'Masashi Kishimoto / Mikio Ikemoto', etiqueta: 'UP', vistas: '815K', total_capitulos: 17, ultimo_capitulo: '#017', carpeta_manga: 'mangas/BORUTO_TWO_BLUE_VORTEX', patron_capitulo: '{num:03d}_BORUTO_TWO_BLUE_VORTEX' },
    { id: 8, titulo: 'SPY×FAMILY', autor: 'Tatsuya Endo', etiqueta: 'HOY', vistas: '760K', total_capitulos: 108, ultimo_capitulo: '#108', carpeta_manga: 'mangas/SPY_FAMILY', patron_capitulo: '{num:03d}_SPY_FAMILY' },
    { id: 9, titulo: 'Kaiju No. 8', autor: 'Naoya Matsumoto', etiqueta: 'NUEVO', vistas: '685K', total_capitulos: 118, ultimo_capitulo: '#118', carpeta_manga: 'mangas/Kaiju_No_8', patron_capitulo: '{num:03d}_Kaiju_No_8' },
    { id: 10, titulo: '[Oshi no Ko]', autor: 'Aka Akasaka / Mengo Yokoyari', etiqueta: 'COMPLETO', vistas: '620K', total_capitulos: 166, ultimo_capitulo: '#166', carpeta_manga: 'mangas/Oshi_no_Ko', patron_capitulo: '{num:03d}_Oshi_no_Ko' },
    { id: 11, titulo: 'Black Clover', autor: 'Yuuki Tabata', etiqueta: 'UP', vistas: '590K', total_capitulos: 376, ultimo_capitulo: '#376', carpeta_manga: 'mangas/Black_Clover', patron_capitulo: '{num:03d}_Black_Clover' },
    { id: 12, titulo: 'Blue Box (Ao no Hako)', autor: 'Kouji Miura', etiqueta: 'HOY', vistas: '540K', total_capitulos: 176, ultimo_capitulo: '#176', carpeta_manga: 'mangas/Blue_Box_Ao_no_Hako', patron_capitulo: '{num:03d}_Blue_Box_Ao_no_Hako' },
    { id: 13, titulo: 'Choujin X', autor: 'Sui Ishida', etiqueta: 'UP', vistas: '510K', total_capitulos: 59, ultimo_capitulo: '#059', carpeta_manga: 'mangas/Choujin_X', patron_capitulo: '{num:03d}_Choujin_X' },
    { id: 14, titulo: 'RuriDragon', autor: 'Masaoki Shindo', etiqueta: 'NUEVO', vistas: '475K', total_capitulos: 27, ultimo_capitulo: '#027', carpeta_manga: 'mangas/RuriDragon', patron_capitulo: '{num:03d}_RuriDragon' },
    { id: 15, titulo: 'Undead Unluck', autor: 'Yoshifumi Tozuka', etiqueta: 'HOY', vistas: '410K', total_capitulos: 235, ultimo_capitulo: '#235', carpeta_manga: 'mangas/Undead_Unluck', patron_capitulo: '{num:03d}_Undead_Unluck' }
  ]
};

function parseViewsCount(str) {
  const s = String(str || '0').trim().toUpperCase();
  const num = parseFloat(s.replace(/[^0-9.]/g, '')) || 0;
  if (s.endsWith('M')) return Math.round(num * 1000000);
  if (s.endsWith('K')) return Math.round(num * 1000);
  return Math.round(num);
}

function makeSlug(title) {
  return String(title || '')
    .toLowerCase()
    .replace(/×/g, 'x')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function generateChaptersFromPattern(carpetaManga, patron, total) {
  const folderSuffix = (patron || '').replace('{num:03d}_', '') || carpetaManga.split('/').pop();
  const arr = [];
  for (let n = 1; n <= total; n++) {
    const pad = String(n).padStart(3, '0');
    const carpeta = `${pad}_${folderSuffix}`;
    arr.push({
      numero: n,
      codigo: `#${pad}`,
      carpeta,
      ruta: `${carpetaManga}/${carpeta}`
    });
  }
  return arr;
}

function normalizeJsonEntry(raw, idx) {
  const key = String(raw.titulo || '').trim().toLowerCase();
  const meta = window.MANGA_EDITORIAL_META[key] || {};
  const id = meta.slug || makeSlug(raw.titulo) || `manga-${raw.id || idx + 1}`;
  const totalCaps = Number(raw.total_capitulos) || (Array.isArray(raw.capitulos) ? raw.capitulos.length : 1);
  const capitulos = Array.isArray(raw.capitulos) && raw.capitulos.length > 0
    ? raw.capitulos
    : generateChaptersFromPattern(raw.carpeta_manga || `mangas/${makeSlug(raw.titulo)}`, raw.patron_capitulo, totalCaps);

  const badge = raw.etiqueta || 'UP';
  const defaultBucket = badge === 'HOY' ? 'today' : badge === 'NUEVO' ? 'yesterday' : 'week';

  return {
    id,
    jsonId: raw.id,
    title: raw.titulo,
    author: raw.autor || 'Autor Desconocido',
    badge,
    viewsLabel: raw.vistas || '100K',
    views: parseViewsCount(raw.vistas),
    rank: idx + 1,
    latestChapter: totalCaps,
    ultimoCapitulo: raw.ultimo_capitulo || `#${String(totalCaps).padStart(3, '0')}`,
    carpeta_manga: raw.carpeta_manga || `mangas/${raw.titulo}`,
    patron_capitulo: raw.patron_capitulo || `{num:03d}_${raw.titulo}`,
    capitulos,
    updateBucket: meta.updateBucket || defaultBucket,
    featuredHero: Boolean(meta.featuredHero),
    featuredTagEs: meta.featuredTagEs || 'SIMULPUB / ESTRENO',
    featuredTagEn: meta.featuredTagEn || 'SIMULPUB / NEW RELEASE',
    heroAccent: meta.heroAccent || '#E60012',
    genres: meta.genres || ['Acción', 'Manga'],
    genresEn: meta.genresEn || ['Action', 'Manga'],
    scheduleEs: meta.scheduleEs || 'Actualización Local',
    scheduleEn: meta.scheduleEn || 'Local Schedule',
    status: meta.status || (badge === 'COMPLETO' ? 'completed' : 'ongoing'),
    chapterTitleEs: meta.chapterTitleEs || `Capítulo ${totalCaps}`,
    chapterTitleEn: meta.chapterTitleEn || `Chapter ${totalCaps}`,
    cover: meta.cover || window.createMangaFallbackSvg(raw.titulo, raw.autor, '#E60012'),
    banner: meta.banner || meta.cover || window.createMangaFallbackSvg(raw.titulo, raw.autor, '#E60012'),
    synopsisEs:
      meta.synopsisEs ||
      `Serie disponible en la carpeta local ${raw.carpeta_manga} con ${totalCaps} capítulos listos para lectura.`,
    synopsisEn:
      meta.synopsisEn ||
      `Series mapped to local folder ${raw.carpeta_manga} with ${totalCaps} chapter directories ready to read.`
  };
}

window.MANGA_CATALOG = [];
window.MANGA_JSON_SOURCE = 'pending';

window.loadMangaCatalog = async function loadMangaCatalog() {
  let jsonData = null;
  try {
    const res = await fetch('./mangas.json', { cache: 'no-store' });
    if (res.ok) {
      jsonData = await res.json();
      window.MANGA_JSON_SOURCE = 'mangas.json';
    }
  } catch {
    // Fallback automático si file:// bloquea fetch() por CORS
  }

  if (!jsonData || !Array.isArray(jsonData.mangas)) {
    jsonData = FALLBACK_MANGAS_JSON;
    window.MANGA_JSON_SOURCE = 'fallback';
  }

  const normalized = jsonData.mangas.map((entry, idx) => normalizeJsonEntry(entry, idx));
  // Asignar ranking real ordenado por vistas descendentes
  const sortedByViews = [...normalized].sort((a, b) => b.views - a.views);
  sortedByViews.forEach((item, rIdx) => {
    item.rank = rIdx + 1;
  });

  window.MANGA_CATALOG = normalized;
  return normalized;
};

window.findSeriesById = function findSeriesById(idOrNumeric) {
  const needle = String(idOrNumeric || '').toLowerCase();
  return (
    window.MANGA_CATALOG.find(
      (s) => s.id.toLowerCase() === needle || String(s.jsonId) === needle
    ) || window.MANGA_CATALOG[0]
  );
};

window.getChapterInfo = function getChapterInfo(series, chapterNum) {
  const num = Number(chapterNum) || 1;
  if (series && Array.isArray(series.capitulos)) {
    const found = series.capitulos.find((c) => Number(c.numero) === num);
    if (found) return found;
  }
  const suffix =
    (series?.patron_capitulo || '').replace('{num:03d}_', '') ||
    (series?.carpeta_manga || '').split('/').pop() ||
    'CAP';
  const pad = String(num).padStart(3, '0');
  const carpeta = `${pad}_${suffix}`;
  return {
    numero: num,
    codigo: `#${pad}`,
    carpeta,
    ruta: `${series?.carpeta_manga || 'mangas'}/${carpeta}`
  };
};

// Respaldo SVG tipográfico instantáneo si alguna portada externa no carga
window.createMangaFallbackSvg = function createMangaFallbackSvg(title, author, accent = '#E60012') {
  const safeTitle = String(title || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeAuthor = String(author || 'MANGA PULSE').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const words = safeTitle.split(' ');
  const mid = Math.ceil(words.length / 2);
  const line1 = words.slice(0, mid).join(' ');
  const line2 = words.slice(mid).join(' ');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450">
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#121212"/>
          <stop offset="65%" stop-color="#1E1E1E"/>
          <stop offset="100%" stop-color="${accent}"/>
        </linearGradient>
      </defs>
      <rect width="300" height="450" fill="url(#mg)"/>
      <rect x="14" y="14" width="272" height="422" fill="none" stroke="#E60012" stroke-width="2" stroke-opacity="0.7"/>
      <rect x="0" y="0" width="300" height="36" fill="#E60012"/>
      <text x="150" y="23" fill="#FFFFFF" font-family="sans-serif" font-size="12" font-weight="900" letter-spacing="3" text-anchor="middle">MANGA PULSE</text>
      <text x="150" y="205" fill="#FFFFFF" font-family="sans-serif" font-size="24" font-weight="900" text-anchor="middle">${line1}</text>
      ${line2 ? `<text x="150" y="238" fill="#FFFFFF" font-family="sans-serif" font-size="24" font-weight="900" text-anchor="middle">${line2}</text>` : ''}
      <line x1="90" y1="270" x2="210" y2="270" stroke="#FFC107" stroke-width="3"/>
      <text x="150" y="305" fill="#B3B3B3" font-family="sans-serif" font-size="13" font-weight="700" text-anchor="middle">${safeAuthor}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};
