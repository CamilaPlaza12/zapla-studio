{
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Guardado en el celular ---------- */
const CLAVE = 'japon-muestra';
let datos = {};
try { datos = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { /* sin guardado */ }
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch { /* sin guardado */ } };

/* ---------- Fechas: siempre la próxima temporada de cerezos ---------- */
const real = new Date();
const anio = real > new Date(real.getFullYear(), 3, 10) ? real.getFullYear() + 1 : real.getFullYear();
const dia = n => new Date(anio, 2, 26 + n);
const fmt = (d, o) => new Intl.DateTimeFormat('es-AR', o).format(d).replace(/\./g, '');
const corta = n => `${dia(n).getDate()} ${fmt(dia(n), { month: 'short' })}`;
const larga = n => fmt(dia(n), { weekday: 'long', day: 'numeric', month: 'long' });
const salida = Date.UTC(anio, 2, 27, 0, 0); // 26 de marzo, 21:00 en Argentina

/* ---------- El viaje (inventado) ---------- */
const LINEA = { viaje: '#1d2466', tokio: '#d62f16', fuji: '#1f66c4', kioto: '#8a2f7a', nara: '#587a14', miyajima: '#00786f', osaka: '#5038b8' };
const DIAS = [
  { n: 0, c: 'viaje', e: 0, lugar: 'Ezeiza', jp: '空港', t: 'Despegamos', p: [['Tarde', '18:00 en Ezeiza, tres horas antes.'], ['Noche', '21:00 sale el vuelo. Con la escala, llegamos en dos días de calendario.']] },
  { n: 2, c: 'tokio', e: .75, lugar: 'Tokio', jp: '東京', t: 'Llegada y primer ramen', p: [['Tarde', '14:00 aterrizaje. Tren hasta Asakusa y valijas al hotel.'], ['Noche', 'Ramen en la barra más chica que encontremos. A dormir temprano, si podemos.']] },
  { n: 3, c: 'tokio', e: 1, lugar: 'Tokio', jp: '浅草', t: 'Asakusa y los cerezos de Ueno', sello: 'asakusa', p: [['Mañana', 'Templo Senso-ji antes de las 9, con la calle Nakamise todavía tranquila.'], ['Tarde', 'Picnic bajo los cerezos en el parque Ueno.'], ['Noche', 'Paseo por el río Sumida con las luces de la Skytree.']] },
  { n: 4, c: 'tokio', e: 1.25, lugar: 'Tokio', jp: '渋谷', t: 'Harajuku y el cruce de Shibuya', sello: 'shibuya', p: [['Mañana', 'Bosque del santuario Meiji.'], ['Tarde', 'Harajuku: ropa rara y crepes.'], ['Noche', 'El cruce de Shibuya, primero desde abajo y después desde arriba. Karaoke.']] },
  { n: 5, c: 'fuji', e: 1.9, lugar: 'Monte Fuji', jp: '河口湖', t: 'Bici por el lago Kawaguchi', sello: 'fuji', p: [['Mañana', '9:15 micro desde Shinjuku, unas 2 horas.'], ['Tarde', 'Vuelta al lago en bici, con el Fuji de frente si está despejado.'], ['Noche', 'Ryokan: cena en yukata y baño termal.']] },
  { n: 6, c: 'fuji', e: 2.35, lugar: 'Fuji a Kioto', jp: '新幹線', t: 'La pagoda Chureito y el tren bala', p: [['Mañana', 'Unos 400 escalones hasta la foto de la pagoda con el Fuji atrás.'], ['Tarde', 'Micro a Mishima (1 h 30) y tren bala a Kioto.'], ['Noche', 'Llegada a Kioto y cena por Pontocho.']] },
  { n: 7, c: 'kioto', e: 2.85, lugar: 'Kioto', jp: '伏見稲荷', t: 'Los mil torii de Fushimi Inari', sello: 'inari', p: [['Mañana', '6:30 en el santuario, antes que nadie. Subir hasta el mirador.'], ['Tarde', 'Kiyomizu-dera y las callecitas de Higashiyama.'], ['Noche', 'Gion con los faroles prendidos.']] },
  { n: 8, c: 'kioto', e: 3.15, lugar: 'Kioto', jp: '嵐山', t: 'Bosque de bambú y Pabellón Dorado', sello: 'arashiyama', p: [['Mañana', 'Bosque de bambú de Arashiyama y puente Togetsukyo.'], ['Tarde', 'Kinkaku-ji, el Pabellón Dorado.'], ['Noche', 'Ceremonia del té. Tomi promete no hacer chistes.']] },
  { n: 9, c: 'nara', e: 4, lugar: 'Nara', jp: '奈良', t: 'Ciervos que saludan', sello: 'nara', p: [['Mañana', 'Tren a Nara, unos 45 minutos. Galletitas para los ciervos.'], ['Tarde', 'Todai-ji y su Buda gigante de bronce.'], ['Noche', 'Vuelta a Kioto y a armar la mochila chica.']] },
  { n: 10, c: 'miyajima', e: 5, lugar: 'Miyajima', jp: '宮島', t: 'El torii que flota', sello: 'miyajima', p: [['Mañana', 'Tren bala a Hiroshima, 1 h 36. Parque de la Paz.'], ['Tarde', 'Ferry de 10 minutos a la isla. Atardecer frente al gran torii.'], ['Noche', 'Dormimos en la isla, cuando ya se fueron todos. Ostras a la parrilla.']] },
  { n: 11, c: 'osaka', e: 5.76, lugar: 'Osaka', jp: '道頓堀', t: 'Dotonbori: comer hasta caer', p: [['Mañana', 'Ferry y tren bala a Osaka.'], ['Tarde', 'Mercado Kuromon.'], ['Noche', 'Takoyaki, okonomiyaki y carteles de neón en Dotonbori.']] },
  { n: 12, c: 'osaka', e: 6.12, lugar: 'Osaka', jp: '大阪城', t: 'El castillo y las últimas compras', sello: 'osaka', p: [['Mañana', 'Castillo de Osaka y su parque de cerezos.'], ['Tarde', 'Compras de último momento y una valija extra.'], ['Noche', 'Cena de despedida. Se pintan los darumas que faltan.']] },
  { n: 13, c: 'viaje', e: 7, lugar: 'A casa', jp: '帰国', t: 'Vuelta con la libreta llena', p: [['Mañana', 'Último café de máquina. Tren al aeropuerto de Kansai.'], ['Tarde', '17:00 sale el vuelo.']] }
];
const GENTE = [
  { id: 'vera', n: 'Vera', col: '#e63b20', som: '#b52811', d: 'Ver el Fuji sin una sola nube' },
  { id: 'tomi', n: 'Tomi', col: '#1f66c4', som: '#15498f', d: 'Pedir la cena entera en japonés' },
  { id: 'lola', n: 'Lola', col: '#e8a91c', som: '#bd8309', d: 'Que un ciervo le devuelva el saludo' },
  { id: 'nacho', n: 'Nacho', col: '#7a4bd0', som: '#57309f', d: 'Ganar algo en una máquina de peluches' }
];
const TRENES = [
  { n: 5, de: 'Shinjuku', a: 'Kawaguchiko', jde: '新宿', ja: '河口湖', sale: '9:15', que: 'Micro', coche: '2', as: '5A a 5D', c: '#ffe3b3' },
  { n: 6, de: 'Mishima', a: 'Kioto', jde: '三島', ja: '京都', sale: '16:25', que: 'Hikari', coche: '9', as: '12A a 12D', c: '#cfeadb' },
  { n: 10, de: 'Kioto', a: 'Hiroshima', jde: '京都', ja: '広島', sale: '8:20', que: 'Nozomi', coche: '7', as: '3A a 3D', c: '#ffd3dc' },
  { n: 11, de: 'Hiroshima', a: 'Shin-Osaka', jde: '広島', ja: '新大阪', sale: '11:00', que: 'Sakura', coche: '5', as: '8A a 8D', c: '#d3defa' }
];
const HOTELES = [
  { d: 2, h: 5, c: 'tokio', n: 'Hotel Kumo', l: 'Asakusa, Tokio', x: 'KUMO-2814', q: 'Dos habitaciones dobles, piso 9.' },
  { d: 5, h: 6, c: 'fuji', n: 'Ryokan Mizuumi', l: 'Lago Kawaguchi', x: 'MIZ-0331', q: 'Tatami, cena y desayuno. El baño termal cierra a las 23.' },
  { d: 6, h: 10, c: 'kioto', n: 'Casa Sakura', l: 'Higashiyama, Kioto', x: 'SAK-7702', q: 'Casa entera. Se dejan los zapatos en la entrada.' },
  { d: 10, h: 11, c: 'miyajima', n: 'Posada Shima', l: 'Isla de Miyajima', x: 'SHI-0405', q: 'Buscan las valijas en el puerto.' },
  { d: 11, h: 13, c: 'osaka', n: 'Hotel Neon', l: 'Namba, Osaka', x: 'NEO-1188', q: 'A cinco minutos de Dotonbori.' }
];
const SELLOS = [['asakusa', 'Asakusa', '浅草', 3], ['shibuya', 'Shibuya', '渋谷', 4], ['fuji', 'Kawaguchiko', '河口湖', 5], ['inari', 'Fushimi Inari', '稲荷', 7], ['arashiyama', 'Arashiyama', '嵐山', 8], ['nara', 'Nara', '奈良', 9], ['miyajima', 'Miyajima', '宮島', 10], ['osaka', 'Osaka', '大阪', 12]];
const FRASES = [
  ['すみません', 'Sumimasen', 'Disculpe. Sirve para todo: llamar al mozo, pasar, pedir perdón.'],
  ['ありがとうございます', 'Arigatō gozaimasu', 'Muchas gracias.'],
  ['これをください', 'Kore o kudasai', 'Esto, por favor. Señalando la carta, infalible.'],
  ['いくらですか', 'Ikura desu ka', '¿Cuánto sale?'],
  ['トイレはどこですか', 'Toire wa doko desu ka', '¿Dónde está el baño?'],
  ['この電車は京都に行きますか', 'Kono densha wa Kyōto ni ikimasu ka', '¿Este tren va a Kioto?'],
  ['肉なしでできますか', 'Niku nashi de dekimasu ka', '¿Puede ser sin carne?'],
  ['カードは使えますか', 'Kādo wa tsukaemasu ka', '¿Se puede pagar con tarjeta?'],
  ['お会計をお願いします', 'Okaikei o onegaishimasu', 'La cuenta, por favor.'],
  ['おいしい！', 'Oishii!', '¡Qué rico!']
];
const VALIJA = ['Pasaporte vigente', 'QR de Visit Japan Web, uno por persona', 'Seguro médico de viaje', 'Medias sanas: en muchos lugares se entra descalzo', 'Zapatillas ya caminadas', 'Campera liviana, a la noche refresca', 'Adaptador de enchufe de dos patas planas', 'Batería portátil', 'eSIM con datos', 'Bolsita para la basura: hay pocos tachos en la calle', 'Monedero para tantas monedas', 'Lugar libre para la vuelta'];
const DATOS = [['Visa', 'Con pasaporte argentino no hace falta para turismo de hasta 90 días.'], ['Hora', '12 horas más que en Argentina.'], ['Enchufes', '100 V, dos patas planas.'], ['Propina', 'No se deja. Puede resultar incómodo.'], ['Efectivo', 'Conviene llevar siempre algo: en templos y puestos chicos es lo que se usa.'], ['En el tren', 'Celular en silencio y nada de llamadas.'], ['Policía', '110'], ['Ambulancia y bomberos', '119']];
const SUERTES = [
  ['大吉', 'Gran suerte', 'El Fuji se va a despejar justo cuando saques el celular.'],
  ['吉', 'Buena suerte', 'La máquina te va a dar el café caliente a la primera.'],
  ['中吉', 'Suerte media', 'Te vas a perder en una estación y vas a encontrar el mejor ramen del viaje.'],
  ['小吉', 'Suerte chiquita', 'Un ciervo te va a saludar. Después te va a comer el mapa.'],
  ['末吉', 'Suerte que ya llega', 'La valija va a pesar 22,9 kilos.'],
  ['凶', 'Mala suerte', 'Se cura atando el papelito en el templo y comiendo un mochi.']
];
const ICONOS = {
  inicio: ['Inicio', 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'],
  plan: ['Viaje', 'M7 3h10a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3l2 3h-2.500l-2-3h-5l-2 3H5l2-3a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM6.500 6v5h11V6zM8 13.500a1.200 1.200 0 1 0 .01 0zM16 13.500a1.200 1.200 0 1 0 .01 0z'],
  reservas: ['Reservas', 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4zM14 8v2h2V8zM14 11v2h2v-2zM14 14v2h2v-2z'],
  sellos: ['Sellos', 'M9 3h6a2 2 0 0 1 2 2c0 3-2 4-2 7h3a2 2 0 0 1 2 2v3H4v-3a2 2 0 0 1 2-2h3c0-3-2-4-2-7a2 2 0 0 1 2-2zM4 19h16v2H4z'],
  mochila: ['Mochila', 'M9 5a3 3 0 0 1 6 0 6 6 0 0 1 4 5.700V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8.300A6 6 0 0 1 9 5zM8 13v5h8v-5zM9 9v1.500h6V9z']
};
const QR = 'M1 1.5h7m2 0h3m1 0h1m2 0h1m1 0h7M1 2.5h1m5 0h1m3 0h2m3 0h1m2 0h1m5 0h1M1 3.5h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h1m1 0h3m1 0h1m1 0h3m1 0h1M1 4.5h1m1 0h3m1 0h1m1 0h4m1 0h3m2 0h1m1 0h3m1 0h1M1 5.5h1m1 0h3m1 0h1m1 0h1m1 0h2m1 0h1m2 0h1m1 0h1m1 0h3m1 0h1M1 6.5h1m5 0h1m1 0h2m1 0h1m1 0h4m1 0h1m5 0h1M1 7.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M9 8.5h1m1 0h1m1 0h1m1 0h3M1 9.5h1m1 0h5m6 0h1m1 0h2m1 0h5M1 10.5h4m1 0h1m1 0h3m1 0h3m2 0h1m2 0h1m3 0h1M5 11.5h4m4 0h4m2 0h1m1 0h2m1 0h2M3 12.5h4m3 0h3m3 0h4m1 0h1m3 0h1M3 13.5h1m1 0h1m1 0h2m4 0h9m1 0h3M1 14.5h1m2 0h3m3 0h2m5 0h2m1 0h1m1 0h1m1 0h1M1 15.5h1m4 0h3m3 0h3m1 0h2m1 0h4m1 0h2M1 16.5h1m1 0h1m2 0h1m1 0h5m2 0h1m3 0h3m3 0h1M1 17.5h1m2 0h1m1 0h2m3 0h2m1 0h8m1 0h1M9 18.5h3m1 0h2m2 0h1m3 0h2M1 19.5h7m2 0h1m3 0h2m1 0h1m1 0h1m1 0h1m1 0h3M1 20.5h1m5 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m3 0h2m1 0h1M1 21.5h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h9m1 0h3M1 22.5h1m1 0h3m1 0h1m1 0h2m3 0h1m3 0h2m1 0h5M1 23.5h1m1 0h3m1 0h1m1 0h2m1 0h2m1 0h2m5 0h2m1 0h1M1 24.5h1m5 0h1m3 0h2m2 0h4m1 0h3m2 0h1M1 25.5h7m1 0h2m1 0h2m5 0h7';

/* ---------- Sonidos, sin archivos ---------- */
let audio;
function nota(f, cuando, dura, vol = .12, tipo = 'sine') {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime + cuando, o = audio.createOscillator(), g = audio.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f, t);
    if (tipo === 'triangle') o.frequency.exponentialRampToValueAtTime(f * .4, t + dura);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dura);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dura);
  } catch { /* sin sonido */ }
}
const campana = () => [784, 988, 1175, 1568].forEach((f, i) => nota(f, i * .16, .5));
const golpe = () => nota(170, 0, .16, .4, 'triangle');

/* ---------- Momento simulado del viaje ---------- */
const MOMENTOS = [['Antes de salir', null], ['Llegando a Tokio', 2], ['En Kioto', 7], ['En Miyajima', 10], ['De vuelta', 15]];
let momento = 0;
function diaActual() {
  if (MOMENTOS[momento][1] !== null) return MOMENTOS[momento][1];
  return Math.floor((new Date() - dia(0)) / 864e5);
}
const planDe = n => DIAS.filter(d => d.n <= n).pop();

/* ---------- Inicio ---------- */
$('fechas').textContent = `Del ${fmt(dia(0), { day: 'numeric', month: 'long' })} al ${fmt(dia(14), { day: 'numeric', month: 'long' })} de ${anio}. Cuatro amigos, seis paradas y una libreta para llenar de sellos.`;

const paleta = (id, cifras, texto) => `<div class="grupo"><div class="paletas" id="${id}">${'<b>0</b>'.repeat(cifras)}</div><span>${texto}</span></div>`;
function pintarTablero() {
  const n = diaActual(), t = $('tablero');
  if (n < 0 || (n === 0 && Date.now() < salida && momento === 0)) {
    t.innerHTML = `<p class="t-linea"><span>Próxima salida</span><span lang="ja">次の出発</span></p><div class="cuentareg">${paleta('p-d', 3, 'días')}${paleta('p-h', 2, 'horas')}${paleta('p-m', 2, 'minutos')}${paleta('p-s', 2, 'segundos')}</div><p class="t-pie">Ezeiza a Tokio, ${larga(0)} a las 21:00</p>`;
    tic(true);
  } else if (n <= 13) {
    const d = planDe(n), prox = TRENES.find(x => x.n >= n);
    t.innerHTML = `<p class="t-linea"><span>Hoy, ${larga(d.n)}</span><span lang="ja">${d.jp}</span></p><p class="t-hoy">${d.t}</p><ul>${d.p.map(p => `<li><b>${p[0]}</b><span>${p[1]}</span></li>`).join('')}</ul>${prox ? `<p class="t-pie">Próximo pasaje: ${prox.de} a ${prox.a}, ${corta(prox.n)} a las ${prox.sale}</p>` : ''}<a class="btn" href="#plan">Ver el día en el recorrido</a>`;
  } else {
    const s = Object.keys(datos.sellos || {}).length;
    t.innerHTML = `<p class="t-linea"><span>Fin del recorrido</span><span lang="ja">おかえり</span></p><p class="t-hoy">Okaeri: bienvenidos a casa</p><p class="t-pie">${s ? `Volvieron con ${s} de 8 sellos.` : 'La libreta quedó vacía: hay que volver.'} Falta decidir quién muestra las fotos primero.</p><a class="btn" href="#sellos">Abrir la libreta</a>`;
  }
}
function poner(id, valor, cifras) {
  const c = $(id); if (!c) return;
  [...String(valor).padStart(cifras, '0')].forEach((x, i) => {
    const b = c.children[i];
    if (b && b.textContent !== x) { b.textContent = x; if (!quieto) { b.classList.remove('cae'); void b.offsetWidth; b.classList.add('cae'); } }
  });
}
function tic() {
  const s = Math.max(0, Math.floor((salida - Date.now()) / 1000));
  poner('p-d', Math.floor(s / 86400), 3); poner('p-h', Math.floor(s % 86400 / 3600), 2);
  poner('p-m', Math.floor(s % 3600 / 60), 2); poner('p-s', s % 60, 2);
  relojes();
}
function relojes() {
  const h = z => new Intl.DateTimeFormat('es-AR', { timeZone: z, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());
  for (const [id, z] of [['ba', 'America/Argentina/Buenos_Aires'], ['tk', 'Asia/Tokyo']]) {
    const t = h(z), [hh, mm] = t.split(':').map(Number), c = $('r-' + id); if (!c) return;
    c.classList.toggle('noche', hh < 6 || hh >= 19);
    c.querySelector('.hh').setAttribute('transform', `rotate(${hh * 30 + mm / 2} 60 60)`);
    c.querySelector('.mm').setAttribute('transform', `rotate(${mm * 6} 60 60)`);
    c.querySelector('strong').textContent = t;
    c.querySelector('small').textContent = hh < 6 ? 'de madrugada' : hh < 12 ? 'de la mañana' : hh < 19 ? 'de la tarde' : 'de la noche';
  }
}
$('relojes').innerHTML = [['ba', 'Buenos Aires'], ['tk', 'Tokio']].map(([id, n]) => `<div class="reloj" id="r-${id}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="cara" cx="60" cy="60" r="56"/>${Array.from({ length: 12 }, (_, i) => `<rect class="marca" x="58" y="9" width="4" height="${i % 3 ? 6 : 12}" transform="rotate(${i * 30} 60 60)"/>`).join('')}<rect class="hh" x="56.500" y="30" width="7" height="34" rx="3"/><rect class="mm" x="58" y="16" width="4" height="48" rx="2"/><circle cx="60" cy="60" r="6" fill="#e63b20"/></svg><div><span>${n}</span><strong></strong><small></small></div></div>`).join('');

function pintarMomentos() {
  $('momentos').innerHTML = MOMENTOS.map((m, i) => `<button type="button" data-i="${i}" aria-pressed="${i === momento}">${m[0]}</button>`).join('');
}
$('momentos').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  momento = +b.dataset.i; pintarMomentos(); pintarTablero(); pintarDias();
  $('tablero').scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' });
};

function pintarDarumas() {
  const c = datos.darumas ||= {};
  $('darumas').innerHTML = GENTE.map(g => `<button type="button" data-id="${g.id}" aria-pressed="${!!c[g.id]}">${Escenas.daruma(g.col, g.som, c[g.id])}<b>${g.n}</b><span>${g.d}</span><i>${c[g.id] ? '¡Cumplido!' : 'Falta un ojo'}</i></button>`).join('');
}
$('darumas').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const id = b.dataset.id; datos.darumas[id] = !datos.darumas[id]; guardar(); pintarDarumas();
  if (datos.darumas[id]) { golpe(); nota(988, .1, .5); }
  $('darumas').querySelector(`[data-id="${id}"]`).focus({ preventScroll: true });
};

const cajita = '<div class="cajita"><i></i><b lang="ja">おみくじ</b></div>';
$('omikuji').innerHTML = cajita;
let ultima = -1;
$('agitar').onclick = () => {
  const o = $('omikuji'); $('agitar').disabled = true;
  o.innerHTML = cajita; o.firstChild.classList.add('agita');
  for (let i = 0; i < 6; i++) nota(700 + i % 2 * 160, i * .12, .06, .07, 'square');
  setTimeout(() => {
    let i; do i = Math.floor(Math.random() * SUERTES.length); while (i === ultima);
    ultima = i; const s = SUERTES[i];
    o.innerHTML = `<div class="papelito"><b lang="ja">${s[0]}</b><div><strong>${s[1]}</strong><p>${s[2]}</p></div></div>`;
    nota(1318, 0, .7); $('agitar').disabled = false; $('agitar').textContent = 'Sacar otro';
  }, quieto ? 0 : 850);
};

/* ---------- Recorrido ---------- */
function pintarDias() {
  const hoy = diaActual();
  $('dias').innerHTML = '<div class="riel"><div class="trencito"><svg viewBox="0 0 30 44" aria-hidden="true"><path d="M15 0C24 0 29 10 29 20V40a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V20C1 10 6 0 15 0Z" fill="#fff" stroke="#1d2466" stroke-width="2"/><path d="M15 5c5 0 8 5 9 11H6c1-6 4-11 9-11z" fill="#1d2466"/><path d="M5 26h20v5H5z" fill="#e63b20"/></svg></div></div>' + DIAS.map(d => `
    <article data-e="${d.e}" style="--l:${LINEA[d.c]}" ${d.n === hoy ? 'class="hoy"' : ''}>
      <div class="punto"><b>${dia(d.n).getDate()}</b><span>${fmt(dia(d.n), { weekday: 'short' })}</span></div>
      <div class="ficha">
        <p class="donde"><span>${d.lugar}</span><span lang="ja">${d.jp}</span>${d.n === hoy ? '<em>Hoy</em>' : ''}</p>
        <h2>${d.t}</h2>
        <dl>${d.p.map(p => `<div><dt>${p[0]}</dt><dd>${p[1]}</dd></div>`).join('')}</dl>
        ${d.sello ? `<a class="alsello" href="#sellos" style="color:var(--l)"><svg viewBox="0 0 120 120" aria-hidden="true">${Escenas.sello[d.sello]}</svg>Acá hay sello</a>` : ''}
      </div>
    </article>`).join('');
  fichas = [...$('dias').querySelectorAll('article')];
}
let fichas = [];

// La ventanilla: tres capas que avanzan a distinta velocidad según el día que se está leyendo.
const vista = document.querySelector('.vista'), astro = vista.querySelector('.astro'), suelo = vista.querySelector('.suelo'), cerca = vista.querySelector('.cerca');
const armar = (sel, lista, k) => {
  vista.querySelector(sel).innerHTML = lista.map(s => `<svg viewBox="0 0 800 300">${s}</svg>`).join('');
  return { k, els: [...vista.querySelector(sel).children] };
};
const capas = [armar('.lejos', Escenas.lejos, .45), armar('.medio', Escenas.medio, 1)];
cerca.innerHTML = Escenas.poste.repeat(4);
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mezcla = (a, b, t) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join()})`; };
let pos = 0, cartelActual = null, corriendo = false;
function destino() {
  const foco = $('ventana').getBoundingClientRect().bottom + Math.min(150, innerHeight * .16);
  let ant = null;
  for (const f of fichas) {
    const r = f.getBoundingClientRect(), y = r.top + 40, e = +f.dataset.e;
    if (y > foco) { if (!ant) return [e, f]; const t = (foco - ant.y) / (y - ant.y); return [ant.e + (e - ant.e) * t, t > .6 ? f : ant.f]; }
    ant = { y, e, f };
  }
  return [ant.e, ant.f];
}
function dibujarVista() {
  const W = vista.clientWidth, H = vista.clientHeight, s = H / 300;
  for (const c of capas) c.els.forEach((el, i) => {
    const x = W / 2 - 400 * s + (i - pos) * 800 * s * c.k, ver = x < W && x + 800 * s > 0 && (c.k === 1 || Math.abs(i - pos) < 1.2);
    el.style.display = ver ? '' : 'none';
    if (ver) { el.style.transform = `translate3d(${x}px,0,0)`; if (c.k !== 1) el.style.opacity = Math.max(0, 1 - Math.abs(i - pos)); }
  });
  const i = Math.min(Math.floor(pos), Escenas.luces.length - 2), t = pos - i, a = Escenas.luces[i], b = Escenas.luces[i + 1];
  vista.style.background = `linear-gradient(${mezcla(a[0], b[0], t)}, ${mezcla(a[1], b[1], t)} 84%)`;
  suelo.style.background = mezcla(a[2], b[2], t);
  astro.style.background = mezcla(a[3], b[3], t);
  astro.style.transform = `translate3d(${W * .74 - pos * W * .05}px,${H * (a[4] + (b[4] - a[4]) * t) / 100}px,0)`;
  const paso = 640 * s; cerca.style.transform = `translate3d(${-((pos * 800 * 2.6 * s) % paso)}px,0,0)`;
}
function andar() {
  if (!$('plan').classList.contains('si')) { corriendo = false; return; }
  const [d, f] = destino(), dif = d - pos;
  pos = quieto || Math.abs(dif) < .0006 ? d : pos + dif * .085;
  dibujarVista();
  if (f !== cartelActual) {
    cartelActual = f; const q = DIAS[fichas.indexOf(f)];
    $('cartel').innerHTML = `<div class="corre"><b>${q.lugar}</b><span lang="ja">${q.jp}</span><span>${fmt(dia(q.n), { weekday: 'short', day: 'numeric', month: 'short' })}</span></div>`;
    fichas.forEach(x => x.classList.toggle('foco', x === f));
    $('dias').style.setProperty('--ahora', LINEA[q.c]);
  }
  if (pos === d) { corriendo = false; return; }
  requestAnimationFrame(andar);
}
const arrancar = () => { if (!corriendo) { corriendo = true; requestAnimationFrame(andar); } };
addEventListener('resize', arrancar);

/* ---------- Reservas ---------- */
$('trenes').innerHTML = TRENES.map((t, i) => `<button type="button" class="boleto" data-i="${i}" style="--b:${t.c}"><span class="b-arriba"><b lang="ja">${t.que === 'Micro' ? '高速バス' : '新幹線特急券'}</b><span>${t.que}</span></span><span class="b-ruta"><span><small lang="ja">${t.jde}</small><b>${t.de}</b></span><i></i><span><small lang="ja">${t.ja}</small><b>${t.a}</b></span></span><span class="b-abajo"><span>${corta(t.n)}, ${t.sale}</span><span>Coche ${t.coche}, ${t.as}</span></span></button>`).join('');
$('trenes').onclick = e => {
  const b = e.target.closest('.boleto'); if (!b) return; const t = TRENES[b.dataset.i];
  abrir(`<h2>${t.de} a ${t.a}</h2><p>${larga(t.n)}, ${t.sale}<br>Coche ${t.coche}, asientos ${t.as}</p><svg class="qr" viewBox="0 0 27 27" role="img" aria-label="Código QR de muestra"><path d="${QR}"/></svg><p class="chico">QR de muestra: lleva a zaplastudio.com</p>`); nota(1568, 0, .15); nota(2093, .12, .25);
};
const avion = (t, a, b, s, l, x) => `<article><h3>${t}</h3><div class="v-ruta"><div><b>${a[0]}</b><span>${a[1]}</span></div><svg viewBox="0 0 120 30" aria-hidden="true"><path d="M4 24Q60 -8 116 24" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 5"/><path d="M50 9l24-1-9 5 2 6-3 0-4-5-9 0z" fill="currentColor"/></svg><div><b>${b[0]}</b><span>${b[1]}</span></div></div><dl><div><dt>Sale</dt><dd><b>${s[1]}</b>${larga(s[0])}</dd></div><div><dt>Llega</dt><dd><b>${l[1]}</b>${larga(l[0])}</dd></div></dl><p>${x}</p></article>`;
$('vuelos').innerHTML = avion('Ida', ['EZE', 'Buenos Aires'], ['HND', 'Tokio'], [0, '21:00'], [2, '14:00'], 'Vuelo ZP 270, una escala, 29 horas en total. Asientos 24D a 24G.') + avion('Vuelta', ['KIX', 'Osaka'], ['EZE', 'Buenos Aires'], [13, '17:00'], [14, '10:00'], 'Vuelo ZP 271, una escala, 29 horas en total. Asientos 31D a 31G.');
$('hoteles').innerHTML = HOTELES.map(h => `<article style="--l:${LINEA[h.c]}"><div class="noches"><b>${h.h - h.d}</b><span>${h.h - h.d > 1 ? 'noches' : 'noche'}</span></div><div><h3>${h.n}</h3><p>${h.l}<br>${corta(h.d)} al ${corta(h.h)}</p><p>${h.q}</p><button type="button" class="copiar" data-c="${h.x}">${h.x}<span>Copiar</span></button></div></article>`).join('');
$('hoteles').onclick = async e => {
  const b = e.target.closest('.copiar'); if (!b) return; const s = b.querySelector('span');
  try { await navigator.clipboard.writeText(b.dataset.c); s.textContent = 'Copiado'; } catch { s.textContent = 'No se pudo copiar'; }
  setTimeout(() => { s.textContent = 'Copiar'; }, 1600);
};

/* ---------- Sellos ---------- */
function pintarSellos(nuevo) {
  const s = datos.sellos ||= {}, c = Object.keys(s).length;
  $('cuenta-sellos').textContent = c === 8 ? 'Libreta completa. ¡Omedetō!' : `${c} de 8 sellos`;
  $('libreta').innerHTML = SELLOS.map(([id, n, jp, d], i) => {
    const l = LINEA[DIAS.find(x => x.sello === id).c];
    return `<button type="button" data-id="${id}" aria-pressed="${!!s[id]}" aria-label="Sello de ${n}" class="${s[id] ? 'puesto' : ''}${nuevo === id ? ' nuevo' : ''}" style="--l:${l};--g:${[-9, 6, -4, 11, 5, -12, 8, -6][i]}deg"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" stroke-width="1.500"/>${Escenas.sello[id]}</svg><b>${n}</b><span><span lang="ja">${jp}</span>, ${corta(d)}</span></button>`;
  }).join('');
}
$('libreta').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const id = b.dataset.id;
  if (datos.sellos[id]) delete datos.sellos[id]; else datos.sellos[id] = 1;
  guardar(); const puesto = datos.sellos[id]; pintarSellos(puesto && id);
  $('libreta').querySelector(`[data-id="${id}"]`).focus({ preventScroll: true });
  if (puesto) { setTimeout(golpe, quieto ? 0 : 170); navigator.vibrate?.(40); if (Object.keys(datos.sellos).length === 8) setTimeout(campana, 500); }
};
$('borrar-sellos').onclick = () => { datos.sellos = {}; guardar(); pintarSellos(); };

/* ---------- Mochila ---------- */
const SECC = [['frases', 'Frases'], ['plata', 'Plata'], ['valija', 'Valija'], ['datos', 'Datos útiles']];
function verSeccion(id) {
  $('secciones').innerHTML = SECC.map(s => `<button type="button" data-s="${s[0]}" aria-pressed="${s[0] === id}">${s[1]}</button>`).join('');
  SECC.forEach(s => { $(s[0]).hidden = s[0] !== id; });
}
$('secciones').onclick = e => { const b = e.target.closest('button'); if (b) verSeccion(b.dataset.s); };

$('lista-frases').innerHTML = FRASES.map((f, i) => `<article><button type="button" class="ver" data-i="${i}"><b lang="ja">${f[0]}</b><strong>${f[1]}</strong><span>${f[2]}</span></button>${'speechSynthesis' in window ? `<button type="button" class="oir" data-i="${i}" aria-label="Escuchar ${f[1]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8.500a5 5 0 0 1 0 7M18.500 5.500a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>` : ''}</article>`).join('');
$('lista-frases').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const f = FRASES[b.dataset.i];
  if (b.classList.contains('oir')) {
    const u = new SpeechSynthesisUtterance(f[0]); u.lang = 'ja-JP'; u.rate = .85;
    const v = speechSynthesis.getVoices().find(x => x.lang.startsWith('ja')); if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } else abrir(`<p class="gigante" lang="ja">${f[0]}</p><h2>${f[1]}</h2><p>${f[2]}</p>`);
};

const num = t => { t = String(t).trim().replace(/\s/g, ''); return parseFloat(t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t); };
const yen = n => '¥ ' + Math.round(n).toLocaleString('es-AR');
$('cotiz').value = datos.cotiz || 160;
const aDolar = () => { const v = num($('yenes').value) / num($('cotiz').value); $('dolares').value = isFinite(v) ? v.toFixed(2).replace('.', ',') : ''; };
$('yenes').oninput = aDolar;
$('cotiz').oninput = () => { const c = num($('cotiz').value); if (c > 0) { datos.cotiz = c; guardar(); } aDolar(); pintarGastos(); };
$('dolares').oninput = () => { const v = num($('dolares').value) * num($('cotiz').value); $('yenes').value = isFinite(v) ? Math.round(v) : ''; };

datos.gastos ||= [{ q: 'Micro a Kawaguchiko', y: 8800, p: 'vera' }, { q: 'Ramen de la llegada', y: 4600, p: 'tomi' }, { q: 'Bicis en el lago', y: 6000, p: 'lola' }, { q: 'Galletitas para ciervos', y: 800, p: 'nacho' }];
$('g-quien').innerHTML = GENTE.map(g => `<option value="${g.id}">${g.n}</option>`).join('');
const nombre = id => GENTE.find(g => g.id === id)?.n || '';
function pintarGastos() {
  const g = datos.gastos, total = g.reduce((s, x) => s + x.y, 0), cu = total / GENTE.length;
  $('lista-gastos').innerHTML = g.map((x, i) => `<li><span><b>${esc(x.q)}</b>Pagó ${nombre(x.p)}</span><strong>${yen(x.y)}</strong><button type="button" data-i="${i}" aria-label="Borrar ${esc(x.q)}">×</button></li>`).join('') || '<li>Todavía no hay gastos cargados.</li>';
  const saldo = GENTE.map(p => ({ n: p.n, v: g.filter(x => x.p === p.id).reduce((s, x) => s + x.y, 0) - cu }));
  const pagos = [], deben = saldo.filter(x => x.v < 0).sort((a, b) => a.v - b.v), cobran = saldo.filter(x => x.v > 0).sort((a, b) => b.v - a.v);
  for (const d of deben) for (const c of cobran) { const m = Math.min(-d.v, c.v); if (m >= 1) { pagos.push(`${d.n} le pasa <b>${yen(m)}</b> a ${c.n}`); d.v += m; c.v -= m; } }
  const co = num($('cotiz').value);
  $('saldo').innerHTML = `<p><strong>${yen(total)}</strong> en total${co > 0 ? `, unos US$ ${Math.round(total / co).toLocaleString('es-AR')}` : ''}. Son ${yen(cu)} por persona.</p>${pagos.length ? `<ul>${pagos.map(p => `<li>${p}</li>`).join('')}</ul>` : '<p>Están a mano.</p>'}`;
}
$('gasto').onsubmit = e => {
  e.preventDefault(); const q = $('g-que').value.trim(), y = parseInt($('g-cuanto').value.replace(/\D/g, ''), 10);
  if (!q || !(y > 0)) { $('g-error').textContent = 'Poné qué fue y cuántos yenes costó.'; return; }
  $('g-error').textContent = ''; datos.gastos.unshift({ q, y, p: $('g-quien').value }); guardar(); $('g-que').value = $('g-cuanto').value = ''; pintarGastos();
};
$('lista-gastos').onclick = e => { const b = e.target.closest('button'); if (b) { datos.gastos.splice(+b.dataset.i, 1); guardar(); pintarGastos(); } };

function pintarValija() {
  const v = datos.valija ||= { 0: 1, 2: 1, 5: 1 };
  $('cuenta-valija').textContent = `${VALIJA.filter((_, i) => v[i]).length} de ${VALIJA.length} cosas listas`;
  $('lista-valija').innerHTML = VALIJA.map((x, i) => `<li><label for="v${i}"><input type="checkbox" id="v${i}" ${v[i] ? 'checked' : ''}><span>${x}</span></label></li>`).join('');
}
$('lista-valija').onchange = e => { const i = e.target.id.slice(1); if (e.target.checked) datos.valija[i] = 1; else delete datos.valija[i]; guardar(); pintarValija(); $('v' + i).focus({ preventScroll: true }); };
$('lista-datos').innerHTML = DATOS.map(d => `<div><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`).join('');

/* ---------- Cartel grande ---------- */
function abrir(h) { $('modal-cuerpo').innerHTML = h; $('modal').showModal(); }
$('modal-cerrar').onclick = () => $('modal').close();
$('modal').onclick = e => { if (e.target === $('modal')) $('modal').close(); };

/* ---------- Pestañas ---------- */
$('pestanas').innerHTML = Object.entries(ICONOS).map(([id, [n, p]]) => `<a href="#${id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${p}"/></svg>${n}</a>`).join('');
const alturas = {}; let actual = null;
function ir() {
  const id = ICONOS[location.hash.slice(1)] ? location.hash.slice(1) : 'inicio';
  if (actual) alturas[actual] = scrollY;
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('si', p.id === id));
  document.querySelectorAll('#pestanas a').forEach(a => { if (a.hash === '#' + id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const cambio = actual !== id; actual = id;
  if (!cambio) return;
  const hoy = id === 'plan' && momento && fichas.find(f => f.classList.contains('hoy'));
  if (hoy) { scrollTo(0, 0); scrollTo(0, hoy.getBoundingClientRect().top - $('ventana').offsetHeight - 24); } else scrollTo(0, alturas[id] || 0);
  if (id === 'plan') { cartelActual = null; arrancar(); }
  if (id === 'inicio') petalos();
}
addEventListener('hashchange', ir);

/* ---------- Movimiento de la portada ---------- */
const ancha = matchMedia('(min-width:900px)'), portada = document.querySelector('.portada');
let profundos = [];
const pintarPortada = () => { $('paisaje').innerHTML = Escenas.portada(ancha.matches); profundos = [...$('paisaje').querySelectorAll('[data-k]')]; };
pintarPortada(); ancha.addEventListener('change', pintarPortada);
let pedido = false;
addEventListener('scroll', () => {
  if (actual === 'plan') return arrancar();
  if (actual !== 'inicio' || quieto || pedido || scrollY > innerHeight) return;
  pedido = true;
  requestAnimationFrame(() => {
    pedido = false;
    const k = 900 / portada.clientHeight;
    profundos.forEach(g => g.setAttribute('transform', `translate(0 ${(scrollY * k * g.dataset.k).toFixed(1)})`));
    document.querySelector('.titulo').style.transform = `translate3d(0,${scrollY * .35}px,0)`;
  });
}, { passive: true });

let volando = false;
function petalos() {
  if (quieto || volando) return;
  const c = $('petalos'), x = c.getContext('2d'), P = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), v: .4 + Math.random() * .7, r: 4 + Math.random() * 6, g: Math.random() * 6 }));
  volando = true; let antes = performance.now();
  (function cuadro(t) {
    if (actual !== 'inicio' || document.hidden) { volando = false; return; }
    const dt = Math.min(50, t - antes) / 1000; antes = t;
    if (scrollY < portada.clientHeight) {
      const e = Math.min(devicePixelRatio, 2), W = c.clientWidth, H = c.clientHeight;
      if (c.width !== Math.round(W * e)) c.width = Math.round(W * e);
      if (c.height !== Math.round(H * e)) c.height = Math.round(H * e);
      x.setTransform(e, 0, 0, e, 0, 0); x.clearRect(0, 0, W, H);
      for (const p of P) {
        p.y += p.v * dt * .13; p.x += (Math.sin(t / 1400 + p.g) * .02 + .035) * dt; p.g += dt * p.v;
        if (p.y > 1.04 || p.x > 1.05) { p.y = Math.random() * -.2; p.x = Math.random() * 1.1 - .15; }
        x.save(); x.translate(p.x * W, p.y * H); x.rotate(p.g); x.scale(1, .45 + Math.abs(Math.sin(p.g * 1.3)) * .55);
        x.fillStyle = p.r > 7 ? '#fff0f4' : '#ff8fae'; x.beginPath(); x.moveTo(0, -p.r); x.quadraticCurveTo(p.r, -p.r * .2, 0, p.r); x.quadraticCurveTo(-p.r, -p.r * .2, 0, -p.r); x.fill(); x.restore();
      }
    }
    requestAnimationFrame(cuadro);
  })(antes);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && actual === 'inicio') petalos(); });

/* ---------- Puertas del tren ---------- */
const puertas = $('puertas');
let vio = false; try { vio = sessionStorage.getItem('subio'); } catch { /* sin guardado */ }
function abrirPuertas(sonar) {
  if (puertas.classList.contains('abre')) return;
  if (sonar) campana();
  puertas.classList.add('abre'); document.body.classList.add('adentro');
  try { sessionStorage.setItem('subio', 1); } catch { /* sin guardado */ }
  setTimeout(() => puertas.remove(), 2300);
}
if (quieto || vio || location.hash) puertas.remove();
else { $('subir').onclick = () => abrirPuertas(true); setTimeout(() => abrirPuertas(false), 6000); }

/* ---------- Instalar y usar sin señal ---------- */
let aviso;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); aviso = e; $('instalar').hidden = false; });
$('instalar').onclick = async () => { aviso.prompt(); await aviso.userChoice; $('instalar').hidden = true; };
if ('serviceWorker' in navigator && /(^|\.)zaplastudio\.com$|^localhost$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});

pintarMomentos(); pintarTablero(); pintarDarumas(); pintarDias(); pintarSellos(); pintarGastos(); pintarValija(); aDolar(); verSeccion('frases');
setInterval(tic, 1000); tic(); ir();
}
