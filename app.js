// Данные приютов. Адреса и контакты перенесены из предоставленного списка.
// Координаты используются как резерв, если геокодер Яндекс.Карт не найдёт адрес.
const shelters = [
  {
    id:'zoorassvet', name:'Зоорассвет', address:'Рассветная аллея, 10, Москва',
    coords:[55.75,37.62], type:'municipal', animals:['cats','dogs'],
    days:'вт–чт, сб–вс', hours:'13:00–17:00',
    help:['donate','walks','guardian','photo','transport','care'],
    needs:'Пелёнки, консервы для щенков, ветошь.',
    phone:'8 (909) 918-59-23',
    links:[['Telegram','https://t.me/zoorassvet'],['ВКонтакте','https://vk.com/priyut_zoorassvet']],
    photo:'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=640&auto=format&fit=crop'
  },
  {
    id:'dubovaya', name:'Дубовая роща', address:'Проспект Дубовой Рощи, вл. 23–25, Москва',
    coords:[55.82,37.62], type:'municipal', animals:['dogs'],
    days:'пн, ср, пт–вс', hours:'10:00–19:00',
    help:['donate','walks','guardian','photo','transport','care'],
    needs:'Уточнить у приюта.',
    phone:'gavgavsobachka@bk.ru',
    links:[['Сайт','https://priyut-ostankino.ru'],['Telegram','https://t.me/dubovaia_roscha']],
    photo:'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=640&auto=format&fit=crop'
  },
  {
    id:'pushistyi', name:'Пушистый друг', address:'Поселение Краснопахорское, Москва',
    coords:[55.43,37.19], type:'municipal', animals:['dogs','cats'],
    days:'вт, ср, пт, сб, вс', hours:'09:00–18:00',
    help:['donate','walks','guardian','photo','care'],
    needs:'Корма: ПетПрайд, Стардог, АльфаПет (для чувствительного пищеварения), Авард, Авва, ПроПлан, РоялКанин, Сириус; лекарства Фенпраз Форте; средства от блох Дана и Барс.',
    phone:'+7 980-200-56-09',
    links:[['Telegram','https://t.me/push_drug'],['ВКонтакте','https://vk.ru/push_drug'],['MAX','https://max.ru/channel_push_drug']],
    photo:'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=640&auto=format&fit=crop'
  },
  {
    id:'yuna', name:'Юна', address:'Подольск, д. Кутьино, 64',
    coords:[55.39,37.55], type:'private', animals:['dogs','cats'],
    days:'ежедневно', hours:'10:00–22:00',
    help:['donate','walks','guardian','photo','transport','care','education'],
    needs:'Миски из нержавеющей стали (непроливайки 0,5 и 1 л), автогамаки, контейнеры с крышкой на 10 л, стерильные марлевые салфетки 16×14 и 45×29.',
    phone:'Контакты — в соцсетях приюта',
    links:[['ВКонтакте','https://vk.com/yunacenter'],['Telegram','https://t.me/yuna_center']],
    photo:'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=640&auto=format&fit=crop'
  },
  {
    id:'domik', name:'Домик мелкашей', address:'г. Балашиха, микрорайон Кучино, ул. Юннатов, 2Б',
    coords:[55.75,37.94], type:'private', animals:['dogs'],
    days:'ежедневно', hours:'09:00–21:00',
    help:['donate','walks','photo','transport','care','repair'],
    needs:'Уточнить у приюта.',
    phone:'+7 (925) 155 35-35', email:'domik3535@yandex.ru',
    links:[['Telegram','https://t.me/domik_melkashei'],['ВКонтакте','https://vk.ru/domik_melkashei']],
    photo:'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=640&auto=format&fit=crop'
  },
  {
    id:'nekrasovka', name:'Некрасовка', address:'2-я Вольская ул., 17, стр. 3, 111674, Москва',
    coords:[55.68,37.91], type:'municipal', animals:['dogs','cats'],
    days:'уточнить', hours:'уточнить',
    help:['donate','walks','photo'],
    needs:'Сухой корм, лечебный корм для собак и кошек, брезентовые поводки 3 и 5 метров, древесный наполнитель для кошек.',
    phone:'+7 (967) 176-61-36',
    links:[['ВКонтакте','https://vk.com/sobakinekrasovka'],['Telegram','https://t.me/budni_lohmatogo_priuta'],['MAX','https://max.ru/join/S_wZGV1q944tpSCo92k_rBBd3g4UH6exxTezkwJjoxs']],
    photo:'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=640&auto=format&fit=crop'
  }
];

const helpNames = {
  donate:'донат', walks:'прогулки', guardian:'опекунство', photo:'съёмка',
  transport:'транспорт', care:'уход', education:'обучение', repair:'ремонт'
};
const helpIcons = {
  donate:'♡', walks:'🐕', guardian:'♥', photo:'📷',
  transport:'🚗', care:'🧼', education:'📚', repair:'🛠'
};
const animalNames = {dogs:'собаки', cats:'кошки'};
let activeHelp='all', activeAnimal='all', activeType='all', ymap=null, markers={};

function escapeHTML(value='') {
  return String(value).replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[ch]));
}

function filtered() {
  return shelters.filter(s =>
    (activeHelp==='all' || s.help.includes(activeHelp)) &&
    (activeAnimal==='all' || s.animals.includes(activeAnimal)) &&
    (activeType==='all' || s.type===activeType)
  );
}

function renderStatus() {
  const n=filtered().length;
  document.getElementById('map-status').textContent =
    `На карте отмечено ${n} ${n===1?'приют':n<5?'приюта':'приютов'}`;
}

function pawSvg(color) {
  return `<svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
    <g fill="${color}" stroke="#fff" stroke-width="2">
      <ellipse cx="10.5" cy="14" rx="5.1" ry="7" transform="rotate(-25 10.5 14)"/>
      <ellipse cx="22" cy="8.5" rx="5.1" ry="7" transform="rotate(-7 22 8.5)"/>
      <ellipse cx="34" cy="13" rx="5.1" ry="7" transform="rotate(25 34 13)"/>
      <ellipse cx="39" cy="25" rx="4.7" ry="6.2" transform="rotate(48 39 25)"/>
      <path d="M24 19 C17 19 10 27 11.5 34 C13 41 20 39 24 36.5 C28 39 35 41 36.5 34 C38 27 31 19 24 19Z"/>
    </g></svg>`;
}

function popup(s) {
  const typeLabel = s.type==='municipal' ? 'Муниципальный приют' : 'Частный приют';
  const animalLabel = s.animals.map(a=>animalNames[a]).join(' и ');
  const methods = s.help.map(key =>
    `<span class="shelter-help-item" title="${escapeHTML(helpNames[key])}">
      <span class="shelter-help-icon">${helpIcons[key]}</span>
      <span>${escapeHTML(helpNames[key])}</span>
    </span>`
  ).join('');
  const links = s.links.map(([label,url]) =>
    `<a href="${url}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>`
  ).join('');
  const phone = s.phone.includes('@')
    ? `<a href="mailto:${escapeHTML(s.phone)}">${escapeHTML(s.phone)}</a>`
    : escapeHTML(s.phone) + (s.email ? `<br><a href="mailto:${escapeHTML(s.email)}">${escapeHTML(s.email)}</a>` : '');
  return `<article class="shelter-popup">
    <img class="shelter-popup-photo" src="${s.photo}" alt="Иллюстративная фотография животных" loading="lazy">
    <div class="shelter-popup-content">
      <span class="shelter-popup-type">${typeLabel}</span>
      <h3>${escapeHTML(s.name)}</h3>
      <p class="shelter-popup-address">📍 ${escapeHTML(s.address)}</p>
      <div class="shelter-popup-time"><span>🕒</span><span><b>Время посещения</b><br>${escapeHTML(s.days)}, ${escapeHTML(s.hours)}</span></div>
      <p class="shelter-popup-animals">🐾 ${escapeHTML(animalLabel)}</p>
      <b class="shelter-popup-section-title">Как можно помочь</b>
      <div class="shelter-help-grid">${methods}</div>
      <b class="shelter-popup-section-title">Что требуется</b>
      <p class="shelter-popup-needs">${escapeHTML(s.needs)}</p>
      <b class="shelter-popup-section-title">Контакты</b>
      <p class="shelter-popup-contact">${phone}</p>
      <div class="shelter-popup-links">${links}</div>
    </div>
  </article>`;
}

function createYandexPlacemark(s, coords) {
  const color = s.type==='municipal' ? '#7A88FE' : '#F2A35B';
  const layout = ymaps.templateLayoutFactory.createClass(
    `<div class="yandex-paw-marker" style="--paw-color:${color}">${pawSvg(color)}</div>`
  );
  const mark = new ymaps.Placemark(coords, {
    hintContent:s.name,
    balloonContent:popup(s)
  }, {
    iconLayout:layout,
    iconShape:{type:'Circle',coordinates:[23,23],radius:23},
    balloonMaxWidth:340,
    balloonMaxHeight:520,
    hideIconOnBalloonOpen:false,
    hasBalloon:true
  });
  mark.events.add('click', () => mark.balloon.open());
  markers[s.id] = mark;
  ymap.geoObjects.add(mark);
}

async function resolveShelterCoordinates(s) {
  try {
    const result = await ymaps.geocode(s.address, {results:1});
    const first = result.geoObjects.get(0);
    if (first) return first.geometry.getCoordinates();
  } catch (error) {
    console.warn(`Не удалось определить адрес: ${s.name}`, error);
  }
  return s.coords;
}

async function initYandexMap() {
  await new Promise(resolve => ymaps.ready(resolve));
  const mapElement = document.getElementById('shelter-map');
  ymap = new ymaps.Map(mapElement, {
    center:[55.72,37.55],
    zoom:8,
    controls:['zoomControl','fullscreenControl']
  });
  ymap.behaviors.disable('scrollZoom');

  const locations = await Promise.all(shelters.map(async s => ({
    shelter:s, coords:await resolveShelterCoordinates(s)
  })));
  locations.forEach(({shelter,coords}) => createYandexPlacemark(shelter,coords));

  const bounds = ymap.geoObjects.getBounds();
  if (bounds) ymap.setBounds(bounds, {checkZoomRange:true, zoomMargin:45});
  applyMapFilters();
  setTimeout(() => ymap.container.fitToViewport(), 150);
}

function applyMapFilters() {
  const visibleIds = new Set(filtered().map(s=>s.id));
  shelters.forEach(s => {
    const marker = markers[s.id];
    if (!marker) return;
    const onMap = ymap.geoObjects.indexOf(marker) !== -1;
    if (visibleIds.has(s.id) && !onMap) ymap.geoObjects.add(marker);
    if (!visibleIds.has(s.id) && onMap) ymap.geoObjects.remove(marker);
  });
  renderStatus();
}

document.querySelectorAll('[data-help]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-help]').forEach(item=>item.classList.remove('active'));
    button.classList.add('active');
    activeHelp=button.dataset.help;
    applyMapFilters();
  });
});
document.getElementById('animal-filter').addEventListener('change', event => {
  activeAnimal=event.target.value;
  applyMapFilters();
});
document.getElementById('shelter-filter').addEventListener('change', event => {
  activeType=event.target.value;
  applyMapFilters();
});
document.getElementById('reset-filters').addEventListener('click', () => {
  activeHelp=activeAnimal=activeType='all';
  document.querySelectorAll('[data-help]').forEach(item =>
    item.classList.toggle('active',item.dataset.help==='all')
  );
  document.getElementById('animal-filter').value='all';
  document.getElementById('shelter-filter').value='all';
  applyMapFilters();
});

const YANDEX_KEY = window.YANDEX_MAPS_API_KEY || '';
function loadYandexApi(key) {
  return new Promise((resolve,reject) => {
    if (window.ymaps) return resolve();
    if (!key || key==='YOUR_YANDEX_MAPS_API_KEY') return reject(new Error('Не указан API-ключ Яндекс.Карт'));
    const script=document.createElement('script');
    script.src=`https://api-maps.yandex.ru/2.1/?apikey=${encodeURIComponent(key)}&lang=ru_RU`;
    script.onload=resolve;
    script.onerror=()=>reject(new Error('Не удалось загрузить Яндекс.Карты'));
    document.head.appendChild(script);
  });
}

loadYandexApi(YANDEX_KEY)
  .then(initYandexMap)
  .catch(error => {
    console.error(error);
    const mapElement=document.getElementById('shelter-map');
    mapElement.innerHTML='<div class="map-error"><span>🐾</span><b>Не удалось загрузить Яндекс.Карту</b><p>Проверь API-ключ и список разрешённых доменов в кабинете Яндекса.</p></div>';
    document.getElementById('map-status').textContent='Карта временно недоступна';
  });

// Calendar
const trips={'2026-11-30':{title:'Наш ближайший выезд 🐾',text:'Собираемся вместе, чтобы провести время с хвостиками, помочь с прогулками и заботой о приюте.',time:'Уточняется',place:'Приют объявим в наших соцсетях',bring:'Удобную одежду, закрытую обувь и хорошее настроение'},'2026-12-15':{title:'Декабрьская встреча с хвостиками ✨',text:'Продолжаем нашу добрую традицию: знакомимся с животными, гуляем и помогаем приюту с повседневными делами.',time:'Уточняется',place:'Подробности скоро в соцсетях',bring:'Удобную одежду, закрытую обувь и хорошее настроение'}};
let calYear=2026,calMonth=10,selectedDate='2026-11-30';
const monthNames=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
function dateKey(y,m,d){return `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;}
function renderCalendar(){
  document.getElementById('calendar-month').textContent=`${monthNames[calMonth]} ${calYear}`;
  const grid=document.getElementById('calendar-grid');
  grid.innerHTML='';
  ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].forEach(n=>{
    const e=document.createElement('div');
    e.className='calendar-dayname';
    e.textContent=n;
    grid.append(e);
  });
  const first=new Date(calYear,calMonth,1),offset=(first.getDay()+6)%7,days=new Date(calYear,calMonth+1,0).getDate();
  for(let i=0;i<offset;i++){
    const e=document.createElement('div');
    e.className='calendar-day muted-day';
    grid.append(e);
  }
  for(let d=1;d<=days;d++){
    const key=dateKey(calYear,calMonth,d),b=document.createElement('button');
    const today=new Date();
    const isToday=key===dateKey(today.getFullYear(),today.getMonth(),today.getDate());
    b.className='calendar-day'+(trips[key]?' event':'')+(isToday?' today':'')+(selectedDate===key?' selected':'');
    b.textContent=d;
    b.addEventListener('click',()=>{
      selectedDate=key;
      renderCalendar();
      renderTrip(key);
    });
    grid.append(b);
  }
}
function renderTrip(key){
  const t=trips[key],parts=key.split('-'),d=new Date(+parts[0],+parts[1]-1,+parts[2]);
  const info=document.getElementById('trip-info');
  if(!t){
    info.innerHTML=`<div class="trip-date">${d.getDate()} ${monthNames[d.getMonth()].toUpperCase()} · ${['ВОСКРЕСЕНЬЕ','ПОНЕДЕЛЬНИК','ВТОРНИК','СРЕДА','ЧЕТВЕРГ','ПЯТНИЦА','СУББОТА'][d.getDay()]}</div><h3>Пока без анонсов ♡</h3><p>На эту дату поездка ещё не запланирована. Заглядывай в календарь чуть позже — мы обязательно поделимся новостями!</p><a class="btn btn-primary" href="https://t.me/" target="_blank" rel="noopener">следить за анонсами ↗</a>`;
    return;
  }
  info.innerHTML=`<div class="trip-date">${d.getDate()} ${monthNames[d.getMonth()].toUpperCase()} · ${['ВОСКРЕСЕНЬЕ','ПОНЕДЕЛЬНИК','ВТОРНИК','СРЕДА','ЧЕТВЕРГ','ПЯТНИЦА','СУББОТА'][d.getDay()]}</div><h3>${t.title}</h3><p>${t.text}</p><div class="trip-detail"><span>🕒</span><span><b>Время:</b> ${t.time}</span></div><div class="trip-detail"><span>📍</span><span><b>Место:</b> ${t.place}</span></div><div class="trip-detail"><span>💌</span><span><b>Что взять:</b> ${t.bring}</span></div><a class="btn btn-primary" href="https://t.me/" target="_blank" rel="noopener">следить за анонсами ↗</a>`;
}
document.getElementById('prev-month').addEventListener('click',()=>{
  calMonth--;
  if(calMonth<0){calMonth=11;calYear--;}
  renderCalendar();
});
document.getElementById('next-month').addEventListener('click',()=>{
  calMonth++;
  if(calMonth>11){calMonth=0;calYear++;}
  renderCalendar();
});
renderCalendar();
renderTrip(selectedDate);

// Pet character interactions
const pets={rex:{title:'Привет, я Рекс!',text:'Я очень люблю гулять, а после прогулки всегда рад вкусному корму. Составишь мне компанию?'},mila:{title:'Привет, я Мила!',text:'Мне нравится спокойное общение и ласковые слова. Давай познакомимся без спешки?'},dach:{title:'Гав-гав, я Бублик!',text:'Я такса с большим сердцем и короткими лапками. Обожаю исследовать всё вокруг!'},black:{title:'Здравствуй, я Граф!',text:'Я серьёзный на вид, но очень ценю доброту и уважение к личному пространству.'},cat:{title:'Мяу, я Плюша!',text:'Я любопытная кошечка. Люблю наблюдать за всем с уютного места и знакомиться в своём темпе.'},kit:{title:'Привет, я Пончик!',text:'Я маленький исследователь! Мне нравятся игрушки, забота и вкусные кошачьи угощения.'}};
document.querySelectorAll('[data-pet]').forEach(b=>{
  const p=pets[b.dataset.pet];
  if(!p)return;
  const bubble=document.createElement('span');
  bubble.className='pet-bubble';
  bubble.innerHTML=`<span class="speech-label">говорит хвостик</span><strong>${p.title}</strong><span class="pet-bubble-text">${p.text}</span>`;
  b.appendChild(bubble);
  const show=()=>{
    document.querySelectorAll('[data-pet]').forEach(x=>x.classList.remove('selected','bubble-visible'));
    b.classList.add('selected','bubble-visible');
  };
  const hide=()=>{
    if(!b.matches(':focus'))b.classList.remove('bubble-visible');
  };
  b.addEventListener('mouseenter',show);
  b.addEventListener('mouseleave',hide);
  b.addEventListener('focus',show);
  b.addEventListener('blur',()=>b.classList.remove('bubble-visible'));
  b.addEventListener('click',()=>{
    if(window.matchMedia('(hover: none)').matches){
      const wasVisible=b.classList.contains('bubble-visible');
      document.querySelectorAll('[data-pet]').forEach(x=>x.classList.remove('selected','bubble-visible'));
      if(!wasVisible)show();
    }else show();
  });
});

// About section photo carousel
const aboutPhotos=[
{src:'пупся1.jpg',alt:'Коллаж с нашими хвостатыми друзьями'},
{src:'коти1.jpg',alt:'Мася — хвостатая подруга команды'},
{src:'пупся2.jpg',alt:'Рекс — один из наших хвостатых героев'},
{src:'котя2.jpg',alt:'Собака из ленты Лапок Вышки'},
{src:'172201.jpg',alt:'Собака из ленты Лапок Вышки'},
{src:'коти3.jpg',alt:'Рекс — один из наших хвостатых героев'}
];
let aboutPhotoIndex=0;
const aboutImage=document.getElementById('about-gallery-image');
const aboutDots=document.getElementById('about-gallery-dots');
function showAboutPhoto(index){
  aboutPhotoIndex=(index+aboutPhotos.length)%aboutPhotos.length;
  const photo=aboutPhotos[aboutPhotoIndex];
  aboutImage.src=photo.src;
  aboutImage.alt=photo.alt;
  aboutDots.querySelectorAll('button').forEach((dot,i)=>dot.classList.toggle('active',i===aboutPhotoIndex));
}
aboutPhotos.forEach((photo,i)=>{
  const dot=document.createElement('button');
  dot.type='button';
  dot.className='gallery-dot';
  dot.setAttribute('aria-label',`Показать фото ${i+1}`);
  dot.addEventListener('click',()=>showAboutPhoto(i));
  aboutDots.append(dot);
});
document.querySelector('.gallery-prev').addEventListener('click',()=>showAboutPhoto(aboutPhotoIndex-1));
document.querySelector('.gallery-next').addEventListener('click',()=>showAboutPhoto(aboutPhotoIndex+1));
showAboutPhoto(0);

// Educational article modals
const articles={ster:['Стерилизация: почему это важно?','<p>В приютах живут животные, которым особенно нужна забота. Стерилизация — один из способов ответственного отношения к домашним питомцам и профилактики появления нежелательного потомства.</p><h3>Что важно знать?</h3><p>Решение о процедуре, подходящем возрасте и подготовке принимает ветеринарный врач с учётом здоровья и особенностей конкретного животного. Не стоит давать питомцу лекарства или пытаться подготовить его самостоятельно.</p><p>Стерилизация не заменяет заботу: животному по-прежнему нужны безопасная среда, питание, движение и регулярные осмотры.</p>'],first:['Первый поход в приют: что взять с собой?','<p>Первый визит может немного волновать — это нормально! Главное правило: следуй инструкциям сотрудников и не торопи знакомство с животными.</p><h3>Небольшой чек-лист</h3><p>Надень удобную одежду, которую не жалко испачкать, и закрытую обувь. Возьми воду, заряженный телефон и хорошее настроение. Перчатки или другие вещи бери только по согласованию с приютом.</p><p>Не корми животных принесёнными лакомствами без разрешения: у каждого может быть свой рацион.</p>'],body:['Как понять, что животному комфортно?','<p>Животные общаются не только звуками. Положение тела, ушей и хвоста, взгляд и желание приблизиться или отойти могут многое рассказать.</p><h3>Главное — уважать границы</h3><p>Не нависай над животным, не хватай его и не заставляй общаться. Дай возможность самому подойти и всегда спрашивай сотрудника приюта, как правильно познакомиться.</p><p>Если животное отходит или выглядит напряжённым, лучше дать ему пространство. Спокойствие и терпение — тоже забота.</p>'],help:['Помощь приюту: не только прогулки','<p>Не каждый волонтёр может часто приезжать в приют — и это совершенно нормально. Помощь бывает очень разной!</p><h3>Как ещё можно поддержать?</h3><p>Приютам могут быть нужны транспорт, фото и видео для пристройства, помощь с уборкой и ремонтом, информационная поддержка, регулярные пожертвования или конкретные вещи из списка нужд.</p><p>Перед покупкой обязательно уточни актуальные потребности: так помощь точно окажется полезной.</p>']};
const modal=document.getElementById('article-modal');
document.querySelectorAll('[data-article]').forEach(b=>b.addEventListener('click',()=>{
  const a=articles[b.dataset.article];
  document.getElementById('modal-title').textContent=a[0];
  document.getElementById('modal-body').innerHTML=a[1];
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
}));
document.querySelector('.modal-close').addEventListener('click',()=>{
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
});
modal.addEventListener('click',e=>{
  if(e.target===modal){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
  }
});

// Paw cursor trail
let lastPaw=0;
const cursor=document.getElementById('paw-cursor');
document.addEventListener('mousemove',e=>{
  cursor.style.left=e.clientX+'px';
  cursor.style.top=e.clientY+'px';
  cursor.style.opacity='.28';
  const now=Date.now();
  if(now-lastPaw>230){
    lastPaw=now;
    const p=document.createElement('span');
    p.textContent='🐾';
    p.style.cssText=`position:fixed;left:${e.clientX+5}px;top:${e.clientY+4}px;z-index:9998;pointer-events:none;font-size:16px;opacity:.25;transform:rotate(${Math.random()*35-17}deg);transition:opacity 2.8s,transform 2.8s`;
    document.body.appendChild(p);
    setTimeout(()=>{
      p.style.opacity='0';
      p.style.transform+=' translateY(-8px)';
    },30);
    setTimeout(()=>p.remove(),3000);
  }
});
document.addEventListener('mouseleave',()=>cursor.style.opacity='0');

const menu=document.querySelector('.menu-toggle');
menu.addEventListener('click',()=>document.querySelector('.main-nav').classList.toggle('open'));
document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.main-nav').classList.remove('open')));
