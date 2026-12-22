(() => {
'use strict';
/* ================= config ================= */
const SB_URL = 'https://dtcajzsmvgbstlwhzbsj.supabase.co';
const SB_KEY = 'sb_publishable_VfrahfcibM3ciBkbWxGP7A_hPDN-sf_';
const VAPID = 'BESRYK6oO7iUJOy68QgfoU57CxjdesvPC6UBJ4KYt8MTNP2_v-_lyh2Z6NKDhWr2jhBa_6PbP_nzlXO5r-cxKFI';
const sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
const FAM_COLS = 'id,parent_id,code,parent_name,child_name,child_age,lang,avatar_status,avatar_name,drawing_path,avatar_path,voice,round,avatar_updated_at,last_child_at,last_mood,created_at,interview,daily_limit';
const A = window.AVA;
const WORLD = Object.fromEntries(A.WORLDS.map(w => [w.k, w]));
const MISSION = Object.fromEntries(A.MISSIONS.map(m => [m.id, m]));

/* ================= helpers ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = {
  get(k) { try { return localStorage.getItem('ava.' + k); } catch (e) { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem('ava.' + k) : localStorage.setItem('ava.' + k, String(v)); } catch (e) {} },
};
const DAY = 864e5;
const dkey = d => { d = new Date(d); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ICON = {
  kid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 010 6M19 6a8 8 0 010 12"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
  cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 004 0"/></svg>',
};
const MOODS = { happy: '#ffc857', excited: '#ff9f45', calm: '#5fe0b5', tired: '#9a93c4', sad: '#5c8dff', worried: '#b48cff', scared: '#e87cff', angry: '#ef4d6b', mixed: '#c8c1ea', unknown: '#3a356b' };
const MOODL = { happy: ['Happy', 'Feliz'], excited: ['Excited', 'Emocionado'], calm: ['Calm', 'Tranquilo'], tired: ['Tired', 'Cansado'], sad: ['Sad', 'Triste'], worried: ['Worried', 'Preocupado'], scared: ['Scared', 'Asustado'], angry: ['Angry', 'Enojado'], mixed: ['Mixed', 'Mezclado'], unknown: ['—', '—'] };
const VOICES = [['airy', 'Liz · warm', 'Liz · cálida'], ['buttery', 'Kate · playful', 'Kate · juguetona'], ['glassy', 'Mateo · kind', 'Mateo · amable'], ['rounded', 'David · smiley', 'David · sonriente']];
const EL_AGENT = 'agent_0001mafa00jde0r95btpgz6z2zr1';
const EL_VOICE = { airy: 'AwmgI32PB22lsT7wnBFH', buttery: 'U9tZtg3uJtVgXPkvosWR', glassy: 'hxn0ELcpNBviuwFSIfDf', rounded: 'eqx5NtkvZtmylCCnpta7' };
const PITCH = { airy: 1.35, buttery: 1.05, glassy: 1.55, rounded: 0.85, timmy: 1.25 };
const RATE = { airy: 1, buttery: 0.95, glassy: 1.05, rounded: 0.92, timmy: 1 };

/* ================= strings ================= */
const T = {
  tag1: ['You are not a label. You are a universe of possibilities.', 'No eres una etiqueta. Eres un universo de posibilidades.'],
  tag2: ['A friend made from your own drawing, where fire becomes light.', 'Un amigo hecho con tu propio dibujo, donde el fuego se convierte en luz.'],
  iamkid: ['I’m a child', 'Soy niño o niña'], iamkidS: ['Enter my universe', 'Entrar a mi universo'],
  iamparent: ['I’m a parent', 'Soy mamá, papá o tutor'], iamparentS: ['Weekly updates, alerts and my child’s progress', 'Resumen semanal, alertas y el progreso de mi hijo o hija'],
  gateT: ['Hi! I’m Timmy', '¡Hola! Soy Timmy'],
  gateB: ['The first time, a grown-up opens AVÁ OR on this phone or tablet. After that, you go straight into your universe.', 'La primera vez, un adulto abre AVÁ OR en este teléfono o tablet. Después entras directo a tu universo.'],
  gateIn: ['I’m the grown-up: sign in', 'Soy el adulto: entrar'], gateNew: ['We’re new: create our family', 'Somos nuevos: crear nuestra familia'],
  proto: ['AVÁ OR · prototype by 8Haya.AI', 'AVÁ OR · prototipo de 8Haya.AI'],
  notAid: ['AVÁ OR is a support tool and does not replace psychological care. If your child is in danger, call your local emergency number.', 'AVÁ OR es una herramienta de apoyo y no sustituye la atención psicológica. Si tu hijo o hija está en peligro, llama al número de emergencias local.'],
  back: ['Back', 'Volver'], signin: ['Sign in', 'Entrar'], newfam: ['New family', 'Familia nueva'],
  email: ['Email', 'Correo electrónico'], password: ['Password (8+ characters)', 'Contraseña (8 o más caracteres)'],
  parentName: ['Your name', 'Tu nombre'], childName: ['Child’s first name', 'Nombre del niño o niña'], childAge: ['Age', 'Edad'], lang: ['Language for the child', 'Idioma del niño o niña'],
  pin: ['Parent PIN (4 digits)', 'PIN de padres (4 dígitos)'], pinHint: ['You’ll use it to leave the child’s app.', 'Lo usarás para salir de la app del niño.'],
  c1: ['I am this child’s parent or legal guardian.', 'Soy la madre, el padre o el tutor legal de este niño o niña.'],
  c2: ['I understand AVÁ OR is a support tool. It does not replace psychological, medical or emergency care.', 'Entiendo que AVÁ OR es una herramienta de apoyo. No sustituye la atención psicológica, médica ni de emergencia.'],
  c3: ['I agree that my child’s conversations are saved so I and the AVÁ OR team can receive weekly updates and urgent alerts.', 'Acepto que las conversaciones de mi hijo o hija se guarden para que yo y el equipo de AVÁ OR recibamos resúmenes semanales y alertas urgentes.'],
  createFam: ['Create family', 'Crear familia'], working: ['One moment…', 'Un momento…'],
  e_bad_email: ['Please enter a valid email.', 'Escribe un correo válido.'], e_weak_password: ['The password needs at least 8 characters.', 'La contraseña necesita al menos 8 caracteres.'],
  e_missing_fields: ['Please fill in every field (PIN = 4 digits, age 3–17).', 'Completa todos los campos (PIN de 4 dígitos, edad 3–17).'], e_consent_required: ['Please tick the three boxes.', 'Marca las tres casillas.'],
  e_email_exists: ['That email already has an account. Sign in instead.', 'Ese correo ya tiene cuenta. Entra con él.'], e_login: ['Email or password is not correct.', 'El correo o la contraseña no son correctos.'],
  err: ['Something went wrong. Please try again.', 'Algo salió mal. Inténtalo de nuevo.'],
  signout: ['Sign out', 'Cerrar sesión'], noFam: ['This account has no family yet.', 'Esta cuenta todavía no tiene familia.'],
  /* child */
  grown: ['Grown-ups only', 'Solo para adultos'], pinAsk: ['Enter the parent PIN', 'Escribe el PIN de padres'], cancel: ['Cancel', 'Cancelar'], ok: ['OK', 'Aceptar'], badpin: ['Wrong PIN', 'PIN incorrecto'],
  next: ['Next', 'Siguiente'], skip: ['Skip', 'Saltar'], start: ['Let’s go!', '¡Empezar!'],
  ivT: ['Timmy wants to meet you', 'Timmy quiere conocerte'], ivPick: ['Choose up to 3', 'Elige hasta 3'], ivDone: ['Thank you! Now let’s create your friend.', '¡Gracias! Ahora vamos a crear a tu amigo.'],
  mk1: ['Create your avatar', 'Crea tu avatar'],
  mkS1: ['Draw your friend on paper, with all the colours you like.', 'Dibuja a tu amigo en un papel, con todos los colores que quieras.'],
  mkS2: ['Take a photo of your drawing.', 'Tómale una foto a tu dibujo.'], mkS3: ['Give it a name and tell Raquel how it is.', 'Ponle nombre y cuéntale a Raquel cómo es.'],
  pick: ['Take or choose a photo of your drawing', 'Toma o elige una foto de tu dibujo'],
  fname: ['What’s your friend’s name?', '¿Cómo se llama tu amigo?'], fnote: ['Tell Raquel exactly how your friend should be', 'Cuéntale a Raquel exactamente cómo debe ser tu amigo'], fnoteH: ['Colours, size, powers, clothes, how it talks, what it likes…', 'Colores, tamaño, poderes, ropa, cómo habla, qué le gusta…'],
  sendR: ['Send to Raquel ✨', 'Enviar a Raquel ✨'], sending: ['Sending…', 'Enviando…'], needPic: ['Add a photo of your drawing and a name.', 'Añade la foto de tu dibujo y un nombre.'],
  sentT: ['Your drawing flew to Raquel!', '¡Tu dibujo viajó hasta Raquel!'], sentB: ['She’ll bring it to life just for you. Meanwhile, explore your universe and talk with your friend.', 'Ella le dará vida solo para ti. Mientras tanto, explora tu universo y platica con tu amigo.'],
  waitingB: n => [`Raquel is creating ${n}. You can already talk!`, `Raquel está creando a ${n}. ¡Ya pueden platicar!`],
  here: ['Your friend is here!', '¡Tu amigo ya llegó!'], love: ['I love it! 💛', '¡Me encanta! 💛'], change: ['I’d like a change', 'Quiero un cambio'],
  whatchange: ['What would you like Raquel to change? Tell her exactly.', '¿Qué te gustaría que Raquel cambie? Díselo con detalle.'], newdraw: ['Add a new drawing (optional)', 'Añade un dibujo nuevo (opcional)'],
  needFb: ['Tell Raquel what to change, or add a new drawing.', 'Dile a Raquel qué cambiar o añade un dibujo nuevo.'],
  tabU: ['Universe', 'Universo'], tabC: ['Talk', 'Hablar'], tabR: ['Missions', 'Retos'], tabL: ['Rewards', 'Logros'],
  myU: ['My universe', 'Mi universo'], tapPortal: ['Tap a portal to travel to a world', 'Toca un portal para viajar a un mundo'],
  today: ['Today’s mission', 'Misión para hoy'], go: ['Let’s go!', '¡Vamos!'],
  level: ['Level', 'Nivel'], missions: ['Missions', 'Misiones'], min: ['min', 'min'], doneN: n => [`Done ${n}×`, `Hecha ${n} ${n === 1 ? 'vez' : 'veces'}`],
  stepsH: ['Tap each step when you do it', 'Toca cada paso cuando lo hagas'], did: ['I did it!', '¡Lo logré!'], needSteps: ['First complete the steps 🙂', 'Primero completa los pasos 🙂'],
  howFelt: ['How did you feel?', '¿Cómo te sentiste?'], tell: ['Want to tell me something? (optional)', '¿Quieres contarme algo? (opcional)'], save: ['Save', 'Guardar'],
  winT: ['Mission complete!', '¡Misión cumplida!'], plusStar: ['+1 star', '+1 estrella'], newPiece: ['New piece for your world:', 'Nueva pieza para tu mundo:'],
  newKey: (l, w) => [`New key! You reached “${l}” in ${w}`, `¡Nueva llave! Llegaste a «${l}» en ${w}`],
  upset: ['Thank you for telling me how you felt. It’s okay not to feel okay. Find a grown-up you trust to talk to; they can help.', 'Gracias por contarme cómo te sentiste. Está bien no sentirse bien. Busca a un adulto de confianza para platicar; te puede ayudar.'],
  backU: ['Back to my universe', 'Volver a mi universo'], other: ['Another mission', 'Otra misión'],
  stars: ['Stars', 'Estrellas'], keys: ['Keys', 'Llaves'], pieces: ['Pieces', 'Piezas'], myWorld: ['My world', 'Mi mundo'], myProg: ['My progress', 'Mi avance'],
  lockedP: ['Complete missions to discover new pieces', 'Completa misiones para descubrir nuevas piezas'], lvl5: ['Level 5 is confirmed with your therapist at the center.', 'El nivel 5 se confirma con tu terapeuta en el centro.'],
  restT: ['See you tomorrow, explorer!', '¡Hasta mañana, explorador!'], restB: ['You lived lots of adventures today. Rest, and tomorrow we’ll continue.', 'Hoy viviste muchas aventuras. Descansa y mañana seguimos.'], restMore: ['A grown-up: 15 more minutes', 'Un adulto: 15 minutos más'],
  type: ['Type or tap the microphone…', 'Escribe o toca el micrófono…'],
  listening: ['Listening…', 'Escuchando…'], thinking: ['Thinking…', 'Pensando…'], speaking: ['Talking…', 'Hablando…'],
  hi: (c, f) => [`Hi ${c}! I’m ${f}. How are you feeling today?`, `¡Hola, ${c}! Soy ${f}. ¿Cómo te sientes hoy?`],
  helpT: ['If you feel unsafe right now, go to a grown-up you trust. In an emergency call 911 (US · Mexico) or 112 (Spain · EU).', 'Si ahora no te sientes a salvo, busca a un adulto de confianza. En una emergencia llama al 911 (EE. UU. · México) o al 112 (España · UE).'],
  nomic: ['Voice isn’t available in this browser, you can type instead.', 'La voz no está disponible en este navegador, puedes escribir.'],
  aiOff: ['Your friend is resting right now. Try again in a little while.', 'Tu amigo está descansando ahorita. Intenta de nuevo en un ratito.'], talk: ['Tap to talk', 'Toca para hablar'], stopTalk: ['Tap to stop', 'Toca para parar'], connecting: ['Connecting…', 'Conectando…'],
  /* parent */
  openkid: ['Open the child’s app on this device', 'Abrir la app del niño en este dispositivo'],
  alerts: ['Urgent alerts', 'Alertas urgentes'], seen: ['Mark as seen', 'Marcar como vista'],
  childWrote: ['Child wrote', 'El niño escribió'], avReplied: ['Avatar replied', 'El avatar respondió'],
  weekly: ['Weekly update', 'Resumen semanal'], nextUp: d => [`Next update around ${d}. Urgent things arrive right away.`, `Próximo resumen hacia el ${d}. Lo urgente llega de inmediato.`],
  prepare: ['Prepare an update now', 'Preparar un resumen ahora'], preparing: ['Preparing the update…', 'Preparando el resumen…'],
  noreport: ['The first weekly update will appear here after your child’s first week in AVÁ OR.', 'El primer resumen semanal aparecerá aquí después de la primera semana en AVÁ OR.'],
  nomsgs: ['No conversations or missions in this period yet.', 'Todavía no hay conversaciones ni misiones en este periodo.'],
  older: ['Earlier updates', 'Resúmenes anteriores'],
  hl: ['Highlights', 'Lo más destacado'], th: ['What came up', 'Temas'], homeI: ['Ideas for home', 'Ideas para casa'], watch: ['Keep an eye on', 'A tener en cuenta'], ask: ['Natural conversation starters', 'Preguntas para conversar'], trend: ['Mood', 'Ánimo'],
  moodweek: ['Mood, last 7 days', 'Ánimo, últimos 7 días'], conv: ['Conversations', 'Conversaciones'],
  avatar: ['Avatar', 'Avatar'], famset: ['Family settings', 'Ajustes de la familia'], lastTalk: ['Last active', 'Última actividad'], never: ['not yet', 'todavía no'],
  st: { none: ['Waiting for the drawing', 'Esperando el dibujo'], waiting: ['Raquel is creating it', 'Raquel lo está creando'], review: ['Waiting for the child’s OK', 'Esperando el visto bueno del niño'], approved: ['Approved by the child', 'Aprobado por el niño'] },
  rst: { waiting: ['Raquel is creating it', 'Raquel lo está creando'], review: ['Sent to the child', 'Enviado al niño'], changes: ['Child asked for changes', 'El niño pidió cambios'], approved: ['Approved', 'Aprobado'] },
  avHow: c => [`Raquel gets ${c}’s drawing on WhatsApp and creates the avatar by hand. ${c} sees it in the app and can ask for changes until they love it.`, `Raquel recibe el dibujo de ${c} por WhatsApp y crea el avatar a mano. ${c} lo ve en su app y puede pedir cambios hasta que le encante.`],
  round: ['Version', 'Versión'], ageN: n => [`age ${n}`, `${n} años`], drawing: ['Drawing', 'Dibujo'],
  childSaid: ['Child’s note', 'Nota del niño'], childFb: ['Child’s feedback', 'Comentario del niño'], rqNote: ['Raquel’s note', 'Nota de Raquel'],
  code: ['Family code', 'Código de familia'], newpin: ['New parent PIN', 'Nuevo PIN de padres'], savePin: ['Save PIN', 'Guardar PIN'], saved: ['Saved', 'Guardado'],
  notif: ['Phone notifications', 'Notificaciones en el teléfono'], notifOn: ['Turn on notifications', 'Activar notificaciones'], notifOk: ['Notifications are on for this device.', 'Las notificaciones están activadas en este dispositivo.'],
  notifIOS: ['On iPhone: tap Share → “Add to Home Screen”, open AVÁ OR from the home screen, then turn on notifications here.', 'En iPhone: toca Compartir → “Agregar a pantalla de inicio”, abre AVÁ OR desde la pantalla de inicio y activa aquí las notificaciones.'],
  notifNo: ['This browser can’t receive notifications.', 'Este navegador no puede recibir notificaciones.'], notifDenied: ['Notifications are blocked in the browser settings.', 'Las notificaciones están bloqueadas en los ajustes del navegador.'],
  notifHint: ['You’ll get urgent alerts right away and the weekly update on this phone.', 'Recibirás las alertas urgentes al instante y el resumen semanal en este teléfono.'],
  worldsT: c => [`${c}’s seven worlds`, `Los siete mundos de ${c}`], recentM: ['Recent missions', 'Misiones recientes'], noMissions: ['No missions yet.', 'Todavía no hay misiones.'],
  nextStep: ['Suggested next step', 'Siguiente paso sugerido'],
  nextTxt: (c, w, m) => [`Invite ${c} to the ${w} world: “${m}”. Do it together and add what you see as an observation.`, `Invita a ${c} al mundo ${w}: «${m}». Háganlo juntos y agrega lo que veas como observación.`],
  obsT: ['Add an observation', 'Agregar una observación'],
  obsH: c => [`Did you see ${c} use something they practised in real life? Write it here. With your observation, that world can reach level 4, “I can do it”.`, `¿Viste a ${c} usar en la vida real algo que practicó? Escríbelo aquí. Con tu observación, ese mundo puede llegar al nivel 4, «Lo consigo».`],
  obsW: ['World', 'Mundo'], obsB: ['What did you see?', '¿Qué viste?'], obsAdd: ['Save observation', 'Guardar observación'], obsList: ['Observations', 'Observaciones'],
  strengths: c => [`What ${c} told Timmy`, `Lo que ${c} le contó a Timmy`], noIv: c => [`${c} hasn’t answered Timmy’s questions yet.`, `${c} todavía no responde las preguntas de Timmy.`],
  ivK: { likes: ['Loves', 'Le encanta'], talents: ['Talents', 'Sus talentos'], dream: ['Dream superpower', 'Su superpoder soñado'], people: ['Favourite people', 'Sus personas favoritas'], practice: ['Wants to practise', 'Quiere practicar'], helps: ['What helps', 'Lo que le ayuda'] },
  limitT: ['Daily time in the app', 'Tiempo diario en la app'], limitH: ['When it runs out, Timmy invites your child to rest. You can add time with your PIN.', 'Cuando se acaba, Timmy invita a descansar. Tú puedes dar más tiempo con tu PIN.'],
  noLimit: ['No limit', 'Sin límite'], minutes: n => [`${n} minutes`, `${n} minutos`],
  about: ['About AVÁ OR', 'Sobre AVÁ OR'],
  aboutB: ['AVÁ OR was born from a girl who was told she was “too much”. Behind that was a universe waiting to be discovered. The Dragon learned to turn her fire into light; Timmy guides every child through seven worlds. The app continues what happens at the center: missions move off the screen and into family life.', 'AVÁ OR nació de una niña a la que le dijeron que era «demasiado». Detrás de eso había un universo esperando ser descubierto. La Dragona aprendió a convertir su fuego en luz; Timmy guía a cada niño por siete mundos. La app continúa lo que sucede en el centro: las misiones salen de la pantalla y llegan a la vida familiar.'],
  rooms: ['The nine spaces of the AVÁ OR center', 'Los nueve espacios del centro AVÁ OR'], princ: ['Principles', 'Principios'], labels: ['Language without labels', 'Lenguaje sin etiquetas'], insteadOf: ['Instead of', 'En lugar de'], weSay: ['We say', 'Decimos'],
  levelsT: ['The five levels', 'Los cinco niveles'],
  /* maker (Raquel) */
  mkTitle: c => [`Create ${c}’s avatar`, `Crear el avatar de ${c}`], friend: ['Friend’s name', 'Nombre del amigo'], wish: ['What the child asked for', 'Lo que pide'],
  iv: ['What the child told Timmy', 'Lo que le contó a Timmy'], history: ['Versions', 'Versiones'],
  upAv: ['Upload the finished avatar image', 'Sube la imagen terminada del avatar'], voice: ['Avatar voice', 'Voz del avatar'], test: ['Test', 'Probar'],
  noteKid: c => [`Message to ${c} (optional)`, `Mensaje para ${c} (opcional)`], deliverTo: c => [`Send to ${c} ✨`, `Enviar a ${c} ✨`],
  needAvImg: ['Choose the avatar image first.', 'Primero elige la imagen del avatar.'],
  sentOk: (c, a) => [`Done! ${c} can see ${a} now.`, `¡Listo! ${c} ya puede ver a ${a}.`], again: ['You can send a new version at any time with this same link.', 'Puedes enviar una versión nueva cuando quieras con este mismo enlace.'],
  badLink: ['This link is no longer valid. Use the link from the most recent WhatsApp message.', 'Este enlace ya no es válido. Usa el enlace del mensaje de WhatsApp más reciente.'],
  mst: { none: ['No drawing yet', 'Todavía no hay dibujo'], waiting: ['Waiting for the avatar', 'Esperando su avatar'], review: ['Sent: the child is looking at it', 'Enviado: el niño lo está viendo'], approved: ['The child approved it 💛', 'El niño lo aprobó 💛'] },
  recentAl: ['Recent alerts', 'Alertas recientes'], open: ['Open', 'Abrir'],
};
const S = {
  lang: LS.get('lang') || ((navigator.language || '').startsWith('en') ? 'en' : 'es'),
  user: null, fams: [], fam: null, view: null, chans: [], timers: [], flags: {},
  chat: [], busy: false, sound: LS.get('sound') !== '0', urls: new Map(), missions: [], obs: [],
};
const L = () => (S.view === 'child' && S.fam?.lang) || S.lang;
const pick = a => (a ? a[L() === 'es' ? 1 : 0] : '');
const t = (k, ...a) => { let v = T[k]; if (typeof v === 'function') v = v(...a); if (!v) return k; return pick(v); };
const tm = (o, k) => (o[k] ? pick(o[k]) : k);
const loc = () => (L() === 'es' ? 'es' : 'en');
const fmtDay = ms => new Date(ms).toLocaleDateString(loc(), { weekday: 'short', day: 'numeric', month: 'short' });
const fmtTime = ms => new Date(ms).toLocaleTimeString(loc(), { hour: 'numeric', minute: '2-digit' });
const fmtWhen = ms => (ms ? fmtDay(ms) + ' · ' + fmtTime(ms) : t('never'));

function toast(msg, ms = 3800) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => (el.hidden = true), ms); }
function errText(e) { const m = (e && (e.message || e.error || e)) + ''; for (const k of ['email_exists', 'bad_email', 'weak_password', 'missing_fields', 'consent_required']) if (m.includes(k)) return t('e_' + k); return t('err'); }
function app(html) { $('#app').innerHTML = html; hydrate(); }
function clearLive() { S.chans.forEach(c => { try { sb.removeChannel(c); } catch (e) {} }); S.chans = []; S.timers.forEach(clearTimeout); S.timers = []; stopListening(); endEl(); try { SS && SS.cancel(); } catch (e) {} }
function langBtns() { return `<div class="lang" role="group" aria-label="Language"><button data-a="lang" data-v="en" aria-pressed="${S.lang === 'en'}">EN</button><button data-a="lang" data-v="es" aria-pressed="${S.lang === 'es'}">ES</button></div>`; }
function topbar(title, extra = '', withLang = true) { return `<header class="top gut"><div class="wrap"><img src="img/logo.webp" alt="AVÁ OR"><div class="sp"><b>${esc(title)}</b></div>${extra}${withLang ? langBtns() : ''}</div></header>`; }
function foot() { return `<footer class="foot gut"><div class="wrap">${esc(t('notAid'))}<br>${esc(t('proto'))}</div></footer>`; }
function setHTML(sel, html) { const el = $(sel); if (el) el.innerHTML = html; return el; }
function debounce(fn, ms) { let h; return (...a) => { clearTimeout(h); h = setTimeout(() => fn(...a), ms); }; }
const stars = () => '<div class="stars s1"></div><div class="stars s2"></div><div class="stars s3"></div><div class="nebula"></div>';

/* ---- magic effects ---- */
function confetti(n = 140) {
  if (RM) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const dpr = Math.min(2, window.devicePixelRatio || 1), W = innerWidth, H = innerHeight;
  c.width = W * dpr; c.height = H * dpr; const x = c.getContext('2d'); x.scale(dpr, dpr);
  const cols = ['#ffc857', '#ff7a45', '#5cc8ff', '#5fe0b5', '#f2a7c3', '#fff1a8', '#b48cff'];
  const P = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - .5) * 80, y: H * .45, vx: (Math.random() - .5) * 13, vy: -Math.random() * 15 - 4, r: Math.random() * 6 + 4, c: cols[Math.random() * cols.length | 0], a: Math.random() * 6, s: Math.random() < .3 }));
  const t0 = performance.now();
  (function f(now) {
    const k = (now - t0) / 1000; x.clearRect(0, 0, W, H);
    for (const p of P) {
      p.vy += .42; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += .15;
      x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.globalAlpha = Math.max(0, 1 - k / 3); x.fillStyle = p.c;
      if (p.s) { x.beginPath(); for (let i = 0; i < 5; i++) { x.lineTo(Math.cos((18 + i * 72) * Math.PI / 180) * p.r, -Math.sin((18 + i * 72) * Math.PI / 180) * p.r); x.lineTo(Math.cos((54 + i * 72) * Math.PI / 180) * p.r / 2.2, -Math.sin((54 + i * 72) * Math.PI / 180) * p.r / 2.2); } x.closePath(); x.fill(); }
      else x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
      x.restore();
    }
    if (k < 3.2) requestAnimationFrame(f); else c.remove();
  })(t0);
}
function chime(kind = 'win') {
  if (!S.sound) return;
  try {
    const ac = chime.ac || (chime.ac = new (window.AudioContext || window.webkitAudioContext)());
    const notes = kind === 'win' ? [523, 659, 784, 1047] : kind === 'tap' ? [880] : [392, 523, 659, 784, 988, 1175];
    notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; o.connect(g); g.connect(ac.destination); const s = ac.currentTime + i * .09; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.12, s + .02); g.gain.exponentialRampToValueAtTime(.001, s + .5); o.start(s); o.stop(s + .55); });
  } catch (e) {}
}

/* signed image URLs for the private media bucket */
async function signed(path) {
  if (!path) return '';
  const c = S.urls.get(path);
  if (c && c.exp > Date.now()) return c.url;
  const { data, error } = await sb.storage.from('media').createSignedUrl(path, 3600);
  if (error) return '';
  S.urls.set(path, { url: data.signedUrl, exp: Date.now() + 50 * 60e3 });
  return data.signedUrl;
}
const PX = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
function img(path, alt = '', cls = '', fallback = 'img/timmy.webp') { return `<img ${cls ? `class="${cls}"` : ''} data-p="${esc(path || '')}" data-fb="${fallback}" alt="${esc(alt)}" src="${path ? PX : fallback}">`; }
function hydrate(root = document) { if (!root) return; $$('img[data-p]', root).forEach(async el => { const p = el.dataset.p; if (!p) return; const u = await signed(p); el.src = u || el.dataset.fb; el.removeAttribute('data-p'); }); }

async function shrink(file, max, prefer) {
  try {
    const bmp = await createImageBitmap(file);
    const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const b = await new Promise(r => c.toBlob(r, prefer, 0.88));
    if (b) return b;
  } catch (e) {}
  return file;
}
async function upload(fid, folder, file, max, prefer) {
  const b = await shrink(file, max, prefer);
  const type = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(b.type) ? b.type : 'image/jpeg';
  const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' }[type];
  const path = `${fid}/${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from('media').upload(path, b, { contentType: type, upsert: false });
  if (error) throw error;
  return path;
}
function fileBox(id, label) { return `<label class="drop" for="${id}"><span class="ic">${ICON.cam}</span><b>${esc(label)}</b><img id="${id}-pv" alt="" hidden></label><input id="${id}" type="file" accept="image/*" hidden>`; }
function bindPreview(id) { const i = $('#' + id); if (!i) return; i.onchange = () => { const f = i.files[0], p = $('#' + id + '-pv'); if (f && p) { p.src = URL.createObjectURL(f); p.hidden = false; chime('tap'); } }; }

/* ================= voice (free browser voice by default) ================= */
const SS = window.speechSynthesis || null;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
let rec = null, unlocked = false;
function unlockSpeech() { if (unlocked || !SS) return; unlocked = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; SS.speak(u); } catch (e) {} }
function pickVoice(lang) {
  if (!SS) return null;
  const vs = SS.getVoices(); const want = lang === 'en' ? 'en' : 'es';
  return vs.find(v => v.lang.toLowerCase().startsWith(want) && /female|mujer|paulina|monica|mónica|samantha|google/i.test(v.name)) || vs.find(v => v.lang.toLowerCase().startsWith(want)) || null;
}
function speak(text, voice, lang, force) {
  if (!SS || (!S.sound && !force) || !text) return;
  try {
    SS.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, ''));
    const v = pickVoice(lang); if (v) u.voice = v;
    u.lang = lang === 'en' ? 'en-US' : 'es-MX';
    u.pitch = PITCH[voice] || 1.2; u.rate = RATE[voice] || 1;
    u.onstart = () => { S.speaking = true; avState(); };
    u.onend = u.onerror = () => { S.speaking = false; avState(); };
    SS.speak(u);
  } catch (e) {}
}
if (SS) { try { SS.getVoices(); SS.onvoiceschanged = () => SS.getVoices(); } catch (e) {} }
function startListening(onFinal) {
  if (!SR) { toast(t('nomic')); return; }
  if (rec) { stopListening(); return; }
  try { SS && SS.cancel(); } catch (e) {}
  const r = new SR(); rec = r;
  r.lang = L() === 'en' ? 'en-US' : 'es-MX'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
  let finalText = '';
  const box = $('#say');
  r.onresult = ev => {
    let interim = '';
    for (let i = ev.resultIndex; i < ev.results.length; i++) { const x = ev.results[i]; if (x.isFinal) finalText += x[0].transcript; else interim += x[0].transcript; }
    if (box) box.value = (finalText + ' ' + interim).trim();
  };
  r.onerror = ev => { if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') toast(t('nomic')); };
  r.onend = () => { rec = null; S.listening = false; avState(); const txt = (box && box.value || finalText).trim(); if (txt) onFinal(txt); };
  try { r.start(); S.listening = true; avState(); } catch (e) { rec = null; toast(t('nomic')); }
}
function stopListening() { if (rec) { try { rec.stop(); } catch (e) {} } }
function avState() {
  const a = $('#av'); if (!a) return;
  a.classList.toggle('listening', !!S.listening); a.classList.toggle('speaking', !!S.speaking && !S.listening); a.classList.toggle('thinking', !!S.busy && !S.speaking && !S.listening);
  const st = $('#st'); if (st) st.textContent = S.listening ? t('listening') : S.busy ? t('thinking') : S.speaking ? t('speaking') : '';
  const m = $('#mic'); if (m) { const live = !!(EL && elKind === 'voice') || !!S.listening; m.classList.toggle('on', live); m.setAttribute('aria-label', live ? t('stopTalk') : t('talk')); m.title = live ? t('stopTalk') : t('talk'); }
}

/* ================= push notifications ================= */
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
function b64u(s) { const p = '='.repeat((4 - s.length % 4) % 4); const b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, c => c.charCodeAt(0)); }
async function pushState() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return isIOS && !standalone() ? 'ios' : 'no';
  if (Notification.permission === 'denied') return 'denied';
  try { const reg = await navigator.serviceWorker.getRegistration(); const s = reg && await reg.pushManager.getSubscription(); if (s && Notification.permission === 'granted') return 'on'; } catch (e) {}
  return 'off';
}
async function enablePush() {
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') { toast(t('notifDenied')); return false; }
  const reg = await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(VAPID) });
  const j = sub.toJSON();
  const { error } = await sb.rpc('save_push', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth });
  if (error) throw error;
  return true;
}
async function refreshPush() {
  try { if (Notification.permission === 'granted' && 'serviceWorker' in navigator) { const reg = await navigator.serviceWorker.getRegistration(); const s = reg && await reg.pushManager.getSubscription(); if (s) { const j = s.toJSON(); await sb.rpc('save_push', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth }); } } } catch (e) {}
}
async function notifCard() {
  const st = await pushState();
  const body = st === 'on' ? `<p class="pill mint">${esc(t('notifOk'))}</p>`
    : st === 'ios' ? `<p class="note">${esc(t('notifIOS'))}</p>`
    : st === 'no' ? `<p class="muted">${esc(t('notifNo'))}</p>`
    : st === 'denied' ? `<p class="muted">${esc(t('notifDenied'))}</p>`
    : `<p class="soft small">${esc(t('notifHint'))}</p><div><button class="btn" data-a="push">${ICON.bell} ${esc(t('notifOn'))}</button></div>`;
  return `<div class="card stack"><h3>${esc(t('notif'))}</h3>${body}</div>`;
}

/* ================= boot & routing ================= */
async function boot() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  sb.rpc('app_flags').then(({ data }) => { S.flags = data || {}; }, () => {});
  const { data } = await sb.auth.getSession();
  S.user = data.session?.user || null;
  sb.auth.onAuthStateChange((ev, session) => {
    const was = S.user?.id; S.user = session?.user || null;
    if (ev === 'SIGNED_OUT' && S.view !== 'maker' && S.view !== 'setup') route();
    else if (S.user?.id && S.user.id !== was && ev === 'SIGNED_IN' && S.view !== 'auth') route();
  });
  window.addEventListener('hashchange', () => { if (/^#(crear|setup)/.test(location.hash) || (S.view === 'maker' || S.view === 'setup')) route(); });
  route();
}
async function loadMe() {
  const { data: fams } = await sb.from('families').select(FAM_COLS).eq('parent_id', S.user.id).order('created_at');
  S.fams = fams || [];
}
async function route() {
  clearLive();
  const h = location.hash;
  if (h.startsWith('#crear-')) return makerView(h.slice(7));
  if (h.startsWith('#setup')) return setupView();
  if (!S.user) { LS.set('kid', null); return welcome(); }
  try { await loadMe(); } catch (e) { return welcome(); }
  refreshPush();
  if (S.thenKid && S.fams.length) { S.thenKid = false; LS.set('kid', S.fams[0].id); }
  const kid = LS.get('kid');
  if (kid) {
    const f = S.fams.find(x => x.id === kid);
    if (f) { S.fam = f; return childView(); }
    LS.set('kid', null);
  }
  if (S.fams.length) { const want = S.fams.find(f => f.id === LS.get('fam')) || S.fams[0]; return famView(want.id); }
  return noFamily();
}
function go(fn) { clearLive(); window.scrollTo(0, 0); fn(); }

/* ================= welcome & sign in ================= */
function orbitHTML(size = 'lg', clickable = false, prog) {
  return `<div class="orbit ${size}">${A.WORLDS.map((w, i) => {
    const lv = prog ? prog.level[w.k] : 0;
    return `<${clickable ? 'button' : 'div'} class="p" style="--a:${(i * 360 / 7 - 90).toFixed(2)}deg;--c:${w.c}" ${clickable ? `data-a="world" data-v="${w.k}" aria-label="${esc(pick(w.n))}"` : 'aria-hidden="true"'}>
      <span class="pi"><span class="ball"><img src="img/${w.img}.webp" alt="" loading="lazy"></span>${clickable ? `<span class="pl">${esc(pick(w.n))}${lv ? ` <i>${'★'.repeat(Math.max(0, lv - 1)) || '·'}</i>` : ''}</span>` : ''}</span></${clickable ? 'button' : 'div'}>`;
  }).join('')}</div>`;
}
function welcome() {
  S.view = 'welcome'; document.documentElement.lang = S.lang;
  app(`<div class="cosmos welcome">${stars()}
   <div class="hbar">${langBtns()}</div>
   <section class="hero2 gut">
     <div class="core">${orbitHTML('lg')}<div class="sun"><img src="img/dragon-logo.webp" alt=""></div></div>
     <img class="logo" src="img/logo.webp" alt="AVÁ OR">
     <p class="t1">${esc(t('tag1'))}</p><p class="t2">${esc(t('tag2'))}</p>
     <div class="who2">
       <button class="glow kidb" data-a="w-kid"><span class="ph"><img src="img/timmy-reading.webp" alt=""></span><span><b>${esc(t('iamkid'))}</b><small>${esc(t('iamkidS'))} →</small></span></button>
       <button class="glow parb" data-a="w-parent"><span class="ph"><img src="img/dragon-kids.webp" alt=""></span><span><b>${esc(t('iamparent'))}</b><small>${esc(t('iamparentS'))} →</small></span></button>
     </div>
   </section>
   <footer class="foot gut"><div class="wrap">${esc(t('notAid'))}<br>${esc(t('proto'))}</div></footer></div>`);
}
function kidGate() {
  S.view = 'gate';
  app(`<div class="cosmos">${stars()}<div class="hbar">${langBtns()}</div>
   <main class="gate gut"><div class="portalimg"><img src="img/timmy-big.webp" alt="Timmy"></div>
   <h1 class="big">${esc(t('gateT'))}</h1><p class="soft">${esc(t('gateB'))}</p>
   <button class="btn lg" data-a="gate-in">${esc(t('gateIn'))}</button><button class="btn ghost" data-a="gate-new">${esc(t('gateNew'))}</button>
   <button class="btn ghost sm" data-a="home">${ICON.back} ${esc(t('back'))}</button></main></div>`);
  setTimeout(() => speak(t('gateT') + '. ' + t('gateB'), 'timmy', S.lang), 400);
}
function authView(mode) {
  S.view = 'auth'; S.authMode = mode;
  const isNew = mode === 'new';
  app(`${topbar(t('iamparent'), `<button class="btn ghost sm" data-a="home">${esc(t('back'))}</button>`)}
  <main class="gut"><form class="auth" id="af" novalidate>
    <div class="seg"><button type="button" data-a="amode" data-v="in" aria-pressed="${!isNew}">${esc(t('signin'))}</button><button type="button" data-a="amode" data-v="new" aria-pressed="${isNew}">${esc(t('newfam'))}</button></div>
    <div class="card stack">
      ${isNew ? `<div class="field"><label for="pn">${esc(t('parentName'))}</label><input id="pn" type="text" autocomplete="name" maxlength="80"></div>
      <div class="grid2"><div class="field"><label for="cn">${esc(t('childName'))}</label><input id="cn" type="text" maxlength="60" autocomplete="off"></div>
      <div class="field"><label for="ca">${esc(t('childAge'))}</label><input id="ca" type="number" min="3" max="17" inputmode="numeric"></div></div>
      <div class="field"><label for="cl">${esc(t('lang'))}</label><select id="cl"><option value="es"${S.lang === 'es' ? ' selected' : ''}>Español</option><option value="en"${S.lang === 'en' ? ' selected' : ''}>English</option></select></div>` : ''}
      <div class="field"><label for="em">${esc(t('email'))}</label><input id="em" type="email" autocomplete="email" required></div>
      <div class="field"><label for="pw">${esc(t('password'))}</label><input id="pw" type="password" autocomplete="${isNew ? 'new-password' : 'current-password'}" required></div>
      ${isNew ? `<div class="field"><label for="pp">${esc(t('pin'))}</label><input id="pp" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off"><span class="small muted">${esc(t('pinHint'))}</span></div>
      <label class="check"><input type="checkbox" id="k1">${esc(t('c1'))}</label>
      <label class="check"><input type="checkbox" id="k2">${esc(t('c2'))}</label>
      <label class="check"><input type="checkbox" id="k3">${esc(t('c3'))}</label>` : ''}
      <p class="err" id="ae" role="alert"></p>
      <button class="btn" type="submit" id="ab">${esc(isNew ? t('createFam') : t('signin'))}</button>
    </div>
  </form></main>${foot()}`);
  $('#af').onsubmit = e => { e.preventDefault(); submitAuth(); };
}
async function submitAuth() {
  const isNew = S.authMode === 'new';
  const v = id => ($('#' + id)?.value || '').trim();
  const btn = $('#ab'), er = $('#ae'); er.textContent = '';
  const email = v('em').toLowerCase(), password = $('#pw').value;
  btn.disabled = true; btn.textContent = t('working');
  try {
    if (isNew) {
      const body = { mode: 'family', email, password, parentName: v('pn'), childName: v('cn'), childAge: v('ca'), lang: v('cl'), pin: v('pp'), consent: { guardian: $('#k1').checked, notTherapy: $('#k2').checked, monitoring: $('#k3').checked } };
      const r = await fetch(SB_URL + '/functions/v1/signup', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB_KEY }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || 'err');
    }
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw new Error(isNew ? 'err' : 'login');
    S.user = (await sb.auth.getUser()).data.user;
    location.hash = S.thenKid ? '' : '#parent';
    route();
  } catch (e) {
    er.textContent = (e.message === 'login') ? t('e_login') : errText(e);
    btn.disabled = false; btn.textContent = isNew ? t('createFam') : t('signin');
  }
}
function noFamily() {
  S.view = 'nofam';
  app(`${topbar(t('iamparent'), `<button class="btn ghost sm" data-a="signout">${esc(t('signout'))}</button>`)}<main class="gut"><div class="wrap auth"><div class="card stack"><p>${esc(t('noFam'))}</p></div></div></main>${foot()}`);
}

/* ================= progress (stars, keys, levels) ================= */
function progress(missions = S.missions, obs = S.obs) {
  const done = {}, tries = {}, nobs = {};
  for (const m of missions) { (done[m.world] = done[m.world] || new Set()).add(m.mission); tries[m.world] = (tries[m.world] || 0) + 1; }
  for (const o of obs) nobs[o.world] = (nobs[o.world] || 0) + 1;
  const level = {};
  for (const w of A.WORLDS) {
    const d = done[w.k] ? done[w.k].size : 0, a = tries[w.k] || 0;
    let l = 1; if (d >= 1) l = 2; if (d >= 3 || a >= 4) l = 3; if (l >= 3 && nobs[w.k]) l = 4;
    level[w.k] = l;
  }
  const pieces = [...new Set(missions.map(m => m.mission))].filter(id => MISSION[id]);
  return { level, done, tries, nobs, stars: missions.length, keys: Object.values(level).reduce((s, l) => s + l - 1, 0), pieces };
}
function suggestMission(prog) {
  const iv = (S.fam && S.fam.interview) || {};
  const prefer = (iv.practice || []).map(p => (A.INTERVIEW[4].o.find(o => o[1] === p || o[0] === p) || [])[2]).filter(Boolean);
  const order = [...new Set([...prefer, ...A.WORLDS.map(w => w.k).sort((a, b) => prog.level[a] - prog.level[b])])];
  for (const w of order) { const m = A.MISSIONS.find(x => x.w === w && !(prog.done[w] && prog.done[w].has(x.id))); if (m) return m; }
  return A.MISSIONS[(prog.stars * 5) % A.MISSIONS.length];
}

/* ================= child ================= */
async function childView() {
  S.view = 'child'; const f = S.fam; S.chat = []; S.ktab = 'u';
  document.documentElement.lang = f.lang;
  const [m, o] = await Promise.all([
    sb.from('mission_log').select('world,mission,feeling,created_at').eq('family_id', f.id).order('created_at').limit(2000),
    sb.from('observations').select('world,created_at').eq('family_id', f.id),
  ]);
  S.missions = m.data || []; S.obs = o.data || [];
  const live = sb.channel('kid-' + f.id).on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'families', filter: 'id=eq.' + f.id }, p => {
    const prevS = S.fam.avatar_status, prevP = S.fam.avatar_path; S.fam = { ...S.fam, ...p.new };
    if (S.view !== 'child') return;
    if (S.fam.avatar_status === 'review' && (prevS !== 'review' || S.fam.avatar_path !== prevP)) { if (!S.inMission) kidRender(); }
    else if (S.fam.avatar_status !== 'none') updateKidHead();
  }).subscribe();
  S.chans.push(live);
  usageTick(true);
  S.timers.push(setInterval(() => usageTick(false), 20000));
  kidRender();
}
function usageKey() { return 'use.' + S.fam.id + '.' + dkey(Date.now()); }
function usageTick(first) {
  if (S.view !== 'child' || document.hidden) return;
  const k = usageKey(); const used = +(LS.get(k) || 0) + (first ? 0 : 20); LS.set(k, used);
  const lim = S.fam.daily_limit; if (!lim) return;
  const bonus = +(LS.get(k + '.bonus') || 0);
  if (used >= (lim + bonus) * 60 && !S.resting) { S.resting = true; endEl(); stopListening(); kidRest(); }
}
function kidRender() {
  const f = S.fam; S.inMission = false;
  if (S.resting) return kidRest();
  const iv = f.interview || {};
  if (f.avatar_status === 'none' && !LS.get('story.' + f.id)) return kidStory(0);
  if (f.avatar_status === 'none' && !iv.done) return kidInterview(0);
  if (f.avatar_status === 'none') return kidMake();
  if (f.avatar_status === 'review' && LS.get('seen.' + f.id) !== String(f.round) + ':' + f.avatar_path) return kidReveal();
  return kidHome(S.ktab || 'u');
}
function kidFrame(inner, cls = '') { return `<div class="kid cosmos ${cls}">${stars()}${inner}</div>`; }
function kidStory(i) {
  const s = A.STORY[i], last = i === A.STORY.length - 1;
  app(kidFrame(`<main class="story gut" key="${i}">
    <div class="portalimg"><img src="img/${s.img}.webp" alt=""></div>
    <h1 class="big">${esc(pick(s.t))}</h1><p class="lead">${esc(pick(s.b))}</p>
    <div class="dotsnav">${A.STORY.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
    <div class="row c"><button class="btn lg" data-a="story" data-v="${last ? 'end' : i + 1}">${esc(last ? t('start') : t('next'))}</button>${last ? '' : `<button class="btn ghost" data-a="story" data-v="end">${esc(t('skip'))}</button>`}</div>
  </main>`));
  setTimeout(() => speak(pick(s.t) + ' ' + pick(s.b), 'timmy', S.fam.lang), 350);
}
function kidInterview(i) {
  const q = A.INTERVIEW[i]; S.ivSel = S.ivSel || {};
  const sel = S.ivSel[q.k] || [];
  app(kidFrame(`<main class="iv gut">
    <div class="guide"><img src="img/timmy.webp" alt="Timmy"><div class="bub"><small>${esc(t('ivT'))} · ${i + 1}/${A.INTERVIEW.length}</small><b>${esc(pick(q.q))}</b></div></div>
    <p class="muted small">${esc(t('ivPick'))}</p>
    <div class="chips">${q.o.map(o => `<button class="chip" data-a="ivpick" data-v="${esc(o[1])}" aria-pressed="${sel.includes(o[1])}">${esc(pick(o))}</button>`).join('')}</div>
    <div class="row c"><button class="btn lg" data-a="ivnext" data-v="${i}">${esc(t('next'))}</button><button class="btn ghost" data-a="ivnext" data-v="${i}" data-skip="1">${esc(t('skip'))}</button></div>
  </main>`));
  setTimeout(() => speak(pick(q.q), 'timmy', S.fam.lang), 250);
}
async function ivNext(i) {
  if (i < A.INTERVIEW.length - 1) return kidInterview(i + 1);
  const data = { ...S.ivSel, done: true };
  try { const { error } = await sb.rpc('save_interview', { p_family: S.fam.id, p_data: data }); if (error) throw error; S.fam.interview = data; } catch (e) { S.fam.interview = data; }
  confetti(70); chime('win'); speak(t('ivDone'), 'timmy', S.fam.lang); toast(t('ivDone'));
  kidMake();
}
function kidMake() {
  app(kidFrame(`<main class="kid-page gut"><div class="in">
    <div class="portalimg sm"><img src="img/n-create-avatar.webp" alt=""></div>
    <h1 class="big">${esc(t('mk1'))}</h1>
    <ol class="steps3"><li><b>1</b>${esc(t('mkS1'))}</li><li><b>2</b>${esc(t('mkS2'))}</li><li><b>3</b>${esc(t('mkS3'))}</li></ol>
    ${fileBox('dr', t('pick'))}
    <div class="field wide"><label for="fn">${esc(t('fname'))}</label><input id="fn" type="text" maxlength="30" autocomplete="off"></div>
    <div class="field wide"><label for="fx">${esc(t('fnote'))}</label><textarea id="fx" maxlength="600" placeholder="${esc(t('fnoteH'))}"></textarea></div>
    <button class="btn lg" data-a="kidsend" id="ks">${esc(t('sendR'))}</button></div></main>`));
  bindPreview('dr');
}
async function kidSendDrawing() {
  const f = S.fam, file = $('#dr').files[0], name = $('#fn').value.trim(), note = $('#fx').value.trim(), b = $('#ks');
  if (!file || !name) return toast(t('needPic'));
  b.disabled = true; b.textContent = t('sending');
  try {
    const path = await upload(f.id, 'drawings', file, 1600, 'image/jpeg');
    const { error } = await sb.rpc('submit_drawing', { p_family: f.id, p_path: path, p_name: name, p_note: note });
    if (error) throw error;
    S.fam = { ...f, avatar_status: 'waiting', avatar_name: name, drawing_path: path, round: 1 };
    app(kidFrame(`<main class="story gut"><div class="fly">${img(path, name, 'flyimg')}<div class="vortex"></div></div>
      <h1 class="big">${esc(t('sentT'))}</h1><p class="lead">${esc(t('sentB'))}</p>
      <button class="btn lg" data-a="ktab" data-v="u">${esc(t('myU'))} ✨</button></main>`));
    chime('magic'); confetti(90); speak(t('sentT') + ' ' + t('sentB'), 'timmy', f.lang);
  } catch (e) { toast(errText(e)); b.disabled = false; b.textContent = t('sendR'); }
}
async function kidReveal() {
  const f = S.fam;
  const { data: r } = await sb.from('avatar_rounds').select('raquel_note').eq('family_id', f.id).eq('n', f.round).maybeSingle();
  app(kidFrame(`<main class="kid-page gut"><div class="in">
    <h1 class="big shine">${esc(t('here'))}</h1>
    <div class="revealwrap"><div class="rays"></div><div class="swirl"></div><div class="reveal">${img(f.avatar_path, f.avatar_name)}</div></div>
    <div class="big name">${esc(f.avatar_name)}</div>
    ${r?.raquel_note ? `<p class="note">${esc(r.raquel_note)}</p>` : ''}
    <div class="row c"><button class="btn lg" data-a="love">${esc(t('love'))}</button><button class="btn soft" data-a="wantchange">${esc(t('change'))}</button></div>
    <div id="chg" class="stack wide" hidden>
      <div class="field"><label for="fb">${esc(t('whatchange'))}</label><textarea id="fb" maxlength="600" placeholder="${esc(t('fnoteH'))}"></textarea></div>
      ${fileBox('nd', t('newdraw'))}
      <button class="btn" data-a="sendchange" id="sc2">${esc(t('sendR'))}</button></div>
  </div></main>`, 'revealbg'));
  bindPreview('nd'); chime('magic'); setTimeout(() => confetti(120), 900);
  setTimeout(() => speak(t('hi', f.child_name, f.avatar_name), f.voice, f.lang), 1300);
}
async function kidDecision(love) {
  const f = S.fam;
  try {
    let path = null, fb = '';
    if (!love) {
      fb = $('#fb').value.trim(); const file = $('#nd').files[0];
      if (!fb && !file) return toast(t('needFb'));
      $('#sc2').disabled = true; $('#sc2').textContent = t('sending');
      if (file) path = await upload(f.id, 'drawings', file, 1600, 'image/jpeg');
    }
    const { error } = await sb.rpc('avatar_decision', { p_family: f.id, p_love: love, p_feedback: fb, p_new_path: path });
    if (error) throw error;
    LS.set('seen.' + f.id, String(f.round) + ':' + f.avatar_path);
    S.fam = love ? { ...f, avatar_status: 'approved' } : { ...f, avatar_status: 'waiting', round: f.round + 1 };
    if (love) { confetti(160); chime('win'); }
    kidHome(love ? 'c' : 'u');
  } catch (e) { toast(errText(e)); const b = $('#sc2'); if (b) { b.disabled = false; b.textContent = t('sendR'); } }
}
function kidAvatarPath() { const f = S.fam; return f.avatar_path || f.drawing_path; }
function updateKidHead() {
  const f = S.fam;
  $$('.kname').forEach(n => (n.textContent = f.avatar_name || 'AVÁ OR'));
  const bn = $('#bn'); if (bn) bn.hidden = f.avatar_status !== 'waiting';
  $$('.kav').forEach(a => { a.innerHTML = img(kidAvatarPath(), f.avatar_name); hydrate(a); });
}
function kidTop(prog) {
  const f = S.fam;
  return `<div class="kid-top gut"><div class="mini kav">${img(kidAvatarPath(), f.avatar_name)}</div><div class="kname nm">${esc(f.avatar_name || 'AVÁ OR')}</div>
    <span class="cnt" title="${esc(t('stars'))}">⭐ ${prog.stars}</span><span class="cnt" title="${esc(t('keys'))}">🔑 ${prog.keys}</span>
    <button class="icbtn" data-a="sound" aria-pressed="${S.sound}" aria-label="Sound">${ICON.sound}</button>
    <button class="icbtn" data-a="kidlock" aria-label="${esc(t('grown'))}">${ICON.lock}</button></div>`;
}
function kidNav(tab) {
  const it = [['u', '🌌', t('tabU')], ['c', '💬', t('tabC')], ['r', '🗺️', t('tabR')], ['l', '🏆', t('tabL')]];
  return `<nav class="knav">${it.map(([k, e, l]) => `<button data-a="ktab" data-v="${k}" aria-current="${tab === k}"><span>${e}</span>${esc(l)}</button>`).join('')}</nav>`;
}
function kidHome(tab) {
  S.ktab = tab; S.inMission = false;
  if (tab !== 'c') { endEl(); stopListening(); }
  const prog = progress(), f = S.fam;
  const waiting = `<div class="banner gut" id="bn" ${f.avatar_status === 'waiting' ? '' : 'hidden'}>✨ ${esc(t('waitingB', f.avatar_name || 'AVÁ'))}</div>`;
  let body = '';
  if (tab === 'u') {
    const sm = suggestMission(prog), w = WORLD[sm.w];
    body = `<div class="kbody">${waiting}<h2 class="ktitle">${esc(t('myU'))}</h2><p class="muted small c">${esc(t('tapPortal'))}</p>
      <div class="core kidcore">${orbitHTML('md', true, prog)}<button class="sun me kav" data-a="ktab" data-v="c" aria-label="${esc(t('tabC'))}">${img(kidAvatarPath(), f.avatar_name)}</button></div>
      <button class="today" data-a="mission" data-v="${sm.id}" style="--c:${w.c}"><span class="pc">${sm.piece}</span><span><small>${esc(t('today'))} · ${esc(pick(w.n))}</small><b>${esc(pick(sm.title))}</b></span><span class="btn sm">${esc(t('go'))}</span></button></div>`;
  } else if (tab === 'c') {
    body = `<div class="kbody chat"><div class="stage"><div class="av kav" id="av">${img(kidAvatarPath(), f.avatar_name)}</div><div class="status" id="st" aria-live="polite"></div></div>${waiting}
      <div class="msgs" id="msgs"><div class="in" id="mi"></div></div>
      <form class="comp" id="cf"><div class="in"><button type="button" class="mic" id="mic" data-a="mic" aria-label="${esc(t('talk'))}">${ICON.mic}</button>
      <input id="say" type="text" placeholder="${esc(t('type'))}" maxlength="800" autocomplete="off" enterkeyhint="send">
      <button class="send" type="submit" aria-label="Send">${ICON.send}</button></div></form></div>`;
  } else if (tab === 'r') {
    body = `<div class="kbody"><h2 class="ktitle">${esc(t('tabR'))}</h2>${A.WORLDS.map(w => `<section class="wsec" style="--c:${w.c}"><button class="wsh" data-a="world" data-v="${w.k}"><img src="img/${w.img}.webp" alt=""><span><b>${esc(pick(w.n))}</b><small>${esc(t('level'))} ${prog.level[w.k]} · ${esc(pick(A.LEVELS[prog.level[w.k] - 1]).split(',')[0])}</small></span></button>
      <div class="mlist">${A.MISSIONS.filter(m => m.w === w.k).map(m => missionCard(m, prog)).join('')}</div></section>`).join('')}</div>`;
  } else {
    body = `<div class="kbody"><h2 class="ktitle">${esc(t('tabL'))}</h2>
      <div class="statrow"><div><span>⭐</span><b>${prog.stars}</b><small>${esc(t('stars'))}</small></div><div><span>🔑</span><b>${prog.keys}</b><small>${esc(t('keys'))}</small></div><div><span>🧩</span><b>${prog.pieces.length}/21</b><small>${esc(t('pieces'))}</small></div></div>
      <h3 class="ksub">${esc(t('myWorld'))}</h3>
      <div class="island">${A.MISSIONS.map((m, i) => { const has = prog.pieces.includes(m.id); return `<span class="pz ${has ? 'on' : ''}" style="--d:${(i % 7) * .4}s" title="${esc(has ? pick(m.pn) : t('lockedP'))}">${has ? m.piece : '✦'}</span>`; }).join('')}</div>
      ${prog.pieces.length ? '' : `<p class="muted small c">${esc(t('lockedP'))}</p>`}
      <h3 class="ksub">${esc(t('myProg'))}</h3>
      <div class="lvls">${A.WORLDS.map(w => `<div class="lv" style="--c:${w.c}"><img src="img/${w.img}.webp" alt=""><div><b>${esc(pick(w.n))}</b><div class="bar">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= prog.level[w.k] ? 'on' : ''}"></i>`).join('')}</div><small>${esc(t('level'))} ${prog.level[w.k]} · ${esc(pick(A.LEVELS[prog.level[w.k] - 1]))}</small></div></div>`).join('')}</div>
      <p class="muted small c">${esc(t('lvl5'))}</p></div>`;
  }
  app(kidFrame(kidTop(prog) + body + kidNav(tab), 'home'));
  if (tab === 'c') initChat();
}
function missionCard(m, prog) {
  const n = S.missions.filter(x => x.mission === m.id).length;
  return `<button class="mcard ${n ? 'done' : ''}" data-a="mission" data-v="${m.id}"><span class="pc">${m.piece}</span><span class="tx2"><b>${esc(pick(m.title))}</b><small>${m.min} ${esc(t('min'))}${n ? ' · ✓ ' + esc(t('doneN', n)) : ''}</small></span><span class="arrow">›</span></button>`;
}
function kidWorld(k) {
  const w = WORLD[k], prog = progress(), lv = prog.level[k];
  S.inMission = false;
  app(kidFrame(`${kidTop(prog)}<div class="kbody">
    <div class="whero" style="--c:${w.c}"><img src="img/${w.img}.webp" alt=""><button class="icbtn bk" data-a="ktab" data-v="u" aria-label="${esc(t('back'))}">${ICON.back}</button>
      <div class="wt"><small>${esc(t('tabU'))} · ${esc(pick(w.s))}</small><h1>${esc(pick(w.n))}</h1></div></div>
    <p class="soft wp">${esc(pick(w.p))}</p>
    <div class="lvcard" style="--c:${w.c}"><b>${esc(t('level'))} ${lv} · ${esc(pick(A.LEVELS[lv - 1]))}</b><div class="bar">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= lv ? 'on' : ''}"></i>`).join('')}</div><small>${esc(pick(A.LEVELS[lv - 1].slice(2)))}</small></div>
    <h3 class="ksub">${esc(t('missions'))}</h3><div class="mlist">${A.MISSIONS.filter(m => m.w === k).map(m => missionCard(m, prog)).join('')}</div>
  </div>${kidNav('r')}`, 'home'));
  speak(pick(w.n) + '. ' + pick(w.s), 'timmy', S.fam.lang);
}
function kidMission(id) {
  const m = MISSION[id], w = WORLD[m.w]; S.inMission = true; S.mSteps = new Set();
  app(kidFrame(`<div class="kbody mission" style="--c:${w.c}">
    <div class="whero sm"><img src="img/${w.img}.webp" alt=""><button class="icbtn bk" data-a="world" data-v="${w.k}" aria-label="${esc(t('back'))}">${ICON.back}</button>
      <div class="wt"><small>${esc(pick(w.n))} · ${m.min} ${esc(t('min'))}</small><h1>${m.piece} ${esc(pick(m.title))}</h1></div></div>
    <div class="guide"><img src="img/timmy.webp" alt="Timmy"><div class="bub"><b>${esc(pick(m.intro))}</b></div></div>
    <p class="muted small c">${esc(t('stepsH'))}</p>
    <ol class="msteps">${m.steps.map((s, i) => `<li><button data-a="mstep" data-v="${i}" aria-pressed="false"><span class="ck">${i + 1}</span>${esc(pick(s))}</button></li>`).join('')}</ol>
    <div class="c"><button class="btn lg" data-a="mdid" id="mdid">${esc(t('did'))} 🎉</button></div>
  </div>`, 'home'));
  S.mission = id;
  setTimeout(() => speak(pick(m.intro), 'timmy', S.fam.lang), 300);
}
function kidFeel() {
  const m = MISSION[S.mission];
  app(kidFrame(`<main class="kid-page gut"><div class="in">
    <div class="guide"><img src="img/timmy.webp" alt="Timmy"><div class="bub"><b>${esc(t('howFelt'))}</b></div></div>
    <div class="faces">${A.FEELINGS.map(([v, e, l]) => `<button data-a="feel" data-v="${v}" aria-pressed="false"><span>${e}</span><small>${esc(pick(l))}</small></button>`).join('')}</div>
    <div class="field wide"><label for="mn">${esc(t('tell'))}</label><textarea id="mn" maxlength="500"></textarea></div>
    <button class="btn lg" data-a="msave" id="msave" disabled>${esc(t('save'))}</button>
    <p class="muted small">${m.piece} ${esc(pick(m.title))}</p></div></main>`));
  speak(t('howFelt'), 'timmy', S.fam.lang);
}
async function saveMission() {
  const m = MISSION[S.mission], feel = +S.feel, note = ($('#mn').value || '').trim(), b = $('#msave');
  b.disabled = true; b.textContent = t('working');
  const before = progress();
  try {
    const { error } = await sb.rpc('log_mission', { p_family: S.fam.id, p_world: m.w, p_mission: m.id, p_feeling: feel, p_note: note, p_title: pick(m.title) });
    if (error) throw error;
  } catch (e) { toast(t('err')); b.disabled = false; b.textContent = t('save'); return; }
  S.missions.push({ world: m.w, mission: m.id, feeling: feel, created_at: new Date().toISOString() });
  const after = progress(), w = WORLD[m.w];
  const newPiece = !before.pieces.includes(m.id), up = after.level[m.w] > before.level[m.w];
  S.inMission = false;
  app(kidFrame(`<main class="kid-page gut"><div class="in win">
    <div class="burst"><span>${m.piece}</span></div>
    <h1 class="big shine">${esc(t('winT'))}</h1>
    <div class="prize">⭐ ${esc(t('plusStar'))}</div>
    ${newPiece ? `<div class="prize">${esc(t('newPiece'))} <b>${m.piece} ${esc(pick(m.pn))}</b></div>` : ''}
    ${up ? `<div class="prize key">🔑 ${esc(t('newKey', pick(A.LEVELS[after.level[m.w] - 1]), pick(w.n)))}</div>` : ''}
    ${feel === 1 ? `<div class="help">${esc(t('upset'))}</div>` : ''}
    <div class="row c"><button class="btn lg" data-a="ktab" data-v="u">${esc(t('backU'))}</button><button class="btn soft" data-a="world" data-v="${m.w}">${esc(t('other'))}</button></div>
  </div></main>`));
  confetti(up ? 200 : 130); chime(up ? 'magic' : 'win');
  const name = S.fam.avatar_name || 'Timmy';
  speak(feel === 1 ? t('upset') : t('winT') + (up ? ' ' + t('newKey', pick(A.LEVELS[after.level[m.w] - 1]), pick(w.n)) : ''), S.fam.avatar_path ? S.fam.voice : 'timmy', S.fam.lang);
  void name;
}
function kidRest() {
  app(kidFrame(`<main class="story gut"><div class="portalimg"><img src="img/timmy-boat.webp" alt=""></div>
    <h1 class="big">${esc(t('restT'))}</h1><p class="lead">${esc(t('restB'))}</p>
    <button class="btn ghost" data-a="restmore">${esc(t('restMore'))}</button></main>`));
  speak(t('restT') + ' ' + t('restB'), 'timmy', S.fam.lang);
}

/* ----- chat with the avatar ----- */
async function initChat() {
  const f = S.fam;
  $('#cf').onsubmit = e => { e.preventDefault(); const v = $('#say').value.trim(); if (v) sendChat(v); };
  const { data } = await sb.from('messages').select('id,sender,body,risk,is_error,created_at').eq('family_id', f.id).order('created_at', { ascending: false }).limit(60);
  S.chat = (data || []).reverse();
  if (!S.chat.length) {
    const hi = t('hi', f.child_name, f.avatar_name || 'AVÁ');
    S.chat.push({ sender: 'avatar', body: hi, created_at: new Date().toISOString(), local: true });
    setTimeout(() => speak(hi, f.voice, f.lang), 400);
  }
  drawChat();
}
function drawChat() {
  const mi = $('#mi'); if (!mi) return;
  let last = '', h = '';
  for (const m of S.chat) {
    const d = dkey(m.created_at); if (d !== last) { h += `<div class="dayl">${esc(fmtDay(m.created_at))}</div>`; last = d; }
    h += `<div class="b ${m.sender === 'child' ? 'c' : 'a'}${m.is_error ? ' err' : ''}">${esc(m.body)}</div>`;
    if (m.help) h += `<div class="help">${esc(t('helpT'))}</div>`;
  }
  if (S.busy) h += `<div class="b a"><span class="dots"><i></i><i></i><i></i></span></div>`;
  mi.innerHTML = h; const box = $('#msgs'); if (box) box.scrollTop = box.scrollHeight;
}
let EL = null, elKind = null, elStarting = null, elLib = null;
function loadEl() {
  if (window.ElevenLabsClient) return Promise.resolve(window.ElevenLabsClient);
  if (elLib) return elLib;
  elLib = new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = 'vendor/elevenlabs-client-1.44.1.js'; sc.onload = () => ok(window.ElevenLabsClient); sc.onerror = () => { elLib = null; no(new Error('lib')); }; document.head.appendChild(sc); });
  return elLib;
}
function endEl() { const c = EL; EL = null; elKind = null; elStarting = null; S.listening = false; S.speaking = false; S.busy = false; if (c) c.endSession().catch(() => {}); avState(); }
function memoryText() {
  const f = S.fam, iv = f.interview || {}, en = f.lang === 'en';
  const about = ['likes', 'talents', 'dream', 'people', 'practice', 'helps'].filter(k => iv[k] && iv[k].length).map(k => `${pick(T.ivK[k])}: ${iv[k].join(', ')}`).join('; ');
  const recent = S.missions.slice(-3).map(m => MISSION[m.mission] && pick(MISSION[m.mission].title)).filter(Boolean).join(', ');
  const lines = (S.chat || []).filter(m => !m.local && !m.is_error).slice(-16)
    .map(m => (m.sender === 'child' ? f.child_name : (f.avatar_name || 'AVÁ')) + ': ' + m.body.replace(/\s+/g, ' ').slice(0, 220));
  const head = (about ? (en ? 'About the child: ' : 'Sobre el niño: ') + about + '\n' : '') + (recent ? (en ? 'Recent missions: ' : 'Misiones recientes: ') + recent + '\n' : '');
  return (head + (lines.length ? lines.join('\n') : (en ? '(This is your first chat together.)' : '(Esta es su primera plática juntos.)'))).slice(-2600);
}
async function logChat(sender, body, voice) {
  const f = S.fam; if (!f || !body) return;
  try { const { data } = await sb.rpc('log_chat', { p_family: f.id, p_sender: sender, p_body: body, p_voice: !!voice }); if (data && data.urgent) showHelp(); } catch (e) {}
}
function showHelp() { const last = [...S.chat].reverse().find(m => m.sender === 'child'); if (last && !last.help) { last.help = true; drawChat(); } }
async function startEl(voice) {
  if (EL && (elKind === 'voice' || !voice)) return EL;
  if (elStarting) await elStarting.catch(() => {});
  if (EL && elKind === 'text' && voice) endEl();
  if (EL) return EL;
  const f = S.fam, en = f.lang === 'en';
  S.busy = true; avState(); const st = $('#st'); if (st) st.textContent = t('connecting');
  elStarting = (async () => {
    const lib = await loadEl();
    const fresh = !(S.chat || []).some(m => !m.local);
    const opts = {
      agentId: EL_AGENT, connectionType: 'websocket', textOnly: !voice,
      dynamicVariables: { child_name: f.child_name, child_age: String(f.child_age || ''), avatar_name: f.avatar_name || 'AVÁ', lang_name: en ? 'English' : 'Spanish (Latin American)', memory: memoryText(), greeting: voice ? (en ? `Hi ${f.child_name}! It's me, ${f.avatar_name || 'AVÁ'}. How are you today?` : `¡Hola, ${f.child_name}! Soy ${f.avatar_name || 'AVÁ'}. ¿Cómo estás hoy?`) : ' ' },
      overrides: { agent: { language: en ? 'en' : 'es' }, tts: { voiceId: EL_VOICE[f.voice] || EL_VOICE.airy }, conversation: { textOnly: !voice } },
      clientTools: {
        report_feeling: async (p) => {
          try { const { data } = await sb.rpc('log_feeling', { p_family: f.id, p_mood: p.mood || 'unknown', p_risk: p.risk || 'none', p_reason: p.reason || '', p_topics: p.topics || '' }); if (data && data.urgent) showHelp(); } catch (e) {}
          return 'ok';
        },
      },
      onMessage: (m) => {
        const text = (m && m.message || '').trim(); if (!text || !/[\p{L}\p{N}]/u.test(text)) return;
        if (m.source === 'user') { if (elKind === 'voice') { S.chat.push({ sender: 'child', body: text, created_at: new Date().toISOString(), voice: true }); logChat('child', text, true); } }
        else { S.busy = false; S.chat.push({ sender: 'avatar', body: text, created_at: new Date().toISOString() }); logChat('avatar', text, elKind === 'voice'); if (elKind !== 'voice') speak(text, f.voice, f.lang); }
        drawChat(); avState();
      },
      onModeChange: ({ mode }) => { if (elKind !== 'voice') return; S.speaking = mode === 'speaking'; S.listening = mode === 'listening'; S.busy = false; avState(); },
      onDisconnect: () => { if (EL) { EL = null; elKind = null; } S.listening = S.speaking = S.busy = false; avState(); },
      onError: (msg) => { console.warn('avatar error', msg); },
    };
    void fresh;
    const c = await lib.Conversation.startSession(opts);
    EL = c; elKind = voice ? 'voice' : 'text';
    return c;
  })();
  try { return await elStarting; }
  catch (e) { console.warn(e); S.busy = false; avState(); toast(/permission|NotAllowed|microphone/i.test(String(e)) ? t('nomic') : t('aiOff')); return null; }
  finally { elStarting = null; if (elKind !== 'voice') S.busy = false; avState(); }
}
async function toggleTalk() {
  unlockSpeech();
  if (S.flags.premium_voice) {
    if (EL && elKind === 'voice') { endEl(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast(t('nomic')); return; }
    await startEl(true); return;
  }
  if (S.listening) { stopListening(); return; }
  startListening(txt => sendChat(txt));
}
async function sendChat(text) {
  if (!text) return;
  unlockSpeech();
  $('#say').value = '';
  S.chat.push({ sender: 'child', body: text, created_at: new Date().toISOString() });
  drawChat();
  await logChat('child', text, false);
  const c = await startEl(false);
  if (!c) { S.chat.push({ sender: 'avatar', body: t('aiOff'), created_at: new Date().toISOString(), is_error: true, local: true }); drawChat(); return; }
  S.busy = true; drawChat(); avState();
  try { c.sendUserMessage(text); } catch (e) { S.busy = false; avState(); toast(t('aiOff')); }
  S.timers.push(setTimeout(() => { if (S.busy) { S.busy = false; drawChat(); avState(); } }, 30000));
}
function pinModal(onOk) {
  const m = $('#modal');
  m.innerHTML = `<form class="card stack" id="pf"><h3>${esc(t('grown'))}</h3><div class="field"><label for="pin">${esc(t('pinAsk'))}</label><input id="pin" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off"></div><p class="err" id="pe"></p><div class="row"><button class="btn" type="submit">${esc(t('ok'))}</button><button class="btn ghost" type="button" data-a="closemodal">${esc(t('cancel'))}</button></div></form>`;
  m.hidden = false; $('#pin').focus();
  $('#pf').onsubmit = async e => {
    e.preventDefault();
    const { data, error } = await sb.rpc('verify_pin', { p_family: S.fam.id, p_pin: $('#pin').value });
    if (error || !data) { $('#pe').textContent = t('badpin'); $('#pin').value = ''; return; }
    m.hidden = true; onOk();
  };
}

/* ================= family dashboard (parent) ================= */
async function famView(fid) {
  S.view = 'fam'; S.fid = fid; LS.set('fam', fid); document.documentElement.lang = S.lang;
  const switcher = S.fams.length > 1 ? `<select id="fsw" aria-label="Child" style="width:auto;min-height:38px">${S.fams.map(f => `<option value="${f.id}"${f.id === fid ? ' selected' : ''}>${esc(f.child_name)}</option>`).join('')}</select>` : '';
  app(`${topbar(t('iamparent'), switcher + `<button class="btn ghost sm" data-a="signout">${esc(t('signout'))}</button>`)}
   <main class="gut"><div class="wrap dash">
    <div id="fv-head"></div><div id="fv-alerts"></div>
    <div class="grid2"><div class="stack"><div id="fv-report"></div><div id="fv-mood"></div></div><div class="stack"><div id="fv-worlds"></div><div id="fv-next"></div></div></div>
    <div class="grid2"><div class="stack"><div id="fv-iv"></div><div id="fv-obs"></div></div><div class="stack"><div id="fv-avatar"></div><div id="fv-set"></div></div></div>
    <div id="fv-conv"></div><div id="fv-about"></div>
   </div></main>${foot()}`);
  const sw = $('#fsw'); if (sw) sw.onchange = () => go(() => famView(sw.value));
  await loadFam();
  if (!S.fam) return;
  drawHead(); drawAlerts(); drawReport(); drawMoodConv(); drawWorlds(); drawIv(); drawObs(); drawAvatar(); drawSettings(); drawAbout();
  const rl = debounce(async what => { await loadFam(); if (!S.fam) return; drawHead(); if (what.has('alerts')) drawAlerts(); if (what.has('reports')) drawReport(); if (what.has('messages')) drawMoodConv(); if (what.has('avatar')) drawAvatar(); if (what.has('missions')) { drawWorlds(); drawObs(); } what.clear(); }, 400);
  const pending = new Set();
  const ch = sb.channel('fam-' + fid);
  for (const [tb, key] of [['messages', 'messages'], ['alerts', 'alerts'], ['reports', 'reports'], ['avatar_rounds', 'avatar'], ['mission_log', 'missions']])
    ch.on('postgres_changes', { event: '*', schema: 'public', table: tb, filter: 'family_id=eq.' + fid }, () => { pending.add(key); rl(pending); });
  ch.on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'families', filter: 'id=eq.' + fid }, p => { const st = S.fam && S.fam.avatar_status; if (p.new.avatar_status !== st || p.new.round !== S.fam.round) pending.add('avatar'); rl(pending); });
  ch.subscribe(); S.chans.push(ch);
}
async function loadFam() {
  const fid = S.fid;
  const [f, al, rp, rd, ms, ob] = await Promise.all([
    sb.from('families').select(FAM_COLS).eq('id', fid).maybeSingle(),
    sb.from('alerts').select('*').eq('family_id', fid).order('created_at', { ascending: false }).limit(20),
    sb.from('reports').select('*').eq('family_id', fid).order('created_at', { ascending: false }).limit(12),
    sb.from('avatar_rounds').select('*').eq('family_id', fid).order('n', { ascending: false }),
    sb.from('mission_log').select('world,mission,feeling,note,created_at').eq('family_id', fid).order('created_at').limit(2000),
    sb.from('observations').select('id,world,body,created_at').eq('family_id', fid).order('created_at', { ascending: false }),
  ]);
  if (!f.data) { app(`${topbar('AVÁ OR')}<main class="gut"><div class="wrap empty">${esc(t('err'))}</div></main>`); S.fam = null; return; }
  S.fam = f.data; S.alerts = al.data || []; S.reports = rp.data || []; S.rounds = rd.data || []; S.missions = ms.data || []; S.obs = ob.data || [];
}
function drawHead() {
  const f = S.fam, prog = progress();
  setHTML('#fv-head', `<div class="kidhead"><div class="ph">${img(f.avatar_path || f.drawing_path, f.avatar_name)}</div>
   <div class="stack" style="gap:4px;flex:1"><h1>${esc(f.child_name)}</h1><div class="row small soft"><span>${esc(t('ageN', f.child_age))}</span>
   <span class="pill ${f.avatar_status === 'approved' ? 'mint' : f.avatar_status === 'waiting' ? 'gold' : 'blue'}">${esc(f.avatar_name ? f.avatar_name + ' · ' : '')}${esc(tm(T.st, f.avatar_status))}</span>
   <span>⭐ ${prog.stars} · 🔑 ${prog.keys} · 🧩 ${prog.pieces.length}/21</span>
   <span>${esc(t('lastTalk'))}: ${esc(fmtWhen(f.last_child_at && Date.parse(f.last_child_at)))}</span></div></div>
   <button class="btn" data-a="openkid">${ICON.kid} ${esc(t('openkid'))}</button></div>`);
  hydrate($('#fv-head'));
}
function drawAlerts() {
  const open = (S.alerts || []).filter(a => !a.seen_parent);
  setHTML('#fv-alerts', open.length ? `<section class="sec"><h2>${esc(t('alerts'))} <span class="badge">${open.length}</span></h2>${open.map(a => `
   <div class="alert"><div class="row"><b>${esc(fmtWhen(Date.parse(a.created_at)))}</b><span class="pill red">${esc(a.reason)}</span></div>
   <div class="small soft">${/^(Misión|Mission): /.test(a.excerpt || '') ? esc(a.excerpt) : `${esc(t('childWrote'))}: <q>${esc(a.excerpt)}</q>`}</div>
   ${a.reply ? `<div class="small soft">${esc(t('avReplied'))}: ${esc(a.reply)}</div>` : ''}
   <div><button class="btn sm red" data-a="seen" data-v="${a.id}">${esc(t('seen'))}</button></div></div>`).join('')}</section>` : '');
}
function reportHTML(r) {
  const c = r.content || {}; const li = a => (a && a.length ? `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '');
  return `<div class="report"><h3>${esc(c.headline || '')}</h3><p class="small muted">${esc(fmtDay(Date.parse(r.period_start)))} – ${esc(fmtDay(Date.parse(r.period_end)))}</p>
   <p>${esc(c.summary || '')}</p>${c.mood_trend ? `<div><h4>${esc(t('trend'))}</h4><p class="soft">${esc(c.mood_trend)}</p></div>` : ''}
   ${c.highlights?.length ? `<div><h4>${esc(t('hl'))}</h4>${li(c.highlights)}</div>` : ''}${c.themes?.length ? `<div><h4>${esc(t('th'))}</h4>${li(c.themes)}</div>` : ''}
   ${c.at_home?.length ? `<div><h4>${esc(t('homeI'))}</h4>${li(c.at_home)}</div>` : ''}${c.keep_an_eye?.length ? `<div><h4>${esc(t('watch'))}</h4>${li(c.keep_an_eye)}</div>` : ''}
   ${c.talk_starters?.length ? `<div><h4>${esc(t('ask'))}</h4>${li(c.talk_starters)}</div>` : ''}</div>`;
}
function drawReport(sel) {
  const rs = S.reports || [], cur = rs.find(r => r.id === sel) || rs[0], f = S.fam;
  const base = rs[0] ? Date.parse(rs[0].created_at) : Date.parse(f.created_at);
  const next = new Date(Math.max(base + 7 * DAY, Date.now()));
  setHTML('#fv-report', `<section class="card stack"><h2>${esc(t('weekly'))}</h2>
   ${cur ? reportHTML(cur) : `<p class="muted">${esc(t('noreport'))}</p>`}
   <p class="small muted">${esc(t('nextUp', fmtDay(next)))}</p>
   <div><button class="btn soft sm" data-a="prep" id="prep">${esc(t('prepare'))}</button></div>
   ${rs.length > 1 ? `<div class="stack"><h4 style="margin:0;color:var(--mute)">${esc(t('older'))}</h4><div class="hist">${rs.map(r => `<button data-a="rep" data-v="${r.id}">${esc(fmtDay(Date.parse(r.period_start)))} – ${esc(fmtDay(Date.parse(r.period_end)))} · ${esc((r.content || {}).headline || '')}</button>`).join('')}</div></div>` : ''}</section>`);
}
async function prepReport() {
  const b = $('#prep'); b.disabled = true; b.innerHTML = `<span class="spin"></span> ${esc(t('preparing'))}`;
  try {
    const { data, error } = await sb.functions.invoke('reports', { body: { familyId: S.fam.id } });
    if (error) throw error;
    if (data.skipped === 'no_messages') toast(t('nomsgs')); else if (!data.ok) throw new Error('x');
    const { data: rp } = await sb.from('reports').select('*').eq('family_id', S.fam.id).order('created_at', { ascending: false }).limit(12);
    S.reports = rp || []; drawReport();
  } catch (e) { toast(t('err')); drawReport(); }
}
async function drawMoodConv(day) {
  const f = S.fam;
  const { data } = await sb.from('messages').select('id,sender,body,mood,risk,is_error,created_at').eq('family_id', f.id).order('created_at', { ascending: false }).limit(800);
  const msgs = (data || []).reverse(); S.msgs = msgs;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let mood = '';
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today.getTime() - i * DAY), k = dkey(d);
    const ms = msgs.filter(m => m.sender === 'child' && dkey(m.created_at) === k && m.mood && m.mood !== 'unknown');
    const cnt = {}; ms.forEach(m => (cnt[m.mood] = (cnt[m.mood] || 0) + 1));
    const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0];
    const md = top ? top[0] : 'unknown';
    mood += `<div><span>${esc(d.toLocaleDateString(loc(), { weekday: 'short' }))}</span><i style="background:${MOODS[md]}"></i><b>${esc(tm(MOODL, md))}</b></div>`;
  }
  setHTML('#fv-mood', `<section class="card stack"><h2>${esc(t('moodweek'))}</h2><div class="moods">${mood}</div></section>`);
  const days = [...new Set(msgs.map(m => dkey(m.created_at)))].reverse();
  const sel = day && days.includes(day) ? day : days[0];
  const list = msgs.filter(m => dkey(m.created_at) === sel);
  setHTML('#fv-conv', `<section class="card stack"><h2>${esc(t('conv'))}</h2>${days.length ? `
   <div class="days" role="tablist">${days.slice(0, 30).map(d => `<button role="tab" data-a="day" data-v="${d}" aria-selected="${d === sel}">${esc(fmtDay(Date.parse(d + 'T12:00:00')))}</button>`).join('')}</div>
   <div class="tx">${list.map(m => `<div class="b ${m.sender === 'child' ? 'c' : 'a'}${m.is_error ? ' err' : ''}">${esc(m.body)}</div><div class="small muted" style="align-self:${m.sender === 'child' ? 'flex-end' : 'flex-start'};margin-top:-6px">${esc(fmtTime(Date.parse(m.created_at)))}${m.sender === 'child' && m.mood && m.mood !== 'unknown' ? ' · ' + esc(tm(MOODL, m.mood)) : ''}</div>${m.risk === 'urgent' ? `<div class="flag">⚠ ${esc(t('alerts'))}</div>` : ''}`).join('')}</div>` : `<p class="muted">${esc(t('nomsgs'))}</p>`}</section>`);
  const tx = $('.tx'); if (tx) tx.scrollTop = tx.scrollHeight;
}
function drawWorlds() {
  const f = S.fam, prog = progress();
  const recent = S.missions.slice(-6).reverse();
  setHTML('#fv-worlds', `<section class="card stack"><h2>${esc(t('worldsT', f.child_name))}</h2>
   <div class="lvls adult">${A.WORLDS.map(w => `<div class="lv" style="--c:${w.c}"><img src="img/${w.img}.webp" alt=""><div><b>${esc(pick(w.n))} <small class="muted">· ${esc(pick(w.s))}</small></b><div class="bar">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= prog.level[w.k] ? 'on' : ''}"></i>`).join('')}</div><small>${esc(t('level'))} ${prog.level[w.k]} · ${esc(pick(A.LEVELS[prog.level[w.k] - 1]))}${prog.tries[w.k] ? ` · ${prog.tries[w.k]} ${esc(t('missions').toLowerCase())}` : ''}</small></div></div>`).join('')}</div>
   <h4 class="h4">${esc(t('recentM'))}</h4>
   ${recent.length ? `<div class="mrec">${recent.map(m => { const x = MISSION[m.mission]; const fe = A.FEELINGS.find(z => z[0] === m.feeling); return x ? `<div><span>${x.piece}</span><span class="tx2"><b>${esc(pick(x.title))}</b><small>${esc(fmtWhen(Date.parse(m.created_at)))}${fe ? ' · ' + fe[1] + ' ' + esc(pick(fe[2])) : ''}</small>${m.note ? `<small class="soft">“${esc(m.note)}”</small>` : ''}</span></div>` : ''; }).join('')}</div>` : `<p class="muted small">${esc(t('noMissions'))}</p>`}
   <details class="lvhelp"><summary>${esc(t('levelsT'))}</summary><ol>${A.LEVELS.map(l => `<li><b>${esc(pick(l))}</b> · ${esc(pick(l.slice(2)))}</li>`).join('')}</ol></details></section>`);
  const sm = suggestMission(prog), w = WORLD[sm.w];
  setHTML('#fv-next', `<section class="card stack nextc" style="--c:${w.c}"><h3>🧭 ${esc(t('nextStep'))}</h3><p>${esc(t('nextTxt', f.child_name, pick(w.n), pick(sm.title)))}</p><ol class="small soft">${sm.steps.map(s => `<li>${esc(pick(s))}</li>`).join('')}</ol></section>`);
}
function drawIv() {
  const f = S.fam, iv = f.interview || {};
  const rows = ['likes', 'talents', 'dream', 'people', 'practice', 'helps'].filter(k => iv[k] && iv[k].length);
  const show = v => { const q = A.INTERVIEW.find(q2 => q2.o.some(o => o[1] === v)); const o = q && q.o.find(o2 => o2[1] === v); return o ? pick(o) : v; };
  setHTML('#fv-iv', `<section class="card stack"><h3>💛 ${esc(t('strengths', f.child_name))}</h3>${rows.length ? `<dl class="ivl">${rows.map(k => `<dt>${esc(tm(T.ivK, k))}</dt><dd>${iv[k].map(v => `<span class="pill">${esc(show(v))}</span>`).join(' ')}</dd>`).join('')}</dl>` : `<p class="muted small">${esc(t('noIv', f.child_name))}</p>`}</section>`);
}
function drawObs() {
  const f = S.fam;
  setHTML('#fv-obs', `<section class="card stack"><h3>👀 ${esc(t('obsT'))}</h3><p class="small soft">${esc(t('obsH', f.child_name))}</p>
   <form class="stack" id="obf"><div class="field"><label for="obw">${esc(t('obsW'))}</label><select id="obw">${A.WORLDS.map(w => `<option value="${w.k}">${esc(pick(w.n))} · ${esc(pick(w.s))}</option>`).join('')}</select></div>
   <div class="field"><label for="obb">${esc(t('obsB'))}</label><textarea id="obb" maxlength="600"></textarea></div><div><button class="btn sm" type="submit">${esc(t('obsAdd'))}</button></div></form>
   ${S.obs.length ? `<h4 class="h4">${esc(t('obsList'))}</h4><div class="mrec">${S.obs.slice(0, 8).map(o => `<div><span>${WORLD[o.world] ? `<img class="wdot" src="img/${WORLD[o.world].img}.webp" alt="">` : ''}</span><span class="tx2"><b>${esc(pick(WORLD[o.world]?.n))}</b><small class="soft">${esc(o.body)}</small><small>${esc(fmtWhen(Date.parse(o.created_at)))}</small></span></div>`).join('')}</div>` : ''}</section>`);
  $('#obf').onsubmit = async e => {
    e.preventDefault(); const body = $('#obb').value.trim(); if (!body) return;
    const { error } = await sb.from('observations').insert({ family_id: f.id, world: $('#obw').value, body });
    if (error) return toast(t('err'));
    toast(t('saved')); await loadFam(); drawObs(); drawWorlds(); drawHead();
  };
}
function drawAvatar() {
  const f = S.fam, rs = S.rounds || [];
  const rounds = rs.map(r => `<div class="round">${img(r.drawing_path, t('drawing'))}<div class="x"><b>${esc(t('round'))} ${r.n} · <span class="pill">${esc(tm(T.rst, r.status))}</span></b>
     ${r.child_note ? `<span>${esc(t('childSaid'))}: ${esc(r.child_note)}</span>` : ''}${r.feedback ? `<span>${esc(t('childFb'))}: ${esc(r.feedback)}</span>` : ''}${r.raquel_note ? `<span>${esc(t('rqNote'))}: ${esc(r.raquel_note)}</span>` : ''}
     <span class="small muted">${esc(fmtWhen(Date.parse(r.created_at)))}</span></div>${r.avatar_path ? img(r.avatar_path, 'Avatar') : '<div class="thumb"></div>'}</div>`).join('');
  setHTML('#fv-avatar', `<section class="card stack"><h3>${esc(t('avatar'))} <span class="pill ${f.avatar_status === 'waiting' ? 'gold' : ''}">${esc(tm(T.st, f.avatar_status))}</span></h3>
    <p class="small soft">${esc(t('avHow', f.child_name))}</p>${rs.length ? `<div class="rounds">${rounds}</div>` : ''}</section>`);
  hydrate($('#fv-avatar'));
}
async function drawSettings() {
  const f = S.fam, lim = f.daily_limit || 0;
  setHTML('#fv-set', `<section class="card stack"><h3>${esc(t('famset'))}</h3>
    <dl class="kv"><dt>${esc(t('code'))}</dt><dd>${esc(f.code)}</dd></dl>
    <form class="row" id="npf"><input id="np" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="${esc(t('newpin'))}" style="width:180px" autocomplete="off"><button class="btn soft sm" type="submit">${esc(t('savePin'))}</button></form>
    <div class="field"><label for="dl2">⏳ ${esc(t('limitT'))}</label><div class="row"><select id="dl2" style="width:auto">${[0, 15, 20, 30, 45, 60, 90].map(n => `<option value="${n}"${n === lim ? ' selected' : ''}>${esc(n ? t('minutes', n) : t('noLimit'))}</option>`).join('')}</select><button class="btn soft sm" data-a="savelimit">${esc(t('save'))}</button></div><span class="small muted">${esc(t('limitH'))}</span></div>
   </section>${await notifCard()}`);
  if (!$('#npf')) return;
  $('#npf').onsubmit = async e => { e.preventDefault(); const { error } = await sb.rpc('set_pin', { p_family: f.id, p_pin: $('#np').value }); toast(error ? t('e_missing_fields') : t('saved')); if (!error) $('#np').value = ''; };
}
function drawAbout() {
  setHTML('#fv-about', `<section class="card stack about"><h2>✨ ${esc(t('about'))}</h2>
   <div class="aboutstory"><img src="img/dragon-kids.webp" alt=""><div class="stack"><p class="lead2">${esc(t('tag1'))}</p><p class="soft">${esc(t('aboutB'))}</p></div></div>
   <h3>${esc(t('rooms'))}</h3>
   <div class="rooms">${A.ROOMS.map(r => `<figure class="room2"><img src="img/${r.img}.webp" alt="${esc(r.n)}" loading="lazy"><figcaption><b>${esc(r.n)}</b><small>${esc(pick(r.s))}</small><span>${esc(pick(r.g))}</span></figcaption></figure>`).join('')}</div>
   <div class="grid2"><div class="stack"><h3>${esc(t('princ'))}</h3><ul class="princ">${A.PRINCIPLES.map(([h, b]) => `<li><b>${esc(pick(h))}</b><span>${esc(pick(b))}</span></li>`).join('')}</ul></div>
   <div class="stack"><h3>${esc(t('labels'))}</h3><table class="lf"><thead><tr><th>${esc(t('insteadOf'))}</th><th>${esc(t('weSay'))}</th></tr></thead><tbody>${A.LABELFREE.map(([a, b]) => `<tr><td>${esc(pick(a))}</td><td>${esc(pick(b))}</td></tr>`).join('')}</tbody></table></div></div>
  </section>`);
}

/* ================= Raquel's one-tap page (from WhatsApp) ================= */
async function makerCall(body) {
  const r = await fetch(SB_URL + '/functions/v1/maker', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB_KEY }, body: JSON.stringify(body) });
  return r.json().catch(() => ({ error: 'server_error' }));
}
async function makerView(token, flash) {
  S.view = 'maker'; S.token = token; document.documentElement.lang = S.lang;
  app(`<div class="cosmos maker">${stars()}${topbar('AVÁ OR')}<main class="gut"><div class="wrap dash"><div class="empty"><span class="spin"></span></div></div></main></div>`);
  const d = await makerCall({ token }).catch(() => ({ error: 'server_error' }));
  if (!d.ok) { app(`<div class="cosmos maker">${stars()}${topbar('AVÁ OR')}<main class="gut"><div class="wrap auth"><div class="card stack"><p>${esc(t(d.error === 'bad_link' ? 'badLink' : 'err'))}</p></div></div></main></div>`); return; }
  S.mk = d; const f = d.family, c = f.child_name, iv = f.interview || {};
  const show = v => { const q = A.INTERVIEW.find(q2 => q2.o.some(o => o[1] === v)); const o = q && q.o.find(o2 => o2[1] === v); return o ? pick(o) : v; };
  const cur = d.rounds[0] || {};
  app(`<div class="cosmos maker">${stars()}${topbar('AVÁ OR')}
   <main class="gut"><div class="wrap dash">
    <div class="mkhead"><div><small class="muted">🎨 ${esc(tm(T.mst, f.status))}</small><h1>${esc(t('mkTitle', c))}</h1><p class="soft">${esc(t('ageN', f.child_age))} · ${esc(t('friend'))}: <b>${esc(f.avatar_name || '—')}</b></p></div></div>
    ${flash ? `<div class="card okc">${esc(t('sentOk', c, f.avatar_name || 'AVÁ'))}<br><small>${esc(t('again'))}</small></div>` : ''}
    <div class="grid2">
     <section class="card stack"><h3>${esc(t('drawing'))}</h3>${d.drawing ? `<a href="${esc(d.drawing)}" target="_blank" rel="noopener"><img class="bigdraw" src="${esc(d.drawing)}" alt="${esc(t('drawing'))}"></a>` : ''}
      ${cur.child_note ? `<div><span class="lbl">${esc(t('wish'))}</span><p class="note">${esc(cur.child_note)}</p></div>` : ''}
      ${d.rounds.filter(r => r.feedback).map(r => `<div><span class="lbl">${esc(t('childFb'))} · ${esc(t('round'))} ${r.n - 1}</span><p class="note">${esc(r.feedback)}</p></div>`).join('')}
      ${Object.keys(iv).some(k => Array.isArray(iv[k]) && iv[k].length) ? `<div><span class="lbl">${esc(t('iv'))}</span><dl class="ivl">${['likes', 'talents', 'dream', 'people', 'helps'].filter(k => iv[k] && iv[k].length).map(k => `<dt>${esc(tm(T.ivK, k))}</dt><dd>${iv[k].map(v => `<span class="pill">${esc(show(v))}</span>`).join(' ')}</dd>`).join('')}</dl></div>` : ''}
     </section>
     <section class="card stack"><h3>${esc(t('upAv'))}</h3>
      ${fileBox('ai', t('upAv'))}
      <div class="field"><span class="lbl">${esc(t('voice'))}</span><div class="voices">${VOICES.map(([id, en, es]) => `<label><input type="radio" name="vo" value="${id}"${(f.voice || 'airy') === id ? ' checked' : ''}> ${esc(L() === 'es' ? es : en)}</label>`).join('')}</div>
      <div><button class="btn ghost sm" data-a="mktest">${ICON.sound} ${esc(t('test'))}</button></div></div>
      <div class="field"><label for="rn">${esc(t('noteKid', c))}</label><textarea id="rn" maxlength="400"></textarea></div>
      <button class="btn lg" data-a="mkdeliver" id="dl">${esc(t('deliverTo', c))}</button>
      ${d.alerts.length ? `<div class="stack"><span class="lbl">⚠ ${esc(t('recentAl'))}</span>${d.alerts.map(a => `<div class="small soft">${esc(fmtWhen(Date.parse(a.created_at)))} · ${esc(a.reason)}</div>`).join('')}</div>` : ''}
     </section></div>
    ${d.rounds.some(r => r.avatar) ? `<section class="card stack"><h3>${esc(t('history'))}</h3><div class="vers">${d.rounds.filter(r => r.avatar).map(r => `<figure><img src="${esc(r.avatar)}" alt=""><figcaption>${esc(t('round'))} ${r.n} · ${esc(tm(T.rst, r.status))}</figcaption></figure>`).join('')}</div></section>` : ''}
   </div></main>${foot()}</div>`);
  bindPreview('ai');
  if (flash) confetti(120);
}
async function makerDeliver() {
  const file = $('#ai').files[0], b = $('#dl'), f = S.mk.family;
  if (!file) return toast(t('needAvImg'));
  b.disabled = true; b.textContent = t('sending');
  try {
    const blob = await shrink(file, 1024, 'image/webp');
    const dataUrl = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); });
    const voice = ($('input[name=vo]:checked') || {}).value || 'airy';
    const r = await makerCall({ token: S.token, action: 'deliver', image: dataUrl, voice, note: $('#rn').value.trim() });
    if (!r.ok) throw new Error(r.error || 'x');
    chime('magic'); window.scrollTo(0, 0); makerView(S.token, true);
  } catch (e) { toast(t('err')); b.disabled = false; b.textContent = t('deliverTo', f.child_name); }
}

/* ================= private setup (WhatsApp + voice) ================= */
const ST = {
  title: ['AVÁ OR private settings', 'Ajustes privados de AVÁ OR'],
  code: ['Setup code', 'Código de configuración'], enter: ['Open', 'Abrir'],
  waT: ['WhatsApp for Raquel', 'WhatsApp para Raquel'],
  waH: ['When a child sends a drawing or asks for changes, and for urgent alerts, a WhatsApp with a one-tap link goes to this number. The link opens the page where Raquel uploads the finished avatar and picks its voice.', 'Cuando un niño envía un dibujo o pide cambios, y con las alertas urgentes, llega un WhatsApp a este número con un enlace. El enlace abre la página donde Raquel sube el avatar terminado y elige su voz.'],
  phone: ['WhatsApp number (with country code)', 'Número de WhatsApp (con código de país)'], key: ['CallMeBot API key', 'Clave de API de CallMeBot'],
  steps: ['One-time activation, on Raquel’s phone: 1) Open callmebot.com → “Free WhatsApp API”. 2) Add the number shown there to her contacts and send it the activation message shown there, from WhatsApp. 3) It replies with her API key: paste it here, save, and press “Send a test”.', 'Activación única, en el teléfono de Raquel: 1) Abre callmebot.com → «Free WhatsApp API». 2) Agrega el número que aparece ahí a tus contactos y envíale desde WhatsApp el mensaje de activación que aparece ahí. 3) Te responde con tu clave de API: pégala aquí, guarda y pulsa «Enviar una prueba».'],
  stepsNote: ['The key is saved on the server and never shown again.', 'La clave se guarda en el servidor y no se vuelve a mostrar.'],
  mx: ['If the test fails with a Mexican number, try +521 instead of +52.', 'Si la prueba falla con un número de México, prueba +521 en vez de +52.'],
  save: ['Save', 'Guardar'], test: ['Send a test', 'Enviar una prueba'], keySet: ['Key saved', 'Clave guardada'], last: ['Last result', 'Último resultado'], none: ['not configured yet', 'aún sin configurar'],
  pvT: ['Avatar voice', 'Voz del avatar'],
  pvH: ['Off (cost zero): the avatar speaks with the phone’s own voice and listens with the browser. On: natural ElevenLabs voice, which uses ElevenLabs credits (about 15 minutes free per month, then a paid plan).', 'Apagada (costo cero): el avatar habla con la voz del propio teléfono y escucha con el navegador. Encendida: voz natural de ElevenLabs, que usa créditos de ElevenLabs (unos 15 minutos gratis al mes, luego un plan de pago).'],
  pvOn: ['Premium voice ON', 'Voz premium ENCENDIDA'], pvOff: ['Free voice (premium OFF)', 'Voz gratuita (premium APAGADA)'],
  bad_code: ['The setup code is not right.', 'El código de configuración no es correcto.'], bad_phone: ['Check the phone number.', 'Revisa el número de teléfono.'], bad_key: ['That key doesn’t look right.', 'Esa clave no parece correcta.'],
  server_error: ['Something went wrong. Try again.', 'Algo salió mal. Vuelve a intentar.'], saved: ['Saved', 'Guardado'], sent: ['Test sent. Check WhatsApp.', 'Prueba enviada. Revisa WhatsApp.'], failed: ['The test didn’t arrive. Check the key and number.', 'La prueba no llegó. Revisa la clave y el número.'],
};
const stt = k => pick(ST[k] || ST.server_error);
async function setupCall(body) {
  const r = await fetch(SB_URL + '/functions/v1/setup', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB_KEY }, body: JSON.stringify(body) });
  return r.json().catch(() => ({ error: 'server_error' }));
}
async function setupView() {
  S.view = 'setup'; document.documentElement.lang = S.lang;
  const code = decodeURIComponent(location.hash.slice(6).replace(/^-/, '')).toUpperCase();
  S.scode = code;
  const shell = inner => app(`<div class="cosmos maker">${stars()}${topbar('AVÁ OR')}<main class="gut"><div class="auth">${inner}</div></main>${foot()}</div>`);
  if (!code) { shell(`<form class="card stack" id="cf2"><h2>${esc(stt('title'))}</h2><div class="field"><label for="sx">${esc(stt('code'))}</label><input id="sx" type="text" autocomplete="off" style="text-transform:uppercase"></div><button class="btn">${esc(stt('enter'))}</button></form>`); $('#cf2').onsubmit = e => { e.preventDefault(); location.hash = '#setup-' + $('#sx').value.trim().toUpperCase(); }; return; }
  const d = await setupCall({ code });
  if (!d.ok) { shell(`<div class="card"><p class="err">${esc(stt(d.error))}</p></div>`); return; }
  const last = d.wa_last ? (d.wa_last === 'not configured' ? stt('none') : d.wa_last) : '';
  shell(`<h1>${esc(stt('title'))}</h1>
   <form class="card stack" id="waf"><h3>💬 ${esc(stt('waT'))} ${d.wa_key ? `<span class="pill mint">${esc(stt('keySet'))}</span>` : ''}</h3><p class="small soft">${esc(stt('waH'))}</p>
    <div class="field"><label for="wap">${esc(stt('phone'))}</label><input id="wap" type="tel" value="${esc(d.wa_phone)}" autocomplete="off"></div>
    <div class="field"><label for="wak">${esc(stt('key'))}</label><input id="wak" type="password" autocomplete="off" placeholder="${d.wa_key ? '••••••' : ''}"></div>
    <p class="note">${esc(stt('steps'))}</p><p class="small muted">${esc(stt('stepsNote'))} ${esc(stt('mx'))}</p>
    <div class="row"><button class="btn sm" type="submit">${esc(stt('save'))}</button><button class="btn ghost sm" type="button" data-a="watest">${esc(stt('test'))}</button></div>
    ${last ? `<p class="small ${/^ok/i.test(d.wa_last) ? 'okmsg' : 'soft'}">${esc(stt('last'))}: ${esc(last)}</p>` : ''}</form>
   <div class="card stack"><h3>🔊 ${esc(stt('pvT'))}</h3><p class="small soft">${esc(stt('pvH'))}</p>
    <button class="toggle" data-a="pvtoggle" aria-pressed="${d.premium_voice}"><i></i>${esc(d.premium_voice ? stt('pvOn') : stt('pvOff'))}</button></div>`);
  $('#waf').onsubmit = async e => {
    e.preventDefault();
    const r = await setupCall({ code, action: 'save', wa_phone: $('#wap').value, wa_apikey: $('#wak').value });
    toast(r.ok ? stt('saved') : stt(r.error)); if (r.ok) setupView();
  };
  S.pv = d.premium_voice;
}

/* ================= events ================= */
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a, v = el.dataset.v;
  switch (a) {
    case 'lang': S.lang = v; LS.set('lang', v); document.documentElement.lang = v; if (S.view === 'maker') makerView(S.token); else if (S.view === 'setup') setupView(); else if (S.view === 'gate') kidGate(); else if (S.view === 'auth') authView(S.authMode); else route(); break;
    case 'home': S.thenKid = false; location.hash = ''; go(welcome); break;
    case 'w-kid': unlockSpeech(); if (S.user) { S.thenKid = true; route(); } else go(kidGate); break;
    case 'w-parent': S.thenKid = false; go(() => authView('in')); break;
    case 'gate-in': S.thenKid = true; go(() => authView('in')); break;
    case 'gate-new': S.thenKid = true; go(() => authView('new')); break;
    case 'amode': authView(v); break;
    case 'signout': LS.set('kid', null); location.hash = ''; await sb.auth.signOut(); S.user = null; route(); break;
    case 'seen': { const { error } = await sb.rpc('mark_alert_seen', { p_alert: v }); if (error) return toast(t('err')); await loadFam(); drawAlerts(); break; }
    case 'prep': prepReport(); break;
    case 'rep': drawReport(v); break;
    case 'day': drawMoodConv(v); break;
    case 'savelimit': { const n = +$('#dl2').value; const { error } = await sb.rpc('set_daily_limit', { p_family: S.fam.id, p_min: n }); toast(error ? t('err') : t('saved')); if (!error) S.fam.daily_limit = n || null; break; }
    case 'push': try { if (await enablePush()) { toast(t('notifOk')); drawSettings(); } } catch (err) { toast(t('notifNo')); } break;
    case 'openkid': LS.set('kid', S.fam.id); unlockSpeech(); S.resting = false; go(childView); break;
    case 'kidlock': pinModal(() => { LS.set('kid', null); S.resting = false; document.documentElement.lang = S.lang; route(); }); break;
    case 'restmore': pinModal(() => { const k = usageKey() + '.bonus'; LS.set(k, +(LS.get(k) || 0) + 15); S.resting = false; kidHome('u'); }); break;
    case 'closemodal': $('#modal').hidden = true; break;
    case 'sound': S.sound = !S.sound; LS.set('sound', S.sound ? '1' : '0'); el.setAttribute('aria-pressed', S.sound); if (!S.sound && SS) SS.cancel(); break;
    case 'story': if (v === 'end') { LS.set('story.' + S.fam.id, 1); chime('tap'); kidRender(); } else kidStory(+v); break;
    case 'ivpick': { const q = A.INTERVIEW.find(x => x.o.some(o => o[1] === v)); if (!q) break; const cur = S.ivSel[q.k] = S.ivSel[q.k] || []; const i = cur.indexOf(v); if (i >= 0) cur.splice(i, 1); else { if (cur.length >= 3) cur.shift(); cur.push(v); } $$('.chip').forEach(c => c.setAttribute('aria-pressed', cur.includes(c.dataset.v))); chime('tap'); break; }
    case 'ivnext': { const i = +v; if (el.dataset.skip) delete S.ivSel[A.INTERVIEW[i].k]; ivNext(i); break; }
    case 'kidsend': kidSendDrawing(); break;
    case 'love': kidDecision(true); break;
    case 'wantchange': $('#chg').hidden = false; $('#fb').focus(); break;
    case 'sendchange': kidDecision(false); break;
    case 'ktab': if (S.fam.avatar_status === 'review' && LS.get('seen.' + S.fam.id) !== String(S.fam.round) + ':' + S.fam.avatar_path) { kidReveal(); break; } kidHome(v); break;
    case 'world': kidWorld(v); break;
    case 'mission': kidMission(v); break;
    case 'mstep': { const i = +v; if (S.mSteps.has(i)) S.mSteps.delete(i); else { S.mSteps.add(i); chime('tap'); } el.setAttribute('aria-pressed', S.mSteps.has(i)); break; }
    case 'mdid': if (S.mSteps.size < MISSION[S.mission].steps.length) { toast(t('needSteps')); break; } kidFeel(); break;
    case 'feel': S.feel = v; $$('.faces button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); $('#msave').disabled = false; chime('tap'); break;
    case 'msave': saveMission(); break;
    case 'mic': toggleTalk(); break;
    case 'mktest': { const vo = ($('input[name=vo]:checked') || {}).value || 'airy'; unlockSpeech(); const f = S.mk.family; speak(t('hi', f.child_name, f.avatar_name || 'AVÁ'), vo, f.lang, true); break; }
    case 'mkdeliver': makerDeliver(); break;
    case 'watest': { const r = await setupCall({ code: S.scode, action: 'test' }); toast(r.ok && r.sent ? stt('sent') : stt('failed'), 6000); setupView(); break; }
    case 'pvtoggle': { const r = await setupCall({ code: S.scode, action: 'save', premium_voice: !S.pv }); toast(r.ok ? stt('saved') : stt(r.error)); setupView(); break; }
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden && EL && elKind === 'voice') endEl(); });
boot().catch(() => welcome());
})();
