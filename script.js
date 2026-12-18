/* RetroHub 2.8 - interactions */
(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const cards=$$('#emulatorsGrid .card'), original=[...cards];
const cardName=c=>$('h3',c)?.textContent.trim()||'';
let favorites=[];
try{const saved=JSON.parse(localStorage.getItem('retrohub-favorites')||'[]');if(Array.isArray(saved))favorites=saved.filter(v=>typeof v==='string');}catch{}
let query='',category='all',onlyFavorites=false,lastFocus=null;
function toast(message){const container=$('#toastContainer');if(!container)return;const el=document.createElement('div');el.className='toast show';el.textContent=message;container.append(el);setTimeout(()=>el.remove(),3500)}
window.showToast=toast;
function refresh(){let count=0;for(const card of cards){const categories=(card.dataset.category||'').split(/\s+/);const visible=(!query||card.textContent.toLocaleLowerCase('es').includes(query))&&(category==='all'||categories.includes(category))&&(!onlyFavorites||favorites.includes(cardName(card)));card.hidden=!visible;if(visible)count++}if($('#resultsCount'))$('#resultsCount').textContent=`${count} de ${cards.length} elementos`;if($('#emptyResults'))$('#emptyResults').hidden=count>0}
function refreshFavorites(){for(const button of $$('#emulatorsGrid [onclick*="toggleFavorite"]')){const active=favorites.includes(cardName(button.closest('.card')));button.setAttribute('aria-pressed',String(active));button.setAttribute('aria-label',active?'Quitar de favoritos':'Añadir a favoritos');const icon=$('i',button);if(icon)icon.className=active?'fas fa-heart':'far fa-heart'}}
window.toggleFavorite=button=>{const name=cardName(button.closest('.card'));if(!name)return;favorites=favorites.includes(name)?favorites.filter(x=>x!==name):[...favorites,name];try{localStorage.setItem('retrohub-favorites',JSON.stringify(favorites))}catch{toast('No se pudieron guardar los favoritos')}refreshFavorites();refresh();toast(favorites.includes(name)?'Añadido a favoritos':'Eliminado de favoritos')};
$$('.filter-tab[data-filter]').forEach(tab=>tab.addEventListener('click',()=>{category=tab.dataset.filter;$$('.filter-tab[data-filter]').forEach(t=>{t.classList.toggle('active',t===tab);t.setAttribute('aria-pressed',String(t===tab))});refresh()}));
$('#favoritesFilter')?.addEventListener('click',e=>{onlyFavorites=!onlyFavorites;e.currentTarget.setAttribute('aria-pressed',String(onlyFavorites));refresh()});
$('#sortCards')?.addEventListener('change',e=>{const grid=$('#emulatorsGrid');if(!grid)return;const sorted=[...original].sort((a,b)=>e.target.value==='az'?cardName(a).localeCompare(cardName(b),'es'):e.target.value==='za'?cardName(b).localeCompare(cardName(a),'es'):original.indexOf(a)-original.indexOf(b));sorted.forEach(card=>grid.append(card));refresh()});
const overlay=$('#searchOverlay'),input=$('#searchInput'),suggestions=$('#searchSuggestions');
function openSearch(){if($('#consoleSearch')){$('#consoleSearch').focus();$('#consoleSearch').scrollIntoView({block:'center',behavior:'smooth'});return}overlay?.classList.add('active');input?.focus()}
function closeSearch(){overlay?.classList.remove('active');suggestions?.classList.remove('active')}
$('#searchToggle')?.addEventListener('click',openSearch);$('#searchClose')?.addEventListener('click',closeSearch);overlay?.addEventListener('click',e=>{if(e.target===overlay)closeSearch()});
$('#searchBtn')?.addEventListener('click',()=>{closeSearch();$('#emulators')?.scrollIntoView({behavior:'smooth'})});
input?.addEventListener('input',()=>{query=input.value.trim().toLocaleLowerCase('es');refresh();if(!suggestions)return;suggestions.replaceChildren();if(!query){suggestions.classList.remove('active');return}const matches=cards.filter(c=>c.textContent.toLocaleLowerCase('es').includes(query)).slice(0,6);for(const card of matches){const button=document.createElement('button');button.type='button';button.className='suggestion-item';button.textContent=cardName(card);button.addEventListener('click',()=>{input.value=cardName(card);query=input.value.toLocaleLowerCase('es');refresh();closeSearch();card.scrollIntoView({behavior:'smooth',block:'center'})});suggestions.append(button)}if(!matches.length){const msg=document.createElement('div');msg.className='suggestion-item';msg.textContent='Sin resultados';suggestions.append(msg)}suggestions.classList.add('active')});
const menu=$('#navigation'),toggle=$('#menuToggle');function closeMenu(){menu?.classList.remove('active');toggle?.classList.remove('active');toggle?.setAttribute('aria-expanded','false')}
toggle?.addEventListener('click',()=>{const active=!menu.classList.contains('active');menu.classList.toggle('active',active);toggle.classList.toggle('active',active);toggle.setAttribute('aria-expanded',String(active))});$$('#navigation a').forEach(a=>a.addEventListener('click',closeMenu));
function closeModal(){const modal=$('#quickViewModal');if(modal?.classList.contains('active')){modal.classList.remove('active');lastFocus?.focus()}}window.closeModal=closeModal;$('#modalClose')?.addEventListener('click',closeModal);$('#quickViewModal')?.addEventListener('click',e=>{if(e.target.id==='quickViewModal')closeModal()});
for(const card of $$('#emulatorsGrid .emulator-card')){const actions=$('.card-actions',card);if(!actions)continue;const button=document.createElement('button');button.type='button';button.className='btn btn-details';button.textContent='Detalles';button.addEventListener('click',()=>{const modal=$('#quickViewModal'),body=$('#modalBody');if(!modal||!body)return;lastFocus=button;$('#modalTitle').textContent=cardName(card);body.replaceChildren();const description=document.createElement('p');description.textContent=$('.card-content p',card)?.textContent.trim()||'Sin descripción';body.append(description);const link=$('.card-actions a[href]',card);if(link){const a=document.createElement('a');a.href=link.href;a.target='_blank';a.rel='noopener noreferrer';a.className='btn btn-primary';a.textContent='Visitar sitio del proyecto ↗';body.append(a)}modal.classList.add('active');$('#modalClose')?.focus()});actions.append(button)}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}if(e.key==='Escape'){closeSearch();closeModal();closeMenu()}});
const playlists = {
  synthwave: [
    {
      title: 'Nightcall',
      artist: 'Kavinsky',
      mp3: 'audio/synthwave/nightcall.mp3',
      flac: 'audio/synthwave/nightcall.flac'
    },
    {
      title: 'Resonance',
      artist: 'HOME',
      mp3: 'audio/synthwave/resonance.mp3',
      flac: 'audio/synthwave/resonance.flac'
    }
  ],
  retro: [
    {
      title: 'Green Hill Zone',
      artist: 'Sonic The Hedgehog',
      mp3: 'audio/retro/green-hill-zone.mp3',
      flac: 'audio/retro/green-hill-zone.flac'
    },
    {
      title: 'Korobeiniki (Theme A)',
      artist: 'Tetris',
      mp3: 'audio/retro/tetris-theme.mp3',
      flac: 'audio/retro/tetris-theme.flac'
    }
  ]
};

const audio = new Audio();
audio.volume = 0.5;
audio.preload = 'metadata';

let activePlaylist = 'synthwave';
let current = 0;
let loop = false;

const fmtTime = s => {
  if (!Number.isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
};

function renderPlaylist() {
  const list = $('#playlistList');
  if (!list) return;
  list.replaceChildren();
  playlists[activePlaylist].forEach((track, i) => {
    const li = document.createElement('li');
    li.textContent = `${i + 1}. ${track.title} — ${track.artist}`;
    if (i === current) li.classList.add('playing');
    li.addEventListener('click', () => {
      current = i;
      loadTrack();
      play();
    });
    list.append(li);
  });
}

function loadTrack() {
  const track = playlists[activePlaylist][current];
  // Reproduce FLAC si el navegador lo soporta y existe, si no usa MP3
  audio.src = track.mp3;
  if ($('#trackTitle')) $('#trackTitle').textContent = track.title;
  if ($('.track-artist')) $('.track-artist').textContent = track.artist;

  const cleanName = `${track.title} - ${track.artist}`;
  const dlMp3 = $('#downloadMp3Btn');
  const dlFlac = $('#downloadFlacBtn');
  if (dlMp3) {
    dlMp3.href = track.mp3;
    dlMp3.download = `${cleanName}.mp3`;
  }
  if (dlFlac) {
    dlFlac.href = track.flac;
    dlFlac.download = `${cleanName}.flac`;
  }

  if ($('#progressBar')) $('#progressBar').value = 0;
  if ($('#currentTime')) $('#currentTime').textContent = '0:00';
  if ($('#totalDuration')) $('#totalDuration').textContent = '0:00';
  renderPlaylist();
}

function updatePlay() {
  const i = $('#playPauseBtn i');
  if (i) i.className = audio.paused ? 'fas fa-play' : 'fas fa-pause';
}

async function play() {
  try {
    await audio.play();
  } catch {
    toast('No se pudo cargar el audio. Comprueba la carpeta audio/.');
  }
  updatePlay();
}

function changeTrack(delta, auto = false) {
  const list = playlists[activePlaylist];
  const playing = auto || !audio.paused;
  current = (current + delta + list.length) % list.length;
  loadTrack();
  if (playing) play();
  else updatePlay();
}

$$('.playlist-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const nextList = btn.dataset.playlist;
    if (!playlists[nextList] || nextList === activePlaylist) return;
    activePlaylist = nextList;
    current = 0;
    $$('.playlist-tab').forEach(b => b.classList.toggle('active', b === btn));
    const wasPlaying = !audio.paused;
    loadTrack();
    if (wasPlaying) play();
  });
});

$('#playPauseBtn')?.addEventListener('click', () => {
  if (audio.paused) play();
  else audio.pause();
  updatePlay();
});
$('#prevBtn')?.addEventListener('click', () => changeTrack(-1));
$('#nextBtn')?.addEventListener('click', () => changeTrack(1));
$('#loopBtn')?.addEventListener('click', e => {
  loop = !loop;
  audio.loop = loop;
  e.currentTarget.classList.toggle('active', loop);
});
$('#volumeSlider')?.addEventListener('input', e => {
  audio.volume = Math.max(0, Math.min(1, Number(e.target.value) || 0));
});
$('#progressBar')?.addEventListener('input', e => {
  if (audio.duration) {
    audio.currentTime = (Number(e.target.value) / 100) * audio.duration;
  }
});

audio.addEventListener('loadedmetadata', () => {
  if ($('#totalDuration')) $('#totalDuration').textContent = fmtTime(audio.duration);
});
audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  if ($('#progressBar')) $('#progressBar').value = (audio.currentTime / audio.duration) * 100;
  if ($('#currentTime')) $('#currentTime').textContent = fmtTime(audio.currentTime);
});
audio.addEventListener('ended', () => {
  if (!loop) changeTrack(1, true);
});
audio.addEventListener('play', updatePlay);
audio.addEventListener('pause', updatePlay);

$('#playerToggle')?.addEventListener('click', e => {
  e.stopPropagation();
  $('#musicPlayer')?.classList.add('minimized');
});
$('#musicPlayer')?.addEventListener('click', () => {
  $('#musicPlayer')?.classList.remove('minimized');
});
window.scrollToTop=()=>window.scrollTo({top:0,behavior:'smooth'});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});$$('.fade-in').forEach(el=>observer.observe(el))}else $$('.fade-in').forEach(el=>el.classList.add('visible'));
loadTrack();refreshFavorites();refresh();$('#preloader')?.classList.add('hidden');document.body.style.overflow='';
})();
