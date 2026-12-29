import type { ProfileCardData } from './mazoA';

export const MAZO_B_PROFILES: ProfileCardData[] = [
  {
    id: 1,
    teaserTitle: 'Un toque de roble',
    name: 'El Sommelier de Sobremesa',
    intro: 'Hablás de la sidra, el hielo y la picada como si dirigieras una cata de lujo en un salón de época.',
    missions: [
      {
        id: 'b1-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Efímero',
        word: 'Efímero',
        definition: 'Que dura muy poco tiempo o pasa en un instante.',
        description:
          'Meté la palabra "efímero" con total naturalidad en una charla de la cena (ej. refiriéndote al hielo, a la espuma, a una racha buena o a la bandeja de picada).',
        tip: 'Usala al pasar mientras mirás tu vaso: "Qué efímera dura la espuma en este calor".',
        validationRule:
          'Al menos una persona de la mesa te escuchó usar "efímero/a" en una frase coherente sin aclarar que era misión.',
      },
      {
        id: 'b1-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Suntuoso',
        word: 'Suntuoso',
        definition: 'Excesivamente lujoso, espléndido o cargado de detalle.',
        description:
          'Usá "suntuoso" (o "suntuosa") para describir algo completamente cotidiano de la mesa, como el pan dulce, la ensalada rusa o el sillón.',
        tip: 'Tirala sin sobreactuar, como un elogio genuino: "Quedó bastante suntuosa la fuente hoy".',
        validationRule:
          'Se escuchó en una frase real frente a la mesa sin que te descubran en el acto.',
      },
      {
        id: 'b1-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Inefable',
        word: 'Inefable',
        definition: 'Tan intenso, raro o especial que no se puede explicar con palabras.',
        description:
          'Colá la palabra "inefable" en plena conversación, idealmente hablando de un sabor, una anécdota del año o el clima de la noche.',
        tip: 'Hacé una micro-pausa pensativa antes de decirla para que suene totalmente espontánea: "Tiene algo medio inefable este momento".',
        validationRule:
          'Usada con sentido correcto ante al menos un testigo, sin deletrearla ni leer el celular.',
      },
      {
        id: 'b1-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Acre',
        word: 'Acre',
        definition: 'Áspero, picante o penetrante al gusto o al olfato.',
        description:
          'Introducí "acre" hablando de una bebida, una salsa, un queso, el humo de la parrilla o el aroma de algún condimento.',
        tip: 'Queda impecable probando un bocado o sintiendo el viento del patio: "Llegó un olorcito apenas acre".',
        validationRule:
          'Incluida de forma natural en una charla frente a al menos un testigo.',
      },
      {
        id: 'b1-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Petricor',
        word: 'Petricor',
        definition: 'El olor característico que produce la lluvia al caer sobre tierra seca.',
        description:
          'Lográ meter "petricor" en una conversación sobre el verano, el patio, una tormenta cercana o una anécdota de vacaciones.',
        tip: 'Si alguien menciona la lluvia o la humedad, es tu pase de gol: "Me encanta ese petricor que queda después".',
        validationRule:
          'Pronunciada correctamente en una frase real sin explicarla como trivia.',
      },
    ],
  },
  {
    id: 2,
    teaserTitle: 'Dudo, luego ceno',
    name: 'El Filósofo del Vitel Toné',
    intro: 'Transformás cualquier charla sobre postres o vacaciones en un seminario profundo sin que nadie lo pida.',
    missions: [
      {
        id: 'b2-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Paradoja',
        word: 'Paradoja',
        definition: 'Idea o situación que parece contradecirse a sí misma pero encierra una verdad.',
        description:
          'Usá "paradoja" hablando de algo simple de las fiestas (ej. comer comida de invierno con calor, querer brindar y tener sueño, o limpiar antes de que vengan todos).',
        tip: 'Decila con sonrisa tranquila: "Es una linda paradoja festejar con 35 grados y turrón".',
        validationRule:
          'Al menos una persona oyó la palabra integrada en una oración normal.',
      },
      {
        id: 'b2-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Epílogo',
        word: 'Epílogo',
        definition: 'Parte final o cierre que remata una historia o una etapa.',
        description:
          'Meté "epílogo" al hablar de diciembre, del último tramo de la cena, de una serie o de un viaje que terminó.',
        tip: 'Sirve perfecto antes del postre: "Ya estamos llegando al epílogo de la noche".',
        validationRule:
          'Usada de manera coherente en conversación real frente a testigos.',
      },
      {
        id: 'b2-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Ataraxia',
        word: 'Ataraxia',
        definition: 'Estado de calma absoluta y serenidad donde nada logra perturbarte.',
        description:
          'Introducí "ataraxia" cuando alguien hable de estrés, del año corrido, de descansar en enero o de no calentarse por nada.',
        tip: 'Levantá un poco tu vaso relajado: "Mi único objetivo para enero es la ataraxia total".',
        validationRule:
          'Pronunciada en una frase con sentido ante testigos sin leerla en voz alta como reto.',
      },
      {
        id: 'b2-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Aporía',
        word: 'Aporía',
        definition: 'Situación sin salida clara o duda lógica que no tiene solución fácil.',
        description:
          'Usá "aporía" ante un dilema trivial de la familia (elegir música, definir quién lava, dividir el último trozo o armar un plan).',
        tip: 'Tirala con aire reflexivo: "Me parece que entramos en una aporía con el tema del postre".',
        validationRule:
          'Al menos un testigo escuchó "aporía" bien empleada en una conversación.',
      },
      {
        id: 'b2-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Solipsismo',
        word: 'Solipsismo',
        definition: 'Creencia exagerada de que solo existe la propia mente o de que todo gira alrededor de uno.',
        description:
          'Incluí "solipsismo" en una charla sobre redes sociales, anécdotas de alguien distraído o un personaje de serie.',
        tip: 'Funciona como comentario pícaro al pasar: "Nivel máximo de solipsismo lo suyo".',
        validationRule:
          'Dicha correctamente dentro de una conversación real sin delatar tu carta.',
      },
    ],
  },
  {
    id: 3,
    teaserTitle: 'En mis tiempos',
    name: 'La Abuela Enciclopédica',
    intro: 'Tenés un diccionario antiguo en la cabeza y lo soltás en pleno chisme familiar con toda naturalidad.',
    missions: [
      {
        id: 'b3-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Antaño',
        word: 'Antaño',
        definition: 'En tiempos pasados o hace muchos años.',
        description:
          'Meté "antaño" al recordar cualquier costumbre vieja, un verano anterior o cómo eran las fiestas antes.',
        tip: 'Entra facilísimo al comparar precios, música o calor: "Antaño esto se arreglaba más rápido".',
        validationRule:
          'Escuchada por al menos un familiar dentro de una frase natural.',
      },
      {
        id: 'b3-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Perogrullada',
        word: 'Perogrullada',
        definition: 'Verdad tan obvia y evidente que resulta innecesario decirla.',
        description:
          'Usá "perogrullada" cuando alguien diga algo súper obvio (como "qué calor hace", "mañana es feriado" o "ya termina el año").',
        tip: 'Decilo riéndote bajito para que no suene pesado: "Ya sé que suena a perogrullada, pero...".',
        validationRule:
          'Usada con buen timing en una charla real sin aclarar que tenías una misión.',
      },
      {
        id: 'b3-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Alfeñique',
        word: 'Alfeñique',
        definition: 'Persona muy delicada, frágil o excesivamente sensible ante cualquier molestia.',
        description:
          'Colá "alfeñique" hablando en broma de alguien que se queja del calor, de una mosca o de que pesa la silla.',
        tip: 'Tirala con cariño y media sonrisa: "Mirá que no te me pongas alfeñique con dos grados más".',
        validationRule:
          'Incluida claramente en una charla con al menos un testigo.',
      },
      {
        id: 'b3-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Zascandil',
        word: 'Zascandil',
        definition: 'Persona inquieta, traviesa o que va de un lado a otro metiendo baza sin parar.',
        description:
          'Usá "zascandil" para describir en chiste a un sobrino, a una mascota o a un amigo que no se queda quieto nunca.',
        tip: 'Suena tan pintoresca que la gente suele reírse pensando que la sacaste de un refrán viejo.',
        validationRule:
          'Al menos una persona confirmó haber oído "zascandil" en contexto.',
      },
      {
        id: 'b3-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Gazmoñería',
        word: 'Gazmoñería',
        definition: 'Exceso de pudor, fingida mojigatería o escrúpulo exagerado.',
        description:
          'Incluí "gazmoñería" al opinar sobre una crítica ridícula, alguien que se hace el correcto o una exageración social.',
        tip: 'Queda impecable en tono cómplice: "Dejemos la gazmoñería de lado que es Año Nuevo".',
        validationRule:
          'Pronunciada con fluidez en una charla frente a testigos.',
      },
    ],
  },
  {
    id: 4,
    teaserTitle: 'Se abre la sesión',
    name: 'El Ministro del Brindis',
    intro: 'Cualquier decisión entre empanadas o helado parece un debate oficial en el recinto.',
    missions: [
      {
        id: 'b4-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Consenso',
        word: 'Consenso',
        definition: 'Acuerdo general al que llega un grupo tras escuchar distintas posturas.',
        description:
          'Meté "consenso" cuando la mesa decida qué comer, qué música poner, dónde sentarse o a qué hora brindar.',
        tip: 'Asegurate de decirla tranquilo mientras servís: "Hay que buscar consenso con la lista de música".',
        validationRule:
          'Escuchada por al menos una persona en un contexto natural de decisión.',
      },
      {
        id: 'b4-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Prórroga',
        word: 'Prórroga',
        definition: 'Extensión extra de un plazo antes de que algo termine.',
        description:
          'Usá "prórroga" hablando del año que termina, de una fecha límite, de las vacaciones o de extender la sobremesa.',
        tip: 'Perfecta cuando ya se acerca la medianoche: "Si por mí fuera pido una prórroga de diciembre".',
        validationRule:
          'Usada correctamente frente a al menos un testigo.',
      },
      {
        id: 'b4-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Prerrogativa',
        word: 'Prerrogativa',
        definition: 'Privilegio o ventaja exclusiva que tiene alguien por su rol o condición.',
        description:
          'Colá "prerrogativa" al hablar del dueño de casa, del asador, del cumpleañero o de quién elige el próximo tema.',
        tip: 'Decila con humor seco: "El que hace el asado tiene la prerrogativa de elegir el primer corte".',
        validationRule:
          'Al menos un testigo oyó la palabra usada de forma coherente.',
      },
      {
        id: 'b4-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Plétora',
        word: 'Plétora',
        definition: 'Gran abundancia o exceso de algo.',
        description:
          'Usá "plétora" refiriéndote a la cantidad de comida, mensajes en el grupo, opciones de postre o anécdotas.',
        tip: 'Un toque natural mientras señalás la mesa: "Tenemos una plétora de dulces esta noche".',
        validationRule:
          'Incluida en una frase real sin aclarar que es un desafío.',
      },
      {
        id: 'b4-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Panegírico',
        word: 'Panegírico',
        definition: 'Discurso o elogio muy exagerado dedicado a alabar a alguien.',
        description:
          'Introducí "panegírico" cuando alguien halague muchísimo a un familiar, a una comida o a un equipo de fútbol.',
        tip: 'Tirala con media sonrisa después de un elogio largo: "Le mandaste un panegírico completo".',
        validationRule:
          'Usada con precisión en una conversación audible ante la mesa.',
      },
    ],
  },
  {
    id: 5,
    teaserTitle: 'Qué cielo extraño',
    name: 'El Poeta del Balcón',
    intro: 'Mirás el ventilador, el cielo y las servilletas como si te inspiraran un soneto inesperado.',
    missions: [
      {
        id: 'b5-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Etéreo',
        word: 'Etéreo',
        definition: 'Muy ligero, sutil, casi irreal o difícil de aferrar.',
        description:
          'Meté "etéreo" (o "etérea") describiendo una música suave, un postre liviano, un olor o una idea medio volada.',
        tip: 'Perfecta para una sobremesa tranquila: "Salió súper etérea esta espuma".',
        validationRule:
          'Oída en una oración natural por al menos un participante.',
      },
      {
        id: 'b5-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Alborada',
        word: 'Alborada',
        definition: 'Primera luz del alba o momento en que empieza a amanecer.',
        description:
          'Usá "alborada" hablando de quedarse despiertos hasta tarde, de viajar de madrugada o de madrugar el 1.º.',
        tip: 'Sirve en cualquier comentario de sobremesa: "A este ritmo nos agarra la alborada charlando".',
        validationRule:
          'Integrada sin forzar en una charla de la noche.',
      },
      {
        id: 'b5-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Inmarcesible',
        word: 'Inmarcesible',
        definition: 'Que nunca se marchita, pierde brillo ni deja de estar vigente.',
        description:
          'Meté "inmarcesible" hablando de una receta clásica de la familia, un hit de fiesta o un chiste repetido todos los años.',
        tip: 'Elegí un clásico indiscutido de Año Nuevo: "Esa canción es inmarcesible, suena siempre".',
        validationRule:
          'Pronunciada con seguridad y sentido correcto frente a testigos.',
      },
      {
        id: 'b5-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Crepuscular',
        word: 'Crepuscular',
        definition: 'Perteneciente al atardecer, con luz baja y tono melancólico.',
        description:
          'Usá "crepuscular" al comentar la luz del patio, una lámpara media apagada o el clima antes de cenar.',
        tip: 'Mirás las luces bajas del ambiente y tirás al pasar: "Qué linda quedó la luz crepuscular".',
        validationRule:
          'Escuchada por al menos un testigo en una frase coherente.',
      },
      {
        id: 'b5-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Níveo',
        word: 'Níveo',
        definition: 'De color blanco muy puro o semejante a la nieve.',
        description:
          'Introducí "níveo" (o "nívea") describiendo el mantel, un merengue, el helado, la ropa blanca de Año Nuevo o la espuma.',
        tip: 'Año Nuevo tiene blanco por todos lados: "Está impecablemente nívea esa camisa".',
        validationRule:
          'Usada correctamente en conversación real sin delatar la carta.',
      },
    ],
  },
  {
    id: 6,
    teaserTitle: 'Sin apelación',
    name: 'El Juez de la Picada',
    intro: 'Tratás el último sándwich y las excusas de la familia como expedientes serios.',
    missions: [
      {
        id: 'b6-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Impune',
        word: 'Impune',
        definition: 'Que queda sin castigo ni consecuencia a pesar de haber cometido una falta.',
        description:
          'Usá "impune" en broma cuando alguien robe una aceituna, repita postre antes de tiempo o no ayude a levantar.',
        tip: 'Risa asegurada en modo chiste: "Mirá cómo se comió la última porción y quedó impune".',
        validationRule:
          'Al menos una persona oyó la palabra dentro de una frase con sentido.',
      },
      {
        id: 'b6-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Irrefutable',
        word: 'Irrefutable',
        definition: 'Tan claro y demostrado que no se puede discutir ni contradecir.',
        description:
          'Colá "irrefutable" defendiendo una opinión trivial (mejor gusto de helado, mejor plato de la mesa o mejor mes del año).',
        tip: 'Poné cara tranquila de certeza total: "Es un dato irrefutable que el pan dulce sin frutas gana".',
        validationRule:
          'Oída en conversación real sin señalarla como reto.',
      },
      {
        id: 'b6-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Alevosía',
        word: 'Alevosía',
        definition: 'Actuar sobre seguro y con ventaja para asegurar el resultado sin riesgo.',
        description:
          'Meté "alevosía" cuando alguien se siente cerca de la comida, agarre la mejor silla o juegue con ventaja.',
        tip: 'Queda brillante si te reís leve: "Se sentó al lado del hielo con total alevosía".',
        validationRule:
          'Usada correctamente frente a al menos un testigo.',
      },
      {
        id: 'b6-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Presunción',
        word: 'Presunción',
        definition: 'Suposición basada en indicios o sospechas, todavía sin confirmar.',
        description:
          'Usá "presunción" cuando hablen de si va a llover, de quién llega tarde o de qué postre trajeron.',
        tip: 'Muy fácil de colar: "Es solo una presunción mía, pero creo que faltan vasos".',
        validationRule:
          'Integrada naturalmente en una frase delante de testigos.',
      },
      {
        id: 'b6-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Contumaz',
        word: 'Contumaz',
        definition: 'Terco y obstinado que insiste en su error o postura sin ceder jamás.',
        description:
          'Colá "contumaz" para cargar con cariño a alguien muy cabeza dura con una costumbre o discusión clásica.',
        tip: 'Tirala sin exagerar: "Sos un defensor contumaz de esa receta, eh".',
        validationRule:
          'Pronunciada correctamente y entendida por contexto en una charla.',
      },
    ],
  },
  {
    id: 7,
    teaserTitle: 'Rama más, rama menos',
    name: 'El Botánico Accidental',
    intro: 'Encuentra frescura, raíces y metáforas de campo hasta en el mantel de plástico.',
    missions: [
      {
        id: 'b7-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Perenne',
        word: 'Perenne',
        definition: 'Que dura mucho tiempo o se mantiene igual durante todo el año.',
        description:
          'Usá "perenne" hablando de una costumbre, una amistad, un cansancio o un tema que vuelve siempre.',
        tip: 'Ideal para charlas de fin de año: "La duda sobre dónde festejar es perenne".',
        validationRule:
          'Al menos un testigo escuchó "perenne" en una oración coherente.',
      },
      {
        id: 'b7-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Frondoso',
        word: 'Frondoso',
        definition: 'Abundante, espeso o muy lleno de hojas y volumen.',
        description:
          'Meté "frondoso" (o "frondosa") para hablar del patio, un árbol, una ensalada, un peinado o hasta una lista de gastos.',
        tip: 'Sirve en broma frente a la mesa: "Está bastante frondosa la ensalada este año".',
        validationRule:
          'Incluida con naturalidad durante la reunión.',
      },
      {
        id: 'b7-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Ubérrimo',
        word: 'Ubérrimo',
        definition: 'Extremadamente fértil, abundante o generoso.',
        description:
          'Usá "ubérrimo" (o "ubérrima") deseando buen año, hablando de una cosecha o elogiando una cena repleta.',
        tip: 'En un deseo de brindis entra impecable: "Que se venga un año ubérrimo para todos".',
        validationRule:
          'Usada claramente en una frase frente a testigos.',
      },
      {
        id: 'b7-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Arbóreo',
        word: 'Arbóreo',
        definition: 'Propio de los árboles o parecido a su forma.',
        description:
          'Meté "arbóreo" si alguien habla del jardín, del arbolito de Navidad, de un parque o del brócoli en una charla.',
        tip: 'Tirala sin mirar demasiado: "Tiene un aire medio arbóreo ese adorno".',
        validationRule:
          'Pronunciada en conversación real ante al menos una persona.',
      },
      {
        id: 'b7-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Vernal',
        word: 'Vernal',
        definition: 'Relativo a la primavera o con aire fresco de estación florida.',
        description:
          'Incluí "vernal" comentando el clima, las vacaciones, un perfume o un vestido estampado.',
        tip: 'Fingí hablar del tiempo: "Igual hoy la noche arrancó casi vernal, nada de calor pesado".',
        validationRule:
          'Oída y validada en una oración natural sin explicar que era misión.',
      },
    ],
  },
  {
    id: 8,
    teaserTitle: 'Falta apenas algo',
    name: 'El Alquimista de Cocina',
    intro: 'Hablás de mezclar soda con hielo como si estuvieras descubriendo el secreto del universo.',
    missions: [
      {
        id: 'b8-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Efervescente',
        word: 'Efervescente',
        definition: 'Que libera burbujas con energía; también se dice de un ánimo muy vibrante.',
        description:
          'Usá "efervescente" refiriéndote a una bebida con gas, al clima de la fiesta o a alguien muy acelerado.',
        tip: 'Sirve en cualquier trago: "Me encanta que quede bien efervescente".',
        validationRule:
          'Escuchada por al menos un testigo en contexto natural.',
      },
      {
        id: 'b8-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Alquimia',
        word: 'Alquimia',
        definition: 'Transformación casi mágica de elementos comunes en algo extraordinario.',
        description:
          'Meté "alquimia" al elogiar una salsa, un trago armado en la casa o cómo se combina una receta.',
        tip: 'Ideal para el cocinero de turno: "Qué buena alquimia lograron con esa salsa".',
        validationRule:
          'Incluida de forma fluida en una charla real.',
      },
      {
        id: 'b8-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Quintaesencia',
        word: 'Quintaesencia',
        definition: 'Lo más puro, perfecto y representativo de algo.',
        description:
          'Colá "quintaesencia" señalando algo que resume las fiestas o a la familia (el ventilador, la sobremesa, un plato).',
        tip: 'Decila con sonrisa segura: "El tupper que sobra al otro día es la quintaesencia de Año Nuevo".',
        validationRule:
          'Dicha correctamente en conversación real frente a testigos.',
      },
      {
        id: 'b8-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Sublimar',
        word: 'Sublimar',
        definition: 'Elevar algo común a un plano mucho más fino, bello o intenso.',
        description:
          'Usá "sublimar" al hablar de un toque extra en la comida, una canción que mejora el clima o transformar un día malo.',
        tip: 'Un toque sutil en la mesa: "Ese poquito de limón termina de sublimar el plato".',
        validationRule:
          'Integrada en una oración coherente sin revelar la consigna.',
      },
      {
        id: 'b8-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Panacea',
        word: 'Panacea',
        definition: 'Remedio milagroso que supuestamente soluciona todos los males.',
        description:
          'Meté "panacea" cuando alguien recomiende un té, una siesta, agua fría, vacaciones o una solución mágica.',
        tip: 'Genial con tono juguetón: "Para vos un buen mate es la panacea universal".',
        validationRule:
          'Escuchada por al menos un testigo en una charla auténtica.',
      },
    ],
  },
  {
    id: 9,
    teaserTitle: 'Haceme caso, che',
    name: 'El Narrador de Época',
    intro: 'Relatás haber conseguido hielo en la esquina como si hubiera sido una gesta medieval.',
    missions: [
      {
        id: 'b9-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Hazaña',
        word: 'Hazaña',
        definition: 'Acción destacada que requiere gran esfuerzo, coraje o ingenio.',
        description:
          'Usá "hazaña" exagerando un logro cotidiano: llegar temprano, conseguir estacionamiento, terminar el año o cortar el asado.',
        tip: 'Encaja en cualquier anécdota del año: "Conseguir hielo hoy fue toda una hazaña".',
        validationRule:
          'Oída en conversación normal por al menos una persona.',
      },
      {
        id: 'b9-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Ocaso',
        word: 'Ocaso',
        definition: 'Momento en que cae el sol, o etapa final de algo que se apaga.',
        description:
          'Meté "ocaso" hablando del fin del año, de un verano pasado, de una banda o de cuando cae la tarde.',
        tip: 'Funciona sin ser cursi: "Ya se siente el ocaso de diciembre en la calle".',
        validationRule:
          'Usada naturalmente frente a testigos durante la cena.',
      },
      {
        id: 'b9-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Infausto',
        word: 'Infausto',
        definition: 'Desgraciado, lamentable o que trae mala suerte.',
        description:
          'Colá "infausto" recordando un percance chico (un partido perdido, que se cortó la luz o se quemó una tanda).',
        tip: 'Queda épico en tono liviano: "Mejor olvidemos aquel infausto episodio de la parrilla".',
        validationRule:
          'Pronunciada con fluidez en una frase coherente ante testigos.',
      },
      {
        id: 'b9-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Dádiva',
        word: 'Dádiva',
        definition: 'Regalo, obsequio o gesto generoso que se entrega sin pedir nada a cambio.',
        description:
          'Usá "dádiva" cuando alguien convide algo, haga un regalo o te pase el último trozo de comida.',
        tip: 'Decila con sonrisa agradecida: "Acepto esta dádiva con mucho respeto".',
        validationRule:
          'Al menos un testigo oyó la palabra bien aplicada.',
      },
      {
        id: 'b9-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Adalid',
        word: 'Adalid',
        definition: 'Defensor incansable o guía principal de una causa o grupo.',
        description:
          'Meté "adalid" hablando de alguien que siempre defiende una postura, un club, una comida o una tradición familiar.',
        tip: 'Excelente para elogiar a un pariente: "Vos sos el adalid oficial de la sobremesa".',
        validationRule:
          'Incluida de manera natural en una charla frente a testigos.',
      },
    ],
  },
  {
    id: 10,
    teaserTitle: 'Todos tienen razón',
    name: 'El Diplomático de Mesa',
    intro: 'Desactivás cualquier debate familiar usando palabras dignas de una cumbre internacional.',
    missions: [
      {
        id: 'b10-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Tregua',
        word: 'Tregua',
        definition: 'Pausa temporal en una discusión, pelea o esfuerzo intenso.',
        description:
          'Usá "tregua" hablando del calor, de una dieta, de las discusiones de fútbol o de los mosquitos.',
        tip: 'Súper natural al sentarse al fresco: "Por suerte el viento nos dio una tregua".',
        validationRule:
          'Oída claramente por al menos un familiar.',
      },
      {
        id: 'b10-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Ecuánime',
        word: 'Ecuánime',
        definition: 'Que mantiene la calma y la imparcialidad sin dejarse llevar por favoritismos.',
        description:
          'Colá "ecuánime" cuando se juzgue un empate, una receta, una discusión o quién repartió mejor las porciones.',
        tip: 'Perfecta sirviendo algo: "Traté de ser ecuánime con los cortes hoy".',
        validationRule:
          'Usada correctamente en conversación sin aclarar la misión.',
      },
      {
        id: 'b10-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Plácet',
        word: 'Plácet',
        definition: 'Aprobación formal o visto bueno que se concede a una persona o propuesta.',
        description:
          'Meté "plácet" pidiendo o celebrando que el grupo apruebe algo (una canción, un cambio de silla o abrir el postre).',
        tip: 'Hacé el gesto tranquilo de preguntar antes de abrir una botella: "Si tengo su plácet, abro esta".',
        validationRule:
          'Al menos un testigo escuchó "plácet" en contexto real.',
      },
      {
        id: 'b10-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Hegemonía',
        word: 'Hegemonía',
        definition: 'Dominio absoluto de una persona, idea o cosa sobre las demás.',
        description:
          'Usá "hegemonía" hablando de una receta que siempre gana, un género musical en la fiesta o un club de fútbol.',
        tip: 'Muy divertida sobre la mesa: "Acá el vitel toné tiene hegemonía indiscutida".',
        validationRule:
          'Pronunciada de forma fluida ante al menos un testigo.',
      },
      {
        id: 'b10-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Anuencia',
        word: 'Anuencia',
        definition: 'Consentimiento o permiso amable para que algo ocurra.',
        description:
          'Incluí "anuencia" antes de cambiar de lugar algo, sacar una foto, servir más bebida o poner una canción.',
        tip: 'Decila suave y con naturalidad: "Con la anuencia de la mesa, bajo un poquito el volumen".',
        validationRule:
          'Integrada en una oración coherente frente a testigos.',
      },
    ],
  },
  {
    id: 11,
    teaserTitle: 'Buscá en el diccionario',
    name: 'El Cazador de Rarezas',
    intro: 'Coleccionás palabras hermosas y raras como figuritas imposibles y las soltás como si nada.',
    missions: [
      {
        id: 'b11-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Inédito',
        word: 'Inédito',
        definition: 'Algo completamente nuevo, que nunca había pasado o no se había mostrado antes.',
        description:
          'Meté "inédito" (o "inédita") ante cualquier detalle nuevo de la noche: una comida, una foto, un horario o una visita.',
        tip: 'Muy fácil de encajar: "Esto es inédito, arrancamos a cenar a horario".',
        validationRule:
          'Escuchada en una frase cotidiana por al menos una persona.',
      },
      {
        id: 'b11-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Serendipia',
        word: 'Serendipia',
        definition: 'Hallazgo valioso o golpe de suerte que ocurre por pura casualidad.',
        description:
          'Usá "serendipia" contando cómo encontraste algo perdido, una oferta, un lugar lindo o un buen recuerdo del año.',
        tip: 'Queda divina al recordar algo bueno: "Fue pura serendipia cruzarnos ese día".',
        validationRule:
          'Usada con precisión en una charla real sin delatar el juego.',
      },
      {
        id: 'b11-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Limerencia',
        word: 'Limerencia',
        definition: 'Estado de fascinación o encaprichamiento muy intenso hacia alguien.',
        description:
          'Colá "limerencia" en broma hablando de una pareja de película, un amor platónico o la obsesión por una comida/serie.',
        tip: 'Úsala riendo al pasar: "Lo tuyo con ese postre ya pasa a ser limerencia".',
        validationRule:
          'Pronunciada correctamente frente a al menos un testigo.',
      },
      {
        id: 'b11-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Arrebol',
        word: 'Arrebol',
        definition: 'Color rojizo o dorado que toman las nubes al amanecer o atardecer.',
        description:
          'Meté "arrebol" recordando una foto del cielo, las vacaciones o el color de la tarde de hoy.',
        tip: 'Si alguien muestra una foto de viaje o paisaje: "Mirá el arrebol que se armó atrás".',
        validationRule:
          'Oída y aplicada en una frase coherente ante testigos.',
      },
      {
        id: 'b11-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Bonhomía',
        word: 'Bonhomía',
        definition: 'Sencillez, bondad genuina y buen humor natural de una persona.',
        description:
          'Introducí "bonhomía" al elogiar sinceramente a alguien de la familia, a un vecino o a un compañero de trabajo.',
        tip: 'Es una palabra lindísima para brindar: "Si algo sobra en esta mesa es bonhomía".',
        validationRule:
          'Integrada naturalmente en una conversación real.',
      },
    ],
  },
  {
    id: 12,
    teaserTitle: 'Podría ser mejor',
    name: 'El Crítico Exquisito',
    intro: 'Evaluás playlists, chistes y decoración con un filtro cultural exageradamente fino.',
    missions: [
      {
        id: 'b12-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Sobrio',
        word: 'Sobrio',
        definition: 'Sencillo, elegante y sin excesos; también quien no tomó alcohol.',
        description:
          'Usá "sobrio" (o "sobria") describiendo una ropa, una decoración, una canción o un brindis tranquilo.',
        tip: 'Perfecta para comentar un outfit de Año Nuevo: "Qué look sobrio te mandaste hoy".',
        validationRule:
          'Al menos un testigo escuchó "sobrio/a" en contexto natural.',
      },
      {
        id: 'b12-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Anodino',
        word: 'Anodino',
        definition: 'Sin gracia, insípido o tan común que no provoca ninguna emoción.',
        description:
          'Meté "anodino" (o "anodina") opinando de una película aburrida, una canción floja o una bebida sin sabor.',
        tip: 'Queda genial hablando de algo neutro: "Me pareció un poco anodino ese tema, pasemos al próximo".',
        validationRule:
          'Usada con naturalidad sin explicar que tenías una misión.',
      },
      {
        id: 'b12-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Rimbombante',
        word: 'Rimbombante',
        definition: 'Muy llamativo, pomposo o exageradamente adornado.',
        description:
          'Colá "rimbombante" cuando alguien cuente un nombre largo, una anécdota agrandada o muestre algo muy llamativo.',
        tip: 'Bromeá liviano: "Qué título rimbombante le pusieron a eso".',
        validationRule:
          'Escuchada claramente en una oración coherente.',
      },
      {
        id: 'b12-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Pueril',
        word: 'Pueril',
        definition: 'Propio de niños, demasiado inocente o inmaduro.',
        description:
          'Usá "pueril" al comentar una pelea boba, una excusa graciosa o una competencia absurda en la mesa.',
        tip: 'Suena graciosísima para minimizar algo: "Qué discusión tan pueril armamos por el hielo".',
        validationRule:
          'Incluida frente a al menos un testigo sin delatar tu carta.',
      },
      {
        id: 'b12-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Pedante',
        word: 'Pedante',
        definition: 'Que presume demasiado de sabio o quiere sonar culto todo el tiempo.',
        description:
          'Ironizá metiendo "pedante" justo después de un comentario exageradamente culto o una corrección minúscula.',
        tip: 'Decilo mirando hacia otro lado en chiste: "Perdón si sueno medio pedante, pero...".',
        validationRule:
          'Usada dentro de una charla real con sentido exacto.',
      },
    ],
  },
  {
    id: 13,
    teaserTitle: 'Estaba escrito',
    name: 'El Astrólogo del Hielo',
    intro: 'Interpretar el futuro a partir del vaso vacío o de la cantidad de almendras es tu especialidad.',
    missions: [
      {
        id: 'b13-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Presagio',
        word: 'Presagio',
        definition: 'Señal que parece anunciar algo bueno o malo que está por suceder.',
        description:
          'Usá "presagio" cuando pase una pavada justo antes de medianoche (cae un corcho, se enciende una luz, llega alguien).',
        tip: 'Tirala sonriendo: "Ojalá sea un buen presagio para el año que arranca".',
        validationRule:
          'Al menos una persona oyó "presagio" en una frase coherente.',
      },
      {
        id: 'b13-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Epifanía',
        word: 'Epifanía',
        definition: 'Momento súbito en que entendés algo importante con absoluta claridad.',
        description:
          'Meté "epifanía" cuando caigas en una idea simple (olvidaste algo, resolviste un dilema o descubriste un buen gusto).',
        tip: 'Ideal para un momento relajado: "Recién tuve una epifanía con lo que quiero hacer en enero".',
        validationRule:
          'Integrada en una charla real sin explicar el desafío.',
      },
      {
        id: 'b13-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Ineluctable',
        word: 'Ineluctable',
        definition: 'Que es imposible evitar, esquivar o detener.',
        description:
          'Colá "ineluctable" hablando del calor de enero, de volver a la rutina, de engordar un poco o de que ya llega medianoche.',
        tip: 'Decila con resignación cómica: "El lunes de vuelta al trabajo es ineluctable".',
        validationRule:
          'Pronunciada con seguridad frente a testigos.',
      },
      {
        id: 'b13-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Azaroso',
        word: 'Azaroso',
        definition: 'Sujeto a la suerte, lleno de imprevistos o bastante arriesgado.',
        description:
          'Usá "azaroso" (o "azarosa") recordando un viaje accidentado, un plan improvisado o un año lleno de giros.',
        tip: 'Entra sola hablando del año viejo: "Tuvimos un año bastante azaroso, pero acá estamos".',
        validationRule:
          'Al menos un testigo confirmó haberla escuchado en contexto.',
      },
      {
        id: 'b13-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Auspicio',
        word: 'Auspicio',
        definition: 'Señal favorable de buen pronóstico o respaldo para empezar algo.',
        description:
          'Incluí "auspicio" hablando de cómo arranca un proyecto, una pareja o el próximo año.',
        tip: 'Muy elegante en el brindis o antes de comer: "Arranca bajo buenos auspicios este año".',
        validationRule:
          'Usada correctamente en conversación real sin delatar la misión.',
      },
    ],
  },
  {
    id: 14,
    teaserTitle: 'Estructuralmente sólido',
    name: 'El Arquitecto del Caos',
    intro: 'Mirás las sillas cruzadas y el caos de la cocina con mente de diseñador obsesivo.',
    missions: [
      {
        id: 'b14-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Vestigio',
        word: 'Vestigio',
        definition: 'Resto mínimo o huella que queda de algo que existió antes.',
        description:
          'Usá "vestigio" mirando una bandeja casi vacía, los restos de confeti o lo que queda de un plato muy exitoso.',
        tip: 'Funciona perfecto al pasar por la picada: "No quedó ni un vestigio de los sanguchitos".',
        validationRule:
          'Escuchada por al menos un familiar en contexto natural.',
      },
      {
        id: 'b14-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Disonancia',
        word: 'Disonancia',
        definition: 'Falta de armonía entre sonidos, ideas o elementos que no terminan de encajar.',
        description:
          'Meté "disonancia" cuando alguien mezcle comidas raras, dos canciones juntas o dos opiniones opuestas.',
        tip: 'Tirala tranquila: "Hay una leve disonancia entre el villancico y este calor".',
        validationRule:
          'Usada con buen sentido en conversación real.',
      },
      {
        id: 'b14-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Palimpsesto',
        word: 'Palimpsesto',
        definition: 'Algo escrito o armado varias veces encima de capas anteriores que todavía se notan.',
        description:
          'Colá "palimpsesto" hablando de un cuaderno viejo, una pared repintada, un plan muy cambiado o un grupo de WhatsApp interminable.',
        tip: 'Divertidísima para el grupo familiar: "Ese chat terminó siendo un palimpsesto de mensajes".',
        validationRule:
          'Pronunciada con fluidez en una frase coherente ante testigos.',
      },
      {
        id: 'b14-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Laberíntico',
        word: 'Laberíntico',
        definition: 'Muy enredado, lleno de vueltas y difícil de seguir o entender.',
        description:
          'Usá "laberíntico" describiendo una anécdota larguísima, el tránsito de hoy, un trámite o el camino a un lugar.',
        tip: 'Bromeá con alguien que da muchas vueltas: "El final estuvo bueno, aunque el cuento fue laberíntico".',
        validationRule:
          'Oída y validada en conversación frente a testigos.',
      },
      {
        id: 'b14-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Entropía',
        word: 'Entropía',
        definition: 'Tendencia natural de las cosas ordenadas a volverse cada vez más desordenadas.',
        description:
          'Meté "entropía" mirando la mesa después de cenar, la cocina repleta o una valija recién abierta.',
        tip: 'Oro puro cuando todos levantan los platos: "Ganó la entropía en la cocina, ya no hay vuelta atrás".',
        validationRule:
          'Incluida con sentido exacto en una charla real.',
      },
    ],
  },
  {
    id: 15,
    teaserTitle: 'Esto ya pasó',
    name: 'El Historiador Tardío',
    intro: 'Archivás mentalmente cada sobremesa como si fueras a escribir la crónica del siglo.',
    missions: [
      {
        id: 'b15-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Crónica',
        word: 'Crónica',
        definition: 'Relato detallado de hechos reales contados en orden.',
        description:
          'Usá "crónica" al pedir o resumir una historia larga de la familia, un viaje o un partido.',
        tip: 'Natural en cualquier sobremesa: "Hace falta hacer la crónica completa de ese viaje".',
        validationRule:
          'Oída en una oración normal por al menos un participante.',
      },
      {
        id: 'b15-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Efeméride',
        word: 'Efeméride',
        definition: 'Aniversario o hecho importante que se recuerda en una fecha puntual.',
        description:
          'Meté "efeméride" hablando de un cumpleaños, del aniversario de un evento o del cierre del año.',
        tip: 'Entra impecable en broma: "Ya quedó como efeméride oficial el día que se olvidaron el hielo".',
        validationRule:
          'Usada correctamente sin delatar tu carta.',
      },
      {
        id: 'b15-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Anacronismo',
        word: 'Anacronismo',
        definition: 'Algo que está totalmente fuera de época o no encaja con el tiempo actual.',
        description:
          'Colá "anacronismo" señalando un objeto antiguo, una costumbre vieja, un casete o una frase pasada de moda.',
        tip: 'Muy graciosa hablando de tecnología: "Mandar un audio de 5 minutos ya es casi un anacronismo".',
        validationRule:
          'Pronunciada con seguridad frente a testigos.',
      },
      {
        id: 'b15-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Pretérito',
        word: 'Pretérito',
        definition: 'Que pertenece al pasado y ya quedó atrás.',
        description:
          'Usá "pretérito" al dejar atrás el año viejo, una etapa laboral o un drama que ya pasó.',
        tip: 'Brillante cerca de las doce: "Eso ya es historia pretérita, arranquemos de cero".',
        validationRule:
          'Escuchada en contexto natural por al menos un testigo.',
      },
      {
        id: 'b15-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Inmemorial',
        word: 'Inmemorial',
        definition: 'Tan antiguo que nadie recuerda exactamente cuándo empezó.',
        description:
          'Meté "inmemorial" hablando de una tradición familiar, un chiste viejo o un objeto que siempre estuvo en la casa.',
        tip: 'Queda redonda: "Esa fuente está en esta casa desde tiempo inmemorial".',
        validationRule:
          'Integrada en una charla real sin leerla como consigna.',
      },
    ],
  },
  {
    id: 16,
    teaserTitle: 'Con permiso, señora',
    name: 'El Galán Barroco',
    intro: 'Elegancia de novela antigua, suspiros discretos y cumplidos dignos de otro siglo.',
    missions: [
      {
        id: 'b16-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Idilio',
        word: 'Idilio',
        definition: 'Relación muy dulce, idealizada o armoniosa; también una situación encantadora.',
        description:
          'Usá "idilio" en broma hablando de una pareja simpática, de alguien enamorado de su comida o de un plan perfecto.',
        tip: 'Tirala sonriendo: "Mirá el idilio que tenés con el vitel toné".',
        validationRule:
          'Al menos un testigo oyó la palabra dentro de una frase con humor o sentido.',
      },
      {
        id: 'b16-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Lisonja',
        word: 'Lisonja',
        definition: 'Halago exagerado o cumplido que busca agradar o caer bien.',
        description:
          'Meté "lisonja" cuando alguien tire un piropo obvio para conseguir algo (más postre, un favor o ganar una charla).',
        tip: 'Funciona como respuesta simpática: "No te hagas el vivo con lisonjas, igual servite".',
        validationRule:
          'Usada naturalmente en una interacción de la mesa.',
      },
      {
        id: 'b16-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Veleidad',
        word: 'Veleidad',
        definition: 'Capricho pasajero, deseo cambiante o falta de constancia en una decisión.',
        description:
          'Colá "veleidad" hablando de alguien indeciso con un plan, la ropa de la fiesta o una dieta que duró dos horas.',
        tip: 'Decila suave en broma: "Tu dieta de diciembre fue apenas una veleidad".',
        validationRule:
          'Dicha correctamente y con sentido ante al menos un testigo.',
      },
      {
        id: 'b16-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Beldad',
        word: 'Beldad',
        definition: 'Gran belleza o persona extraordinariamente linda.',
        description:
          'Usá "beldad" de manera galante o irónica hablando de una persona, una torta impecable o un cuadro.',
        tip: 'Al ver la torta o el postre: "Mirá qué beldad nos prepararon hoy".',
        validationRule:
          'Al menos un testigo confirmó haberla escuchado en contexto.',
      },
      {
        id: 'b16-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Esplín',
        word: 'Esplín',
        definition: 'Sensación suave de melancolía, aburrimiento o nostalgia sin motivo claro.',
        description:
          'Introducí "esplín" al hablar del típico bajón del domingo, del final de una fiesta o de una tarde larga sin planes.',
        tip: 'Ideal para charlar de enero: "El domingo a la tarde siempre pega un poco el esplín".',
        validationRule:
          'Integrada en una charla real sin explicar su definición en el momento.',
      },
    ],
  },
  {
    id: 17,
    teaserTitle: 'No me cierra',
    name: 'El Escéptico de Sofá',
    intro: 'Detectás trucos retóricos, exageraciones y excusas flojas con calma quirúrgica.',
    missions: [
      {
        id: 'b17-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Ambiguo',
        word: 'Ambiguo',
        definition: 'Que puede entenderse de varias formas y no deja nada demasiado claro.',
        description:
          'Usá "ambiguo" (o "ambigua") cuando alguien responda sin jugársela ("veremos", "capaz", "después te digo").',
        tip: 'Súper natural al organizar algo: "Me diste una respuesta muy ambigua, decime sí o no".',
        validationRule:
          'Escuchada por al menos un participante en contexto natural.',
      },
      {
        id: 'b17-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Eufemismo',
        word: 'Eufemismo',
        definition: 'Manera suave o elegante de decir algo incómodo o directo.',
        description:
          'Meté "eufemismo" cuando alguien suavice una realidad (ej. decir "reorganizar" por ordenar el lío o "descansar" por dormirse).',
        tip: 'Excelente como réplica graciosa: "Usaste un gran eufemismo para decir que llegaste tarde".',
        validationRule:
          'Usada con buen timing sin delatar tu perfil.',
      },
      {
        id: 'b17-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Oxímoron',
        word: 'Oxímoron',
        definition: 'Combinación de dos palabras que significan justo lo opuesto (ej. "silencio ensordecedor").',
        description:
          'Colá "oxímoron" ante una contradicción graciosa ("calor fresco", "descanso estresante", "fiesta tranquila").',
        tip: 'Cuando alguien diga "descansamos un poco esta semana de fiestas": "Eso es un oxímoron".',
        validationRule:
          'Pronunciada correctamente y entendida en una frase real.',
      },
      {
        id: 'b17-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Falacia',
        word: 'Falacia',
        definition: 'Argumento falso o engañoso que a primera vista parece tener razón.',
        description:
          'Usá "falacia" cuando alguien tire una excusa clásica de Año Nuevo ("el lunes arranco", "yo no como tanto").',
        tip: 'Tirala riendo suave: "Esa excusa del lunes es una falacia histórica".',
        validationRule:
          'Oída en conversación real por al menos un testigo.',
      },
      {
        id: 'b17-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Sofisma',
        word: 'Sofisma',
        definition: 'Razonamiento armado con astucia para parecer lógico cuando en realidad es trampa.',
        description:
          'Meté "sofisma" para retrucar en broma una justificación demasiado rebuscada de un familiar.',
        tip: 'No te pongas serio: "Buen intento, pero eso es puro sofisma para repetir postre".',
        validationRule:
          'Incluida de forma natural en la charla ante testigos.',
      },
    ],
  },
  {
    id: 18,
    teaserTitle: 'En otra latitud',
    name: 'El Viajero Ilustrado',
    intro: 'Hablás del almacén de la esquina como si fuera un paso exótico en una ruta legendaria.',
    missions: [
      {
        id: 'b18-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Itinerario',
        word: 'Itinerario',
        definition: 'Plan o recorrido ordenado de paradas, horarios o lugares a visitar.',
        description:
          'Usá "itinerario" hablando de vacaciones, de cómo se reparten las visitas en las fiestas o del plan para mañana.',
        tip: 'Naturalísimo el 31: "¿Cómo armaron el itinerario para el primero?".',
        validationRule:
          'Al menos una persona oyó "itinerario" en contexto natural.',
      },
      {
        id: 'b18-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Cosmopolita',
        word: 'Cosmopolita',
        definition: 'Que reúne influencias de muchos lugares o se siente en casa en cualquier parte del mundo.',
        description:
          'Meté "cosmopolita" hablando de la mezcla rara de comidas en la mesa, una ciudad, una playlist o alguien muy viajado.',
        tip: 'Muy divertida sobre la mesa: "Esta cena salió bastante cosmopolita entre tanta mezcla".',
        validationRule:
          'Usada sin forzar en una conversación frente a testigos.',
      },
      {
        id: 'b18-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Peripatético',
        word: 'Peripatético',
        definition: 'Persona que camina o deambula mucho mientras charla o piensa; también algo extravagante.',
        description:
          'Colá "peripatético" (o "peripatética") hablando de alguien que no para de caminar por el patio o hablar dando vueltas.',
        tip: 'Si alguien va de la cocina al patio sin parar: "Qué charla peripatética que nos armamos hoy".',
        validationRule:
          'Pronunciada con fluidez en una frase con sentido ante testigos.',
      },
      {
        id: 'b18-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Transeúnte',
        word: 'Transeúnte',
        definition: 'Persona que camina por la calle o solo pasa de largo por un lugar.',
        description:
          'Usá "transeúnte" al contar algo que viste por la ventana, en el centro o en la esquina.',
        tip: 'Fácil al comentar el tráfico o la vereda: "No había ni un transeúnte a esa hora".',
        validationRule:
          'Escuchada por al menos un testigo en conversación real.',
      },
      {
        id: 'b18-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Recóndito',
        word: 'Recóndito',
        definition: 'Muy escondido, lejano o difícil de encontrar.',
        description:
          'Meté "recóndito" (o "recóndita") hablando del fondo de la alacena, un rincón del patio, una carpeta perdida o un pueblo lejano.',
        tip: 'Queda genial buscando algo en la cocina: "Estaba en el rincón más recóndito de la heladera".',
        validationRule:
          'Integrada naturalmente en una oración real sin señalar la misión.',
      },
    ],
  },
  {
    id: 19,
    teaserTitle: 'Yo no dije nada',
    name: 'El Oráculo Sarcástico',
    intro: 'Disparás acidez elegante y calma mortal, siempre con media sonrisa inocente.',
    missions: [
      {
        id: 'b19-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Perspicaz',
        word: 'Perspicaz',
        definition: 'Agudo, rápido de mente y capaz de notar detalles que otros pasan por alto.',
        description:
          'Usá "perspicaz" elogiando en serio o en broma a alguien que se dio cuenta de algo chiquito.',
        tip: 'Te salva si alguien casi te pesca: "Qué perspicaz que estás esta noche, eh".',
        validationRule:
          'Oída en una oración coherente por al menos un familiar.',
      },
      {
        id: 'b19-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Vaticinio',
        word: 'Vaticinio',
        definition: 'Predicción o pronóstico sobre algo que va a ocurrir más adelante.',
        description:
          'Meté "vaticinio" cuando alguien tire un pronóstico del clima, de un equipo, de un viaje o de cómo viene el 2027.',
        tip: 'Súper natural: "Si se cumple tu vaticinio, mañana no nos levantamos temprano".',
        validationRule:
          'Usada correctamente sin delatar tu carta.',
      },
      {
        id: 'b19-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Cáustico',
        word: 'Cáustico',
        definition: 'Comentario tan ácido, agudo e irónico que pincha con ingenio.',
        description:
          'Colá "cáustico" (o "cáustica") cuando alguien tire una acotación picante o un chiste seco.',
        tip: 'Queda brillante celebrando una respuesta rápida: "Andás bastante cáustico hoy, te aviso".',
        validationRule:
          'Pronunciada con seguridad en contexto real ante testigos.',
      },
      {
        id: 'b19-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Mordaz',
        word: 'Mordaz',
        definition: 'Irónico y filoso, con un humor que deja marca sin llegar a agredir.',
        description:
          'Usá "mordaz" refiriéndote a una serie, una crítica, una canción o un comentario gracioso de la familia.',
        tip: 'Decila tras una cargada ligera: "Qué humor mordaz que se maneja en esta punta".',
        validationRule:
          'Escuchada por al menos un testigo en una frase real.',
      },
      {
        id: 'b19-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Sardónico',
        word: 'Sardónico',
        definition: 'Burlón y escéptico, con una risa o sonrisa cargada de ironía.',
        description:
          'Introducí "sardónico" (o "sardónica") para describir una mirada, un gesto de incredulidad o un comentario seco.',
        tip: 'Perfecta en chiste cuando alguien no te cree: "No me mires con esa sonrisa sardónica".',
        validationRule:
          'Integrada en una charla real sin explicar el reto.',
      },
    ],
  },
  {
    id: 20,
    teaserTitle: 'Me puse sensible',
    name: 'El Coleccionista de Suspiros',
    intro: 'Transformás el sonido del ventilador y las sobras del turrón en nostalgia pura.',
    missions: [
      {
        id: 'b20-m1',
        order: 1,
        difficulty: 'facil',
        points: 1,
        title: 'Añoranza',
        word: 'Añoranza',
        definition: 'Tristeza dulce por el recuerdo de alguien o de un tiempo pasado que se quiere volver a vivir.',
        description:
          'Usá "añoranza" recordando una casa vieja, unas vacaciones o un sabor de la infancia.',
        tip: 'Muy sincera y fácil en fin de año: "Me agarra añoranza cuando suena ese tema".',
        validationRule:
          'Al menos una persona oyó la palabra dentro de una frase natural.',
      },
      {
        id: 'b20-m2',
        order: 2,
        difficulty: 'media',
        points: 2,
        title: 'Arrullo',
        word: 'Arrullo',
        definition: 'Sonido suave y repetitivo que calma, adormece o reconforta.',
        description:
          'Meté "arrullo" hablando del ruido del ventilador, la lluvia en el techo, la charla bajita o la música tranquila.',
        tip: 'Ideal si se hace silencio agradable: "El ventilador hoy es prácticamente un arrullo".',
        validationRule:
          'Usada en una conversación real frente a testigos.',
      },
      {
        id: 'b20-m3',
        order: 3,
        difficulty: 'dificil',
        points: 3,
        title: 'Melifluo',
        word: 'Melifluo',
        definition: 'Excesivamente dulce, empalagoso o demasiado suave al hablar.',
        description:
          'Colá "melifluo" (o "meliflua") opinando sobre un postre súper dulce, una canción muy romántica o un discurso cursi.',
        tip: 'Queda genial con tono sincero: "Muy rica la torta, aunque un pelín meliflua para mí".',
        validationRule:
          'Pronunciada con fluidez en una frase coherente ante testigos.',
      },
      {
        id: 'b20-m4',
        order: 4,
        difficulty: 'media',
        points: 2,
        title: 'Lánguido',
        word: 'Lánguido',
        definition: 'Flojo, sin energía o con un ritmo muy lento y cansado.',
        description:
          'Usá "lánguido" (o "lánguida") hablando del calor, de después de comer demasiado o del cansancio de fin de año.',
        tip: 'A las 2 de la mañana entra sola: "Quedamos todos medio lánguidos después del brindis".',
        validationRule:
          'Al menos un testigo confirmó haberla escuchado en contexto.',
      },
      {
        id: 'b20-m5',
        order: 5,
        difficulty: 'dificil',
        points: 3,
        title: 'Sempiterno',
        word: 'Sempiterno',
        definition: 'Que dura muchísimo y parece no tener fin nunca.',
        description:
          'Meté "sempiterno" (o "sempiterna") hablando de un cuento interminable, de una comida eterna o del calor de enero.',
        tip: 'Elegante y graciosísima: "Acá la sobremesa es sempiterna, nadie se quiere ir".',
        validationRule:
          'Incluida de forma natural en la charla sin delatar tu carta.',
      },
    ],
  },
];

export function getMazoBProfileById(id: number): ProfileCardData | undefined {
  return MAZO_B_PROFILES.find((p) => p.id === id);
}
