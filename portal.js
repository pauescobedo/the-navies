const loginPanel = document.querySelector('#login');
const dashboard = document.querySelector('#member-dashboard');
const spaceEntry = document.querySelector('.space-entry');
const loginForm = document.querySelector('#login-form');
if (new URLSearchParams(location.search).has('username') || new URLSearchParams(location.search).has('password')) {
  const cleanUrl = new URL(location.href);
  cleanUrl.searchParams.delete('username');
  cleanUrl.searchParams.delete('password');
  history.replaceState(history.state, '', `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`);
}
const loginError = document.querySelector('#login-error');
const memberName = document.querySelector('#member-name');
const dashboardBar = document.querySelector('.dashboard-bar');
const portalApiUrl = String(window.NAVIES_ADMIN_API_URL || '').replace(/\/$/, '');
const portalAdminSessionKey = 'navies-admin-session';
const portalLanguage = (document.documentElement.lang || 'es').slice(0, 2);
const editorCopies = {
  es:{ edit:'Editar página', tools:'Herramientas de administración', title:'Editar página', intro:'Gestiona el contenido publicado en Inicio y Espacio Navy.', back:'Volver a Espacio Navy', home:'Inicio', space:'Espacio Navy', mainTexts:'Textos principales', mainTextsCopy:'Contenido en castellano, el idioma principal de la web.', concerts:'Conciertos', concertsCopy:'El primero será el concierto destacado de Inicio.', addConcert:'Añadir concierto', members:'Tarjetas de músicos', membersCopy:'Título, instrumento, descripción breve y texto ampliado.', dates:'Fechas internas', datesCopy:'Ensayos, ensayos generales, extras, conciertos y grabaciones.', addDate:'Añadir fecha', setlist:'Repertorio', setlistCopy:'El orden guardado será el que verá toda la banda.', addSong:'Añadir canción', links:'Enlaces útiles', linksCopy:'Accesos compartidos de la banda.', addLink:'Añadir enlace', save:'Guardar cambios', remove:'Eliminar', up:'Subir', down:'Bajar', type:'Tipo', altName:'Nombre alternativo', altPlaceholder:'Opcional, salvo en Otro', date:'Fecha', time:'Hora', place:'Lugar', song:'Canción', name:'Nombre', web:'Dirección web', instrument:'Instrumento', cardTitle:'Título', short:'Descripción breve', long:'Descripción ampliada', presentation:'Presentación principal', sound:'Descripción del sonido', band:'Presentación de la banda', day:'Día (opcional)', month:'Mes', year:'Año', rehearsal:'Ensayo', extra:'Ensayo Extra', general:'Ensayo General', concert:'Concierto', recording:'Grabación', other:'Otro', saving:'Guardando…', saved:'Cambios guardados.', loadError:'No se ha podido cargar el contenido.', expired:'La sesión de administración ha caducado.', expiredAgain:'La sesión ha caducado. Vuelve a introducir el código.', saveError:'No se han podido guardar los cambios.', confirmDelete:'¿Seguro que quieres eliminar este elemento?', newConcert:'Nuevo concierto' },
  ca:{ edit:'Editar pàgina', tools:'Eines d’administració', title:'Editar pàgina', intro:'Gestiona el contingut publicat a Inici i Espai Navy.', back:'Tornar a Espai Navy', home:'Inici', space:'Espai Navy', mainTexts:'Textos principals', mainTextsCopy:'Contingut en castellà, l’idioma principal del web.', concerts:'Concerts', concertsCopy:'El primer serà el concert destacat d’Inici.', addConcert:'Afegir concert', members:'Targetes de músics', membersCopy:'Títol, instrument, descripció breu i text ampliat.', dates:'Dates internes', datesCopy:'Assajos, assajos generals, extres, concerts i gravacions.', addDate:'Afegir data', setlist:'Repertori', setlistCopy:'L’ordre desat serà el que veurà tota la banda.', addSong:'Afegir cançó', links:'Enllaços útils', linksCopy:'Accessos compartits de la banda.', addLink:'Afegir enllaç', save:'Desar canvis', remove:'Eliminar', up:'Pujar', down:'Baixar', type:'Tipus', altName:'Nom alternatiu', altPlaceholder:'Opcional, excepte a Altres', date:'Data', time:'Hora', place:'Lloc', song:'Cançó', name:'Nom', web:'Adreça web', instrument:'Instrument', cardTitle:'Títol', short:'Descripció breu', long:'Descripció ampliada', presentation:'Presentació principal', sound:'Descripció del so', band:'Presentació de la banda', day:'Dia (opcional)', month:'Mes', year:'Any', rehearsal:'Assaig', extra:'Assaig extra', general:'Assaig general', concert:'Concert', recording:'Gravació', other:'Altres', saving:'Desant…', saved:'Canvis desats.', loadError:'No s’ha pogut carregar el contingut.', expired:'La sessió d’administració ha caducat.', expiredAgain:'La sessió ha caducat. Torna a introduir el codi.', saveError:'No s’han pogut desar els canvis.', confirmDelete:'Segur que vols eliminar aquest element?', newConcert:'Concert nou' },
  en:{ edit:'Edit page', tools:'Administration tools', title:'Edit page', intro:'Manage the content published on Home and Navy Space.', back:'Back to Navy Space', home:'Home', space:'Navy Space', mainTexts:'Main text', mainTextsCopy:'Content in Spanish, the website’s primary language.', concerts:'Shows', concertsCopy:'The first one will be the featured show on Home.', addConcert:'Add show', members:'Musician cards', membersCopy:'Title, instrument, short description and expanded text.', dates:'Internal dates', datesCopy:'Rehearsals, dress rehearsals, extras, shows and recordings.', addDate:'Add date', setlist:'Setlist', setlistCopy:'The saved order is what the whole band will see.', addSong:'Add song', links:'Useful links', linksCopy:'Shared band resources.', addLink:'Add link', save:'Save changes', remove:'Delete', up:'Move up', down:'Move down', type:'Type', altName:'Alternative name', altPlaceholder:'Optional, except for Other', date:'Date', time:'Time', place:'Location', song:'Song', name:'Name', web:'Web address', instrument:'Instrument', cardTitle:'Title', short:'Short description', long:'Expanded description', presentation:'Main introduction', sound:'Sound description', band:'Band introduction', day:'Day (optional)', month:'Month', year:'Year', rehearsal:'Rehearsal', extra:'Extra rehearsal', general:'Dress rehearsal', concert:'Show', recording:'Recording', other:'Other', saving:'Saving…', saved:'Changes saved.', loadError:'The content could not be loaded.', expired:'The administration session has expired.', expiredAgain:'The session has expired. Enter the code again.', saveError:'The changes could not be saved.', confirmDelete:'Are you sure you want to delete this item?', newConcert:'New show' },
  fr:{ edit:'Modifier la page', tools:'Outils d’administration', title:'Modifier la page', intro:'Gérez le contenu publié sur l’Accueil et l’Espace Navy.', back:'Retour à l’Espace Navy', home:'Accueil', space:'Espace Navy', mainTexts:'Textes principaux', mainTextsCopy:'Contenu en espagnol, la langue principale du site.', concerts:'Concerts', concertsCopy:'Le premier sera le concert mis en avant sur l’Accueil.', addConcert:'Ajouter un concert', members:'Cartes des musiciens', membersCopy:'Titre, instrument, description courte et texte détaillé.', dates:'Dates internes', datesCopy:'Répétitions, générales, extras, concerts et enregistrements.', addDate:'Ajouter une date', setlist:'Répertoire', setlistCopy:'L’ordre enregistré sera visible par tout le groupe.', addSong:'Ajouter une chanson', links:'Liens utiles', linksCopy:'Ressources partagées du groupe.', addLink:'Ajouter un lien', save:'Enregistrer', remove:'Supprimer', up:'Monter', down:'Descendre', type:'Type', altName:'Nom alternatif', altPlaceholder:'Facultatif, sauf pour Autre', date:'Date', time:'Heure', place:'Lieu', song:'Chanson', name:'Nom', web:'Adresse web', instrument:'Instrument', cardTitle:'Titre', short:'Description courte', long:'Description détaillée', presentation:'Présentation principale', sound:'Description du son', band:'Présentation du groupe', day:'Jour (facultatif)', month:'Mois', year:'Année', rehearsal:'Répétition', extra:'Répétition supplémentaire', general:'Répétition générale', concert:'Concert', recording:'Enregistrement', other:'Autre', saving:'Enregistrement…', saved:'Modifications enregistrées.', loadError:'Impossible de charger le contenu.', expired:'La session d’administration a expiré.', expiredAgain:'La session a expiré. Saisissez de nouveau le code.', saveError:'Impossible d’enregistrer les modifications.', confirmDelete:'Voulez-vous vraiment supprimer cet élément ?', newConcert:'Nouveau concert' },
  it:{ edit:'Modifica pagina', tools:'Strumenti di amministrazione', title:'Modifica pagina', intro:'Gestisci i contenuti pubblicati su Home e Spazio Navy.', back:'Torna a Spazio Navy', home:'Home', space:'Spazio Navy', mainTexts:'Testi principali', mainTextsCopy:'Contenuto in spagnolo, la lingua principale del sito.', concerts:'Concerti', concertsCopy:'Il primo sarà il concerto in evidenza nella Home.', addConcert:'Aggiungi concerto', members:'Schede dei musicisti', membersCopy:'Titolo, strumento, descrizione breve e testo esteso.', dates:'Date interne', datesCopy:'Prove, prove generali, extra, concerti e registrazioni.', addDate:'Aggiungi data', setlist:'Repertorio', setlistCopy:'L’ordine salvato sarà visibile a tutta la band.', addSong:'Aggiungi brano', links:'Link utili', linksCopy:'Risorse condivise della band.', addLink:'Aggiungi link', save:'Salva modifiche', remove:'Elimina', up:'Sposta su', down:'Sposta giù', type:'Tipo', altName:'Nome alternativo', altPlaceholder:'Facoltativo, tranne per Altro', date:'Data', time:'Ora', place:'Luogo', song:'Brano', name:'Nome', web:'Indirizzo web', instrument:'Strumento', cardTitle:'Titolo', short:'Descrizione breve', long:'Descrizione estesa', presentation:'Presentazione principale', sound:'Descrizione del suono', band:'Presentazione della band', day:'Giorno (facoltativo)', month:'Mese', year:'Anno', rehearsal:'Prova', extra:'Prova extra', general:'Prova generale', concert:'Concerto', recording:'Registrazione', other:'Altro', saving:'Salvataggio…', saved:'Modifiche salvate.', loadError:'Impossibile caricare il contenuto.', expired:'La sessione di amministrazione è scaduta.', expiredAgain:'La sessione è scaduta. Inserisci di nuovo il codice.', saveError:'Impossibile salvare le modifiche.', confirmDelete:'Vuoi davvero eliminare questo elemento?', newConcert:'Nuovo concerto' }
};
const editorText = editorCopies[portalLanguage] || editorCopies.es;
Object.assign(editorText, ({
  es:{ translations:'Traducciones', translationsCopy:'Genera y revisa las versiones en catalán, inglés, francés e italiano.', translateAll:'Traducir contenido', translating:'Traduciendo…', translated:'Traducciones preparadas. Revísalas antes de guardar.', translateError:'No se ha podido completar la traducción.', translatedTexts:'Textos principales', translatedConcerts:'Conciertos', translatedMembers:'Músicos' },
  ca:{ translations:'Traduccions', translationsCopy:'Genera i revisa les versions en català, anglès, francès i italià.', translateAll:'Traduir contingut', translating:'Traduint…', translated:'Traduccions preparades. Revisa-les abans de desar.', translateError:'No s’ha pogut completar la traducció.', translatedTexts:'Textos principals', translatedConcerts:'Concerts', translatedMembers:'Músics' },
  en:{ translations:'Translations', translationsCopy:'Generate and review the Catalan, English, French and Italian versions.', translateAll:'Translate content', translating:'Translating…', translated:'Translations are ready. Review them before saving.', translateError:'The translation could not be completed.', translatedTexts:'Main text', translatedConcerts:'Shows', translatedMembers:'Musicians' },
  fr:{ translations:'Traductions', translationsCopy:'Générez et révisez les versions catalane, anglaise, française et italienne.', translateAll:'Traduire le contenu', translating:'Traduction…', translated:'Les traductions sont prêtes. Vérifiez-les avant d’enregistrer.', translateError:'La traduction n’a pas pu être effectuée.', translatedTexts:'Textes principaux', translatedConcerts:'Concerts', translatedMembers:'Musiciens' },
  it:{ translations:'Traduzioni', translationsCopy:'Genera e controlla le versioni in catalano, inglese, francese e italiano.', translateAll:'Traduci contenuto', translating:'Traduzione…', translated:'Le traduzioni sono pronte. Controllale prima di salvare.', translateError:'Non è stato possibile completare la traduzione.', translatedTexts:'Testi principali', translatedConcerts:'Concerti', translatedMembers:'Musicisti' }
}[portalLanguage] || {}));
Object.assign(editorText, ({
  es:{ saveTranslate:'Guardar y traducir' }, ca:{ saveTranslate:'Desar i traduir' }, en:{ saveTranslate:'Save and translate' }, fr:{ saveTranslate:'Enregistrer et traduire' }, it:{ saveTranslate:'Salva e traduci' }
}[portalLanguage] || {}));
Object.assign(editorText, ({
  es:{ live:'Navies Live', liveTitle:'Título de Navies Live', liveDescription:'Descripción de Navies Live', socialNetworks:'Redes sociales', socialNetworksCopy:'Enlaces públicos mostrados en la página de Inicio.', addSocial:'Añadir red', dialogTitle:'Título interior', socialLabel:'Texto del enlace', socialUrl:'Enlace personal', siteEditing:'Edición del Sitio', general:'Ajustes generales', generalCopy:'Preferencias comunes para toda la web.', defaultSeason:'Tema predeterminado', initialPlayback:'Primera canción del reproductor', randomPlayback:'Aleatoria', customPlayback:'Canción personalizada', initialSong:'Canción inicial', countdownSetting:'Landing y cuenta atrás', enabled:'Activada', disabled:'Desactivada', initialVolume:'Volumen inicial', lowVolume:'Bajo', mediumVolume:'Medio', highVolume:'Alto', fallbackLanguage:'Idioma de respaldo', faviconMode:'Icono de la pestaña', dynamicFavicon:'Dinámico · color estacional', staticFavicon:'Estático · punto verde', saveBeforeExit:'Hay cambios sin guardar. ¿Quieres guardarlos antes de salir?', singer:'Cantante' },
  ca:{ live:'Navies Live', liveTitle:'Títol de Navies Live', liveDescription:'Descripció de Navies Live', socialNetworks:'Xarxes socials', socialNetworksCopy:'Enllaços públics mostrats a la pàgina d’Inici.', addSocial:'Afegir xarxa', dialogTitle:'Títol interior', socialLabel:'Text de l’enllaç', socialUrl:'Enllaç personal', siteEditing:'Edició del Lloc', general:'Configuració general', generalCopy:'Preferències comunes per a tot el web.', defaultSeason:'Tema predeterminat', initialPlayback:'Primera cançó del reproductor', randomPlayback:'Aleatòria', customPlayback:'Cançó personalitzada', initialSong:'Cançó inicial', countdownSetting:'Landing i compte enrere', enabled:'Activat', disabled:'Desactivat', initialVolume:'Volum inicial', lowVolume:'Baix', mediumVolume:'Mitjà', highVolume:'Alt', fallbackLanguage:'Idioma de reserva', faviconMode:'Icona de la pestanya', dynamicFavicon:'Dinàmica · color estacional', staticFavicon:'Estàtica · punt verd', saveBeforeExit:'Hi ha canvis sense desar. Vols desar-los abans de sortir?', singer:'Cantant' },
  en:{ live:'Navies Live', liveTitle:'Navies Live title', liveDescription:'Navies Live description', socialNetworks:'Social media', socialNetworksCopy:'Public links shown on the Home page.', addSocial:'Add social link', dialogTitle:'Inner title', socialLabel:'Link text', socialUrl:'Personal link', siteEditing:'Site Editing', general:'General settings', generalCopy:'Shared preferences for the whole website.', defaultSeason:'Default theme', initialPlayback:'First player track', randomPlayback:'Random', customPlayback:'Custom track', initialSong:'First track', countdownSetting:'Landing and countdown', enabled:'Enabled', disabled:'Disabled', initialVolume:'Initial volume', lowVolume:'Low', mediumVolume:'Medium', highVolume:'High', fallbackLanguage:'Fallback language', faviconMode:'Browser tab icon', dynamicFavicon:'Dynamic · seasonal colour', staticFavicon:'Static · green dot', saveBeforeExit:'There are unsaved changes. Save them before leaving?', singer:'Singer' },
  fr:{ live:'Navies Live', liveTitle:'Titre de Navies Live', liveDescription:'Description de Navies Live', socialNetworks:'Réseaux sociaux', socialNetworksCopy:'Liens publics affichés sur la page d’accueil.', addSocial:'Ajouter un réseau', dialogTitle:'Titre intérieur', socialLabel:'Texte du lien', socialUrl:'Lien personnel', siteEditing:'Édition du Site', general:'Réglages généraux', generalCopy:'Préférences communes à tout le site.', defaultSeason:'Thème par défaut', initialPlayback:'Premier morceau du lecteur', randomPlayback:'Aléatoire', customPlayback:'Morceau personnalisé', initialSong:'Morceau initial', countdownSetting:'Accueil et compte à rebours', enabled:'Activé', disabled:'Désactivé', initialVolume:'Volume initial', lowVolume:'Faible', mediumVolume:'Moyen', highVolume:'Élevé', fallbackLanguage:'Langue de secours', faviconMode:'Icône de l’onglet', dynamicFavicon:'Dynamique · couleur saisonnière', staticFavicon:'Statique · point vert', saveBeforeExit:'Des modifications ne sont pas enregistrées. Les enregistrer avant de quitter ?', singer:'Chanteuse' },
  it:{ live:'Navies Live', liveTitle:'Titolo di Navies Live', liveDescription:'Descrizione di Navies Live', socialNetworks:'Social media', socialNetworksCopy:'Link pubblici mostrati nella pagina Home.', addSocial:'Aggiungi social', dialogTitle:'Titolo interno', socialLabel:'Testo del link', socialUrl:'Link personale', siteEditing:'Modifica del Sito', general:'Impostazioni generali', generalCopy:'Preferenze comuni per tutto il sito.', defaultSeason:'Tema predefinito', initialPlayback:'Primo brano del lettore', randomPlayback:'Casuale', customPlayback:'Brano personalizzato', initialSong:'Brano iniziale', countdownSetting:'Landing e conto alla rovescia', enabled:'Attivato', disabled:'Disattivato', initialVolume:'Volum iniziale', lowVolume:'Basso', mediumVolume:'Medio', highVolume:'Alto', fallbackLanguage:'Lingua di riserva', faviconMode:'Icona della scheda', dynamicFavicon:'Dinamica · colore stagionale', staticFavicon:'Statica · punto verde', saveBeforeExit:'Ci sono modifiche non salvate. Vuoi salvarle prima di uscire?', singer:'Cantante' }
}[portalLanguage] || {}));
Object.assign(editorText, ({
  es:{ sessionInactivity:'Cierre por inactividad', inactivityHours:'Tiempo sin actividad', hours:'horas', day:'día', days:'días', comingSoonToggle:'Próximamente' },
  ca:{ sessionInactivity:'Tancament per inactivitat', inactivityHours:'Temps sense activitat', hours:'hores', day:'dia', days:'dies', comingSoonToggle:'Pròximament' },
  en:{ sessionInactivity:'Sign out after inactivity', inactivityHours:'Inactive time', hours:'hours', day:'day', days:'days', comingSoonToggle:'Coming soon' },
  fr:{ sessionInactivity:'Déconnexion pour inactivité', inactivityHours:'Durée d’inactivité', hours:'heures', day:'jour', days:'jours', comingSoonToggle:'Prochainement' },
  it:{ sessionInactivity:'Disconnessione per inattività', inactivityHours:'Tempo di inattività', hours:'ore', day:'giorno', days:'giorni', comingSoonToggle:'Prossimamente' }
}[portalLanguage] || {}));
Object.assign(editorText, ({
  es:{ customPlayback:'Personalizada', dynamicFavicon:'Dinámico', staticFavicon:'Estático' },
  ca:{ customPlayback:'Personalitzada', dynamicFavicon:'Dinàmic', staticFavicon:'Estàtic' },
  en:{ customPlayback:'Custom', dynamicFavicon:'Dynamic', staticFavicon:'Static' },
  fr:{ customPlayback:'Personnalisée', dynamicFavicon:'Dynamique', staticFavicon:'Statique' },
  it:{ customPlayback:'Personalizzata', dynamicFavicon:'Dinamico', staticFavicon:'Statico' }
}[portalLanguage] || {}));
Object.assign(editorText, ({
  es:{ links:'Listas de reproducción', linksCopy:'Listas musicales asociadas a esta formación.', addLink:'Añadir lista' },
  ca:{ links:'Llistes de reproducció', linksCopy:'Llistes musicals associades a aquesta formació.', addLink:'Afegir llista' },
  en:{ links:'Playlists', linksCopy:'Music playlists associated with this ensemble.', addLink:'Add playlist' },
  fr:{ links:'Listes de lecture', linksCopy:'Listes musicales associées à cette formation.', addLink:'Ajouter une liste' },
  it:{ links:'Playlist', linksCopy:'Playlist musicali associate a questa formazione.', addLink:'Aggiungi playlist' }
}[portalLanguage] || {}));
Object.assign(editorText, ({
  es:{ ensembleEditing:'Formación', ensembleEditingCopy:'Elige qué grupo quieres editar.' },
  ca:{ ensembleEditing:'Formació', ensembleEditingCopy:'Tria quin grup vols editar.' },
  en:{ ensembleEditing:'Ensemble', ensembleEditingCopy:'Choose which group you want to edit.' },
  fr:{ ensembleEditing:'Formation', ensembleEditingCopy:'Choisissez le groupe que vous souhaitez modifier.' },
  it:{ ensembleEditing:'Formazione', ensembleEditingCopy:'Scegli quale gruppo vuoi modificare.' }
}[portalLanguage] || {}));
Object.assign(editorText, ({
  es:{ siteProperties:'Propiedades del sitio' },
  ca:{ siteProperties:'Propietats del lloc' },
  en:{ siteProperties:'Site properties' },
  fr:{ siteProperties:'Propriétés du site' },
  it:{ siteProperties:'Proprietà del sito' }
}[portalLanguage] || {}));
Object.assign(editorText, ({
  es:{ users:'Usuarios', usersCopy:'Gestiona credenciales y acceso a cada formación.', addUser:'Añadir usuario', username:'Usuario', displayName:'Nombre visible', newPassword:'Nueva contraseña', accessNavies:'The Navies', accessCorBand:'Cor-Band', accessStrings:'Conjunto de Cuerdas' },
  ca:{ users:'Usuaris', usersCopy:'Gestiona credencials i accés a cada formació.', addUser:'Afegir usuari', username:'Usuari', displayName:'Nom visible', newPassword:'Contrasenya nova', accessNavies:'The Navies', accessCorBand:'Cor-Band', accessStrings:'Conjunt de Cordes' },
  en:{ users:'Users', usersCopy:'Manage credentials and access to each ensemble.', addUser:'Add user', username:'Username', displayName:'Display name', newPassword:'New password', accessNavies:'The Navies', accessCorBand:'Cor-Band', accessStrings:'String Ensemble' },
  fr:{ users:'Utilisateurs', usersCopy:'Gérez les identifiants et les accès à chaque formation.', addUser:'Ajouter', username:'Utilisateur', displayName:'Nom affiché', newPassword:'Nouveau mot de passe', accessNavies:'The Navies', accessCorBand:'Cor-Band', accessStrings:'Ensemble à cordes' },
  it:{ users:'Utenti', usersCopy:'Gestisci credenziali e accesso a ogni formazione.', addUser:'Aggiungi utente', username:'Utente', displayName:'Nome visibile', newPassword:'Nuova password', accessNavies:'The Navies', accessCorBand:'Cor-Band', accessStrings:"Ensemble d’archi" }
}[portalLanguage] || {}));
Object.assign(editorText, ({
  es:{ unsavedTitle:'¿Quieres guardar los cambios?', unsavedCopy:'Tienes cambios sin guardar. Elige qué quieres hacer antes de salir de la edición.', saveAndExit:'Guardar y salir', exitWithoutSaving:'Salir sin guardar', returnToEditing:'Volver a la edición' },
  ca:{ unsavedTitle:'Vols desar els canvis?', unsavedCopy:'Tens canvis sense desar. Tria què vols fer abans de sortir de l’edició.', saveAndExit:'Desar i sortir', exitWithoutSaving:'Sortir sense desar', returnToEditing:'Tornar a l’edició' },
  en:{ unsavedTitle:'Save your changes?', unsavedCopy:'You have unsaved changes. Choose what to do before leaving the editor.', saveAndExit:'Save and leave', exitWithoutSaving:'Leave without saving', returnToEditing:'Return to editing' },
  fr:{ unsavedTitle:'Enregistrer les modifications ?', unsavedCopy:'Des modifications ne sont pas enregistrées. Choisissez quoi faire avant de quitter l’édition.', saveAndExit:'Enregistrer et quitter', exitWithoutSaving:'Quitter sans enregistrer', returnToEditing:'Revenir à l’édition' },
  it:{ unsavedTitle:'Salvare le modifiche?', unsavedCopy:'Ci sono modifiche non salvate. Scegli cosa fare prima di uscire dalla modifica.', saveAndExit:'Salva ed esci', exitWithoutSaving:'Esci senza salvare', returnToEditing:'Torna alla modifica' }
}[portalLanguage] || {}));

localStorage.removeItem('navies-demo-chat');
localStorage.removeItem('navies-demo-member');

const portalAssetPrefix = window.__naviesForcedLanguage ? '../' : '';
const scoreRoot = `${portalAssetPrefix}scores`;
const audioRoot = `${portalAssetPrefix}audios`;
const scoreLibrary = {
  'shake-it-off': [
    ['lyrics', 'letra.pdf'], ['chords', 'acordes.pdf'], ['keyboard', 'teclado.pdf'], ['bass', 'bajo.pdf'], ['general', 'general.pdf']
  ],
  'baby-one-more-time': [
    ['lyrics', 'letra.pdf'], ['chords', 'acordes.pdf'], ['chordsAm', 'acordes-am.pdf'], ['keyboard', 'teclado.pdf'], ['bass', 'bajo.pdf'], ['general', 'general.pdf']
  ],
  'sweet-caroline': [
    ['lyrics', 'letra.pdf'], ['chords', 'acordes.pdf'], ['chordsC', 'acordes-c.pdf'], ['keyboard', 'teclado.pdf'], ['bass', 'bajo.pdf'], ['general', 'general.pdf']
  ],
  'dont-look-back-in-anger': [
    ['lyrics', 'letra.pdf'], ['chords', 'acordes.pdf'], ['bass', 'bajo.pdf'], ['general', 'general.pdf']
  ],
  'the-final-countdown': [
    ['lyrics', 'letra.pdf'], ['chords', 'acordes.pdf'], ['keyboard', 'teclado.pdf'], ['bass', 'bajo.pdf'], ['general', 'general.pdf']
  ],
  'have-you-ever-seen-the-rain': [
    ['lyrics', 'letra.pdf'], ['chords', 'acordes.pdf'], ['keyboard', 'teclado.pdf'], ['bass', 'bajo.pdf'], ['violin', 'violin.pdf'], ['viola', 'viola.pdf'], ['general', 'general.pdf']
  ],
  'the-final-countdown-reprise': [
    ['chords', 'acordes.pdf'], ['keyboard', 'teclado.pdf'], ['bass', 'bajo.pdf'], ['violin', 'violin.pdf'], ['viola', 'viola.pdf'], ['general', 'general.pdf']
  ],
  'cor-band/billie-jean':[['lyrics','lletra.pdf']],
  'cor-band/stayin-alive':[['lyrics','lletra.pdf']],
  'cor-band/mystical-magical':[['lyrics','lletra.pdf'],['chords','acords.pdf']],
  'cor-band/texas-hold-em':[['lyrics','lletra.pdf'],['chords','acords.pdf']],
  'cor-band/training-season':[['lyrics','lletra.pdf'],['chords','acords.pdf']],
  'cor-band/livin-on-a-prayer':[['lyrics','lletra.pdf'],['keyboard','teclat.pdf']],
  'conjunt-de-cordes/balfourd-road':[['standard','estandard.pdf']],
  'conjunt-de-cordes/calliope-house':[['violin','violi.pdf'],['viola','viola.pdf'],['chords','acords.pdf']]
};

const naviesdadSongs = [
  ['all-i-want-for-christmas-is-you','All I Want for Christmas Is You'],
  ['last-christmas','Last Christmas'],
  ['santa-claus-rudolph','Santa Claus & Rudolph Are Comin’ to Town'],
  ['have-you-ever-seen-the-snow','Have You Ever Seen the Snow?'],
  ['medley-final','Medley Final'],
  ['all-i-want-for-christmas-is-you-reprise','All I Want for Christmas Is You - Reprise']
].map(([id, title]) => ({ id:`naviesdad/${id}`, title }));
const naviesdadMaterials = [
  ['lyrics', 'letra.pdf'],
  ['chords', 'acordes.pdf'],
  ['keyboard', 'teclado.pdf'],
  ['bass', 'bajo.pdf'],
  ['general', 'general.pdf']
];
naviesdadSongs.forEach(({ id }) => {
  scoreLibrary[id] = naviesdadMaterials.filter(([key]) =>
    !(key === 'keyboard' && id === 'naviesdad/santa-claus-rudolph') &&
    !(key === 'lyrics' && id === 'naviesdad/all-i-want-for-christmas-is-you-reprise')
  );
});
const auxiliarySongIds = new Set(Object.keys(scoreLibrary).filter((id) => id.includes('/')));
const ensembleCopies = {
  es:{ strings:'Conjunto de Cuerdas' }, ca:{ strings:'Conjunt de Cordes' }, en:{ strings:'String Ensemble' }, fr:{ strings:'Ensemble à cordes' }, it:{ strings:'Ensemble d’archi' }
};
const ensembleCopy = ensembleCopies[portalLanguage] || ensembleCopies.es;
const editorEnsembleNames = { 'the-navies':'The Navies', 'cor-band':'Cor-Band', strings:ensembleCopy.strings, naviesdad:'Naviesdad' };
const repertoireTitle = document.querySelector('.repertoire-card .card-heading h3');
if (repertoireTitle) repertoireTitle.dataset.concertTitle = translations[portalLanguage]?.sagreraFestName || repertoireTitle.dataset.concertTitle;
const ensembleContent = {
  'cor-band':{
    numbered:false,
    links:[],
    songs:[
      { id:'cor-band/billie-jean', title:'Billie Jean' }, { id:'cor-band/stayin-alive', title:"Stayin’ Alive" },
      { id:'cor-band/mystical-magical', title:'Mystical Magical' }, { id:'cor-band/texas-hold-em', title:"Texas Hold’Em" },
      { id:'cor-band/training-season', title:'Training Season' }, { id:'cor-band/livin-on-a-prayer', title:"Livin’ On A Prayer" }
    ],
    events:[
      { id:'cor-band-2026-11-13', type:'rehearsal', name:'Ensayo', date:'2026-11-13', time:'19:30–21:30', location:'BCN Fusió Sant Andreu' },
      { id:'cor-band-2026-11-20', type:'general', name:'Ensayo General', date:'2026-11-20', time:'19:30–21:30', location:'BCN Fusió Sant Andreu' },
      { id:'cor-band-concert-2026-11-21', type:'concert', name:'Fiestas de La Sagrera 2026', date:'2026-11-21', time:'13:30', location:'Plaza Masadas' }
    ]
  },
  strings:{
    numbered:true,
    links:[],
    songs:[
      { id:'conjunt-de-cordes/balfourd-road', title:'Balfourd Road' },
      { id:'conjunt-de-cordes/calliope-house', title:'Calliope House' }
    ],
    events:[
      { id:'strings-2026-11-18', type:'rehearsal', name:'Ensayo', date:'2026-11-18', time:'20:00–20:30', location:'BCN Fusió La Sagrera' },
      { id:'strings-concert-2026-11-21', type:'concert', name:'Fiestas de La Sagrera 2026', date:'2026-11-21', time:'13:20', location:'Plaza Masadas' }
    ]
  }
};
let selectedEnsemble = 'naviesdad';
let ensembleMember;
function savedNavyEnsemble(member, access) {
  let saved;
  try { saved = localStorage.getItem(`navies-last-ensemble:${member}`); } catch (_) {}
  return access.includes(saved) ? saved : null;
}
ensembleContent.naviesdad = {
  numbered:true, songs:naviesdadSongs, links:[], events:[
    {id:'naviesdad-2026-12-04',type:'rehearsal',name:'Ensayo',date:'2026-12-04',time:'17:30–18:45',location:''},
    {id:'naviesdad-2026-12-11',type:'rehearsal',name:'Ensayo',date:'2026-12-11',time:'17:30–18:45',location:''},
    {id:'naviesdad-general',type:'general',name:'Ensayo General',date:'2026-12-18',time:'14:30–15:00',location:''},
    {id:'naviesdad-first',type:'concert',name:'Concierto de Navidad 2026 · Primer pase',date:'2026-12-18',time:'15:20',location:''},
    {id:'naviesdad-second',type:'concert',name:'Concierto de Navidad 2026 · Segundo pase',date:'2026-12-18',time:'16:20',location:''}
  ]
};

let navyContent = null;
let editorUsers = [];

function contentSession() {
  try {
    const session = JSON.parse(sessionStorage.getItem(portalAdminSessionKey));
    return session?.token && session.expiresAt > Date.now() ? session : null;
  } catch (_) { return null; }
}

function slugify(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 72) || `item-${Date.now()}`;
}

function localToday() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone:'Europe/Madrid', year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(new Date());
  const value = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${value.year}-${value.month}-${value.day}`;
}

function concertCalendarDate(concert) {
  const day = concert.day || new Date(Number(concert.year), Number(concert.month), 0).getDate();
  return `${concert.year}-${String(concert.month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
}

const rehearsalEventTypes = new Set(['rehearsal','extra','general']);
function eventDateValue(event) {
  if (!event?.date) return Number.MAX_SAFE_INTEGER;
  const time = String(event.time || '23:59').match(/^\d{1,2}:\d{2}/)?.[0] || '23:59';
  const value = Date.parse(`${event.date}T${time}:00`);
  return Number.isFinite(value) ? value : Number.MAX_SAFE_INTEGER;
}
function orderedEditableEvents(events = []) {
  const today = localToday();
  return [...events]
    .filter((event) => !(rehearsalEventTypes.has(event.type) && event.date && event.date < today))
    .sort((a, b) => eventDateValue(a) - eventDateValue(b));
}
function eventFromEditorRow(row) {
  return {
    id:row.dataset.id || `event-${Date.now()}`,
    type:row.querySelector('[name="type"]').value,
    name:row.querySelector('[name="name"]').value.trim(),
    date:row.querySelector('[name="date"]').value,
    time:row.querySelector('[name="time"]').value,
    location:row.querySelector('[name="location"]').value.trim()
  };
}
function sortEventEditorRows(list) {
  const rows = [...list.querySelectorAll('.editor-event-row')];
  rows.sort((a, b) => eventDateValue(eventFromEditorRow(a)) - eventDateValue(eventFromEditorRow(b)));
  rows.forEach((row) => list.append(row));
}

const eventTypeKeys = ['rehearsal','extra','general','concert','recording','other'];
function eventTypeLabel(type, language = portalLanguage) {
  const source = editorCopies[language] || editorCopies.es;
  const fixed = {
    es:{ rehearsal:'Ensayo', extra:'Ensayo Extra', general:'Ensayo General', concert:'Concierto', recording:'Grabación', other:'Otro' },
    ca:{ rehearsal:'Assaig', extra:'Assaig Extra', general:'Assaig General', concert:'Concert', recording:'Gravació', other:'Altres' },
    en:{ rehearsal:'Rehearsal', extra:'Extra Rehearsal', general:'Dress Rehearsal', concert:'Show', recording:'Recording', other:'Other' },
    fr:{ rehearsal:'Répétition', extra:'Répétition supplémentaire', general:'Répétition générale', concert:'Concert', recording:'Enregistrement', other:'Autre' },
    it:{ rehearsal:'Prova', extra:'Prova extra', general:'Prova generale', concert:'Concerto', recording:'Registrazione', other:'Altro' }
  };
  return fixed[language]?.[type] || fixed.es[type] || source[type] || source.other;
}
function isCanonicalEventName(name) {
  return eventTypeKeys.some((type) => ['es','ca','en','fr','it'].some((language) => eventTypeLabel(type, language) === name));
}

function renderSetlist(songs, numbered = true) {
  const setlist = document.querySelector('.setlist');
  if (!setlist) return;
  setlist.replaceChildren();
  setlist.classList.toggle('setlist-unnumbered', !numbered);
  songs.forEach((song, index) => {
    const row = document.createElement('div');
    row.className = 'song-row';
    const number = document.createElement('span');
    number.className = 'song-number';
    number.textContent = numbered ? String(index + 1).padStart(2, '0') : '';
    const title = document.createElement('strong');
    title.textContent = song.title;
    const materials = document.createElement('div');
    materials.className = 'material-tags';
    materials.dataset.scoreSong = song.id;
    row.append(number, title, materials);
    setlist.append(row);
  });
  decorateScoreSongs();
}

function renderEvents(events) {
  const list = document.querySelector('.event-list');
  if (!list) return;
  list.replaceChildren();
  const today = localToday();
  const locale = document.documentElement.lang || 'es';
  events.filter((event) => event.date >= today).sort((a, b) => `${a.date}T${a.time || '23:59'}`.localeCompare(`${b.date}T${b.time || '23:59'}`)).forEach((event) => {
    const item = document.createElement('div');
    item.className = `event-item${event.type === 'general' ? ' highlight' : ''}${event.type === 'concert' ? ' concert' : ''}${event.date === today ? ' is-today' : ''}`;
    const date = new Date(`${event.date}T12:00:00`);
    const day = String(date.getDate()).padStart(2, '0');
    const month = new Intl.DateTimeFormat(locale, { month:'short' }).format(date).replace('.', '').toUpperCase();
    const time = document.createElement('time');
    time.dateTime = event.date;
    if (event.date === today) {
      const todayLabel = document.createElement('strong');
      todayLabel.textContent = ({ ca:'Avui', en:'Today', fr:"Aujourd’hui", it:'Oggi' })[locale.slice(0, 2)] || 'Hoy';
      const compactDate = document.createElement('small');
      compactDate.textContent = `${day} ${month}`;
      time.append(todayLabel, compactDate);
    } else {
      const dayNode = document.createElement('strong');
      dayNode.textContent = day;
      const monthNode = document.createElement('span');
      monthNode.textContent = month;
      time.append(dayNode, monthNode);
    }
    const details = document.createElement('div');
    const name = document.createElement('b');
    const translatedEvent = navyContent?.home?.translations?.[locale.slice(0,2)]?.eventTexts?.[selectedEnsemble]?.[event.id];
    name.textContent = translatedEvent?.name || (event.name && !isCanonicalEventName(event.name) ? event.name : eventTypeLabel(event.type, locale.slice(0, 2)));
    details.append(name);
    const meta = [event.time ? `${event.time}h` : '', translatedEvent?.location || event.location].filter(Boolean).join(' · ');
    if (meta) {
      const small = document.createElement('small');
      small.textContent = meta;
      details.append(small);
    }
    item.append(time, details);
    list.append(item);
  });
}

function renderLinks(links) {
  const list = document.querySelector('.useful-links-list');
  if (!list) return;
  list.replaceChildren();
  links.forEach((link) => {
    const anchor = document.createElement('a');
    anchor.href = link.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener';
    const label = document.createElement('b');
    label.textContent = link.label;
    const arrow = document.createElement('i');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    anchor.append(label, arrow);
    list.append(anchor);
  });
}

const builtInConcertNames = {
  'sagrera-2026':{ es:'Fiestas de La Sagrera', ca:'Festes de La Sagrera', en:'La Sagrera Neighbourhood Festival', fr:'Fête de quartier de La Sagrera', it:'Festa di quartiere de La Sagrera' },
  'christmas-2026':{ es:'Concierto de Navidad', ca:'Concert de Nadal', en:'Christmas Concert', fr:'Concert de Noël', it:'Concerto di Natale' },
  'spring-2027':{ es:'Fiestas de la Primavera', ca:'Festes de la Primavera', en:'Spring Festival', fr:'Fête du Printemps', it:'Festa di Primavera' },
  'end-course-2027':{ es:'Concierto de Final de Curso', ca:'Concert de Final de Curs', en:'End-of-year Concert', fr:'Concert de fin d’année', it:'Concerto di fine anno' }
};

const curatedHomeTranslations = {
  ca:{
    texts:{
      heroIntro:'Som set músics joves units per les ganes de tocar en directe i portar clàssics del rock i del pop a cada escenari amb energia i personalitat.',
      soundBody:'Una barreja de clàssics del rock, grans cançons pop i aquells himnes que tothom reconeix des del primer acord. Set músics, veus compartides i un directe pensat per connectar, cantar i gaudir plegats.',
      bandBody:'Som set joves apassionats per la música, units per les ganes de tocar, aprendre i gaudir plegats sobre l’escenari. Cada veu i cada instrument formen part de The Navies amb el mateix pes.'
    },
    concerts:Object.fromEntries(Object.entries(builtInConcertNames).map(([id, names]) => [id,names.ca])),
    members:{
      vocals:{ instrument:'Veus', summary:'Tres veus per a melodies, harmonies i cors.', bio:'Aina, Candela González i Mariona Escobedo comparteixen melodies, harmonies i cors per donar força i emoció a cada cançó.' },
      bass:{ instrument:'Baix', summary:'La base greu que uneix ritme i harmonia.', bio:'Emma Tubau sosté la base greu i connecta el ritme amb l’harmonia.' },
      guitar:{ instrument:'Guitarra', summary:'Riffs, acords i el caràcter rock del grup.', bio:'Carles aporta riffs, acords i el caràcter rock del repertori.' },
      keys:{ instrument:'Teclats', summary:'Pianos, sintetitzadors i capes que amplien el so.', bio:'Pau Fermosel aporta pianos, sintetitzadors i arranjaments que amplien el so.' },
      drums:{ instrument:'Bateria', summary:'El pols que mou l’energia i manté unida la banda.', bio:'Pau Escobedo marca el pols, mou l’energia i manté unida la banda des de la bateria.' }
    }
  },
  en:{
    texts:{
      heroIntro:'We are seven young musicians brought together by a love of playing live and bringing rock and pop classics to every stage with energy and personality.',
      soundBody:'A mix of rock classics, great pop songs and the anthems everyone recognises from the very first chord. Seven musicians, shared vocals and a live show made for connecting, singing and enjoying together.',
      bandBody:'We are seven young musicians brought together by a passion for music and a desire to play, learn and enjoy the stage together. Every voice and every instrument has an equal place in The Navies.'
    },
    concerts:Object.fromEntries(Object.entries(builtInConcertNames).map(([id, names]) => [id,names.en])),
    members:{
      vocals:{ instrument:'Vocals', summary:'Three voices for melodies, harmonies and backing vocals.', bio:'Aina, Candela González and Mariona Escobedo share melodies, harmonies and backing vocals, bringing strength and emotion to every song.' },
      bass:{ instrument:'Bass', summary:'The low-end foundation linking rhythm and harmony.', bio:'Emma Tubau holds down the low end and connects rhythm with harmony.' },
      guitar:{ instrument:'Guitar', summary:'Riffs, chords and the band’s rock character.', bio:'Carles brings the riffs, chords and rock character of the repertoire.' },
      keys:{ instrument:'Keys', summary:'Pianos, synthesisers and layers that broaden the sound.', bio:'Pau Fermosel adds pianos, synthesisers and arrangements that broaden the sound.' },
      drums:{ instrument:'Drums', summary:'The pulse that drives the energy and holds the band together.', bio:'Pau Escobedo sets the pulse, drives the energy and holds the band together from behind the drums.' }
    }
  },
  fr:{
    texts:{
      heroIntro:'Nous sommes sept jeunes musiciens réunis par l’envie de jouer en concert et de porter les classiques du rock et de la pop sur scène avec énergie et personnalité.',
      soundBody:'Un mélange de classiques du rock, de grands titres pop et de ces hymnes que tout le monde reconnaît dès le premier accord. Sept musiciens, des voix partagées et un concert conçu pour créer du lien, chanter et profiter ensemble.',
      bandBody:'Nous sommes sept jeunes passionnés de musique, réunis par l’envie de jouer, d’apprendre et de partager la scène. Chaque voix et chaque instrument occupent la même place au sein de The Navies.'
    },
    concerts:Object.fromEntries(Object.entries(builtInConcertNames).map(([id, names]) => [id,names.fr])),
    members:{
      vocals:{ instrument:'Voix', summary:'Trois voix pour les mélodies, les harmonies et les chœurs.', bio:'Aina, Candela González et Mariona Escobedo partagent mélodies, harmonies et chœurs pour donner force et émotion à chaque morceau.' },
      bass:{ instrument:'Basse', summary:'La fondation grave qui relie rythme et harmonie.', bio:'Emma Tubau soutient les graves et relie le rythme à l’harmonie.' },
      guitar:{ instrument:'Guitare', summary:'Des riffs, des accords et le caractère rock du groupe.', bio:'Carles apporte les riffs, les accords et le caractère rock du répertoire.' },
      keys:{ instrument:'Claviers', summary:'Pianos, synthétiseurs et textures qui enrichissent le son.', bio:'Pau Fermosel ajoute pianos, synthétiseurs et arrangements pour enrichir le son.' },
      drums:{ instrument:'Batterie', summary:'Le pouls qui porte l’énergie et maintient le groupe uni.', bio:'Pau Escobedo donne le rythme, porte l’énergie et maintient le groupe uni depuis la batterie.' }
    }
  },
  it:{
    texts:{
      heroIntro:'Siamo sette giovani musicisti uniti dalla voglia di suonare dal vivo e portare i classici del rock e del pop su ogni palco con energia e personalità.',
      soundBody:'Un mix di classici del rock, grandi canzoni pop e inni che tutti riconoscono fin dal primo accordo. Sette musicisti, voci condivise e uno spettacolo dal vivo pensato per coinvolgere, cantare e divertirsi insieme.',
      bandBody:'Siamo sette giovani appassionati di musica, uniti dalla voglia di suonare, imparare e divertirci insieme sul palco. Ogni voce e ogni strumento hanno lo stesso valore nei The Navies.'
    },
    concerts:Object.fromEntries(Object.entries(builtInConcertNames).map(([id, names]) => [id,names.it])),
    members:{
      vocals:{ instrument:'Voci', summary:'Tre voci per melodie, armonie e cori.', bio:'Aina, Candela González e Mariona Escobedo condividono melodie, armonie e cori per dare forza ed emozione a ogni canzone.' },
      bass:{ instrument:'Basso', summary:'La base grave che unisce ritmo e armonia.', bio:'Emma Tubau sostiene le frequenze basse e collega il ritmo all’armonia.' },
      guitar:{ instrument:'Chitarra', summary:'Riff, accordi e il carattere rock del gruppo.', bio:'Carles porta riff, accordi e il carattere rock del repertorio.' },
      keys:{ instrument:'Tastiere', summary:'Pianoforti, sintetizzatori e trame che ampliano il suono.', bio:'Pau Fermosel aggiunge pianoforti, sintetizzatori e arrangiamenti che ampliano il suono.' },
      drums:{ instrument:'Batteria', summary:'Il battito che muove l’energia e tiene unita la band.', bio:'Pau Escobedo segna il ritmo, muove l’energia e tiene unita la band dalla batteria.' }
    }
  }
};

function mergeHomeTranslations(stored = {}) {
  const clean = (value) => {
    if (typeof value === 'string') return /NAVIES[\s_* -]*FIELD|__NAV/i.test(value) ? undefined : value;
    if (!value || typeof value !== 'object') return value;
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clean(item)]).filter(([, item]) => item !== undefined));
  };
  stored = clean(stored);
  return Object.fromEntries(Object.keys(curatedHomeTranslations).map((language) => {
    const base = curatedHomeTranslations[language];
    const saved = stored[language] || {};
    return [language, {
      ...saved,
      texts:{ ...base.texts, ...(saved.texts || {}) },
      concerts:{ ...base.concerts, ...(saved.concerts || {}) },
      locations:{ ...(saved.locations || {}) },
      members:Object.fromEntries(Object.keys(base.members).map((id) => [id, { ...base.members[id], ...(saved.members?.[id] || {}) }]))
    }];
  }));
}

function concertName(concert) {
  const language = (document.documentElement.lang || 'es').slice(0, 2);
  const translated = window.naviesHomeTranslations?.[language]?.concerts?.[concert.id];
  if (translated) return translated;
  const defaults = builtInConcertNames[concert.id];
  return defaults && concert.name === defaults.es ? (defaults[language] || defaults.es) : concert.name;
}

const countdownEditorCopy = ({
  es:['Música de la cuenta atrás','Aleatoria · The Navies','Aleatoria · Naviesdad','Concierto de la cuenta atrás','Nombre','Fecha','Hora','Lugar','Descripción de bienvenida'],
  ca:['Música del compte enrere','Aleatòria · The Navies','Aleatòria · Naviesdad','Concert del compte enrere','Nom','Data','Hora','Lloc','Descripció de benvinguda'],
  en:['Countdown music','Shuffle · The Navies','Shuffle · Naviesdad','Countdown concert','Name','Date','Time','Venue','Welcome description'],
  fr:['Musique du compte à rebours','Aléatoire · The Navies','Aléatoire · Naviesdad','Concert du compte à rebours','Nom','Date','Heure','Lieu','Texte de bienvenue'],
  it:['Musica del conto alla rovescia','Casuale · The Navies','Casuale · Naviesdad','Concerto del conto alla rovescia','Nome','Data','Ora','Luogo','Descrizione di benvenuto']
})[portalLanguage];

const secondConcertTimeLabel = ({
  es:'Segunda hora (opcional)', ca:'Segona hora (opcional)', en:'Second time (optional)',
  fr:'Deuxième horaire (facultatif)', it:'Secondo orario (facoltativo)'
})[portalLanguage];
const concertHours = concert => [concert.time, concert.secondTime].filter(Boolean).map(time => `${time}h`).join(' / ');

function countdownEventFromHome(home) {
  const featured = home.concerts?.find(concert => concert.day && concert.time);
  if (home.settings?.countdownEvent) return home.settings.countdownEvent;
  return featured ? {
    name:featured.name,
    date:`${featured.year}-${featured.month}-${featured.day.padStart(2, '0')}`,
    time:featured.time, secondTime:featured.secondTime || '', location:featured.location
  } : null;
}

function readCountdownEventFields() {
  const read = name => contentEditor.querySelector(`[name="countdown${name}"]`).value.trim();
  return { name:read('Name'), date:read('Date'), time:read('Time'), secondTime:read('SecondTime'), location:read('Venue') };
}

function renderHomeContent(home) {
  if (!home) return;
  try { localStorage.setItem('navies-site-settings', JSON.stringify(home.settings || {})); } catch (_) {}
  if (home.settings?.defaultSeason && !window.__naviesLanguageSeason && !window.naviesSeasonChosen) window.naviesSetSeason?.(home.settings.defaultSeason, false);
  window.naviesConfigureSiteMusic?.(home.settings);
  window.naviesApplyGeneralSettings?.(home.settings);
  const language = (document.documentElement.lang || 'es').slice(0, 2);
  window.naviesHomeTranslations = home.translations || {};
  window.naviesCountdownWelcomeText = home.texts?.countdownWelcome || '';
  renderCountdownWelcomeText();
  const countdownEvent = countdownEventFromHome(home);
  if (countdownEvent) {
    const featured = home.concerts?.find(concert => concert.day && concert.time);
    const translated = home.settings?.countdownEvent ? home.translations
      : Object.fromEntries(Object.entries(home.translations || {}).map(([code, value]) => [code, { texts:{
        countdownTitle:value.concerts?.[featured?.id], countdownVenue:value.locations?.[featured?.id]
      } }]));
    applyCountdownEvent(countdownEvent, translated);
  }
  const localised = language === 'es' ? null : home.translations?.[language];
  {
    const localTexts = localised?.texts || home.texts;
    const textTargets = { heroIntro:'.hero-intro', soundBody:'#sonido .sound-copy [data-i18n="soundBody"]', bandBody:'#banda .about-copy [data-i18n="bandBody"]' };
    Object.entries(textTargets).forEach(([key, selector]) => {
      const target = document.querySelector(selector);
      if (target && localTexts?.[key]) target.textContent = localTexts[key];
    });
    home.members.forEach((member) => {
      const translatedMember = localised?.members?.[member.id] || {};
      const card = document.querySelector(`[data-member="${member.id}"]`);
      if (!card) return;
      const instrument = card.querySelector('.instrument-word');
      const title = card.querySelector('h3');
      const summary = card.querySelector('p');
      if (instrument) instrument.textContent = translatedMember.instrument || member.instrument;
      if (title) title.textContent = member.title;
      if (summary) summary.textContent = translatedMember.summary || member.summary;
    });
    window.naviesEditableMemberBios = Object.fromEntries(home.members.map((member) => [member.id, localised?.members?.[member.id]?.bio || member.bio]));
    window.naviesEditableMemberTitles = Object.fromEntries(home.members.map((member) => [member.id, member.dialogTitle]));
    window.naviesEditableMemberSocials = Object.fromEntries(home.members.map((member) => [member.id, [
      { label:member.socialLabel, url:member.socialUrl },
      { label:member.socialLabel2, url:member.socialUrl2 },
      { label:member.socialLabel3, url:member.socialUrl3 }
    ].filter((social) => social.url)]));
    if (language === 'es' || localised?.live) {
      const liveTitle = document.querySelector('.tv-coming-soon h1');
      const liveDescription = document.querySelector('.tv-coming-soon > p[data-i18n="tvSoonCopy"]');
      if (liveTitle) {
        const title = (localised?.live?.title || home.live.title).trim();
        const description = (localised?.live?.description || home.live.description).trim();
        if (title && title !== description) {
          if (title === 'Estamos afinando la pantalla.') liveTitle.innerHTML = 'Estamos afinando<br><em>la pantalla.</em>';
          else liveTitle.textContent = title;
        }
      }
      if (liveDescription) liveDescription.textContent = localised?.live?.description || home.live.description;
    }
  }
  const socials = document.querySelector('.socials');
  if (socials && Array.isArray(home.socials)) {
    socials.replaceChildren(...home.socials.map((social) => {
      const link = document.createElement('a');
      link.href = social.url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = `${social.label} ↗`;
      return link;
    }));
  }
  const today = localToday();
  const concerts = (home.concerts || [])
    .filter(concert => concertCalendarDate(concert) >= today)
    .sort((first, second) => concertCalendarDate(first).localeCompare(concertCalendarDate(second)));
  const featured = concerts[0];
  const featuredShow = document.querySelector('.featured-show');
  if (featuredShow) featuredShow.hidden = !featured;
  if (featured && featuredShow) {
    featuredShow.querySelector('.date-block strong').textContent = featured.day || '—';
    featuredShow.querySelector('.date-block span').innerHTML = `${monthLabel(featured.month, language)}<br>${featured.year}`;
    featuredShow.querySelector('.show-info h3').textContent = concertName(featured);
    const meta = [concertHours(featured), localised?.locations?.[featured.id] || (language === 'ca' ? featured.location.replace(/Plaza /g, 'Plaça ') : featured.location)].filter(Boolean).join(' · ');
    featuredShow.querySelector('.show-info p').textContent = meta;
  }
  const list = document.querySelector('.show-list');
  if (list) {
    list.replaceChildren();
    if (!featured) {
      const empty = document.createElement('p');
      empty.textContent = ({
        ca:'Encara no hi ha concerts anunciats.', en:'No upcoming concerts announced yet.',
        fr:'Aucun prochain concert annoncé.', it:'Nessun prossimo concerto annunciato.'
      })[language] || 'Todavía no hay próximos conciertos anunciados.';
      list.append(empty);
    }
    concerts.slice(1).forEach((concert) => {
      const article = document.createElement('article');
      const time = document.createElement('time');
      const day = document.createElement('strong');
      day.textContent = concert.day || '—';
      const dateMeta = document.createElement('span');
      dateMeta.className = 'date-meta';
      const month = document.createElement('b');
      month.textContent = monthLabel(concert.month, language);
      const year = document.createElement('small');
      year.textContent = concert.year;
      dateMeta.append(month, year);
      time.append(day, dateMeta);
      const details = document.createElement('div');
      const title = document.createElement('h3');
      title.textContent = concertName(concert);
      details.append(title);
      const meta = [concertHours(concert), localised?.locations?.[concert.id] || (language === 'ca' ? concert.location.replace(/Plaza /g, 'Plaça ') : concert.location)].filter(Boolean).join(' · ');
      if (meta) { const paragraph = document.createElement('p'); paragraph.textContent = meta; details.append(paragraph); }
      const status = document.createElement('span');
      status.textContent = ({ ca:'Pròximament', en:'Coming soon', fr:'Prochainement', it:'Prossimamente' })[language] || 'Próximamente';
      article.append(time, details);
      if (concert.showSoon !== false) article.append(status);
      list.append(article);
    });
  }
}

function monthLabel(month, language = 'es') {
  const date = new Date(`2026-${month}-01T12:00:00`);
  return new Intl.DateTimeFormat(language, { month:'short' }).format(date).replace('.', '').toUpperCase();
}

let navyContentVersion = '';
let navyHomeVersion = '';

function renderNavyContent(content) {
  const version = JSON.stringify(content);
  if (version === navyContentVersion) return;
  navyContentVersion = version;
  navyContent = structuredClone(content);
  if (content.seasonRolloutRevision === 'naviesdad-2026') {
    try { localStorage.setItem('navies-season-default-2026', navyContent.home.settings.defaultSeason); } catch (_) {}
  } else {
    navyContent.home.settings = { ...navyContent.home.settings, defaultSeason:'christmas' };
  }
  navyContent.home.translations = mergeHomeTranslations(navyContent.home?.translations);
  navyContent.links = (navyContent.links || []).filter((link) => link.id !== 'drive');
  if (navyContent.ensembles?.['cor-band']) navyContent.ensembles['cor-band'].links = (navyContent.ensembles['cor-band'].links || []).filter((link) => link.id !== 'cor-band-drive');
  const homeVersion = JSON.stringify(navyContent.home);
  if (homeVersion !== navyHomeVersion) {
    navyHomeVersion = homeVersion;
    renderHomeContent(navyContent.home);
  }
  syncEnsembleAccess();
}

function theNaviesUpcomingEvents() {
  return navyContent?.events || [];
}

let renderedGeneralAccess;
let renderedSetlist;
let renderedCalendar;

function renderSelectedEnsemble() {
  if (!navyContent) return;
  const content = selectedEnsemble === 'the-navies' ? { songs:navyContent.songs, events:theNaviesUpcomingEvents(), numbered:true } : { ...ensembleContent[selectedEnsemble], songs:navyContent.ensembles?.[selectedEnsemble]?.songs ?? ensembleContent[selectedEnsemble].songs, events:navyContent.ensembles?.[selectedEnsemble]?.events || ensembleContent[selectedEnsemble].events };
  const mayViewGeneral = window.naviesCurrentMember?.() === 'pauescobedo';
  const setlistVersion = JSON.stringify([selectedEnsemble, content.numbered, content.songs]);
  if (setlistVersion !== renderedSetlist) {
    renderedSetlist = setlistVersion;
    renderSetlist(content.songs, content.numbered);
  } else if (renderedGeneralAccess !== mayViewGeneral) {
    decorateScoreSongs();
  }
  renderedGeneralAccess = mayViewGeneral;
  const calendarVersion = JSON.stringify([selectedEnsemble, localToday(), content.events]);
  if (calendarVersion !== renderedCalendar) {
    renderedCalendar = calendarVersion;
    renderEvents(content.events);
  }
  const firstConcert = content.events.filter(event => event.type === 'concert' && event.date)
    .sort((a,b) => eventDateValue(a) - eventDateValue(b))[0];
  const dateLabel = dashboard.querySelector('.repertoire-card .card-kicker');
  dateLabel.hidden = !firstConcert;
  if (firstConcert) {
    const [year,month,day] = firstConcert.date.split('-');
    dateLabel.textContent = Number(day) + ' ' + monthLabel(month,portalLanguage) + ' · ' + year;
  }
  const calendarIntro = dashboard.querySelector('[data-i18n="calendarCopy"]');
  if (calendarIntro) calendarIntro.hidden = selectedEnsemble === 'naviesdad';
  const links = [];
  renderLinks(links);
  const usefulLinks = document.querySelector('.calendar-useful-links');
  if (usefulLinks) usefulLinks.hidden = links.length === 0;
  if (repertoireTitle) repertoireTitle.textContent = `${editorEnsembleNames[selectedEnsemble]} — ${selectedEnsemble === 'naviesdad' ? ({ca:'Concert de Nadal 2026',en:'Christmas Concert 2026',fr:'Concert de Noël 2026',it:'Concerto di Natale 2026'}[portalLanguage] || 'Concierto de Navidad 2026') : repertoireTitle.dataset.concertTitle}`;
  document.querySelectorAll('[data-ensemble]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.ensemble === selectedEnsemble)));
}

const loadNotice = dashboard.querySelector('[data-navy-loading]');
const [loadingText, retryText] = {
  es:['Cargando contenido…','Volver a cargar el contenido'],
  ca:['Carregant contingut…','Torna a carregar el contingut'],
  en:['Loading content…','Reload content'],
  it:['Caricamento…','Ricarica il contenuto'],
  fr:['Chargement…','Recharger le contenu']
}[portalLanguage];
const calendarMonths = [10,11].map(month => new Intl.DateTimeFormat(portalLanguage, {month:'short'})
  .format(new Date(2026,month,1)).replace(/\./g,'').toLocaleUpperCase(portalLanguage));
dashboard.querySelector('.calendar-card .card-kicker').textContent = calendarMonths.join(' — ') + ' · 2026';
let contentRequest;
let lastNavyFetchAt = 0;
const navyRefreshInterval = 60000;
function loadNavyContent({ silent = false } = {}) {
  if (contentRequest) return contentRequest;
  lastNavyFetchAt = Date.now();
  const versionAtStart = navyContentVersion;
  if (!silent) loadNotice.textContent = loadingText;
  contentRequest = (async () => {
    try {
      if (!portalApiUrl) throw new Error();
      const response = await fetch(`${portalApiUrl}/content?updated=${Date.now()}`, {cache:'no-store',headers:{Accept:'application/json'},signal:AbortSignal.timeout(12000)});
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (!result.content) throw new Error();
      if (navyContentVersion === versionAtStart) renderNavyContent(result.content);
      loadNotice.hidden = true;
    } catch {
      if (silent) return;
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = retryText;
      retry.onclick = () => loadNavyContent();
      loadNotice.replaceChildren(retry);
      loadNotice.hidden = false;
    }
  })().finally(() => { contentRequest = null; });
  return contentRequest;
}

function decorateScoreSongs() {
  const materialCopies = {
    es:{ lyrics:'Letra', chords:'Acordes', chordsAm:'Acordes Am', chordsC:'Acordes C', keyboard:'Teclado', bass:'Bajo', standard:'Estándar', violin:'Violín', viola:'Viola', general:'General' },
    ca:{ lyrics:'Lletra', chords:'Acords', chordsAm:'Acords Am', chordsC:'Acords C', keyboard:'Teclat', bass:'Baix', standard:'Estàndard', violin:'Violí', viola:'Viola', general:'General' },
    en:{ lyrics:'Lyrics', chords:'Chords', chordsAm:'Chords Am', chordsC:'Chords C', keyboard:'Keys', bass:'Bass', standard:'Standard', violin:'Violin', viola:'Viola', general:'General' },
    fr:{ lyrics:'Paroles', chords:'Accords', chordsAm:'Accords Am', chordsC:'Accords C', keyboard:'Clavier', bass:'Basse', standard:'Standard', violin:'Violon', viola:'Alto', general:'Général' },
    it:{ lyrics:'Testo', chords:'Accordi', chordsAm:'Accordi Am', chordsC:'Accordi C', keyboard:'Tastiere', bass:'Basso', standard:'Standard', violin:'Violino', viola:'Viola', general:'Generale' }
  };
  const labels = materialCopies[portalLanguage] || materialCopies.es;
  document.querySelectorAll('[data-score-song]').forEach((container) => {
    container.replaceChildren();
    const song = container.dataset.scoreSong;
    const songTitle = container.closest('.song-row').querySelector('strong').textContent;
    [...(scoreLibrary[song] || [])].sort(([firstKey], [secondKey]) => Number(secondKey === 'general') - Number(firstKey === 'general')).forEach(([labelKey, filename]) => {
      if (['general','chordsAm','chordsC'].includes(labelKey) && window.naviesCurrentMember?.() !== 'pauescobedo') return;
      const label = labels[labelKey] || labelKey;
      const source = `${scoreRoot}/${auxiliarySongIds.has(song) ? song : `the-navies/${song}`}/${filename}`;
      const item = document.createElement('span');
      item.className = 'score-file';
      const link = document.createElement('a');
      link.className = 'score-open';
      link.href = source;
      link.target = '_blank';
      link.rel = 'noopener';
      link.setAttribute('aria-label', `Abrir ${songTitle} · ${label}`);
      link.textContent = label;
      item.append(link);
      container.append(item);
    });
    if (!Object.hasOwn(scoreLibrary, song) || song.startsWith('conjunt-de-cordes/')) return;
    const audioId = song.includes('/') ? song : `the-navies/${song}`;
    const audioRevision = audioId === 'naviesdad/have-you-ever-seen-the-snow' ? '?v=20261130-429' : '';
    const audioSource = `${audioRoot}/${audioId}.mp3${audioRevision}`;
    const divider = document.createElement('span');
    divider.className = 'audio-divider';
    divider.setAttribute('aria-hidden', 'true');
    container.append(divider);
    const audioButton = document.createElement('button');
    audioButton.className = 'audio-open';
    audioButton.type = 'button';
    audioButton.dataset.audioSong = song;
    audioButton.dataset.audioSrc = audioSource;
    audioButton.dataset.audioTitle = songTitle;
    audioButton.dataset.practicePitchWarning = String(['sweet-caroline','the-final-countdown','the-final-countdown-reprise'].includes(song));
    audioButton.setAttribute('aria-label', `Escuchar ${songTitle}`);
    audioButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7.4v9.2L17 12 9 7.4Z"></path></svg>';
    container.append(audioButton);
  });
}
decorateScoreSongs();

const ensembleSwitcher = document.createElement('div');
ensembleSwitcher.className = 'ensemble-switcher';
ensembleSwitcher.hidden = true;
ensembleSwitcher.setAttribute('aria-label', ({ es:'Seleccionar formación', ca:'Seleccionar formació', en:'Select ensemble', fr:'Sélectionner la formation', it:'Seleziona formazione' })[portalLanguage] || 'Seleccionar formación');
ensembleSwitcher.innerHTML = `<button type="button" data-ensemble="the-navies" aria-pressed="false">The Navies</button><button type="button" data-ensemble="cor-band" aria-pressed="false">Cor-Band</button><button type="button" data-ensemble="strings" aria-pressed="false">${ensembleCopy.strings}</button>`;
const dashboardTools = document.createElement('div');
dashboardTools.className = 'dashboard-tools';
const musycLaunch = document.createElement('button');
musycLaunch.className = 'musyc-launch';
musycLaunch.type = 'button';
musycLaunch.setAttribute('aria-label', 'Musync');
musycLaunch.title = 'Musync';
musycLaunch.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="3"/><path d="M16 5a11 11 0 0 1 11 11M16 27A11 11 0 0 1 5 16"/></svg>';
dashboardTools.append(ensembleSwitcher);
dashboardBar?.append(dashboardTools);
const naviesdadOption = document.createElement('button');
naviesdadOption.type = 'button'; naviesdadOption.dataset.ensemble = 'naviesdad'; naviesdadOption.textContent = 'Naviesdad';
ensembleSwitcher.prepend(naviesdadOption);
ensembleSwitcher.addEventListener('click', (event) => {
  const button = event.target.closest('[data-ensemble]');
  if (!button || button.dataset.ensemble === selectedEnsemble) return;
  selectedEnsemble = button.dataset.ensemble;
  const member = window.naviesCurrentMember?.();
  if (member) {
    try { localStorage.setItem(`navies-last-ensemble:${member}`, selectedEnsemble); } catch (_) {}
  }
  const grid = dashboard.querySelector('.dashboard-grid');
  grid.classList.add('ensemble-changing');
  window.setTimeout(() => {
    renderSelectedEnsemble();
    grid.classList.remove('ensemble-changing');
    grid.classList.add('ensemble-entering');
    window.setTimeout(() => grid.classList.remove('ensemble-entering'), 420);
  }, 160);
});

function syncEnsembleAccess() {
  const member = window.naviesCurrentMember?.();
  const access = member ? (window.naviesMemberAccess?.() || []) : [];
  const buttons = [...ensembleSwitcher.querySelectorAll('[data-ensemble]')];
  buttons.forEach((button) => { button.hidden = !access.includes(button.dataset.ensemble); });
  const available = buttons.filter((button) => !button.hidden);

  const grid = dashboard.querySelector('.dashboard-grid');
  if (!available.length || !navyContent) {
    ensembleSwitcher.hidden = true;
    grid.hidden = true;
    delete grid.dataset.navyReady;
    return;
  }
  if (member !== ensembleMember || !access.includes(selectedEnsemble)) {
    ensembleMember = member;
    selectedEnsemble = savedNavyEnsemble(member, access) || available[0].dataset.ensemble;
  }
  renderSelectedEnsemble();
  grid.dataset.navyReady = 'true';
  grid.hidden = false;
  ensembleSwitcher.hidden = available.length <= 1;
}

const audioDialog = document.querySelector('#audio-dialog');
const audioPlayer = document.querySelector('#audio-player');
const audioDialogTitle = document.querySelector('#audio-dialog-title');
const audioDialogWarning = document.querySelector('#audio-dialog-warning');
const audioDialogDownload = document.querySelector('#audio-dialog-download');
const practicePitchWarning = ({
  es:'Esta es la versión original y no está en el tono con el que se tocará en el concierto. Para ensayar en el tono correcto, abre Musync y selecciona la versión de práctica.',
  ca:'Aquesta és la versió original i no està en el to amb què es tocarà al concert. Per assajar en el to correcte, obre Musync i selecciona la versió de pràctica.',
  en:'This is the original version and it is not in the key that will be used at the concert. To rehearse in the correct key, open Musync and select the practice version.',
  fr:'Il s’agit de la version originale, qui n’est pas dans la tonalité utilisée au concert. Pour répéter dans la bonne tonalité, ouvre Musync et sélectionne la version de répétition.',
  it:'Questa è la versione originale e non è nella tonalità che verrà usata al concerto. Per provare nella tonalità corretta, apri Musync e seleziona la versione di prova.'
})[portalLanguage] || 'Esta es la versión original y no está en el tono con el que se tocará en el concierto. Para ensayar en el tono correcto, abre Musync y selecciona la versión de práctica.';
const navyAudioNotes = ({
  es:{ transitions:'Las transiciones entre secciones de este audio serán diferentes en el concierto.', lyrics:'La letra de este audio es distinta de la que cantaremos en el concierto.', chapters:'Secciones de la canción' },
  ca:{ transitions:'Les transicions entre seccions d’aquest àudio seran diferents al concert.', lyrics:'La lletra d’aquest àudio és diferent de la que cantarem al concert.', chapters:'Seccions de la cançó' },
  en:{ transitions:'The transitions between sections in this recording will be different at the concert.', lyrics:'The lyrics in this recording differ from those we will sing at the concert.', chapters:'Song sections' },
  fr:{ transitions:'Les transitions entre les sections de cet enregistrement seront différentes au concert.', lyrics:'Les paroles de cet enregistrement diffèrent de celles que nous chanterons au concert.', chapters:'Sections de la chanson' },
  it:{ transitions:'Le transizioni fra le sezioni di questo audio saranno diverse al concerto.', lyrics:'Il testo di questo audio è diverso da quello che canteremo al concerto.', chapters:'Sezioni del brano' }
})[portalLanguage];
const audioChapterBar = document.createElement('div');
audioChapterBar.className = 'audio-dialog-chapters';
audioChapterBar.setAttribute('role', 'group');
audioChapterBar.setAttribute('aria-labelledby', 'navy-audio-chapter-heading');
const audioChapterHeading = document.createElement('p');
audioChapterHeading.id = 'navy-audio-chapter-heading';
audioChapterHeading.textContent = navyAudioNotes.chapters;
audioChapterBar.hidden = true;
audioPlayer.after(audioChapterBar);
const { play:playNavyAudioChapter, cancel:cancelNavyChapterFade } = createNavyChapterPlayer(audioPlayer);

function renderNavyAudioChapters(chapters = []) {
  audioChapterBar.hidden = !chapters.length;
  audioChapterBar.replaceChildren(audioChapterHeading, ...chapters.map(([name, seconds]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.addEventListener('click', () => playNavyAudioChapter(seconds));
    return button;
  }));
}

let navyAudioYieldingToSiteMusic = false;
audioPlayer.addEventListener('play', () => window.naviesPauseSiteMusicForNavyAudio?.());
audioPlayer.addEventListener('pause', () => {
  if (!navyAudioYieldingToSiteMusic) window.naviesResumeSiteMusicAfterNavyAudio?.();
});
audioPlayer.addEventListener('ended', () => window.naviesResumeSiteMusicAfterNavyAudio?.());
window.naviesStopNavyAudioForSiteMusic = () => {
  if (audioPlayer.paused) return false;
  navyAudioYieldingToSiteMusic = true;
  audioPlayer.pause();
  window.setTimeout(() => { navyAudioYieldingToSiteMusic = false; }, 0);
  return true;
};
document.addEventListener('click', (event) => {
  const button = event.target.closest('.audio-open');
  if (!button) return;
  cancelNavyChapterFade();
  const song = button.dataset.audioSong;
  const chapters = navyAudioChapters[song];
  const note = chapters ? navyAudioNotes.transitions
    : ['have-you-ever-seen-the-rain','naviesdad/have-you-ever-seen-the-snow'].includes(song) ? navyAudioNotes.lyrics
    : button.dataset.practicePitchWarning === 'true' ? practicePitchWarning : '';
  audioDialogTitle.textContent = button.dataset.audioTitle;
  audioDialogWarning.textContent = note;
  audioDialogWarning.hidden = !note;
  renderNavyAudioChapters(chapters);
  audioPlayer.src = button.dataset.audioSrc;
  audioDialogDownload.href = button.dataset.audioSrc;
  audioDialogDownload.setAttribute('download', '');
  audioDialog.showModal();
});
function closeAudioDialog() {
  cancelNavyChapterFade();
  navyAudioYieldingToSiteMusic = false;
  audioPlayer.pause();
  window.naviesResumeSiteMusicAfterNavyAudio?.();
  audioPlayer.removeAttribute('src');
  audioPlayer.load();
  audioDialog.close();
}
audioPlayer.addEventListener('error', cancelNavyChapterFade);
audioDialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeAudioDialog();
});
document.querySelector('.audio-dialog-close').addEventListener('click', closeAudioDialog);
audioDialog.addEventListener('click', (event) => { if (event.target === audioDialog) closeAudioDialog(); });

if (false) { // Musync original conservado como referencia; la interfaz activa vive en musync.js.
const musycCopy = ({
  es:{ library:'Tu biblioteca', album:'Álbum de The Navies', back:'Volver a Espacio Navy', play:'Reproducir', pause:'Pausar', previous:'Anterior', next:'Siguiente', volume:'Volumen', search:'Buscar canciones y listas', favorites:'Favoritos', playlists:'Listas', queue:'Cola', create:'Nueva lista', renamePlaylist:'Renombrar lista', playlistName:'Nombre de la lista', save:'Guardar', cancel:'Cancelar', addFavorite:'Añadir a favoritos', removeFavorite:'Quitar de favoritos', addQueue:'Añadir a la cola', addPlaylist:'Añadir a una lista', removePlaylist:'Quitar de la lista', deletePlaylist:'Eliminar lista', empty:'Todavía no hay canciones aquí.' },
  ca:{ library:'La teva biblioteca', album:'Àlbum de The Navies', back:'Tornar a Espai Navy', play:'Reproduir', pause:'Pausa', previous:'Anterior', next:'Següent', volume:'Volum', search:'Cercar cançons i llistes', favorites:'Preferides', playlists:'Llistes', queue:'Cua', create:'Nova llista', renamePlaylist:'Canviar el nom', playlistName:'Nom de la llista', save:'Desar', cancel:'Cancel·lar', addFavorite:'Afegir a preferides', removeFavorite:'Treure de preferides', addQueue:'Afegir a la cua', addPlaylist:'Afegir a una llista', removePlaylist:'Treure de la llista', deletePlaylist:'Eliminar llista', empty:'Encara no hi ha cançons aquí.' },
  en:{ library:'Your library', album:'The Navies album', back:'Back to Navy Space', play:'Play', pause:'Pause', previous:'Previous', next:'Next', volume:'Volume', search:'Search songs and playlists', favorites:'Favorites', playlists:'Playlists', queue:'Queue', create:'New playlist', renamePlaylist:'Rename playlist', playlistName:'Playlist name', save:'Save', cancel:'Cancel', addFavorite:'Add to favorites', removeFavorite:'Remove from favorites', addQueue:'Add to queue', addPlaylist:'Add to playlist', removePlaylist:'Remove from playlist', deletePlaylist:'Delete playlist', empty:'There are no songs here yet.' },
  fr:{ library:'Votre bibliothèque', album:'Album de The Navies', back:'Retour à l’Espace Navy', play:'Lecture', pause:'Pause', previous:'Précédent', next:'Suivant', volume:'Volume', search:'Rechercher chansons et playlists', favorites:'Favoris', playlists:'Playlists', queue:'File', create:'Nouvelle playlist', renamePlaylist:'Renommer la playlist', playlistName:'Nom de la playlist', save:'Enregistrer', cancel:'Annuler', addFavorite:'Ajouter aux favoris', removeFavorite:'Retirer des favoris', addQueue:'Ajouter à la file', addPlaylist:'Ajouter à une playlist', removePlaylist:'Retirer de la playlist', deletePlaylist:'Supprimer la playlist', empty:'Il n’y a pas encore de chansons ici.' },
  it:{ library:'La tua libreria', album:'Album dei The Navies', back:'Torna a Spazio Navy', play:'Riproduci', pause:'Pausa', previous:'Precedente', next:'Successivo', volume:'Volume', search:'Cerca brani e playlist', favorites:'Preferiti', playlists:'Playlist', queue:'Coda', create:'Nuova playlist', renamePlaylist:'Rinomina playlist', playlistName:'Nome della playlist', save:'Salva', cancel:'Annulla', addFavorite:'Aggiungi ai preferiti', removeFavorite:'Rimuovi dai preferiti', addQueue:'Aggiungi alla coda', addPlaylist:'Aggiungi a una playlist', removePlaylist:'Rimuovi dalla playlist', deletePlaylist:'Elimina playlist', empty:'Non ci sono ancora brani qui.' }
})[portalLanguage] || null;
const musycTracks = [
  { file:'shake-it-off', artist:'Taylor Swift', title:'Shake It Off', duration:219.246, buffered:true },
  { file:'baby-one-more-time', artist:'Britney Spears', title:'…Baby One More Time', duration:211.096, buffered:true },
  { file:'sweet-caroline', artist:'Neil Diamond', title:'Sweet Caroline', duration:203.64, buffered:true },
  { file:'dont-look-back-in-anger', artist:'Oasis', title:"Don’t Look Back in Anger", duration:289.62, buffered:true },
  { file:'the-final-countdown', artist:'Europe', title:'The Final Countdown', duration:311.304, buffered:true },
  { file:'have-you-ever-seen-the-rain', artist:'Creedence Clearwater Revival', title:'Have You Ever Seen the Rain?', duration:157.824, buffered:true },
  { file:'the-final-countdown-reprise', artist:'Europe', title:'The Final Countdown (Reprise)', duration:94.368, buffered:true }
];
const musycPage = document.createElement('section');
musycPage.className = 'page-view subpage musyc-page';
musycPage.id = 'page-musync';
musycPage.dataset.pageView = 'musync';
musycPage.hidden = true;
musycPage.innerHTML = `
  <div class="musyc-shell">
    <div class="musyc-layout">
      <article class="musyc-now reveal">
        <div class="musyc-cover"><img src="${window.__naviesForcedLanguage ? '../' : ''}assets/images/musync-cover.png?v=20261111-235" alt="The Navies"></div>
        <div class="musyc-now-copy"><h2 data-musyc-title></h2><p data-musyc-artist></p></div>
        <div class="musyc-progress"><span data-musyc-current>0:00</span><input data-musyc-progress type="range" min="0" max="1000" value="0" aria-label="Progreso"><span data-musyc-duration>0:00</span></div>
        <div class="musyc-controls">
          <button type="button" data-musyc-action="previous" aria-label="${musycCopy.previous}"><svg viewBox="0 0 24 24"><path d="m11 6-7 6 7 6V6Zm9 0-7 6 7 6V6Z"/></svg></button>
          <button class="musyc-main-control" type="button" data-musyc-action="toggle" aria-label="${musycCopy.play}"><svg class="musyc-play" viewBox="0 0 24 24"><path d="m8 5 11 7-11 7V5Z"/></svg><svg class="musyc-pause" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button>
          <button type="button" data-musyc-action="next" aria-label="${musycCopy.next}"><svg viewBox="0 0 24 24"><path d="m4 6 7 6-7 6V6Zm9 0 7 6-7 6V6Z"/></svg></button>
        </div>
        <label class="musyc-volume"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Zm12.2 1.1a3 3 0 0 1 0 3.8m2.6-6.4a6.5 6.5 0 0 1 0 9"/></svg><span class="sr-only">${musycCopy.volume}</span><input data-musyc-volume type="range" min="0" max="1" step="0.01" value="1"></label>
        <audio class="musyc-audio" data-musyc-deck="a" preload="auto" playsinline></audio>
        <audio class="musyc-audio" data-musyc-deck="b" preload="auto" playsinline></audio>
      </article>
      <section class="musyc-library musyc-album reveal"><div class="musyc-library-head"><p class="eyebrow light"><span></span>THE NAVIES</p><h2>${musycCopy.album}</h2></div><div class="musyc-track-list"></div></section>
      <aside class="musyc-personal reveal">
        <div class="musyc-personal-head"><p class="eyebrow light"><span></span>MUSYNC</p><h2>${musycCopy.library}</h2></div>
        <label class="musyc-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></svg><input type="search" data-musyc-search placeholder="${musycCopy.search}" autocomplete="off"></label>
        <div class="musyc-library-tabs"><button type="button" data-musyc-view="lists" aria-pressed="true">♫ ${musycCopy.playlists}</button><button type="button" data-musyc-view="queue" aria-pressed="false">≡ ${musycCopy.queue}</button></div>
        <div class="musyc-personal-title"><strong>${musycCopy.playlists}</strong><button type="button" data-musyc-create aria-label="${musycCopy.create}">＋</button></div>
        <div class="musyc-playlist-list"></div>
        <div class="musyc-personal-tracks"></div>
      </aside>
    </div>
    <dialog class="musyc-playlist-dialog"><form method="dialog"><h2 data-musyc-playlist-title>${musycCopy.create}</h2><input data-musyc-playlist-name placeholder="${musycCopy.playlistName}" maxlength="36" autocomplete="off"><div><button value="cancel">${musycCopy.cancel}</button><button value="default" data-musyc-playlist-save>${musycCopy.save}</button></div></form></dialog>
    <div class="musyc-track-menu" hidden></div>
  </div>`;
document.querySelector('#page-espacio-navy')?.after(musycPage);
window.naviesRegisterPageView?.(musycPage);
const musycFooterBack = document.createElement('button');
musycFooterBack.type = 'button';
musycFooterBack.className = 'musyc-footer-back';
musycFooterBack.innerHTML = `<span>←</span>${musycCopy.back}`;
document.querySelector('footer .season-control')?.prepend(musycFooterBack);
musycFooterBack.addEventListener('click', () => window.naviesOpenRoute?.('espacio-navy'));

const musycDecks = [...musycPage.querySelectorAll('.musyc-audio')];
let musycAudio = musycDecks[0];
let musycStandbyAudio = musycDecks[1];
const musycTitle = musycPage.querySelector('[data-musyc-title]');
const musycArtist = musycPage.querySelector('[data-musyc-artist]');
const musycProgress = musycPage.querySelector('[data-musyc-progress]');
const musycCurrent = musycPage.querySelector('[data-musyc-current]');
const musycDuration = musycPage.querySelector('[data-musyc-duration]');
const musycToggle = musycPage.querySelector('[data-musyc-action="toggle"]');
const musycList = musycPage.querySelector('.musyc-track-list');
const musycPersonalTracks = musycPage.querySelector('.musyc-personal-tracks');
const musycPlaylistList = musycPage.querySelector('.musyc-playlist-list');
const musycTrackMenu = musycPage.querySelector('.musyc-track-menu');
const musycPlaylistDialog = musycPage.querySelector('.musyc-playlist-dialog');
const musycSearch = musycPage.querySelector('[data-musyc-search]');
let musycIndex = -1;
let musycChangingTrack = false;
let musycYieldingToSiteMusic = false;
const musycSource = (track) => `${window.__naviesForcedLanguage ? '../' : ''}audios/the-navies/${track.file}.mp3?v=20261111-267`;
const musycBlobSources = new Map();
const musycBlobRequests = new Map();
async function resolvedMusycSource(track) {
  if (!track.buffered) return musycSource(track);
  if (musycBlobSources.has(track.file)) return musycBlobSources.get(track.file);
  if (!musycBlobRequests.has(track.file)) {
    musycBlobRequests.set(track.file, fetch(musycSource(track), { cache:'force-cache' })
      .then((response) => {
        if (!response.ok) throw new Error(`Audio ${response.status}`);
        return response.blob();
      })
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        musycBlobSources.set(track.file, url);
        return url;
      }));
  }
  return musycBlobRequests.get(track.file);
}
async function prepareMusycDeck(deck, index) {
  const track = musycTracks[index];
  const source = await resolvedMusycSource(track);
  deck.src = source;
  deck.dataset.trackIndex = String(index);
  deck.load();
}
const musycTime = (seconds) => Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2,'0')}` : '0:00';
const musycSeekDuration = () => {
  if (Number.isFinite(musycAudio.duration) && musycAudio.duration > 0) return musycAudio.duration;
  if (musycAudio.seekable?.length) return musycAudio.seekable.end(musycAudio.seekable.length - 1);
  return musycTracks[musycIndex]?.duration || 0;
};

function paintMusycRange(input, ratio) {
  input.style.setProperty('--range-progress', `${Math.max(0, Math.min(1, ratio)) * 100}%`);
}

const musycMemberKey = () => window.naviesCurrentMember?.() || 'member';
const emptyMusycState = () => ({ favorites:[], queue:[], playlists:{}, volume:1 });
function loadMusycState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(`the-navies-musync-${musycMemberKey()}`));
    return { ...emptyMusycState(), ...(parsed || {}), playlists:{ ...(parsed?.playlists || {}) } };
  } catch (_) { return emptyMusycState(); }
}
let musycState = loadMusycState();
let musycLibraryView = 'lists';
let musycSelectedPlaylist = '__favorites__';
let musycEditingPlaylist = '';
function saveMusycState() {
  localStorage.setItem(`the-navies-musync-${musycMemberKey()}`, JSON.stringify(musycState));
}
const escapeMusycText = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[character]);
function musycTrackMarkup(track, index, compact = false) {
  return `<div class="musyc-track${compact ? ' is-compact' : ''}" data-musyc-track="${index}">
    <button class="musyc-track-number" type="button" data-musyc-play="${index}" aria-label="${musycCopy.play} ${track.title}"><span>${String(index + 1).padStart(2,'0')}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7V5Z"/></svg></button>
    <button class="musyc-track-copy" type="button" data-musyc-play="${index}"><strong>${track.title}</strong><small>${track.artist}</small></button>
    <button class="musyc-track-more" type="button" data-musyc-menu="${index}" aria-label="Más opciones"><span></span><span></span><span></span></button>
  </div>`;
}
function renderMusycAlbum() {
  const query = musycSearch.value.trim().toLocaleLowerCase();
  musycList.innerHTML = musycTracks.map((track,index) => ({track,index})).filter(({track}) => !query || `${track.title} ${track.artist}`.toLocaleLowerCase().includes(query)).map(({track,index}) => musycTrackMarkup(track,index)).join('');
}
function syncMusycMarquees() {
  requestAnimationFrame(() => musycPage.querySelectorAll('.musyc-track-copy strong').forEach((label) => {
    label.classList.remove('is-scrolling');
    label.style.removeProperty('--musyc-track-shift');
    const host = label.parentElement;
    const overflow = Math.ceil(label.scrollWidth - host.clientWidth);
    if (overflow > 4) {
      label.style.setProperty('--musyc-track-shift', `${overflow}px`);
      label.classList.add('is-scrolling');
    }
  }));
}
function currentMusycIndexes() {
  const query = musycSearch.value.trim().toLocaleLowerCase();
  if (query) return musycTracks.map((track,index) => ({track,index})).filter(({track}) => `${track.title} ${track.artist}`.toLocaleLowerCase().includes(query)).map(({index}) => index);
  if (musycLibraryView === 'queue') return musycState.queue;
  if (musycSelectedPlaylist === '__favorites__') return musycState.favorites;
  return musycState.playlists[musycSelectedPlaylist] || [];
}
function renderMusycPersonal() {
  musycPage.querySelectorAll('[data-musyc-view]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.musycView === musycLibraryView)));
  musycPage.querySelector('.musyc-personal').classList.toggle('is-queue-view', musycLibraryView === 'queue');
  const query = musycSearch.value.trim().toLocaleLowerCase();
  const customLists = Object.keys(musycState.playlists).filter((name) => !query || name.toLocaleLowerCase().includes(query));
  const favoritesVisible = !query || musycCopy.favorites.toLocaleLowerCase().includes(query);
  musycPlaylistList.innerHTML = `${favoritesVisible ? `<div class="musyc-playlist-row is-fixed"><button type="button" data-musyc-playlist="__favorites__" class="${musycLibraryView === 'lists' && musycSelectedPlaylist === '__favorites__' ? 'is-active' : ''}"><span>♥</span><strong>${musycCopy.favorites}</strong><small>${musycState.favorites.length}</small></button></div>` : ''}${customLists.map((name) => `<div class="musyc-playlist-row"><button type="button" data-musyc-playlist="${encodeURIComponent(name)}" class="${musycLibraryView === 'lists' && musycSelectedPlaylist === name ? 'is-active' : ''}"><span>♫</span><strong>${escapeMusycText(name)}</strong><small>${musycState.playlists[name].length}</small></button><button class="musyc-playlist-more" type="button" data-musyc-playlist-menu="${encodeURIComponent(name)}" aria-label="${musycCopy.renamePlaylist}"><span></span><span></span><span></span></button></div>`).join('')}`;
  const indexes = currentMusycIndexes();
  musycPersonalTracks.innerHTML = indexes.length ? indexes.map((index) => musycTrackMarkup(musycTracks[index],index,true)).join('') : `<p class="musyc-empty">${musycCopy.empty}</p>`;
  syncMusycMarquees();
}
function renderMusycCollections() { renderMusycAlbum(); renderMusycPersonal(); syncMusycUI(); syncMusycMarquees(); }
renderMusycCollections();

function syncMusycUI() {
  const track = musycTracks[musycIndex];
  musycTitle.textContent = track?.title || '';
  musycArtist.textContent = track?.artist || '';
  musycPage.querySelector('.musyc-now').classList.toggle('is-empty', !track);
  if (!track) {
    musycCurrent.textContent = '0:00';
    musycDuration.textContent = '0:00';
    musycProgress.value = '0';
    paintMusycRange(musycProgress, 0);
  }
  musycPage.querySelectorAll('[data-musyc-track]').forEach((button) => button.classList.toggle('is-active', Number(button.dataset.musycTrack) === musycIndex));
  const playing = Boolean(track) && !musycAudio.paused;
  musycToggle.classList.toggle('is-playing', playing);
  musycToggle.setAttribute('aria-label', playing ? musycCopy.pause : musycCopy.play);
}

async function playMusyc(index = (musycIndex >= 0 ? musycIndex : 0)) {
  musycChangingTrack = true;
  const nextIndex = (index + musycTracks.length) % musycTracks.length;
  const outgoingAudio = musycAudio;
  const incomingAudio = musycStandbyAudio;
  if (Number(incomingAudio.dataset.trackIndex) !== nextIndex) {
    await prepareMusycDeck(incomingAudio, nextIndex);
  }
  incomingAudio.volume = Number(musycVolume?.value || 1);
  incomingAudio.currentTime = 0;
  musycIndex = nextIndex;
  musycAudio = incomingAudio;
  musycStandbyAudio = outgoingAudio;
  musycDuration.textContent = musycTime(musycTracks[musycIndex].duration);
  syncMusycUI();
  try {
    await incomingAudio.play();
    outgoingAudio.pause();
    outgoingAudio.currentTime = 0;
    const preloadIndex = (musycIndex + 1) % musycTracks.length;
    prepareMusycDeck(musycStandbyAudio, preloadIndex).catch(() => {});
  } catch (_) {
    musycAudio = outgoingAudio;
    musycStandbyAudio = incomingAudio;
  }
  musycChangingTrack = false;
  syncMusycUI();
}

musycPage.addEventListener('click', (event) => {
  const playButton = event.target.closest('[data-musyc-play]');
  if (playButton) {
    const index = Number(playButton.dataset.musycPlay);
    if (musycLibraryView === 'queue' && playButton.closest('.musyc-personal')) {
      const position = musycState.queue.indexOf(index);
      if (position >= 0) musycState.queue.splice(position,1);
      saveMusycState(); renderMusycPersonal();
    }
    return playMusyc(index);
  }
  const menuButton = event.target.closest('[data-musyc-menu]');
  if (menuButton) {
    const index = Number(menuButton.dataset.musycMenu);
    const favorite = musycState.favorites.includes(index);
    const bounds = menuButton.getBoundingClientRect();
    musycTrackMenu.innerHTML = `<button type="button" data-musyc-menu-action="favorite" data-index="${index}">${favorite ? musycCopy.removeFavorite : musycCopy.addFavorite}</button><button type="button" data-musyc-menu-action="queue" data-index="${index}">${musycCopy.addQueue}</button>${Object.keys(musycState.playlists).length ? `<span>${musycCopy.addPlaylist}</span>${Object.keys(musycState.playlists).map((name) => { const included = musycState.playlists[name].includes(index); return `<button type="button" data-musyc-menu-action="playlist" data-index="${index}" data-playlist="${encodeURIComponent(name)}">${included ? '−' : '+'} ${escapeMusycText(name)}</button>`; }).join('')}` : ''}`;
    musycTrackMenu.style.left = `${Math.min(bounds.left, window.innerWidth - 230)}px`;
    musycTrackMenu.hidden = false;
    musycTrackMenu.style.top = `${Math.max(12, Math.min(bounds.bottom + 7, window.innerHeight - musycTrackMenu.scrollHeight - 20))}px`;
    return;
  }
  const playlistMenuButton = event.target.closest('[data-musyc-playlist-menu]');
  if (playlistMenuButton) {
    const name = decodeURIComponent(playlistMenuButton.dataset.musycPlaylistMenu);
    const bounds = playlistMenuButton.getBoundingClientRect();
    musycTrackMenu.innerHTML = `<button type="button" data-musyc-menu-action="playlist-rename" data-playlist="${encodeURIComponent(name)}">${musycCopy.renamePlaylist}</button><button type="button" data-musyc-menu-action="playlist-delete" data-playlist="${encodeURIComponent(name)}">${musycCopy.deletePlaylist}</button>`;
    musycTrackMenu.style.left = `${Math.min(bounds.left, window.innerWidth - 230)}px`;
    musycTrackMenu.hidden = false;
    musycTrackMenu.style.top = `${Math.max(12, Math.min(bounds.bottom + 7, window.innerHeight - musycTrackMenu.scrollHeight - 20))}px`;
    return;
  }
  const playlistButton = event.target.closest('[data-musyc-playlist]');
  if (playlistButton) {
    musycLibraryView = 'lists';
    musycSelectedPlaylist = playlistButton.dataset.musycPlaylist === '__favorites__' ? '__favorites__' : decodeURIComponent(playlistButton.dataset.musycPlaylist);
    renderMusycPersonal();
    return;
  }
  if (!event.target.closest('.musyc-track-menu')) musycTrackMenu.hidden = true;
});
musycTrackMenu.addEventListener('click', (event) => {
  const action = event.target.closest('[data-musyc-menu-action]');
  if (!action) return;
  if (action.dataset.musycMenuAction === 'playlist-rename') {
    musycEditingPlaylist = decodeURIComponent(action.dataset.playlist);
    musycPlaylistDialog.querySelector('[data-musyc-playlist-title]').textContent = musycCopy.renamePlaylist;
    const input = musycPlaylistDialog.querySelector('[data-musyc-playlist-name]');
    input.value = musycEditingPlaylist;
    musycTrackMenu.hidden = true;
    musycPlaylistDialog.showModal();
    requestAnimationFrame(() => { input.focus(); input.select(); });
    return;
  }
  if (action.dataset.musycMenuAction === 'playlist-delete') {
    const name = decodeURIComponent(action.dataset.playlist);
    delete musycState.playlists[name];
    if (musycSelectedPlaylist === name) musycSelectedPlaylist = '__favorites__';
    saveMusycState(); musycTrackMenu.hidden = true; renderMusycPersonal();
    return;
  }
  const index = Number(action.dataset.index);
  if (action.dataset.musycMenuAction === 'favorite') musycState.favorites = musycState.favorites.includes(index) ? musycState.favorites.filter((item) => item !== index) : [...musycState.favorites,index];
  if (action.dataset.musycMenuAction === 'queue') musycState.queue.push(index);
  if (action.dataset.musycMenuAction === 'playlist') {
    const name = decodeURIComponent(action.dataset.playlist);
    musycState.playlists[name] = musycState.playlists[name].includes(index) ? musycState.playlists[name].filter((item) => item !== index) : [...musycState.playlists[name],index];
  }
  saveMusycState();
  musycTrackMenu.hidden = true;
  renderMusycCollections();
});
musycPage.querySelectorAll('[data-musyc-view]').forEach((button) => button.addEventListener('click', () => { musycLibraryView = button.dataset.musycView; if (musycLibraryView === 'lists' && !musycSelectedPlaylist) musycSelectedPlaylist = '__favorites__'; renderMusycPersonal(); }));
musycSearch.addEventListener('input', renderMusycCollections);
musycPage.querySelector('[data-musyc-create]').addEventListener('click', () => {
  musycEditingPlaylist = '';
  musycPlaylistDialog.querySelector('[data-musyc-playlist-title]').textContent = musycCopy.create;
  musycPlaylistDialog.querySelector('[data-musyc-playlist-name]').value = '';
  musycPlaylistDialog.showModal();
  requestAnimationFrame(() => musycPlaylistDialog.querySelector('input').focus());
});
musycPlaylistDialog.querySelector('[data-musyc-playlist-save]').addEventListener('click', (event) => {
  const input = musycPlaylistDialog.querySelector('[data-musyc-playlist-name]');
  const name = input.value.trim();
  if (!name) { event.preventDefault(); return input.focus(); }
  if (musycEditingPlaylist && name !== musycEditingPlaylist) {
    if (musycState.playlists[name]) { event.preventDefault(); input.focus(); return; }
    musycState.playlists[name] = musycState.playlists[musycEditingPlaylist] || [];
    delete musycState.playlists[musycEditingPlaylist];
  } else if (!musycState.playlists[name]) musycState.playlists[name] = [];
  saveMusycState(); input.value = ''; musycLibraryView = 'lists'; musycSelectedPlaylist = name; renderMusycPersonal();
  musycEditingPlaylist = '';
});
musycPage.querySelector('[data-musyc-action="previous"]').addEventListener('click', () => playMusyc(musycIndex > 0 ? musycIndex - 1 : 0));
function nextMusycIndex() {
  if (!musycState.queue.length) return musycIndex >= 0 ? musycIndex + 1 : 0;
  const next = musycState.queue.shift(); saveMusycState(); renderMusycPersonal(); return next;
}
musycPage.querySelector('[data-musyc-action="next"]').addEventListener('click', () => playMusyc(nextMusycIndex()));
musycToggle.addEventListener('click', () => {
  if (musycIndex < 0 || (!musycAudio.currentSrc && !musycAudio.src)) return playMusyc(0);
  if (musycAudio.paused) musycAudio.play().catch(() => {});
  else musycAudio.pause();
});
const musycVolume = musycPage.querySelector('[data-musyc-volume]');
musycVolume.value = String(Number.isFinite(Number(musycState.volume)) ? musycState.volume : 1);
musycDecks.forEach((deck) => { deck.volume = Number(musycVolume.value); });
musycVolume.addEventListener('input', (event) => {
  musycAudio.volume = Number(event.target.value);
  musycState.volume = Number(event.target.value);
  saveMusycState();
  paintMusycRange(event.target, musycAudio.volume);
});
const seekMusyc = () => {
  const duration = musycSeekDuration();
  if (!duration) return;
  const target = (Number(musycProgress.value) / 1000) * duration;
  musycAudio.currentTime = target;
  musycCurrent.textContent = musycTime(target);
  paintMusycRange(musycProgress, Number(musycProgress.value) / 1000);
};
musycProgress.addEventListener('input', seekMusyc);
musycProgress.addEventListener('change', seekMusyc);
musycDecks.forEach((deck) => {
  deck.addEventListener('loadedmetadata', () => { if (deck === musycAudio) musycDuration.textContent = musycTime(musycSeekDuration()); });
  deck.addEventListener('durationchange', () => { if (deck === musycAudio) musycDuration.textContent = musycTime(musycSeekDuration()); });
  deck.addEventListener('timeupdate', () => {
    if (deck !== musycAudio) return;
    musycCurrent.textContent = musycTime(musycAudio.currentTime);
    const duration = musycSeekDuration();
    if (duration > 0) {
      const ratio = musycAudio.currentTime / duration;
      musycProgress.value = String(Math.round(ratio * 1000));
      paintMusycRange(musycProgress, ratio);
    }
  });
  deck.addEventListener('play', () => { if (deck === musycAudio) window.naviesPauseSiteMusicForNavyAudio?.(); syncMusycUI(); });
  deck.addEventListener('pause', () => { if (deck === musycAudio && !musycChangingTrack && !musycYieldingToSiteMusic) window.naviesResumeSiteMusicAfterNavyAudio?.(); syncMusycUI(); });
  deck.addEventListener('ended', () => { if (deck === musycAudio) playMusyc(nextMusycIndex()); });
});
syncMusycUI();
paintMusycRange(musycProgress, 0);
paintMusycRange(musycVolume, Number(musycVolume.value));

const stopOriginalNavyAudioForSiteMusic = window.naviesStopNavyAudioForSiteMusic;
window.naviesStopNavyAudioForSiteMusic = () => {
  const stoppedOriginal = stopOriginalNavyAudioForSiteMusic?.() === true;
  if (musycAudio.paused) return stoppedOriginal;
  musycYieldingToSiteMusic = true;
  musycAudio.pause();
  window.setTimeout(() => { musycYieldingToSiteMusic = false; }, 0);
  return true;
};

function syncMusyncAccess() {
  const isLoggedIn = Boolean(window.naviesCurrentMember?.());
  musycState = loadMusycState();
  musycVolume.value = String(Number.isFinite(Number(musycState.volume)) ? musycState.volume : 1);
  musycDecks.forEach((deck) => { deck.volume = Number(musycVolume.value); });
  paintMusycRange(musycVolume, Number(musycVolume.value));
  renderMusycCollections();
  const musyncNav = document.querySelector('#main-nav [data-route="musync"]');
  if (musyncNav) musyncNav.hidden = !isLoggedIn;
  if (location.hash !== '#musync') return;
  requestAnimationFrame(() => window.naviesOpenRoute?.(isLoggedIn ? 'musync' : 'espacio-navy', false));
}
window.addEventListener('navies-auth-change', syncMusyncAccess);
window.addEventListener('navies-route-change', (event) => {
  if (event.detail?.route !== 'musync' && !musycAudio.paused) musycAudio.pause();
});
syncMusyncAccess();
}

const editContentButton = document.createElement('a');
editContentButton.className = 'content-editor-trigger';
editContentButton.href = '#edicion';
editContentButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 3-.5 2-2 .9-1.9-.6-2 3.4L4 10v2l-1.4 1.4 2 3.4 1.9-.6 2 .9.5 2h4l.5-2 2-.9 1.9.6 2-3.4L18 12v-2l1.4-1.3-2-3.4-1.9.6-2-.9-.5-2Z"/><circle cx="11" cy="11" r="3"/></svg>';
editContentButton.setAttribute('aria-label', editorText.siteEditing);
editContentButton.title = editorText.siteEditing;
editContentButton.hidden = true;
document.querySelector('.language-picker')?.before(editContentButton);

const contentEditor = document.createElement('section');
contentEditor.className = 'content-editor';
contentEditor.hidden = true;
contentEditor.innerHTML = `
  <div class="content-editor-shell">
    <header class="content-editor-header">
      <div><p class="eyebrow"><span></span> THE NAVIES</p><h2>${editorText.siteEditing}</h2></div>
      <div class="content-editor-controls">
        <button class="content-editor-mobile-toggle" type="button" aria-expanded="false"><span>${editorText.home}</span><i aria-hidden="true"></i></button>
        <nav class="content-editor-tabs"><button type="button" data-editor-tab="home" aria-pressed="true">${editorText.home}</button><button type="button" data-editor-tab="live" aria-pressed="false">Navies Live</button><button type="button" data-editor-tab="space" aria-pressed="false">${editorText.space}</button><button type="button" data-editor-tab="general" aria-pressed="false">${editorText.general}</button><button type="button" data-editor-tab="translations" aria-pressed="false">${editorText.translations}</button></nav>
      </div>
    </header>
    <form class="content-editor-form" id="content-editor-form">
      <div class="editor-workspace">
      <div class="editor-side-rail">
        <aside class="editor-section-nav" role="navigation" aria-label="Secciones de edición"></aside>
        <button class="editor-save" type="submit" aria-label="${editorText.save}" title="${editorText.save}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.75h11.6L20.25 7.4v12.85H3.75V3.75H5Zm2.25 0v5.5h9.5v-5.5M7 20.25v-7.5h10v7.5M9.5 5.5h4.75"/></svg><span class="sr-only">${editorText.save}</span></button>
        <button class="editor-save editor-save-translate" type="button" aria-label="${editorText.saveTranslate}" title="${editorText.saveTranslate}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h9M8.5 3v2M6 8.5c1.2 2.8 3.4 4.9 6.4 6M11.5 7.5c-1.1 3.6-3.6 6.4-7.2 8M14 19l3.2-8 3.2 8M15.2 16h4"/></svg><span class="sr-only">${editorText.saveTranslate}</span></button>
        <p class="content-editor-status" aria-live="polite"></p>
      </div>
      <div class="editor-pages">
      <div class="editor-page" data-editor-page="home">
      <section class="editor-section">
        <div class="editor-section-head"><div><span>01</span><h3>${editorText.mainTexts}</h3><p>${editorText.mainTextsCopy}</p></div></div>
        <div class="editor-text-grid" data-editor-home-texts></div>
      </section>
      <section class="editor-section">
        <div class="editor-section-head"><div><span>02</span><h3>${editorText.concerts}</h3><p>${editorText.concertsCopy}</p></div><button type="button" data-editor-add="concert">${editorText.addConcert}</button></div>
        <div class="editor-list" data-editor-list="concerts"></div>
      </section>
      <section class="editor-section">
        <div class="editor-section-head"><div><span>03</span><h3>${editorText.members}</h3><p>${editorText.membersCopy}</p></div></div>
        <div class="editor-list" data-editor-list="members"></div>
      </section>
      <section class="editor-section">
        <div class="editor-section-head"><div><span>04</span><h3>${editorText.socialNetworks}</h3><p>${editorText.socialNetworksCopy}</p></div><button type="button" data-editor-add="social">${editorText.addSocial}</button></div>
        <div class="editor-list" data-editor-list="socials"></div>
      </section>
      </div>
      <div class="editor-page" data-editor-page="space" hidden>
      <section class="editor-section editor-ensemble-section">
        <div class="editor-section-head"><div><span>00</span><h3>${editorText.ensembleEditing}</h3><p>${editorText.ensembleEditingCopy}</p></div></div>
        <div class="editor-ensemble-picker">
          <button class="editor-ensemble-toggle" type="button" aria-expanded="false"><i aria-hidden="true"></i><span data-editor-ensemble-current>The Navies</span></button>
          <div class="editor-ensemble-menu" aria-hidden="true" inert><button type="button" data-editor-ensemble="the-navies">The Navies</button><button type="button" data-editor-ensemble="cor-band">Cor-Band</button><button type="button" data-editor-ensemble="strings">${ensembleCopy.strings}</button></div>
        </div>
      </section>
      <section class="editor-section">
        <div class="editor-section-head"><div><span>01</span><h3>${editorText.dates}</h3><p>${editorText.datesCopy}</p></div><button type="button" data-editor-add="event">${editorText.addDate}</button></div>
        <div class="editor-list" data-editor-list="events"></div>
      </section>
      <section class="editor-section">
        <div class="editor-section-head"><div><span>02</span><h3>${editorText.setlist}</h3><p>${editorText.setlistCopy}</p></div><button type="button" data-editor-add="song">${editorText.addSong}</button></div>
        <div class="editor-list" data-editor-list="songs"></div>
      </section>
      <section class="editor-section" hidden>
        <div class="editor-section-head"><div><span>03</span><h3>${editorText.links}</h3><p>${editorText.linksCopy}</p></div><button type="button" data-editor-add="link">${editorText.addLink}</button></div>
        <div class="editor-list" data-editor-list="links"></div>
      </section>
      </div>
      <div class="editor-page" data-editor-page="live" hidden>
        <section class="editor-section"><div class="editor-section-head"><div><span>01</span><h3>Capítulos</h3></div><button type="button" data-live-chapter-add>Añadir capítulo</button></div><div class="editor-list" data-live-chapters></div></section>
      </div>
      <div class="editor-page" data-editor-page="general" hidden>
        <section class="editor-section"><div class="editor-section-head"><div><span>01</span><h3>${editorText.siteProperties}</h3><p>${editorText.generalCopy}</p></div></div><div class="editor-settings" data-editor-settings></div></section>
        <section class="editor-section"><div class="editor-section-head"><div><span>02</span><h3>${editorText.users}</h3><p>${editorText.usersCopy}</p></div><button type="button" data-editor-add="user">${editorText.addUser}</button></div><div class="editor-list" data-editor-list="users"></div></section>
      </div>
      <div class="editor-page" data-editor-page="translations" hidden>
        <div class="editor-translation-toolbar">
          <p>${editorText.translationsCopy}</p>
          <div class="editor-translation-languages" role="tablist" aria-label="${editorText.translations}"></div>
        </div>
        <section class="editor-section">
          <div class="editor-section-head"><div><span>01</span><h3>${editorText.translatedTexts}</h3></div></div>
          <div class="editor-translation-fields" data-editor-translation-group="texts"></div>
        </section>
        <section class="editor-section">
          <div class="editor-section-head"><div><span>02</span><h3>${editorText.translatedConcerts}</h3></div></div>
          <div class="editor-translation-fields" data-editor-translation-group="concerts"></div>
        </section>
        <section class="editor-section">
          <div class="editor-section-head"><div><span>03</span><h3>${editorText.translatedMembers}</h3></div></div>
          <div class="editor-translation-fields" data-editor-translation-group="members"></div>
        </section>
        <details class="editor-translation-more"><summary>Otros textos</summary><div class="editor-translation-fields" data-editor-translation-group="extra"></div></details>
      </div>
      </div>
      </div>
    </form>
  </div>
  <dialog class="editor-exit-dialog" aria-labelledby="editor-exit-title">
    <div class="editor-exit-panel">
      <p class="eyebrow"><span></span> THE NAVIES</p>
      <h2 id="editor-exit-title">${editorText.unsavedTitle}</h2>
      <p>${editorText.unsavedCopy}</p>
      <div class="editor-exit-actions">
        <button type="button" class="editor-exit-save" data-editor-exit="save">${editorText.saveAndExit}</button>
        <button type="button" class="editor-exit-discard" data-editor-exit="discard">${editorText.exitWithoutSaving}</button>
        <button type="button" class="editor-exit-cancel" data-editor-exit="cancel">${editorText.returnToEditing}</button>
      </div>
    </div>
  </dialog>`;
document.querySelector('.space-shell').append(contentEditor);
const naviesdadEditorOption = document.createElement('button');
naviesdadEditorOption.type = 'button'; naviesdadEditorOption.dataset.editorEnsemble = 'naviesdad'; naviesdadEditorOption.textContent = 'Naviesdad';
contentEditor.querySelector('.editor-ensemble-menu').prepend(naviesdadEditorOption);

const editorForm = contentEditor.querySelector('.content-editor-form');
const editorStatus = contentEditor.querySelector('.content-editor-status');
const editorSectionNav = contentEditor.querySelector('.editor-section-nav');
const editorSideRail = contentEditor.querySelector('.editor-side-rail');
const editorMobileToggle = contentEditor.querySelector('.content-editor-mobile-toggle');
const editorTabs = contentEditor.querySelector('.content-editor-tabs');
const editorExitDialog = contentEditor.querySelector('.editor-exit-dialog');
let editorStatusTimer;
let editorDirty = false;
let editorBaselineSnapshot = '';
let editorSpaceEnsemble = 'naviesdad';
let editorSongDrafts = {};
let editorStatusAction = 'save';
let editorEnsembleDrafts = { 'the-navies':[], 'cor-band':[], strings:[] };
let editorEnsembleLinkDrafts = { 'the-navies':[], 'cor-band':[], strings:[] };
let editorTranslations = {};
const defaultLiveChapters = [['Shake It Off',6],['...Baby One More Time',207],['Sweet Caroline',369],["Don't Look Back in Anger",582],['Presentaciones',825],['The Final Countdown',867],['Have You Ever Seen the Rain?',1131],['The Final Countdown — Reprise',1269],['¡Otra, otra! Sweet Caroline',1344]].map(([title,seconds])=>({title,seconds}));
function renderLiveChapters() {
  const list = contentEditor.querySelector('[data-live-chapters]');
  list.replaceChildren(...(navyContent.home.live.chapters || defaultLiveChapters).map(({title,seconds}) => {
    const row = document.createElement('div');
    row.className = 'editor-live-chapter';
    row.innerHTML = `<label><span>Nombre</span><input name="liveChapterTitle" maxlength="100" required></label><label><span>Inicio (mm:ss)</span><input name="liveChapterTime" pattern="[0-9]+:[0-5][0-9]" required></label><button type="button" aria-label="Eliminar capítulo">×</button>`;
    row.querySelector('[name="liveChapterTitle"]').value = title;
    row.querySelector('[name="liveChapterTime"]').value = `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
    row.querySelector('button').onclick = () => { row.remove(); refreshEditorDirty(); };
    return row;
  }));
}
contentEditor.querySelector('[data-live-chapter-add]').onclick = () => {
  const list = contentEditor.querySelector('[data-live-chapters]');
  const row = document.createElement('div');
  row.className = 'editor-live-chapter';
  row.innerHTML = `<label><span>Nombre</span><input name="liveChapterTitle" maxlength="100" required></label><label><span>Inicio (mm:ss)</span><input name="liveChapterTime" pattern="[0-9]+:[0-5][0-9]" placeholder="0:00" required></label><button type="button" aria-label="Eliminar capítulo">×</button>`;
  row.querySelector('button').onclick = () => { row.remove(); refreshEditorDirty(); };
  list.append(row);
  row.querySelector('input').focus();
  refreshEditorDirty();
};
let editorTranslationLanguage = 'ca';
let editorTranslationSource = {};
let updateEditorSectionActive = () => {};
let editorSectionScrollFrame = null;
let editorSectionPendingIndex = null;
let editorSectionPendingTimer = null;

function syncEditorSectionNav(pageName) {
  const page = contentEditor.querySelector(`[data-editor-page="${pageName}"]`);
  if (!page) return;
  window.clearTimeout(editorSectionPendingTimer);
  editorSectionPendingIndex = null;
  const sections = [...page.querySelectorAll(':scope > .editor-section')].filter((section) => !section.hidden);
  const buttons = sections.map((section, index) => {
    const number = section.querySelector('.editor-section-head span')?.textContent || String(index + 1).padStart(2, '0');
    const label = section.querySelector('h3')?.textContent || number;
    section.id = `editor-${pageName}-${number}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = number;
    button.setAttribute('aria-label', label);
    button.dataset.label = label;
    button.classList.toggle('is-active', index === 0);
    button.addEventListener('click', () => {
      editorSectionPendingIndex = index;
      window.clearTimeout(editorSectionPendingTimer);
      editorSectionPendingTimer = window.setTimeout(() => {
        editorSectionPendingIndex = null;
        updateEditorSectionActive();
      }, 1400);
      buttons.forEach((item, buttonIndex) => item.classList.toggle('is-active', buttonIndex === index));
      if (index === 0) {
        window.scrollTo({ top:0, behavior:'smooth' });
      } else {
        const targetTop = window.scrollY + section.getBoundingClientRect().top;
        const movingUp = targetTop < window.scrollY;
        const offset = movingUp ? 112 : 20;
        window.scrollTo({ top:targetTop - offset, behavior:'smooth' });
      }
    });
    return button;
  });
  editorSectionNav.replaceChildren(...buttons);
  updateEditorSectionActive = () => {
    if (!contentEditorOpen || page.hidden) return;
    const railTop = editorSideRail?.getBoundingClientRect().top || 0;
    const guide = Math.max(railTop + 12, 28);
    if (editorSectionPendingIndex !== null) {
      buttons.forEach((button, index) => button.classList.toggle('is-active', index === editorSectionPendingIndex));
      return;
    }
    let activeIndex = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= guide) activeIndex = index;
    });
    const pageBottom = window.scrollY + window.innerHeight;
    const documentBottom = document.documentElement.scrollHeight;
    const lastSectionBottom = sections.at(-1)?.getBoundingClientRect().bottom || 0;
    if (pageBottom >= documentBottom - 4 || (window.scrollY > 8 && lastSectionBottom <= window.innerHeight - 12)) activeIndex = sections.length - 1;
    buttons.forEach((button, index) => button.classList.toggle('is-active', index === activeIndex));
  };
  requestAnimationFrame(updateEditorSectionActive);
}

window.addEventListener('scroll', () => {
  if (editorSectionScrollFrame !== null) return;
  editorSectionScrollFrame = requestAnimationFrame(() => {
    updateEditorSectionActive();
    editorSectionScrollFrame = null;
  });
}, { passive:true });

window.addEventListener('scrollend', () => {
  if (editorSectionPendingIndex === null) return;
  window.clearTimeout(editorSectionPendingTimer);
  editorSectionPendingIndex = null;
  updateEditorSectionActive();
}, { passive:true });

window.addEventListener('resize', () => requestAnimationFrame(updateEditorSectionActive), { passive:true });

function syncEditorEnsemblePicker() {
  const picker = contentEditor.querySelector('.editor-ensemble-picker');
  if (!picker) return;
  picker.querySelector('[data-editor-ensemble-current]').textContent = editorEnsembleNames[editorSpaceEnsemble];
  picker.querySelectorAll('[data-editor-ensemble]').forEach((button) => {
    button.hidden = button.dataset.editorEnsemble === editorSpaceEnsemble;
    button.setAttribute('aria-pressed', String(button.dataset.editorEnsemble === editorSpaceEnsemble));
  });
}

function closeEditorEnsemblePicker() {
  const picker = contentEditor.querySelector('.editor-ensemble-picker');
  if (!picker) return;
  picker.classList.remove('is-open');
  picker.querySelector('.editor-ensemble-toggle').setAttribute('aria-expanded', 'false');
  const menu = picker.querySelector('.editor-ensemble-menu');
  menu.setAttribute('aria-hidden', 'true');
  menu.inert = true;
}

function editorFieldSnapshot(root) {
  return [...root.querySelectorAll('input,select,textarea')].map((field) => [
    field.name,
    field.type,
    field.type === 'checkbox' || field.type === 'radio' ? field.checked : field.value,
    field.closest('.editor-row')?.dataset.id || ''
  ]);
}

function captureEditorSnapshot() {
  const currentEvents = [...contentEditor.querySelectorAll('.editor-event-row')].map((row) => ({
    id:row.dataset.id || '',
    type:row.querySelector('[name="type"]').value,
    name:row.querySelector('[name="name"]').value.trim(),
    date:row.querySelector('[name="date"]').value,
    time:row.querySelector('[name="time"]').value,
    location:row.querySelector('[name="location"]').value.trim()
  }));
  const currentLinks = [...contentEditor.querySelectorAll('.editor-link-row')].map((row) => ({
    id:row.dataset.id || '',
    label:row.querySelector('[name="label"]').value.trim(),
    url:row.querySelector('[name="url"]').value.trim()
  }));
  const ensembles = {};
  Object.keys(editorEnsembleDrafts).forEach((key) => {
    ensembles[key] = key === editorSpaceEnsemble
      ? { events:currentEvents, links:currentLinks }
      : { events:editorEnsembleDrafts[key], links:editorEnsembleLinkDrafts[key] };
  });
  for (const key of Object.keys(ensembles)) {
    ensembles[key].songs = key === editorSpaceEnsemble ? readEditorSongs() : editorSongDrafts[key];
  }
  const fields = [...editorForm.querySelectorAll('input,select,textarea')]
    .filter((field) => !field.closest('.editor-event-row,.editor-link-row,.editor-song-row'))
    .map((field) => [field.name,field.type,field.type === 'checkbox' || field.type === 'radio' ? field.checked : field.value,field.closest('.editor-row')?.dataset.id || '']);
  return JSON.stringify({ fields, ensembles, translations:editorTranslations, translationSource:editorTranslationSource });
}

function refreshEditorDirty() {
  editorDirty = captureEditorSnapshot() !== editorBaselineSnapshot;
}
function setEditorStatus(message, temporary = false) {
  window.clearTimeout(editorStatusTimer);
  const anchor = contentEditor.querySelector(editorStatusAction === 'translate' ? '.editor-save-translate' : '.editor-save[type="submit"]');
  editorStatus.style.setProperty('--status-top', `${anchor.offsetTop}px`);
  editorStatus.style.setProperty('--status-right', `${anchor.parentElement.clientWidth - anchor.offsetLeft - anchor.offsetWidth}px`);
  editorStatus.textContent = message;
  editorStatus.classList.toggle('is-visible', Boolean(message));
  if (temporary) editorStatusTimer = window.setTimeout(() => {
    editorStatus.classList.remove('is-visible');
    editorStatus.textContent = '';
  }, 3200);
}

function field(label, name, value = '', type = 'text', attributes = {}) {
  const wrapper = document.createElement('label');
  const caption = document.createElement('span');
  caption.textContent = label;
  const input = document.createElement('input');
  input.name = name;
  input.type = type;
  input.value = value;
  Object.entries(attributes).forEach(([key, setting]) => input.setAttribute(key, setting));
  wrapper.append(caption, input);
  return wrapper;
}

function textAreaField(label, name, value = '', maxlength = 800) {
  const wrapper = document.createElement('label');
  const caption = document.createElement('span');
  caption.textContent = label;
  const input = document.createElement('textarea');
  input.name = name;
  input.value = value;
  input.maxLength = maxlength;
  input.rows = 3;
  input.required = true;
  wrapper.append(caption, input);
  return wrapper;
}

function rowActions(kind) {
  const actions = document.createElement('div');
  actions.className = 'editor-row-actions';
  if (kind !== 'event') {
    [['up', '↑', editorText.up], ['down', '↓', editorText.down]].forEach(([action, symbol, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.editorAction = action;
      button.textContent = symbol;
      button.setAttribute('aria-label', label);
      actions.append(button);
    });
  }
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.dataset.editorAction = 'remove';
  remove.className = 'editor-remove';
  remove.textContent = editorText.remove;
  actions.append(remove);
  return actions;
}

function eventEditorRow(event = {}) {
  const row = document.createElement('div');
  row.className = 'editor-row editor-event-row';
  row.dataset.id = event.id || `event-${Date.now()}`;
  const typeLabel = document.createElement('label');
  typeLabel.innerHTML = `<span>${editorText.type}</span>`;
  const select = document.createElement('select');
  select.name = 'type';
  eventTypeKeys.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = eventTypeLabel(value);
    option.selected = event.type === value;
    select.append(option);
  });
  typeLabel.append(select);
  const alternate = field(editorText.altName, 'name', isCanonicalEventName(event.name) ? '' : event.name, 'text', { maxlength:'160', placeholder:editorText.altPlaceholder });
  const alternateInput = alternate.querySelector('input');
  const syncAlternative = () => { alternateInput.required = select.value === 'other'; };
  select.addEventListener('change', syncAlternative);
  syncAlternative();
  row.append(typeLabel, alternate, field(editorText.date, 'date', event.date, 'date', { required:'' }), field(editorText.time, 'time', event.time, 'text', { maxlength:'20', placeholder:'17:30–19:30' }), field(editorText.place, 'location', event.location, 'text', { maxlength:'160' }), rowActions('event'));
  return row;
}

function songEditorRow(song = {}) {
  const row = document.createElement('div');
  row.className = 'editor-row editor-song-row';
  row.dataset.id = song.id || '';
  row.append(field(editorText.song, 'title', song.title, 'text', { maxlength:'160', required:'' }), rowActions('song'));
  return row;
}

function linkEditorRow(link = {}) {
  const row = document.createElement('div');
  row.className = 'editor-row editor-link-row';
  row.dataset.id = link.id || '';
  row.append(field(editorText.name, 'label', link.label, 'text', { maxlength:'160', required:'' }), field(editorText.web, 'url', link.url, 'url', { maxlength:'500', required:'', placeholder:'https://…' }), rowActions('link'));
  return row;
}

function socialEditorRow(social = {}) {
  const row = document.createElement('div');
  row.className = 'editor-row editor-social-row';
  row.dataset.id = social.id || '';
  row.append(field(editorText.name, 'label', social.label, 'text', { maxlength:'160', required:'' }), field(editorText.web, 'url', social.url, 'url', { maxlength:'500', required:'', placeholder:'https://…' }), rowActions('social'));
  return row;
}

let editorNvaEnabled = false;
const nvaEditorCopy = ({
  es:['Usuario de Cuenta NVA','Comprobar','Cuenta activa encontrada','Cuenta NVA activa no encontrada','No se pudo comprobar la cuenta NVA.','Revisa los nombres de Cuenta NVA y comprueba que no estén vinculados dos veces.'],
  ca:['Usuari del compte NVA','Comprova','Compte actiu trobat','Compte NVA actiu no trobat','No s’ha pogut comprovar el compte NVA.','Revisa els usuaris NVA i comprova que no estiguin vinculats dues vegades.'],
  en:['NVA account username','Check','Active account found','Active NVA account not found','Could not check the NVA account.','Check the NVA usernames and make sure each account is linked only once.'],
  fr:['Identifiant du compte NVA','Vérifier','Compte actif trouvé','Compte NVA actif introuvable','Impossible de vérifier le compte NVA.','Vérifiez les identifiants NVA et les doublons.'],
  it:['Nome utente del conto NVA','Verifica','Conto attivo trovato','Conto NVA attivo non trovato','Impossibile verificare il conto NVA.','Controlla i nomi utente NVA e i collegamenti duplicati.']
})[portalLanguage];

const accountTypeCopy = ({
  es:['Cuenta Navy local','Cuenta NVA vinculada','Vincular Cuenta NVA','Contraseña gestionada en NVA Play Studio','Introduce una contraseña de entre 4 y 100 caracteres para la cuenta local.'],
  ca:['Compte Navy local','Compte NVA vinculat','Vincula un compte NVA','Contrasenya gestionada a NVA Play Studio','Introdueix una contrasenya de 4 a 100 caràcters per al compte local.'],
  en:['Local Navy account','Linked NVA account','Link an NVA account','Password managed in NVA Play Studio','Enter a password of 4 to 100 characters for the local account.'],
  fr:['Compte Navy local','Compte NVA lié','Associer un compte NVA','Mot de passe géré dans NVA Play Studio','Saisissez un mot de passe de 4 à 100 caractères pour le compte local.'],
  it:['Conto Navy locale','Conto NVA collegato','Collega un conto NVA','Password gestita in NVA Play Studio','Inserisci una password da 4 a 100 caratteri per il conto locale.']
})[portalLanguage];

const unlinkAccountCopy = ({
  es:['Desvincular','Cancelar desvinculación','Contraseña local nueva'],
  ca:['Desvincula','Cancel·la la desvinculació','Contrasenya local nova'],
  en:['Unlink','Cancel unlinking','New local password'],
  fr:['Dissocier','Annuler la dissociation','Nouveau mot de passe local'],
  it:['Scollega','Annulla scollegamento','Nuova password locale']
})[portalLanguage];

const confirmLinkCopy = ({
  es:'Cuenta verificada. Pulsa Guardar para vincularla.',
  ca:'Compte verificat. Prem Desar per vincular-lo.',
  en:'Account verified. Select Save to link it.',
  fr:'Compte vérifié. Cliquez sur Enregistrer pour le lier.',
  it:'Conto verificato. Seleziona Salva per collegarlo.'
})[portalLanguage];

function userEditorRow(user = {}) {
  const row = document.createElement('div');
  row.className = 'editor-row editor-user-row';
  if (editorNvaEnabled) {
    row.dataset.navyUsername = user.username || '';
    row.classList.add('editor-nva-user');
    const card = document.createElement('div');
    card.className = 'editor-account-details';
    const heading = document.createElement('strong');
    heading.className = 'editor-account-type';
    heading.textContent = user.nvaUsername ? accountTypeCopy[1] : accountTypeCopy[0];
    card.append(heading);
    const accountField = field(nvaEditorCopy[0], 'nvaUsername', user.nvaUsername || '', 'text', { maxlength:'40', autocapitalize:'none', placeholder:user.username || '' });
    const check = document.createElement('button');
    check.type = 'button';
    check.textContent = nvaEditorCopy[1];
    const feedback = document.createElement('small');
    feedback.textContent = user.name && user.nvaUsername ? user.name : user.username || '';
    feedback.setAttribute('aria-live','polite');
    const input = accountField.querySelector('input');
    input.addEventListener('input', () => { feedback.textContent = ''; });
    check.addEventListener('click', async () => {
      const session = contentSession();
      if (!session) { feedback.textContent = editorText.expired; return; }
      const username = input.value.trim().toLowerCase();
      check.disabled = true;
      try {
        const response = await fetch(`${portalApiUrl}/users/lookup?username=${encodeURIComponent(username)}`, {headers:{Authorization:`Bearer ${session.token}`}});
        const data = await response.json();
        if (input.value.trim().toLowerCase() !== username) return;
        feedback.textContent = response.ok ? `${data.name} · ${confirmLinkCopy}`
          : response.status === 404 ? nvaEditorCopy[3] : nvaEditorCopy[4];
      } catch (_) { feedback.textContent = nvaEditorCopy[4]; }
      finally { check.disabled = false; }
    });
    const identity = document.createElement('div');
    identity.className = 'editor-nva-identity';
    identity.append(accountField, check, feedback);
    if (user.nvaUsername) {
      input.type = 'hidden';
      card.append(input);
      const account = document.createElement('span');
      account.className = 'editor-linked-handle';
      account.textContent = user.name ? `${user.nvaUsername} · ${user.name}` : user.nvaUsername;
      account.title = accountTypeCopy[3];
      const unlink = document.createElement('button');
      unlink.type = 'button';
      unlink.className = 'editor-unlink-account';
      unlink.textContent = unlinkAccountCopy[0];
      unlink.setAttribute('aria-expanded', 'false');
      const password = field(unlinkAccountCopy[2], 'password', '', 'password', { minlength:'4', maxlength:'100', autocomplete:'new-password' });
      const passwordInput = password.querySelector('input');
      password.hidden = true;
      passwordInput.disabled = true;
      unlink.addEventListener('click', () => {
        const pending = row.dataset.unlink !== 'true';
        row.dataset.unlink = String(pending);
        input.value = pending ? '' : user.nvaUsername;
        password.hidden = !pending;
        passwordInput.disabled = !pending;
        passwordInput.value = '';
        unlink.textContent = unlinkAccountCopy[pending ? 1 : 0];
        unlink.setAttribute('aria-expanded', String(pending));
        if (pending) passwordInput.focus();
        refreshEditorDirty();
      });
      const line = document.createElement('div');
      line.className = 'editor-linked-account';
      line.append(account, unlink);
      card.append(line, password);
    } else {
      const local = document.createElement('div');
      local.className = 'editor-local-fields';
      const username = field(editorText.username, 'localUsername', user.username || '', 'text', { maxlength:'40', autocapitalize:'none' });
      username.querySelector('input').readOnly = Boolean(user.username);
      const password = field(editorText.newPassword, 'password', '', 'password', { maxlength:'100', autocomplete:'new-password' });
      local.append(username,field(editorText.displayName, 'name', user.name || '', 'text', { maxlength:'80' }),password);
      const details = document.createElement('details');
      details.className = 'editor-account-link';
      const summary = document.createElement('summary');
      summary.textContent = accountTypeCopy[2];
      details.append(summary, identity);
      input.addEventListener('input', () => {
        password.querySelector('input').disabled = Boolean(input.value.trim());
      });
      card.append(local,details);
    }
    row.append(card);
  } else {
    const passwordField = field(editorText.newPassword, 'password', '', 'password', { maxlength:'100', placeholder:user.username ? '••••••••' : '' });
    passwordField.classList.add('editor-password-field');
    const reveal = document.createElement('button');
    reveal.type = 'button'; reveal.className = 'editor-password-toggle'; reveal.dataset.passwordToggle = ''; reveal.setAttribute('aria-label', 'Mostrar u ocultar contraseña');
    reveal.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Zm9.5 3.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"/></svg>';
    passwordField.append(reveal);
    row.append(field(editorText.username, 'username', user.username, 'text', { maxlength:'40', required:'', autocapitalize:'none' }), field(editorText.displayName, 'name', user.name, 'text', { maxlength:'80', required:'' }), passwordField);
  }
  const permissions = document.createElement('div');
  permissions.className = 'editor-user-access';
  const compactAccessLabels = { 'the-navies':'Navies', 'cor-band':'Cor-Band', strings:portalLanguage === 'ca' ? 'Cordes' : portalLanguage === 'en' ? 'Strings' : portalLanguage === 'fr' ? 'Cordes' : portalLanguage === 'it' ? 'Archi' : 'Cuerdas' };
  compactAccessLabels.naviesdad = 'Naviesdad';
  compactAccessLabels.musync = 'Musync';
  [['the-navies',editorText.accessNavies],['cor-band',editorText.accessCorBand],['strings',editorText.accessStrings],['naviesdad','Naviesdad'], ...(editorNvaEnabled ? [['musync','Musync']] : [])].forEach(([value, label]) => {
    const option = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox'; input.name = 'access'; input.value = value; input.checked = user.access?.includes(value) || (value === 'musync' && Boolean(user.username && !user.nvaUsername));
    const text = document.createElement('span'); text.textContent = compactAccessLabels[value]; text.title = label;
    option.append(input, text); permissions.append(option);
  });
  const actions = rowActions('user');
  actions.classList.add('editor-user-actions');
  if (user.nvaUsername) actions.querySelector('[data-editor-action="remove"]')?.remove();
  row.append(permissions, actions);
  return row;
}

async function loadEditorUsers() {
  const session = contentSession();
  if (!session) return false;
  try {
    const response = await fetch(`${portalApiUrl}/users`, { headers:{ Authorization:`Bearer ${session.token}` } });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'users_failed');
    editorNvaEnabled = result.nvaEnabled === true;
    editorUsers = sortEditorUsers(result.users || []);
    return true;
  } catch (_) { setEditorStatus(editorText.loadError); return false; }
}

const preferredEditorUserOrder = ['pauescobedo','marionaescobedo','paufermosel','carlesgonzalez','ainasalmeron','candelagonzalez','emmatuabu','elsacuenca','juliabel','corband','conjuntcordes'];

function sortEditorUsers(users) {
  if (users.some((user) => user.sortOrder !== undefined && Number.isFinite(Number(user.sortOrder)))) return [...users].sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder));
  const position = new Map(preferredEditorUserOrder.map((username, index) => [username, index]));
  return [...users].sort((a, b) => (position.get(a.username) ?? 999) - (position.get(b.username) ?? 999));
}

function usersFromEditor() {
  if (editorNvaEnabled) return [...contentEditor.querySelectorAll('.editor-user-row')].map(row => ({
    username:row.dataset.navyUsername,
    unlink:row.dataset.unlink === 'true',
    nvaUsername:row.querySelector('[name="nvaUsername"]').value.trim().toLowerCase(),
    localUsername:row.querySelector('[name="localUsername"]')?.value.trim() || '',
    name:row.querySelector('[name="name"]')?.value.trim() || '',
    password:row.querySelector('[name="password"]:not(:disabled)')?.value || '',
    access:[...row.querySelectorAll('[name="access"]:checked')].map(input => input.value)
  }));
  return [...contentEditor.querySelectorAll('.editor-user-row')].map((row, index) => ({
    username:row.querySelector('[name="username"]').value.trim().toLowerCase(),
    name:row.querySelector('[name="name"]').value.trim(),
    password:row.querySelector('[name="password"]').value,
    access:[...row.querySelectorAll('[name="access"]:checked')].map((input) => input.value),
    sortOrder:index
  }));
}

function concertEditorRow(concert = {}) {
  const row = document.createElement('div');
  row.className = 'editor-row editor-concert-row';
  row.dataset.id = concert.id || `concert-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
  const monthLabelElement = document.createElement('label');
  monthLabelElement.innerHTML = `<span>${editorText.month}</span>`;
  const month = document.createElement('select');
  month.name = 'month';
  for (let index = 1; index <= 12; index += 1) {
    const value = String(index).padStart(2, '0');
    const option = document.createElement('option');
    option.value = value;
    option.textContent = monthLabel(value, portalLanguage);
    option.selected = concert.month === value;
    month.append(option);
  }
  monthLabelElement.append(month);
  const soonField = document.createElement('label');
  soonField.className = 'editor-concert-soon';
  soonField.innerHTML = `<span>${editorText.comingSoonToggle}</span>`;
  const soonInput = document.createElement('input');
  soonInput.type = 'checkbox';
  soonInput.name = 'showSoon';
  soonInput.checked = concert.showSoon ?? concert.status === 'soon';
  const soonControl = document.createElement('i');
  soonControl.setAttribute('aria-hidden', 'true');
  soonField.append(soonInput, soonControl);
  const hours = document.createElement('div');
  hours.className = 'editor-concert-hours';
  hours.append(field(editorText.time, 'time', concert.time, 'time'),
    field(secondConcertTimeLabel, 'secondTime', concert.secondTime, 'time'));
  row.append(field(editorText.name, 'name', concert.name, 'text', { maxlength:'160', required:'' }), field(editorText.day, 'day', concert.day, 'number', { min:'1', max:'31', inputmode:'numeric' }), monthLabelElement, field(editorText.year, 'year', concert.year || String(new Date().getFullYear()), 'number', { min:'2026', max:'2100', required:'' }), hours, field(editorText.place, 'location', concert.location, 'text', { maxlength:'160' }), soonField, rowActions('concert'));
  return row;
}

function memberEditorRow(member = {}) {
  const row = document.createElement('div');
  row.className = 'editor-row editor-member-row';
  row.dataset.id = member.id || '';
  row.append(field(editorText.instrument, 'instrument', member.instrument, 'text', { maxlength:'160', required:'' }), field(editorText.cardTitle, 'title', member.title, 'text', { maxlength:'160', required:'' }), textAreaField(editorText.short, 'summary', member.summary, 300), textAreaField(editorText.long, 'bio', member.bio, 800), field(member.id === 'vocals' ? `${editorText.singer} 1 · ${editorText.socialLabel}` : editorText.socialLabel, 'socialLabel', member.socialLabel, 'text', { maxlength:'160' }), field(member.id === 'vocals' ? `${editorText.singer} 1 · ${editorText.socialUrl}` : editorText.socialUrl, 'socialUrl', member.socialUrl, 'url', { maxlength:'500', placeholder:'https://…' }));
  if (member.id === 'vocals') row.append(field(`${editorText.singer} 2 · ${editorText.socialLabel}`, 'socialLabel2', member.socialLabel2, 'text', { maxlength:'160' }), field(`${editorText.singer} 2 · ${editorText.socialUrl}`, 'socialUrl2', member.socialUrl2, 'url', { maxlength:'500', placeholder:'https://…' }), field(`${editorText.singer} 3 · ${editorText.socialLabel}`, 'socialLabel3', member.socialLabel3, 'text', { maxlength:'160' }), field(`${editorText.singer} 3 · ${editorText.socialUrl}`, 'socialUrl3', member.socialUrl3, 'url', { maxlength:'500', placeholder:'https://…' }));
  return row;
}

const translationLanguageNames = { ca:'Català', en:'English', fr:'Français', it:'Italiano' };

function editableConcert(concert) {
  return concert.id !== 'sagrera-2026' && concertCalendarDate(concert) >= localToday();
}

function translationSourceFromEditor() {
  const textRoot = contentEditor.querySelector('[data-editor-home-texts]');
  const texts = Object.fromEntries(['heroIntro','soundBody','bandBody'].map((key) => [key, textRoot.querySelector(`[name="${key}"]`)?.value.trim() || '']));
  const countdown = readCountdownEventFields();
  texts.countdownTitle = countdown.name;
  texts.countdownVenue = countdown.location;
  texts.countdownWelcome = contentEditor.querySelector('[name="countdownWelcome"]').value.trim();
  const concerts = Object.fromEntries([...contentEditor.querySelectorAll('.editor-concert-row')].map((row) => [row.dataset.id || slugify(row.querySelector('[name="name"]').value), row.querySelector('[name="name"]').value.trim()]));
  const locations = Object.fromEntries([...contentEditor.querySelectorAll('.editor-concert-row')].map((row) => [row.dataset.id || slugify(row.querySelector('[name="name"]').value), row.querySelector('[name="location"]').value.trim()]));
  const members = Object.fromEntries([...contentEditor.querySelectorAll('.editor-member-row')].map((row) => [row.dataset.id, {
    instrument:row.querySelector('[name="instrument"]').value.trim(),
    summary:row.querySelector('[name="summary"]').value.trim(),
    bio:row.querySelector('[name="bio"]').value.trim()
  }]));
  const eventTexts = {};
  for (const [group, events] of Object.entries({...editorEnsembleDrafts,[editorSpaceEnsemble]:[...contentEditor.querySelectorAll('.editor-event-row')].map(eventFromEditorRow)})) {
    eventTexts[group] = Object.fromEntries(events.map((event) => [event.id,{name:event.name,location:event.location}]));
  }
  return { texts, concerts, locations, members, eventTexts };
}

function renderTranslationEditor() {
  const languageBar = contentEditor.querySelector('.editor-translation-languages');
  const textFields = contentEditor.querySelector('[data-editor-translation-group="texts"]');
  const concertFields = contentEditor.querySelector('[data-editor-translation-group="concerts"]');
  const memberFields = contentEditor.querySelector('[data-editor-translation-group="members"]');
  const extraFields = contentEditor.querySelector('[data-editor-translation-group="extra"]');
  languageBar.replaceChildren(...Object.entries(translationLanguageNames).map(([code, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.dataset.translationLanguage = code;
    button.setAttribute('aria-selected', String(code === editorTranslationLanguage));
    return button;
  }));
  const translation = editorTranslations[editorTranslationLanguage];
  if (!translation) {
    const empty = document.createElement('p');
    empty.className = 'editor-translation-empty';
    empty.textContent = editorText.translationsCopy;
    textFields.replaceChildren(empty);
    concertFields.replaceChildren();
    memberFields.replaceChildren();
    extraFields.replaceChildren();
    return;
  }
  const textControls = [];
  const textLabels = { heroIntro:editorText.presentation, soundBody:editorText.sound, bandBody:editorText.band };
  translation.texts ||= {};
  const bindText = (control, key) => {
    const input = control.querySelector('input,textarea');
    input.required = false;
    input.addEventListener('input', () => {
      translation.texts[key] = input.value;
      refreshEditorDirty();
    });
    return control;
  };
  Object.entries(translation.texts).forEach(([key, value]) => {
    if (['countdownTitle','countdownVenue','countdownWelcome'].includes(key)) return;
    textControls.push(bindText(textAreaField(textLabels[key] || key, `translation-${editorTranslationLanguage}-texts-${key}`, value), key));
  });
  const countdownCard = document.createElement('div');
  countdownCard.className = 'editor-translation-member editor-countdown-translations';
  const countdownTitle = document.createElement('h5');
  countdownTitle.textContent = countdownEditorCopy[3];
  countdownCard.append(countdownTitle,
    bindText(field(countdownEditorCopy[4], 'translation-countdown-title', translation.texts.countdownTitle || '', 'text', { maxlength:'160' }), 'countdownTitle'),
    bindText(field(countdownEditorCopy[7], 'translation-countdown-venue', translation.texts.countdownVenue || '', 'text', { maxlength:'160' }), 'countdownVenue'));
  const welcomeTranslation = bindText(textAreaField(countdownEditorCopy[8], 'translation-countdown-welcome', translation.texts.countdownWelcome || '', 400), 'countdownWelcome');
  welcomeTranslation.className = 'editor-countdown-welcome';
  countdownCard.append(welcomeTranslation);
  textControls.push(countdownCard);
  const concertControls = [];
  const activeConcerts = translationSourceFromEditor();
  translation.concerts ||= {};
  translation.locations ||= {};
  Object.keys(activeConcerts.concerts).forEach((id) => {
    const value = translation.concerts?.[id] || '';
    const original = contentEditor.querySelector(`.editor-concert-row[data-id="${CSS.escape(id)}"] [name="name"]`)?.value || id;
    const control = field(original, `translation-${editorTranslationLanguage}-concert-${id}`, value, 'text', { maxlength:'160' });
    control.querySelector('input').addEventListener('input', (event) => { editorTranslations[editorTranslationLanguage].concerts[id] = event.target.value; refreshEditorDirty(); });
    concertControls.push(control);
  });
  Object.keys(activeConcerts.locations).forEach((id) => {
    const value = translation.locations?.[id] || '';
    const control = field(`${editorText.place} · ${translation.concerts?.[id] || id}`, `translation-location-${id}`, value, 'text', { maxlength:'160' });
    control.querySelector('input').addEventListener('input', (event) => { editorTranslations[editorTranslationLanguage].locations[id] = event.target.value; refreshEditorDirty(); });
    concertControls.push(control);
  });
  const memberControls = [];
  Object.entries(translation.members || {}).forEach(([id, member]) => {
    const card = document.createElement('div');
    card.className = 'editor-translation-member';
    const title = document.createElement('h5');
    title.textContent = contentEditor.querySelector(`.editor-member-row[data-id="${CSS.escape(id)}"] [name="title"]`)?.value || id;
    card.append(title);
    [['instrument',editorText.instrument,160],['summary',editorText.short,300],['bio',editorText.long,800]].forEach(([key, label, maximum]) => {
      const control = key === 'instrument' ? field(label, `translation-${editorTranslationLanguage}-${id}-${key}`, member[key] || '', 'text', { maxlength:String(maximum) }) : textAreaField(label, `translation-${editorTranslationLanguage}-${id}-${key}`, member[key] || '', maximum);
      control.querySelector('input,textarea').required = false;
      control.querySelector('input,textarea').addEventListener('input', (event) => { editorTranslations[editorTranslationLanguage].members[id][key] = event.target.value; refreshEditorDirty(); });
      card.append(control);
    });
    memberControls.push(card);
  });
  textFields.replaceChildren(...textControls);
  concertFields.replaceChildren(...concertControls);
  memberFields.replaceChildren(...memberControls);
  const extra = document.createElement('div');
  extra.className = 'editor-translation-member';
  const walk = (object, path = []) => {
    Object.entries(object || {}).forEach(([key, value]) => {
      const next = [...path,key];
      if (typeof value === 'string') {
        const control = textAreaField(next.join(' · '), `translation-extra-${next.join('-')}`, value, 1200);
        control.querySelector('textarea').required = false;
        control.querySelector('textarea').addEventListener('input', (event) => {
          let target = editorTranslations[editorTranslationLanguage];
          next.slice(0,-1).forEach((part) => { target = target[part]; });
          target[next.at(-1)] = event.target.value;
          refreshEditorDirty();
        });
        extra.append(control);
      } else walk(value,next);
    });
  };
  walk(Object.fromEntries(Object.entries(translation).filter(([key]) => !['texts','concerts','locations','members','live'].includes(key))));
  extraFields.replaceChildren(...extra.children);
  contentEditor.querySelector('.editor-translation-more').hidden = !extraFields.childElementCount;
}

function changedTranslationFields(source, previous, translated) {
  if (typeof source === 'string') {
    return source !== previous || typeof translated !== 'string' || (source && !translated.trim())
      ? source
      : undefined;
  }
  const fields = Object.entries(source).flatMap(([key, value]) => {
    const change = changedTranslationFields(value, previous?.[key], translated?.[key]);
    return change === undefined ? [] : [[key, change]];
  });
  return fields.length ? Object.fromEntries(fields) : undefined;
}

function mergeTranslatedFields(existing, requested, translated) {
  const merged = { ...existing };
  for (const [key, value] of Object.entries(requested)) {
    const result = translated?.[key];
    if (typeof value === 'string') {
      if (typeof result !== 'string' || (value && !result.trim())) throw new Error('missing_translation');
      merged[key] = result;
    } else {
      merged[key] = mergeTranslatedFields(existing?.[key], value, result);
    }
  }
  return merged;
}

async function translateEditorContent({ button = null, quiet = false } = {}) {
  const session = contentSession();
  if (!session) { setEditorStatus(editorText.expired); return false; }
  if (button) {
    button.disabled = true;
    button.textContent = editorText.translating;
  }
  setEditorStatus(editorText.translating);
  const source = translationSourceFromEditor();
  const nextTranslations = { ...editorTranslations };
  try {
    for (const target of Object.keys(translationLanguageNames)) {
      const previous = editorTranslations[target];
      const payload = changedTranslationFields(source, editorTranslationSource, previous);
      if (!payload) continue;
      const response = await fetch(`${portalApiUrl}/translate`, {
        method:'POST',
        headers:{ 'Content-Type':'application/json', Authorization:`Bearer ${session.token}` },
        body:JSON.stringify({ target, payload })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.translation) throw new Error(result.error || 'translation_failed');
      nextTranslations[target] = mergeTranslatedFields(previous, payload, result.translation);
    }
    editorTranslations = nextTranslations;
    editorTranslationSource = source;
    renderTranslationEditor();
    refreshEditorDirty();
    if (!quiet) setEditorStatus(editorText.translated, true);
    return true;
  } catch (_) {
    setEditorStatus(editorText.translateError);
    return false;
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = editorText.translateAll;
    }
  }
}

function populateEditor() {
  if (!navyContent) return;
  const homeTexts = contentEditor.querySelector('[data-editor-home-texts]');
  const settings = contentEditor.querySelector('[data-editor-settings]');
  const concertList = contentEditor.querySelector('[data-editor-list="concerts"]');
  const memberList = contentEditor.querySelector('[data-editor-list="members"]');
  const socialList = contentEditor.querySelector('[data-editor-list="socials"]');
  const eventList = contentEditor.querySelector('[data-editor-list="events"]');
  const songList = contentEditor.querySelector('[data-editor-list="songs"]');
  const linkList = contentEditor.querySelector('[data-editor-list="links"]');
  const userList = contentEditor.querySelector('[data-editor-list="users"]');
  editorTranslations = structuredClone(navyContent.home.translations || {});
  editorTranslationSource = structuredClone(navyContent.home.translationSource || {});
  editorTranslationLanguage = 'ca';
  homeTexts.replaceChildren(textAreaField(editorText.presentation, 'heroIntro', navyContent.home.texts.heroIntro), textAreaField(editorText.sound, 'soundBody', navyContent.home.texts.soundBody), textAreaField(editorText.band, 'bandBody', navyContent.home.texts.bandBody));
  const seasonField = document.createElement('label');
  seasonField.innerHTML = `<span>${editorText.defaultSeason}</span>`;
  const seasonSelect = document.createElement('select');
  seasonSelect.name = 'defaultSeason';
  const seasonNames = ({ es:{ spring:'🌸 Primavera', summer:'☀️ Verano', autumn:'🍁 Otoño', winter:'❄️ Invierno' }, ca:{ spring:'🌸 Primavera', summer:'☀️ Estiu', autumn:'🍁 Tardor', winter:'❄️ Hivern' }, en:{ spring:'🌸 Spring', summer:'☀️ Summer', autumn:'🍁 Autumn', winter:'❄️ Winter' }, fr:{ spring:'🌸 Printemps', summer:'☀️ Été', autumn:'🍁 Automne', winter:'❄️ Hiver' }, it:{ spring:'🌸 Primavera', summer:'☀️ Estate', autumn:'🍁 Autunno', winter:'❄️ Inverno' } })[portalLanguage];
  seasonNames.christmas = '🎄 ' + translations[portalLanguage].christmas;
  Object.entries(seasonNames).forEach(([value, label]) => { const option = document.createElement('option'); option.value = value; option.textContent = label; option.selected = navyContent.home.settings?.defaultSeason === value; seasonSelect.append(option); });
  seasonField.append(seasonSelect);
  const playbackField = document.createElement('div');
  playbackField.className = 'editor-setting-card editor-playback-setting';
  playbackField.innerHTML = `<span id="editor-countdown-music">${countdownEditorCopy[0]}</span>`;
  const playbackControl = document.createElement('div');
  playbackControl.className = 'editor-segmented editor-countdown-modes';
  playbackControl.setAttribute('role', 'group');
  playbackControl.setAttribute('aria-labelledby', 'editor-countdown-music');
  const currentPlayback = navyContent.home.settings?.countdownPlayback || 'random-navies';
  [
    ['random-navies',countdownEditorCopy[1]],
    ['random-naviesdad',countdownEditorCopy[2]],
    ['custom',editorText.customPlayback]
  ].forEach(([value, label]) => {
    const optionLabel = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'countdownPlayback';
    input.value = value;
    input.checked = currentPlayback === value;
    const caption = document.createElement('span');
    caption.textContent = label;
    optionLabel.append(input, caption);
    playbackControl.append(optionLabel);
  });
  const initialSongField = document.createElement('label');
  initialSongField.className = 'editor-nested-setting';
  initialSongField.innerHTML = `<span>${editorText.initialSong}</span>`;
  const initialSongSelect = document.createElement('select');
  initialSongSelect.name = 'countdownSongId';
  for (const {file, title, artist} of countdownSongOptions) {
    const option = document.createElement('option');
    option.value = file;
    option.textContent = artist ? `${artist} — ${title}` : title;
    option.selected = navyContent.home.settings?.countdownSongId === file;
    initialSongSelect.append(option);
  }
  playbackField.append(playbackControl, initialSongField);
  initialSongField.append(initialSongSelect);
  const syncInitialSong = () => {
    initialSongField.hidden = !playbackControl.querySelector('[value="custom"]').checked;
    initialSongSelect.disabled = initialSongField.hidden;
  };
  playbackControl.addEventListener('change', syncInitialSong);
  syncInitialSong();
  const makeSettingsSelect = (name, title, options, current) => {
    const wrapper = document.createElement('label');
    wrapper.innerHTML = `<span>${title}</span>`;
    const select = document.createElement('select');
    select.name = name;
    options.forEach(([value, label]) => { const option = document.createElement('option'); option.value = value; option.textContent = label; option.selected = String(current) === value; select.append(option); });
    wrapper.append(select);
    return wrapper;
  };
  const countdownField = document.createElement('label');
  countdownField.className = 'editor-toggle-setting';
  const countdownTitle = document.createElement('span');
  countdownTitle.textContent = editorText.countdownSetting;
  const countdownSwitch = document.createElement('span');
  countdownSwitch.className = 'editor-switch';
  const countdownInput = document.createElement('input');
  countdownInput.type = 'checkbox';
  countdownInput.name = 'countdownEnabled';
  countdownInput.checked = navyContent.home.settings?.countdownEnabled ?? true;
  const countdownTrack = document.createElement('i');
  countdownTrack.setAttribute('aria-hidden', 'true');
  const countdownState = document.createElement('b');
  const syncCountdownState = () => { countdownState.textContent = countdownInput.checked ? editorText.enabled : editorText.disabled; };
  countdownInput.addEventListener('change', syncCountdownState);
  syncCountdownState();
  countdownSwitch.append(countdownInput, countdownTrack, countdownState);
  countdownField.append(countdownTitle, countdownSwitch);
  const volumeField = document.createElement('div');
  volumeField.className = 'editor-setting-card editor-volume-setting';
  volumeField.innerHTML = `<span>${editorText.initialVolume}</span>`;
  const volumeSlider = document.createElement('input');
  volumeSlider.type = 'range';
  volumeSlider.name = 'initialVolume';
  volumeSlider.min = '0';
  volumeSlider.max = '100';
  volumeSlider.step = '1';
  const legacyVolume = { low:22, medium:34, high:48 };
  const savedVolume = navyContent.home.settings?.initialVolume;
  volumeSlider.value = String(Number.isFinite(Number(savedVolume)) ? Math.max(0, Math.min(100, Number(savedVolume))) : (legacyVolume[savedVolume] ?? 34));
  volumeSlider.setAttribute('aria-label', editorText.initialVolume);
  const volumeValue = document.createElement('output');
  volumeValue.className = 'editor-range-value';
  const syncVolumeSlider = () => {
    volumeSlider.style.setProperty('--volume-track', `${volumeSlider.value}%`);
    volumeValue.textContent = `${volumeSlider.value}%`;
  };
  volumeSlider.addEventListener('input', syncVolumeSlider);
  syncVolumeSlider();
  const volumeLabels = document.createElement('div');
  volumeLabels.className = 'editor-volume-labels';
  volumeLabels.innerHTML = `<span>0%</span><span>100%</span>`;
  volumeField.append(volumeValue, volumeSlider, volumeLabels);
  const idleField = document.createElement('div');
  idleField.className = 'editor-setting-card editor-idle-setting';
  idleField.innerHTML = `<span>${editorText.sessionInactivity}</span>`;
  const idleSwitch = document.createElement('label');
  idleSwitch.className = 'editor-switch';
  const idleInput = document.createElement('input');
  idleInput.type = 'checkbox';
  idleInput.name = 'sessionIdleEnabled';
  idleInput.checked = navyContent.home.settings?.sessionIdleEnabled !== false;
  const idleTrack = document.createElement('i');
  idleTrack.setAttribute('aria-hidden', 'true');
  const idleState = document.createElement('b');
  idleSwitch.append(idleInput, idleTrack, idleState);
  const idleRangeWrap = document.createElement('div');
  idleRangeWrap.className = 'editor-idle-range';
  const idleRangeHead = document.createElement('div');
  idleRangeHead.innerHTML = `<span>${editorText.inactivityHours}</span>`;
  const idleValue = document.createElement('output');
  idleRangeHead.append(idleValue);
  const idleSlider = document.createElement('input');
  idleSlider.type = 'range';
  idleSlider.name = 'sessionIdleHours';
  idleSlider.min = '24';
  idleSlider.max = '168';
  idleSlider.step = '24';
  const savedIdleHours = Math.max(24, Math.min(168, Number(navyContent.home.settings?.sessionIdleHours) || 24));
  idleSlider.value = String(Math.round(savedIdleHours / 24) * 24);
  const idleMarks = document.createElement('div');
  idleMarks.className = 'editor-idle-marks';
  for (let hours = 24; hours <= 168; hours += 24) {
    const days = hours / 24;
    const mark = document.createElement('span');
    mark.textContent = `${days} ${days === 1 ? editorText.day : editorText.days}`;
    mark.style.setProperty('--mark-position', `${((days - 1) / 6) * 100}%`);
    idleMarks.append(mark);
  }
  const syncIdleSetting = () => {
    const enabled = idleInput.checked;
    idleState.textContent = enabled ? editorText.enabled : editorText.disabled;
    idleRangeWrap.classList.toggle('is-disabled', !enabled);
    idleSlider.disabled = !enabled;
    const days = Number(idleSlider.value) / 24;
    idleValue.textContent = `${days} ${days === 1 ? editorText.day : editorText.days}`;
    idleSlider.style.setProperty('--volume-track', `${((Number(idleSlider.value) - 24) / 144) * 100}%`);
  };
  idleInput.addEventListener('change', syncIdleSetting);
  idleSlider.addEventListener('input', syncIdleSetting);
  idleRangeWrap.append(idleRangeHead, idleSlider, idleMarks);
  idleField.append(idleSwitch, idleRangeWrap);
  syncIdleSetting();
  const languageNames = { ca:'Català', es:'Castellano', en:'English', fr:'Français', it:'Italiano' };
  const fallbackField = makeSettingsSelect('fallbackLanguage', editorText.fallbackLanguage, ['ca','es','en','fr','it'].map((code) => [code,languageNames[code]]), navyContent.home.settings?.fallbackLanguage || 'es');
  const faviconField = makeSettingsSelect('faviconMode', editorText.faviconMode, [['dynamic',editorText.dynamicFavicon],['static',editorText.staticFavicon]], navyContent.home.settings?.faviconMode || 'dynamic');
  const countdownDetails = document.createElement('div');
  countdownDetails.className = 'editor-setting-card editor-countdown-details';
  const countdownHeading = document.createElement('span');
  countdownHeading.textContent = countdownEditorCopy[3];
  const event = countdownEventFromHome(navyContent.home) || {};
  countdownDetails.append(countdownHeading,
    field(countdownEditorCopy[4], 'countdownName', event.name, 'text', { maxlength:'160' }),
    field(countdownEditorCopy[5], 'countdownDate', event.date, 'date'),
    field(countdownEditorCopy[6], 'countdownTime', event.time, 'time'),
    field(secondConcertTimeLabel, 'countdownSecondTime', event.secondTime, 'time'),
    field(countdownEditorCopy[7], 'countdownVenue', event.location, 'text', { maxlength:'160' }));
  const welcomeDescription = textAreaField(countdownEditorCopy[8], 'countdownWelcome', navyContent.home.texts?.countdownWelcome || '', 400);
  welcomeDescription.className = 'editor-countdown-welcome';
  const welcomeInput = welcomeDescription.querySelector('textarea');
  welcomeInput.required = false;
  welcomeInput.placeholder = translations.es.countdownWelcomeCopy;
  countdownDetails.append(welcomeDescription);
  const syncLandingOptions = () => {
    for (const element of [playbackField, volumeField, countdownDetails]) element.hidden = !countdownInput.checked;
  };
  countdownInput.addEventListener('change', syncLandingOptions);
  syncLandingOptions();
  settings.replaceChildren(seasonField, countdownField, countdownDetails, playbackField, volumeField, fallbackField, faviconField, idleField);
  concertList.replaceChildren(...navyContent.home.concerts.filter(editableConcert).map(concertEditorRow));
  memberList.replaceChildren(...navyContent.home.members.map(memberEditorRow));
  socialList.replaceChildren(...navyContent.home.socials.map(socialEditorRow));
  editorEnsembleDrafts = {
    'the-navies':orderedEditableEvents(structuredClone(navyContent.events || [])),
    'cor-band':orderedEditableEvents(structuredClone(navyContent.ensembles?.['cor-band']?.events || ensembleContent['cor-band'].events)),
    strings:orderedEditableEvents(structuredClone(navyContent.ensembles?.strings?.events || ensembleContent.strings.events))
  };
  editorEnsembleLinkDrafts = {
    'the-navies':structuredClone(navyContent.links || []),
    'cor-band':structuredClone(navyContent.ensembles?.['cor-band']?.links || []),
    strings:structuredClone(navyContent.ensembles?.strings?.links || [])
  };
  editorSpaceEnsemble = 'naviesdad';
  editorEnsembleDrafts.naviesdad = orderedEditableEvents(structuredClone(navyContent.ensembles?.naviesdad?.events || ensembleContent.naviesdad.events));
  editorEnsembleLinkDrafts.naviesdad = [];
  syncEditorEnsemblePicker();
  eventList.replaceChildren(...editorEnsembleDrafts[editorSpaceEnsemble].map(eventEditorRow));
  editorSongDrafts = { 'the-navies':structuredClone(navyContent.songs) };
  for (const [group, defaults] of Object.entries(ensembleContent)) {
    editorSongDrafts[group] = structuredClone(navyContent.ensembles?.[group]?.songs ?? defaults.songs);
  }
  songList.replaceChildren(...editorSongDrafts[editorSpaceEnsemble].map(songEditorRow));
  linkList.replaceChildren(...editorEnsembleLinkDrafts[editorSpaceEnsemble].map(linkEditorRow));
  userList.replaceChildren(...editorUsers.map(userEditorRow));
  // Older content may already have manual translations but no source snapshot.
  if (!Object.keys(editorTranslationSource).length) editorTranslationSource = translationSourceFromEditor();
  renderTranslationEditor();
  renderLiveChapters();
  editorBaselineSnapshot = captureEditorSnapshot();
  editorDirty = false;
  setEditorStatus('');
}

function readEditorSongs() {
  const usedSongIds = new Set();
  return [...contentEditor.querySelectorAll('.editor-song-row')].map((row, index) => {
    const title = row.querySelector('[name="title"]').value.trim();
    const group = editorSpaceEnsemble === 'strings' ? 'conjunt-de-cordes' : editorSpaceEnsemble;
    const prefix = group === 'the-navies' ? '' : group + '/';
    const base = row.dataset.id || prefix + (slugify(title).slice(0, 55) || `song-${index + 1}`);
    let id = base;
    let suffix = 2;
    while (usedSongIds.has(id)) id = `${base}-${suffix++}`;
    usedSongIds.add(id);
    return { id, title };
  });
}

function editorContent() {
  const homeTexts = contentEditor.querySelector('[data-editor-home-texts]');
  const defaultSeason = contentEditor.querySelector('[name="defaultSeason"]').value;
  const initialPlayback = navyContent.home.settings?.initialPlayback || 'random';
  const initialSongId = initialPlayback === 'custom' ? navyContent.home.settings.initialSongId : '';
  const countdownEnabled = contentEditor.querySelector('[name="countdownEnabled"]').checked;
  const countdownPlayback = contentEditor.querySelector('[name="countdownPlayback"]:checked').value;
  const countdownSongId = countdownPlayback === 'custom' ? contentEditor.querySelector('[name="countdownSongId"]').value : '';
  const event = readCountdownEventFields();
  const implicitEvent = !navyContent.home.settings?.countdownEvent && countdownEventFromHome(navyContent.home);
  const usesFeatured = implicitEvent && Object.keys(event).every(key => event[key] === (implicitEvent[key] || ''));
  const countdownEvent = !usesFeatured && Object.values(event).some(Boolean) ? event : null;
  const initialVolume = Math.max(0, Math.min(100, Number(contentEditor.querySelector('[name="initialVolume"]').value) || 0));
  const sessionIdleEnabled = contentEditor.querySelector('[name="sessionIdleEnabled"]').checked;
  const sessionIdleHours = Math.max(24, Math.min(168, Number(contentEditor.querySelector('[name="sessionIdleHours"]').value) || 24));
  const fallbackLanguage = contentEditor.querySelector('[name="fallbackLanguage"]').value;
  const faviconMode = contentEditor.querySelector('[name="faviconMode"]').value;
  const concerts = [...contentEditor.querySelectorAll('.editor-concert-row')].map((row, index) => ({
    id:row.dataset.id || `${slugify(row.querySelector('[name="name"]').value)}-${Date.now()}-${index}`,
    name:row.querySelector('[name="name"]').value.trim(),
    day:row.querySelector('[name="day"]').value ? String(Number(row.querySelector('[name="day"]').value)) : '',
    month:row.querySelector('[name="month"]').value,
    year:row.querySelector('[name="year"]').value,
    time:row.querySelector('[name="time"]').value,
    secondTime:row.querySelector('[name="secondTime"]').value,
    location:row.querySelector('[name="location"]').value.trim(),
    showSoon:row.querySelector('[name="showSoon"]').checked,
    status:navyContent.home.concerts.some(concert => !editableConcert(concert)) ? 'soon' : index === 0 ? 'next' : 'soon'
  }));
  const members = [...contentEditor.querySelectorAll('.editor-member-row')].map((row) => ({
    id:row.dataset.id,
    instrument:row.querySelector('[name="instrument"]').value.trim(),
    title:row.querySelector('[name="title"]').value.trim(),
    dialogTitle:row.querySelector('[name="title"]').value.trim(),
    summary:row.querySelector('[name="summary"]').value.trim(),
    bio:row.querySelector('[name="bio"]').value.trim(),
    socialLabel:row.querySelector('[name="socialLabel"]').value.trim(),
    socialUrl:row.querySelector('[name="socialUrl"]').value.trim(),
    socialLabel2:row.querySelector('[name="socialLabel2"]')?.value.trim() || '',
    socialUrl2:row.querySelector('[name="socialUrl2"]')?.value.trim() || '',
    socialLabel3:row.querySelector('[name="socialLabel3"]')?.value.trim() || '',
    socialUrl3:row.querySelector('[name="socialUrl3"]')?.value.trim() || ''
  }));
  const usedSocialIds = new Set();
  const socials = [...contentEditor.querySelectorAll('.editor-social-row')].map((row, index) => {
    const label = row.querySelector('[name="label"]').value.trim();
    let id = row.dataset.id || slugify(label);
    while (usedSocialIds.has(id)) id = `${slugify(label)}-${index + 1}`;
    usedSocialIds.add(id);
    return { id, label, url:row.querySelector('[name="url"]').value.trim() };
  });
  const readEventRows = () => orderedEditableEvents([...contentEditor.querySelectorAll('.editor-event-row')].map(eventFromEditorRow));
  editorEnsembleDrafts[editorSpaceEnsemble] = readEventRows();
  const events = editorEnsembleDrafts['the-navies'];
  editorSongDrafts[editorSpaceEnsemble] = readEditorSongs();
  const songs = editorSongDrafts['the-navies'];
  const readLinkRows = () => {
    const usedLinkIds = new Set();
    return [...contentEditor.querySelectorAll('.editor-link-row')].map((row, index) => {
    const label = row.querySelector('[name="label"]').value.trim();
    let id = row.dataset.id || slugify(label);
    while (usedLinkIds.has(id)) id = `${slugify(label)}-${index + 1}`;
    usedLinkIds.add(id);
      return { id, label, url:row.querySelector('[name="url"]').value.trim() };
    });
  };
  editorEnsembleLinkDrafts[editorSpaceEnsemble] = readLinkRows();
  const links = editorEnsembleLinkDrafts['the-navies'];
  const chapters = [...contentEditor.querySelectorAll('.editor-live-chapter')].map(row => {
    const [minutes, seconds] = row.querySelector('[name="liveChapterTime"]').value.split(':').map(Number);
    return { title:row.querySelector('[name="liveChapterTitle"]').value.trim(), seconds:minutes*60+seconds };
  }).sort((a,b)=>a.seconds-b.seconds);
  return { home:{ settings:{ defaultSeason, initialPlayback, initialSongId, countdownEnabled, countdownPlayback, countdownSongId, countdownEvent, initialVolume, sessionIdleEnabled, sessionIdleHours, fallbackLanguage, faviconMode }, live:{...navyContent.home.live,chapters}, texts:{ heroIntro:homeTexts.querySelector('[name="heroIntro"]').value.trim(), soundBody:homeTexts.querySelector('[name="soundBody"]').value.trim(), bandBody:homeTexts.querySelector('[name="bandBody"]').value.trim(), countdownWelcome:contentEditor.querySelector('[name="countdownWelcome"]').value.trim() }, translations:structuredClone(editorTranslations), translationSource:structuredClone(editorTranslationSource), concerts:[...navyContent.home.concerts.filter(concert => !editableConcert(concert)), ...concerts], members, socials }, events, ensembles:{ 'cor-band':{ events:editorEnsembleDrafts['cor-band'], links:editorEnsembleLinkDrafts['cor-band'] }, strings:{ events:editorEnsembleDrafts.strings, links:editorEnsembleLinkDrafts.strings } }, songs, links };
}

function syncEditorAccess() {
  const isPau = localStorage.getItem('navies-member-session') === 'pauescobedo';
  const canEdit = Boolean(isPau && contentSession());
  editContentButton.hidden = !canEdit;
  if (!canEdit) {
    document.documentElement.classList.remove('editor-route-pending');
    closeContentEditor(true, true);
    if (location.hash === '#edicion' || location.hash === '#edicion-del-sitio') history.replaceState({ route:'espacio-navy' }, '', '#navy');
  }
}

function selectEditorPage(route) {
  const page = ['home','space','general','translations'].includes(route) ? route : route === 'espacio-navy' ? 'space' : 'home';
  sessionStorage.setItem('navies-editor-page', page);
  contentEditor.querySelectorAll('[data-editor-tab]').forEach((item) => item.setAttribute('aria-pressed', String(item.dataset.editorTab === page)));
  contentEditor.querySelectorAll('[data-editor-page]').forEach((item) => { item.hidden = item.dataset.editorPage !== page; });
  const activeTab = contentEditor.querySelector(`[data-editor-tab="${page}"]`);
  editorMobileToggle.querySelector('span').textContent = activeTab?.textContent || editorText.home;
  syncEditorSectionNav(page);
}

editContentButton.addEventListener('click', async (event) => {
  event.preventDefault();
  if (!contentSession()) return syncEditorAccess();
  const menuToggle = document.querySelector('.menu-toggle');
  if (menuToggle?.getAttribute('aria-expanded') === 'true') menuToggle.click();
  const reopeningEditor = location.hash === '#edicion' || location.hash === '#edicion-del-sitio';
  const storedEditorPage = sessionStorage.getItem('navies-editor-page');
  editorOriginRoute = document.documentElement.dataset.route || 'home';
  const initialEditorPage = reopeningEditor && ['home','space','general','translations'].includes(storedEditorPage)
    ? storedEditorPage
    : editorOriginRoute === 'espacio-navy' ? 'space' : 'home';
  if (!navyContent) await loadNavyContent();
  if (!navyContent) {
    document.documentElement.classList.remove('editor-route-pending');
    setEditorStatus(editorText.loadError);
    return;
  }
  await loadEditorUsers();
  populateEditor();
  editContentButton.classList.add('active');
  selectEditorPage(initialEditorPage);
  dashboard.hidden = true;
  document.querySelectorAll('#main-nav a').forEach((link) => link.classList.toggle('active', link === editContentButton));
  if (editorOriginRoute !== 'espacio-navy') window.naviesShowEditorHost?.();
  else if (location.hash !== '#edicion') window.naviesMarkEditorRoute?.();
  window.setTimeout(() => {
    document.documentElement.classList.remove('editor-route-pending');
    contentEditorOpen = true;
    dashboard.hidden = true;
    contentEditor.hidden = false;
    editContentButton.classList.add('active');
    window.scrollTo({ top:0, behavior:'smooth' });
    requestAnimationFrame(() => contentEditor.classList.add('is-visible'));
    document.querySelectorAll('#main-nav a').forEach((link) => link.classList.toggle('active', link === editContentButton));
    document.title = `${editorText.siteEditing} — The Navies`;
  }, editorOriginRoute === 'espacio-navy' ? 0 : 240);
});

function closeContentEditor(immediate = false, restoreOrigin = false) {
  if (!contentEditorOpen && contentEditor.hidden) return;
  contentEditorOpen = false;
  contentEditor.classList.remove('is-visible');
  const finish = () => {
    contentEditor.hidden = true;
    if (window.naviesCurrentMember?.()) dashboard.hidden = false;
    if (restoreOrigin && editorOriginRoute !== (document.documentElement.dataset.route || 'home')) {
      window.naviesRestoreEditorRoute?.(editorOriginRoute);
      return;
    }
    const currentRoute = document.documentElement.dataset.route || editorOriginRoute || 'espacio-navy';
    document.querySelectorAll('#main-nav a').forEach((link) => link.classList.toggle('active', link.dataset.route === currentRoute));
    window.scrollTo({ top:0, behavior:immediate ? 'instant' : 'smooth' });
  };
  if (immediate) finish();
  else window.setTimeout(finish, 260);
}

contentEditor.querySelectorAll('[data-editor-tab]').forEach((button) => {
  button.addEventListener('click', () => {
    sessionStorage.setItem('navies-editor-page', button.dataset.editorTab);
    contentEditor.querySelectorAll('[data-editor-tab]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    contentEditor.querySelectorAll('[data-editor-page]').forEach((page) => { page.hidden = page.dataset.editorPage !== button.dataset.editorTab; });
    editorMobileToggle.querySelector('span').textContent = button.textContent;
    editorTabs.classList.remove('is-mobile-open');
    editorMobileToggle.setAttribute('aria-expanded','false');
    syncEditorSectionNav(button.dataset.editorTab);
    editorSectionPendingIndex = 0;
    window.clearTimeout(editorSectionPendingTimer);
    editorSectionPendingTimer = window.setTimeout(() => {
      editorSectionPendingIndex = null;
      updateEditorSectionActive();
    }, 1400);
    window.scrollTo({ top:0, behavior:'smooth' });
  });
});

editorMobileToggle.addEventListener('click', () => {
  const open = !editorTabs.classList.contains('is-mobile-open');
  editorTabs.classList.toggle('is-mobile-open', open);
  editorMobileToggle.setAttribute('aria-expanded', String(open));
});

window.addEventListener('navies-route-change', (event) => {
  editContentButton.classList.remove('active');
  if (!contentEditorOpen) return;
  contentEditorOpen = false;
  contentEditor.classList.remove('is-visible');
  contentEditor.hidden = true;
  dashboard.hidden = event.detail?.route !== 'espacio-navy';
});

contentEditor.addEventListener('click', (event) => {
  const translationLanguage = event.target.closest('[data-translation-language]');
  if (translationLanguage) {
    editorTranslationLanguage = translationLanguage.dataset.translationLanguage;
    renderTranslationEditor();
    return;
  }
  const translateButton = event.target.closest('[data-editor-translate]');
  if (translateButton) {
    translateEditorContent({ button:translateButton });
    return;
  }
  const ensembleToggle = event.target.closest('.editor-ensemble-toggle');
  if (ensembleToggle) {
    const picker = ensembleToggle.closest('.editor-ensemble-picker');
    const willOpen = !picker.classList.contains('is-open');
    picker.classList.toggle('is-open', willOpen);
    ensembleToggle.setAttribute('aria-expanded', String(willOpen));
    const menu = picker.querySelector('.editor-ensemble-menu');
    menu.setAttribute('aria-hidden', String(!willOpen));
    menu.inert = !willOpen;
    return;
  }
  if (!event.target.closest('.editor-ensemble-picker')) closeEditorEnsemblePicker();
  const passwordToggle = event.target.closest('[data-password-toggle]');
  if (passwordToggle) {
    const input = passwordToggle.closest('.editor-password-field').querySelector('input');
    input.type = input.type === 'password' ? 'text' : 'password';
    passwordToggle.classList.toggle('is-visible', input.type === 'text');
    return;
  }
  const ensembleButton = event.target.closest('[data-editor-ensemble]');
  if (ensembleButton && ensembleButton.dataset.editorEnsemble !== editorSpaceEnsemble) {
    editorEnsembleDrafts[editorSpaceEnsemble] = orderedEditableEvents([...contentEditor.querySelectorAll('.editor-event-row')].map(eventFromEditorRow));
    editorEnsembleLinkDrafts[editorSpaceEnsemble] = [...contentEditor.querySelectorAll('.editor-link-row')].map((row, index) => ({ id:row.dataset.id || `link-${index + 1}`, label:row.querySelector('[name="label"]').value.trim(), url:row.querySelector('[name="url"]').value.trim() }));
    editorSongDrafts[editorSpaceEnsemble] = readEditorSongs();
    editorSpaceEnsemble = ensembleButton.dataset.editorEnsemble;
    contentEditor.querySelector('[data-editor-list="songs"]').replaceChildren(...editorSongDrafts[editorSpaceEnsemble].map(songEditorRow));
    contentEditor.querySelector('[data-editor-ensemble-current]').textContent = editorEnsembleNames[editorSpaceEnsemble];
    closeEditorEnsemblePicker();
    window.setTimeout(syncEditorEnsemblePicker, 400);
    contentEditor.querySelector('[data-editor-list="events"]').replaceChildren(...editorEnsembleDrafts[editorSpaceEnsemble].map(eventEditorRow));
    contentEditor.querySelector('[data-editor-list="links"]').replaceChildren(...editorEnsembleLinkDrafts[editorSpaceEnsemble].map(linkEditorRow));
    refreshEditorDirty();
    return;
  }
  const add = event.target.closest('[data-editor-add]');
  if (add) {
    const kind = add.dataset.editorAdd;
    const list = contentEditor.querySelector(`[data-editor-list="${kind}s"]`);
    const row = kind === 'event' ? eventEditorRow({ type:'rehearsal', name:'', date:localToday(), time:'17:30', location:'' }) : kind === 'song' ? songEditorRow() : kind === 'concert' ? concertEditorRow({ name:editorText.newConcert, day:'', month:'12', year:String(new Date().getFullYear()), time:'', location:'', showSoon:true, status:'soon' }) : kind === 'social' ? socialEditorRow() : kind === 'user' ? userEditorRow({ access:[] }) : linkEditorRow();
    list.append(row);
    if (kind === 'event') sortEventEditorRows(list);
    refreshEditorDirty();
    row.scrollIntoView({ behavior:'smooth', block:'center' });
    return;
  }
  const action = event.target.closest('[data-editor-action]');
  if (!action) return;
  const row = action.closest('.editor-row');
  if (action.dataset.editorAction === 'remove') {
    if (window.confirm(editorText.confirmDelete)) { row.remove(); refreshEditorDirty(); }
  } else if (action.dataset.editorAction === 'up' && row.previousElementSibling) {
    row.parentNode.insertBefore(row, row.previousElementSibling);
    refreshEditorDirty();
  } else if (action.dataset.editorAction === 'down' && row.nextElementSibling) {
    row.parentNode.insertBefore(row.nextElementSibling, row);
    refreshEditorDirty();
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.editor-ensemble-picker')) closeEditorEnsemblePicker();
  if (!event.target.closest('.content-editor-mobile-toggle,.content-editor-tabs')) {
    editorTabs.classList.remove('is-mobile-open');
    editorMobileToggle.setAttribute('aria-expanded','false');
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeEditorEnsemblePicker();
});

editorForm.addEventListener('input', refreshEditorDirty);
editorForm.addEventListener('change', (event) => {
  if (event.target.matches('.editor-event-row [name="date"],.editor-event-row [name="time"]')) {
    const list = event.target.closest('[data-editor-list="events"]');
    if (list) sortEventEditorRows(list);
  }
  refreshEditorDirty();
});

async function saveEditorChanges(translateBeforeSave = false) {
  editorStatusAction = translateBeforeSave ? 'translate' : 'save';
  const session = contentSession();
  if (!session) {
    setEditorStatus(editorText.expired);
    syncEditorAccess();
    return false;
  }
  const event = readCountdownEventFields();
  if (Object.values(event).some(Boolean) && !(event.name && event.date && event.time)) {
    setEditorStatus(({
      es:'Completa el nombre, la fecha y la hora del concierto de la cuenta atrás.',
      ca:'Completa el nom, la data i l’hora del concert del compte enrere.',
      en:'Enter a name, date and time for the countdown concert.',
      fr:'Renseignez le nom, la date et l’heure du concert.',
      it:'Inserisci nome, data e ora del concerto.'
    })[portalLanguage]);
    return false;
  }
  const saveButtons = [...contentEditor.querySelectorAll('.editor-save')];
  saveButtons.forEach((button) => { button.disabled = true; });
  setEditorStatus(editorText.saving);
  try {
    if (translateBeforeSave) {
      const translated = await translateEditorContent({ quiet:true });
      if (!translated) return false;
      setEditorStatus(editorText.saving);
    }
    const contentToSave = editorContent();
    contentToSave.ensembles.naviesdad = { events:editorEnsembleDrafts.naviesdad, links:[] };
    for (const [group, ensemble] of Object.entries(contentToSave.ensembles)) ensemble.songs = editorSongDrafts[group];
    const response = await fetch(`${portalApiUrl}/content`, {
      method:'PUT',
      headers:{ 'Content-Type':'application/json', Authorization:`Bearer ${session.token}` },
      body:JSON.stringify({ content:contentToSave })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'save_failed');
    const welcomeText = contentToSave.home.texts.countdownWelcome;
    if (welcomeText && result.content?.home?.texts?.countdownWelcome !== welcomeText) throw new Error('worker_update_required');
    const savedSettings = result.content?.home?.settings || {};
    const expectedSettings = contentToSave.home.settings;
    const legacyCountdown = { countdownPlayback:'random-navies', countdownSongId:'', countdownEvent:null };
    for (const [key, expected] of Object.entries(expectedSettings)) {
      const actual = Object.hasOwn(savedSettings, key) ? savedSettings[key] : legacyCountdown[key];
      const matches = key === 'countdownEvent' && expected && actual
        ? Object.keys(expected).every(field => expected[field] === (actual[field] ?? (field === 'secondTime' ? '' : undefined)))
        : expected === actual;
      if (!matches) {
        throw new Error(Object.hasOwn(legacyCountdown, key) && !Object.hasOwn(savedSettings, key)
          ? 'worker_update_required' : 'settings_not_saved');
      }
    }
    const savedConcerts = result.content?.home?.concerts || [];
    if (contentToSave.home.concerts.some(concert => concert.secondTime &&
      !savedConcerts.some(saved => saved.id === concert.id && saved.secondTime === concert.secondTime))) {
      throw new Error('worker_update_required');
    }
    const usersResponse = await fetch(`${portalApiUrl}/users`, {
      method:'PUT',
      headers:{ 'Content-Type':'application/json', Authorization:`Bearer ${session.token}` },
      body:JSON.stringify({ users:usersFromEditor() })
    });
    const usersResult = await usersResponse.json().catch(() => ({}));
    if (!usersResponse.ok) throw new Error(usersResult.error || 'users_failed');
    editorNvaEnabled = usersResult.nvaEnabled === true;
    editorUsers = sortEditorUsers(usersResult.users || []);
    contentEditor.querySelector('[data-editor-list="users"]').replaceChildren(...editorUsers.map(userEditorRow));
    const currentUser = editorUsers.find((user) => user.username === window.naviesCurrentMember?.());
    if (currentUser) {
      try {
        const auth = JSON.parse(localStorage.getItem('navies-member-auth'));
        auth.member.access = currentUser.access;
        auth.member.name = currentUser.name;
        localStorage.setItem('navies-member-auth', JSON.stringify(auth));
        syncEnsembleAccess();
      } catch (_) {}
    }
    await window.naviesRefreshMember?.();
    renderNavyContent(result.content);
    editorBaselineSnapshot = captureEditorSnapshot();
    editorDirty = false;
    setEditorStatus(editorText.saved, true);
    return true;
  } catch (error) {
    const workerUpdate = ({
      es:'Actualiza el Worker de Cloudflare para guardar los ajustes de la cuenta atrás.',
      ca:'Actualitza el Worker de Cloudflare per desar els ajustos del compte enrere.',
      en:'Update the Cloudflare Worker to save the countdown settings.',
      fr:'Mettez à jour le Worker Cloudflare pour enregistrer les réglages du compte à rebours.',
      it:'Aggiorna il Worker Cloudflare per salvare le impostazioni del conto alla rovescia.'
    })[portalLanguage];
    setEditorStatus(error.message === 'invalid_session' ? editorText.expiredAgain
      : error.message === 'worker_update_required' ? workerUpdate
      : error.message === 'password_required' ? accountTypeCopy[4]
      : ['nva_account_not_found','nva_account_already_linked'].includes(error.message) ? nvaEditorCopy[5] : editorText.saveError);
    return false;
  } finally {
    saveButtons.forEach((button) => { button.disabled = false; });
  }
}

editorForm.addEventListener('invalid', (event) => {
  editorStatusAction = 'save';
  setEditorStatus(event.target.validationMessage || editorText.saveError);
}, true);

editorForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  await saveEditorChanges(false);
});

contentEditor.querySelector('.editor-save-translate').addEventListener('click', async () => {
  await saveEditorChanges(true);
});

let editorExitResolver = null;
function resolveEditorExit(result) {
  if (editorExitDialog.open) editorExitDialog.close();
  const resolve = editorExitResolver;
  editorExitResolver = null;
  resolve?.(result);
}

editorExitDialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  resolveEditorExit(false);
});
editorExitDialog.addEventListener('click', (event) => {
  if (event.target === editorExitDialog) resolveEditorExit(false);
});
editorExitDialog.querySelectorAll('[data-editor-exit]').forEach((button) => button.addEventListener('click', async () => {
  const action = button.dataset.editorExit;
  if (action === 'cancel') return resolveEditorExit(false);
  if (action === 'discard') {
    editorDirty = false;
    return resolveEditorExit(true);
  }
  const buttons = [...editorExitDialog.querySelectorAll('button')];
  buttons.forEach((item) => { item.disabled = true; });
  const saved = await saveEditorChanges();
  buttons.forEach((item) => { item.disabled = false; });
  resolveEditorExit(saved);
}));

window.naviesRequestEditorExit = () => {
  if (!contentEditorOpen || !editorDirty) return Promise.resolve(true);
  if (editorExitResolver) return Promise.resolve(false);
  editorExitDialog.showModal();
  return new Promise((resolve) => { editorExitResolver = resolve; });
};

window.addEventListener('beforeunload', (event) => {
  if (!contentEditorOpen || !editorDirty) return;
  event.preventDefault();
  event.returnValue = '';
});

window.addEventListener('navies-admin-change', syncEditorAccess);
window.addEventListener('navies-auth-change', syncEditorAccess);
window.setInterval(syncEditorAccess, 1000);
loadNavyContent();
window.naviesRefreshMember?.();

let lastPortalLogin;
let portalTransitionTimer;
let contentEditorOpen = false;
let editorOriginRoute = 'espacio-navy';

function applyPortalState(isLoggedIn) {
  loginPanel.hidden = isLoggedIn;
  dashboard.hidden = !isLoggedIn || contentEditorOpen;
  if (!isLoggedIn) contentEditor.hidden = true;
  document.querySelector('.space-shell').classList.toggle('is-authenticated', isLoggedIn);
}

function syncPortal() {
  const member = window.naviesCurrentMember?.();
  const isLoggedIn = Boolean(member);
  if (isLoggedIn) memberName.textContent = window.naviesMemberName(member);
  syncEnsembleAccess();

  if (lastPortalLogin === isLoggedIn) return;
  const firstSync = lastPortalLogin === undefined;
  lastPortalLogin = isLoggedIn;
  if (firstSync) {
    applyPortalState(isLoggedIn);
    return;
  }

  clearTimeout(portalTransitionTimer);
  spaceEntry.classList.remove('portal-leaving');
  dashboard.classList.remove('portal-leaving');
  const outgoing = isLoggedIn ? spaceEntry : dashboard;
  const incoming = isLoggedIn ? dashboard : spaceEntry;
  if (outgoing.hidden) {
    applyPortalState(isLoggedIn);
    return;
  }

  outgoing.classList.add('portal-leaving');
  portalTransitionTimer = setTimeout(() => {
    outgoing.classList.remove('portal-leaving');
    applyPortalState(isLoggedIn);
    incoming.classList.remove('portal-entering');
    void incoming.offsetWidth;
    incoming.classList.add('portal-entering');
    incoming.addEventListener('animationend', () => incoming.classList.remove('portal-entering'), { once:true });
  }, 210);
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  if (await window.naviesLogin(data.get('username'), data.get('password'))) {
    loginError.textContent = '';
    event.currentTarget.reset();
    if (window.matchMedia('(max-width: 900px)').matches) {
      requestAnimationFrame(() => window.scrollTo({ top:0, left:0, behavior:'instant' }));
    }
  } else {
    loginError.textContent = window.naviesLoginError();
  }
});

function refreshOpenNavySpace() {
  if (document.visibilityState !== 'visible' || document.documentElement.dataset.route !== 'espacio-navy'
    || location.hash === '#edicion' || location.hash === '#edicion-del-sitio'
    || !window.naviesCurrentMember?.() || dashboard.hidden
    || Date.now() - lastNavyFetchAt < navyRefreshInterval) return;
  loadNavyContent({ silent:Boolean(navyContent) });
}

window.addEventListener('navies-auth-change', syncPortal);
window.addEventListener('focus', refreshOpenNavySpace);
document.addEventListener('visibilitychange', refreshOpenNavySpace);
window.addEventListener('navies-route-change', () => requestAnimationFrame(refreshOpenNavySpace));
window.setInterval(refreshOpenNavySpace, navyRefreshInterval);
syncPortal();
syncEditorAccess();
if ((location.hash === '#edicion' || location.hash === '#edicion-del-sitio') && !editContentButton.hidden) {
  requestAnimationFrame(() => editContentButton.click());
}
