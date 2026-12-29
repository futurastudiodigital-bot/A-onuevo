import type { MissionDifficulty } from './mazoA';

export const TOTAL_DUO_PROFILES = 8;

export type DuoRole = 'A' | 'B';

export interface DuoMission {
  id: string;
  order: 1 | 2 | 3;
  difficulty: MissionDifficulty;
  points: 1 | 2 | 3;
  title: string;
  description: string;
  roleATask: string;
  roleBTask: string;
  validationRule: string;
}

export interface DuoProfileData {
  id: number;
  teaserTitle: string;
  name: string;
  intro: string;
  missions: DuoMission[];
}

export const MAZO_C_PROFILES: DuoProfileData[] = [
  {
    id: 1,
    teaserTitle: 'Misma sintonía',
    name: 'Los del Eco',
    intro: 'Funcionan como una cámara de resonancia: todo lo que uno dice o propone, el otro lo amplifica con naturalidad absoluta.',
    missions: [
      {
        id: 'c1-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Respaldo instantáneo',
        description:
          'Rol A tira una opinión liviana sobre comida, música o planes; Rol B la apoya menos de 1 minuto después sumando un ejemplo concreto.',
        roleATask: 'Lanzá una opinión cotidiana y relajada en plena charla (comida, música o planes).',
        roleBTask: 'En menos de 1 minuto, coincidí con total naturalidad y sumá un ejemplo concreto.',
        validationRule: 'Al cierre, confirman qué opinión tiraron y qué ejemplo se sumó sin levantar sospechas.',
      },
      {
        id: 'c1-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Pase y gol de tema',
        description:
          'Cambian el tema de conversación entre los dos usando una pregunta puente de Rol A y una anécdota o dato de Rol B.',
        roleATask: 'Meté una pregunta abierta para girar la charla hacia un tema totalmente distinto.',
        roleBTask: 'Recogé el guante enseguida y aportá una anécdota o dato corto que enganche al resto.',
        validationRule: 'Al menos un invitado más se sumó al nuevo tema gracias al cambio de la dupla.',
      },
      {
        id: 'c1-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Teoría absurda en bloque',
        description:
          'Defienden juntos durante 3 minutos una postura absurda pero inofensiva (ej. "el hielo grande enfría peor" o "la servilleta de papel supera a la de tela") sin reírse.',
        roleATask: 'Presentá la teoría con tono tranquilo y convincente frente a la mesa.',
        roleBTask: 'Defendé la misma teoría con un argumento inventado y cara completamente seria.',
        validationRule: 'Sostuvieron el debate de a dos durante 3 minutos sin tentarse ni confesar.',
      },
    ],
  },
  {
    id: 2,
    teaserTitle: 'Logística invisible',
    name: 'Los del Pasamanos',
    intro: 'Operan en silencio como equipo de escenario: resuelven pedidos, movimientos y excusas en perfecta sincronía.',
    missions: [
      {
        id: 'c2-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Atención exprés',
        description:
          'Rol A pide algo sencillo desde su asiento (pan, hielo, servilleta) y Rol B se lo acerca casi al instante antes de que otro se levante.',
        roleATask: 'Pedí un objeto simple sin mirar directamente a tu compañero.',
        roleBTask: 'Reaccioná rápido y alcanzáselo como si hubiera sido pura casualidad.',
        validationRule: 'La dupla concretó el pedido con éxito sin que otro invitado se levantara antes.',
      },
      {
        id: 'c2-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Ruta de dos escalas',
        description:
          'Hacen migrar un objeto común (salero, posavasos o servilletero) de una punta de la mesa a la otra en dos movimientos discretos.',
        roleATask: 'Mové el objeto hasta una zona intermedia cuando nadie preste atención.',
        roleBTask: 'Completá el segundo movimiento hasta dejarlo cerca de otro invitado.',
        validationRule: 'Al cierre señalan el objeto y confirman el punto de partida y llegada.',
      },
      {
        id: 'c2-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Salida gemela',
        description:
          'Ambos se levantan hacia la cocina o el patio dos veces durante la noche con la misma excusa exacta y en menos de 10 segundos de diferencia.',
        roleATask: 'Ponete de pie diciendo en voz normal la excusa acordada (ej. "voy a buscar hielo").',
        roleBTask: 'Esperá entre 5 y 10 segundos y repetí exactamente la misma frase levantándote también.',
        validationRule: 'Cumplieron las dos salidas sincronizadas sin reírse ni explicarse.',
      },
    ],
  },
  {
    id: 3,
    teaserTitle: 'Copas sincronizadas',
    name: 'Los del Brindis Cruzado',
    intro: 'Su código pasa por el vaso: cada sorbo, cada brindis y cada pausa tiene un reflejo exacto al otro lado de la mesa.',
    missions: [
      {
        id: 'c3-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Sorbo en espejo',
        description:
          'Cada vez que Rol A levanta su vaso para tomar, Rol B toma un trago dentro de los siguientes 5 segundos. Repiten la secuencia 3 veces.',
        roleATask: 'Elegí 3 momentos distintos y tomá un sorbo tranquilo mirando al frente.',
        roleBTask: 'Seguí atento y copiá el sorbo antes de que pasen 5 segundos.',
        validationRule: 'Completaron los 3 tragos sincronizados durante la cena o sobremesa.',
      },
      {
        id: 'c3-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Brindis a distancia',
        description:
          'En plena charla común, Rol A alza su copa discretamente mirando al centro; Rol B contesta con un "Salud" solemne y mirada cómplice.',
        roleATask: 'Levantá la copa a la altura del hombro con calma y sin interrumpir.',
        roleBTask: 'Respondé con un breve "Salud" serio y chocá al aire hacia tu compañero.',
        validationRule: 'Se concretó el brindis cruzado a la vista de al menos un testigo.',
      },
      {
        id: 'c3-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Brindis por una pavada',
        description:
          'Arman juntos un mini brindis por algo absurdamente trivial (ej. que hay buena luz o hielo suficiente) y logran que al menos 3 invitados levanten la copa.',
        roleATask: 'Proponé el brindis inesperado con entusiasmo genuino.',
        roleBTask: 'Respaldalo de inmediato levantando tu copa y sumando a los que están cerca.',
        validationRule: 'Al menos 3 personas fuera de la dupla levantaron el vaso con ustedes.',
      },
    ],
  },
  {
    id: 4,
    teaserTitle: 'Coreografía casual',
    name: 'Los de la Postura Espejo',
    intro: 'Convierten la mesa en una coreografía invisible de brazos, sillas y poses idénticas sin que nadie entienda el ritmo.',
    missions: [
      {
        id: 'c4-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Eco corporal',
        description:
          'Rol A adopta una postura bien marcada (brazos cruzados altos o mentón apoyado); en menos de 20 segundos Rol B la clona exactamente.',
        roleATask: 'Fijá una pose clara y sostenela tranquilo al menos 30 segundos.',
        roleBTask: 'Apenas la detectes, copiala idéntica antes de que pasen 20 segundos.',
        validationRule: 'Lograron repetir esta sincronía 2 veces durante la reunión.',
      },
      {
        id: 'c4-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Mudanza coordinada',
        description:
          'Aunque estén sentados en puntas distintas, ambos logran cambiar de silla o de ubicación dentro del mismo lapso de 10 minutos.',
        roleATask: 'Buscá una excusa natural para cambiarte de asiento en la mesa o el patio.',
        roleBTask: 'En los minutos siguientes, cambiá de asiento vos también sin avisarle a nadie.',
        validationRule: 'Ambos terminaron en lugares distintos dentro de la misma ventana de tiempo.',
      },
      {
        id: 'c4-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Cuadro simétrico',
        description:
          'En una charla grupal o foto casual, se ubican cerca y sostienen exactamente la misma pose ridículamente elegante durante 30 segundos sin tentar la risa.',
        roleATask: 'Marcá la pose elegida (ej. manos atrás o una mano en la cintura) sin decir palabra.',
        roleBTask: 'Ubicáte a su lado o en diagonal y calcá la misma silueta 30 segundos enteros.',
        validationRule: 'Al cierre confirman haber sostenido la pose gemela frente a testigos (o en foto).',
      },
    ],
  },
  {
    id: 5,
    teaserTitle: 'Crítica de a dos',
    name: 'Los del Complot Gastronómico',
    intro: 'Dominan la opinión de la mesa con reseñas sospechosamente idénticas y entusiasmo culinario sincronizado.',
    missions: [
      {
        id: 'c5-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'El mismo adjetivo',
        description:
          'Rol A elogia un plato o bebida usando una palabra precisa (ej. "potente", "impecable" o "fresquito"); Rol B repite la misma palabra en menos de 1 minuto.',
        roleATask: 'Probá un bocado o trago y calificálo con un adjetivo llamativo pero natural.',
        roleBTask: 'Probá lo mismo poco después y repetí exactamente ese adjetivo.',
        validationRule: 'Ambos calificaron el mismo plato con la palabra clave frente a testigos.',
      },
      {
        id: 'c5-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Campaña de repetición',
        description:
          'Se ponen de acuerdo en un plato de la mesa y logran que al menos 2 personas vuelvan a servirse gracias a sus elogios separados.',
        roleATask: 'Recomendá el plato elegido con un comentario tentador y casual.',
        roleBTask: 'Minutos después, reforzá el elogio preguntando quién todavía no repitió.',
        validationRule: 'Al menos 2 invitados se sirvieron nuevamente de ese plato.',
      },
      {
        id: 'c5-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Combinación oficial',
        description:
          'Inventan juntos una "regla culinaria" curiosa (ej. un orden particular para comer o un toque extra) y convencen a 1 invitado de probarla.',
        roleATask: 'Contá con total seriedad que esa mezcla o forma de comer "cambia todo".',
        roleBTask: 'Asegurá que vos la probaste recién y confirmás que queda increíble.',
        validationRule: 'Un tercero fuera de la dupla probó la recomendación frente a testigos.',
      },
    ],
  },
  {
    id: 6,
    teaserTitle: 'Cruce de datos',
    name: 'Los del Teléfono Descompuesto',
    intro: 'Siembran el mismo dato inocente desde dos lados distintos para que el resto sienta que tuvo un déjà vu.',
    missions: [
      {
        id: 'c6-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Déjà vu de mesa',
        description:
          'Rol A le cuenta un dato trivial a un invitado; minutos después Rol B menciona ese mismo detalle en otra parte haciéndose el sorprendido.',
        roleATask: 'Soltá un dato liviano (clima, canción, anécdota chica) cerca de un invitado.',
        roleBTask: 'Tiempo después, repetí el dato desde tu lugar como si recién te enteraras.',
        validationRule: 'El dato apareció dos veces en charlas distintas sin que nadie notara el pacto.',
      },
      {
        id: 'c6-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Pista duplicada',
        description:
          'Tiran por separado una misma pista misteriosa y liviana (ej. "parece que falta una cosa en la mesa") hasta que alguien les pregunte a qué se refieren.',
        roleATask: 'Hacé el comentario vago una sola vez y cambiá de tema enseguida.',
        roleBTask: 'Más tarde, soltá el mismo comentario enigmático frente a otra persona.',
        validationRule: 'Al menos una persona preguntó qué era lo que ambos estaban insinuando.',
      },
      {
        id: 'c6-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Recuerdo inventado',
        description:
          'Sostienen frente a la familia una mini anécdota exagerada o completamente inventada de algo que "hicieron juntos" sin contradecirse ni una vez.',
        roleATask: 'Arrancá mencionando un episodio gracioso y breve que nunca pasó.',
        roleBTask: 'Completá los detalles clave con calma y absoluta coherencia.',
        validationRule: 'Cerraron la historia frente a testigos sin pisarse ni tentar la risa antes de tiempo.',
      },
    ],
  },
  {
    id: 7,
    teaserTitle: 'Hinchada privada',
    name: 'Los del Aplauso Fantasma',
    intro: 'Son el club de fans oficial el uno del otro: celebran pavadas con solemnidad de entrega de premios.',
    missions: [
      {
        id: 'c7-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Fan número uno',
        description:
          'Rol A tira un comentario común y corriente; Rol B es el único que se ríe con ganas o suelta un "Qué genio" convencido. Repiten 2 veces.',
        roleATask: 'Contá o comentá una observación completamente normal y breve.',
        roleBTask: 'Reaccioná con admiración o risa exagerada apenas termine la frase.',
        validationRule: 'Completaron las 2 ovaciones unilaterales durante la juntada.',
      },
      {
        id: 'c7-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Dúo de aplausos',
        description:
          'Cuando alguien haga algo cotidiano (abrir una botella, traer hielo o acomodar sillas), Rol A arranca un aplauso corto y Rol B se suma en el acto.',
        roleATask: 'Iniciá 2 o 3 palmadas firmes apenas suceda la acción cotidiana.',
        roleBTask: 'Acompañá en el segundo exacto con expresión de aprobación total.',
        validationRule: 'Al menos otro invitado giró a mirar o se sumó al aplauso.',
      },
      {
        id: 'c7-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'El título trucho',
        description:
          'Se presentan entre sí en medio de una charla como expertos indiscutidos en una disciplina absurdamente trivial sin reírse.',
        roleATask: 'Atribuile a tu compañero un talento disparatado con absoluta seriedad.',
        roleBTask: 'Asentí humilde sin desmentirlo y devolvéle el cumplido con otro talento igual de absurdo.',
        validationRule: 'Ambos sostuvieron la presentación seria frente a testigos antes de revelarlo.',
      },
    ],
  },
  {
    id: 8,
    teaserTitle: 'Cero pistas',
    name: 'Los del Misterio Simultáneo',
    intro: 'Miradas breves, salidas sincronizadas y una formalidad inexplicable que descoloca a toda la sobremesa.',
    missions: [
      {
        id: 'c8-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Alerta de bolsillo',
        description:
          'Rol A mira su celular serio y lo guarda; en los siguientes 30 segundos Rol B hace lo mismo y ambos se miran apenas 1 segundo en silencio.',
        roleATask: 'Revisá tu pantalla con gesto serio y bloqueá el teléfono.',
        roleBTask: 'Hacé exactamente el mismo gesto poco después y sostené la micro-mirada.',
        validationRule: 'Repitieron el intercambio silencioso sin dar explicaciones.',
      },
      {
        id: 'c8-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Regreso escalonado',
        description:
          'Salen hacia ambientes distintos (cocina, patio, living) y regresan a la mesa casi al mismo tiempo con menos de 15 segundos de diferencia.',
        roleATask: 'Levantate hacia un ambiente y coordiná tu vuelta por intuición o reloj.',
        roleBTask: 'Dirigite hacia otro sector y volvé casi pegado a tu compañero.',
        validationRule: 'Completaron el reingreso sincronizado sin revelar el plan.',
      },
      {
        id: 'c8-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Desconocidos educados',
        description:
          'Durante 5 minutos seguidos se tratan entre sí de "usted" y con máxima cortesía formal frente a la mesa, aunque se conozcan de toda la vida.',
        roleATask: 'Arrancá dirigiéndote a tu compañero con un formalísimo "disculpe" o "si me permite".',
        roleBTask: 'Seguile el juego hablando siempre de "usted" sin reírte ni una vez.',
        validationRule: 'Sostuvieron los 5 minutos de protocolo absoluto frente a la familia.',
      },
    ],
  },
];

export function getDuoProfileById(id: number): DuoProfileData | undefined {
  return MAZO_C_PROFILES.find((p) => p.id === id);
}
