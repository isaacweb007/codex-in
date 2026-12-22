'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const esc = (str = '') => String(str).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${window.kitIcons[name]}</svg>`;
const groups = {
  workflow: ['작업 관리', 'list-checks'],
  code: ['개발 · 테스트', 'code-xml'],
  git: ['Git · 코드 리뷰', 'git-branch'],
  design: ['UI · 디자인', 'palette'],
  media: ['이미지 · 영상', 'film'],
  writing: ['문서 · 글쓰기', 'file-text'],
  data: ['데이터 · 리서치', 'chart-no-axes-column'],
  business: ['마케팅 · 비즈니스', 'megaphone'],
  tools: ['도구 · 설정', 'settings-2']
};
const collections = {
  all: ['전체 보기', 'layout-grid'],
  favorites: ['즐겨찾기', 'star'],
  recent: ['최근 사용', 'history'],
  mine: ['내 명령어', 'folder-closed']
};
const types = { all:'전체', slash:'슬래시 명령어', cli:'CLI 명령어', skill:'스킬', custom:'내 명령어' };
const badges = { slash:'슬래시', cli:'CLI', skill:'스킬', custom:'내 명령어' };
const tones = {
  all:'blue', favorites:'amber', recent:'ink', mine:'sky', workflow:'blue', code:'indigo',
  git:'coral', design:'pink', media:'violet', writing:'orange', data:'green', business:'teal', tools:'slate'
};
const appIcon = (symbol,tone) => `<span class="app-icon ${tone}" aria-hidden="true">${icon(symbol)}</span>`;
const surfaces = { both:'Codex 앱 · CLI', app:'Codex 앱', cli:'Codex CLI', terminal:'터미널', custom:'내 명령어' };
const orders = { best:'추천순', latest:'최신 설치순', frequent:'자주 복사한 순', az:'이름순', title:'한글 제목순' };
const docs = {
  cli:'https://learn.chatgpt.com/docs/developer-commands?surface=cli',
  app:'https://learn.chatgpt.com/docs/reference/slash-commands',
  skills:'https://learn.chatgpt.com/docs/build-skills',
  workflows:'https://developers.openai.com/blog/mastering-codex-remote-for-engineering'
};

const recommendations = [
  ['/plan', 'clipboard-list', 'blue', '구현 전 작업 계획 세우기'],
  ['/review', 'scan-search', 'purple', '코드 변경 사항 검토하기'],
  ['/compact', 'shrink', 'teal', '긴 대화 요약하고 압축하기'],
  ['$imagegen', 'image', 'orange', '이미지 생성 및 편집하기'],
  ['/goal', 'goal', 'orange', '완료 조건과 목표 설정하기'],
  ['/status', 'gauge', 'blue', '사용량과 남은 한도 확인하기'],
  ['/fork', 'git-fork', 'teal', '대화를 나눠 다른 방법 시도하기'],
  ['codex resume', 'history', 'purple', '이전 터미널 세션 이어가기'],
  ['$frontend-design', 'panels-top-left', 'purple', '반응형 웹 화면 만들기'],
  ['$isaac-film', 'clapperboard', 'blue', '시나리오부터 영상까지 제작하기'],
  ['$gsd-debug', 'bug', 'orange', '오류 원인을 추적하고 검증하기'],
  ['$isaac-ad', 'megaphone', 'teal', '브랜드 광고 기획하기'],
  ['/init', 'file-plus-2', 'purple', '프로젝트 규칙 만들기'],
  ['/diff', 'git-branch', 'blue', '수정한 파일 비교하기'],
  ['/side', 'messages-square', 'teal', '작업 중 별도 대화로 질문하기'],
  ['/mcp', 'boxes', 'orange', '연결된 도구 확인하기'],
  ['/model', 'bot', 'blue', '사용할 모델 선택하기']
];
// Reuse a command's symbol wherever it appears. Newly synced skills inherit their category.
const symbols = new Map([
  ...recommendations.map(([name,symbol,tone])=>[name,[symbol,tone]]),
  ['$obs-note',['notebook-pen','violet']], ['$ego-browser',['compass','sky']],
  ['$sites-remix',['layers','blue']], ['$sites',['panels-top-left','sky']],
  ['$video-understanding',['circle-play','coral']], ['$page-comments',['messages-square','green']],
  ['$manage-schedules',['clock-3','ink']], ['$organize-space',['folders','sky']],
  ['$write-page',['square-pen','orange']], ['$maintain-space',['file-text','teal']],
  ['/skills',['puzzle','violet']], ['/new',['plus','blue']], ['/resume',['history','ink']],
  ['/usage',['gauge','green']], ['/permissions',['settings-2','slate']], ['/worktree',['git-branch','coral']]
]);
function itemIcon(item) {
  if(item.type==='custom') return appIcon('folder-closed',tones.mine);
  const match=symbols.get(item.name) || symbols.get(item.label);
  if(match) return appIcon(...match);
  if(item.type==='cli') return appIcon('terminal','ink');
  if(item.type==='slash') return appIcon('slash','blue');
  if(item.name.startsWith('$work-pets:')) return appIcon('folder-heart','pink');
  return appIcon(groups[item.group][1],tones[item.group]);
}
const priorities = [
  '/init','/status','/model','/diff','/goal','codex resume --last','$frontend-design','/plan','/review','/compact',
  '$imagegen','/skills','/resume','codex','$isaac-film','$gsd-debug','/mcp','/fork','/usage','/new','/side',
  'codex review --uncommitted','codex --search','codex exec','$isaac-ad','$isaac_mv','$skill-creator',
  '$codex-usage','$openai-docs','$pdf:pdf','$documents:documents','$spreadsheets:Spreadsheets',
  '$presentations:Presentations','/worktree','/permissions','/mention','/recap','/export','/presets',
  'codex doctor','codex app','codex --help','$skill-installer','$isaac-book','$ui-ux-pro-max'
];
const priority = new Map(priorities.map((name,i) => [name,i]));
const synonyms = {
  '/quit':'/exit', '/side':'/btw', '/pwd':'/cwd', '/stop':'/clean', '/pet':'/pets',
  '/plan':'계획하기 계획세우기 플래닝', '/review':'코드리뷰 코드검토 코드검사', '/compact':'대화요약 컨텍스트압축',
  '/status':'사용량확인 남은토큰', '/model':'모델변경', '/resume':'이어가기 이어서하기',
  '$imagegen':'이미지생성 이미지편집 그림그리기 그림 사진 이미지젠',
  '$isaac-film':'영상제작 영화제작 영상만들기', '$frontend-design':'웹디자인 홈페이지 화면구현',
  '$gsd-debug':'디버깅 오류수정 버그수정', '$isaac-ad':'광고제작', '$isaac_mv':'뮤직비디오제작'
};

let storageOK = true;
function read(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(kitKey + key));
    return Array.isArray(value) ? value : fallback;
  } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(kitKey + key, typeof value === 'string' ? value : JSON.stringify(value)); }
  catch { storageOK = false; }
}
function normalize(str) {
  return str.normalize('NFC').toLowerCase().replace(/[\s_.·-]/g, '')
    .replaceAll('리팩토링','리팩터링').replaceAll('피피티','ppt')
    .replaceAll('캡쳐','캡처').replaceAll('이어하기','이어가기').replaceAll('멈춤','중지');
}
function prepare(item, type) {
  const surface = item.surface || (type === 'cli' ? 'terminal' : type === 'custom' ? 'custom' : 'both');
  const id = item.id || type + ':' + item.name;
  const label = item.shortName || item.name;
  const payload = item.payload || (type === 'skill' && !item.name.startsWith('$') && item.example ? item.example : item.name);
  const fields = [
    [label,item.name], [item.title,Object.hasOwn(synonyms,item.name) ? synonyms[item.name] : ''], [item.keywords,item.provider,item.autoGenerated?'자동 작성':''],
    [item.description], [groups[item.group][0],types[type],surfaces[surface]], [item.example,item.payload]
  ].map(values => values.filter(Boolean).map(normalize));
  return {...item, id, type, surface, label, payload, fields};
}
const baseCommands = [
  ...window.slashCommands.map(item => prepare(item,'slash')),
  ...window.cliCommands.map(item => prepare(item,'cli'))
];
// An exported HTML copy embeds this assignment and has no external inventory URL.
const inventoryURL = $('script[src^="data/skills.js"]')?.src.split('?')[0];
let inventory, defaults, duplicateLabels, picks, recentInstalls;
function localDay() {
  const now=new Date();
  return Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
}
let today=localDay();
let seenInstalls=new Set(read('seenInstalls',[]));
// Include the installation sequence so a same-day reinstall is new again.
const installKey=item=>JSON.stringify([item.name,item.installedOn,item.installOrder]);
function installationDay(item) {
  if(item.type!=='skill' || typeof item.installedOn!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(item.installedOn)) return 0;
  return Date.parse(item.installedOn+'T00:00:00Z') || 0;
}
function latestFirst(a,b) {
  return installationDay(b)-installationDay(a) || (b.installOrder||0)-(a.installOrder||0);
}
function installedRecently(item) {
  const day=installationDay(item);
  return day && day<=today && today-day<7*86400000;
}
function isNew(item) {
  return installedRecently(item) && !seenInstalls.has(installKey(item));
}
function setSeen(keys,checked=true) {
  if(storageOK) seenInstalls=new Set(read('seenInstalls',[]));
  for(const key of keys) {
    if(checked) seenInstalls.add(key);
    else seenInstalls.delete(key);
  }
  const current=defaults.filter(installedRecently).map(installKey);
  save('seenInstalls',current.filter(key=>seenInstalls.has(key)));
  renderInstalls();
  renderResults();
}
function markAllSeen() {
  // This action covers the full NEW list, including other pages and search results.
  const keys=defaults.filter(isNew).map(installKey);
  if(!keys.length) return;
  setSeen(keys);
  toast(`NEW 스킬 ${keys.length}개를 모두 확인했습니다`,false,()=>{
    setSeen(keys,false);
    toast('모두 확인을 취소했습니다');
  });
}
function installStamp(item) {
  if(!installationDay(item)) return '';
  const label=item.dateSource==='estimated'?'설치 추정':item.dateSource==='detected'?'설치 감지':'설치';
  const tip=item.dateSource==='estimated'?'폴더 또는 연결이 만들어진 날짜로 추정했습니다.':
    item.dateSource==='detected'?'동기화에서 처음 확인한 날짜입니다.':'설치 기록에서 확인한 날짜입니다.';
  return `<span class="install-stamp">${isNew(item)?'<span class="new-badge" title="설치일을 포함한 최근 7일">NEW</span>':''}<time datetime="${esc(item.installedOn)}" title="${tip}">${esc(item.installedOn.replaceAll('-','.'))} ${label}</time></span>`;
}

function validInventory(data) {
  return typeof data?.revision==='string' && Number.isFinite(Date.parse(data.updatedAt)) &&
    [data.localSkills,data.pluginSkills].every(list=>Array.isArray(list) &&
      list.every(item=>item && typeof item.name==='string' && item.name &&
        ['title','description','provider','shortName','keywords','example','tip'].every(key=>
          item[key]==null || typeof item[key]==='string')));
}
function loadInventory(data) {
  const skills=data ? [...data.localSkills, ...data.pluginSkills] : [];
  const items=skills.map(item=>prepare({
    ...item, title:item.title || item.name, description:item.description || 'Codex에 설치된 스킬입니다.',
    group:Object.hasOwn(groups,item.group) ? item.group : 'tools'
  },'skill'));
  recentInstalls=items.filter(installationDay).sort(latestFirst).slice(0,4);
  inventory=data;
  defaults=[...baseCommands,...items].sort((a,b) => (priority.get(a.name) ?? 1000) - (priority.get(b.name) ?? 1000));
  duplicateLabels=new Set();
  const seen=new Set();
  for (const {label} of items) {
    if(seen.has(label)) duplicateLabels.add(label);
    seen.add(label);
  }
  const names=new Set(defaults.map(item=>item.name));
  picks=recommendations.filter(([name])=>names.has(name)).slice(0,12);
  loadItems();
}
let personal = read('mine',[]);
const favorites = new Set(read('favorites',[]));
const usage = new Map(read('usage',[]));
let catalog, byId;
function loadItems() {
  catalog = [...personal.map(item => prepare(item,'custom')), ...defaults];
  byId = new Map(catalog.map(item => [item.id,item]));
}
loadInventory(validInventory(window.codexInventory) ? window.codexInventory : null);
const selected = { page:1, nav:'all', type:'all', surface:'all', order:'best', view:'list', slide:0, newOnly:false };
if(location.hash==='#new') Object.assign(selected,{newOnly:true,type:'skill',order:'latest'});
try { if (localStorage.getItem(kitKey+'view') === 'grid') selected.view = 'grid'; } catch {}
const perPage = 20;
const mobile = matchMedia('(max-width: 880px)');
const twoPicks = matchMedia('(max-width: 1120px)');
const dialog = $('#dialog');
const search = $('#search');
let hits = [];
let toastTimer;
function toast(message, error=false, undo=null) {
  clearTimeout(toastTimer);
  $('#toast').hidden=true;
  for (const element of $$('.toast-copy')) element.remove();
  const target = dialog.open ? document.createElement('div') : $('#toast');
  if (dialog.open) {
    target.className='toast-copy';
    target.setAttribute('role','status');
    dialog.append(target);
  }
  const warn = error || !storageOK;
  target.innerHTML = icon(warn ? 'circle-alert' : 'circle-check') + esc(message + (!storageOK ? ' · 이 창에서만 유지됩니다' : ''));
  target.hidden=false;
  if(undo) {
    const button=document.createElement('button');
    button.className='undo';
    button.textContent='실행 취소';
    button.addEventListener('click',undo,{once:true});
    target.append(button);
  }
  toastTimer = setTimeout(() => { target.hidden=true; },undo?8000:2600);
}
function rank(item, tokens) {
  let score = 0;
  for (const token of tokens) {
    let best = Infinity;
    for (const [i,values] of item.fields.entries()) {
      for (const value of values) {
        const plain = value.replace(/^[/$]/,'');
        if (value === token || plain === token) best = Math.min(best,i*3);
        else if (value.startsWith(token) || plain.startsWith(token)) best = Math.min(best,i*3+1);
        else if (value.includes(token)) best = Math.min(best,i*3+2);
      }
    }
    if (!Number.isFinite(best)) return Infinity;
    score += best;
  }
  return score;
}
function inScope(item) {
  switch (selected.nav) {
    case 'all': return true;
    case 'favorites': return favorites.has(item.id);
    case 'recent': return usage.has(item.id);
    case 'mine': return item.type==='custom';
    default: return item.group===selected.nav;
  }
}
function getResults() {
  const tokens = search.value.trim().split(/\s+/).map(normalize).filter(Boolean);
  const full = tokens.join('');
  const rated = [];
  for (const item of catalog) {
    if (!inScope(item) || (selected.newOnly && !isNew(item))) continue;
    if (selected.surface !== 'all' && item.surface !== selected.surface &&
        !(item.surface==='both' && ['app','cli'].includes(selected.surface))) continue;
    if (full==='자동작성' && !item.autoGenerated) continue;
    if (tokens.includes('$') && item.type!=='skill') continue;
    if (tokens.includes('/') && item.type!=='slash') continue;
    const exact = full && item.fields[0].includes(full);
    const typeMatch = (full==='cli' && item.type==='cli') || full===normalize(types[item.type]);
    const score = exact ? -2 : typeMatch ? -1 : rank(item,tokens);
    if (Number.isFinite(score)) rated.push({item,score});
  }
  const counts = { all:rated.length, slash:0, cli:0, skill:0, custom:0 };
  for (const {item} of rated) counts[item.type]++;
  const filtered = rated.filter(row => selected.type==='all' || row.item.type===selected.type);
  const compare = new Intl.Collator('ko', {numeric:true,sensitivity:'base'}).compare;
  filtered.sort(({item:a,score:x},{item:b,score:y}) => {
    if(selected.order==='latest') return latestFirst(a,b) || x-y;
    if(selected.order==='frequent') return (usage.get(b.id)?.count||0)-(usage.get(a.id)?.count||0) || x-y;
    if(selected.order==='az') return compare(a.label,b.label);
    if(selected.order==='title') return compare(a.title,b.title);
    if(selected.nav==='recent') return usage.get(b.id).last-usage.get(a.id).last;
    return x-y;
  });
  hits = filtered.map(row => row.item);
  return counts;
}

function renderNav() {
  const link = ([key,[text,symbol]]) => {
    const count = key==='favorites' ? [...favorites].filter(id=>byId.has(id)).length : key==='mine' ? personal.length : 0;
    return `<button data-nav="${key}" class="nav-link" ${key===selected.nav?'aria-current="page"':''}>
      ${appIcon(symbol,tones[key])}${text}${count?`<span class="counter">${count}</span>`:''}</button>`;
  };
  $('#navigation').innerHTML = `<div class="nav-group">${Object.entries(collections).map(link).join('')}</div>
    <div class="nav-group"><h2>카테고리</h2>${Object.entries(groups).map(link).join('')}</div>`;
  const title=selected.newOnly ? 'NEW 스킬' : (collections[selected.nav] || groups[selected.nav])[0];
  $('#where').textContent=title;
  const home=selected.nav==='all' && !selected.newOnly;
  $('#page-title').textContent = home ? 'Codex 명령어 라이브러리' : title;
  search.placeholder = home ? '명령어, 스킬, 키워드로 검색하세요' : title + '에서 검색';
}
function starButton(item) {
  const active = favorites.has(item.id);
  const text = active ? '즐겨찾기 해제' : '즐겨찾기 추가';
  return `<button data-action="star" class="icon-btn star" aria-pressed="${active}" aria-label="${esc(item.label)} ${text}" title="${text}">${icon('star')}</button>`;
}
function copyButton(item) {
  const label=item.type==='skill' ? (item.example===item.payload?'예시 복사':'스킬 이름 복사') : '복사';
  return `<button data-action="copy" class="icon-btn copy" aria-label="${esc(item.label)} ${label}" title="${label}">${icon('copy')}</button>`;
}
function exampleButton(item) {
  if(item.type!=='skill' || !item.example) return '';
  return `<button class="example-btn" data-action="example" aria-label="${esc(item.label)} 예시 복사" title="${esc(item.example)}">예시 복사</button>`;
}
function codeButton(item) {
  return `<button class="command" data-action="detail" title="${esc(item.name)} · 자세히 보기"><bdi>${esc(item.label)}</bdi></button>`;
}
function renderInstalls() {
  const section=$('#recent-installs');
  if(!section) return;
  const newButton=$('#new-installs');
  if(newButton) {
    const count=defaults.filter(isNew).length;
    $('#new-total').textContent=`NEW ${count}개`;
    newButton.setAttribute('aria-label',`NEW ${count}개 · 아직 확인하지 않은 스킬만 최신순으로 보기`);
    updateReadButton(section.querySelector('.read-all'),count);
  }
  section.hidden=selected.newOnly || !recentInstalls.length || selected.nav!=='all' || !!search.value.trim() ||
    !['all','skill'].includes(selected.type) || selected.surface!=='all' || selected.order!=='best';
  if(section.hidden) { $('#install-cards').replaceChildren(); return; }
  $('#install-cards').innerHTML=recentInstalls.map(item=>`
    <article class="install-card clickable" data-id="${esc(item.id)}">
      ${itemIcon(item)}${installStamp(item)}
      <div class="install-name">${codeButton(item)}<p>${esc(item.title)}</p></div>
      ${exampleButton(item)}
    </article>`).join('');
}
function updateReadButton(button,count) {
  if(!button) return;
  button.disabled=!count;
  const label=`NEW 스킬 ${count}개 모두 확인`;
  button.title=count ? '검색과 관계없이 '+label : '확인할 NEW 스킬이 없습니다';
  button.setAttribute('aria-label',label);
  const caption=button.querySelector('.read-label');
  if(caption && search.value.trim() && count) caption.textContent=label;
}
function renderPicks() {
  $('#featured').hidden = selected.nav!=='all' || !!search.value.trim() || selected.type!=='all' || selected.surface!=='all';
  if ($('#featured').hidden) return;
  const size=twoPicks.matches ? 2 : 4;
  const pages=picks.length/size;
  selected.slide=(selected.slide+pages)%pages;
  $('#steps').innerHTML = Array.from({length:pages},(_,n) =>
    `<button data-slide="${n}" aria-label="추천 ${n+1}페이지" aria-pressed="${selected.slide===n}"></button>`).join('');
  $('#picks').innerHTML=picks.slice(selected.slide*size,(selected.slide+1)*size).map(([name,symbol,tone,description])=>{
    const item=defaults.find(d=>d.name===name);
    return `<article class="pick clickable" data-id="${esc(item.id)}">
      <div class="card-top"><span class="tile app-icon ${tone}">${icon(symbol)}</span>${starButton(item)}${copyButton(item)}</div>
      ${codeButton(item)}<p>${description}</p></article>`;
  }).join('');
}
function badge(item) {
  return `<span class="badge ${item.type}">${itemIcon(item)}${badges[item.type]}</span>`;
}
function resultHTML(item) {
  const sub = [item.provider || (item.type==='skill' && duplicateLabels.has(item.label) ? '로컬 스킬' : ''),
    item.autoGenerated?'자동 작성':''].filter(Boolean).join(' · ');
  const additional = selected.order==='frequent' || selected.nav==='recent'
    ? `<span class="times">${usage.get(item.id)?.count || 0}회 복사</span>` : '';
  const description=`<span class="description">${esc(item.description)}</span>`;
  const name=`<div class="name-cell">${codeButton(item)}${sub?`<small>${esc(sub)}</small>`:''}${installStamp(item)}</div>`;
  const group=`<span class="group">${groups[item.group][0]}</span>`;
  if(selected.view==='grid') return `<article class="result-card clickable" data-id="${esc(item.id)}">
    <div class="card-top">${badge(item)}${starButton(item)}${copyButton(item)}</div>
    ${name}${description}<div class="card-bottom">${group}${additional}${exampleButton(item)}</div></article>`;
  return `<div class="result-row clickable" data-id="${esc(item.id)}" role="listitem">
    ${starButton(item)}${name}<div class="summary">${description}${additional}</div>${badge(item)}${group}${exampleButton(item)}${copyButton(item)}</div>`;
}
function emptyHTML(filtered) {
  if(selected.newOnly) {
    const query=!!search.value.trim() && defaults.some(isNew);
    const done=defaults.some(installedRecently);
    return `<div class="empty">${icon(query?'search-x':'clock-3')}
      <h3>${query?'NEW 스킬에 검색 결과가 없습니다':done?'NEW 스킬을 모두 확인했습니다':'최근 7일간 설치한 스킬이 없습니다'}</h3>
      <p>${query?'검색어를 바꾸거나 NEW 필터를 해제해 보세요.':done?'확인한 스킬은 전체 스킬 목록에서 다시 볼 수 있습니다.':'스킬을 새로 설치하면 동기화 후 이곳에 표시됩니다.'}</p>
      <button class="btn" data-action="${query?'clear':'all-installs'}">${query?'검색어 지우기':'모든 스킬 보기'}</button></div>`;
  }
  const states = {
    favorites:['star','아직 즐겨찾기가 없습니다','자주 쓰는 명령어나 스킬 옆의 별을 눌러 보세요.'],
    recent:['history','아직 복사한 항목이 없습니다','이곳에서 복사한 항목을 최근 순으로 볼 수 있습니다.'],
    mine:['folder-plus','내 명령어를 추가해 보세요','반복해서 쓰는 요청과 명령어를 이 브라우저에 저장하세요.']
  };
  const [symbol,title,message] = !filtered && states[selected.nav] || ['search-x','검색 결과가 없습니다','다른 검색어를 입력하거나 필터를 해제해 보세요.'];
  const add = selected.nav==='mine' && !filtered;
  return `<div class="empty">${icon(symbol)}<h3>${title}</h3><p>${message}</p>
    <button class="btn" data-action="${add?'add':filtered?'reset':'global'}">${add?'명령어 추가':filtered?'검색과 필터 초기화':'전체 보기'}</button>
    ${filtered && selected.nav!=='all'?`<button class="btn" data-action="global">전체에서 검색</button>`:''}</div>`;
}
function renderResults() {
  const counts=getResults();
  const filtered=!!search.value.trim() || selected.type!=='all' || selected.surface!=='all';
  $('#clear').hidden=!search.value;
  $('#shortcut').hidden=!!search.value;
  $('#filter').hidden=selected.nav==='mine' || selected.newOnly;
  $('#tabs').innerHTML = Object.entries(types).filter(([key])=>key!=='custom' && (selected.nav!=='mine' || key==='all')).map(([key,label]) =>
    `<button data-type="${key}" aria-pressed="${selected.type===key}">${label}${selected.type===key?`<span>${counts[key]}</span>`:''}</button>`
  ).join('');
  const choices = {...orders, best:selected.nav==='recent'?'최근순':search.value.trim()?'관련도순':selected.nav==='mine'?'등록순':'추천순'};
  if(!['all','skill'].includes(selected.type) || selected.nav==='mine' || selected.surface==='terminal') delete choices.latest;
  $('#sort').innerHTML=esc(choices[selected.order])+icon('chevron-down');
  $('#sort-menu').innerHTML=Object.entries(choices).map(([order,label])=>
    `<button data-order="${order}" aria-pressed="${selected.order===order}">${label}${order===selected.order?icon('check'):''}</button>`).join('');
  $$('[data-view]').forEach(el => el.setAttribute('aria-pressed',el.dataset.view===selected.view));
  $('#filter').classList.toggle('active',selected.surface!=='all');
  $('#active-filters').innerHTML= selected.newOnly ?
    `<button class="chip" id="clear-new" data-action="all-installs" aria-label="NEW · 미확인 필터 해제" title="NEW 필터 해제">NEW · 미확인 ${icon('x')}</button>
     <button class="read-all" data-action="read-all">${icon('check-check')}<span class="read-label">모두 확인</span></button>` :
    selected.surface==='all' ? '' :
    `<button class="chip" data-action="unfilter" title="환경 필터 해제">${surfaces[selected.surface]}${icon('x')}</button>`;
  if(selected.newOnly) updateReadButton($('#active-filters .read-all'),defaults.filter(isNew).length);
  $('#announcement').textContent=`${selected.newOnly?'NEW 스킬':types[selected.type]} ${hits.length}개`;
  const pages=Math.ceil(hits.length/perPage);
  selected.page=Math.max(1,Math.min(pages,selected.page));
  const start=(selected.page-1)*perPage;
  const visible=hits.slice(start,start+perPage);
  const list = selected.view==='list';
  $('#results').innerHTML = hits.length ?
    `<div class="${list?'table':'card-grid'}" ${list?'role="list"':''}>${list?`<div class="table-head" aria-hidden="true"><span></span><span>명령어 / 스킬</span><span>설명</span><span>유형</span><span>카테고리</span><span></span></div>`:''}${visible.map(resultHTML).join('')}</div>`
    : emptyHTML(filtered);
  const first = Math.max(1, Math.min(selected.page-2,pages-4));
  const pageButton=(page,html,label,active=false)=>`<button class="icon-btn" data-page="${page}" aria-label="${label}" ${active?'aria-current="page"':''} ${page<1 || page>pages?'disabled':''}>${html}</button>`;
  $('#pagination').innerHTML = pages<=1 ? '' : `<span>${hits.length}개 중 ${start+1}–${start+visible.length}</span><div>
    ${pageButton(selected.page===1?0:1,icon('chevrons-left'),'첫 페이지')}
    ${pageButton(selected.page-1,icon('chevron-left'),'이전 페이지')}
    ${Array.from({length:Math.min(5,pages)},(_,i)=>pageButton(first+i,first+i,(first+i)+' 페이지',first+i===selected.page)).join('')}
    ${pageButton(selected.page+1,icon('chevron-right'),'다음 페이지')}
    ${pageButton(selected.page===pages?0:pages,icon('chevrons-right'),'마지막 페이지')}</div>`;
}
function redraw() { renderNav(); renderInstalls(); renderPicks(); renderResults(); }
function resetPage() { selected.page=1; renderInstalls(); renderPicks(); renderResults(); }

const syncStatus=$('#skill-status');
const skillCount=()=>defaults.length-baseCommands.length;
function showSyncStatus(failed=false) {
  const stamp = inventory && new Date(inventory.updatedAt);
  const pad = n=>String(n).padStart(2,'0');
  const dateLabel=stamp && `${pad(stamp.getMonth()+1)}.${pad(stamp.getDate())} ${pad(stamp.getHours())}:${pad(stamp.getMinutes())}`;
  const count=inventory ? `스킬 ${skillCount()}개` : '스킬 목록';
  const action=inventoryURL ? '스킬 목록 새로고침' : '저장본 사용 가이드';
  syncStatus.title=stamp ? action+' · 마지막 변경 '+stamp.toLocaleString('ko-KR') : action;
  $('#skill-count').textContent=count;
  $('#skill-updated').textContent=failed || !stamp ? '불러오기 실패 · 재시도' :
    dateLabel + (inventoryURL ? ' 변경' : ' 저장본');
  $('#skill-refresh').innerHTML=icon(inventoryURL?'rotate-ccw':'info');
  $('#skill-action').textContent=action;
  if($('#guide-count')) $('#guide-count').textContent=count;
}
let lastCheck=Date.now();
function refreshInventory(manual=false) {
  if(!inventoryURL || syncStatus.disabled || (!manual && (document.hidden || Date.now()-lastCheck < 10000))) return;
  lastCheck=Date.now();
  syncStatus.disabled=true;
  syncStatus.setAttribute('aria-busy','true');
  const previous=window.codexInventory;
  const script=document.createElement('script');
  const timeout=setTimeout(()=>finish(false),15000);
  function finish(loaded) {
    clearTimeout(timeout);
    script.onerror=script.onload=null;
    script.remove();
    syncStatus.disabled=false;
    syncStatus.removeAttribute('aria-busy');
    const data=window.codexInventory;
    if(!loaded || data===previous || !validInventory(data)) {
      showSyncStatus(true);
      if(manual) toast('스킬 목록을 불러오지 못했습니다. 잠시 후 다시 시도하세요.',true);
      return;
    }
    const changed=data.revision!==inventory?.revision;
    if(changed) {
      loadInventory(data);
      redraw();
      if(dialog.open && dialog.dataset.id.startsWith('skill:')) {
        const current=byId.get(dialog.dataset.id);
        if(current) details(current);
        else {
          dialog.close();
          toast('설치 목록에서 제외된 스킬입니다');
        }
      }
    }
    showSyncStatus();
    if(manual) toast(changed?'새 스킬 목록을 반영했습니다':'현재 배포된 목록과 같습니다');
  }
  script.onload=()=>finish(true);
  script.onerror=()=>finish(false);
  script.src=inventoryURL+'?v='+lastCheck;
  document.head.append(script);
}

function showDialog(title,body,footer='',id='') {
  $('#toast').hidden=true;
  dialog.dataset.id=id;
  dialog.innerHTML=`<div class="dialog-top"><h2 id="dialog-title">${esc(title)}</h2>
    <button class="icon-btn" data-action="close" aria-label="닫기">${icon('x')}</button></div>
    <div class="dialog-body">${body}</div>${footer?`<div class="dialog-bottom">${footer}</div>`:''}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function copyBlock(value, action, label) {
  return `<div class="copy-block"><code>${esc(value)}</code><button class="icon-btn copy" data-action="${action}" title="${label}" aria-label="${label}">${icon('copy')}</button></div>`;
}
// Only an intentional open counts. A refresh of an existing dialog does not.
function openDetails(item) {
  if(isNew(item)) {
    const source=document.activeElement.closest('#install-cards,#results');
    const index=source ? [...source.querySelectorAll('.command')].indexOf(document.activeElement) : -1;
    setSeen([installKey(item)]);
    if(index>=0) dialog.addEventListener('close',()=>{
      const commands=source.querySelectorAll('.command');
      const next=commands[Math.min(index,commands.length-1)] || $('#clear-new') || search;
      next.focus({preventScroll:true});
    },{once:true});
  }
  details(item);
}
function details(item) {
  const custom=item.type==='custom';
  const skill=item.type==='skill';
  const note = item.tip || (item.type==='skill'
    ? (item.name.startsWith('$') ? '스킬 이름 뒤에 작업 대상과 원하는 결과를 적으세요. 같은 이름이 여럿이면 제공자를 확인하세요.' : '이 스킬은 이름과 요청을 자연어로 함께 입력하세요.')
    : '');
  const usagePlace = item.type==='cli' ? '터미널에서 실행' : surfaces[item.surface]+' 입력창';
  const hasExample=!!item.example && (skill || item.example!==item.payload);
  const source = item.type==='skill' ? docs.skills : item.surface==='app' || item.surface==='both' ? docs.app : docs.cli;
  const mainBlock=skill && hasExample && item.example===item.payload ? '' :
    `<h3>${custom?'복사할 내용':skill?'스킬 이름':usagePlace}</h3>${copyBlock(item.payload,'copy',skill?'스킬 이름 복사':'명령어 복사')}`;
  const exampleBlock=hasExample ? `<h3>${skill?'예시 명령어':'사용 예시'}</h3>${copyBlock(item.example,'example','예시 복사')}` : '';
  showDialog(item.title,`
    <div class="metadata">${badge(item)} ${groups[item.group][0]}${item.provider?' · '+esc(item.provider):''}${starButton(item)}</div>
    ${installStamp(item)}
    <p>${esc(item.description)}</p>
    ${skill ? exampleBlock+mainBlock : mainBlock+exampleBlock}
    ${item.autoGenerated?'<p class="note">설치된 스킬의 기능 소개를 바탕으로 자동 작성했습니다. 예시의 작업 대상은 필요에 맞게 바꾸세요.</p>':''}
    ${note?`<p class="note">${esc(note)}</p>`:''}
    ${item.type==='skill' && item.provider?`<p class="note">플러그인에서 제공하는 스킬입니다. 복사한 이름이 자동으로 연결되지 않으면 스킬 목록에서 ${esc(item.label)}을 선택하세요.</p>`:''}
    ${custom?'':`<a class="inline-link" target="_blank" rel="noopener noreferrer" href="${source}">공식 문서 ${icon('arrow-up-right')}</a>`}
    `,`${custom?`<button class="icon-btn danger" data-action="remove" aria-label="삭제" title="삭제">${icon('trash-2')}</button><button class="btn" data-action="edit">${icon('pencil')}수정</button>`:''}
    ${skill && hasExample ? `<button class="btn primary" data-action="example">${icon('copy')}예시 명령어 복사</button>` :
      `<button class="btn primary" data-action="copy">${icon('copy')}${custom?'내용':skill?'스킬':'명령어'} 복사</button>`}`,item.id);
}
function guide() {
  showDialog('Codex Kit 사용 가이드',`
    <h3>찾고 복사하는 방법</h3>
    <p>⌘ K, Ctrl K 또는 / 키로 검색하세요. 한글 작업명, 명령어, 스킬 이름으로 찾을 수 있습니다. Enter를 누르면 첫 결과의 사용법이 열립니다.</p>
    <p>복사 버튼을 누른 뒤 아래에 맞는 곳에 붙여 넣으세요. 여기서 명령을 직접 실행하지는 않습니다.</p>
    <h3>최근 설치한 스킬</h3>
    <p>첫 화면에는 최근 설치한 스킬 4개를 보여 줍니다. NEW 개수를 누르면 최근 7일간 설치한 스킬 중 아직 확인하지 않은 스킬만 최신순으로 볼 수 있습니다.</p>
    <p>상세 내용을 열면 해당 스킬의 NEW 표시가 사라집니다. 복사나 즐겨찾기만 하면 NEW로 남습니다. 확인 기록은 이 브라우저에 저장됩니다.</p>
    <p>‘모두 확인’은 검색 결과와 관계없이 모든 NEW 스킬에 적용됩니다. 화면 아래에서 8초 안에 ‘실행 취소’를 누르면 방금 확인한 항목만 다시 NEW로 표시됩니다.</p>
    <p>‘설치 추정’은 폴더나 연결을 만든 날짜, ‘설치 감지’는 동기화에서 처음 확인한 날짜입니다. 기본 제공 스킬은 설치일 없이 목록 끝에 표시합니다.</p>
    <h3>어디에 입력하나요?</h3>
    <p><b>슬래시 명령어</b>　Codex 대화 입력창에서 /를 입력하고 목록에서 명령어를 선택하세요. 앱과 CLI에서 쓸 수 있는 항목이 다릅니다.</p>
    <p><b>CLI 명령어</b>　프로젝트 폴더에서 터미널을 열고 codex로 시작하는 명령어를 실행하세요. 파일명과 브랜치명은 프로젝트에 맞게 바꾸세요.</p>
    <p><b>스킬</b>　‘예시 복사’를 누르면 스킬 이름과 구체적인 요청을 함께 복사합니다. Codex 입력창에 붙여 넣고 대상이나 조건을 바꾸세요. 이름만 필요하면 복사 아이콘을 누르세요. 일부 스킬은 별도 연결이나 이용료가 필요합니다.</p>
    <p>‘자동 작성’으로 검색하면 새 스킬의 기능 소개를 바탕으로 한국어 설명과 예시를 만든 항목만 볼 수 있습니다. 같은 이름의 스킬이 있으면 제공자도 확인하세요.</p>
    <h3>추천과 저장 기준</h3>
    <p>OpenAI의 <a class="inline-link" href="${docs.workflows}" target="_blank" rel="noopener noreferrer">작업 가이드</a>와 이 Mac의 스킬을 바탕으로 계획, 코드 검토, 대화 관리, 디자인과 영상 제작에 유용한 항목을 골랐습니다. ‘자주 복사한 순’은 이 브라우저에서 복사한 횟수로 정렬합니다.</p>
    <p>즐겨찾기와 내 명령어, 복사 기록은 이 브라우저에만 남습니다. 브라우저 데이터를 지우면 사라집니다. 비밀번호나 API 키는 저장하지 마세요.</p>
    <h3>스킬 동기화</h3>
    <p>${inventoryURL
      ? '연결된 Mac이 2분마다 Codex의 활성 스킬 목록을 확인합니다. 설치 또는 삭제한 스킬의 이름, 날짜와 대시보드용 설명이 공개 목록에 반영됩니다. Mac이 잠들어 있으면 깨어난 뒤 반영되며, GitHub Pages에 새 목록이 게시되기까지 몇 분 더 걸릴 수 있습니다.'
      : '이 HTML 파일에는 생성 시점의 스킬 목록이 들어 있습니다. 자동 동기화를 사용하려면 GitHub Pages의 대시보드 또는 프로젝트 폴더의 index.html을 여세요.'}</p>
    ${inventoryURL?'<p>이 화면은 열려 있는 동안 1분마다 새 목록을 확인합니다. 메뉴 아래의 스킬 수를 누르면 즉시 확인합니다. 표시된 시간은 목록이 마지막으로 바뀐 시각입니다.</p>':''}
    <h3>수록 범위와 출처</h3>
    <p>슬래시 명령어 ${window.slashCommands.length}개, Codex CLI 0.179.0 명령어 ${window.cliCommands.length}개, <span id="guide-count">스킬 ${skillCount()}개</span>를 수록했습니다. 버전과 계정에 따라 사용 가능 여부가 달라집니다.</p>
    <div class="links">${[['앱 명령어',docs.app],['CLI 명령어',docs.cli],['스킬',docs.skills]].map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer" class="inline-link">${label} ${icon('arrow-up-right')}</a>`).join('')}</div>
  `);
}
function filterDialog() {
  const options=[['all','모든 환경','내 명령어 포함'],['app','Codex 앱','앱 슬래시 명령어와 스킬'],['cli','Codex CLI','대화형 CLI의 슬래시 명령어와 스킬'],['terminal','터미널','codex로 시작하는 명령어']];
  showDialog('실행 환경',`<div class="options">${options.map(([key,title,sub])=>
    `<button data-surface="${key}" aria-pressed="${key===selected.surface}"><span><b>${title}</b><small>${sub}</small></span>${key===selected.surface?icon('check'):''}</button>`).join('')}</div>`);
}
function editItem(item={}) {
  showDialog(item.id?'명령어 수정':'명령어 추가',`
    <form id="editor">
      <label>이름<input name="title" placeholder="예) 배포 전 점검" required maxlength="60" value="${esc(item.title)}"></label>
      <label>명령어 또는 프롬프트<textarea name="payload" required rows="5" maxlength="5000" spellcheck="false" placeholder="자주 복사할 내용을 입력하세요">${esc(item.payload)}</textarea></label>
      <label>카테고리<select name="group">${Object.entries(groups).map(([key,[label]]) =>
        `<option value="${key}" ${item.group===key?'selected':''}>${label}</option>`).join('')}</select></label>
      <p class="note">이 브라우저에만 저장합니다. 비밀번호나 API 키는 입력하지 마세요.</p>
    </form>`,`<button class="btn" data-action="close">취소</button><button class="btn primary" type="submit" form="editor">저장</button>`,item.id);
  $('#editor input').focus();
}
function updatePersonal() {
  save('mine',personal);
  loadItems();
  dialog.close();
}
dialog.addEventListener('submit', event => {
  event.preventDefault();
  const form=event.target;
  const values=new FormData(form);
  const title=values.get('title').trim(), payload=values.get('payload').trim();
  if(!title || !payload) {
    toast('이름과 복사할 내용을 입력하세요',true);
    form.elements[title?'payload':'title'].focus();
    return;
  }
  const id=dialog.dataset.id || 'mine-'+Date.now();
  const record={id,title,name:title,description:payload,payload,group:values.get('group')};
  if (storageOK) personal=read('mine',personal);
  personal=[record,...personal.filter(i=>i.id!==id)];
  updatePersonal();
  navigate('mine');
  toast('내 명령어에 저장했습니다');
});
function askRemove(item) {
  showDialog('명령어를 삭제할까요?',`<p>‘${esc(item.title)}’ 항목과 이 항목의 복사 기록이 삭제됩니다.</p>`,
    '<button class="btn" data-action="detail">취소</button><button class="btn delete" data-action="confirm-remove">삭제</button>',item.id);
}
function removeItem(item) {
  if (storageOK) personal=read('mine',personal);
  personal=personal.filter(i=>i.id!==item.id);
  favorites.delete(item.id);
  usage.delete(item.id);
  save('favorites',[...favorites]);
  save('usage',[...usage]);
  updatePersonal();
  redraw();
  toast('명령어를 삭제했습니다');
}
function toggleFavorite(item,button) {
  const remove=favorites.has(item.id);
  if (remove) favorites.delete(item.id); else favorites.add(item.id);
  save('favorites',[...favorites]);
  const parent=button.closest('[data-id]');
  renderNav();
  if (selected.nav==='favorites' && remove) renderResults();
  for(const el of $$('.star')) {
    if(el.closest('[data-id]').dataset.id===item.id) el.outerHTML=starButton(item);
  }
  if(parent.isConnected) parent.querySelector('.star')?.focus({preventScroll:true});
  toast(remove?'즐겨찾기에서 해제했습니다':'즐겨찾기에 추가했습니다');
}
async function copy(item,example,button) {
  const value=example ? item.example : item.payload;
  let success=false;
  try {
    await navigator.clipboard.writeText(value);
    success=true;
  } catch {
    const field=document.createElement('textarea');
    field.className='clipboard';
    field.value=value;
    (dialog.open ? dialog : document.body).append(field);
    field.focus();
    field.select();
    try { success=document.execCommand('copy'); } catch {}
    field.remove();
    button.focus({preventScroll:true});
  }
  if(!success) {
    showDialog('직접 복사하기','<p>브라우저의 클립보드 접근이 제한되어 있습니다. 선택된 텍스트를 ⌘ C 또는 Ctrl C로 복사하세요.</p><textarea readonly id="manual" rows="5"></textarea>');
    $('#manual').value=value;
    $('#manual').select();
    return;
  }
  usage.set(item.id,{count:(usage.get(item.id)?.count||0)+1, last:Date.now()});
  save('usage',[...usage]);
  if(selected.order==='frequent' || selected.nav==='recent') renderResults();
  if(button.classList.contains('copy')) {
    button.classList.add('done');
    button.innerHTML=icon('check');
    setTimeout(()=>{ button.classList.remove('done'); button.innerHTML=icon('copy'); },1300);
  }
  toast(example?'예시를 복사했습니다':'클립보드에 복사했습니다');
}
function toggleTheme(change) {
  const root=document.documentElement;
  if(change) {
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
    save('theme',root.dataset.theme);
  }
  const dark=root.dataset.theme==='dark';
  const text=dark?'라이트 모드':'다크 모드';
  $('#theme').setAttribute('aria-label',text);
  $('#theme').title=text;
  $('#theme').innerHTML=icon(dark?'sun':'moon');
}
function sidebar(open) {
  document.body.classList.toggle('drawer',mobile.matches && open);
  document.body.classList.toggle('collapsed',!mobile.matches && !open);
  $('#sidebar').inert=!open;
  $('#workspace').inert=mobile.matches && open;
  $('#menu').setAttribute('aria-expanded',open);
  if (mobile.matches && open) $('.mobile-close').focus();
}
function navigate(nav,keepQuery=false) {
  if(mobile.matches) sidebar(false);
  if(!keepQuery) search.value='';
  setNewFilter(false);
  Object.assign(selected,{nav, type:'all',surface:'all',order:'best',page:1,slide:0});
  redraw();
  window.scrollTo(0,0);
}
function setNewFilter(enabled) {
  selected.newOnly=enabled;
  if(enabled && location.hash!=='#new') history.pushState(null,'','#new');
  else if(!enabled && location.hash==='#new') history.replaceState(null,'',location.href.split('#')[0]);
}
function showInstalls(newOnly) {
  setNewFilter(newOnly);
  Object.assign(selected,{nav:'all',type:'skill',surface:'all',order:'latest',page:1});
  redraw();
  window.scrollTo(0,0);
  $('#tabs [data-type="skill"]').focus({preventScroll:true});
}
window.addEventListener('popstate',()=>{
  if(location.hash==='#new') showInstalls(true);
  else if(selected.newOnly) navigate('all');
});
function sortMenu(open) {
  $('#sort-menu').hidden=!open;
  $('#sort').setAttribute('aria-expanded',open);
}
function jumpToList() {
  if($('#library').getBoundingClientRect().top < 65) $('#library').scrollIntoView({block:'start'});
}
document.addEventListener('click', event => {
  const origin=event.target;
  if (!origin.closest('.sort-box')) sortMenu(false);
  const button=origin.closest('button');
  const parent=origin.closest('[data-id]');
  const item=parent && byId.get(parent.dataset.id);
  if(!button) {
    if(origin===dialog) {
      const box=dialog.getBoundingClientRect();
      if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) dialog.close();
    } else if(item && parent.classList.contains('clickable') && !window.getSelection().toString()) {
      parent.querySelector('.command').focus({preventScroll:true});
      openDetails(item);
    }
    return;
  }
  const data=button.dataset;
  if(data.nav) navigate(data.nav);
  if(data.type) {
    if(selected.newOnly && data.type!=='skill') {
      setNewFilter(false);
      renderNav();
    }
    selected.type=data.type;
    if(selected.order==='latest' && data.type!=='skill') selected.order='best';
    resetPage();
    $('#tabs [aria-pressed="true"]').focus({preventScroll:true});
  }
  if(data.view) {
    selected.view=data.view;
    save('view',selected.view);
    renderResults();
  }
  if(data.order) {
    selected.order=data.order;
    if(data.order==='latest') selected.type='skill';
    sortMenu(false);
    resetPage();
    jumpToList();
    $('#sort').focus({preventScroll:true});
  }
  if(data.surface) {
    selected.surface=data.surface;
    if(data.surface==='terminal' && selected.order==='latest') selected.order='best';
    selected.type=selected.order==='latest'?'skill':'all';
    dialog.close();
    resetPage();
  }
  if(data.page) {
    selected.page=Number(data.page);
    renderResults();
    jumpToList();
    $('#results .command')?.focus({preventScroll:true});
  }
  if(data.slide!==undefined) {
    selected.slide=Number(data.slide);
    renderPicks();
    $('#steps [aria-pressed="true"]').focus({preventScroll:true});
  }
  switch(data.action) {
    case 'new-installs': showInstalls(true); break;
    case 'all-installs':
      if(selected.newOnly && !defaults.some(isNew)) search.value='';
      showInstalls(false);
      break;
    case 'read-all': markAllSeen(); break;
    case 'menu': sidebar($('#menu').getAttribute('aria-expanded')!=='true'); break;
    case 'nav-close': sidebar(false); $('#menu').focus(); break;
    case 'theme': toggleTheme(true); break;
    case 'sync':
      if(inventoryURL) refreshInventory(true);
      else { if(mobile.matches) sidebar(false); guide(); }
      break;
    case 'guide': if(mobile.matches) sidebar(false); guide(); break;
    case 'add': editItem(); break;
    case 'edit': editItem(item); break;
    case 'remove': askRemove(item); break;
    case 'confirm-remove': removeItem(item); break;
    case 'detail': openDetails(item); break;
    case 'close': dialog.close(); break;
    case 'clear': search.value=''; resetPage(); search.focus(); break;
    case 'reset': navigate(selected.nav); break;
    case 'global': navigate('all',true); break;
    case 'star': toggleFavorite(item,button); break;
    case 'copy': case 'example': copy(item,data.action==='example',button); break;
    case 'previous': case 'next': selected.slide+=data.action==='previous'?-1:1; renderPicks(); break;
    case 'sort': sortMenu($('#sort-menu').hidden); break;
    case 'filter': filterDialog(); break;
    case 'unfilter': selected.surface='all'; resetPage(); break;
  }
});
document.addEventListener('keydown', event => {
  if(dialog.open || event.isComposing || event.keyCode===229) return;
  if(event.key==='Escape') {
    if(!$('#sort-menu').hidden) { sortMenu(false); $('#sort').focus(); }
    else if(document.body.classList.contains('drawer')) { sidebar(false); $('#menu').focus(); }
    else if(search.value) { search.value=''; resetPage(); search.focus(); }
    else search.blur();
    return;
  }
  if(((event.metaKey || event.ctrlKey) && event.key.toLowerCase()==='k') ||
      (event.key==='/' && event.target!==search && !event.metaKey && !event.ctrlKey && !event.altKey)) {
    event.preventDefault();
    if(mobile.matches) sidebar(false);
    sortMenu(false);
    search.focus();
    search.select();
    window.scrollTo(0,0);
  }
  if(event.target===search && event.key==='Enter' && hits.length) {
    event.preventDefault();
    openDetails(hits[(selected.page-1)*perPage]);
  }
});
search.addEventListener('input',resetPage);
window.addEventListener('storage',event=>{
  if(event.key===kitKey+'mine') {
    personal=read('mine',[]);
    loadItems();
    if(dialog.open && dialog.dataset.id && !byId.has(dialog.dataset.id) && !$('#editor')) {
      dialog.close();
      toast('다른 창에서 이 명령어를 삭제했습니다');
    }
  } else if(event.key===kitKey+'seenInstalls' || event.key===null) {
    seenInstalls=new Set(read('seenInstalls',[]));
    renderInstalls();
    renderResults();
    return;
  } else if(event.key===kitKey+'favorites') {
    favorites.clear();
    for (const id of read('favorites',[])) favorites.add(id);
    const item=byId.get(dialog.dataset.id);
    const star=dialog.querySelector('.star');
    if(star && item) star.outerHTML=starButton(item);
  } else if(event.key===kitKey+'usage') {
    usage.clear();
    for (const [id,entry] of read('usage',[])) usage.set(id,entry);
  } else return;
  redraw();
});
mobile.addEventListener('change',()=>sidebar(!mobile.matches));
twoPicks.addEventListener('change',()=>{selected.slide=0;renderPicks();});
$$('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);});
if(!/Mac|iPhone|iPad/.test(navigator.platform)) $('#shortcut').textContent='Ctrl K';
toggleTheme(false);
sidebar(!mobile.matches);
redraw();
showSyncStatus();
// Refresh the seven-day badge even when no skills change overnight.
function updateDay() {
  const current=localDay();
  if(current===today) return;
  today=current;
  renderInstalls();
  renderResults();
  if(dialog.open && dialog.dataset.id.startsWith('skill:')) {
    const item=byId.get(dialog.dataset.id);
    if(item) details(item);
  }
}
setInterval(updateDay,60000);
document.addEventListener('visibilitychange',updateDay);
if(inventoryURL) {
  // Revalidate the initial list as well, since Pages can cache it for ten minutes.
  if(location.protocol==='https:') {
    lastCheck=0;
    refreshInventory();
  }
  setInterval(()=>refreshInventory(),60000);
  document.addEventListener('visibilitychange',()=>refreshInventory());
  window.addEventListener('focus',()=>refreshInventory());
}
