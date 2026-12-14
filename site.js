const get=selector=>document.querySelector(selector);
const drawings={
  box:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M8 4l9 5',
  chart:'M3 3v18h18 M6 16l5-6 4 3 6-8 M16 5h5v5',
  send:'M2 10l20-8-7 20-4-9z M11 13L22 2',
  window:'M3 4h18v16H3z M3 9h18 M6 6.5h.3 M9 6.5h.3 M8 9v11',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0z M16 16l6 6',
  star:'M12 2l3 6.5 7 .9-5 5 .9 7-5.9-3.3-6 3.3 1-7-5-5 7-.9z',
  game:'M8 6h8c3 0 4 3 5 8 1 6-2 7-5 3l-1-1H9l-1 1c-3 4-6 3-5-3 1-5 2-8 5-8z M6 11h4m-2-2v4 M15 12h.2M17 10h.2',
  wallet:'M20 7H4a2 2 0 0 1 0-4h13v4 M2 5v13c0 2 1 3 3 3h15V7 M22 11h-6a2 2 0 0 0 0 5h6z',
  time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M12 6v6l4 2',
  bolt:'M14 2 3 14h8l-1 8 11-13h-8z',
  chat:'M20 4H4a2 2 0 0 0-2 2v14l5-3h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z M7 9h10M7 13h6',
  disc:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0z M12 5a7 7 0 0 1 7 7',
  arrow:'M4 12h16m-7-7 7 7-7 7',
  external:'M5 19 19 5M6 5h13v13',
  down:'m6 9 6 6 6-6',
  up:'M12 20V4m-7 7 7-7 7 7',
  menu:'M3 7h18M3 17h18',
  close:'m5 5 14 14m0-14L5 19',
  desktop:'M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2z M8 21h8m-4-4v4',
  server:'M4 3h16q1 0 1 1v5q0 1-1 1H4q-1 0-1-1V4q0-1 1-1zM4 14h16q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1zM7 6.5h.3M7 17.5h.3',
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  orbit:'M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0z M6 11C-6 21 5 22 17 13 27 5 22 2 17 5',
  layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  promo:'M4 8h4l12-5v16L8 14H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z M8 8v6m-3 0 1.5 7H10l-1.5-6 M22 9v4',
  sparkles:'M10 3c1 6 2 8 8 9-6 1-7 3-8 9-1-6-2-8-8-9 6-1 7-3 8-9z M19 2v6 M16 5h6 M19 16v4m-2-2h4',
  refresh:'M21 10a9 9 0 0 0-16-4L3 9m0-6v6h6m-6 5a9 9 0 0 0 16 4l2-3m0 6v-6h-6',
  check:'m4 12 5 5L20 6',
  sim:'M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 11h7v7H8zm3 0v7m0-4h4',
  key:'M13 6a5.5 5.5 0 1 1 0 8L6 21H3v-4l8-8a5.5 5.5 0 0 1 2-3z M17 8h.1'
};
const svg=key=>'<svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+(drawings[key] || drawings.grid)+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(node=>node.innerHTML=svg(node.dataset.icon));

// Decorative contours are generated locally, with no animation or external assets.
for (let i=0;i<32;i++) {
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',`M60 ${580+i*4} C570 ${390+i*9},770 ${850-i*14},1080 ${360+i*4} S1410 ${280-i*13},1680 ${80+i*9}`);
  get('#strands-paths').append(path);
}

const menu=get('#menu-button');
const navigation=get('#navigation');
const mobile=matchMedia('(max-width: 800px)');
function toggleMenu(open) {
  menu.hidden=!mobile.matches;
  navigation.hidden=mobile.matches && !open;
  menu.setAttribute('aria-expanded',String(open));
  menu.innerHTML=svg(open?'close':'menu');
}
toggleMenu(false);
mobile.addEventListener('change',()=>toggleMenu(false));
menu.onclick=()=>toggleMenu(navigation.hidden);
document.addEventListener('click',event=>{
  if (mobile.matches && !event.composedPath().includes(menu) && !navigation.hidden) toggleMenu(false);
});
document.addEventListener('keydown',event=>{
  if (event.key==='Escape' && mobile.matches && !navigation.hidden) {
    toggleMenu(false);
    menu.focus();
  }
});

// All sample stores, orders and bids live only in this page.
const stores=[
  {
    name:'Nova Store',icon:'orbit',proxy:'Прокси 01',lots:46,
    totals:{7:[42890,54,11800],30:[184250,218,48310],90:[510820,603,136410]},
    orders:[
      ['Telegram Stars','AutoStars','Ждём ответ','Покупатель получил запрос на подтверждение получателя. После ответа «+» плагин проверит лимит выдачи.'],
      ['eSIM для поездки','AppRoute Reseller','Выдан','Поставщик подтвердил покупку. Данные eSIM отправлены в переписку оплаченного заказа.'],
      ['Пополнение Steam','Пополнение Steam','На проверке','Логин подтверждён. Продавец проверяет расчёт поставщика перед оплатой.']
    ]
  },
  {
    name:'Pixel Market',icon:'game',proxy:'Прокси 02',lots:28,
    totals:{7:[25600,32,7350],30:[108900,138,28470],90:[322670,402,86700]},
    orders:[
      ['Бронь на вечер','Бронирование Steam','На проверке','Место зарезервировано. Продавец сверяет срок и подтверждает начало брони.'],
      ['Аренда на сутки','Аренда Steam','Выдан','Покупатель получил доступ на оплаченный срок. Перед окончанием аренды придёт напоминание.'],
      ['Ваучер','AppRoute Reseller','Выдан','Стоимость закупки уложилась в лимит. Плагин отправил ваучер в чат покупателя.']
    ]
  }
];
let store=stores[0];
let period=30;
let screen='analytics';
const number=new Intl.NumberFormat('ru-RU');
const rub=value=>number.format(value)+' ₽';
const daysFormat=new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'short',timeZone:'UTC'});
const inspect=get('#inspect');
let series=[];

function sampleDays(total,weights) {
  const sum=weights.reduce((a,b)=>a+b,0);
  const values=weights.map(weight=>Math.round(weight*total/sum));
  values[0]+=total-values.reduce((a,b)=>a+b,0);
  return values;
}

function dailyRevenue() {
  // The periods share their final days. Each segment adds up to the displayed total.
  const totals=store.totals;
  const lastWeek=store===stores[0]?[41,34,52,48,61,55,67]:[62,58,68,33,45,51,54];
  const earlier=[13,16,15,21,30,26,28,21,24,36,32,40,39,48,40,36,42,37,44,55,52,61,51];
  const month=store===stores[0]?earlier:earlier.slice().reverse();
  return [
    ...sampleDays(totals[90][0]-totals[30][0],Array.from({length:60},(_,i)=>month[i%month.length]+15)),
    ...sampleDays(totals[30][0]-totals[7][0],month),
    ...sampleDays(totals[7][0],lastWeek)
  ].slice(-period);
}

function showDay(index) {
  const {x,y,label,sales}=series[index];
  inspect.value=index;
  inspect.setAttribute('aria-valuetext',label+', '+rub(sales));
  get('#dot').setAttribute('cx',x);
  get('#dot').setAttribute('cy',y);
  get('#guide').setAttribute('d',`M${x} ${y}V142`);
  const tooltip=get('.point-label');
  tooltip.textContent=label+' · '+rub(sales);
  tooltip.style.left='clamp(72px, '+x/5+'%, 100% - 72px)';
}

function draw(days) {
  period=Number(days);
  const [revenue,orders,profit]=store.totals[period];
  get('#revenue').textContent=rub(revenue);
  get('#orders').textContent=orders;
  get('#profit').textContent=rub(profit);
  get('#lots').textContent=store.lots;
  const values=dailyRevenue();
  const max=Math.max(...values);
  series=values.map((sales,i)=>({
    x:8+484*i/(period-1),y:142-128*sales/max,sales,
    label:daysFormat.format(Date.UTC(2026,10,31-period+i))
  }));
  let path='M8 '+series[0].y;
  for (let i=1;i<period;i++) {
    const prev=series[i-1],next=series[i];
    const mid=(prev.x+next.x)/2;
    path+=` C${mid} ${prev.y} ${mid} ${next.y} ${next.x} ${next.y}`;
  }
  get('#line').setAttribute('d',path);
  get('#area').setAttribute('d',path+' V148H8Z');
  const axis=get('.axis');
  axis.replaceChildren();
  for (let i=0;i<5;i++) {
    const label=document.createElement('span');
    label.textContent=series[Math.round((period-1)*i/4)].label;
    axis.append(label);
  }
  inspect.max=period-1;
  showDay(period-1);
  for (const button of document.querySelectorAll('[data-days]')) {
    button.setAttribute('aria-pressed',String(Number(button.dataset.days)===period));
  }
}
inspect.oninput=()=>showDay(Number(inspect.value));
inspect.onpointermove=event=>{
  if (event.pointerType==='mouse' && !event.buttons) {
    const bounds=inspect.getBoundingClientRect();
    const d=(event.clientX-bounds.left)/bounds.width;
    showDay(Math.round(Math.min(1,Math.max(d,0))*(period-1)));
  }
};
inspect.onpointerleave=()=>{if (document.activeElement!==inspect) showDay(period-1);};
inspect.onblur=()=>showDay(period-1);
document.querySelectorAll('[data-days]').forEach(button=>button.onclick=()=>draw(button.dataset.days));

// Store selection is available from every screen and resets the previous bid draft.
const storeButton=get('#switch-store');
const storeList=get('#store-list');
const orderList=get('#order-list');
const tabButtons=document.querySelectorAll('[data-screen]');

function showScreen(next) {
  const picking=next==='stores';
  if (!picking) screen=next;
  get('#stores').hidden=!picking;
  storeButton.setAttribute('aria-expanded',String(picking));
  for (const button of tabButtons) {
    const selected=button.dataset.screen===next;
    button.setAttribute('aria-pressed',String(selected));
    get('#'+button.dataset.screen).hidden=!selected;
  }
}
function selectOrder(index) {
  const [,plugin,,description]=store.orders[index];
  for (const [i,button] of Array.from(orderList.children).entries()) {
    button.setAttribute('aria-pressed',String(i===index));
  }
  const info=get('#order-info');
  const detailsLink=document.createElement('button');
  detailsLink.innerHTML=plugin+svg('external');
  detailsLink.setAttribute('aria-label','О плагине '+plugin);
  detailsLink.onclick=()=>details(plugins.find(entry=>entry[0]===plugin));
  const copy=document.createElement('p');
  copy.textContent=description;
  info.replaceChildren(detailsLink,copy);
}
function changeStore(next) {
  store=next;
  get('#store-name').textContent=store.name;
  get('#switch-store .avatar').innerHTML=svg(store.icon);
  get('#demo').classList.toggle('alternate',store!==stores[0]);
  for (const [i,button] of Array.from(storeList.children).entries()) {
    button.setAttribute('aria-pressed',String(stores[i]===store));
  }
  orderList.replaceChildren();
  for (const [i,[name,plugin,status]] of store.orders.entries()) {
    const item=document.createElement('button');
    const icon=plugins.find(entry=>entry[0]===plugin)[2];
    item.innerHTML='<span class="order-icon">'+svg(icon)+'</span><b>'+name+'</b><small>'+status+'</small>';
    item.classList.toggle('issued',status==='Выдан');
    item.onclick=()=>selectOrder(i);
    orderList.append(item);
  }
  selectOrder(0);
  draw(period);
  resetAd();
}
for (const example of stores) {
  const item=document.createElement('button');
  item.innerHTML='<span class="avatar">'+svg(example.icon)+'</span><span><b>'+example.name+
    '</b><small>'+example.proxy+'</small></span><span class="chosen">'+svg('check')+'</span>';
  item.onclick=()=>{
    if (store!==example) changeStore(example);
    showScreen(screen);
    get('#demo-status').textContent='Выбран '+example.name+'. '+example.proxy+'.';
    storeButton.focus({preventScroll:true});
  };
  storeList.append(item);
}
tabButtons.forEach(button=>button.onclick=()=>showScreen(button.dataset.screen));
storeButton.onclick=()=>showScreen(get('#stores').hidden?'stores':screen);
get('#demo').addEventListener('keydown',event=>{
  if (event.key==='Escape' && !get('#stores').hidden) {
    showScreen(screen);
    storeButton.focus();
  }
});
get('#show-stores').onclick=()=>{showScreen('stores');storeButton.focus({preventScroll:true});};

// Demo only. Integer cents avoid rounding group totals twice.
const adForm=get('#ad-form');
const bid=get('#bid');
const duration=get('#duration');
const usd=new Intl.NumberFormat('ru-RU',{style:'currency',currency:'USD'});
const dollars=cents=>usd.format(cents/100);
function estimate() {
  const selected=Array.from(adForm.querySelectorAll('input:checked'),input=>input.value);
  const rate=bid.value.trim().replace(',','.');
  const cents=/^\d{1,4}(?:\.\d{1,2})?$/.test(rate)?Math.round(Number(rate)*100):0;
  const perLot=cents*Number(duration.value);
  const total=perLot*selected.length;
  const error=!selected.length?'Выберите хотя бы один лот.':
    !cents?'Укажите ставку от 0,01 до 9 999,99 $ с точностью до цента.':'';
  get('#estimate').textContent=total?dollars(total):'—';
  get('#ad-message').textContent=error;
  adForm.querySelector('button').disabled=Boolean(error);
  bid.setAttribute('aria-invalid',String(!cents));
  return {selected,cents,perLot,total};
}
function adStep(panel) {
  adForm.hidden=panel!=='ad-form';
  get('#review').hidden=panel!=='review';
  get('#confirmed').hidden=panel!=='confirmed';
}
function resetAd() {
  adForm.reset();
  const lots=get('#ad-lots');
  lots.replaceChildren();
  for (const [i,[name]] of store.orders.entries()) {
    const label=document.createElement('label');
    const checkbox=document.createElement('input');
    checkbox.type='checkbox';
    checkbox.value=name;
    checkbox.defaultChecked=i<2;
    label.append(checkbox,name);
    lots.append(label);
  }
  adStep('ad-form');
  estimate();
}
adForm.oninput=estimate;
adForm.onsubmit=event=>{
  event.preventDefault();
  const {selected,cents,perLot,total}=estimate();
  if (!total) return;
  get('#ad-summary').textContent=store.name+' · '+dollars(cents)+' × '+duration.selectedOptions[0].textContent+' за каждый лот';
  const list=get('#ad-breakdown');
  list.replaceChildren();
  for (const name of selected) {
    const row=document.createElement('li');
    const price=document.createElement('span');
    price.textContent=dollars(perLot);
    row.append(name,price);
    list.append(row);
  }
  get('#total').textContent=dollars(total);
  adStep('review');
  get('#confirm-ad').focus({preventScroll:true});
  get('#demo-status').textContent='Проверьте расчёт. Итого '+dollars(total);
};
get('#edit-ad').onclick=()=>{adStep('ad-form');bid.focus({preventScroll:true});};
get('#confirm-ad').onclick=()=>{
  adStep('confirmed');
  get('#demo-status').textContent='Демонстрация завершена без списаний.';
  get('#reset-ad').focus({preventScroll:true});
};
get('#reset-ad').onclick=()=>{resetAd();get('#ad-lots input').focus({preventScroll:true});};

// Add one row per plugin: name, category, icon key, summary, setup, workflow.
// Categories, counts, modal details and the search index come from these rows.
const plugins=[
  ['AutoStars','Выдача','star','Отправляйте Telegram Stars, когда покупатель подтвердит получателя.','Подключите KRAB.GG или адаптер и укажите количество Stars на один лот.','Покупатель отправляет @username и подтверждает его знаком +. Выдачу сверх установленного лимита продавец проверяет вручную.'],
  ['AutoSMM','Выдача','chart','Соберите ссылки от покупателей и отслеживайте статус заказов у SMM-поставщика.','Нужны адрес и ключ SMM API, ID услуги и количество единиц на один лот.','Покупатель присылает ссылку и подтверждает её. В чате можно запросить #статус и, если поддерживается, #рефилл.'],
  ['AppRoute Reseller','Выдача','sim','Отправляйте ваучеры и данные eSIM в чат после оплаты заказа.','Укажите ключ AppRoute, привяжите позицию каталога и задайте предел закупки.','После оплаты покупатель получает данные в чате GGsel. Неясный результат закупки требует сверки у поставщика.'],
  ['Аренда Steam','Steam','game','Выдайте свободный аккаунт на оплаченный срок и напомните о возврате.','Настройте пул аккаунтов и свяжите его с лотом GGsel.','Заказ занимает свободное место на оплаченный срок. При нехватке мест продавец увидит очередь.'],
  ['Бронирование Steam','Steam','time','Зарезервируйте место на выбранное число часов и следите за сроком брони.','Добавьте ресурсы бронирования, выберите товар и укажите длительность.','Панель учитывает занятость ресурса и время окончания брони. Доступ покупателю выдаёт продавец.'],
  ['Пополнение Steam','Steam','wallet','Проверьте логин покупателя и ограничьте сумму пополнения.','Подключите NS.Gifts. Укажите сумму в долларах и предел списания.','Покупатель присылает логин Steam и подтверждает его знаком +. Оплата по умолчанию остаётся под контролем продавца.'],
  ['Offline Activite','Steam','disc','Отслеживайте сроки офлайн-доступов и заказы, требующие проверки.','Настройте доступы и привязки товаров в разделе Offline Activite.','Продавец видит выданные доступы, оставшийся срок и заказы, требующие проверки.'],
  ['Roblox Game Pass','Каталог','game','Проверьте игровые пропуски и соберите их в каталог для своих игр Roblox.','Укажите ключ Roblox Open Cloud и настройте данные игры в панели.','Проверьте параметры пропуска перед добавлением в каталог. Эта проверка не совершает покупку.'],
  ['Автоматизация','Магазин','bolt','Настройте автоответы в чатах и управляйте лотами по расписанию.','Подключите магазин, настройте шаблоны, бота и нужные правила.','Новые сообщения попадают в панель, а типовые вопросы обрабатываются по заданным правилам.'],
  ['Реклама','Магазин','promo','Добавляйте сразу несколько лотов в рекламу и смотрите дневной отчёт: ставка, расход, продажи и чистая прибыль после закупки.','Подключите GGsel и при необходимости укажите закупку в карточке лота. Для ставки нужен публичный ID товара.','Укажите период и дневную ставку в долларах, проверьте итог по каждому лоту и сверяйте дневной результат с GGsel.'],
  ['Отзывы','Магазин','chat','Соберите отзывы о магазине и подготовьте ответы покупателям.','Подключите GGsel. Для публикации ответа понадобится адаптер кабинета.','Прочитайте отзыв и подготовьте ответ по шаблону. Автоматические ответы включаются отдельно.'],
  ['Контроль остатков','Магазин','layers','Следите за запасом активных лотов и получайте предупреждения в панель и Telegram до обнуления.','Подключите GGsel, задайте порог остатка в штуках и включите дублирование в Telegram при необходимости.','При снижении остатка до порога приходит предупреждение; повторное сработает после пополнения выше порога.'],
  ['Правила автоответов','Магазин','chat','Приветствуйте новых покупателей и отвечайте по ключевым словам с привязкой к отдельным лотам.','Подключите GGsel, задайте приоритет правил, фразы и переменные {order}, {product}, {lot}, {quantity}.','Срабатывает одно правило с наибольшим приоритетом и паузой против спама, не мешая активной автовыдаче.'],
  ['Ежедневный отчёт','Аналитика','chart','Получайте в Telegram сводку за вчера: заказы, выручку и чистую прибыль в рублях или долларах.','Подключите GGsel и Telegram-бота, выберите время отправки, часовой пояс и валюту отчёта.','После обновления продаж бот отправляет сводку с учётом закупки и комиссии; пример виден прямо в панели.']
];
let group='Все';
const catalog=get('#catalog'),search=get('#query'),dialog=get('#plugin-dialog');
const normalize=text=>text.toLowerCase().replaceAll('ё','е').trim();
const index=plugins.map(([name,category,,copy,setup,flow])=>normalize([name,category,copy,setup,flow].join(' ')));

function details([name,category,icon,copy,setup,flow]) {
  const panel=get('#plugin-content');
  panel.innerHTML='<div class="plugin-top"><span class="symbol">'+svg(icon)+'</span>'+category+'</div>'+
    '<h2 id="plugin-name">'+name+'</h2><p>'+copy+'</p>'+
    '<h3>Как это работает</h3><p>'+flow+'</p><h3>Как подключить</h3><p>'+setup+'</p>';
  dialog.showModal();
  dialog.scrollTop=0;
}

function filter() {
  const words=normalize(search.value).split(/\s+/);
  catalog.replaceChildren();
  for (const [i,entry] of plugins.entries()) {
    const [name,category,icon,copy]=entry;
    if ((group!=='Все' && group!==category) || !words.every(word=>index[i].includes(word))) continue;
    const card=document.createElement('button');
    card.className='plugin tint'+(i%4);
    card.type='button';
    card.setAttribute('aria-haspopup','dialog');
    card.innerHTML='<span class="plugin-top"><span class="symbol">'+svg(icon)+'</span>'+category+
      '<span class="plugin-arrow">'+svg('external')+'</span></span><b>'+name+'</b><span>'+copy+'</span>';
    card.onclick=()=>details(entry);
    catalog.append(card);
  }
  get('#result-count').textContent='Найдено плагинов — '+catalog.childElementCount;
  get('#no-results').hidden=catalog.childElementCount>0;
  for (const button of get('#filters').children) button.setAttribute('aria-pressed',String(button.dataset.group===group));
}

for (const label of ['Все',...new Set(plugins.map(p=>p[1]))]) {
  const button=document.createElement('button');
  const count=document.createElement('span');
  count.textContent=label==='Все'?plugins.length:plugins.filter(p=>p[1]===label).length;
  button.append(label,count);
  button.dataset.group=label;
  button.onclick=()=>{group=label;filter();};
  get('#filters').append(button);
}
get('#from-plugin').onclick=()=>dialog.close();
dialog.onclick=event=>{
  if (event.target!==dialog) return;
  const {left,right,top,bottom}=dialog.getBoundingClientRect();
  if (event.clientX<left || event.clientX>right || event.clientY<top || event.clientY>bottom) dialog.close();
};
get('#reset').onclick=()=>{group='Все';search.value='';filter();search.focus();};
search.oninput=()=>{group='Все';filter();};
filter();
changeStore(store);

// Subscription requests are the only network operations on this page.
const form=get('#request'),note=get('#status'),receipt=get('#receipt');
const date=ts=>new Date(ts).toLocaleDateString('ru-RU');
const periods={1:'1 месяц',3:'3 месяца',12:'1 год'};
let current=null;
const renew=get('#renew'),cancel=get('#cancel'),submit=form.querySelector('button');
const apiOrigin=document.documentElement.dataset.api || (location.hostname.endsWith('.github.io')?'https://185-255-132-103.sslip.io':'');
const apiUrl=apiOrigin+'/api/subscription';
const receiptStorageKey='akos_receipt';
function storedReceipt() {
  if (!apiOrigin) return '';
  try { const v=localStorage.getItem(receiptStorageKey) || ''; return /^[a-f0-9]{64}$/.test(v)?v:''; } catch { return ''; }
}
function saveReceipt(value) {
  if (!apiOrigin) return;
  try { if (value) localStorage.setItem(receiptStorageKey,value); else localStorage.removeItem(receiptStorageKey); } catch {}
}
async function request(method,data) {
  const headers=data?{'Content-Type':'application/json'}:{};
  const token=storedReceipt();
  if (token) headers['X-Receipt']=token;
  if (method==='DELETE') headers['X-Application']=current?.renewal?.number || current?.number || '';
  const response=await fetch(apiUrl,{method,cache:'no-store',headers,body:data?JSON.stringify(data):undefined});
  const result=await response.json();
  if (!response.ok) throw Object.assign(new Error(result.error),{status:response.status});
  if (result.receipt) saveReceipt(result.receipt);
  if (method==='DELETE' && !result.subscription) saveReceipt('');
  return result.subscription;
}
function render(row,renewing=false) {
  current=row;
  const active=row?.state==='active';
  const pending=row?.state==='pending';
  const waiting=Boolean(row?.renewal);
  form.hidden=!renewing && (pending || active || waiting);
  receipt.hidden=!(pending || active || waiting);
  get('#contact').hidden=form.elements.contact.disabled=renewing;
  get('#renew-hint').hidden=!renewing;
  get('#submit-label').textContent=renewing?'Запросить продление':'Оставить заявку';
  get('#back-to-receipt').hidden=!renewing;
  cancel.hidden=!(pending || waiting);
  cancel.textContent=waiting?'Отозвать продление':'Отозвать заявку';
  renew.hidden=!active || waiting || renewing;
  if (receipt.hidden) return;
  if (!renewing) form.reset();
  get('#result-title').textContent=pending?'Заявка принята':active?'Подписка активна':'Срок подписки истёк';
  const info=pending?periods[row.months]+'. Ожидайте сообщения в Telegram для согласования стоимости. Проверяйте статус в этом браузере.':
    (active?'Действует до ':'Завершилась ')+date(row.expires)+'.';
  get('#result').textContent='№ '+row.number+' · '+info+(waiting?' Продление на '+periods[row.renewal.months]+
    ' (заявка № '+row.renewal.number+') ожидает подтверждения.':'');
}
async function update(method='GET',data){
  const buttons=document.querySelectorAll('.signup button');
  buttons.forEach(b=>b.disabled=true);
  const old=current;
  note.classList.remove('error');
  note.textContent=method==='POST'?'Отправляем заявку…':old?'Обновляем статус…':'';
  try {
    const row=await request(method,data);
    render(row);
    if (method==='POST' && !receipt.hidden) get('#result-title').focus();
    if (method==='DELETE') {
      if (receipt.hidden) form.querySelector('input:checked').focus();
      else get('#result-title').focus();
    }
    note.textContent='';
    if (method==='DELETE') note.textContent=old?.renewal?'Заявка на продление отозвана.':'Заявка отозвана. Контакт удалён.';
    else if (row?.state==='expired' && !row.renewal) note.textContent='Подписка завершилась '+date(row.expires)+'. Можно оставить новую заявку.';
    else if (method==='GET' && old) note.textContent=row?'Статус обновлён.':'Заявка удалена или срок её хранения истёк.';
  } catch(error) {
    if (error.status===409) {
      try {render(await request('GET'));} catch { /* Keep the last known state if the connection drops. */ }
    }
    note.classList.add('error');
    note.textContent=error instanceof TypeError || error instanceof SyntaxError?'Сервис заявок недоступен. Проверьте подключение и повторите позже.':error.message;
  } finally {buttons.forEach(b=>b.disabled=false);}
}
form.onsubmit=event=>{
  event.preventDefault();
  if (submit.disabled) return;
  const values=new FormData(form);
  const target=form.elements.contact.disabled?{renew:current.number}:{contact:values.get('contact')};
  void update('POST',{months:Number(values.get('months')),consent:values.has('consent'),...target});
};
renew.onclick=()=>{note.textContent='';render(current,true);form.querySelector('input:checked').focus();};
get('#back-to-receipt').onclick=()=>{note.textContent='';render(current);renew.focus();};
get('#refresh').onclick=()=>update();
cancel.onclick=()=>{if(confirm(current?.renewal?'Отозвать заявку на продление? Текущий срок сохранится.':'Отозвать заявку и удалить контакт?'))void update('DELETE');};
if (location.protocol==='file:') note.textContent='Оформление доступно на работающем сайте akosgg.';
else void update();
