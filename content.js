/* AVÁ OR content: worlds, missions, levels, interview, center, principles.
   Product rules come from Raquel's AVÁ OR documents. Every text is [English, Español]. */
window.AVA = (() => {
  const WORLDS = [
    { k: 'roots', c: '#f0bf52', img: 'w-roots', n: ['Roots', 'Raíces'], s: ['Family & belonging', 'Familia y pertenencia'],
      p: ['Bonds, communication, feeling safe with others, cooperation, asking for help and solving conflicts.', 'Vínculos, comunicación, seguridad con los demás, cooperación, pedir ayuda y resolver conflictos.'] },
    { k: 'body', c: '#5fe0b5', img: 'w-body', n: ['Body', 'Cuerpo'], s: ['Energy & wellbeing', 'Energía y bienestar'],
      p: ['Movement, coordination, body awareness, sleep, habits, rest and what my senses need.', 'Movimiento, coordinación, conciencia corporal, sueño, hábitos, descanso y lo que mis sentidos necesitan.'] },
    { k: 'knowledge', c: '#7cb2ee', img: 'w-knowledge', n: ['Knowledge', 'Conocimiento'], s: ['Learning & creativity', 'Aprendizaje y creatividad'],
      p: ['Curiosity, attention, memory, reasoning, language, science, the arts and thinking for myself.', 'Curiosidad, atención, memoria, razonamiento, lenguaje, ciencia, artes y pensar por mí mismo.'] },
    { k: 'identity', c: '#f2a7c3', img: 'w-identity', n: ['Identity', 'Identidad'], s: ['Discovering who I am', 'Descubrir quién soy'],
      p: ['Who I am, my strengths, my interests, confidence, choosing for myself and asking for support.', 'Quién soy, mis fortalezas, mis intereses, confianza, elegir por mí mismo y pedir apoyo.'] },
    { k: 'order', c: '#d9a86c', img: 'w-order', n: ['Order', 'Orden'], s: ['Organisation & autonomy', 'Organización y autonomía'],
      p: ['Planning, steps, flexibility, time, routines and finishing my projects.', 'Planear, dividir en pasos, flexibilidad, tiempo, rutinas y terminar mis proyectos.'] },
    { k: 'heart', c: '#ff6b6b', img: 'w-heart', n: ['Heart', 'Corazón'], s: ['Emotions & empathy', 'Emociones y empatía'],
      p: ['Naming emotions, calming down, expressing myself, empathy, handling frustration and repairing friendships.', 'Nombrar emociones, calmarme, expresarme, empatía, manejar la frustración y reparar amistades.'] },
    { k: 'light', c: '#fff1a8', img: 'w-light', n: ['Light', 'Luz'], s: ['Values, purpose & meaning', 'Valores, propósito y sentido'],
      p: ['Gratitude, generosity, big questions, meaning, imagination and the values of each family.', 'Gratitud, generosidad, preguntas grandes, sentido, imaginación y los valores de cada familia.'] },
  ];

  // 21 missions, 3 per world. Most happen off the screen: "from the screen into life".
  const M = (id, w, piece, pn, min, title, intro, steps) => ({ id, w, piece, pn, min, title, intro, steps });
  const MISSIONS = [
    M('roots-tree', 'roots', '🌳', ['Tree of roots', 'Árbol de raíces'], 15, ['Tree of important people', 'Árbol de personas importantes'],
      ['Every tree has roots that hold it up. Who holds you up? Let’s draw your tree!', 'Todo árbol tiene raíces que lo sostienen. ¿Quién te sostiene a ti? ¡Vamos a dibujar tu árbol!'],
      [['Draw a big tree on a sheet of paper.', 'Dibuja un árbol grande en una hoja.'], ['On each branch, draw or write someone who cares for you.', 'En cada rama dibuja o escribe a alguien que te cuida.'], ['Show your tree to one of those people.', 'Enséñale tu árbol a una de esas personas.']]),
    M('roots-talk', 'roots', '💌', ['Letter of love', 'Carta de cariño'], 10, ['Practise a conversation', 'Practicar una conversación'],
      ['Explorers ask great questions. Today you’ll interview someone at home!', 'Los exploradores hacen preguntas geniales. ¡Hoy vas a entrevistar a alguien de tu casa!'],
      [['Choose someone at home.', 'Elige a alguien de tu casa.'], ['Ask them three questions: the best part of their day, what they liked as a child, and their favourite food.', 'Hazle tres preguntas: lo mejor de su día, qué le gustaba de niño y su comida favorita.'], ['Listen to the answers without interrupting. Then they ask you!', 'Escucha las respuestas sin interrumpir. ¡Luego te pregunta a ti!']]),
    M('roots-need', 'roots', '🏡', ['Little house', 'Casita'], 10, ['Express a need', 'Expresar una necesidad'],
      ['Saying what you need is a superpower. Let’s practise it together.', 'Decir lo que necesitas es un superpoder. Vamos a practicarlo juntos.'],
      [['Think of something you need (help, a hug, quiet, time to play).', 'Piensa en algo que necesitas (ayuda, un abrazo, silencio, tiempo para jugar).'], ['Complete the sentence: “I need ___ because ___.”', 'Completa la frase: «Necesito ___ porque ___».'], ['Say it to a grown-up you trust.', 'Díselo a un adulto de confianza.']]),

    M('body-balance', 'body', '🌉', ['Bridge', 'Puente'], 10, ['Balance circuit', 'Circuito de equilibrio'],
      ['The bridges of the Body world wobble! Can you cross them like a brave explorer?', '¡Los puentes del mundo del Cuerpo se tambalean! ¿Puedes cruzarlos como un explorador valiente?'],
      [['Make a path on the floor with pillows, tape or a rope.', 'Haz un camino en el piso con cojines, cinta o una cuerda.'], ['Walk it three times: slowly, on tiptoe and backwards.', 'Recórrelo tres veces: despacio, de puntitas y hacia atrás.'], ['Notice which part of your body helped you most.', 'Nota qué parte de tu cuerpo te ayudó más.']]),
    M('body-break', 'body', '🦋', ['Butterfly', 'Mariposa'], 5, ['Movement break', 'Pausa de movimiento'],
      ['When energy is bubbling, moving helps. Let’s dance like your friend!', 'Cuando la energía burbujea, moverse ayuda. ¡Vamos a bailar como tu amigo!'],
      [['Put on a song you love.', 'Pon una canción que te encante.'], ['Move for one minute the way your avatar would move.', 'Muévete un minuto como se movería tu avatar.'], ['Stop, stretch up high and take three slow breaths.', 'Para, estírate muy alto y respira lento tres veces.']]),
    M('body-map', 'body', '🌈', ['Rainbow', 'Arcoíris'], 15, ['Map of sensations', 'Mapa de sensaciones'],
      ['Your body sends signals, like a secret map. Let’s colour it in!', 'Tu cuerpo manda señales, como un mapa secreto. ¡Vamos a colorearlo!'],
      [['Draw the outline of a body on paper.', 'Dibuja la silueta de un cuerpo en una hoja.'], ['Colour where you feel energy, where you feel calm and where you feel tired.', 'Colorea dónde sientes energía, dónde calma y dónde cansancio.'], ['Tell someone what your map says today.', 'Cuéntale a alguien qué dice tu mapa hoy.']]),

    M('know-ship', 'knowledge', '🚀', ['Spaceship', 'Nave espacial'], 20, ['Build a spaceship', 'Construir una nave'],
      ['Your avatar wants to travel to the stars, but needs a ship. You’re the engineer!', 'Tu avatar quiere viajar a las estrellas, pero necesita una nave. ¡Tú eres la ingeniera o el ingeniero!'],
      [['Use boxes, blocks or LEGO to build a ship.', 'Usa cajas, bloques o LEGO para construir una nave.'], ['Give it a name and one special power.', 'Ponle nombre y un poder especial.'], ['Explain to someone how it works.', 'Explícale a alguien cómo funciona.']]),
    M('know-exp', 'knowledge', '🔭', ['Telescope', 'Telescopio'], 15, ['Invent an experiment', 'Inventar un experimento'],
      ['Scientists ask a question, make a guess and test it. Ready, scientist?', 'Los científicos hacen una pregunta, adivinan y lo prueban. ¿Lista o listo, científico?'],
      [['Pick a question, like: which things float in water?', 'Elige una pregunta, por ejemplo: ¿qué cosas flotan en el agua?'], ['Guess the answer first.', 'Primero adivina la respuesta.'], ['Test it with a grown-up and see if you were right.', 'Pruébalo con un adulto y mira si acertaste.']]),
    M('know-riddle', 'knowledge', '🧩', ['Puzzle piece', 'Pieza de rompecabezas'], 10, ['Solve a riddle', 'Resolver un acertijo'],
      ['Riddle time! “The more you take, the more you leave behind.” What is it?', '¡Hora del acertijo! «Mientras más tomas, más dejas atrás». ¿Qué es?'],
      [['Think about the riddle. (Clue: you make them when you walk.)', 'Piensa en el acertijo. (Pista: los haces cuando caminas).'], ['Answer: footsteps! Did you get it?', 'Respuesta: ¡los pasos! ¿Lo adivinaste?'], ['Invent your own riddle and ask someone at home.', 'Inventa tu propio acertijo y pregúntaselo a alguien de tu casa.']]),

    M('id-shield', 'identity', '🛡️', ['Shield', 'Escudo'], 15, ['Shield of talents', 'Escudo de talentos'],
      ['Every hero has a shield that shows who they are. Let’s make yours!', 'Todo héroe tiene un escudo que muestra quién es. ¡Vamos a hacer el tuyo!'],
      [['Draw a shield and split it into four parts.', 'Dibuja un escudo y divídelo en cuatro partes.'], ['Fill them with: something I’m good at, something I love, a dream, and a word that describes me.', 'Llénalas con: algo en lo que soy bueno, algo que amo, un sueño y una palabra que me describe.'], ['Hang it somewhere you can see it.', 'Cuélgalo donde lo puedas ver.']]),
    M('id-origin', 'identity', '⭐', ['Origin star', 'Estrella de origen'], 10, ['Invent your avatar’s origin', 'Inventar el origen de tu avatar'],
      ['Where does your friend come from? A volcano? A cloud? Only you know!', '¿De dónde viene tu amigo? ¿De un volcán? ¿De una nube? ¡Solo tú lo sabes!'],
      [['Imagine where your avatar was born.', 'Imagina dónde nació tu avatar.'], ['Think of how it found you.', 'Piensa cómo te encontró.'], ['Tell the story to someone, or draw it.', 'Cuéntale la historia a alguien, o dibújala.']]),
    M('id-unique', 'identity', '💎', ['Crystal', 'Cristal'], 10, ['What makes me unique', 'Lo que me hace único'],
      ['There’s nobody in the universe exactly like you. Let’s find out why!', 'No hay nadie en el universo exactamente como tú. ¡Vamos a descubrir por qué!'],
      [['Think of three things that make you, you.', 'Piensa en tres cosas que te hacen ser tú.'], ['Ask someone at home to add one more.', 'Pídele a alguien de tu casa que agregue una más.'], ['Say them out loud like a superhero.', 'Dilas en voz alta como un superhéroe.']]),

    M('order-steps', 'order', '⏳', ['Hourglass', 'Reloj de arena'], 15, ['Split a task into three steps', 'Dividir una tarea en tres pasos'],
      ['Big tasks feel like mountains. But mountains are climbed step by step!', 'Las tareas grandes parecen montañas. ¡Pero las montañas se suben paso a paso!'],
      [['Choose a task (tidy your room, get ready for school).', 'Elige una tarea (ordenar tu cuarto, prepararte para la escuela).'], ['Draw it as three small steps.', 'Dibújala en tres pasos pequeños.'], ['Do step 1, then 2, then 3. Tick each one!', 'Haz el paso 1, luego el 2 y luego el 3. ¡Palomea cada uno!']]),
    M('order-sort', 'order', '📚', ['Book tower', 'Torre de libros'], 10, ['Sort materials', 'Ordenar materiales'],
      ['The Order world loves when everything has its place. Time to sort!', 'Al mundo del Orden le encanta que todo tenga su lugar. ¡A clasificar!'],
      [['Pick a box of things: crayons, toys or books.', 'Elige una caja de cosas: crayones, juguetes o libros.'], ['Sort them by colour, size or type.', 'Ordénalas por color, tamaño o tipo.'], ['Give each group a home and a name.', 'Dale a cada grupo un lugar y un nombre.']]),
    M('order-planb', 'order', '🧭', ['Compass', 'Brújula'], 10, ['Change plans when something fails', 'Cambiar de plan cuando algo falla'],
      ['Explorers always have a plan B. When the path is closed, they find another!', 'Los exploradores siempre tienen un plan B. ¡Cuando el camino está cerrado, encuentran otro!'],
      [['Think of a plan, like going to the park.', 'Piensa en un plan, como ir al parque.'], ['Imagine it rains. What else could you do?', 'Imagina que llueve. ¿Qué otra cosa podrías hacer?'], ['Write or draw your plan B. Next time, you’re ready!', 'Escribe o dibuja tu plan B. ¡La próxima vez estarás listo!']]),

    M('heart-light', 'heart', '🚦', ['Traffic light', 'Semáforo'], 10, ['Emotion traffic light', 'Semáforo emocional'],
      ['When feelings get big, a traffic light helps. Red: stop. Yellow: think. Green: choose.', 'Cuando los sentimientos crecen, un semáforo ayuda. Rojo: alto. Amarillo: pienso. Verde: elijo.'],
      [['Draw a traffic light with red, yellow and green.', 'Dibuja un semáforo con rojo, amarillo y verde.'], ['Remember a time you got angry. What could you do in red, yellow and green?', 'Recuerda una vez que te enojaste. ¿Qué podrías hacer en rojo, amarillo y verde?'], ['Practise it with a grown-up, like a play.', 'Practícalo con un adulto, como una obra de teatro.']]),
    M('heart-calm', 'heart', '🏕️', ['Calm refuge', 'Refugio de calma'], 10, ['Calm refuge', 'Refugio de calma'],
      ['Even the Dragon needs a calm place. Let’s build your refuge!', 'Hasta la Dragona necesita un lugar tranquilo. ¡Vamos a construir tu refugio!'],
      [['Make a cosy corner with a blanket and a pillow.', 'Haz un rincón cómodo con una cobija y una almohada.'], ['Sit inside and take five dragon breaths: in slowly, out like fire.', 'Siéntate adentro y haz cinco respiraciones de dragón: entra el aire despacio y sale como fuego.'], ['Remember: you can go there whenever you need calm.', 'Recuerda: puedes ir ahí cuando necesites calma.']]),
    M('heart-help', 'heart', '🤝', ['Helping hands', 'Manos que ayudan'], 5, ['Rehearse asking for help', 'Ensayo de pedir ayuda'],
      ['Asking for help is brave, not weak. Let’s rehearse it!', 'Pedir ayuda es de valientes. ¡Vamos a ensayarlo!'],
      [['Choose something that’s hard for you.', 'Elige algo que se te hace difícil.'], ['Practise saying: “Can you help me with ___?”', 'Practica decir: «¿Me ayudas con ___?»'], ['Say it for real to someone today.', 'Hoy díselo de verdad a alguien.']]),

    M('light-gift', 'light', '🎁', ['Gift of light', 'Regalo de luz'], 10, ['Act of generosity', 'Acto de generosidad'],
      ['In the Light world, every kind act makes a new star shine.', 'En el mundo de la Luz, cada acto amable hace brillar una estrella nueva.'],
      [['Think of someone who could use some kindness.', 'Piensa en alguien a quien le vendría bien un poco de cariño.'], ['Do something kind for them: a drawing, help, a nice word.', 'Haz algo amable por esa persona: un dibujo, ayuda, una palabra bonita.'], ['Notice how you feel afterwards.', 'Nota cómo te sientes después.']]),
    M('light-dream', 'light', '🌙', ['Dream moon', 'Luna de sueños'], 15, ['Draw a dream', 'Dibujo de un sueño'],
      ['Dreams are windows to luminous worlds. What do yours look like?', 'Los sueños son ventanas a mundos luminosos. ¿Cómo son los tuyos?'],
      [['Remember a dream, or a big dream for your future.', 'Recuerda un sueño, o un gran sueño para tu futuro.'], ['Draw it with as many colours as you like.', 'Dibújalo con todos los colores que quieras.'], ['Tell someone what your dream means to you.', 'Cuéntale a alguien qué significa tu sueño para ti.']]),
    M('light-thanks', 'light', '🕊️', ['Dove', 'Paloma'], 5, ['Conversation about what matters', 'Conversación sobre lo importante'],
      ['Being grateful makes the heart glow. Let’s find three lights in your day.', 'Agradecer hace brillar el corazón. Vamos a encontrar tres luces en tu día.'],
      [['Think of three things you’re grateful for today.', 'Piensa en tres cosas por las que hoy das gracias.'], ['Share them at dinner or bedtime.', 'Compártelas en la cena o antes de dormir.'], ['Ask your family: what matters most to you?', 'Pregúntale a tu familia: ¿qué es lo más importante para ti?']]),
  ];

  const LEVELS = [
    ['I discover', 'Descubro', 'I notice my interests, feelings, needs and strengths.', 'Reconozco mis intereses, sensaciones, necesidades y fortalezas.'],
    ['I explore', 'Exploro', 'I learn strategies and try options.', 'Conozco estrategias y pruebo opciones.'],
    ['I practise', 'Practico', 'I use strategies with support.', 'Aplico estrategias con acompañamiento.'],
    ['I can do it', 'Lo consigo', 'I use my skills more on my own.', 'Uso mis habilidades con más autonomía.'],
    ['I take it into my life', 'Lo llevo a mi vida', 'I use it in everyday life.', 'Lo uso en mi vida diaria.'],
  ];

  // Timmy's short, playful interview (interests, talents, dreams, people, what to practise, what helps)
  const INTERVIEW = [
    { k: 'likes', q: ['What do you love to do?', '¿Qué te encanta hacer?'],
      o: [['Drawing', 'Dibujar'], ['Building', 'Construir'], ['Dancing', 'Bailar'], ['Singing', 'Cantar'], ['Playing outside', 'Jugar afuera'], ['Stories', 'Cuentos'], ['Video games', 'Videojuegos'], ['Animals', 'Animales'], ['Science', 'Ciencia'], ['Films', 'Películas'], ['Sports', 'Deportes'], ['Space', 'El espacio']] },
    { k: 'talents', q: ['What are you really good at?', '¿En qué eres muy bueno o buena?'],
      o: [['Imagining', 'Imaginar'], ['Helping', 'Ayudar'], ['Making people laugh', 'Hacer reír'], ['Running', 'Correr'], ['Creating', 'Crear'], ['Remembering', 'Recordar cosas'], ['Caring for others', 'Cuidar a otros'], ['Explaining', 'Explicar'], ['Solving puzzles', 'Resolver acertijos']] },
    { k: 'dream', q: ['If you had a superpower, what would it be?', 'Si tuvieras un superpoder, ¿cuál sería?'],
      o: [['Flying', 'Volar'], ['Being invisible', 'Ser invisible'], ['Talking to animals', 'Hablar con animales'], ['Travelling to space', 'Viajar al espacio'], ['Healing', 'Curar'], ['Teleporting', 'Teletransportarme'], ['Super strength', 'Superfuerza'], ['Making music', 'Hacer música mágica']] },
    { k: 'people', q: ['Who are your favourite people?', '¿Quiénes son tus personas favoritas?'],
      o: [['Mum', 'Mamá'], ['Dad', 'Papá'], ['Brothers & sisters', 'Hermanos'], ['Grandparents', 'Abuelos'], ['Friends', 'Amigos'], ['My pet', 'Mi mascota'], ['My teacher', 'Mi maestra o maestro'], ['Cousins', 'Primos']] },
    { k: 'practice', q: ['What would you like to practise?', '¿Qué te gustaría practicar?'],
      o: [['Calming down when I’m angry', 'Calmarme cuando me enojo', 'heart'], ['Focusing', 'Concentrarme', 'knowledge'], ['Making friends', 'Hacer amigos', 'roots'], ['Getting organised', 'Organizarme', 'order'], ['Saying what I feel', 'Decir lo que siento', 'heart'], ['Sleeping better', 'Dormir mejor', 'body'], ['Believing in myself', 'Creer en mí', 'identity'], ['Being patient', 'Tener paciencia', 'order']] },
    { k: 'helps', q: ['What helps you when something is hard?', '¿Qué te ayuda cuando algo es difícil?'],
      o: [['A hug', 'Un abrazo'], ['Breathing', 'Respirar'], ['Moving', 'Moverme'], ['Music', 'Música'], ['Some time alone', 'Un rato a solas'], ['Talking to someone', 'Hablar con alguien'], ['Drawing', 'Dibujar'], ['My pet', 'Mi mascota']] },
  ];

  const FEELINGS = [
    [1, '😢', ['Very upset', 'Muy mal']], [2, '😕', ['Not great', 'No tan bien']], [3, '😐', ['Okay', 'Más o menos']], [4, '🙂', ['Good', 'Bien']], [5, '🤩', ['Amazing!', '¡Súper!']],
  ];

  const ROOMS = [
    { n: 'AVÁ Move', img: 'r-move', s: ['The universe of movement', 'El universo del movimiento'], g: ['Balance, coordination, body confidence and sensory integration.', 'Equilibrio, coordinación, confianza corporal e integración sensorial.'] },
    { n: 'AVÁ Brain Lab', img: 'r-brainlab', s: ['The brain laboratory', 'El laboratorio del cerebro'], g: ['Attention, memory, executive functions and self-regulation.', 'Atención, memoria, funciones ejecutivas y autorregulación.'] },
    { n: 'AVÁ Studios', img: 'r-studios', s: ['The world of stories', 'El mundo de las historias'], g: ['Communication, emotional expression, creativity and self-esteem.', 'Comunicación, expresión emocional, creatividad y autoestima.'] },
    { n: 'AVÁ Build', img: 'r-build', s: ['The dream factory', 'La fábrica de los sueños'], g: ['Fine motor skills, problem solving, planning and cooperation.', 'Motricidad fina, resolución de problemas, planificación y cooperación.'] },
    { n: 'AVÁ Soul Art', img: 'r-soulart', s: ['The workshop of inner universes', 'El taller de los universos interiores'], g: ['Symbolic expression, creativity, identity and emotional processing.', 'Expresión simbólica, creatividad, identidad y elaboración emocional.'] },
    { n: 'AVÁ Harmony', img: 'r-harmony', s: ['The garden of calm', 'El jardín de la calma'], g: ['Body awareness, emotional regulation, listening and relaxation.', 'Conciencia corporal, regulación emocional, escucha y relajación.'] },
    { n: 'AVÁ Heal', img: 'r-heal', s: ['The rooms of transformation', 'Las habitaciones de transformación'], g: ['Psychology, speech, occupational therapy and family guidance.', 'Psicología, lenguaje, terapia ocupacional y orientación familiar.'] },
    { n: 'AVÁ Connect', img: 'timmy-reading', s: ['The community of guardians', 'La comunidad de los guardianes'], g: ['Belonging, empathy, social skills and healthy relationships.', 'Pertenencia, empatía, habilidades sociales y vínculos saludables.'] },
    { n: 'La tienda de dulces', img: 'r-shop', s: ['The shop of possibilities', 'La tienda de las posibilidades'], g: ['Everyday maths, communication, choosing, money and autonomy.', 'Matemáticas cotidianas, comunicación, elección, manejo de dinero y autonomía.'] },
  ];

  const PRINCIPLES = [
    [['No reductive labels', 'Sin etiquetas reductoras'], ['A diagnosis guides the support a child needs; it never defines the child.', 'Un diagnóstico orienta el apoyo que el niño necesita; nunca lo define.']],
    [['The AI does not diagnose', 'La IA no diagnostica'], ['It supports and organises. Families and professionals decide.', 'Apoya y organiza. Deciden las familias y los profesionales.']],
    [['Play complements treatment', 'El juego complementa el tratamiento'], ['Stories and play never replace therapy.', 'Las historias y el juego no sustituyen la terapia.']],
    [['Rewards are not clinical results', 'Las recompensas no son resultados clínicos'], ['Stars and keys are play. Real progress is seen in real life.', 'Las estrellas y llaves son juego. El progreso real se ve en la vida real.']],
    [['Children’s data is protected', 'Los datos de menores se protegen'], ['Consent, privacy and the minimum data needed.', 'Consentimiento, privacidad y solo los datos necesarios.']],
    [['Off the screen, into life', 'De la pantalla a la vida'], ['Missions continue at home, at school and at the center.', 'Las misiones continúan en casa, en la escuela y en el centro.']],
    [['Honest promises', 'Promesas honestas'], ['Understanding, regulation, stronger bonds and resources. Not a childhood without pain.', 'Comprensión, regulación, vínculos y recursos. No una infancia sin dolor.']],
  ];

  const LABELFREE = [
    [['“He’s hyperactive”', '«Es hiperactivo»'], ['“I have lots of energy and moving helps me”', '«Tengo mucha energía y moverme me ayuda»']],
    [['“She has attention deficit”', '«Tiene déficit de atención»'], ['“Sometimes I get distracted; I’m discovering how to focus”', '«A veces me distraigo; estoy descubriendo cómo concentrarme»']],
    [['“He’s impulsive”', '«Es impulsivo»'], ['“Sometimes I act before thinking; I can practise pausing”', '«A veces actúo antes de pensar; puedo practicar hacer una pausa»']],
    [['“She’s disorganised”', '«Es desorganizada»'], ['“Splitting tasks into steps helps me”', '«Me ayuda dividir las tareas en pasos»']],
    [['“He’s too sensitive”', '«Es muy sensible»'], ['“I feel some things very intensely and I can ask for support”', '«Siento algunas cosas con mucha intensidad y puedo pedir apoyo»']],
  ];

  const STORY = [
    { img: 'timmy-big', t: ['Hi! I’m Timmy.', '¡Hola! Soy Timmy.'], b: ['Welcome to AVÁ OR, a universe where fire becomes light. My friend the Dragon and I have been waiting for you.', 'Bienvenido a AVÁ OR, un universo donde el fuego se convierte en luz. Mi amiga la Dragona y yo te estábamos esperando.'] },
    { img: 'dragon-kids', t: ['The Dragon’s secret', 'El secreto de la Dragona'], b: ['The Dragon once felt she was “too much”. Then she learned to fly with her fire, and turned it into light.', 'La Dragona sentía que era «demasiado». Luego aprendió a volar con su fuego, y lo convirtió en luz.'] },
    { img: 'w-light', t: ['You are a universe', 'Tú eres un universo'], b: ['You are not a label. You are a universe of possibilities. Seven worlds are waiting for you to explore them.', 'No eres una etiqueta. Eres un universo de posibilidades. Siete mundos te esperan para que los explores.'] },
  ];

  return { WORLDS, MISSIONS, LEVELS, INTERVIEW, FEELINGS, ROOMS, PRINCIPLES, LABELFREE, STORY };
})();
