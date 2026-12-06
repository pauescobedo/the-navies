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
  home.innerHTML = `<section class="live-feature reveal"><div class="live-feature-copy"><p class="eyebrow light"><span></span> NAVIES LIVE</p><p class="live-overline">${copy.featured}</p><h1>${concert.title}</h1><p class="live-meta">${copy.date}<span>·</span>${copy.place}</p><p class="live-intro">${copy.intro}</p><button type="button" class="live-watch" data-live-watch>${icon('play')}${copy.watch}</button></div>${artwork}</section><section class="live-catalog reveal"><header><h2>${copy.catalog}</h2><span>${copy.count}</span></header><div class="live-concert-grid"><button type="button" class="live-concert" data-live-watch><div class="live-concert-cover"><span class="live-cover-label">THE NAVIES<span>.</span></span><span class="live-cover-year">2026</span><span class="live-cover-play">${icon('play')}</span></div><div class="live-concert-info"><h3>${concert.title}</h3><p>${copy.date} · ${copy.place}</p></div></button></div></section>`;
  const language = document.documentElement.lang.slice(0,2);
  const chapterLabel = {es:'Canciones',ca:'Cançons',en:'Songs',fr:'Chansons',it:'Canzoni'}[language];
  const backLabel = {es:'Volver',ca:'Tornar',en:'Back',fr:'Retour',it:'Indietro'}[language];
  let chapters = [['Shake It Off',6],['...Baby One More Time',207],['Sweet Caroline',369],["Don’t Look Back in Anger",582],['Presentaciones',825],['The Final Countdown',867],['Have You Ever Seen the Rain?',1131],['The Final Countdown — Reprise',1269],['¡Otra, otra! Sweet Caroline',1344]];
  const watchView = document.createElement('section');
  watchView.className = 'live-watch-view';
  watchView.hidden = true;
  const channelLogo = `<svg class="live-channel-bug" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 50" aria-hidden="true" focusable="false">
    <text x="0" y="39" fill="#fff" font-family="Manrope, Arial, sans-serif" font-size="46" font-weight="800" textLength="168" lengthAdjust="spacingAndGlyphs">NAVIES</text>
    <g fill="var(--accent, #C77B52)">
      <path d="M183 5h4v39h-4zM287 18h20v4h-20zM295 10h4v20h-4z"/>
      <text x="200" y="39" font-family="Manrope, Arial, sans-serif" font-size="39" font-weight="750">Live</text>
    </g>
  </svg>`;
  watchView.innerHTML = `<div class="live-picture"><video class="live-direct-video" crossorigin="anonymous" playsinline preload="metadata"></video>${channelLogo}<div class="live-buffering" hidden role="status" aria-label="${copy.loading}"><span class="live-spinner" aria-hidden="true"></span></div><div class="live-overlay"><button class="live-watch-back" type="button">← ${backLabel}</button><div class="live-heading"><small>NAVIES LIVE</small><h1>${concert.title}</h1></div></div><div class="live-transport"><div class="live-chapter-control"><button type="button" class="live-chapters-toggle" aria-expanded="false">${chapterLabel} <span aria-hidden="true">›</span></button><div class="live-chapters" hidden></div></div><button type="button" data-toggle aria-label="${copy.pause}">${icon('pause')}</button><span class="live-clock">0:00</span><input type="range" data-seek min="0" max="100" value="0" aria-label="${copy.progress}"><button type="button" data-mute aria-label="${copy.mute}">${icon('volume')}</button><input type="range" data-volume min="0" max="100" value="100" aria-label="${copy.volume}"><button type="button" data-fullscreen aria-label="${copy.fullscreen}">${icon('expand')}</button></div></div>`;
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
    if (push) history.pushState({route:'navies-live',watch:true}, '', '#navies-live/concierto');
    scrollTo(0,0);
  }
  home.querySelectorAll('[data-live-watch]').forEach(button=>button.onclick=()=>open());
  watchView.querySelector('.live-watch-back').onclick=()=>{close();history.replaceState({route:'navies-live'},'','#navies-live');scrollTo(0,previousScroll);};
  window.addEventListener('navies-route-change',event=>{if(!watchView.hidden&&(event.detail?.route!=='navies-live'||location.hash!=='#navies-live/concierto'))close();});
  window.addEventListener('popstate',()=>{if(/^#navies-live\/concierto$/.test(location.hash))open(false);else if(!watchView.hidden)close();});
  if(location.hash==='#navies-live/concierto')open(false);
})();
