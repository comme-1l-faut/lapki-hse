// ===== ДАННЫЕ ПРИЮТОВ (без изменений) =====
const shelters = [
  {id:'zoorassvet',name:'Зоорассвет',address:'Рассветная аллея, 10, Москва',coords:[55.75,37.62],type:'municipal',animals:['dogs','cats'],days:'вт–чт, сб–вс',hours:'13:00–17:00',help:['donate','walks','guardian','photo','transport','care'],helpText:'донат · прогулки · опекунство · съёмка · транспорт · уход',needs:'Пелёнки, консервы для щенков, ветошь.',phone:'8 (909) 918-59-23',links:[['Telegram','https://t.me/zoorassvet'],['ВКонтакте','https://vk.com/priyut_zoorassvet']],color:'#7A88FE'},
  {id:'dubovaya',name:'Дубовая роща',address:'Проспект Дубовой Рощи, вл. 23–25, Москва',coords:[55.82,37.62],type:'municipal',animals:['dogs'],days:'пн, ср, пт–вс',hours:'10:00–19:00',help:['donate','walks','guardian','photo','transport','care'],helpText:'донат · прогулки · опекунство · съёмка · транспорт · уход',needs:'Список необходимых вещей лучше уточнить у приюта.',phone:'gavgavsobachka@bk.ru',links:[['Сайт','https://priyut-ostankino.ru'],['Telegram','https://t.me/dubovaia_roscha']],color:'#7A88FE'},
  {id:'pushistyi',name:'Пушистый друг',address:'Поселение Краснопахорское, Москва',coords:[55.43,37.19],type:'municipal',animals:['dogs','cats'],days:'вт, ср, пт–вс',hours:'09:00–18:00',help:['donate','walks','guardian','photo','care'],helpText:'донат · прогулки · опекунство · съёмка · уход',needs:'Корма: ПетПрайд, Стардог, АльфаПет (для чувствительного пищеварения), Авард, Авва, ПроПлан, Роял Канин, Сириус; лекарства Фенпраз Форте; средства от блох Дана и Барс.',phone:'+7 980-200-56-09',links:[['Telegram','https://t.me/push_drug'],['ВКонтакте','https://vk.ru/push_drug'],['MAX','https://max.ru/channel_push_drug']],color:'#7A88FE'},
  {id:'yuna',name:'Юна',address:'Подольск, д. Кутьино, 64',coords:[55.39,37.55],type:'private',animals:['dogs','cats'],days:'ежедневно',hours:'10:00–22:00',help:['donate','walks','guardian','photo','transport','care','education'],helpText:'донат · прогулки · опекунство · съёмка · транспорт · уход · обучение',needs:'Миски из нержавеющей стали (непроливайки 0,5 и 1 л), автогамаки, контейнеры с крышкой на 10 л, стерильные марлевые салфетки 16×14 и 45×29.',phone:'Контакты — в соцсетях приюта',links:[['ВКонтакте','https://vk.com/yunacenter'],['Telegram','https://t.me/yuna_center']],color:'#f2a35b'},
  {id:'domik',name:'Домик мелкашей',address:'Балашиха, мкр. Кучино, ул. Юннатов, 2Б',coords:[55.75,37.94],type:'private',animals:['dogs'],days:'ежедневно',hours:'09:00–21:00',help:['donate','walks','photo','transport','care','repair'],helpText:'донат · прогулки · съёмка · транспорт · уход · ремонт',needs:'Список необходимых вещей лучше уточнить у приюта.',phone:'+7 (925) 155-35-35 · domik3535@yandex.ru',links:[['Telegram','https://t.me/domik_melkashei'],['ВКонтакте','https://vk.ru/domik_melkashei']],color:'#f2a35b'},
  {id:'nekrasovka',name:'Некрасовка',address:'2-я Вольская ул., 17, стр. 3, Москва',coords:[55.68,37.91],type:'municipal',animals:['dogs','cats'],days:'уточнить',hours:'уточнить',help:['donate','walks','photo'],helpText:'донат · прогулки · съёмка',needs:'Сухой и лечебный корм для собак и кошек, брезентовые поводки 3 и 5 м, древесный наполнитель для кошек.',phone:'+7 (967) 176-61-36',links:[['ВКонтакте','https://vk.com/sobakinekrasovka'],['Telegram','https://t.me/budni_lohmatogo_priuta'],['MAX','https://max.ru/join/S_wZGV1q944tpSCo92k_rBBd3g4UH6exxTezkwJjoxs']],color:'#7A88FE'}
];

const helpNames = {donate:'донат',walks:'прогулки',guardian:'опекунство',photo:'съёмка',transport:'транспорт',care:'уход',education:'обучение',repair:'ремонт'};

// ===== HTML ПОПАПА (тот же, что был) =====
const popup = s => `
  <div class="shelter-popup">
    <h3>${s.name}</h3>
    <p>📍 ${s.address}</p>
    <p>🕒 ${s.days}, ${s.hours}</p>
    <p class="popup-tags">🐾 ${s.animals.map(a=>a==='dogs'?'собаки':'кошки').join(' и ')}</p>
    <p><b>Помощь:</b> ${s.helpText}</p>
    <p><b>Нужно:</b> ${s.needs}</p>
    <p><b>Контакты:</b> ${s.phone}</p>
    <p>${s.links.map(x=>`<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join(' · ')}</p>
  </div>`;

// ===== СОСТОЯНИЕ ФИЛЬТРОВ =====
let activeHelp = 'all', activeAnimal = 'all', activeType = 'all';
let ymap = null;
const markers = {}; // id -> placemark

// ===== SVG ЛАПКИ (тот же, что был) =====
function pawSvg(color) {
  return `<svg viewBox="0 0 48 48" width="42" height="42" xmlns="http://www.w3.org/2000/svg">
    <g fill="${color}" stroke="#fff" stroke-width="1.8">
      <ellipse cx="12" cy="13" rx="5.3" ry="7" transform="rotate(-25 12 13)"/>
      <ellipse cx="23" cy="9" rx="5.3" ry="7" transform="rotate(-7 23 9)"/>
      <ellipse cx="34" cy="13" rx="5.3" ry="7" transform="rotate(25 34 13)"/>
      <ellipse cx="39" cy="24" rx="4.7" ry="6.3" transform="rotate(48 39 24)"/>
      <path d="M24 20 C17 20 10 28 12 35 C14 42 20 39 24 37 C28 39 34 42 36 35 C38 28 31 20 24 20Z"/>
    </g>
  </svg>`;
}

// ===== Кастомный layout маркера-лапки =====
function createPawLayout(color) {
  return ymaps.templateLayoutFactory.createClass(
    `<div class="paw-marker">${pawSvg(color)}</div>`,
    {
      build: function () {
        this.constructor.superclass.build.call(this);
        // Центрируем маркер: сдвигаем на половину ширины/высоты вверх-влево
        const el = this.getParentElement();
        el.style.position = 'absolute';
        el.style.transform = 'translate(-50%, -100%)';
        el.style.pointerEvents = 'auto';
        el.style.cursor = 'pointer';
      }
    }
  );
}

// ===== ИНИЦИАЛИЗАЦИЯ ЯНДЕКС.КАРТ =====
function initYandex() {
  ymaps.ready(() => {
    const el = document.getElementById('shelter-map');
    el.innerHTML = '';

    ymap = new ymaps.Map(el, {
      center: [55.72, 37.55],
      zoom: 8,
      controls: ['zoomControl']
    });

    // Убираем лишние элементы управления, оставляем только зум
    ymap.behaviors.disable('scrollZoom');

    // Создаём маркеры
    shelters.forEach(s => {
      const color = s.type === 'municipal' ? '#6D8FE8' : '#F29A52';
      const PawLayout = createPawLayout(color);

      const placemark = new ymaps.Placemark(s.coords, {
        hintContent: s.name,
        balloonContent: popup(s)
      }, {
        iconLayout: PawLayout,
        iconShape: {
          type: 'Circle',
          coordinates: [21, 21],
          radius: 21
        },
        zIndex: 10
      });

      // Открываем балун при наведении (как было в Leaflet)
      placemark.events.add('mouseenter', () => placemark.balloon.open());
      placemark.events.add('mouseleave', () => placemark.balloon.close());

      ymap.geoObjects.add(placemark);
      markers[s.id] = placemark;
    });

    applyMapFilters();
  });
}

// ===== ФИЛЬТРАЦИЯ =====
function filtered() {
  return shelters.filter(s =>
    (activeHelp === 'all' || s.help.includes(activeHelp)) &&
    (activeAnimal === 'all' || s.animals.includes(activeAnimal)) &&
    (activeType === 'all' || s.type === activeType)
  );
}

function renderStatus() {
  const n = filtered().length;
  const word = n === 1 ? 'приют' : (n < 5 ? 'приюта' : 'приютов');
  document.getElementById('map-status').textContent = `На карте отмечено ${n} ${word}`;
}

function applyMapFilters() {
  const visible = filtered();
  const ids = new Set(visible.map(s => s.id));

  if (!ymap) return;

  shelters.forEach(s => {
    const m = markers[s.id];
    if (!m) return;
    if (ids.has(s.id)) {
      if (!ymap.geoObjects.has(m)) ymap.geoObjects.add(m);
    } else {
      if (ymap.geoObjects.has(m)) ymap.geoObjects.remove(m);
    }
  });

  renderStatus();
}

// ===== ОБРАБОТЧИКИ ФИЛЬТРОВ =====
document.querySelectorAll('[data-help]').forEach(b =>
  b.addEventListener('click', () => {
    document.querySelectorAll('[data-help]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    activeHelp = b.dataset.help;
    applyMapFilters();
  })
);

document.getElementById('animal-filter').addEventListener('change', e => {
  activeAnimal = e.target.value;
  applyMapFilters();
});

document.getElementById('shelter-filter').addEventListener('change', e => {
  activeType = e.target.value;
  applyMapFilters();
});

document.getElementById('reset-filters').addEventListener('click', () => {
  activeHelp = activeAnimal = activeType = 'all';
  document.querySelectorAll('[data-help]').forEach(x =>
    x.classList.toggle('active', x.dataset.help === 'all')
  );
  document.getElementById('animal-filter').value = 'all';
  document.getElementById('shelter-filter').value = 'all';
  applyMapFilters();
});

// ===== ЗАПУСК =====
initYandex();
