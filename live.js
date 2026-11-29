(() => {
  const home = document.querySelector('#live-home');
  if (!home) return;
  const copy = ({
    es:{featured:'Concierto destacado',title:'Fiestas de La Sagrera 2026',intro:'El escenario, las canciones y todo lo que se vive en directo. Vuelve al concierto con The Navies.',watch:'Ver concierto',catalog:'Nuestros conciertos',count:'1 concierto',test:'Vídeo de prueba',note:'Este vídeo es una prueba del reproductor. No corresponde al concierto.',date:'21 noviembre 2026',place:'Plaza Masadas · La Sagrera',close:'Cerrar reproductor',play:'Reproducir',pause:'Pausar',mute:'Silenciar',sound:'Activar sonido',fullscreen:'Pantalla completa',progress:'Posición del vídeo',volume:'Volumen',loading:'Cargando reproductor…',error:'No se ha podido reproducir el vídeo aquí. Puedes abrirlo en YouTube.',youtube:'Abrir en YouTube',back:'Retroceder 10 segundos',forward:'Avanzar 10 segundos',speed:'Velocidad'},
    ca:{featured:'Concert destacat',title:'Festes de La Sagrera 2026',intro:'L’escenari, les cançons i tot el que es viu en directe. Torna al concert amb The Navies.',watch:'Veure concert',catalog:'Els nostres concerts',count:'1 concert',test:'Vídeo de prova',note:'Aquest vídeo és una prova del reproductor. No correspon al concert.',date:'21 novembre 2026',place:'Plaça Masadas · La Sagrera',close:'Tancar reproductor',play:'Reproduir',pause:'Pausar',mute:'Silenciar',sound:'Activar el so',fullscreen:'Pantalla completa',progress:'Posició del vídeo',volume:'Volum',loading:'Carregant el reproductor…',error:'No s’ha pogut reproduir el vídeo aquí. Pots obrir-lo a YouTube.',youtube:'Obrir a YouTube',back:'Retrocedir 10 segons',forward:'Avançar 10 segons',speed:'Velocitat'},
    en:{featured:'Featured concert',title:'La Sagrera Neighbourhood Festival 2026',intro:'The stage, the songs and everything that happens live. Relive the concert with The Navies.',watch:'Watch concert',catalog:'Our concerts',count:'1 concert',test:'Test video',note:'This video is a player test. It is not footage from the concert.',date:'21 November 2026',place:'Plaza Masadas · La Sagrera',close:'Close player',play:'Play',pause:'Pause',mute:'Mute',sound:'Unmute',fullscreen:'Full screen',progress:'Video position',volume:'Volume',loading:'Loading player…',error:'This video could not be played here. You can open it on YouTube.',youtube:'Open on YouTube',back:'Back 10 seconds',forward:'Forward 10 seconds',speed:'Speed'},
    fr:{featured:'Concert à la une',title:'Fête de quartier de La Sagrera 2026',intro:'La scène, les chansons et toute l’énergie du direct. Revivez le concert avec The Navies.',watch:'Voir le concert',catalog:'Nos concerts',count:'1 concert',test:'Vidéo de test',note:'Cette vidéo sert à tester le lecteur. Elle ne correspond pas au concert.',date:'21 novembre 2026',place:'Plaza Masadas · La Sagrera',close:'Fermer le lecteur',play:'Lire',pause:'Pause',mute:'Couper le son',sound:'Activer le son',fullscreen:'Plein écran',progress:'Position de la vidéo',volume:'Volume',loading:'Chargement du lecteur…',error:'Impossible de lire la vidéo ici. Vous pouvez l’ouvrir sur YouTube.',youtube:'Ouvrir sur YouTube',back:'Reculer de 10 secondes',forward:'Avancer de 10 secondes',speed:'Vitesse'},
    it:{featured:'Concerto in evidenza',title:'Festa di quartiere de La Sagrera 2026',intro:'Il palco, le canzoni e tutta l’energia dal vivo. Rivivi il concerto con The Navies.',watch:'Guarda il concerto',catalog:'I nostri concerti',count:'1 concerto',test:'Video di prova',note:'Questo video serve a provare il lettore. Non è il video del concerto.',date:'21 novembre 2026',place:'Plaza Masadas · La Sagrera',close:'Chiudi il lettore',play:'Riproduci',pause:'Pausa',mute:'Disattiva audio',sound:'Attiva audio',fullscreen:'Schermo intero',progress:'Posizione del video',volume:'Volume',loading:'Caricamento del lettore…',error:'Impossibile riprodurre il video qui. Puoi aprirlo su YouTube.',youtube:'Apri su YouTube',back:'Indietro di 10 secondi',forward:'Avanti di 10 secondi',speed:'Velocità'}
  })[document.documentElement.lang.slice(0,2)] || null;
  if (!copy) return;
  const concert = { title:copy.title };
  const icon = (name) => {
    const paths = {play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M8 5v14M16 5v14"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',volume:'<path d="m11 5-6 5H2v4h3l6 5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',muted:'<path d="m11 5-6 5H2v4h3l6 5Zm5 4 6 6m0-6-6 6"/>',expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',back:'<path d="M4 9a8 8 0 1 1 0 7M4 3v6h6"/>',forward:'<path d="M20 9a8 8 0 1 0 0 7m0-13v6h-6"/>'};
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.play}</svg>`;
  };
  const artwork = '<div class="live-art" aria-hidden="true"><div class="live-orbit"></div><span class="live-art-word">THE<br>NAVIES<span>.</span></span><span class="live-art-caption">LA SAGRERA / 2026</span><div class="live-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
  home.innerHTML = `<section class="live-feature reveal"><div class="live-feature-copy"><p class="eyebrow light"><span></span> NVA LIVE</p><p class="live-overline">${copy.featured}</p><h1>${concert.title}</h1><p class="live-meta">${copy.date}<span>·</span>${copy.place}</p><p class="live-intro">${copy.intro}</p><button type="button" class="live-watch" data-live-watch>${icon('play')}${copy.watch}</button></div>${artwork}</section><section class="live-catalog reveal"><header><h2>${copy.catalog}</h2><span>${copy.count}</span></header><div class="live-concert-grid"><button type="button" class="live-concert" data-live-watch><div class="live-concert-cover"><span class="live-cover-label">THE NAVIES<span>.</span></span><span class="live-cover-year">2026</span><span class="live-cover-play">${icon('play')}</span></div><div class="live-concert-info"><h3>${concert.title}</h3><p>${copy.date} · ${copy.place}</p></div></button></div></section>`;
  const language = document.documentElement.lang.slice(0,2);
  const chapterLabel = {es:'Canciones',ca:'Cançons',en:'Songs',fr:'Chansons',it:'Canzoni'}[language];
  const backLabel = {es:'Volver',ca:'Tornar',en:'Back',fr:'Retour',it:'Indietro'}[language];
  let chapters = [['Shake It Off',6],['...Baby One More Time',207],['Sweet Caroline',369],["Don’t Look Back in Anger",582],['Presentaciones',825],['The Final Countdown',867],['Have You Ever Seen the Rain?',1131],['The Final Countdown — Reprise',1269],['¡Otra, otra! Sweet Caroline',1344]];
  const watchView = document.createElement('section');
  watchView.className = 'live-watch-view';
  watchView.hidden = true;
  const channelLogo = `<svg class="live-channel-bug" xmlns="http://www.w3.org/2000/svg" viewBox="48 298 717 213" aria-hidden="true" focusable="false">
    <defs><g/><clipPath id="9689cf34e5"><rect x="0" width="134" y="0" height="358"/></clipPath><clipPath id="bd423530e1"><rect x="0" width="428" y="0" height="388"/></clipPath><clipPath id="90f3bb6e48"><rect x="0" width="206" y="0" height="122"/></clipPath></defs>
    <g transform="matrix(1, 0, 0, 1, 40, 211)"><g clip-path="url(#9689cf34e5)"><g fill="var(--accent, #C77B52)" fill-opacity="1"><g transform="translate(0.500001, 297.355832)"><g>
      <path d="M 11.015625 0 C 9.816406 0 8.921875 -0.34375 8.328125 -1.03125 C 7.734375 -1.726562 7.632812 -2.773438 8.03125 -4.171875 L 80.953125 -205.359375 C 81.546875 -207.347656 82.835938 -208.34375 84.828125 -208.34375 L 111.90625 -208.34375 C 113.09375 -208.34375 113.984375 -207.992188 114.578125 -207.296875 C 115.179688 -206.597656 115.285156 -205.554688 114.890625 -204.171875 L 41.96875 -2.96875 C 41.375 -0.988281 40.082031 0 38.09375 0 Z M 11.015625 0 "/></g></g></g></g></g><g transform="matrix(1, 0, 0, 1, 160, 211)"><g clip-path="url(#bd423530e1)"><g fill="var(--live-channel-ink)" fill-opacity="1"><g transform="translate(0.989199, 297.312971)"><g>
      <path d="M 142.859375 -204.765625 C 142.859375 -205.753906 143.203125 -206.597656 143.890625 -207.296875 C 144.585938 -207.992188 145.4375 -208.34375 146.4375 -208.34375 L 173.8125 -208.34375 C 174.800781 -208.34375 175.644531 -207.992188 176.34375 -207.296875 C 177.039062 -206.597656 177.390625 -205.753906 177.390625 -204.765625 L 177.390625 -3.578125 C 177.390625 -2.578125 177.039062 -1.726562 176.34375 -1.03125 C 175.644531 -0.34375 174.800781 0 173.8125 0 L 147.328125 0 C 145.335938 0 143.945312 -0.789062 143.15625 -2.375 L 57.4375 -142.859375 C 57.039062 -143.453125 56.644531 -143.695312 56.25 -143.59375 C 55.851562 -143.5 55.65625 -143.054688 55.65625 -142.265625 L 56.25 -3.578125 C 56.25 -2.578125 55.898438 -1.726562 55.203125 -1.03125 C 54.515625 -0.34375 53.671875 0 52.671875 0 L 25.296875 0 C 24.304688 0 23.460938 -0.34375 22.765625 -1.03125 C 22.078125 -1.726562 21.734375 -2.578125 21.734375 -3.578125 L 21.734375 -204.765625 C 21.734375 -205.753906 22.078125 -206.597656 22.765625 -207.296875 C 23.460938 -207.992188 24.304688 -208.34375 25.296875 -208.34375 L 51.78125 -208.34375 C 53.769531 -208.34375 55.160156 -207.546875 55.953125 -205.953125 L 141.375 -65.484375 C 141.769531 -64.878906 142.164062 -64.625 142.5625 -64.71875 C 142.957031 -64.820312 143.15625 -65.273438 143.15625 -66.078125 Z M 142.859375 -204.765625 "/></g></g></g><g fill="var(--live-channel-ink)" fill-opacity="1"><g transform="translate(182.231226, 297.355817)"><g>
      <path d="M 75.59375 0 C 73.613281 0 72.328125 -0.988281 71.734375 -2.96875 L 9.21875 -204.171875 L 8.921875 -205.359375 C 8.921875 -207.347656 10.015625 -208.34375 12.203125 -208.34375 L 41.671875 -208.34375 C 43.847656 -208.34375 45.234375 -207.347656 45.828125 -205.359375 L 90.484375 -50 C 90.679688 -49.40625 90.976562 -49.109375 91.375 -49.109375 C 91.769531 -49.109375 92.066406 -49.40625 92.265625 -50 L 136.609375 -205.359375 C 137.203125 -207.347656 138.59375 -208.34375 140.78125 -208.34375 L 169.640625 -208.34375 C 170.835938 -208.34375 171.734375 -207.941406 172.328125 -207.140625 C 172.921875 -206.347656 173.019531 -205.359375 172.625 -204.171875 L 109.234375 -2.96875 C 108.628906 -0.988281 107.335938 0 105.359375 0 Z M 75.59375 0 "/></g></g></g><g fill="var(--live-channel-ink)" fill-opacity="1"><g transform="translate(427.26843, 90.683485)"><g>
      <path d="M -75.59375 0 C -73.613281 0 -72.328125 0.988281 -71.734375 2.96875 L -9.21875 204.171875 L -8.921875 205.359375 C -8.921875 207.347656 -10.015625 208.34375 -12.203125 208.34375 L -41.671875 208.34375 C -43.847656 208.34375 -45.234375 207.347656 -45.828125 205.359375 L -90.484375 50 C -90.679688 49.40625 -90.976562 49.109375 -91.375 49.109375 C -91.769531 49.109375 -92.066406 49.40625 -92.265625 50 L -136.609375 205.359375 C -137.203125 207.347656 -138.59375 208.34375 -140.78125 208.34375 L -169.640625 208.34375 C -170.835938 208.34375 -171.734375 207.941406 -172.328125 207.140625 C -172.921875 206.347656 -173.019531 205.359375 -172.625 204.171875 L -109.234375 2.96875 C -108.628906 0.988281 -107.335938 0 -105.359375 0 Z M -75.59375 0 "/></g></g></g></g></g><g transform="matrix(1, 0, 0, 1, 565, 269)"><g clip-path="url(#90f3bb6e48)"><g fill="var(--accent, #C77B52)" fill-opacity="1"><g transform="translate(0.447592, 100.059443)"><g>
      <path d="M 8.5625 0 C 8.226562 0 7.941406 -0.113281 7.703125 -0.34375 C 7.472656 -0.582031 7.359375 -0.867188 7.359375 -1.203125 L 7.359375 -69.296875 C 7.359375 -69.628906 7.472656 -69.910156 7.703125 -70.140625 C 7.941406 -70.378906 8.226562 -70.5 8.5625 -70.5 L 17.828125 -70.5 C 18.160156 -70.5 18.441406 -70.378906 18.671875 -70.140625 C 18.910156 -69.910156 19.03125 -69.628906 19.03125 -69.296875 L 19.03125 -10.578125 C 19.03125 -10.242188 19.203125 -10.078125 19.546875 -10.078125 L 53.28125 -10.078125 C 53.613281 -10.078125 53.894531 -9.957031 54.125 -9.71875 C 54.363281 -9.476562 54.484375 -9.191406 54.484375 -8.859375 L 54.484375 -1.203125 C 54.484375 -0.867188 54.363281 -0.582031 54.125 -0.34375 C 53.894531 -0.113281 53.613281 0 53.28125 0 Z M 8.5625 0 "/></g></g></g><g fill="var(--accent, #C77B52)" fill-opacity="1"><g transform="translate(57.951508, 100.059443)"><g>
      <path d="M 8.5625 0 C 8.226562 0 7.941406 -0.113281 7.703125 -0.34375 C 7.472656 -0.582031 7.359375 -0.867188 7.359375 -1.203125 L 7.359375 -69.296875 C 7.359375 -69.628906 7.472656 -69.910156 7.703125 -70.140625 C 7.941406 -70.378906 8.226562 -70.5 8.5625 -70.5 L 17.828125 -70.5 C 18.160156 -70.5 18.441406 -70.378906 18.671875 -70.140625 C 18.910156 -69.910156 19.03125 -69.628906 19.03125 -69.296875 L 19.03125 -1.203125 C 19.03125 -0.867188 18.910156 -0.582031 18.671875 -0.34375 C 18.441406 -0.113281 18.160156 0 17.828125 0 Z M 8.5625 0 "/></g></g></g><g fill="var(--accent, #C77B52)" fill-opacity="1"><g transform="translate(84.336848, 100.059443)"><g>
      <path d="M 25.578125 0 C 24.910156 0 24.472656 -0.332031 24.265625 -1 L 3.125 -69.09375 L 3.015625 -69.5 C 3.015625 -70.164062 3.382812 -70.5 4.125 -70.5 L 14.09375 -70.5 C 14.832031 -70.5 15.304688 -70.164062 15.515625 -69.5 L 30.625 -16.921875 C 30.6875 -16.722656 30.785156 -16.625 30.921875 -16.625 C 31.054688 -16.625 31.15625 -16.722656 31.21875 -16.921875 L 46.234375 -69.5 C 46.429688 -70.164062 46.898438 -70.5 47.640625 -70.5 L 57.40625 -70.5 C 57.8125 -70.5 58.113281 -70.363281 58.3125 -70.09375 C 58.519531 -69.832031 58.554688 -69.5 58.421875 -69.09375 L 36.96875 -1 C 36.757812 -0.332031 36.320312 0 35.65625 0 Z M 25.578125 0 "/></g></g></g><g fill="var(--accent, #C77B52)" fill-opacity="1"><g transform="translate(144.861931, 100.059443)"><g>
      <path d="M 55.09375 -61.640625 C 55.09375 -61.304688 54.972656 -61.019531 54.734375 -60.78125 C 54.503906 -60.550781 54.222656 -60.4375 53.890625 -60.4375 L 19.546875 -60.4375 C 19.203125 -60.4375 19.03125 -60.265625 19.03125 -59.921875 L 19.03125 -41.09375 C 19.03125 -40.757812 19.203125 -40.59375 19.546875 -40.59375 L 42.609375 -40.59375 C 42.941406 -40.59375 43.222656 -40.472656 43.453125 -40.234375 C 43.691406 -40.003906 43.8125 -39.71875 43.8125 -39.375 L 43.8125 -31.71875 C 43.8125 -31.382812 43.691406 -31.097656 43.453125 -30.859375 C 43.222656 -30.628906 42.941406 -30.515625 42.609375 -30.515625 L 19.546875 -30.515625 C 19.203125 -30.515625 19.03125 -30.347656 19.03125 -30.015625 L 19.03125 -10.578125 C 19.03125 -10.242188 19.203125 -10.078125 19.546875 -10.078125 L 53.890625 -10.078125 C 54.222656 -10.078125 54.503906 -9.957031 54.734375 -9.71875 C 54.972656 -9.476562 55.09375 -9.191406 55.09375 -8.859375 L 55.09375 -1.203125 C 55.09375 -0.867188 54.972656 -0.582031 54.734375 -0.34375 C 54.503906 -0.113281 54.222656 0 53.890625 0 L 8.5625 0 C 8.226562 0 7.941406 -0.113281 7.703125 -0.34375 C 7.472656 -0.582031 7.359375 -0.867188 7.359375 -1.203125 L 7.359375 -69.296875 C 7.359375 -69.628906 7.472656 -69.910156 7.703125 -70.140625 C 7.941406 -70.378906 8.226562 -70.5 8.5625 -70.5 L 53.890625 -70.5 C 54.222656 -70.5 54.503906 -70.378906 54.734375 -70.140625 C 54.972656 -69.910156 55.09375 -69.628906 55.09375 -69.296875 Z M 55.09375 -61.640625 "/></g></g></g></g></g>
  </svg>`;
  watchView.innerHTML = `<div class="live-picture"><video class="live-direct-video" crossorigin="anonymous" playsinline preload="metadata"></video>${channelLogo}<div class="live-buffering" hidden role="status" aria-label="${copy.loading}"><span class="live-spinner" aria-hidden="true"></span></div><div class="live-overlay"><button class="live-watch-back" type="button">← ${backLabel}</button><div class="live-heading"><small>NVA LIVE</small><h1>${concert.title}</h1></div></div><div class="live-transport"><div class="live-chapter-control"><button type="button" class="live-chapters-toggle" aria-expanded="false">${chapterLabel} <span aria-hidden="true">›</span></button><div class="live-chapters" hidden></div></div><button type="button" data-toggle aria-label="${copy.pause}">${icon('pause')}</button><span class="live-clock">0:00</span><input type="range" data-seek min="0" max="100" value="0" aria-label="${copy.progress}"><button type="button" data-mute aria-label="${copy.mute}">${icon('volume')}</button><input type="range" data-volume min="0" max="100" value="100" aria-label="${copy.volume}"><button type="button" data-fullscreen aria-label="${copy.fullscreen}">${icon('expand')}</button></div></div>`;
  const mobileControls = document.createElement('div');
  mobileControls.className = 'live-mobile-controls';
  mobileControls.innerHTML = `<button type="button" data-mobile-skip="-5" aria-label="${copy.back.replace('10', '5')}">${icon('back')}<span aria-hidden="true">5</span></button><button type="button" data-mobile-play aria-label="${copy.play}">${icon('play')}</button><button type="button" data-mobile-skip="5" aria-label="${copy.forward.replace('10', '5')}">${icon('forward')}<span aria-hidden="true">5</span></button>`;
  const skipFeedback = document.createElement('div');
  skipFeedback.className = 'live-skip-feedback';
  skipFeedback.setAttribute('aria-hidden', 'true');
  watchView.querySelector('.live-picture').append(mobileControls, skipFeedback);
  document.body.append(watchView);
  const video = watchView.querySelector('video');
  const localPreview = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const workerBase = String(window.NAVIES_ADMIN_API_URL || '').replace(/\/$/, '');
  const configuredVideo = String(window.NAVIES_LIVE_VIDEO_URL || '').trim();
  const directVideo = /^https:\/\//i.test(configuredVideo) ? configuredVideo : '';
  const defaultVideo = localPreview ? 'http://127.0.0.1:4174/live-video' : `${workerBase}/live-video`;
  const videoSource = directVideo || defaultVideo;
  const drivePreview = 'https://drive.google.com/file/d/1LR7CY56kz6S5zpzZQDcAL7K7vBC62P1u/preview';
  const transport = watchView.querySelector('.live-transport');
  let driveFrame;
  let sourceTimer;
  const chapterToggle = watchView.querySelector('.live-chapters-toggle');
  const chapterList = watchView.querySelector('.live-chapters');
  const playButton = watchView.querySelector('[data-toggle]');
  const seek = watchView.querySelector('[data-seek]');
  const volume = watchView.querySelector('[data-volume]');
  const mute = watchView.querySelector('[data-mute]');
  const clock = watchView.querySelector('.live-clock');
  const buffering = watchView.querySelector('.live-buffering');
  let scrubbing = false;
  let resumeAfterScrub = false;
  const showSeekPosition = (seconds) => {
    const duration = video.duration || Number(seek.max) || 1;
    seek.style.setProperty('--range-progress',`${100*seconds/duration}%`);
    clock.textContent=`${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;
  };
  let hideTimer, previousScroll=0, lastSave=0;
  const token = () => { try { return JSON.parse(localStorage.getItem('navies-member-auth'))?.token || ''; } catch { return ''; } };
  const progressKey = () => 'navies-live:' + (window.naviesCurrentMember?.() || 'visitor') + ':la-sagrera-2026';
  const endpoint = String(window.NAVIES_ADMIN_API_URL || '').replace(/\/$/,'') + '/live-progress';
  async function persist() {
    if (!video.duration) return;
    const seconds=video.currentTime;
    localStorage.setItem(progressKey(),String(seconds));
    if(token()) try { await fetch(endpoint,{method:'PUT',headers:{Authorization:`Bearer ${token()}`,'Content-Type':'application/json'},body:JSON.stringify({seconds}),keepalive:true}); } catch {}
  }
  async function previousTime() {
    const local=Number(localStorage.getItem(progressKey()))||0;
    if(!token())return local;
    try { const response=await fetch(endpoint,{headers:{Authorization:`Bearer ${token()}`},cache:'no-store'});if(response.ok)return Number((await response.json()).seconds)||local; } catch {}
    return local;
  }
  const mobileLayout = window.matchMedia('(max-width:600px), (pointer:coarse)');
  const controlsHidden = () => watchView.classList.contains('controls-asleep');
  function hideControls() {
    clearTimeout(hideTimer);
    chapterList.hidden = true;
    chapterToggle.setAttribute('aria-expanded','false');
    watchView.classList.add('controls-asleep');
  }
  function show() {
    if (driveFrame) return;
    clearTimeout(hideTimer);
    watchView.classList.remove('controls-asleep');
    hideTimer = setTimeout(hideControls, 3000);
  }
  function toggleControls() {
    if (controlsHidden()) show();
    else hideControls();
  }
  for (const name of ['pointermove','pointerdown']) {
    watchView.addEventListener(name, event => {
      if (event.pointerType !== 'touch' && !mobileLayout.matches) show();
    });
  }
  watchView.addEventListener('keydown', show);
  chapterToggle.onclick=()=>{chapterList.hidden=!chapterList.hidden;chapterToggle.setAttribute('aria-expanded',String(!chapterList.hidden));show();};
  function renderChapters() { chapterList.replaceChildren(...chapters.map(([name,seconds])=>{const button=document.createElement('button');button.type='button';button.textContent=name;button.onclick=()=>{setBuffering(true);showSeekPosition(seconds);video.currentTime=seconds;chapterList.hidden=true;chapterToggle.setAttribute('aria-expanded','false');show();};return button;})); }
  renderChapters();
  fetch(`${String(window.NAVIES_ADMIN_API_URL || '').replace(/\/$/,'')}/content`,{cache:'no-store'}).then(response=>response.json()).then(result=>{const saved=result.content?.home?.live?.chapters;if(Array.isArray(saved)){chapters=saved.map(item=>[item.title,item.seconds]);renderChapters();}}).catch(()=>{});
  const setBuffering = (visible) => { buffering.hidden = !visible; };
  const mobilePlayButton = mobileControls.querySelector('[data-mobile-play]');
  const syncPlayButton = () => {
    for (const button of [playButton, mobilePlayButton]) {
      button.innerHTML = icon(video.paused ? 'play' : 'pause');
      button.setAttribute('aria-label', video.paused ? copy.play : copy.pause);
    }
  };
  const togglePlayback = () => video.paused ? video.play().catch(()=>{}) : video.pause();
  function skipVideo(seconds) {
    if (!Number.isFinite(video.duration)) return;
    const nextTime = Math.max(0, Math.min(video.duration, video.currentTime + seconds));
    if (nextTime === video.currentTime) return;
    video.currentTime = nextTime;
    if (!mobileLayout.matches) return;
    skipFeedback.dataset.side = seconds < 0 ? 'left' : 'right';
    skipFeedback.textContent = seconds < 0 ? '−5 s' : '+5 s';
    skipFeedback.classList.remove('is-active');
    void skipFeedback.offsetWidth;
    skipFeedback.classList.add('is-active');
  }
  for (const button of [playButton, mobilePlayButton]) {
    button.onclick = () => { togglePlayback(); show(); };
  }
  mobileControls.querySelectorAll('[data-mobile-skip]').forEach(button => {
    button.onclick = () => { skipVideo(Number(button.dataset.mobileSkip)); show(); };
  });
  const picture = watchView.querySelector('.live-picture');
  const onVideoSurface = event => !driveFrame && !event.target.closest('button,input,.live-chapters');
  const doubleTapDelay = 290;
  let tapStart, pendingTap, lastTouchTap = -Infinity;

  picture.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' || !event.isPrimary || !onVideoSurface(event)) return;
    tapStart = { id:event.pointerId, x:event.clientX, y:event.clientY };
  });
  picture.addEventListener('pointercancel', () => { tapStart = null; });
  picture.addEventListener('pointerup', event => {
    if (tapStart?.id !== event.pointerId) return;
    const start = tapStart;
    tapStart = null;
    lastTouchTap = performance.now();
    if (!onVideoSurface(event) || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 18) return;
    const bounds = picture.getBoundingClientRect();
    const direction = event.clientX < bounds.left + bounds.width / 2 ? -1 : 1;
    if (pendingTap?.direction === direction) {
      clearTimeout(pendingTap.timer);
      pendingTap = null;
      skipVideo(direction * 5);
      return;
    }
    if (pendingTap) clearTimeout(pendingTap.timer);
    pendingTap = { direction, timer:setTimeout(() => {
      pendingTap = null;
      if (!watchView.hidden && !driveFrame) toggleControls();
    }, doubleTapDelay) };
  });
  picture.addEventListener('click', event => {
    if (!onVideoSurface(event) || event.pointerType === 'touch' || performance.now() - lastTouchTap < 450) return;
    if (mobileLayout.matches) toggleControls();
    else togglePlayback();
  });
  video.onplay=()=>{syncPlayButton();if(video.readyState<3)setBuffering(true);};
  video.onpause=()=>{syncPlayButton();setBuffering(false);};
  video.onwaiting=()=>{if(!video.paused)setBuffering(true);};
  video.onplaying = () => {
    watchView.classList.add('has-started-video');
    setBuffering(false);
  };
  video.oncanplay=()=>setBuffering(false);
  video.onloadedmetadata=async()=>{clearTimeout(sourceTimer);seek.max=video.duration;renderChapters();const saved=await previousTime();if(video.currentTime<2&&saved>0&&saved<video.duration-10)video.currentTime=saved;};
  video.ontimeupdate=()=>{if(!scrubbing){seek.value=video.currentTime;showSeekPosition(video.currentTime);}if(Date.now()-lastSave>15000){lastSave=Date.now();persist();}};
  video.onseeking=()=>setBuffering(true);
  video.onseeked=()=>{if(video.readyState>=3||video.paused)setBuffering(false);};
  function openDrivePreview() {
    if (watchView.hidden || driveFrame || directVideo) return;
    clearTimeout(sourceTimer);
    clearTimeout(hideTimer);
    setBuffering(false);
    watchView.classList.remove('controls-asleep');
    watchView.classList.add('is-drive-preview');
    transport.hidden = true;
    video.hidden = true;
    video.removeAttribute('src');
    video.load();
    driveFrame = document.createElement('iframe');
    driveFrame.className = 'live-drive-preview';
    driveFrame.title = concert.title;
    driveFrame.allow = 'autoplay; fullscreen; picture-in-picture';
    driveFrame.allowFullscreen = true;
    driveFrame.src = drivePreview;
    video.after(driveFrame);
  }

  video.onerror = openDrivePreview;
  function bindRangeDrag(input, { start, update, finish }) {
    let pointerId = null;
    const readPosition = event => {
      const bounds = input.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
      input.value = String(ratio * Number(input.max));
      update();
    };
    input.addEventListener('pointerdown', event => {
      if (pointerId !== null || event.button !== 0) return;
      event.preventDefault();
      pointerId = event.pointerId;
      input.setPointerCapture(pointerId);
      start?.();
      readPosition(event);
    });
    input.addEventListener('pointermove', event => {
      if (event.pointerId === pointerId) readPosition(event);
    });
    input.addEventListener('pointerup', event => {
      if (event.pointerId !== pointerId) return;
      readPosition(event);
      pointerId = null;
      finish?.(false);
    });
    const cancel = event => {
      if (event.pointerId !== pointerId) return;
      pointerId = null;
      finish?.(true);
    };
    input.addEventListener('pointercancel', cancel);
    input.addEventListener('lostpointercapture', cancel);
  }

  const previewSeek = () => { showSeekPosition(Number(seek.value)); show(); };
  function finishSeek(cancelled = false) {
    if (!scrubbing && cancelled) return;
    scrubbing = false;
    if (cancelled || !Number.isFinite(video.duration)) seek.value = video.currentTime;
    else video.currentTime = Number(seek.value);
    previewSeek();
    if (resumeAfterScrub && !watchView.hidden) video.play().catch(()=>{});
    resumeAfterScrub = false;
  }
  bindRangeDrag(seek, {
    start:() => {
      scrubbing = true;
      resumeAfterScrub = !video.paused;
      if (resumeAfterScrub) video.pause();
    },
    update:previewSeek,
    finish:finishSeek
  });
  seek.oninput = previewSeek;
  seek.onchange = () => finishSeek();
  const syncVolume = () => {volume.style.setProperty('--range-progress',`${video.muted?0:Number(volume.value)}%`);mute.innerHTML=icon(video.muted||Number(volume.value)===0?'muted':'volume');mute.setAttribute('aria-label',video.muted?copy.sound:copy.mute);};
  volume.oninput=()=>{video.volume=Number(volume.value)/100;video.muted=Number(volume.value)===0;syncVolume();show();};
  bindRangeDrag(volume, { update:volume.oninput });
  mute.onclick=()=>{video.muted=!video.muted;syncVolume();show();};
  syncVolume();
  const fullscreenButton = watchView.querySelector('[data-fullscreen]');
  fullscreenButton.onclick = () => document.fullscreenElement === watchView
    ? document.exitFullscreen() : watchView.requestFullscreen?.();
  document.addEventListener('fullscreenchange', () => {
    const expanded = document.fullscreenElement === watchView;
    const exitLabel = {es:'Salir de pantalla completa',ca:'Surt de la pantalla completa',en:'Exit full screen',fr:'Quitter le plein écran',it:'Esci da schermo intero'}[language];
    fullscreenButton.setAttribute('aria-label', expanded ? exitLabel : copy.fullscreen);
    fullscreenButton.innerHTML = expanded
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h5V3m13 5h-5V3M3 16h5v5m13-5h-5v5"/></svg>'
      : icon('expand');
  });
  document.addEventListener('keydown',event=>{if(watchView.hidden||driveFrame||event.altKey||event.ctrlKey||event.metaKey||event.target.closest('input:not([type=range]),textarea,[contenteditable=true]'))return;if(event.target.matches('input[type=range]')&&event.code.startsWith('Arrow'))return;if(event.code==='Space'){event.preventDefault();playButton.click();}if(event.code==='ArrowRight'){event.preventDefault();video.currentTime+=5;}if(event.code==='ArrowLeft'){event.preventDefault();video.currentTime=Math.max(0,video.currentTime-5);}if(event.code==='ArrowUp'){event.preventDefault();volume.value=Math.min(100,Number(volume.value)+5);volume.oninput();}if(event.code==='ArrowDown'){event.preventDefault();volume.value=Math.max(0,Number(volume.value)-5);volume.oninput();}});
  function close() {
    persist();
    watchView.hidden = true;
    clearTimeout(sourceTimer);
    clearTimeout(hideTimer);
    if (pendingTap) clearTimeout(pendingTap.timer);
    pendingTap = null;
    tapStart = null;
    skipFeedback.classList.remove('is-active');
    scrubbing = false;
    resumeAfterScrub = false;
    video.pause();
    setBuffering(false);
    video.removeAttribute('src');
    video.load();
    driveFrame?.remove();
    driveFrame = null;
    video.hidden = false;
    transport.hidden = false;
    watchView.classList.remove('has-started-video', 'is-drive-preview');
    home.hidden = false;
    document.body.classList.remove('live-watching');
    if (document.fullscreenElement === watchView) document.exitFullscreen();
  }

  function open(push = true) {
    if (!watchView.hidden) return;
    previousScroll = scrollY;
    document.querySelectorAll('audio').forEach(audio => audio.pause());
    home.hidden = true;
    watchView.hidden = false;
    document.body.classList.add('live-watching');
    setBuffering(true);
    video.src = videoSource;
    video.play().catch(error => {
      if (error.name === 'NotSupportedError') openDrivePreview();
    });
    sourceTimer = setTimeout(() => {
      if (video.readyState === HTMLMediaElement.HAVE_NOTHING) openDrivePreview();
    }, 12000);
    show();
    if (push) history.pushState({route:'nva-live',watch:true}, '', '#nva-live/concierto');
    scrollTo(0,0);
  }
  home.querySelectorAll('[data-live-watch]').forEach(button=>button.onclick=()=>open());
  watchView.querySelector('.live-watch-back').onclick=()=>{close();history.replaceState({route:'nva-live'},'','#nva-live');scrollTo(0,previousScroll);};
  window.addEventListener('navies-route-change',event=>{if(!watchView.hidden&&(event.detail?.route!=='nva-live'||location.hash!=='#nva-live/concierto'))close();});
  window.addEventListener('popstate',()=>{if(/^#(?:nva|navies)-live\/concierto$/.test(location.hash))open(false);else if(!watchView.hidden)close();});
  if(location.hash==='#nva-live/concierto')open(false);
})();
