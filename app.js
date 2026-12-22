(() => {
'use strict';
/* ================= config ================= */
const SB_URL = 'https://dtcajzsmvgbstlwhzbsj.supabase.co';
const SB_KEY = 'sb_publishable_VfrahfcibM3ciBkbWxGP7A_hPDN-sf_';
const VAPID = 'BESRYK6oO7iUJOy68QgfoU57CxjdesvPC6UBJ4KYt8MTNP2_v-_lyh2Z6NKDhWr2jhBa_6PbP_nzlXO5r-cxKFI';
const sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
const FAM_COLS = 'id,parent_id,code,parent_name,child_name,child_age,lang,avatar_status,avatar_name,drawing_path,avatar_path,voice,round,avatar_updated_at,last_child_at,last_mood,created_at';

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
const ICON = {
  kid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/></svg>',
  brush: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 3l3 3-9 9-3-3z"/><path d="M9 12c-3 0-5 2-5 5 0 1-1 2-2 2 2 2 7 2 9-1 1-2 0-4-2-6z"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 010 6M19 6a8 8 0 010 12"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
  cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 004 0"/></svg>',
};
const MOODS = { happy: '#ffc857', excited: '#ff9f45', calm: '#5fe0b5', tired: '#9a93c4', sad: '#5c8dff', worried: '#b48cff', scared: '#e87cff', angry: '#ef4d6b', mixed: '#c8c1ea', unknown: '#3a356b' };
const MOODL = { happy: ['Happy', 'Feliz'], excited: ['Excited', 'Emocionado'], calm: ['Calm', 'Tranquilo'], tired: ['Tired', 'Cansado'], sad: ['Sad', 'Triste'], worried: ['Worried', 'Preocupado'], scared: ['Scared', 'Asustado'], angry: ['Angry', 'Enojado'], mixed: ['Mixed', 'Mezclado'], unknown: ['—', '—'] };
const VOICES = [['airy', 'Liz · warm', 'Liz · cálida'], ['buttery', 'Kate · playful', 'Kate · juguetona'], ['glassy', 'Mateo · kind', 'Mateo · amable'], ['rounded', 'David · smiley', 'David · sonriente']];
const EL_AGENT = 'agent_0001mafa00jde0r95btpgz6z2zr1';
const EL_VOICE = { airy: 'AwmgI32PB22lsT7wnBFH', buttery: 'U9tZtg3uJtVgXPkvosWR', glassy: 'hxn0ELcpNBviuwFSIfDf', rounded: 'eqx5NtkvZtmylCCnpta7' };
const PITCH = { airy: 1.35, buttery: 1.05, glassy: 1.55, rounded: 0.85 };
const RATE = { airy: 1, buttery: 0.95, glassy: 1.05, rounded: 0.92 };

/* ================= strings ================= */
const T = {
  tagline: ['A friend made from your own drawing. Where fire becomes light.', 'Un amigo hecho con tu propio dibujo. Donde el fuego se convierte en luz.'],
  iamkid: ['I’m a child', 'Soy un niño o niña'], iamkidS: ['Talk with my AVÁ friend', 'Hablar con mi amigo AVÁ'],
  iamparent: ['I’m a parent', 'Soy mamá, papá o tutor'], iamparentS: ['Weekly updates, alerts and my child’s avatar', 'Resúmenes semanales, alertas y el avatar de mi hijo'],
  studio: ['AVÁ OR Studio', 'Estudio AVÁ OR'], studioS: ['Avatar requests, families and alerts (team only)', 'Solicitudes de avatar, familias y alertas (solo equipo)'],
  kidNeedsParent: ['A grown-up needs to sign in on this device first, then tap “Open the child’s app”.', 'Primero un adulto tiene que entrar en este dispositivo y tocar “Abrir la app del niño”.'],
  proto: ['AVÁ OR prototype · built by 8Haya.AI', 'Prototipo de AVÁ OR · hecho por 8Haya.AI'],
  notAid: ['AVÁ OR is a support tool and does not replace psychological care. If your child is in danger, call your local emergency number.', 'AVÁ OR es una herramienta de apoyo y no sustituye la atención psicológica. Si tu hijo o hija está en peligro, llama al número de emergencias local.'],
  back: ['Back', 'Volver'], signin: ['Sign in', 'Entrar'], signup: ['Create account', 'Crear cuenta'], newfam: ['New family', 'Familia nueva'],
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
  e_bad_code: ['That setup code is not correct.', 'Ese código de configuración no es correcto.'],
  err: ['Something went wrong. Please try again.', 'Algo salió mal. Inténtalo de nuevo.'],
  signout: ['Sign out', 'Cerrar sesión'],
  staffIn: ['Studio sign in', 'Entrar al estudio'], staffNew: ['New studio account', 'Cuenta nueva del estudio'],
  setupCode: ['Setup code (only for the first studio account)', 'Código de configuración (solo para la primera cuenta del estudio)'],
  notStaff: ['This account doesn’t have studio access yet. Ask the studio admin to add your email under Settings.', 'Esta cuenta todavía no tiene acceso al estudio. Pide a la administradora del estudio que añada tu correo en Ajustes.'],
  claimNow: ['Activate the studio', 'Activar el estudio'],
  noFam: ['This account has no family yet.', 'Esta cuenta todavía no tiene familia.'],
  /* child */
  grown: ['Grown-ups only', 'Solo para adultos'], pinAsk: ['Enter the parent PIN to leave', 'Escribe el PIN de padres para salir'], cancel: ['Cancel', 'Cancelar'], ok: ['OK', 'Aceptar'], badpin: ['Wrong PIN', 'PIN incorrecto'],
  mk1: ['Let’s make your AVÁ friend!', '¡Vamos a crear tu amigo AVÁ!'],
  mk2: ['Draw your friend on paper. Then take a photo and send it to Raquel. She will bring it to life just for you.', 'Dibuja a tu amigo en un papel. Luego tómale una foto y envíasela a Raquel. Ella le dará vida solo para ti.'],
  pick: ['Take or choose a photo of your drawing', 'Toma o elige una foto de tu dibujo'],
  fname: ['What’s your friend’s name?', '¿Cómo se llama tu amigo?'], fnote: ['Tell Raquel exactly how your friend should be', 'Cuéntale a Raquel exactamente cómo debe ser tu amigo'], fnoteH: ['Colors, size, powers, clothes, how it talks, what it likes…', 'Colores, tamaño, poderes, ropa, cómo habla, qué le gusta…'],
  sendR: ['Send to Raquel', 'Enviar a Raquel'], sending: ['Sending…', 'Enviando…'], needPic: ['Add a photo of your drawing and a name.', 'Añade la foto de tu dibujo y un nombre.'],
  waiting: ['Raquel is drawing your friend. You can already talk!', 'Raquel está dibujando a tu amigo. ¡Ya pueden hablar!'],
  here: ['Your friend is here!', '¡Tu amigo ya llegó!'], love: ['I love it!', '¡Me encanta!'], change: ['I’d like a change', 'Quiero un cambio'],
  whatchange: ['What would you like Raquel to change? Tell her exactly.', '¿Qué te gustaría que Raquel cambie? Díselo con detalle.'], newdraw: ['Add a new drawing (optional)', 'Añade un dibujo nuevo (opcional)'],
  needFb: ['Tell Raquel what to change, or add a new drawing.', 'Dile a Raquel qué cambiar o añade un dibujo nuevo.'],
  seeNew: ['Your new friend is waiting for you!', '¡Tu nuevo amigo te está esperando!'], see: ['See it', 'Verlo'],
  type: ['Type or tap the microphone…', 'Escribe o toca el micrófono…'],
  listening: ['Listening…', 'Escuchando…'], thinking: ['Thinking…', 'Pensando…'], speaking: ['Talking…', 'Hablando…'],
  hi: (c, f) => [`Hi ${c}! I’m ${f}. How are you feeling today?`, `¡Hola, ${c}! Soy ${f}. ¿Cómo te sientes hoy?`],
  errAI: ['I didn’t catch that. Can you say it again?', 'No te entendí bien. ¿Me lo repites?'],
  helpT: ['If you feel unsafe right now, go to a grown-up you trust. In an emergency call 911 (US · Mexico) or 112 (Spain · EU).', 'Si ahora no te sientes a salvo, busca a un adulto de confianza. En una emergencia llama al 911 (EE. UU. · México) o al 112 (España · UE).'],
  nomic: ['Voice isn’t available in this browser, you can type instead.', 'La voz no está disponible en este navegador, puedes escribir.'],
  aiOff: ['Your friend is resting right now. Try again in a little while.', 'Tu amigo está descansando ahorita. Intenta de nuevo en un ratito.'], talk: ['Tap to talk', 'Toca para hablar'], stopTalk: ['Tap to stop', 'Toca para parar'], connecting: ['Connecting…', 'Conectando…'],
  /* parent */
  openkid: ['Open the child’s app on this device', 'Abrir la app del niño en este dispositivo'],
  alerts: ['Urgent alerts', 'Alertas urgentes'], seen: ['Mark as seen', 'Marcar como vista'],
  childWrote: ['Child wrote', 'El niño escribió'], avReplied: ['Avatar replied', 'El avatar respondió'],
  weekly: ['Weekly update', 'Resumen semanal'], nextUp: d => [`Next update around ${d}. Urgent things arrive right away.`, `Próximo resumen hacia el ${d}. Lo urgente llega de inmediato.`],
  prepare: ['Prepare an update now', 'Preparar un resumen ahora'], preparing: ['Preparing the update… (up to a minute)', 'Preparando el resumen… (hasta un minuto)'],
  noreport: ['The first weekly update will appear here after your child’s first week of conversations.', 'El primer resumen semanal aparecerá aquí después de la primera semana de conversaciones.'],
  nomsgs: ['No conversations in this period yet.', 'Todavía no hay conversaciones en este periodo.'],
  older: ['Earlier updates', 'Resúmenes anteriores'],
  hl: ['Highlights', 'Lo más destacado'], th: ['What came up', 'Temas'], homeI: ['Ideas for home', 'Ideas para casa'], watch: ['Keep an eye on', 'A tener en cuenta'], ask: ['Natural conversation starters', 'Preguntas para conversar'], trend: ['Mood', 'Ánimo'],
  moodweek: ['Mood, last 7 days', 'Ánimo, últimos 7 días'], conv: ['Conversations', 'Conversaciones'],
  avatar: ['Avatar', 'Avatar'], famset: ['Family settings', 'Ajustes de la familia'], lastTalk: ['Last talked', 'Última conversación'], never: ['not yet', 'todavía no'],
  st: { none: ['Waiting for the drawing', 'Esperando el dibujo'], waiting: ['Raquel is creating it', 'Raquel lo está creando'], review: ['Waiting for the child’s OK', 'Esperando el visto bueno del niño'], approved: ['Approved by the child', 'Aprobado por el niño'] },
  rst: { waiting: ['Raquel is creating it', 'Raquel lo está creando'], review: ['Sent to the child', 'Enviado al niño'], changes: ['Child asked for changes', 'El niño pidió cambios'], approved: ['Approved', 'Aprobado'] },
  round: ['Round', 'Ronda'], ageN: n => [`age ${n}`, `${n} años`], drawing: ['Drawing', 'Dibujo'],
  code: ['Family code', 'Código de familia'], newpin: ['New parent PIN', 'Nuevo PIN de padres'], savePin: ['Save PIN', 'Guardar PIN'], saved: ['Saved', 'Guardado'],
  notif: ['Phone notifications', 'Notificaciones en el teléfono'], notifOn: ['Turn on notifications', 'Activar notificaciones'], notifOk: ['Notifications are on for this device.', 'Las notificaciones están activadas en este dispositivo.'],
  notifIOS: ['On iPhone: tap Share → “Add to Home Screen”, open AVÁ OR from the home screen, then turn on notifications here.', 'En iPhone: toca Compartir → “Agregar a pantalla de inicio”, abre AVÁ OR desde la pantalla de inicio y activa aquí las notificaciones.'],
  notifNo: ['This browser can’t receive notifications.', 'Este navegador no puede recibir notificaciones.'], notifDenied: ['Notifications are blocked in the browser settings.', 'Las notificaciones están bloqueadas en los ajustes del navegador.'],
  notifHint: ['You’ll get urgent alerts right away and the weekly update on this phone.', 'Recibirás las alertas urgentes al instante y el resumen semanal en este teléfono.'],
  notifHintS: ['You’ll get new avatar requests and urgent alerts on this phone.', 'Recibirás nuevas solicitudes de avatar y alertas urgentes en este teléfono.'],
  /* studio */
  req: ['Requests', 'Solicitudes'], inRev: ['With the child', 'Con el niño'], fams: ['Families', 'Familias'], team: ['Settings', 'Ajustes'],
  newVer: ['Send a new version', 'Enviar una versión nueva'], newVerH: ['You can update this avatar at any time. The child sees it right away and can ask for more changes.', 'Puedes actualizar este avatar cuando quieras. El niño lo verá enseguida y podrá pedir más cambios.'],
  aiT: ['Avatar voice & AI', 'Voz e IA del avatar'], aiOn: ['ElevenLabs · connected', 'ElevenLabs · conectada'], aiOffS: ['Not connected: the avatar can’t talk yet.', 'Sin conectar: el avatar todavía no puede hablar.'],
  aiH: ['The avatars talk and listen through ElevenLabs, with the voice chosen for each child. Usage is billed to the ElevenLabs account.', 'Los avatares hablan y escuchan con ElevenLabs, con la voz elegida para cada niño. El uso se cobra a la cuenta de ElevenLabs.'],
  saveKey: ['Save key', 'Guardar clave'], waT: ['WhatsApp alerts', 'Alertas por WhatsApp'],
  waH: ['A WhatsApp message goes to this number when a child sends a drawing or asks for changes, and for urgent alerts.', 'Se envía un WhatsApp a este número cuando un niño manda un dibujo o pide cambios, y con las alertas urgentes.'],
  waPhone: ['WhatsApp number (with country code)', 'Número de WhatsApp (con código de país)'], waKey: ['CallMeBot API key', 'Clave de API de CallMeBot'],
  waSteps: ['One-time setup on the phone that receives the messages: open callmebot.com → “Free WhatsApp API”, add their number to your contacts and send them the activation message shown there from WhatsApp. They reply with your API key: paste it here and press Test.', 'Configuración única en el teléfono que recibe los mensajes: abre callmebot.com → “Free WhatsApp API”, agrega su número a tus contactos y envíale desde WhatsApp el mensaje de activación que aparece ahí. Te responde con tu clave de API: pégala aquí y pulsa Probar.'],
  waTest: ['Send a test WhatsApp', 'Enviar un WhatsApp de prueba'], waLast: ['Last result', 'Último resultado'], waKeySet: ['Key saved', 'Clave guardada'], waNone: ['the CallMeBot key is missing', 'falta la clave de CallMeBot'], save: ['Save', 'Guardar'], waMx: ['If the test fails with a Mexican number, try +521 instead of +52.', 'Si la prueba falla con un número de México, prueba +521 en vez de +52.'],
  nothing: ['Nothing here right now.', 'No hay nada por ahora.'],
  upAv: ['Upload the finished avatar image', 'Sube la imagen terminada del avatar'], voice: ['Avatar voice', 'Voz del avatar'], test: ['Test', 'Probar'],
  noteKid: ['Message to the child (optional)', 'Mensaje para el niño (opcional)'], deliver: ['Send to the child', 'Enviar al niño'],
  needAvImg: ['Choose the avatar image first.', 'Primero elige la imagen del avatar.'], delivered: ['Sent! The family gets a notification.', '¡Enviado! La familia recibe una notificación.'],
  childSaid: ['Child’s note', 'Nota del niño'], childFb: ['Child’s feedback', 'Comentario del niño'], yourNote: ['Your note', 'Tu nota'],
  newreq: n => [`New avatar request from ${n}`, `Nueva solicitud de avatar de ${n}`], newalert: n => [`Urgent alert: ${n}`, `Alerta urgente: ${n}`],
  addAdmin: ['Give studio access to an email', 'Dar acceso al estudio a un correo'], addAdminH: ['The person first creates a studio account with that email, then you add it here.', 'La persona primero crea una cuenta del estudio con ese correo y luego la añades aquí.'],
  add: ['Add', 'Añadir'], added: ['Access given.', 'Acceso concedido.'], notFound: ['No account with that email yet.', 'Todavía no hay una cuenta con ese correo.'],
  open: ['Open', 'Abrir'], waitingSince: ['waiting since', 'esperando desde'],
};
const S = {
  lang: LS.get('lang') || ((navigator.language || '').startsWith('en') ? 'en' : 'es'),
  user: null, role: null, fams: [], fam: null, view: null, chans: [], timers: [],
  chat: [], busy: false, sound: LS.get('sound') !== '0', urls: new Map(),
};
const L = () => (S.view === 'child' && S.fam?.lang) || S.lang;
const t = (k, ...a) => { let v = T[k]; if (typeof v === 'function') v = v(...a); if (!v) return k; return v[L() === 'es' ? 1 : 0]; };
const tm = (o, k) => (o[k] ? o[k][L() === 'es' ? 1 : 0] : k);
const loc = () => (L() === 'es' ? 'es' : 'en');
const fmtDay = ms => new Date(ms).toLocaleDateString(loc(), { weekday: 'short', day: 'numeric', month: 'short' });
const fmtTime = ms => new Date(ms).toLocaleTimeString(loc(), { hour: 'numeric', minute: '2-digit' });
const fmtWhen = ms => (ms ? fmtDay(ms) + ' · ' + fmtTime(ms) : t('never'));

function toast(msg, ms = 3800) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => (el.hidden = true), ms); }
function errText(e) { const m = (e && (e.message || e.error || e)) + ''; for (const k of ['bad_code', 'email_exists', 'bad_email', 'weak_password', 'missing_fields', 'consent_required']) if (m.includes(k)) return t('e_' + k); return t('err'); }
function app(html) { $('#app').innerHTML = html; hydrate(); }
function clearLive() { S.chans.forEach(c => { try { sb.removeChannel(c); } catch (e) {} }); S.chans = []; S.timers.forEach(clearTimeout); S.timers = []; stopListening(); endEl(); }
function langBtns() { return `<div class="lang" role="group" aria-label="Language"><button data-a="lang" data-v="en" aria-pressed="${S.lang === 'en'}">EN</button><button data-a="lang" data-v="es" aria-pressed="${S.lang === 'es'}">ES</button></div>`; }
function topbar(title, extra = '') { return `<header class="top gut"><div class="wrap"><img src="img/logo.webp" alt="AVÁ OR"><div class="sp"><b>${esc(title)}</b></div>${extra}${langBtns()}</div></header>`; }
function foot() { return `<footer class="foot gut"><div class="wrap">${esc(t('notAid'))}<br>${esc(t('proto'))}</div></footer>`; }
function setHTML(sel, html) { const el = $(sel); if (el) el.innerHTML = html; return el; }
function debounce(fn, ms) { let h; return (...a) => { clearTimeout(h); h = setTimeout(() => fn(...a), ms); }; }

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
function img(path, alt = '', cls = '', fallback = 'img/timmy.webp') { return `<img ${cls ? `class="${cls}"` : ''} data-p="${esc(path || '')}" data-fb="${fallback}" alt="${esc(alt)}" src="${path ? 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==' : fallback}">`; }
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
function fileBox(id, label) { return `<label class="drop" for="${id}"><span class="ic" style="color:var(--gold)">${ICON.cam}</span><b>${esc(label)}</b><img id="${id}-pv" alt="" hidden></label><input id="${id}" type="file" accept="image/*" hidden>`; }
function bindPreview(id) { const i = $('#' + id); if (!i) return; i.onchange = () => { const f = i.files[0], p = $('#' + id + '-pv'); if (f && p) { p.src = URL.createObjectURL(f); p.hidden = false; } }; }

/* ================= voice ================= */
const SS = window.speechSynthesis || null;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
let rec = null, unlocked = false;
function unlockSpeech() { if (unlocked || !SS) return; unlocked = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; SS.speak(u); } catch (e) {} }
function pickVoice(lang) {
  if (!SS) return null;
  const vs = SS.getVoices(); const want = lang === 'es' ? 'es' : 'en';
  return vs.find(v => v.lang.toLowerCase().startsWith(want) && /female|mujer|paulina|monica|mónica|samantha|google/i.test(v.name)) || vs.find(v => v.lang.toLowerCase().startsWith(want)) || null;
}
function speak(text, voice, lang) {
  if (!SS || !S.sound || !text) return;
  try {
    SS.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice(lang); if (v) u.voice = v;
    u.lang = lang === 'es' ? 'es-MX' : 'en-US';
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
  r.lang = L() === 'es' ? 'es-MX' : 'en-US'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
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
  const m = $('#mic'); if (m) { const live = !!(EL && elKind === 'voice'); m.classList.toggle('on', live); m.setAttribute('aria-label', live ? t('stopTalk') : t('talk')); m.title = live ? t('stopTalk') : t('talk'); }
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
async function refreshPush() { // keep the subscription tied to whoever is signed in on this device
  try { if (Notification.permission === 'granted' && 'serviceWorker' in navigator) { const reg = await navigator.serviceWorker.getRegistration(); const s = reg && await reg.pushManager.getSubscription(); if (s) { const j = s.toJSON(); await sb.rpc('save_push', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth }); } } } catch (e) {}
}
async function notifCard(isStudio) {
  const st = await pushState();
  const body = st === 'on' ? `<p class="pill mint">${esc(t('notifOk'))}</p>`
    : st === 'ios' ? `<p class="note">${esc(t('notifIOS'))}</p>`
    : st === 'no' ? `<p class="muted">${esc(t('notifNo'))}</p>`
    : st === 'denied' ? `<p class="muted">${esc(t('notifDenied'))}</p>`
    : `<p class="soft small">${esc(t(isStudio ? 'notifHintS' : 'notifHint'))}</p><div><button class="btn" data-a="push">${ICON.bell} ${esc(t('notifOn'))}</button></div>`;
  return `<div class="card stack"><h3>${esc(t('notif'))}</h3>${body}</div>`;
}

/* ================= boot & routing ================= */
async function boot() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  const { data } = await sb.auth.getSession();
  S.user = data.session?.user || null;
  sb.auth.onAuthStateChange((ev, session) => {
    const was = S.user?.id; S.user = session?.user || null;
    if (ev === 'SIGNED_OUT' || (S.user?.id && S.user.id !== was && ev === 'SIGNED_IN')) route();
  });
  route();
}
async function loadMe() {
  const { data: role } = await sb.rpc('my_role'); S.role = role || 'parent';
  const { data: fams } = await sb.from('families').select(FAM_COLS).eq('parent_id', S.user.id).order('created_at');
  S.fams = fams || [];
}
async function route() {
  clearLive();
  if (!S.user) { LS.set('kid', null); return welcome(); }
  try { await loadMe(); } catch (e) { return welcome(); }
  refreshPush();
  const kid = LS.get('kid');
  if (kid) {
    const { data: f } = await sb.from('families').select(FAM_COLS).eq('id', kid).maybeSingle();
    if (f) { S.fam = f; return childView(); }
    LS.set('kid', null);
  }
  const h = location.hash;
  if (S.role === 'admin' && (h !== '#parent' || !S.fams.length)) return studio(h.startsWith('#fam-') ? h.slice(5) : null);
  if (S.fams.length) { const want = S.fams.find(f => f.id === LS.get('fam')) || S.fams[0]; return famView(want.id, false); }
  return noFamily();
}
function go(fn) { clearLive(); window.scrollTo(0, 0); fn(); }


/* ================= one-step AI setup (private link) ================= */
const SETUP_T = {
  title: ['Connect the avatar’s AI', 'Conectar la IA del avatar'],
  intro: ['Paste your API key from console.anthropic.com. AVÁ OR tests it, then saves it on the server. Nobody can see it again.', 'Pega tu clave de API de console.anthropic.com. AVÁ OR la prueba y luego la guarda en el servidor. Nadie la puede volver a ver.'],
  code: ['Setup code', 'Código de configuración'], key: ['API key (starts with sk-ant-)', 'Clave de API (empieza con sk-ant-)'],
  save: ['Test and save', 'Probar y guardar'], busy: ['Testing the key…', 'Probando la clave…'],
  ok: ['Done! The avatar can talk now.', '¡Listo! El avatar ya puede hablar.'], on: ['Already connected.', 'Ya está conectada.'],
  open: ['Open AVÁ OR', 'Abrir AVÁ OR'],
  bad_code: ['The setup code is not right.', 'El código de configuración no es correcto.'],
  bad_shape: ['That doesn’t look like a key. It must start with sk-ant- (copy the whole key).', 'Eso no parece una clave. Debe empezar con sk-ant- (copia la clave completa).'],
  invalid_key: ['Anthropic says this key is not valid. Create a new one in console.anthropic.com → API keys.', 'Anthropic dice que la clave no es válida. Crea una nueva en console.anthropic.com → API keys.'],
  no_credit: ['The key works, but the account has no credit. Add a payment method or credit in console.anthropic.com → Billing.', 'La clave funciona, pero la cuenta no tiene saldo. Agrega un método de pago o crédito en console.anthropic.com → Billing.'],
  no_permission: ['This key doesn’t have permission to use the model.', 'Esta clave no tiene permiso para usar el modelo.'],
  rate_limited: ['Anthropic is busy. Wait a minute and try again.', 'Anthropic está ocupado. Espera un minuto y vuelve a intentar.'],
  ai_error: ['Anthropic didn’t answer. Try again in a minute.', 'Anthropic no respondió. Vuelve a intentar en un minuto.'],
  server_error: ['Something went wrong. Try again.', 'Algo salió mal. Vuelve a intentar.'],
};
const st = (k) => (SETUP_T[k] || SETUP_T.server_error)[L() === 'es' ? 1 : 0];
async function setupCall(body) {
  const r = await fetch(SB_URL + '/functions/v1/setup', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB_KEY }, body: JSON.stringify(body) });
  return r.json().catch(() => ({ error: 'server_error' }));
}
function setupView() {
  S.view = 'setup';
  const code = decodeURIComponent(location.hash.slice(7).replace(/^-/, '')).toUpperCase();
  app(`${topbar('AVÁ OR')}
  <main class="gut"><form class="auth" id="sf" novalidate><div class="card stack">
    <h2>${esc(st('title'))}</h2><p class="soft">${esc(st('intro'))}</p>
    <div class="field"${code ? ' hidden' : ''}><label for="sx">${esc(st('code'))}</label><input id="sx" type="text" autocomplete="off" maxlength="12" value="${esc(code)}" style="text-transform:uppercase"></div>
    <div class="field"><label for="sk">${esc(st('key'))}</label><input id="sk" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…"></div>
    <p id="sm" class="small" role="status"></p>
    <button class="btn" id="sb2" type="submit">${esc(st('save'))}</button>
    <a class="btn ghost" href="./" id="so" hidden>${esc(st('open'))}</a>
  </div></form></main>${foot()}`);
  const msg = (k, ok) => { const m = document.querySelector('#sm'); if (m) { m.textContent = st(k); m.className = 'small ' + (ok ? 'okmsg' : 'err'); } };
  const done = (k) => { msg(k, true); document.querySelector('#sb2').hidden = true; document.querySelector('#sk').closest('.field').hidden = true; document.querySelector('#so').hidden = false; };
  if (code) setupCall({ code, check: true }).then((r) => { if (r.ok && r.ai) done('on'); else if (r.error) msg(r.error); });
  document.querySelector('#sf').addEventListener('submit', async (e) => {
    e.preventDefault();
    const b = document.querySelector('#sb2'); b.disabled = true; b.textContent = st('busy'); document.querySelector('#sm').textContent = '';
    const r = await setupCall({ code: document.querySelector('#sx').value, key: document.querySelector('#sk').value }).catch(() => ({ error: 'server_error' }));
    b.disabled = false; b.textContent = st('save');
    if (r.ok) done('ok'); else msg(r.error);
  });
}

/* ================= welcome & sign in ================= */
function welcome() {
  S.view = 'welcome';
  app(`<section class="hero gut"><div class="hbar">${langBtns()}</div><div class="wrap"><img class="logo" src="img/logo.webp" alt="AVÁ OR"><p>${esc(t('tagline'))}</p></div></section>
  <main class="gut"><div class="wrap"><div class="who">
   <button data-a="w-kid"><span class="ic" style="background:rgba(92,200,255,.15);color:var(--timmy)">${ICON.kid}</span><b>${esc(t('iamkid'))}</b><span>${esc(t('iamkidS'))}</span></button>
   <button data-a="w-parent"><span class="ic" style="background:rgba(255,200,87,.15);color:var(--gold)">${ICON.home}</span><b>${esc(t('iamparent'))}</b><span>${esc(t('iamparentS'))}</span></button>
   <button data-a="w-studio"><span class="ic" style="background:rgba(255,122,69,.15);color:var(--ember)">${ICON.brush}</span><b>${esc(t('studio'))}</b><span>${esc(t('studioS'))}</span></button>
  </div></div></main>${foot()}`);
}
function authView(kind, mode) {
  S.view = 'auth'; S.authKind = kind; S.authMode = mode;
  const fam = kind === 'parent', isNew = mode === 'new';
  const segA = fam ? t('signin') : t('staffIn'), segB = fam ? t('newfam') : t('staffNew');
  const famFields = fam && isNew ? `
    <div class="field"><label for="pn">${esc(t('parentName'))}</label><input id="pn" type="text" autocomplete="name" maxlength="80"></div>
    <div class="grid2"><div class="field"><label for="cn">${esc(t('childName'))}</label><input id="cn" type="text" maxlength="60" autocomplete="off"></div>
    <div class="field"><label for="ca">${esc(t('childAge'))}</label><input id="ca" type="number" min="3" max="17" inputmode="numeric"></div></div>
    <div class="field"><label for="cl">${esc(t('lang'))}</label><select id="cl"><option value="es"${S.lang === 'es' ? ' selected' : ''}>Español</option><option value="en"${S.lang === 'en' ? ' selected' : ''}>English</option></select></div>
    <div class="field"><label for="pp">${esc(t('pin'))}</label><input id="pp" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off"><span class="small muted">${esc(t('pinHint'))}</span></div>
    <label class="check"><input type="checkbox" id="k1">${esc(t('c1'))}</label>
    <label class="check"><input type="checkbox" id="k2">${esc(t('c2'))}</label>
    <label class="check"><input type="checkbox" id="k3">${esc(t('c3'))}</label>` : '';
  const staffFields = !fam && isNew ? `<div class="field"><label for="pn">${esc(t('parentName'))}</label><input id="pn" type="text" autocomplete="name" maxlength="80"></div>` : '';
  const codeField = !fam ? `<div class="field"><label for="sc">${esc(t('setupCode'))}</label><input id="sc" type="text" autocomplete="off" maxlength="12" style="text-transform:uppercase"></div>` : '';
  app(`${topbar(fam ? t('iamparent') : t('studio'), `<button class="btn ghost sm" data-a="home">${esc(t('back'))}</button>`)}
  <main class="gut"><form class="auth" id="af" novalidate>
    <div class="seg"><button type="button" data-a="amode" data-v="in" aria-pressed="${!isNew}">${esc(segA)}</button><button type="button" data-a="amode" data-v="new" aria-pressed="${isNew}">${esc(segB)}</button></div>
    <div class="card stack">
      ${staffFields}${fam && isNew ? famFields.split('<div class="field"><label for="pp">')[0] : ''}
      <div class="field"><label for="em">${esc(t('email'))}</label><input id="em" type="email" autocomplete="email" required></div>
      <div class="field"><label for="pw">${esc(t('password'))}</label><input id="pw" type="password" autocomplete="${isNew ? 'new-password' : 'current-password'}" required></div>
      ${fam && isNew ? '<div class="field"><label for="pp">' + famFields.split('<div class="field"><label for="pp">')[1] : ''}
      ${codeField}
      <p class="err" id="ae" role="alert"></p>
      <button class="btn" type="submit" id="ab">${esc(isNew ? (fam ? t('createFam') : t('signup')) : t('signin'))}</button>
    </div>
  </form></main>${foot()}`);
  $('#af').onsubmit = e => { e.preventDefault(); submitAuth(); };
}
async function submitAuth() {
  const fam = S.authKind === 'parent', isNew = S.authMode === 'new';
  const v = id => ($('#' + id)?.value || '').trim();
  const btn = $('#ab'), er = $('#ae'); er.textContent = '';
  const email = v('em').toLowerCase(), password = $('#pw').value;
  btn.disabled = true; btn.textContent = t('working');
  try {
    if (isNew) {
      const body = fam
        ? { mode: 'family', email, password, parentName: v('pn'), childName: v('cn'), childAge: v('ca'), lang: v('cl'), pin: v('pp'), consent: { guardian: $('#k1').checked, notTherapy: $('#k2').checked, monitoring: $('#k3').checked } }
        : { mode: 'staff', email, password, parentName: v('pn') };
      const r = await fetch(SB_URL + '/functions/v1/signup', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB_KEY }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || 'err');
    }
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw new Error(isNew ? 'err' : 'login');
    S.user = (await sb.auth.getUser()).data.user;
    if (!fam) {
      const code = v('sc');
      const { data: open } = await sb.rpc('studio_open');
      if (open && code) { const { error: ce } = await sb.rpc('claim_studio', { p_code: code }); if (ce) throw new Error(ce.message); }
      const { data: role } = await sb.rpc('my_role');
      if (role !== 'admin') { er.textContent = t('notStaff'); btn.disabled = false; btn.textContent = t('signin'); return; }
      location.hash = '';
    } else location.hash = '#parent';
    route();
  } catch (e) {
    er.textContent = (e.message === 'login') ? t('e_login') : errText(e);
    btn.disabled = false; btn.textContent = isNew ? (fam ? t('createFam') : t('signup')) : t('signin');
  }
}
function noFamily() {
  S.view = 'nofam';
  app(`${topbar(t('iamparent'), `<button class="btn ghost sm" data-a="signout">${esc(t('signout'))}</button>`)}<main class="gut"><div class="wrap auth"><div class="card stack"><p>${esc(t('noFam'))}</p><p class="muted small">${esc(t('notStaff'))}</p></div></div></main>${foot()}`);
}

/* ================= child ================= */
async function childView() {
  S.view = 'child'; const f = S.fam; S.chat = [];
  document.documentElement.lang = f.lang;
  const live = sb.channel('kid-' + f.id).on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'families', filter: 'id=eq.' + f.id }, p => {
    const prev = S.fam.avatar_status, prevPath = S.fam.avatar_path; S.fam = { ...S.fam, ...p.new }; if (S.fam.avatar_status === 'review' && prev === 'review' && S.fam.avatar_path !== prevPath && S.view === 'child') { kidRender(); return; }
    if (S.view !== 'child') return;
    if (prev !== S.fam.avatar_status && S.fam.avatar_status === 'review') kidRender(); else if (S.fam.avatar_status !== 'none') updateKidHead();
  }).subscribe();
  S.chans.push(live);
  kidRender();
}
function kidShell(inner, withHead = true) {
  const f = S.fam;
  return `<div class="kid">${withHead ? `<div class="kid-top gut"><div class="nm">${esc(f.avatar_name || 'AVÁ OR')}</div>
    <button class="icbtn" data-a="sound" aria-pressed="${S.sound}" aria-label="Sound">${ICON.sound}</button>
    <button class="icbtn" data-a="kidlock" aria-label="${esc(t('grown'))}">${ICON.lock}</button></div>` : ''}${inner}</div>`;
}
function kidRender() {
  const f = S.fam;
  if (f.avatar_status === 'none') return kidMake();
  if (f.avatar_status === 'review' && LS.get('seen.' + f.id) !== String(f.round)) return kidReveal();
  return kidChat();
}
function kidMake() {
  app(kidShell(`<div class="kid-page gut"><div class="in">
    <img src="img/n-create-avatar.webp" alt="" style="width:min(420px,90%);border-radius:22px">
    <div class="big">${esc(t('mk1'))}</div><p class="soft">${esc(t('mk2'))}</p>
    ${fileBox('dr', t('pick'))}
    <div class="field" style="width:100%;text-align:left"><label for="fn">${esc(t('fname'))}</label><input id="fn" type="text" maxlength="30" autocomplete="off"></div>
    <div class="field" style="width:100%;text-align:left"><label for="fx">${esc(t('fnote'))}</label><textarea id="fx" maxlength="600" placeholder="${esc(t('fnoteH'))}"></textarea></div>
    <button class="btn" data-a="kidsend" id="ks">${esc(t('sendR'))}</button></div></div>`));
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
    kidChat();
  } catch (e) { toast(errText(e)); b.disabled = false; b.textContent = t('sendR'); }
}
async function kidReveal() {
  const f = S.fam;
  const { data: r } = await sb.from('avatar_rounds').select('raquel_note').eq('family_id', f.id).eq('n', f.round).maybeSingle();
  app(kidShell(`<div class="kid-page gut"><div class="in">
    <div class="big">${esc(t('here'))}</div>
    <div class="reveal">${img(f.avatar_path, f.avatar_name)}</div>
    <div class="big" style="font-size:30px">${esc(f.avatar_name)}</div>
    ${r?.raquel_note ? `<p class="note" style="text-align:left">${esc(r.raquel_note)}</p>` : ''}
    <div class="row" style="justify-content:center"><button class="btn" data-a="love">${esc(t('love'))}</button><button class="btn soft" data-a="wantchange">${esc(t('change'))}</button></div>
    <div id="chg" class="stack" style="width:100%;text-align:left" hidden>
      <div class="field"><label for="fb">${esc(t('whatchange'))}</label><textarea id="fb" maxlength="600" placeholder="${esc(t('fnoteH'))}"></textarea></div>
      ${fileBox('nd', t('newdraw'))}
      <button class="btn" data-a="sendchange" id="sc2">${esc(t('sendR'))}</button></div>
  </div></div>`));
  bindPreview('nd');
  setTimeout(() => speak(t('hi', f.child_name, f.avatar_name), f.voice, f.lang), 600);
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
    LS.set('seen.' + f.id, f.round);
    S.fam = love ? { ...f, avatar_status: 'approved' } : { ...f, avatar_status: 'waiting', round: f.round + 1 };
    kidChat();
  } catch (e) { toast(errText(e)); const b = $('#sc2'); if (b) { b.disabled = false; b.textContent = t('sendR'); } }
}
function kidAvatarPath() { const f = S.fam; return f.avatar_path || f.drawing_path; }
function updateKidHead() {
  const f = S.fam;
  const nm = $('.kid-top .nm'); if (nm) nm.textContent = f.avatar_name || 'AVÁ OR';
  const av = $('#av'); if (av) { av.innerHTML = img(kidAvatarPath(), f.avatar_name); hydrate(av); }
  const bn = $('#bn'); if (bn) { bn.hidden = f.avatar_status !== 'waiting'; }
}
async function kidChat() {
  const f = S.fam;
  app(kidShell(`<div class="stage gut"><div class="av" id="av">${img(kidAvatarPath(), f.avatar_name)}</div><div class="status" id="st" aria-live="polite"></div></div>
   <div class="banner gut" id="bn" ${f.avatar_status === 'waiting' ? '' : 'hidden'}>${esc(t('waiting'))}</div>
   <div class="msgs gut" id="msgs"><div class="in" id="mi"></div></div>
   <form class="comp gut" id="cf"><div class="in">
     <button type="button" class="mic" id="mic" data-a="mic" aria-label="Microphone">${ICON.mic}</button>
     <input id="say" type="text" placeholder="${esc(t('type'))}" maxlength="800" autocomplete="off" enterkeyhint="send">
     <button class="send" type="submit" aria-label="Send">${ICON.send}</button></div></form>`));
  $('#cf').onsubmit = e => { e.preventDefault(); const v = $('#say').value.trim(); if (v) sendChat(v); };
  const { data } = await sb.from('messages').select('id,sender,body,risk,is_error,created_at').eq('family_id', f.id).order('created_at', { ascending: false }).limit(60);
  S.chat = (data || []).reverse();
  if (!S.chat.length) S.chat.push({ sender: 'avatar', body: t('hi', f.child_name, f.avatar_name || 'AVÁ'), created_at: new Date().toISOString(), local: true });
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
  mi.innerHTML = h; const box = $('#msgs'); box.scrollTop = box.scrollHeight;
}
/* ===== live avatar conversation (ElevenLabs) ===== */
let EL = null, elKind = null, elStarting = null, elLib = null;
function loadEl() {
  if (window.ElevenLabsClient) return Promise.resolve(window.ElevenLabsClient);
  if (elLib) return elLib;
  elLib = new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = 'vendor/elevenlabs-client-1.44.1.js'; sc.onload = () => ok(window.ElevenLabsClient); sc.onerror = () => { elLib = null; no(new Error('lib')); }; document.head.appendChild(sc); });
  return elLib;
}
function endEl() { const c = EL; EL = null; elKind = null; elStarting = null; S.listening = false; S.speaking = false; S.busy = false; if (c) c.endSession().catch(() => {}); avState(); }
function memoryText() {
  const f = S.fam, lines = (S.chat || []).filter(m => !m.local && !m.is_error).slice(-16)
    .map(m => (m.sender === 'child' ? f.child_name : (f.avatar_name || 'AVÁ')) + ': ' + m.body.replace(/\s+/g, ' ').slice(0, 220));
  return lines.length ? lines.join('\n').slice(-2200) : (f.lang === 'en' ? '(This is your first chat together.)' : '(Esta es su primera plática juntos.)');
}
async function logChat(sender, body, voice) {
  const f = S.fam; if (!f || !body) return;
  try {
    const { data } = await sb.rpc('log_chat', { p_family: f.id, p_sender: sender, p_body: body, p_voice: !!voice });
    if (data && data.urgent) showHelp();
  } catch (e) {}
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
      dynamicVariables: { child_name: f.child_name, child_age: String(f.child_age || ''), avatar_name: f.avatar_name || 'AVÁ', lang_name: en ? 'English' : 'Spanish (Latin American)', memory: memoryText(), greeting: voice || fresh ? (en ? `Hi ${f.child_name}! It's me, ${f.avatar_name || 'AVÁ'}. How are you today?` : `¡Hola, ${f.child_name}! Soy ${f.avatar_name || 'AVÁ'}. ¿Cómo estás hoy?`) : ' ' },
      overrides: {
        agent: { language: en ? 'en' : 'es' },
        tts: { voiceId: EL_VOICE[f.voice] || EL_VOICE.airy },
        conversation: { textOnly: !voice },
      },
      clientTools: {
        report_feeling: async (p) => {
          try { const { data } = await sb.rpc('log_feeling', { p_family: f.id, p_mood: p.mood || 'unknown', p_risk: p.risk || 'none', p_reason: p.reason || '', p_topics: p.topics || '' }); if (data && data.urgent) showHelp(); } catch (e) {}
          return 'ok';
        },
      },
      onMessage: (m) => {
        const text = (m && m.message || '').trim(); if (!text || !/[\p{L}\p{N}]/u.test(text)) return;
        if (m.source === 'user') { if (elKind === 'voice') { S.chat.push({ sender: 'child', body: text, created_at: new Date().toISOString(), voice: true }); logChat('child', text, true); } }
        else { S.busy = false; S.chat.push({ sender: 'avatar', body: text, created_at: new Date().toISOString() }); logChat('avatar', text, elKind === 'voice'); }
        drawChat(); avState();
      },
      onModeChange: ({ mode }) => { if (elKind !== 'voice') return; S.speaking = mode === 'speaking'; S.listening = mode === 'listening'; S.busy = false; avState(); },
      onDisconnect: () => { if (EL) { EL = null; elKind = null; } S.listening = S.speaking = S.busy = false; avState(); },
      onError: (msg) => { console.warn('avatar error', msg); },
    };
    const c = await lib.Conversation.startSession(opts);
    EL = c; elKind = voice ? 'voice' : 'text';
    return c;
  })();
  try { return await elStarting; }
  catch (e) { console.warn(e); S.busy = false; avState(); toast(/permission|NotAllowed|microphone/i.test(String(e)) ? t('nomic') : t('aiOff')); return null; }
  finally { elStarting = null; if (elKind !== 'voice') { S.busy = false; } avState(); }
}
async function toggleTalk() {
  if (EL && elKind === 'voice') { endEl(); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast(t('nomic')); return; }
  await startEl(true);
}
async function sendChat(text) {
  if (!text) return;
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

/* ================= family view (parent + studio) ================= */
async function famView(fid, asStudio) {
  S.view = 'fam'; S.asStudio = asStudio; S.fid = fid;
  if (!asStudio) LS.set('fam', fid);
  const back = asStudio ? `<button class="btn ghost sm" data-a="studio">${esc(t('back'))}</button>` : `<button class="btn ghost sm" data-a="signout">${esc(t('signout'))}</button>`;
  const switcher = !asStudio && S.fams.length > 1 ? `<select id="fsw" aria-label="Child" style="width:auto;min-height:38px">${S.fams.map(f => `<option value="${f.id}"${f.id === fid ? ' selected' : ''}>${esc(f.child_name)}</option>`).join('')}</select>` : '';
  app(`${topbar(asStudio ? t('studio') : t('iamparent'), switcher + back)}
   <main class="gut"><div class="wrap dash">
    <div id="fv-head"></div><div id="fv-alerts"></div>
    <div class="grid2"><div class="stack"><div id="fv-report"></div><div id="fv-mood"></div></div><div class="stack"><div id="fv-avatar"></div><div id="fv-set"></div></div></div>
    <div id="fv-conv"></div>
   </div></main>${foot()}`);
  const sw = $('#fsw'); if (sw) sw.onchange = () => go(() => famView(sw.value, false));
  await loadFam();
  if (!S.fam) return;
  drawHead(); drawAlerts(); drawReport(); drawMoodConv(); drawAvatar(); drawSettings();
  const rl = debounce(async what => { await loadFam(); if (!S.fam) return; drawHead(); if (what.has('alerts')) drawAlerts(); if (what.has('reports')) drawReport(); if (what.has('messages')) drawMoodConv(); if (what.has('avatar')) drawAvatar(); what.clear(); }, 400);
  const pending = new Set();
  const ch = sb.channel('fam-' + fid);
  for (const [tb, key] of [['messages', 'messages'], ['alerts', 'alerts'], ['reports', 'reports'], ['avatar_rounds', 'avatar']])
    ch.on('postgres_changes', { event: '*', schema: 'public', table: tb, filter: 'family_id=eq.' + fid }, () => { pending.add(key); rl(pending); });
  ch.on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'families', filter: 'id=eq.' + fid }, p => { const st = S.fam && S.fam.avatar_status; if (p.new.avatar_status !== st || p.new.round !== S.fam.round) pending.add('avatar'); rl(pending); });
  ch.subscribe(); S.chans.push(ch);
}
async function loadFam() {
  const fid = S.fid;
  const [f, al, rp, rd] = await Promise.all([
    sb.from('families').select(FAM_COLS).eq('id', fid).maybeSingle(),
    sb.from('alerts').select('*').eq('family_id', fid).order('created_at', { ascending: false }).limit(20),
    sb.from('reports').select('*').eq('family_id', fid).order('created_at', { ascending: false }).limit(12),
    sb.from('avatar_rounds').select('*').eq('family_id', fid).order('n', { ascending: false }),
  ]);
  if (!f.data) { app(`${topbar(t('studio'))}<main class="gut"><div class="wrap empty">${esc(t('err'))}</div></main>`); S.fam = null; return; }
  S.fam = f.data; S.alerts = al.data || []; S.reports = rp.data || []; S.rounds = rd.data || [];
}
function drawHead() {
  const f = S.fam;
  setHTML('#fv-head', `<div class="kidhead"><div class="ph">${img(f.avatar_path || f.drawing_path, f.avatar_name)}</div>
   <div class="stack" style="gap:4px"><h1>${esc(f.child_name)}</h1><div class="row small soft"><span>${esc(t('ageN', f.child_age))}</span>
   <span class="pill ${f.avatar_status === 'approved' ? 'mint' : f.avatar_status === 'waiting' ? 'gold' : 'blue'}">${esc(f.avatar_name ? f.avatar_name + ' · ' : '')}${esc(tm(T.st, f.avatar_status))}</span>
   <span>${esc(t('lastTalk'))}: ${esc(fmtWhen(f.last_child_at && Date.parse(f.last_child_at)))}</span></div></div></div>`);
  hydrate($('#fv-head'));
}
function drawAlerts() {
  const key = S.asStudio ? 'seen_studio' : 'seen_parent';
  const open = (S.alerts || []).filter(a => !a[key]);
  setHTML('#fv-alerts', open.length ? `<section class="sec"><h2>${esc(t('alerts'))} <span class="badge">${open.length}</span></h2>${open.map(a => `
   <div class="alert"><div class="row"><b>${esc(fmtWhen(Date.parse(a.created_at)))}</b><span class="pill red">${esc(a.reason)}</span></div>
   <div class="small soft">${esc(t('childWrote'))}: <q>${esc(a.excerpt)}</q></div>
   <div class="small soft">${esc(t('avReplied'))}: ${esc(a.reply)}</div>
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
    if (data.skipped === 'no_messages') toast(t('nomsgs')); else if (data.skipped === 'ai_not_configured') toast(t('aiOff')); else if (!data.ok) throw new Error('x');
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
function drawAvatar() {
  const f = S.fam, rs = S.rounds || [];
  const canDeliver = S.asStudio && f.avatar_status !== 'none';
  const rounds = rs.map(r => `<div class="round">${img(r.drawing_path, t('drawing'))}<div class="x"><b>${esc(t('round'))} ${r.n} · <span class="pill">${esc(tm(T.rst, r.status))}</span></b>
     ${r.child_note ? `<span>${esc(t('childSaid'))}: ${esc(r.child_note)}</span>` : ''}${r.feedback ? `<span>${esc(t('childFb'))}: ${esc(r.feedback)}</span>` : ''}${r.raquel_note ? `<span>${esc(t('yourNote'))}: ${esc(r.raquel_note)}</span>` : ''}
     <span class="small muted">${esc(fmtWhen(Date.parse(r.created_at)))}</span></div>${r.avatar_path ? img(r.avatar_path, 'Avatar') : '<div class="thumb"></div>'}</div>`).join('');
  const form = canDeliver ? `<div class="stack" style="border-top:1px solid var(--line);padding-top:14px">
     ${fileBox('ai', t('upAv'))}
     <div class="field"><span class="lbl">${esc(t('voice'))}</span><div class="voices">${VOICES.map(([id, en, es]) => `<label><input type="radio" name="vo" value="${id}"${(f.voice || 'airy') === id ? ' checked' : ''}> ${esc(L() === 'es' ? es : en)}</label>`).join('')}</div>
     <div><button class="btn ghost sm" data-a="testvoice">${ICON.sound} ${esc(t('test'))}</button></div></div>
     <div class="field"><label for="rn">${esc(t('noteKid'))}</label><textarea id="rn" maxlength="400"></textarea></div>
     ${f.avatar_status !== 'waiting' ? `<p class="small muted">${esc(t('newVerH'))}</p>` : ''}<div><button class="btn" data-a="deliver" id="dl">${esc(f.avatar_status === 'waiting' ? t('deliver') : t('newVer'))}</button></div></div>` : '';
  setHTML('#fv-avatar', `<section class="card stack"><h2>${esc(t('avatar'))} <span class="pill ${f.avatar_status === 'waiting' ? 'gold' : ''}">${esc(tm(T.st, f.avatar_status))}</span></h2>
    ${rs.length ? `<div class="rounds">${rounds}</div>` : `<p class="muted">${esc(tm(T.st, 'none'))}</p>`}${form}</section>`);
  hydrate($('#fv-avatar')); if (canDeliver) bindPreview('ai');
}
async function deliver() {
  const f = S.fam, file = $('#ai').files[0], b = $('#dl');
  if (!file) return toast(t('needAvImg'));
  b.disabled = true; b.textContent = t('sending');
  try {
    const path = await upload(f.id, 'avatars', file, 1024, 'image/webp');
    const voice = ($('input[name=vo]:checked') || {}).value || 'airy';
    const { error } = await sb.rpc('deliver_avatar', { p_family: f.id, p_path: path, p_voice: voice, p_note: $('#rn').value.trim() });
    if (error) throw error;
    toast(t('delivered'));
    await loadFam(); drawHead(); drawAvatar();
  } catch (e) { toast(errText(e)); b.disabled = false; b.textContent = f.avatar_status === 'waiting' ? t('deliver') : t('newVer'); }
}
async function drawSettings() {
  const f = S.fam;
  if (S.asStudio) { setHTML('#fv-set', `<section class="card stack"><h3>${esc(t('famset'))}</h3><dl class="kv"><dt>${esc(t('parentName'))}</dt><dd>${esc(f.parent_name)}</dd><dt>${esc(t('code'))}</dt><dd>${esc(f.code)}</dd><dt>${esc(t('lang'))}</dt><dd>${f.lang === 'es' ? 'Español' : 'English'}</dd></dl></section>`); return; }
  setHTML('#fv-set', `<section class="card stack"><h3>${esc(t('famset'))}</h3>
    <button class="btn" data-a="openkid">${ICON.kid} ${esc(t('openkid'))}</button>
    <dl class="kv"><dt>${esc(t('code'))}</dt><dd>${esc(f.code)}</dd></dl>
    <form class="row" id="npf"><input id="np" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="${esc(t('newpin'))}" style="width:180px" autocomplete="off"><button class="btn soft sm" type="submit">${esc(t('savePin'))}</button></form>
   </section>${await notifCard(false)}`);
  if (!$('#npf')) return;
  $('#npf').onsubmit = async e => { e.preventDefault(); const { error } = await sb.rpc('set_pin', { p_family: f.id, p_pin: $('#np').value }); toast(error ? t('e_missing_fields') : t('saved')); if (!error) $('#np').value = ''; };
}

/* ================= studio ================= */
async function studio(openFid) {
  if (openFid) return famView(openFid, true);
  S.view = 'studio'; S.tab = S.tab || 'req';
  app(`${topbar(t('studio'), `<button class="btn ghost sm" data-a="signout">${esc(t('signout'))}</button>`)}
   <main class="gut"><div class="wrap dash"><div class="tabs" role="tablist" id="stabs"></div><div id="sbody"></div></div></main>${foot()}`);
  await loadStudio(); drawStudio();
  const re = debounce(async () => { await loadStudio(); if (S.view === 'studio') drawStudio(); }, 500);
  const ch = sb.channel('studio')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'avatar_rounds' }, p => { const f = (S.sfams || []).find(x => x.id === p.new.family_id); toast(t('newreq', f ? f.child_name : '…')); ding(); re(); })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'alerts' }, p => { const f = (S.sfams || []).find(x => x.id === p.new.family_id); toast(t('newalert', f ? f.child_name : '…'), 8000); ding(); re(); })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'families' }, re)
    .subscribe();
  S.chans.push(ch);
}
function ding() { try { const c = new (window.AudioContext || window.webkitAudioContext)(); const o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.setValueAtTime(0.15, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.5); o.start(); o.stop(c.currentTime + 0.5); } catch (e) {} }
async function loadStudio() {
  const [f, a] = await Promise.all([
    sb.from('families').select(FAM_COLS).order('avatar_updated_at', { ascending: true }),
    sb.from('alerts').select('*').eq('seen_studio', false).order('created_at', { ascending: false }).limit(50),
  ]);
  S.sfams = f.data || []; S.salerts = a.data || [];
  document.title = (S.sfams.filter(x => x.avatar_status === 'waiting').length + S.salerts.length ? `(${S.sfams.filter(x => x.avatar_status === 'waiting').length + S.salerts.length}) ` : '') + 'AVÁ OR';
}
async function drawStudio() {
  if (!$('#stabs')) return;
  const fs = S.sfams, al = S.salerts;
  const waiting = fs.filter(f => f.avatar_status === 'waiting'), review = fs.filter(f => f.avatar_status === 'review');
  const tabs = [['req', t('req'), waiting.length], ['alerts', t('alerts'), al.length], ['rev', t('inRev'), 0], ['fams', t('fams'), 0], ['team', t('team'), 0]];
  setHTML('#stabs', tabs.map(([k, l, n]) => `<button role="tab" data-a="stab" data-v="${k}" aria-selected="${S.tab === k}">${esc(l)}${n ? `<span class="badge">${n}</span>` : ''}</button>`).join(''));
  const item = (f, sub) => `<button class="item" data-a="openfam" data-v="${f.id}">${img(f.avatar_path || f.drawing_path, '')}<span class="t"><b>${esc(f.child_name)} · ${esc(t('ageN', f.child_age))}${f.avatar_name ? ' · ' + esc(f.avatar_name) : ''}</b><span class="small muted">${esc(sub)}</span></span><span class="pill">${esc(t('open'))}</span></button>`;
  let body = '';
  if (S.tab === 'req') body = waiting.length ? `<div class="list">${waiting.map(f => item(f, `${t('round')} ${f.round} · ${t('waitingSince')} ${fmtWhen(Date.parse(f.avatar_updated_at))}`)).join('')}</div>` : `<div class="empty"><img src="img/timmy.webp" alt="">${esc(t('nothing'))}</div>`;
  if (S.tab === 'rev') body = review.length ? `<div class="list">${review.map(f => item(f, `${t('round')} ${f.round} · ${fmtWhen(Date.parse(f.avatar_updated_at))}`)).join('')}</div>` : `<div class="empty">${esc(t('nothing'))}</div>`;
  if (S.tab === 'fams') body = fs.length ? `<div class="list">${[...fs].sort((a, b) => a.child_name.localeCompare(b.child_name)).map(f => item(f, `${tm(T.st, f.avatar_status)} · ${t('lastTalk')}: ${fmtWhen(f.last_child_at && Date.parse(f.last_child_at))}`)).join('')}</div>` : `<div class="empty">${esc(t('nothing'))}</div>`;
  if (S.tab === 'alerts') body = al.length ? al.map(a => { const f = fs.find(x => x.id === a.family_id) || {}; return `<div class="alert"><div class="row"><b>${esc(f.child_name || '')}</b><span class="small soft">${esc(fmtWhen(Date.parse(a.created_at)))}</span><span class="pill red">${esc(a.reason)}</span></div><div class="small soft"><q>${esc(a.excerpt)}</q></div><div class="row"><button class="btn sm soft" data-a="openfam" data-v="${a.family_id}">${esc(t('open'))}</button><button class="btn sm red" data-a="seen" data-v="${a.id}">${esc(t('seen'))}</button></div></div>`; }).join('') : `<div class="empty">${esc(t('nothing'))}</div>`;
  if (S.tab === 'team') body = `<div class="grid2">${await settingsCards()}<form class="card stack" id="tf"><h3>${esc(t('addAdmin'))}</h3><p class="small muted">${esc(t('addAdminH'))}</p><input id="te" type="email" placeholder="${esc(t('email'))}" autocomplete="off"><div><button class="btn sm" type="submit">${esc(t('add'))}</button></div></form>${await notifCard(true)}</div>`;
  setHTML('#sbody', body); hydrate($('#sbody'));
  bindSettings();
  const tf = $('#tf'); if (tf) tf.onsubmit = async e => { e.preventDefault(); const { data, error } = await sb.rpc('add_admin', { p_email: $('#te').value }); toast(error ? t('err') : data ? t('added') : t('notFound')); if (data) $('#te').value = ''; };
}

async function settingsCards() {
  const { data: st } = await sb.rpc('studio_settings'); const c = st || {};
  const wl = c.wa_last === 'not configured' ? t('waNone') : c.wa_last; const last = c.wa_last ? `<p class="small ${/^ok/i.test(c.wa_last) ? 'soft' : 'err'}">${esc(t('waLast'))}: ${esc(wl)}</p>` : '';
  return `<div class="card stack" id="aif"><h3>${esc(t('aiT'))} <span class="pill mint">${esc(t('aiOn'))}</span></h3>
    <p class="small muted">${esc(t('aiH'))}</p></div>
   <form class="card stack" id="waf"><h3>${esc(t('waT'))} ${c.wa_key ? `<span class="pill mint">${esc(t('waKeySet'))}</span>` : ''}</h3><p class="small soft">${esc(t('waH'))}</p>
    <div class="field"><label for="wap">${esc(t('waPhone'))}</label><input id="wap" type="tel" value="${esc(c.wa_phone || '')}" autocomplete="off"></div>
    <div class="field"><label for="wak">${esc(t('waKey'))}</label><input id="wak" type="password" autocomplete="off" placeholder="${c.wa_key ? '••••••' : ''}"></div>
    <p class="note">${esc(t('waSteps'))}</p><p class="small muted">${esc(t('waMx'))}</p>
    <div class="row"><button class="btn sm" type="submit">${esc(t('save'))}</button><button class="btn ghost sm" type="button" data-a="watest">${esc(t('waTest'))}</button></div>${last}</form>`;
}
function bindSettings() {
  const aif = $('#aif'); if (aif) aif.onsubmit = async e => { e.preventDefault(); const v = $('#aik').value.trim(); if (!/^sk-ant-/.test(v)) return toast('sk-ant-…'); const { error } = await sb.rpc('set_studio_setting', { p_key: 'anthropic_key', p_value: v }); toast(error ? t('err') : t('saved')); drawStudio(); };
  const waf = $('#waf'); if (waf) waf.onsubmit = async e => { e.preventDefault(); const ph = $('#wap').value.replace(/[^\d+]/g, ''); const k = $('#wak').value.trim();
    const r1 = await sb.rpc('set_studio_setting', { p_key: 'wa_phone', p_value: ph }); let err = r1.error;
    if (k) { const r2 = await sb.rpc('set_studio_setting', { p_key: 'wa_apikey', p_value: k }); err = err || r2.error; }
    toast(err ? t('err') : t('saved')); drawStudio(); };
}
async function waTest() { const { error } = await sb.rpc('test_whatsapp'); if (error) return toast(t('err')); toast(t('working')); setTimeout(() => { if (S.view === 'studio') drawStudio(); }, 6000); }

/* ================= events ================= */
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a, v = el.dataset.v;
  switch (a) {
    case 'lang': S.lang = v; LS.set('lang', v); document.documentElement.lang = v; route(); break;
    case 'home': location.hash = ''; go(welcome); break;
    case 'w-kid': toast(t('kidNeedsParent'), 6000); break;
    case 'w-parent': go(() => authView('parent', 'in')); break;
    case 'w-studio': go(() => authView('studio', 'in')); break;
    case 'amode': authView(S.authKind, v); break;
    case 'signout': LS.set('kid', null); location.hash = ''; await sb.auth.signOut(); S.user = null; route(); break;
    case 'studio': location.hash = ''; go(() => studio(null)); break;
    case 'stab': S.tab = v; drawStudio(); break;
    case 'openfam': location.hash = '#fam-' + v; go(() => famView(v, true)); break;
    case 'seen': { const { error } = await sb.rpc('mark_alert_seen', { p_alert: v }); if (error) return toast(t('err')); if (S.view === 'studio') { await loadStudio(); drawStudio(); } else { await loadFam(); drawAlerts(); } break; }
    case 'prep': prepReport(); break;
    case 'rep': drawReport(v); break;
    case 'day': drawMoodConv(v); break;
    case 'deliver': deliver(); break;
    case 'watest': waTest(); break;
    case 'testvoice': { const vo = ($('input[name=vo]:checked') || {}).value || 'airy'; unlockSpeech(); const was = S.sound; S.sound = true; speak(t('hi', S.fam.child_name, S.fam.avatar_name || 'AVÁ'), vo, S.fam.lang); S.sound = was; break; }
    case 'push': try { if (await enablePush()) { toast(t('notifOk')); if (S.view === 'studio') drawStudio(); else drawSettings(); } } catch (err) { toast(t('notifNo')); } break;
    case 'openkid': LS.set('kid', S.fam.id); unlockSpeech(); go(childView); break;
    case 'kidlock': pinModal(() => { LS.set('kid', null); document.documentElement.lang = S.lang; route(); }); break;
    case 'closemodal': $('#modal').hidden = true; break;
    case 'sound': S.sound = !S.sound; LS.set('sound', S.sound ? '1' : '0'); el.setAttribute('aria-pressed', S.sound); if (!S.sound && SS) SS.cancel(); break;
    case 'kidsend': kidSendDrawing(); break;
    case 'love': kidDecision(true); break;
    case 'wantchange': $('#chg').hidden = false; $('#fb').focus(); break;
    case 'sendchange': kidDecision(false); break;
    case 'mic': toggleTalk(); break;
  }
});
const markBadge = () => document.body.classList.toggle('nlb', !!document.getElementById('nl-badge-frame'));
new MutationObserver(markBadge).observe(document.body, { childList: true }); markBadge();
document.addEventListener('visibilitychange', () => { if (document.hidden && EL && elKind === 'voice') endEl(); });
boot().catch(() => welcome());
})();
