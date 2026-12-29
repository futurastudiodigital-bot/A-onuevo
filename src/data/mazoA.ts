export type MissionDifficulty = 'facil' | 'media' | 'dificil';

export type DeckId = 'A' | 'B';

export interface Mission {
  id: string;
  order: 1 | 2 | 3 | 4 | 5;
  difficulty: MissionDifficulty;
  points: 1 | 2 | 3;
  title: string;
  word?: string;
  definition?: string;
  description: string;
  tip: string;
  validationRule: string;
}

export interface ProfileCardData {
  id: number;
  teaserTitle: string;
  name: string;
  intro: string;
  missions: Mission[];
}

export const TOTAL_PROFILES = 20;

export const DIFFICULTY_META: Record<
  MissionDifficulty,
  {
    label: string;
    pointsLabel: string;
    textClass: string;
    bgClass: string;
    borderClass: string;
    checkActiveClass: string;
  }
> = {
  facil: {
    label: 'Fácil',
    pointsLabel: '1 pt',
    textClass: 'text-[#86d2a4]',
    bgClass: 'bg-[#1a2e24]/80',
    borderClass: 'border-[#4a9f70]/40',
    checkActiveClass: 'bg-[#2e7d52] border-[#5ab883] text-[#f3efe6]',
  },
  media: {
    label: 'Media',
    pointsLabel: '2 pts',
    textClass: 'text-[#e9cf74]',
    bgClass: 'bg-[#2e2615]/80',
    borderClass: 'border-[#d4af37]/45',
    checkActiveClass: 'bg-[#b48f24] border-[#e9cf74] text-[#0f1115]',
  },
  dificil: {
    label: 'Difícil',
    pointsLabel: '3 pts',
    textClass: 'text-[#f09ca7]',
    bgClass: 'bg-[#33161c]/85',
    borderClass: 'border-[#b83b4a]/50',
    checkActiveClass: 'bg-[#8f2534] border-[#d46170] text-[#f3efe6]',
  },
};

export const MAZO_A_PROFILES: ProfileCardData[] = [
  {
    id: 1,
    teaserTitle: 'Nadie me vio pasar',
    name: 'El Mayordomo Fantasma',
    intro: 'Servís con elegancia extrema, aparecés donde nadie te llama y movés cosas en silencio absoluto.',
    missions: [
      {
        id: 'p1-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Servicio silencioso',
        description:
          'Servile agua, hielo o bebida a 3 personas distintas sin que te lo pidan y sin decir una sola palabra: solo acercate, serví con pulso firme y hacé un leve asentimiento serio de mayordomo.',
        tip: 'Mantené la postura derecha y el brazo libre doblado atrás o al costado. Si te agradecen, solo bajá apenas la cabeza y retirate.',
        validationRule:
          'Al cierre, 3 personas confirman que les serviste en silencio total y con actitud de mayordomo.',
      },
      {
        id: 'p1-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'La silla musical',
        description:
          'Cambiá de asiento en la mesa o el patio 3 veces durante la noche usando excusas distintas (luz, viento, altura de la silla, calor) y sentate cada vez como si siempre hubieras estado ahí.',
        tip: 'Esperá a que alguien se levante un minuto o aprovechá un cambio de plato. Hacelo con naturalidad y mudá tu vaso con vos.',
        validationRule:
          'El grupo debe recordar o notar que rotaste por al menos 3 lugares distintos en la noche.',
      },
      {
        id: 'p1-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'El objeto que migra',
        description:
          'Elegí un objeto inofensivo de la mesa (un salero, un posavasos, una servilleta o un adorno chico) y movelo en 3 etapas discretas de punta a punta hasta dejarlo frente a la persona más distraída, sin que te descubran en el acto.',
        tip: 'Movelo apenas 20 o 30 centímetros cada vez que todos miren hacia otro lado o estén brindando. Al cierre mostrá dónde terminó.',
        validationRule:
          'El objeto debe haber cruzado la mesa hasta quedar frente a otra persona sin que te hayan atrapado moviéndolo.',
      },
      {
        id: 'p1-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Alineación militar',
        description:
          'Cada vez que pases junto a un sector despejado de la mesa, enderezá discretamente cubiertos, servilletas o vasos de al menos 3 personas para que queden perfectamente paralelos y en escuadra, sin comentar nada.',
        tip: 'Hacelo con dos dedos y cara concentrada mientras esperás tu turno para sentarte.',
        validationRule:
          'Al menos 3 lugares quedaron prolijamente alineados sin que nadie te lo pidiera.',
      },
      {
        id: 'p1-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Bandeja improvisada',
        description:
          'Usá una tabla de picada, un plato grande o un posavasos como bandeja de hotel para llevarle una pavada (una sola servilleta, una aceituna o un vaso) a alguien, sosteniéndola con una sola mano a la altura del hombro y el otro brazo detrás de la espalda.',
        tip: 'Caminá despacio sin mirar la bandeja y apoyá el encargo con máxima solemnidad antes de retirarte.',
        validationRule:
          'Entregaste el encargo con la bandeja improvisada frente a testigos sin reírte.',
      },
    ],
  },
  {
    id: 2,
    teaserTitle: 'Oscars de fin de año',
    name: 'Chamuyo de Película',
    intro: 'Vivís la cena como si te estuviera filmando una cámara invisible en un drama de suspenso.',
    missions: [
      {
        id: 'p2-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Mirada al horizonte',
        description:
          'Cada vez que alguien sirva comida o hable del postre (mínimo 3 veces), poné cara de protagonista dramático: ceño apenas fruncido, mirada perdida a un punto lejano y un suspiro lento.',
        tip: 'No exageres el suspiro para que suene a burla; hacelo como si estuvieras recordando un viejo amor frente al mar.',
        validationRule:
          'Al menos una persona debe haber notado tu cara pensativa o confirmás tus 3 momentos al cierre.',
      },
      {
        id: 'p2-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'El cierre de trato',
        description:
          'Lográ que 3 personas distintas te choquen el puño o te den un abrazo lateral exageradamente formal (con doble palmada en la espalda) después de una charla o pedido completamente trivial.',
        tip: 'Después de algo pavo como "¿me pasás el pan?", extendé el puño serio y miralos fijo hasta que te lo choquen por reflejo.',
        validationRule:
          'Tres personas deben confirmar al final haberte chocado el puño o dado ese abrazo formal.',
      },
      {
        id: 'p2-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Guardaespaldas sin contrato',
        description:
          'Durante 10 minutos seguidos (cronometrados por vos), elegí a una persona de la familia y seguila discretamente a cada sector adonde vaya (cocina, patio, mesa) manteniéndote a 2 metros con brazos cruzados y cara seria de custodia.',
        tip: 'No le hables ni expliques por qué te paraste cerca. Si te mira raro, fingí que revisás una esquina del techo o la puerta.',
        validationRule:
          'Cumplís si sostenés la escolta silenciosa los 10 minutos completos (el grupo estalla al revelarlo).',
      },
      {
        id: 'p2-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Plano secuencia en la puerta',
        description:
          'Apoyá el hombro en el marco de una puerta con los brazos cruzados y un tobillo cruzado sobre el otro (pose de galán de póster) mirando hacia adentro durante 30 segundos en silencio. Hacelo en 2 puertas distintas.',
        tip: 'Entrecerrá apenas los ojos como evaluando una escena antes de entrar al cuadro.',
        validationRule:
          'Cumpliste las dos poses silenciosas en marcos distintos durante la noche.',
      },
      {
        id: 'p2-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'La escena de la heladera',
        description:
          'Acomodate muy despacio la manga o el cuello de la remera mientras caminás derecho hacia la heladera mirando al frente, abrila, sacá algo trivial (como agua), cerrala con la cadera o el codo y volvé sin perder el ritmo cinematográfico.',
        tip: 'Elegí un momento tranquilo en la cocina o living para que el cierre con el codo luzca glorioso.',
        validationRule:
          'Al menos un testigo presenció tu entrada, apertura dramática y cierre de heladera sin manos.',
      },
    ],
  },
  {
    id: 3,
    teaserTitle: 'Subirle dos rayitas',
    name: 'Telenovela de las 9',
    intro: 'Todo lo que pasa en la noche es épico, emotivo y digno de un plano lento con música de fondo.',
    missions: [
      {
        id: 'p3-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Aplauso fuera de escala',
        description:
          'Iniciá un aplauso entusiasta de al menos 5 segundos por una pavada absoluta (alguien abrió una botella, trajo hielo, encontró el encendedor o acomodó una silla) y sostenelo hasta que al menos 2 personas te sigan.',
        tip: 'Arrancá con ritmo firme y una sonrisa de emoción genuina; el efecto contagio de Año Nuevo hace el resto.',
        validationRule:
          'Al menos 2 personas tienen que haberse sumado a tu aplauso desproporcionado.',
      },
      {
        id: 'p3-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'El brindis intenso',
        description:
          'En un brindis o trago cualquiera, levantá la copa en silencio, sostené la mirada fija en una persona durante 5 segundos sin reírte, chocá despacito y decí muy serio apenas: "Vos sabés".',
        tip: 'Elegí a alguien que se ría fácil para que la tensión sea todavía más graciosa. Seguí tomando sin agregar ni una palabra.',
        validationRule:
          'La persona elegida confirma al cierre que le clavaste la mirada 5 segundos y le dijiste "Vos sabés".',
      },
      {
        id: 'p3-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Escena en cámara lenta',
        description:
          'Elegí una acción simple (ir a buscar servilletas, correr una silla o levantar algo que cayó) y ejecutá 10 segundos completos moviéndote en cámara lenta, con cara de esfuerzo épico, sin reírte ni pedir perdón.',
        tip: 'Hacelo justo cuando haya al menos 3 personas cerca mirando en tu dirección. La seriedad absoluta en el rostro lo vende todo.',
        validationRule:
          'Al menos un testigo debe confirmar haberte visto completar esos segundos en cámara lenta.',
      },
      {
        id: 'p3-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Mano al corazón',
        description:
          'Cada vez que alguien mencione una comida rica, algo que se terminó o una bebida bien fría, apoyá la mano abierta en el pecho y cerrá los ojos 2 segundos con expresión de alivio melodramático. Repetilo 3 veces.',
        tip: 'Hacelo sin interrumpir a nadie; que se sienta como una emoción interna incontenible.',
        validationRule:
          'Completaste las 3 reacciones emotivas frente a menciones cotidianas de comida o bebida.',
      },
      {
        id: 'p3-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Desvanecimiento de sillón',
        description:
          'En medio de una situación exageradamente trivial (falta hielo, se cortó una canción o no hay servilletas cerca), llevá el dorso de la mano a la frente y dejate caer despacio contra el respaldo de tu silla o sillón durante 5 segundos con un suspiro teatral.',
        tip: 'Mantené la mirada apenas perdida en el techo hasta "recuperarte" como si nada.',
        validationRule:
          'Ejecutaste tu desmayo elegante sentado frente a testigos sin tentarte.',
      },
    ],
  },
  {
    id: 4,
    teaserTitle: 'Sin levantarme de acá',
    name: 'Director de Caos',
    intro: 'No hacés chistes: movés cuerpos, posturas y fotos grupales como un titiritero elegante.',
    missions: [
      {
        id: 'p4-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Contagio de postura',
        description:
          'Adoptá una postura bien marcada (brazos cruzados altos, mentón apoyado en la mano o dos manos atrás de la cabeza) y sostenela mientras mirás a otros hasta lograr que al menos 2 personas adopten la misma postura.',
        tip: 'Ponela al mismo tiempo que escuchás atento a alguien que está contando una historia; la gente imita inconscientemente.',
        validationRule:
          'Al cierre señalás qué postura clonaste y confirmás que al menos 2 personas la copiaron.',
      },
      {
        id: 'p4-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'El mandado invisible',
        description:
          'Lográ físicamente que 2 personas distintas se levanten de su silla para traerte o alcanzar un objeto totalmente menor (una servilleta extra, el salero, hielo, un vaso) sin levantarte vos ni una vez.',
        tip: 'No suenes mandón: pedilo con gesto de cansancio mínimo justo cuando la otra persona se acomoda para sentarse.',
        validationRule:
          'Dos personas distintas confirman haberse levantado para cumplir tu pequeño pedido.',
      },
      {
        id: 'p4-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'La foto infiltrada',
        description:
          'Armá o aprovechá una foto grupal de al menos 4 personas y, en el segundo exacto del disparo, meté una pose completamente absurda (mirada al vacío, pose de estatua, señalando a la pared o cara de susto) que quede guardada en el celular de alguien.',
        tip: 'Asegurate de que nadie te vea preparar la pose antes de contar "tres". ¡La prueba queda inmortalizada para el brindis!',
        validationRule:
          'Se valida mostrando la foto real donde aparecés con la pose ridícula entre todos posando normal.',
      },
      {
        id: 'p4-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'La cadena de pases',
        description:
          'Lográ que un objeto común de la mesa (panera, botella o salero) pase por al menos 3 manos distintas antes de llegar a vos, pidiéndolo con una seña amable desde tu asiento aunque pudieras pararte a buscarlo.',
        tip: 'Sentate estratégicamente lejos del objeto clave justo antes de pedirlo.',
        validationRule:
          'Al menos 3 personas distintas participaron del pasamanos hasta tu lugar.',
      },
      {
        id: 'p4-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Enroque de sillas',
        description:
          'Sin moverte de tu silla, convencé a 2 personas que estaban ubicadas en puntas distintas para que intercambien de lugar entre sí durante un rato (por el ventilador, la luz, la charla o la comodidad).',
        tip: 'Hacé de organizador simpático que solo busca que todos estén más cómodos.',
        validationRule:
          'Ambas personas concretaron el cambio de lugar gracias a tu coordinación.',
      },
    ],
  },
  {
    id: 5,
    teaserTitle: 'Cejas arriba y silencio',
    name: 'Crítico Michelin',
    intro: 'Evaluás la cena familiar, la bebida y cada gesto como si estuvieras por entregar una estrella mundial.',
    missions: [
      {
        id: 'p5-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Cata de bodega trucha',
        description:
          'Antes de tomar tu bebida (aunque sea agua, soda o gaseosa), agitá el vaso en círculos como sommelier, olelo 3 segundos con ojos cerrados y asentí con expresión solemne. Repetilo 2 veces.',
        tip: 'Funciona el doble de bien con gaseosa común o agua de la canilla. No te rías ni expliques nada si te miran.',
        validationRule:
          'Cumplís si ejecutaste la cata solemne 2 veces frente a alguien de la mesa.',
      },
      {
        id: 'p5-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Nota mental en el aire',
        description:
          'Probá un bocado cualquiera, quedate quieto masticando 5 segundos mirando fijo el plato, hacé un gesto sutil como si anotaras algo en una libreta imaginaria y decí apenas: "Interesante". Repetilo con 2 platos distintos.',
        tip: 'Pausá cualquier movimiento del tenedor mientras evaluás. Que parezca un veredicto secreto de altísimo nivel.',
        validationRule:
          'Se valida al cierre citando los 2 platos que "auditaste" frente a la familia.',
      },
      {
        id: 'p5-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Museo en vivo',
        description:
          'Durante 10 minutos, cada vez que alguien se acerque o se mueva cerca tuyo, quedate parado derecho con las manos entrelazadas atrás (estilo guía de museo o crítico en galería), incliná apenas la cabeza y observá la escena en absoluto silencio.',
        tip: 'Cambiar de "cuadro" cada tanto mirando hacia la parrilla, el árbol o la mesa mantiene el personaje sin que te interroguen rápido.',
        validationRule:
          'Sostuviste la postura de crítico silencioso durante 10 minutos sin romper personaje.',
      },
      {
        id: 'p5-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Control térmico',
        description:
          'Pasá la palma de la mano cerca de tu plato o bebida (a unos 5 centímetros, sin tocarla) y cerrá los ojos 3 segundos como midiendo la temperatura exacta antes de empezar. Repetilo con 3 cosas distintas.',
        tip: 'Hacé un gesto mínimo con la cabeza aprobando o corrigiendo mentalmente el punto exacto.',
        validationRule:
          'Realizaste las 3 mediciones térmicas de chef exigente frente a otros.',
      },
      {
        id: 'p5-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Puntuación de jurado',
        description:
          'Apenas alguien sirva la comida principal o el postre, sostené discretamente un puntaje con tus dedos sobre el borde de la mesa (ej. 4 dedos o el gesto de "OK" solemne) mirando fijo hacia la nada durante 5 segundos.',
        tip: 'No le expliques a nadie qué estás calificando; si te ven, bajá la mano como si nada.',
        validationRule:
          'Exhibiste tu veredicto silencioso frente al plato principal o el postre.',
      },
    ],
  },
  {
    id: 6,
    teaserTitle: 'No preguntes, mejor',
    name: 'Sospechoso Serial',
    intro: 'Actuás como si tuvieras algo enorme que ocultar, aunque en realidad solo viniste a comer turrón.',
    missions: [
      {
        id: 'p6-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Chequeo de perímetro',
        description:
          'Antes de sentarte, agarrar un vaso o abrir la heladera, mirá exageradamente a izquierda, derecha y por encima del hombro como si temieras una emboscada. Hacelo 3 veces en momentos distintos.',
        tip: 'Un movimiento rápido de ojos y cabeza basta; hacelo como si fuera un instinto tuyo completamente normal.',
        validationRule:
          'Cumplís si completás los 3 chequeos de perímetro visibles durante la noche.',
      },
      {
        id: 'p6-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'La llamada fantasma',
        description:
          'Levantate de golpe mirando tu celular apagado (o en pantalla de inicio), hacé gesto de silencio con el dedo, alejate unos metros, asentí serio dos veces a la nada y volvé a sentarte como si nada hubiera pasado.',
        tip: 'Poné el dedo en la otra oreja como si hubiera ruido y decí bajito un único "Entendido" antes de "cortar".',
        validationRule:
          'Al menos un testigo recuerda que te fuiste a atender una llamada misteriosa.',
      },
      {
        id: 'p6-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Cambio de identidad express',
        description:
          'Cambiá un detalle visible de tu look (gorra, anteojos prestados, buzo atado distinto, media visible cambiada o peinado totalmente distinto) y volvé a la mesa actuando 100% normal. Prohibido dar explicaciones: si te preguntan, decí apenas "¿Qué cosa?".',
        tip: 'Cuanto más absurdo y menos sutil el cambio, mejor resulta tu negación absoluta con cara de póker.',
        validationRule:
          'Te presentaste con el cambio visible y te negaste a explicarlo hasta la revelación final.',
      },
      {
        id: 'p6-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Bolsillo blindado',
        description:
          'Cada vez que alguien camine por detrás de tu silla, apoyá discretamente una mano protectora sobre tu bolsillo o cartera y clavá la vista en tu plato con cara de culpa. Repetilo 3 veces con personas distintas.',
        tip: 'Asegurate de dejar un segundo de quietud nerviosa justo cuando pasan a tu lado.',
        validationRule:
          'Cumpliste las 3 protecciones culposas frente a distintas personas.',
      },
      {
        id: 'p6-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Coartada sin delito',
        description:
          'Entrá al comedor secándote exageradamente las manos con una servilleta, mirá serio a dos personas al azar y decí apurado: "Por las dudas aclaro que yo estuve afuera todo este tiempo", aunque no haya pasado absolutamente nada. Seguí comiendo normal.',
        tip: 'No te quedes mirando sus caras de confusión; sentate rápido y servite algo como si el tema estuviera cerrado.',
        validationRule:
          'Soltaste la coartada gratuita frente a testigos y sostuviste el misterio sin explicar nada.',
      },
    ],
  },
  {
    id: 7,
    teaserTitle: 'Te juro que es clave',
    name: 'Confidente Trucho',
    intro: 'Repartís guiños vacíos, susurros inútiles y pactos secretos que no significan absolutamente nada.',
    missions: [
      {
        id: 'p7-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Guiño sin contexto',
        description:
          'Haceles un guiño súper cómplice (o levantá ambas cejas dos veces seguidas con sonrisa pícara) a 3 personas distintas sin ningún motivo ni charla previa, y mirá para otro lado al instante.',
        tip: 'Hacelo justo cuando alguien levanta la vista desde su plato o cuando termina de reírse de otra cosa.',
        validationRule:
          'Al cierre las 3 personas (o al menos 2 que lo notaron) confirman el guiño inexplicable.',
      },
      {
        id: 'p7-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'El susurro vacío',
        description:
          'Acercate misteriosamente al oído de 2 personas distintas (en momentos separados), tapate la boca con la mano como si contaras un secreto de Estado y susurrales una pavada total (ej. "El hielo está re frío" o "Mañana es 1.º"). Esperá su reacción sin reírte.',
        tip: 'Retirate rápido con un asentimiento serio apenas termines la frase; dejarlos procesando la nada es la mejor parte.',
        validationRule:
          'Las 2 personas confirman al final la pavada absoluta que les susurraste con tanto misterio.',
      },
      {
        id: 'p7-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'El saludo secreto',
        description:
          'Inventá un saludo físico cortito y ridículo (ej. dos golpecitos en la mesa + toque en el hombro + chasquido) y lográ que al menos 2 personas lo aprendan y lo ejecuten con vos frente a la familia.',
        tip: 'Deciles con confianza que lo inventaron recién para traer suerte en el año nuevo; la gente se prende enseguida.',
        validationRule:
          'Dos personas deben poder repetir el saludo inventado junto con vos en el cierre.',
      },
      {
        id: 'p7-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Entrega clandestina',
        description:
          'Cuando debas pasarle una servilleta, una tapita o una galletita a alguien, hacelo por debajo del borde de la mesa mirando para otro lado, como si fuera un sobre secreto en una película de espías. Hacelo 2 veces.',
        tip: 'Tocale apenas el antebrazo para avisarle sin girar la cabeza hacia esa persona.',
        validationRule:
          'Completaste las 2 entregas "bajo cuerda" frente a la mesa.',
      },
      {
        id: 'p7-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Mensaje cifrado',
        description:
          'Escribí en una servilleta de papel una frase completamente absurda y vacía (ej. "La fuente sabe la verdad" o "Mañana a las 12 no pasa nada"), doblala en cuatro, deslizala en secreto junto al vaso de alguien y alejate sin dejar pistas.',
        tip: 'Podés usar cualquier lapicera prestada o pedir una sin decir para qué. ¡Observá desde lejos cuando lo abran!',
        validationRule:
          'Al cierre se lee en voz alta el mensaje misterioso que dejaste sin ser atrapado.',
      },
    ],
  },
  {
    id: 8,
    teaserTitle: 'Tres segundos eternos',
    name: 'Rey del Silencio Incómodo',
    intro: 'Dominás la pausa eterna, las miradas fijas y el arte de hacer dudar al otro con cero palabras.',
    missions: [
      {
        id: 'p8-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'La risa con demora',
        description:
          'Cuando alguien termine de contar un chiste o anécdota, quedate mirándolo fijo en absoluto silencio durante 4 segundos enteros sin parpadear ni sonreír, y recién después soltá una sola carcajada breve o un "Buenísimo" muy seco.',
        tip: 'Contá "mil uno, mil dos, mil tres, mil cuatro" en tu mente antes de reaccionar para clavar el tiempo exacto.',
        validationRule:
          'Al menos una persona confirma la pausa incómoda eterna que le metiste después de hablar.',
      },
      {
        id: 'p8-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Prohibido decir "sí" o "no"',
        description:
          'Durante al menos 10 minutos seguidos (cronometrados por vos), respondé todas las preguntas únicamente con gestos físicos, ruidos suaves ("mmm", "ehhh") o encogiéndote de hombros, sin pronunciar las palabras "sí" ni "no".',
        tip: 'Si alguien te presiona para que respondas, asentí muy despacio con ojos grandes y señalá tu vaso o el plato.',
        validationRule:
          'Cumpliste 10 minutos completos comunicándote sin decir "sí" ni "no".',
      },
      {
        id: 'p8-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Duelo de miradas encubierto',
        description:
          'Mirá fijo a los ojos a una persona con una media sonrisa enigmática sin decir nada hasta lograr que desvíe la mirada riéndose o te pregunte "¿qué pasa?". Repetilo con 3 personas distintas sin explicar jamás por qué mirás.',
        tip: 'Elegí momentos en los que el otro esté tranquilo tomando algo; si te preguntan "¿qué?", contestá apenas "Nada" y seguí sonriendo.',
        validationRule:
          'Conseguiste la reacción nerviosa o pregunta de 3 personas distintas.',
      },
      {
        id: 'p8-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Saludo que no suelta',
        description:
          'Cuando saludes con la mano o choques palmas con alguien, retené el apretón apenas 3 segundos más de lo normal con expresión súper tranquila y mirada amable, hasta sentir la duda mínima. Hacelo con 2 personas distintas.',
        tip: 'Sonreí con calma absoluta; soltá recién cuando notes que el otro se acomoda para irse.',
        validationRule:
          'Dos personas distintas experimentaron tu saludo eterno sin romper personaje.',
      },
      {
        id: 'p8-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Asiento paralelo',
        description:
          'Corré discretamente tu silla medio metro más cerca de alguien que esté charlando tranquilo (respetando siempre su espacio), sentate en silencio mirando hacia el mismo punto fijo que esa persona y quedate quieto así durante 2 minutos enteros.',
        tip: 'No le hables ni te rías si gira a verte; seguí mirando al frente con serena naturalidad.',
        validationRule:
          'Sostuviste los 2 minutos de cercanía silenciosa sin dar explicaciones.',
      },
    ],
  },
  {
    id: 9,
    teaserTitle: 'Nada queda al azar',
    name: 'Detective Forense',
    intro: 'Tratás el vitel toné y las copas como si fueran pruebas clave de un expediente secreto.',
    missions: [
      {
        id: 'p9-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Sin huellas en la mesa',
        description:
          'Durante al menos 2 minutos seguidos, usá una servilleta de papel como guante para agarrar tu vaso, cubierto o celular y no dejar ni una huella dactilar en la escena.',
        tip: 'Si alguien te pregunta si está caliente o sucio, respondé serio: "Solo tomo precauciones".',
        validationRule:
          'Completaste el tramo protegiendo tus huellas sin romper personaje.',
      },
      {
        id: 'p9-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Álbum de pruebas absurdas',
        description:
          'Sacá con tu celular 3 fotos discretas (o en ángulo rarísimo) de objetos completamente random de la reunión: un zapato, el fondo de una fuente o ensaladera, y el respaldo de una silla o un enchufe.',
        tip: 'Aprovechá cuando nadie te mire para agacharte a sacar la foto del zapato. No borres nada: son tu evidencia oficial.',
        validationRule:
          'Mostrás en el cierre las 3 fotos reales tomadas durante la fiesta.',
      },
      {
        id: 'p9-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Autopsia del bocado',
        description:
          'Elegí una aceituna, galletita, almendra o pedacito de pan dulce y examinálo por todos sus ángulos durante 30 segundos en silencio total (podés usar la linterna del celular si querés) frente a otros, antes de comértelo de un solo bocado.',
        tip: 'Poné cara de máxima concentración científica y giralo despacio entre los dedos antes de decidir el "veredicto".',
        validationRule:
          'Al menos un testigo confirma haberte visto inspeccionar minuciosamente la comida antes de comerla.',
      },
      {
        id: 'p9-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Medición forense',
        description:
          'Medí seriamente el largo de un objeto de la mesa (el pan dulce, una fuente o el borde de una silla) usando únicamente palmos de tu mano o un tenedor como regla improvisada, asintiendo concentrado. Repetilo 2 veces.',
        tip: 'Cerrá un ojo para "calibrar" mejor el extremo del tenedor antes de guardar la medida en tu cabeza.',
        validationRule:
          'Al cierre citás las 2 "medidas oficiales" absurdas que registraste.',
      },
      {
        id: 'p9-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Flecha de pistas',
        description:
          'Armá discretamente junto a tu plato un pequeño triángulo o flecha usando 3 elementos mínimos (3 aceitunas, 3 tapitas o 3 escarbadientes) apuntando directo hacia una silla vecina, y dejalo intacto hasta el cierre o hasta que alguien lo descubra.',
        tip: 'Acomodá una pieza cada vez que cambies de bebida para que parezca totalmente casual.',
        validationRule:
          'La señal quedó armada sobre la mesa apuntando al objetivo sin que te descubrieran antes.',
      },
    ],
  },
  {
    id: 10,
    teaserTitle: 'Porte de otro barrio',
    name: 'Caradura de Realeza',
    intro: 'Dignidad intacta, porte aristocrático y cero vergüenza para sostener cualquier capricho.',
    missions: [
      {
        id: 'p10-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Meñique diplomático',
        description:
          'Durante al menos 15 minutos seguidos, tomá absolutamente todas tus bebidas y agarrá tus cubiertos con el dedo meñique exageradamente estirado y la espalda bien recta.',
        tip: 'Funciona incluso mejor si comés algo súper informal como un sándwich o una empanada con las manos.',
        validationRule:
          'Sostuviste el meñique real durante 15 minutos sin bajar la guardia.',
      },
      {
        id: 'p10-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Reverencia de otro siglo',
        description:
          'Al volver de la cocina o antes de brindar, hacé una pequeña reverencia elegante con la mano en el pecho y tirá un saludo inventado tipo "¡Saluton, noble mesa!" con total seguridad, 2 veces distintas.',
        tip: 'La clave es no reírte ni mirar buscando aprobación; tratá la reverencia como un protocolo sagrado de Año Nuevo.',
        validationRule:
          'El grupo valida tus 2 reverencias con saludo solemne inventado.',
      },
      {
        id: 'p10-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Pasarela prestada',
        description:
          'Lográ que alguien te preste un accesorio o prenda suya (gorra, anteojos, vincha, sombrero, bufanda o reloj) y usalo con orgullo de modelo durante al menos 10 minutos seguidos sin pedir disculpas ni explicar para qué.',
        tip: 'Pedilo como si tuvieras frío, sol o "curiosidad estética", y una vez puesto lucilo como si fuera tuyo de toda la vida.',
        validationRule:
          'Llegás al cierre (o cumplís los 10 minutos) usando el accesorio prestado sin delatar tu misión.',
      },
      {
        id: 'p10-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Capa de protocolo',
        description:
          'Extendé prolijamente tu servilleta o un repasador sobre el respaldo de tu silla antes de sentarte (como un manto real) y acomodate lentamente cruzando un tobillo sobre el otro con total dignidad.',
        tip: 'Alisá la tela con una palmada suave antes de sentarte, como preparando un trono.',
        validationRule:
          'Al cierre tu silla conserva el toque aristocrático o alguien confirma haberlo visto.',
      },
      {
        id: 'p10-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Saludo de balcón',
        description:
          'Al volver a la mesa desde la cocina o el patio, frená un segundo y hacé un saludo giratorio lentísimo de monarca en desfile hacia ambos lados durante 5 segundos completos antes de volver a sentarte.',
        tip: 'Mantené la barbilla apenas levantada y una sonrisa benévola hacia tus "súbditos".',
        validationRule:
          'Completaste el saludo real a la vista de la familia sin tentarte.',
      },
    ],
  },
  {
    id: 11,
    teaserTitle: 'Actitud de lunes',
    name: 'Coach Corporativo',
    intro: 'Motivación absurda, elongación fuera de lugar y energía de reunión de oficina en pleno brindis.',
    missions: [
      {
        id: 'p11-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Entrada en calor',
        description:
          'Levantate al lado de tu silla y hacé 30 segundos completos de estiramientos de atleta (cuello, hombros, muñecas y 2 sentadillas suaves) antes de volver a sentarte a comer, con cara completamente seria.',
        tip: 'Respirá hondo y sacudí un poco los brazos al terminar, como si recién te prepararas para el próximo plato.',
        validationRule:
          'Al menos una persona confirma haberte visto elongar seriamente antes de sentarte.',
      },
      {
        id: 'p11-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Pulgar en cámara lenta',
        description:
          'Cada vez que alguien haga algo mínimo (pasarte el pan, apagar la tele, traer una silla o abrir una botella), hacele contacto visual, levantá el pulgar MUY lentamente y asentí dos veces con expresión de "Buen trabajo, equipo". Repetilo con 4 personas distintas.',
        tip: 'Cuanto más lento suba el pulgar, más incómodamente gracioso resulta para el que te mira.',
        validationRule:
          'Cuatro personas distintas recibieron tu aprobación lenta de jefe de oficina.',
      },
      {
        id: 'p11-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Conferencia de la nada',
        description:
          'Con al menos 4 personas reunidas, parate derecho, golpeá suavemente tu vaso 2 veces para pedir atención y dá un anuncio ridículamente inútil con tono de CEO (ej. "Les confirmamos que en este sector hay servilletas y seguimos operando con normalidad"). Volvé a sentarte sin reírte.',
        tip: 'Agradecé al público con un gesto breve al terminar, como si hubieras cerrado un discurso histórico.',
        validationRule:
          'Lograste que la mesa preste atención y completaste tu mini anuncio oficial sin tentarte.',
      },
      {
        id: 'p11-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Checklist en el aire',
        description:
          'Mientras alguien cuenta una historia normal de la familia, miralo con atención ejecutiva e í enumerando en silencio con tus dedos como si chequearas objetivos en una reunión de trabajo. Hacelo 2 veces.',
        tip: 'Rematá cada lista cerrando el puño suavemente con un gesto de "Aprobado".',
        validationRule:
          'Cumpliste las dos auditorías gestuales silenciosas frente a otros.',
      },
      {
        id: 'p11-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Cierre de bloque',
        description:
          'Cuando se corte un tema o se levanten los platos, dá exactamente dos palmadas firmes juntas, mirate la muñeca (aunque no tengas reloj) y anunciá serio: "Excelente avance, seguimos el próximo bloque". No expliques nada.',
        tip: 'Empezá a acomodar tu vaso enseguida como si te fueras a otra sala imaginaria.',
        validationRule:
          'Lanzaste tu cierre corporativo frente a testigos con absoluta seriedad.',
      },
    ],
  },
  {
    id: 12,
    teaserTitle: 'Normal… más o menos',
    name: 'Maestro del Disimulo',
    intro: 'Tu fuerte es el camuflaje corporal, el sabotaje a tus propios reflejos y congelarte cuando nadie lo espera.',
    missions: [
      {
        id: 'p12-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Mano equivocada',
        description:
          'Durante al menos 10 minutos enteros, comé y tomá usando únicamente tu mano no hábil (si sos diestro, la izquierda; si sos zurdo, la derecha), prohibido comentar o quejarte si te cuesta.',
        tip: 'Concentrate en el equilibrio del tenedor y el vaso; si alguien te pregunta, solo decí que estás "cómodo así".',
        validationRule:
          'Sostuviste los 10 minutos completos comiendo o tomando con la mano contraria.',
      },
      {
        id: 'p12-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'El espejo humano',
        description:
          'Elegí a una persona de la mesa y copiá sus gestos físicos (cruzar piernas, tocarse el mentón, tomar un trago, apoyar los codos) con 3 a 5 segundos de retraso. Lográ clonar al menos 5 gestos seguidos sin que note el juego.',
        tip: 'Sentate en diagonal para verla sin clavarle la mirada fija de frente. Mantené tu propia cara natural.',
        validationRule:
          'Confirmás al cierre a quién imitaste y los 5 gestos que copiaste en tiempo real.',
      },
      {
        id: 'p12-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Modo estatua',
        description:
          'En un momento en que la mesa esté distraída charlando, quedate completamente congelado en una pose cotidiana (tenedor en el aire, vaso a medio camino o brazo extendido) durante 25 segundos completos hasta que alguien note que "te tildaste".',
        tip: 'Buscá una postura que puedas aguantar sin temblar; si alguien te chasquea los dedos cerca, recién ahí volvé a moverte con normalidad.',
        validationRule:
          'Sostuviste los 25 segundos inmóvil en una pose visible frente a otros.',
      },
      {
        id: 'p12-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Marcha atrás natural',
        description:
          'Al salir de la cocina, del patio o volver hacia tu silla, recorré al menos 4 pasos caminando completamente para atrás con total calma, mirando al frente como si fuera la forma más normal de caminar. Repetilo 2 veces.',
        tip: 'Verificá primero que no haya ninguna silla o cable en tu camino para hacerlo con seguridad total.',
        validationRule:
          'Realizaste las 2 retiradas en reversa frente a la mesa sin quebrar postura.',
      },
      {
        id: 'p12-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Esfumarse en cámara lenta',
        description:
          'Cuando alguien pida ayuda con algo menor o saque el celular para una foto casual, deslizate agachándote despacito detrás de una silla o sillón (o corréte pegado a la pared) hasta salir por completo de la vista sin hacer ruido.',
        tip: 'La gracia es moverse tan suave que nadie se dé cuenta hasta que ya no estás en el lugar.',
        validationRule:
          'Lograste desaparecer de la escena o del encuadre sin alertar previamente.',
      },
    ],
  },
  {
    id: 13,
    teaserTitle: 'Me perdí en casa',
    name: 'Turista Extraviado',
    intro: 'Todo en esta casa te parece exótico, fascinante y digno de una foto para mandar a tu país imaginario.',
    missions: [
      {
        id: 'p13-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Admiración de museo',
        description:
          'Quedate contemplando un objeto completamente mundano de la casa (el ventilador, un cuadro, la heladera o una maceta) con las manos en la cintura y cabeza ladeada durante 30 segundos, asintiendo fascinado. Hacelo en 2 lugares distintos.',
        tip: 'Hasta podés cerrar apenas un ojo como si evaluaras la "obra" desde distintos ángulos.',
        validationRule:
          'Al cierre nombrás los 2 objetos comunes que contemplaste fascinado frente a la casa.',
      },
      {
        id: 'p13-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Coleccionista de tesoros',
        description:
          'Conseguí y guardá en tu bolsillo o cartera 3 objetos diminutos e inútiles de la fiesta (un escarbadientes sin usar, un corcho o tapita, una servilleta rara o un papelito de caramelo) con absoluta solemnidad, como si fueran souvenirs valiosos.',
        tip: 'Levantá cada "tesoro" con las dos manos un segundo antes de guardarlo. ¡No pierdas el botín antes de la revelación!',
        validationRule:
          'Al cierre sacás y exhibís tus 3 recuerdos absurdos frente a todos.',
      },
      {
        id: 'p13-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Acento prestado',
        description:
          'Adoptá un acento o tonada distinta a la tuya (neutro de doblaje de película, porteño antiguo, español, cordobés suave o italiano de restaurante) durante al menos 10 minutos seguidos sin admitir en ningún momento que estás actuando.',
        tip: 'Arrancá suave para que duden si te pegó el brindis o si realmente siempre hablaste así.',
        validationRule:
          'Sostuviste el acento los 10 minutos completos sin quebrar personaje ni confesar.',
      },
      {
        id: 'p13-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Selfie con atracción local',
        description:
          'Sacate una selfie seria y bien encuadrada posando junto a un elemento absurdamente cotidiano de la casa (el microondas, un enchufe, una maceta chica o el tacho de residuos) con sonrisa de postal turística.',
        tip: 'Guardala para la revelación final; en pantalla completa frente a la familia es oro puro.',
        validationRule:
          'Mostrás la selfie real sacada durante la fiesta junto a tu "monumento doméstico".',
      },
      {
        id: 'p13-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Ubicando el norte',
        description:
          'Agarrá una servilleta desplegada como si fuera un mapa y girá lentamente hacia la pared señalando distintos puntos ("el norte", "la salida", "la cocina") durante 15 segundos con expresión seria de guía perdido frente a alguien.',
        tip: 'Podés apoyar la servilleta contra la pared o el respaldo de la silla para consultar mejor tu "ruta".',
        validationRule:
          'Un testigo confirma haberte visto orientarte con el mapa improvisado de servilleta.',
      },
    ],
  },
  {
    id: 14,
    teaserTitle: 'Sigo mi propia pista',
    name: 'DJ del Absurdo',
    intro: 'Tu cuerpo lleva un ritmo interno que no siempre coincide con la fiesta, y lo defendés a muerte.',
    missions: [
      {
        id: 'p14-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Percusión contagiosa',
        description:
          'Empezá a marcar muy suavemente un ritmo pegadizo con los dedos sobre tu vaso, la mesa o la pierna hasta lograr que al menos una persona se sume marcando el ritmo o moviendo el pie al compás.',
        tip: 'No mires a nadie mientras lo hacés; sostené un compás simple y constante hasta que entre por ósmosis.',
        validationRule:
          'Al menos una persona confirmó o fue vista siguiéndote el ritmo.',
      },
      {
        id: 'p14-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'El paso robótico',
        description:
          'Cuando suene música (o si alguien tararea), bailá 15 segundos completos haciendo un único movimiento absurdamente robótico o repetitivo (como palear, manejar o limpiar un vidrio) con cara totalmente seria e inexpresiva.',
        tip: 'Mantené el resto del cuerpo firme y el contacto visual relajado, como si fuera tu mejor paso de pista.',
        validationRule:
          'Completaste tus 15 segundos de baile inexpresivo a la vista de la familia.',
      },
      {
        id: 'p14-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Playback dramático',
        description:
          'Esperá a que suene un tema conocido o un coro fácil y hacé un playback silencioso apasionado (moviendo los labios con sentimiento, mano en el pecho y ojos cerrados por momentos) durante 30 segundos seguidos frente a la mesa sin tentarte.',
        tip: 'Hacelo sentado en tu silla o yendo a servirte hielo para que parezca un momento de pura inspiración involuntaria.',
        validationRule:
          'Al menos un testigo recuerda tu interpretación silenciosa apasionada.',
      },
      {
        id: 'p14-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Chasquido en off',
        description:
          'Meté un chasquido seco con los dedos y un leve golpecito de cuello hacia un costado justo cuando nadie está hablando y se hace silencio en la mesa (como disparando una pista invisible). Hacelo 3 veces.',
        tip: 'Cuanto más breve y preciso el gesto, más descolocado queda el que te escucha en el silencio.',
        validationRule:
          'Clavaste los 3 chasquidos en silencios reales de la noche.',
      },
      {
        id: 'p14-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Ecualizador aéreo',
        description:
          'Con música sonando o en pleno brindis, levantá ambas manos a la altura del pecho y mové lentamente perillas y deslizadores imaginarios en el aire durante 15 segundos con ojos entrecerrados, como ajustando los graves en consola.',
        tip: 'Hacé el gesto sutil frente a tu pecho, pero con absoluta cara de productor musical concentrado.',
        validationRule:
          'Sostuviste tu mezcla invisible durante 15 segundos a la vista de la mesa.',
      },
    ],
  },
  {
    id: 15,
    teaserTitle: 'Pura buena fe',
    name: 'Saboteador Tierno',
    intro: 'Hacés travesuras inofensivas y reacciones desfasadas que dejan a toda la mesa dudando si escucharon bien.',
    missions: [
      {
        id: 'p15-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Origami sorpresa',
        description:
          'Doblá una servilleta en una figura inventada (barquito, abanico, flor rara o sombrero diminuto) y apoyala prolijamente sobre el plato o vaso de otra persona cuando se levante, sin que te vea ponerla.',
        tip: 'Actuá súper concentrado mientras la doblás abajo de la mesa o en un costado para que no sospechen el destino.',
        validationRule:
          'La servilleta doblada apareció en el lugar de otro jugador sin que te atraparan colocándola.',
      },
      {
        id: 'p15-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'El hada del hielo',
        description:
          'Cada vez que alguien deje su vaso descuidado un segundo, acercate en sigilo y sumale exactamente UN solo cubito de hielo (o un chorrito mínimo de bebida) y alejate rápido. Logralo 3 veces con personas distintas.',
        tip: 'Aprovechá cuando todos miren una foto, el celular o el brindis para depositar el cubito con máxima precisión.',
        validationRule:
          'Realizaste las 3 recargas furtivas de hielo o bebida sin que nadie te descubra.',
      },
      {
        id: 'p15-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Risa en diferido',
        description:
          'Cuando alguien cuente un chiste o anécdota graciosa, quedate completamente serio. Recién 1 minuto después (cuando ya estén hablando de algo serio o aburrido), soltá una risita genuina corta y volvé a poner cara normal como si recién te cayera la ficha. Hacelo 2 veces.',
        tip: 'Tapate apenas la boca con una sonrisa culposa en el segundo exacto; el contraste con el tema serio descoloca a todos.',
        validationRule:
          'Completaste las 2 risas atrasadas frente al grupo sin explicar el porqué.',
      },
      {
        id: 'p15-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'El arreglo fantasma',
        description:
          'Cuando alguien se levante de su silla, aprovechá para acomodar con cuidado una servilleta limpia doblada perfectamente centrada debajo de su tenedor o dar vuelta su almohadón, sin que te vea hacerlo. Repetilo 2 veces.',
        tip: 'No cambies el vaso ni escondas nada: solo dejá un detalle misteriosamente simétrico.',
        validationRule:
          'Dejaste tus 2 arreglos sigilosos sin que te descubrieran en el acto.',
      },
      {
        id: 'p15-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Enroque de posavasos',
        description:
          'Elegí dos objetos idénticos o parecidos (dos posavasos, dos servilleteros o dos platos chicos sin usar) e intercambialos sutilmente de lugar entre dos zonas de la mesa 3 veces distintas, esperando en silencio a ver si alguien lo nota.',
        tip: 'Hacelo justo cuando todos miran el brindis o una historia en la otra punta.',
        validationRule:
          'Completaste los 3 intercambios sin que nadie te agarre con las manos en la masa.',
      },
    ],
  },
  {
    id: 16,
    teaserTitle: 'Solo de paso',
    name: 'El Vecino de la Fiesta',
    intro: 'Actuás como si hubieras entrado por error a otra casa, pero igual te quedás porque la comida está demasiado buena.',
    missions: [
      {
        id: 'p16-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Golpe en el marco',
        description:
          'Antes de volver a entrar a un ambiente (cocina, living o patio), hacé dos golpecitos suaves en el marco o respaldo de una silla y preguntá tímido con la mirada si podés pasar. Repetilo 3 veces.',
        tip: 'No exageres el volumen; con una sonrisa educada y media duda en la puerta ya descoloca al primero que te mira.',
        validationRule:
          'Completaste tus 3 entradas educadas de "visita recién llegada" durante la noche.',
      },
      {
        id: 'p16-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Visita cortés',
        description:
          'Sentate apenas en la punta de tu silla con la espalda recta y las manos sobre las rodillas, como si te estuvieras por levantar e irte en dos segundos, durante 3 minutos seguidos. Repetilo 2 veces.',
        tip: 'Si alguien te invita a acomodarte, respondé apenas "No, estoy bien así, gracias" sin moverte un centímetro.',
        validationRule:
          'Sostuviste los dos turnos de "me voy en cualquier momento" sin apoyar la espalda.',
      },
      {
        id: 'p16-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'La despedida infinita',
        description:
          'Amagá con retirarte saludando a 3 personas con palmadita o beso, alejate hacia otro ambiente, esperá unos 15 segundos y volvé a sentarte con el plato o vaso más lleno como si nunca te hubieras ido.',
        tip: 'La cara de absoluta normalidad cuando reaparecés cargando hielo o comida es lo que mata de risa al grupo.',
        validationRule:
          'Al menos 2 personas confirman que te despediste y volviste a sentarte al instante sin explicar nada.',
      },
      {
        id: 'p16-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Permiso silencioso',
        description:
          'Antes de agarrar algo completamente básico (un vaso de agua, una servilleta o un escarbadientes), hacé contacto visual con el dueño de casa y señalá el objeto con cejas levantadas esperando su aprobación silenciosa. Hacelo 3 veces.',
        tip: 'Sostené el dedo suspendido sobre el objeto un segundo hasta que asientan por reflejo.',
        validationRule:
          'Pediste aprobación silenciosa 3 veces para cosas completamente cotidianas.',
      },
      {
        id: 'p16-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Silla de costado',
        description:
          'Traete una banqueta, silla distinta o asiento extra y sentate apenas un paso por detrás de la línea de la mesa principal durante 5 minutos seguidos, sonriendo agradecido como invitado tímido de último minuto.',
        tip: 'Comé normal sosteniendo tu plato como si no quisieras molestar al resto del grupo.',
        validationRule:
          'Sostuviste tu ubicación marginal durante 5 minutos completos frente a la familia.',
      },
    ],
  },
  {
    id: 17,
    teaserTitle: 'Falsa calma',
    name: 'Corresponsal en Vivo',
    intro: 'Cubrís los momentos más cotidianos de la noche como si fueran una transmisión satelital urgente.',
    missions: [
      {
        id: 'p17-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Dedo en la cucaracha',
        description:
          'Llevate discretamente dos dedos a una oreja (como un movilero escuchando indicaciones del estudio) y asentí serio mientras alguien cuenta algo normal. Hacelo 3 veces sin explicar nada.',
        tip: 'Miralo concentrado un segundo, entrecerrá apenas un ojo como si recibieras un dato clave y bajá la mano.',
        validationRule:
          'Completaste las 3 "conexiones con el estudio" frente a gente de la mesa.',
      },
      {
        id: 'p17-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Micrófono improvisado',
        description:
          'Agarrá una cuchara, una botellita chiquita, una servilleta enrollada o el control remoto y acercáselo sutilmente a la cara de alguien mientras habla, con total postura de periodista atento. Hacelo con 2 personas distintas.',
        tip: 'Mantené el gesto firme solo 3 segundos y retirá el "micrófono" apenas te miren raro.',
        validationRule:
          'Dos personas distintas fueron "entrevistadas" en plena charla trivial.',
      },
      {
        id: 'p17-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Crónica de la nada',
        description:
          'Con al menos 4 personas juntas, apartate 2 pasos y tirá un reporte de 10 segundos estilo locutor deportivo sobre algo completamente inmóvil (el estado del mantel, la cantidad de hielo o la silla vacía). Volvé a sentarte impávido.',
        tip: 'Cuanto más dramática y rápida sea la entonación para describir una aceituna quieta, mejor cierra la escena.',
        validationRule:
          'Sostuviste los 10 segundos de crónica en vivo frente al grupo sin reírte.',
      },
      {
        id: 'p17-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Encuadre de director',
        description:
          'Formá un rectángulo con los dedos pulgares e índices frente a un ojo y "encuadrá" seriamente una esquina de la mesa o a un familiar durante 5 segundos completos como preparando el próximo plano. Hacelo 3 veces.',
        tip: 'Mové apenas el cuerpo a un lado para "corregir la luz" antes de bajar las manos.',
        validationRule:
          'Realizaste tus 3 encuadres cinematográficos durante la reunión.',
      },
      {
        id: 'p17-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Cobertura desde abajo',
        description:
          'Ponete en cuclillas cerca de la mesa o junto a una fuente sosteniendo tu celular en horizontal durante 15 segundos seguidos, como filmando en vivo un momento histórico de la noche con cara de documentalista profesional.',
        tip: 'No hace falta grabar de verdad; enfocá un pedazo de pan dulce o una copa con absoluta devoción.',
        validationRule:
          'Al menos un testigo recuerda tu toma dramática en cuclillas.',
      },
    ],
  },
  {
    id: 18,
    teaserTitle: 'Casi imperceptible',
    name: 'El Hombre del Tiempo',
    intro: 'Vivís convencido de que está por cambiar la presión atmosférica en pleno brindis familiar.',
    missions: [
      {
        id: 'p18-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Chequeo de viento',
        description:
          'Mojate apenas la punta del dedo índice, levantalo al aire durante 3 segundos mirando seriamente el techo o el cielo y bajalo con gesto de preocupación profesional. Hacelo 3 veces.',
        tip: 'Funciona todavía más gracioso si lo hacés adentro de la casa al lado de una ventana cerrada.',
        validationRule:
          'Realizaste tus 3 mediciones de viento a la vista de otros durante la noche.',
      },
      {
        id: 'p18-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Mirada satelital',
        description:
          'Parate frente a una ventana o el patio durante 30 segundos completos en silencio, con la mano haciendo visera en la frente y cara de marinero evaluando una tormenta inminente. Hacelo 2 veces.',
        tip: 'Mové apenas la cabeza de izquierda a derecha una vez y soltá un suspiro pensativo antes de volver a la mesa.',
        validationRule:
          'Al menos un testigo recuerda tu vigilancia climática silenciosa.',
      },
      {
        id: 'p18-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Falsa alerta',
        description:
          'Señalá con total seriedad hacia una esquina, una ventana o el cielo y convencé a al menos 2 personas para que se acerquen o se den vuelta a mirar "ese detalle rarísimo del clima". Aguantá sin reírte cuando te digan que no hay nada.',
        tip: 'Decí tranquilo "Ah, justo se corrió" y volvé a servirte tu bebida sin dar más explicaciones.',
        validationRule:
          'Lograste que al menos 2 personas miraran atentamente donde señalaste.',
      },
      {
        id: 'p18-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Prueba de humedad',
        description:
          'Apoyá discretamente el dorso de la mano contra el vidrio de una ventana o la pared exterior durante 5 segundos enteros y negá apenas con la cabeza mirando hacia arriba, preocupado. Repetilo 2 veces.',
        tip: 'Sacudí levemente los dedos al retirarlos como si comprobaras el rocío.',
        validationRule:
          'Ejecutaste las 2 verificaciones de humedad en ventanas o paredes.',
      },
      {
        id: 'p18-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Kit de tormenta',
        description:
          'Volvé a la mesa cargando un elemento totalmente innecesario para el clima actual (un paraguas cerrado, una gorra, una campera al brazo o un repasador al hombro "por el fresco") y sostenelo junto a vos durante 10 minutos sin explicar nada.',
        tip: 'Acomodalo con cuidado sobre tus piernas como si en cualquier momento fuera a largar el diluvio.',
        validationRule:
          'Cumpliste los 10 minutos con tu accesorio climático innecesario sin delatar la misión.',
      },
    ],
  },
  {
    id: 19,
    teaserTitle: 'Otro huso horario',
    name: 'El Robot Cortocircuitado',
    intro: 'Sos un invitado impecable… salvo por las pequeñas fallas de sistema que aparecen cada tanto.',
    missions: [
      {
        id: 'p19-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Batería baja',
        description:
          'Apenas alguien termine de hablarte cerca, dejá caer los brazos flojos al costado del cuerpo, incliná levemente la cabeza y clavá la mirada en un punto fijo durante 10 segundos exactos antes de reaccionar. Repetilo 3 veces.',
        tip: 'Si alguien pregunta si te colgaste, parpadeá rápido dos veces y contestá como si recién recargaras señal.',
        validationRule:
          'Metiste los 3 reinicios de 10 segundos en silencio frente a la mesa.',
      },
      {
        id: 'p19-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Giro en dos tiempos',
        description:
          'Durante 10 minutos seguidos, cada vez que alguien te llame por tu nombre no gires natural: girá primero SOLO los ojos hacia la persona, esperá 2 segundos y recién ahí girá todo el tronco entero en bloque.',
        tip: 'Es difícil acordarse al principio, pero cuando lo hacés frente a alguien que te conoce de memoria se tentarán solos.',
        validationRule:
          'Aplicaste el giro robótico en dos tiempos durante 10 minutos (o al menos 3 llamados seguidos).',
      },
      {
        id: 'p19-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Desplazamiento mecánico',
        description:
          'Elegí un tramo corto visible (de la cocina o el patio hasta tu silla) y caminalo con pasos exageradamente simétricos y brazos rígidos de autómata hasta sentarte en ángulo recto perfecto, sin pestañear ni reírte.',
        tip: 'Hacelo mientras todos estén charlando relajados; el primero que te pesque con el rabillo del ojo no lo va a poder creer.',
        validationRule:
          'Completaste el recorrido mecánico y el asiento a 90 grados con cara totalmente seria.',
      },
      {
        id: 'p19-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Saludo con latencia',
        description:
          'Cuando alguien choque su copa con la tuya o te extienda la mano, congelate 2 segundos antes de reaccionar y recién ahí devolvé un saludo rígido y simétrico. Hacelo 3 veces.',
        tip: 'Mantené una sonrisa congelada de software cargando mientras esperás los 2 segundos.',
        validationRule:
          'Tres personas distintas experimentaron tu pequeño retraso de respuesta.',
      },
      {
        id: 'p19-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Parpadeo clonado',
        description:
          'Sentate frente a alguien durante una charla tranquila e intentá copiar exactamente sus parpadeos y micro-movimientos de cabeza en tiempo real durante al menos 1 minuto seguido, con rostro neutro.',
        tip: 'No hagas gestos bruscos: la precisión robótica en los parpadeos es sutil y desopilante.',
        validationRule:
          'Sostuviste el minuto de sincronización facial frente a tu objetivo sin tentarte.',
      },
    ],
  },
  {
    id: 20,
    teaserTitle: 'Cero estrés',
    name: 'Gurú de la Nada',
    intro: 'Irradiás una paz espiritual totalmente fuera de escala ante los micro-dramas de la cena de Año Nuevo.',
    missions: [
      {
        id: 'p20-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Exhalación zen',
        description:
          'Cerrá los ojos, juntá índice y pulgar con delicadeza en el aire y soltá una exhalación lenta y sonora ("hmmm") justo después de un problema diminuto (falta hielo, cayó una miga, se cortó una canción). Hacelo 3 veces.',
        tip: 'Mantené una micro-sonrisa de paz absoluta mientras el resto busca la servilleta.',
        validationRule:
          'Ejecutaste tus 3 respiraciones espirituales en respuesta a situaciones mínimas.',
      },
      {
        id: 'p20-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Recepción sagrada',
        description:
          'Cada vez que alguien te alcance algo (pan, vaso, cubiertos, servilleta), recibilo con AMBAS manos a la vez, apoyalo un segundo cerca del pecho con ojos cerrados y hacé una leve inclinación agradecida. Repetilo con 3 personas distintas.',
        tip: 'Que no parezca chiste: tratalo como si te entregaran una reliquia antigua de la familia.',
        validationRule:
          'Tres personas distintas confirmaron tu ritual solemne al recibir objetos comunes.',
      },
      {
        id: 'p20-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Meditación con fruta',
        description:
          'Agarrá un objeto simple de la mesa (una mandarina, un vaso de agua o un plato vacío), sostenelo frente a vos con las dos manos a la altura de la cara y quedate mirándolo fijamente en postura zen durante 30 segundos en silencio total antes de apoyarlo y seguir comiendo.',
        tip: 'No rompas el contacto visual con tu objeto ni aunque te hablen; al terminar asentí en paz y seguí como si nada.',
        validationRule:
          'Completaste los 30 segundos de contemplación absoluta frente a la familia sin tentar la risa.',
      },
      {
        id: 'p20-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Bendición a la fuente',
        description:
          'Antes de servirte de cualquier plato o bebida, abrí ambas palmas horizontalmente unos centímetros por encima de la comida durante 4 segundos en silencio absoluto con ojos entrecerrados. Repetilo 2 veces.',
        tip: 'Respirá hondo por la nariz mientras sostenés las manos como recargando energía positiva.',
        validationRule:
          'Realizaste tus 2 bendiciones silenciosas a la comida frente a la mesa.',
      },
      {
        id: 'p20-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Saludo de templo',
        description:
          'Cada vez que te cruces cara a cara con un familiar en el pasillo o la cocina, frená un segundo, juntá las palmas frente al pecho con una mínima inclinación tranquila y seguí caminando en paz. Hacelo con 3 personas distintas.',
        tip: 'Mantené una calma imperturbable aunque estén yendo apurados a buscar el hielo.',
        validationRule:
          'Tres familiares distintos recibieron tu saludo de templo al cruzarse.',
      },
    ],
  },
];

export function getProfileById(id: number): ProfileCardData | undefined {
  return MAZO_A_PROFILES.find((p) => p.id === id);
}
