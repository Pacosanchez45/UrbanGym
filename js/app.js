const content = {
  es: {
    skip:'Saltar al contenido', menu:'Menú', navPrograms:'Programas', navSchedule:'Agenda', navTeam:'Equipo', navMemberships:'Membresías', trial:'Prueba el club',
    heroEyebrow:'Málaga · Entrenamiento de rendimiento', heroLine1:'CONSTRUYE', heroLine2:'UNA FUERZA', heroLine3:'QUE SE NOTE.', heroText:'Entrenamiento exigente, seguimiento real y un espacio diseñado para avanzar. Sin postureo. Sin rutinas vacías.', heroCta:'Reserva una sesión', openNow:'Abierto hoy', location:'Distrito Centro · Málaga',
    manifestoLabel:'El club', manifestoTitle:'NO VIENES A OCUPAR UNA MÁQUINA. VIENES A CAMBIAR TU RENDIMIENTO.', manifestoText:'UrbanGym combina programación, coaching y recuperación en un mismo sistema. Cada sesión tiene una intención y cada bloque, una progresión medible.', ratio:'Ratio máximo por coach', sessions:'Sesiones semanales', rating:'Valoración de socios',
    programsLabel:'Programas', programsTitle:'ELIGE TU RETO.', programsText:'Cuatro formas de entrenar. Una progresión común: moverte mejor, rendir más y sostenerlo en el tiempo.', bookClass:'Reservar clase',
    scheduleLabel:'Agenda', scheduleTitle:'TU SEMANA, EN MOVIMIENTO.', scheduleText:'Explora las próximas sesiones y encuentra el momento que encaja contigo.', monday:'LUN 05', tuesday:'MAR 06', wednesday:'MIÉ 07', reserve:'Reservar', spots:'plazas', full:'Completa',
    atmosphereQuote:'NO BUSCAMOS QUE ACABES AGOTADO. BUSCAMOS QUE VUELVAS MÁS CAPAZ.', methodCaption:'MÉTODO / CONSTANCIA / RESULTADO',
    teamLabel:'Coaches', teamTitle:'ENTRENA CON CRITERIO.', teamText:'Un equipo que observa, corrige y adapta. La técnica y el progreso están por encima del ego.', coach1:'Fuerza & rendimiento', coach2:'HIIT & acondicionamiento', coach3:'Boxeo & motor',
    membershipLabel:'Membresías', membershipTitle:'ENTRA. ENTRENA. EVOLUCIONA.', membershipText:'Sin permanencia. Empieza con una sesión de valoración y elige el ritmo que puedes sostener.', monthly:'Mensual', annual:'Anual −15%', perMonth:'/ mes', base1:'Acceso en horario valle', base2:'2 clases por semana', base3:'App de seguimiento', pro1:'Acceso completo', pro2:'Clases ilimitadas', pro3:'Revisión cada 8 semanas', elite1:'Todo lo incluido en Pro', elite2:'2 sesiones personales', elite3:'Reserva prioritaria', choose:'Elegir plan', recommended:'RECOMENDADO',
    recoveryEyebrow:'RECUPERACIÓN / MOVILIDAD', recoveryTitle:'PROGRESAR TAMBIÉN ES SABER PARAR.', recoveryText:'Movilidad guiada, descarga y trabajo regenerativo para que el siguiente entrenamiento empiece mejor que el anterior.', finalEyebrow:'TU PRIMERA SESIÓN EMPIEZA AQUÍ', finalTitle:'VEN A ENTRENAR.<br>DECIDE DESPUÉS.', finalCta:'Reservar sesión gratuita', footerText:'Rendimiento, comunidad y entrenamiento con intención.', portfolio:'Volver al portfolio',
    dialogEyebrow:'PRIMERA SESIÓN', dialogTitle:'CUÉNTANOS CÓMO QUIERES ENTRENAR.', name:'Nombre', email:'Email', goal:'Objetivo principal', selectGoal:'Selecciona una opción', goalStrength:'Ganar fuerza', goalConditioning:'Mejorar resistencia', goalMobility:'Moverme mejor', goalOther:'Otro objetivo', sendRequest:'Solicitar sesión', success:'Solicitud recibida. Te contactaremos para elegir horario.'
  },
  en: {
    skip:'Skip to content', menu:'Menu', navPrograms:'Programs', navSchedule:'Schedule', navTeam:'Team', navMemberships:'Memberships', trial:'Try the club',
    heroEyebrow:'Málaga · Performance training', heroLine1:'BUILD', heroLine2:'A STRENGTH', heroLine3:'THAT SHOWS.', heroText:'Demanding training, real feedback and a space built for progress. No posturing. No empty routines.', heroCta:'Book a session', openNow:'Open today', location:'City Centre · Málaga',
    manifestoLabel:'The club', manifestoTitle:'YOU ARE NOT HERE TO OCCUPY A MACHINE. YOU ARE HERE TO CHANGE YOUR PERFORMANCE.', manifestoText:'UrbanGym combines programming, coaching and recovery in one system. Every session has a purpose and every block has measurable progression.', ratio:'Maximum coach ratio', sessions:'Weekly sessions', rating:'Member rating',
    programsLabel:'Programs', programsTitle:'CHOOSE YOUR CHALLENGE.', programsText:'Four ways to train. One shared progression: move better, perform more and sustain it over time.', bookClass:'Book a class',
    scheduleLabel:'Schedule', scheduleTitle:'YOUR WEEK, IN MOTION.', scheduleText:'Explore the next sessions and find the time that works for you.', monday:'MON 05', tuesday:'TUE 06', wednesday:'WED 07', reserve:'Book', spots:'spots', full:'Full',
    atmosphereQuote:'WE DO NOT WANT YOU TO LEAVE EXHAUSTED. WE WANT YOU TO COME BACK MORE CAPABLE.', methodCaption:'METHOD / CONSISTENCY / RESULT',
    teamLabel:'Coaches', teamTitle:'TRAIN WITH PURPOSE.', teamText:'A team that observes, corrects and adapts. Technique and progress come before ego.', coach1:'Strength & performance', coach2:'HIIT & conditioning', coach3:'Boxing & engine',
    membershipLabel:'Memberships', membershipTitle:'ENTER. TRAIN. EVOLVE.', membershipText:'No long-term contract. Start with an assessment session and choose a pace you can sustain.', monthly:'Monthly', annual:'Annual −15%', perMonth:'/ month', base1:'Off-peak access', base2:'2 classes per week', base3:'Progress app', pro1:'Full access', pro2:'Unlimited classes', pro3:'Review every 8 weeks', elite1:'Everything in Pro', elite2:'2 personal sessions', elite3:'Priority booking', choose:'Choose plan', recommended:'RECOMMENDED',
    recoveryEyebrow:'RECOVERY / MOBILITY', recoveryTitle:'PROGRESS ALSO MEANS KNOWING WHEN TO STOP.', recoveryText:'Guided mobility, release and restorative work so your next training session starts better than the last.', finalEyebrow:'YOUR FIRST SESSION STARTS HERE', finalTitle:'COME AND TRAIN.<br>DECIDE AFTER.', finalCta:'Book a free session', footerText:'Performance, community and training with purpose.', portfolio:'Back to portfolio',
    dialogEyebrow:'FIRST SESSION', dialogTitle:'TELL US HOW YOU WANT TO TRAIN.', name:'Name', email:'Email', goal:'Main goal', selectGoal:'Choose an option', goalStrength:'Build strength', goalConditioning:'Improve conditioning', goalMobility:'Move better', goalOther:'Another goal', sendRequest:'Request session', success:'Request received. We will contact you to choose a time.'
  }
};

const programs = {
  es: {
    strength:{image:'img/hero-performance.webp',alt:'Entrenamiento de fuerza en UrbanGym',kicker:'FUERZA / TÉCNICA / PROGRESIÓN',title:'STRENGTH LAB',description:'Domina los patrones básicos, desarrolla fuerza útil y progresa con un plan que adapta volumen e intensidad a tu nivel.',list:['60 minutos','Máximo 8 personas','Todos los niveles']},
    engine:{image:'img/class-performance.webp',alt:'Clase de acondicionamiento en UrbanGym',kicker:'RESISTENCIA / POTENCIA / EQUIPO',title:'ENGINE ROOM',description:'Intervalos medidos, trineos y ergómetros para construir una resistencia que se traduce dentro y fuera del gimnasio.',list:['50 minutos','Trabajo por estaciones','Intensidad adaptable']},
    fight:{image:'img/coach-mike.webp',alt:'Coach de boxeo de UrbanGym',kicker:'BOXEO / COORDINACIÓN / MOTOR',title:'FIGHT CLUB',description:'Técnica de golpeo, desplazamientos y trabajo de saco combinados con bloques de acondicionamiento.',list:['55 minutos','Material incluido','Sin contacto']},
    restore:{image:'img/recovery-space.webp',alt:'Zona de recuperación de UrbanGym',kicker:'MOVILIDAD / CONTROL / RECUPERACIÓN',title:'RESET / MOBILITY',description:'Recupera rango, mejora el control y reduce la carga acumulada mediante movilidad guiada y respiración.',list:['45 minutos','Baja intensidad','Ideal entre sesiones']}
  },
  en: {
    strength:{image:'img/hero-performance.webp',alt:'Strength training at UrbanGym',kicker:'STRENGTH / TECHNIQUE / PROGRESSION',title:'STRENGTH LAB',description:'Master the fundamental patterns, build useful strength and progress with volume and intensity adapted to your level.',list:['60 minutes','Maximum 8 people','All levels']},
    engine:{image:'img/class-performance.webp',alt:'Conditioning class at UrbanGym',kicker:'ENDURANCE / POWER / TEAM',title:'ENGINE ROOM',description:'Measured intervals, sleds and ergometers to build conditioning that transfers inside and outside the gym.',list:['50 minutes','Station-based work','Adaptable intensity']},
    fight:{image:'img/coach-mike.webp',alt:'UrbanGym boxing coach',kicker:'BOXING / COORDINATION / ENGINE',title:'FIGHT CLUB',description:'Striking technique, footwork and bag drills combined with focused conditioning blocks.',list:['55 minutes','Equipment included','Non-contact']},
    restore:{image:'img/recovery-space.webp',alt:'UrbanGym recovery zone',kicker:'MOBILITY / CONTROL / RECOVERY',title:'RESET / MOBILITY',description:'Restore range, improve control and reduce accumulated load through guided mobility and breathing.',list:['45 minutes','Low intensity','Ideal between sessions']}
  }
};

const schedule = {
  monday:[['07:00','STRENGTH LAB','Alex Rivera','4'],['13:30','RESET / MOBILITY','Emma Torres','7'],['18:30','ENGINE ROOM','Emma Torres','2'],['20:00','FIGHT CLUB','Mike Chen','0']],
  tuesday:[['06:30','ENGINE ROOM','Emma Torres','5'],['12:30','STRENGTH LAB','Alex Rivera','3'],['18:00','FIGHT CLUB','Mike Chen','6'],['19:30','STRENGTH LAB','Alex Rivera','1']],
  wednesday:[['07:00','RESET / MOBILITY','Emma Torres','8'],['14:00','ENGINE ROOM','Emma Torres','4'],['18:30','STRENGTH LAB','Alex Rivera','2'],['20:00','FIGHT CLUB','Mike Chen','3']]
};

let language = new URLSearchParams(location.search).get('lang') || localStorage.getItem('urbangym-language') || 'es';
if (!content[language]) language = 'es';
let activeProgram = 'strength';
let activeDay = 'monday';

const translate = () => {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(node => {
    const value = content[language][node.dataset.i18n];
    if (value) node.innerHTML = value;
  });
  document.querySelector('[data-language]').textContent = language === 'es' ? 'EN' : 'ES';
  document.title = language === 'es' ? 'UrbanGym Pro — Entrena con intención' : 'UrbanGym Pro — Train with purpose';
  renderProgram(activeProgram); renderSchedule(activeDay);
};

function renderProgram(key){
  activeProgram=key; const item=programs[language][key]; const panel=document.querySelector('#program-panel');
  panel.animate([{opacity:.45,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:350,easing:'cubic-bezier(.2,.75,.2,1)'});
  document.querySelector('[data-program-image]').src=item.image; document.querySelector('[data-program-image]').alt=item.alt;
  document.querySelector('[data-program-kicker]').textContent=item.kicker; document.querySelector('[data-program-title]').textContent=item.title; document.querySelector('[data-program-description]').textContent=item.description;
  document.querySelector('[data-program-list]').innerHTML=item.list.map(value=>`<li>${value}</li>`).join('');
  document.querySelectorAll('[data-program]').forEach(button=>button.setAttribute('aria-selected',String(button.dataset.program===key)));
}

function renderSchedule(day){
  activeDay=day; const copy=content[language]; const list=document.querySelector('[data-schedule-list]');
  list.innerHTML=schedule[day].map(([time,name,coach,places])=>`<article class="schedule-row"><time>${time}</time><h3>${name}</h3><p>${coach} · ${places==='0'?copy.full:`${places} ${copy.spots}`}</p><button type="button" data-open-trial ${places==='0'?'disabled':''}>${places==='0'?copy.full:copy.reserve}</button></article>`).join('');
  document.querySelectorAll('[data-day]').forEach(button=>button.setAttribute('aria-selected',String(button.dataset.day===day)));
  bindTrialButtons();
}

document.querySelector('[data-language]').addEventListener('click',()=>{language=language==='es'?'en':'es';localStorage.setItem('urbangym-language',language);history.replaceState(null,'',language==='en'?'?lang=en':location.pathname);translate()});
document.querySelectorAll('[data-program]').forEach(button=>button.addEventListener('click',()=>renderProgram(button.dataset.program)));
document.querySelectorAll('[data-day]').forEach(button=>button.addEventListener('click',()=>renderSchedule(button.dataset.day)));

const menuButton=document.querySelector('[data-menu-button]'); const mobileMenu=document.querySelector('[data-mobile-menu]');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));mobileMenu.classList.toggle('open',!open)});
mobileMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{mobileMenu.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));

const dialog=document.querySelector('[data-trial-dialog]');
function bindTrialButtons(){document.querySelectorAll('[data-open-trial]').forEach(button=>{button.onclick=()=>{if(typeof dialog.showModal==='function') dialog.showModal(); else dialog.setAttribute('open','')}})}
document.querySelector('[data-close-trial]').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog) dialog.close()});
document.querySelector('[data-trial-form]').addEventListener('submit',event=>{event.preventDefault();document.querySelector('[data-form-status]').textContent=content[language].success;event.currentTarget.reset()});

document.querySelectorAll('[data-billing]').forEach(button=>button.addEventListener('click',()=>{const annual=button.dataset.billing==='annual';document.querySelectorAll('[data-billing]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));document.querySelectorAll('[data-price]').forEach(price=>{const base=Number(price.dataset.price);price.textContent=`${annual?Math.round(base*.85):base}€`})}));

const header=document.querySelector('[data-header]'); window.addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>30),{passive:true});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:.14});
document.querySelectorAll('.reveal:not(.hero .reveal)').forEach(element=>observer.observe(element));

if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const hero=document.querySelector('[data-hero]'); const image=hero.querySelector('.hero-photo img');
  hero.addEventListener('pointermove',event=>{const bounds=hero.getBoundingClientRect();const x=((event.clientX-bounds.left)/bounds.width-.5)*10;const y=((event.clientY-bounds.top)/bounds.height-.5)*7;image.style.transform=`scale(1.025) translate(${x}px,${y}px)`});
  hero.addEventListener('pointerleave',()=>image.style.transform='scale(1)');
}

bindTrialButtons(); translate();
requestAnimationFrame(()=>document.querySelector('.hero').classList.add('ready'));
