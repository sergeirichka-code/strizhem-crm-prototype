const haircuts=[
{id:'box',name:'Бокс',price:400,image:'./haircut-crops/box.png'},
{id:'halfbox',name:'Полубокс',price:700,image:'./haircut-crops/halfbox.png'},
{id:'classic',name:'Классика',price:900,image:'./haircut-crops/classic.png'},
{id:'canada',name:'Канадка',price:900,image:'./haircut-crops/canada.png'},
{id:'platform',name:'Площадка',price:900,image:'./haircut-crops/platform.png'},
{id:'model',name:'Модельная',price:900,image:'./haircut-crops/model.png'},
{id:'kids',name:'Детская',price:700,image:'./haircut-crops/kids.png'}
];
const extras=[
{id:'wash-style',name:'Мытьё головы',description:'/ Стайлинг',price:100,priceLabel:'100 / 100 ₽',image:'./extra-services/wash.png'},
{id:'personal',name:'Персонализация',price:300,image:'./extra-services/personal.png'},
{id:'beard',name:'Оформление бороды',description:'/ Моделирование бороды',price:500,priceLabel:'500 / 700 ₽',image:'./extra-services/beard-shape.png'},
{id:'super-shave',name:'Супер Бритьё',price:1200,image:'./extra-services/super-shave.png'},
{id:'camouflage',name:'Камуфляж Бороды',description:'/ Камуфляж Головы',price:800,priceLabel:'800 / 1000 ₽',image:'./extra-services/beard-camouflage.png'},
{id:'fade',name:'Фейд',description:'(дополнительный элемент в стрижке)',price:200,image:'./extra-services/fade.png'},
{id:'mask',name:'Чёрная маска',price:600,image:'./extra-services/black-mask.png'},
{id:'edge',name:'Окантовка',price:200,image:'./extra-services/edge.png'},
{id:'wash-dry',name:'Мытьё + сушка',price:200,image:'./extra-services/wash-dry.png'},
{id:'depilation',name:'Депиляция',description:'(стоимость за 1 зону)',price:300,image:'./extra-services/depilation.png'},
{id:'personal-pro',name:'Персонализация ПРО',price:500,image:'./extra-services/personal-pro.png'},
{id:'shaver',name:'Бритьё шейвером',price:800,image:'./extra-services/shaver.png'}
];
const sources=[
{id:'yandex',label:'Яндекс-карты',icon:'yandex'},
{id:'2gis',label:'2ГИС',icon:'2gis'},
{id:'google',label:'Гугл-карты',icon:'google'},
{id:'flyer',label:'Листовка',icon:'flyer'},
{id:'recommend',label:'Рекомендация',icon:'recommend'},
{id:'site',label:'Сайт',icon:'site'},
{id:'social',label:'Соц сети',icon:'social'},
{id:'walkin',label:'Проходил мимо',icon:'walkin'},
{id:'regular',label:'Постоянный клиент',icon:'regular'}
];
const masters=[
{id:101,display:1,enabled:true},
{id:102,display:2,enabled:true},
{id:103,display:3,enabled:true},
{id:104,display:4,enabled:false},
{id:105,display:5,enabled:false}
];
const state={screen:'home',flow:'services',base:null,selectedExtras:{},phone:'',consentAccepted:true,master:null,masterBackendId:null,rating:null,selectedSource:null,modal:null,entry:'haircut',promoCode:'',promoDraft:'',promoError:'',promoValidating:false,useBonuses:false,bonusVerified:false,birthDraft:'',birthError:'',birthValidating:false,servicePin:'',servicePinError:'',servicePinValidating:false,serviceAuthed:false,serviceBusy:null,serviceMessages:[],promotionSelection:null,promotionNavigating:false,cosmeticsCategory:'shampoo',cosmeticsManufacturer:'ESTEL',cosmeticsCart:{},receiptTo:'none',receiptPhone:'',receiptEmail:'',emailDraft:'',emailError:'',emailSaving:false,emailShift:false,emailSelectedDomain:'@mail.ru',paymentMethod:'',cardPaymentStatus:'idle',cardPaymentLocked:false,cardPaymentAmount:0,cardPaymentMessage:'',sbpPaymentStatus:'idle',sbpPaymentLocked:false,sbpPaymentAmount:0,sbpPaymentMessage:'',sbpTransactionId:'',sbpQrPayload:'',sbpQrImage:'',cashPaymentStatus:'idle',cashPaymentLocked:false,cashPaymentAmount:0,cashReceived:0,cashPaymentMessage:'',scale:1};
const __p=new URLSearchParams(location.search);if(__p.get('demo')==='extras'){state.screen='extras';state.base=haircuts[1];state.entry='haircut';state.selectedExtras={'wash-style':1,'beard':1,'fade':1};}if(__p.get('demo')==='phone'){state.screen='phone';state.base=haircuts[1];state.entry='haircut';state.selectedExtras={'wash-style':1,'beard':1,'fade':1};}if(__p.get('demo')==='source'){state.screen='source';state.base=haircuts[1];state.entry='haircut';state.selectedExtras={'wash-style':1};}
if(__p.get('demo')==='promos'){state.screen='promos';}
if(__p.get('demo')==='cosmetics'){state.flow='cosmetics';state.screen='cosmetics';}
if(__p.get('demo')==='rating'){state.screen='rating';state.base=haircuts[1];state.entry='haircut';state.selectedExtras={'wash-style':1};state.selectedSource='yandex';}
if(__p.get('demo')==='payment'){state.screen='payment';state.base=haircuts[1];state.entry='haircut';state.selectedExtras={'wash-dry':1,'fade':1};state.selectedSource='yandex';state.master=1;state.masterBackendId=101;state.rating=5;state.phone='9991234567';state.receiptTo='none';}
const policyContent=(window.STRIZHEM_POLICY_CONTENT&&typeof window.STRIZHEM_POLICY_CONTENT==='object')?window.STRIZHEM_POLICY_CONTENT:null;
const app=document.getElementById('app');
const fmt=n=>Number(n||0).toLocaleString('ru-RU');
const selectedExtraItems=()=>extras.filter(x=>(state.selectedExtras[x.id]||0)>0);
const total=()=> (state.base?.price||0)+selectedExtraItems().reduce((s,i)=>s+i.price*state.selectedExtras[i.id],0);
const serviceCount=()=> (state.base?1:0)+Object.values(state.selectedExtras).reduce((s,n)=>s+n,0);
const receiptDiscount=()=> total()>0?100:0;
const receiptBonusSpent=()=> state.useBonuses?Math.min(235,150,total()):0;
const payableTotal=()=>Math.max(0,total()-receiptDiscount()-receiptBonusSpent());
const openCardPaymentModal=()=>{
  if(state.cardPaymentLocked||state.modal==='card-payment')return;
  state.paymentMethod='card';
  state.cardPaymentAmount=payableTotal();
  state.cardPaymentStatus='waiting_for_terminal';
  state.cardPaymentMessage='';
  state.cardPaymentLocked=true;
  state.modal='card-payment';
  render();
  startCardPaymentTransaction();
};
const cancelCardPayment=()=>{
  if(state.modal!=='card-payment')return;
  try{if(typeof window.STRIZHEM_CANCEL_CARD_PAYMENT==='function')window.STRIZHEM_CANCEL_CARD_PAYMENT();}catch(_){}
  state.cardPaymentStatus='cancelled';
  state.cardPaymentLocked=false;
  state.cardPaymentMessage='';
  state.modal=null;
  render();
};
const handleCardPaymentStatus=(status,payload={})=>{
  const normalized=String(status||'').toLowerCase();
  if(normalized==='processing'||normalized==='waiting_for_terminal'){state.cardPaymentStatus=normalized;state.cardPaymentMessage=payload.message||'';render();return;}
  if(normalized==='success'){state.cardPaymentStatus='success';state.cardPaymentLocked=false;state.modal=null;state.screen='success';render();return;}
  if(normalized==='cancelled'||normalized==='canceled'){state.cardPaymentStatus='cancelled';state.cardPaymentLocked=false;state.modal=null;state.cardPaymentMessage='';render();return;}
  if(normalized==='failed'||normalized==='declined'||normalized==='error'){state.cardPaymentStatus='failed';state.cardPaymentLocked=false;state.cardPaymentMessage=payload.message||'Оплата не выполнена. Повторите попытку на банковском терминале.';render();return;}
};
const startCardPaymentTransaction=()=>{
  const amount=state.cardPaymentAmount;
  try{
    if(typeof window.STRIZHEM_START_CARD_PAYMENT==='function'){
      const result=window.STRIZHEM_START_CARD_PAYMENT({amount,receiptMethod:state.receiptTo,email:state.receiptEmail||'',onStatus:handleCardPaymentStatus});
      if(result&&typeof result.then==='function')result.then(r=>{if(r&&r.status)handleCardPaymentStatus(r.status,r);}).catch(()=>handleCardPaymentStatus('failed',{message:'Нет связи с банковским терминалом. Повторите попытку.'}));
    }
  }catch(_){handleCardPaymentStatus('failed',{message:'Нет связи с банковским терминалом. Повторите попытку.'});}
};
window.STRIZHEM_CARD_PAYMENT_STATUS=(status,payload)=>handleCardPaymentStatus(status,payload||{});
const sbpDemoId=()=>`sbp-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
const sbpQrSvg=(payload='')=>{
  const size=29, cell=5, pad=4;
  let seed=2166136261;
  const str=String(payload||'STRIZHEM-SBP');
  for(let i=0;i<str.length;i++){seed^=str.charCodeAt(i);seed=Math.imul(seed,16777619)>>>0;}
  const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296;};
  const reserved=Array.from({length:size},()=>Array(size).fill(false));
  const cells=[];
  const finder=(x,y)=>{for(let dy=0;dy<7;dy++)for(let dx=0;dx<7;dx++){reserved[y+dy][x+dx]=true;const on=dx===0||dy===0||dx===6||dy===6||(dx>=2&&dx<=4&&dy>=2&&dy<=4);if(on)cells.push([x+dx,y+dy]);}};
  finder(0,0);finder(size-7,0);finder(0,size-7);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){if(reserved[y][x])continue;if(rnd()>.52)cells.push([x,y]);}
  const rects=cells.map(([x,y])=>`<rect x="${pad+x*cell}" y="${pad+y*cell}" width="${cell}" height="${cell}"/>`).join('');
  const side=pad*2+size*cell;
  return `<svg viewBox="0 0 ${side} ${side}" aria-label="QR-код СБП"><rect width="${side}" height="${side}" fill="#fff"/><g fill="#000">${rects}</g></svg>`;
};
const openSbpPaymentModal=()=>{
  if(state.sbpPaymentLocked||state.modal==='sbp-payment')return;
  state.paymentMethod='sbp';
  state.sbpPaymentAmount=payableTotal();
  state.sbpPaymentStatus='creating';
  state.sbpPaymentMessage='';
  state.sbpPaymentLocked=true;
  state.sbpTransactionId='';
  state.sbpQrPayload='';
  state.sbpQrImage='';
  state.modal='sbp-payment';
  render();
  startSbpPaymentTransaction();
};
const handleSbpPaymentStatus=(status,payload={})=>{
  const normalized=String(status||'').toLowerCase();
  if(payload.transactionId||payload.paymentId)state.sbpTransactionId=payload.transactionId||payload.paymentId;
  if(payload.qrPayload||payload.qr)state.sbpQrPayload=payload.qrPayload||payload.qr;
  if(payload.qrImage||payload.qrImageUrl)state.sbpQrImage=payload.qrImage||payload.qrImageUrl;
  if(normalized==='creating'||normalized==='waiting_for_payment'||normalized==='processing'){
    state.sbpPaymentStatus=normalized;
    state.sbpPaymentMessage=payload.message||'';
    render();
    return;
  }
  if(normalized==='success'){
    state.sbpPaymentStatus='success';state.sbpPaymentLocked=false;state.modal=null;state.screen='success';render();return;
  }
  if(normalized==='cancelled'||normalized==='canceled'){
    state.sbpPaymentStatus='cancelled';state.sbpPaymentLocked=false;state.modal=null;state.sbpPaymentMessage='';render();return;
  }
  if(normalized==='expired'){
    state.sbpPaymentStatus='expired';state.sbpPaymentLocked=false;state.sbpPaymentMessage=payload.message||'Срок действия QR-кода истёк. Вернитесь назад и повторите оплату.';render();return;
  }
  if(normalized==='failed'||normalized==='error'){
    state.sbpPaymentStatus='failed';state.sbpPaymentLocked=false;state.sbpPaymentMessage=payload.message||'Не удалось создать или подтвердить платёж СБП. Повторите попытку.';render();return;
  }
};
const startSbpPaymentTransaction=()=>{
  const amount=state.sbpPaymentAmount;
  try{
    if(typeof window.STRIZHEM_START_SBP_PAYMENT==='function'){
      const result=window.STRIZHEM_START_SBP_PAYMENT({amount,receiptMethod:state.receiptTo,email:state.receiptEmail||'',onStatus:handleSbpPaymentStatus});
      if(result&&typeof result.then==='function')result.then(r=>{if(r){handleSbpPaymentStatus(r.status||'waiting_for_payment',r);}}).catch(()=>handleSbpPaymentStatus('failed',{message:'Нет связи с сервисом СБП. Повторите попытку.'}));
      else if(result&&typeof result==='object')handleSbpPaymentStatus(result.status||'waiting_for_payment',result);
      return;
    }
    const id=sbpDemoId();
    state.sbpTransactionId=id;
    state.sbpQrPayload=`STRIZHEM|SBP|${id}|${amount}`;
    state.sbpPaymentStatus='waiting_for_payment';
    render();
  }catch(_){handleSbpPaymentStatus('failed',{message:'Нет связи с сервисом СБП. Повторите попытку.'});}
};
const cancelSbpPayment=()=>{
  if(state.modal!=='sbp-payment')return;
  const tx=state.sbpTransactionId;
  try{if(typeof window.STRIZHEM_CANCEL_SBP_PAYMENT==='function')window.STRIZHEM_CANCEL_SBP_PAYMENT({transactionId:tx});}catch(_){}
  state.sbpPaymentStatus='cancelled';
  state.sbpPaymentLocked=false;
  state.sbpTransactionId='';state.sbpQrPayload='';state.sbpQrImage='';state.sbpPaymentMessage='';
  state.modal=null;render();
};
window.STRIZHEM_SBP_PAYMENT_STATUS=(status,payload)=>handleSbpPaymentStatus(status,payload||{});
const cashChange=()=>Math.max(Number(state.cashReceived||0)-Number(state.cashPaymentAmount||0),0);
const openCashPaymentModal=()=>{
  if(state.cashPaymentLocked||state.modal==='cash-payment')return;
  state.paymentMethod='cash';
  state.cashPaymentAmount=payableTotal();
  state.cashReceived=0;
  state.cashPaymentStatus='accepting_cash';
  state.cashPaymentMessage='';
  state.cashPaymentLocked=true;
  state.modal='cash-payment';
  render();
  startCashPaymentFlow();
};
const handleCashPaymentStatus=(status,payload={})=>{
  const normalized=String(status||'').toLowerCase();
  if(payload.amountReceived!=null)state.cashReceived=Math.max(0,Number(payload.amountReceived)||0);
  if(payload.received!=null)state.cashReceived=Math.max(0,Number(payload.received)||0);
  if(normalized==='idle'||normalized==='accepting_cash'||normalized==='enough_cash'){
    state.cashPaymentStatus=state.cashReceived>=state.cashPaymentAmount?'enough_cash':(normalized==='idle'?'idle':'accepting_cash');
    state.cashPaymentMessage=payload.message||'';
    render();return;
  }
  if(normalized==='processing'){
    state.cashPaymentStatus='processing';state.cashPaymentMessage=payload.message||'';render();return;
  }
  if(normalized==='success'){
    state.cashPaymentStatus='success';state.cashPaymentLocked=false;state.modal=null;state.screen='success';render();return;
  }
  if(normalized==='cancelled'||normalized==='canceled'){
    state.cashPaymentStatus='cancelled';state.cashPaymentLocked=false;state.modal=null;state.cashPaymentMessage='';render();return;
  }
  if(normalized==='failed'||normalized==='error'){
    state.cashPaymentStatus='failed';state.cashPaymentLocked=false;state.cashPaymentMessage=payload.message||'Не удалось завершить оплату наличными. Обратитесь к администратору.';render();return;
  }
};
const startCashPaymentFlow=()=>{
  const amount=state.cashPaymentAmount;
  try{
    if(typeof window.STRIZHEM_START_CASH_PAYMENT==='function'){
      const result=window.STRIZHEM_START_CASH_PAYMENT({amount,receiptMethod:state.receiptTo,email:state.receiptEmail||'',onStatus:handleCashPaymentStatus});
      if(result&&typeof result.then==='function')result.then(r=>{if(r)handleCashPaymentStatus(r.status||'accepting_cash',r);}).catch(()=>handleCashPaymentStatus('failed',{message:'Нет связи с купюроприёмником. Попробуйте ещё раз.'}));
      else if(result&&typeof result==='object')handleCashPaymentStatus(result.status||'accepting_cash',result);
      return;
    }
    // Prototype-only fallback when hardware adapter is absent.
    const demoReceived=Math.ceil(Math.max(amount,1)/500)*500;
    setTimeout(()=>{if(state.modal==='cash-payment'&&state.cashPaymentStatus==='accepting_cash')handleCashPaymentStatus('enough_cash',{amountReceived:demoReceived});},550);
  }catch(_){handleCashPaymentStatus('failed',{message:'Нет связи с купюроприёмником. Попробуйте ещё раз.'});}
};
const cancelCashPayment=()=>{
  if(state.modal!=='cash-payment')return;
  try{if(typeof window.STRIZHEM_CANCEL_CASH_PAYMENT==='function')window.STRIZHEM_CANCEL_CASH_PAYMENT({amount:state.cashPaymentAmount,amountReceived:state.cashReceived});}catch(_){}
  state.cashPaymentStatus='cancelled';state.cashPaymentLocked=false;state.cashReceived=0;state.cashPaymentMessage='';state.modal=null;render();
};
const confirmCashPayment=()=>{
  if(state.modal!=='cash-payment'||state.cashPaymentStatus==='processing'||state.cashReceived<state.cashPaymentAmount)return;
  state.cashPaymentStatus='processing';state.cashPaymentLocked=true;state.cashPaymentMessage='';render();
  try{
    if(typeof window.STRIZHEM_CONFIRM_CASH_PAYMENT==='function'){
      const result=window.STRIZHEM_CONFIRM_CASH_PAYMENT({amount:state.cashPaymentAmount,amountReceived:state.cashReceived,change:cashChange(),receiptMethod:state.receiptTo,email:state.receiptEmail||'',onStatus:handleCashPaymentStatus});
      if(result&&typeof result.then==='function')result.then(r=>handleCashPaymentStatus(r?.status||'success',r||{})).catch(()=>handleCashPaymentStatus('failed',{message:'Не удалось зафиксировать оплату. Повторите попытку.'}));
      else if(result&&typeof result==='object')handleCashPaymentStatus(result.status||'success',result);
      return;
    }
    setTimeout(()=>handleCashPaymentStatus('success',{}),450);
  }catch(_){handleCashPaymentStatus('failed',{message:'Не удалось зафиксировать оплату. Повторите попытку.'});}
};
window.STRIZHEM_CASH_PAYMENT_STATUS=(status,payload)=>handleCashPaymentStatus(status,payload||{});
const bonusAccrual=()=>Math.floor(payableTotal()*0.05);
const receiptPhoneDisplay=()=> state.phone.length===10 ? `+7 (${state.phone.slice(0,3)}) ${state.phone.slice(3,6)}-${state.phone.slice(6,8)}-${state.phone.slice(8,10)}` : '+7 (999) 123-45-67';
const serviceNameForReceipt=(base)=> base && base.id==='halfbox' ? 'Мужская стрижка' : (base? base.name : '');
const openPromoModal=()=>{state.promoDraft=state.promoCode||'';state.promoError='';state.promoValidating=false;state.modal='promo';render();};
const closePromoModal=()=>{state.modal=null;state.promoDraft='';state.promoError='';state.promoValidating=false;render();};
const validatePromoCode=(code)=> new Promise(resolve=>setTimeout(()=>{const normalized=(code||'').trim();const validCodes=new Set(['1234','1111','5555','123456']);if(validCodes.has(normalized))resolve({ok:true,code:normalized});else resolve({ok:false,message:'Промокод не найден или недействителен'});},450));
const openEmailModal=()=>{state.emailDraft=state.receiptEmail||'';const existingDomain=(state.emailDraft.includes('@')?'@'+state.emailDraft.split('@').slice(1).join('@'):'')||'';state.emailSelectedDomain=existingDomain||'@mail.ru';state.emailError='';state.emailSaving=false;state.emailShift=false;state.modal='email';render();};
const closeEmailModal=()=>{state.modal=null;state.emailDraft='';state.emailError='';state.emailSaving=false;state.emailShift=false;state.emailSelectedDomain='@mail.ru';render();};
const applyEmailDomain=(domain)=>{if(!domain)return;const current=state.emailDraft||'';const at=current.indexOf('@');state.emailDraft=at===-1?current+domain:current.slice(0,at)+domain;state.emailSelectedDomain=domain;state.emailError='';render();};
const emailLooksValid=(value)=>{const v=(value||'').trim();if(!v)return {ok:false,message:'Введите e-mail.'};if(/\s/.test(v)||!v.includes('@'))return {ok:false,message:'Проверьте правильность e-mail.'};const parts=v.split('@');if(parts.length!==2||!parts[0]||!parts[1]||!parts[1].includes('.')||parts[1].startsWith('.')||parts[1].endsWith('.'))return {ok:false,message:'Проверьте правильность e-mail.'};return {ok:true,value:v};};
const saveReceiptEmail=async(value)=>{try{if(typeof window.STRIZHEM_SAVE_RECEIPT_EMAIL==='function'){const r=await window.STRIZHEM_SAVE_RECEIPT_EMAIL(value);return r&&typeof r==='object'?r:{ok:!!r};}return await new Promise(resolve=>setTimeout(()=>resolve({ok:true}),280));}catch(e){return {ok:false,message:'Не удалось сохранить e-mail. Попробуйте ещё раз.'};}};
const openBirthModal=()=>{state.birthDraft='';state.birthError='';state.birthValidating=false;state.modal='birthdate';render();};
const closeBirthModal=()=>{state.modal=null;state.birthDraft='';state.birthError='';state.birthValidating=false;state.useBonuses=false;state.bonusVerified=false;render();};
const birthParts=()=>{const d=(state.birthDraft+'________').slice(0,8).split('');return {d,day:d.slice(0,2),month:d.slice(2,4),year:d.slice(4,8)}};
const validateBirthLocal=digits=>{if(digits.length<8)return 'Введите дату рождения полностью.';const day=Number(digits.slice(0,2)),month=Number(digits.slice(2,4)),year=Number(digits.slice(4,8));if(month<1||month>12||year<1000)return 'Проверьте правильность даты рождения.';const dt=new Date(year,month-1,day);if(dt.getFullYear()!==year||dt.getMonth()!==month-1||dt.getDate()!==day)return 'Проверьте правильность даты рождения.';const now=new Date();const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());if(dt>today)return 'Проверьте правильность даты рождения.';return '';};
const verifyBirthDate=digits=>new Promise(resolve=>setTimeout(()=>resolve({ok:true}),500));
const openServicePinModal=()=>{state.servicePin='';state.servicePinError='';state.servicePinValidating=false;state.modal='service-pin';render();};
const closeServicePinModal=()=>{state.modal=null;state.servicePin='';state.servicePinError='';state.servicePinValidating=false;render();};
const verifyServiceModePin=async(pin)=>{try{if(typeof window.STRIZHEM_VERIFY_SERVICE_PIN==='function'){const r=await window.STRIZHEM_VERIFY_SERVICE_PIN(pin);return r&&typeof r==='object'?r:{ok:!!r};}return await new Promise(resolve=>setTimeout(()=>resolve(pin==='12345'?{ok:true,demo:true}:{ok:false,message:'Неверный PIN. Попробуйте ещё раз.'}),350));}catch(e){return {ok:false,message:'Не удалось выполнить проверку. Попробуйте ещё раз.'};}};
const serviceDenoms=[5000,1000,2000,500,200,100,50];
const serviceData=()=>({version:(window.STRIZHEM_SERVICE_VERSION||'1.0.0'),terminalId:(window.STRIZHEM_TERMINAL_ID||'1'),time:(window.STRIZHEM_SERVICE_TIME||new Date().toLocaleString('ru-RU')),denoms:(window.STRIZHEM_BILL_DENOMS||serviceDenoms.map(v=>({value:v,count:0}))),total:(window.STRIZHEM_BILL_TOTAL||0),collection:(window.STRIZHEM_COLLECTION_TOTAL||0)});
const serviceDevices = {bill:'Купюроприемник', fr:'Фискальный регистратор', pos:'POS терминал'};
const svcEscape = value => String(value ?? '').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function serviceMessage(device, payload, error=false){
  if (!state.serviceAuthed || state.screen!=='service') return;
  const data = payload && typeof payload==='object' ? payload : {message:payload};
  const message = data.message ?? data.text ?? data.error?.message ?? data.error ?? data.status ?? '';
  const code = data.code ?? data.error?.code;
  if (!message && code==null) return;
  const timestamp = data.timestamp ?? data.ts ?? new Date().toLocaleString('ru-RU');
  const time = typeof timestamp==='number' ? new Date(timestamp<1e11?timestamp*1000:timestamp).toLocaleString('ru-RU') : timestamp;
  const row=document.createElement('div');
  row.textContent=time+'  >  '+(code==null?'':'['+code+'] ')+message;
  if(error || data.ok===false || data.error || data.type==='error') row.className='fault';
  if(device==='system'){
    document.querySelector('.sv-system')?.replaceChildren(row);
    return;
  }
  if(!Object.hasOwn(serviceDevices,device))return;
  const log=document.querySelector('[data-log="'+device+'"]');
  if(!log)return;
  const follow=log.scrollHeight-log.scrollTop-log.clientHeight<=2;
  log.append(row);
  if(log.childElementCount>500){
    const offset=log.firstElementChild.offsetHeight;
    const top=log.scrollTop;
    log.firstElementChild.remove();
    if(!follow)log.scrollTop=top-offset;
  }
  if(follow)log.scrollTop=log.scrollHeight;
}
function refreshServiceData(){
  const root=document.querySelector('.sv');
  if(!root)return;
  const d=serviceData();
  root.querySelector('h1').textContent='Сервисный режим (ver '+d.version+')';
  root.querySelector('.sv-id').textContent='Терминал: '+d.terminalId+' ('+d.time+')';
  root.querySelector('tbody').innerHTML=d.denoms.map(x=>'<tr><td>'+svcEscape(x.value)+'</td><td>'+svcEscape(x.count)+'</td></tr>').join('');
  root.querySelectorAll('.sv-money b').forEach((b,i)=>b.textContent=fmt(i?d.collection:d.total)+' ₽');
}
window.addEventListener('strizhem:service-log',({detail})=>{
  if(!detail || !state.serviceAuthed)return;
  serviceMessage(detail.device,detail);
  if(detail.device==='bill')refreshServiceData();
});
async function runServiceAction(action,label){
  if(!state.serviceAuthed || state.serviceBusy)return;
  const root=document.querySelector('.sv');
  const device=({BILL:'bill',FR:'fr',POS:'pos'})[action.split('_')[1]] || 'system';
  const fn=window[action];
  if(typeof fn!=='function'){
    serviceMessage(device,'«'+label+'» — команда не подключена',true);
    return;
  }
  state.serviceBusy=action;
  const buttons=root.querySelectorAll('[data-service-action]');
  buttons.forEach(btn=>btn.disabled=true);
  try{
    const result=await fn();
    if(root.isConnected && result!=null && typeof result!=='boolean')serviceMessage(device,result);
  }catch(err){
    if(root.isConnected)serviceMessage(device,err,true);
  }finally{
    state.serviceBusy=null;
    buttons.forEach(btn=>btn.disabled=false);
    if(root.isConnected)refreshServiceData();
  }
}
function serviceScreen(){
  const btn=(name,title,color='')=>'<button class="'+color+'" data-service-action="STRIZHEM_'+name+'">'+title+'</button>';
  const log=device=>'<div class="sv-log" role="log" tabindex="0" aria-label="Журнал — '+serviceDevices[device]+'" data-log="'+device+'"></div>';
  return `<div class="sv">
    <header><img src="./brand/logo.svg" alt="СТРИЖЁМ — мужские стрижки">
      ${btn('SERVICE_UPDATE_SOFT','ОБНОВИТЬ ПО','red')}
      ${btn('SERVICE_REBOOT','ПЕРЕЗАГРУЗКА <br>ТЕРМИНАЛА','red')}
      <button class="exit" data-action="service-exit">ВЫХОД</button>
    </header>
    <div class="sv-meta"><div><h1></h1><div class="sv-id"></div></div><div class="sv-system" role="status"></div></div>
    <section class="sv-bill">
      <div class="sv-actions"><h2>Купюроприемник</h2>
        ${btn('BILL_REFRESH','ОБНОВИТЬ ДАННЫЕ')}
        ${btn('BILL_START','НАЧАТЬ ПРИЕМ БАНКНОТ','green')}
        ${btn('BILL_STOP','ЗАВЕРШИТЬ ПРИЕМ БАНКНОТ','red')}
        ${btn('BILL_EMPTY','ОПУСТОШИТЬ КУПЮРОПРИЕМНИК','red')}
      </div>
      <table><thead><tr><th>НОМИНАЛ</th><th>КОЛИЧЕСТВО НА СДАЧУ</th></tr></thead><tbody></tbody></table>
      <div class="sv-money">Всего в терминале: <b></b><p>В инкассации: <b></b></p></div>
    </section>
    ${log('bill')}
    <div class="sv-lower">
      <section><h2>Фискальный регистратор</h2>
        <div class="sv-keys">
          ${btn('FR_STATUS','СТАТУС СОСТ-ИЯ ФР')}${btn('FR_ZREPORT','СНЯТЬ Z-ОТЧЕТ','green')}
          ${btn('FR_RESUME','ПРОДОЛЖЕНИЕ ПЕЧАТИ')}${btn('FR_CLOSE_SHIFT','ЗАКРЫТЬ СМЕНУ','red')}
          ${btn('FR_CANCEL_RECEIPT','ОТМЕНИТЬ ЧЕК','red')}${btn('FR_REBOOT','ПЕРЕЗАГРУЗИТЬ ККТ','red')}
        </div>${log('fr')}
      </section>
      <section class="sv-pos"><h2>POS терминал</h2>
        <div class="sv-keys">${btn('POS_CHECK','ПРОВЕРКА СОЕДИНЕНИЯ')}${btn('POS_RECONCILE','СВЕРКА ИТОГОВ','green')}</div>
        ${log('pos')}
      </section>
    </div>
  </div>`;
}
function fit(){state.scale=Math.min(innerWidth/1024,innerHeight/768,1);render();}
window.addEventListener('resize',fit);
function title(overline,t){return `<div class="title"><p>${overline}</p><h2>${t}</h2></div>`}
const cosmeticsProducts=[
{id:'estel-tone-250',name:'ТОНИЗИРУЮЩИЙ\nШАМПУНЬ 250МЛ',price:600,category:'shampoo',manufacturer:'ESTEL'},
{id:'estel-growth-250',name:'ШАМПУНЬ АКТИВАТОР\nРОСТА 250МЛ',price:600,category:'shampoo',manufacturer:'ESTEL',badge:'ХИТ'},
{id:'estel-dandruff-250',name:'ШАМПУНЬ ПРОТИВ\nПЕРХОТИ 250МЛ',price:600,category:'shampoo',manufacturer:'ESTEL'},
{id:'estel-alpha-250',name:'ШАМПУНЬ ALPHA\nMARINE 250МЛ',price:650,category:'shampoo',manufacturer:'ESTEL'},
{id:'estel-genwood-250',name:'ШАМПУНЬ GENWOOD\n250МЛ',price:650,category:'shampoo',manufacturer:'ESTEL'},
{id:'estel-tone-300',name:'ТОНИЗИРУЮЩИЙ\nШАМПУНЬ 300МЛ',price:700,category:'shampoo',manufacturer:'ESTEL'},
{id:'estel-growth-300',name:'ШАМПУНЬ АКТИВАТОР\nРОСТА 300МЛ',price:700,category:'shampoo',manufacturer:'ESTEL',badge:'ХИТ'},
{id:'estel-dandruff-300',name:'ШАМПУНЬ ОТ\nПЕРХОТИ 300МЛ',price:700,category:'shampoo',manufacturer:'ESTEL'},
{id:'tefia-style-1',name:'МАТОВАЯ ПАСТА\nДЛЯ УКЛАДКИ',price:750,category:'styling',manufacturer:'TEFIA'},
{id:'tefia-style-2',name:'МОДЕЛИРУЮЩИЙ\nВОСК',price:690,category:'styling',manufacturer:'TEFIA'},
{id:'tefia-shave-1',name:'ГЕЛЬ ДЛЯ БРИТЬЯ',price:590,category:'shave',manufacturer:'TEFIA'},
{id:'tefia-shave-2',name:'БАЛЬЗАМ ПОСЛЕ\nБРИТЬЯ',price:720,category:'shave',manufacturer:'TEFIA'},
{id:'estel-other-1',name:'ТОНИК ДЛЯ КОЖИ',price:540,category:'other',manufacturer:'ESTEL'},
{id:'tefia-other-1',name:'УХОД ДЛЯ БОРОДЫ',price:810,category:'other',manufacturer:'TEFIA'}
];
const cosmeticsCategories=[['shampoo','ШАМПУНИ\nИ УХОД','bottle'],['styling','СТАЙЛИНГ','style'],['shave','БРИТЬЕ И\nУХОД','shave'],['other','ПРОЧЕЕ','dots']];
const cosmeticsCount=()=>Object.values(state.cosmeticsCart).reduce((a,b)=>a+b,0);
const cosmeticsVisible=()=>cosmeticsProducts.filter(p=>p.category===state.cosmeticsCategory&&p.manufacturer===state.cosmeticsManufacturer);
function cosmeticsPlaceholder(index=0){return `<div class="cosmetics-placeholder ph-${index%4}" aria-hidden="true"><span class="ph-cap"></span><span class="ph-body"></span><i></i></div>`}
function cosmeticsSteps(){const labels=['Косметика','Телефон','Источник','Мастер','Оплата'];const map={cosmetics:1,phone:2,source:3,rating:4,payment:5,success:5};const current=map[state.screen]||1;return `<div class="steps cosmetics-steps">${labels.map((x,i)=>`<span class="${i+1===current?'active':''}"><b>${i+1}</b><small>${x}</small></span>`).join('')}</div>`}
function cosmeticsScreen(){const visible=cosmeticsVisible();return `<div class="cosmetics-screen">
  <aside class="cosmetics-sidebar">${cosmeticsCategories.map(([id,label,icon])=>`<button class="cosmetics-category ${state.cosmeticsCategory===id?'active':''}" data-cosmetics-category="${id}"><span class="cosmetics-cat-icon ${icon}"></span><b>${label.replace('\\n','<br>')}</b></button>`).join('')}</aside>
  <section class="cosmetics-main">
    <div class="cosmetics-manufacturers"><button class="${state.cosmeticsManufacturer==='ESTEL'?'active':''}" data-cosmetics-manufacturer="ESTEL">ESTEL</button><button class="${state.cosmeticsManufacturer==='TEFIA'?'active':''}" data-cosmetics-manufacturer="TEFIA">TEFIA</button></div>
    <div class="cosmetics-catalog-wrap"><div class="cosmetics-catalog" id="cosmeticsCatalog">${visible.length?visible.map((p,i)=>{const q=state.cosmeticsCart[p.id]||0;return `<article class="cosmetics-product-card">${p.badge?`<span class="cosmetics-hit">${p.badge}</span>`:''}<div class="cosmetics-product-image">${cosmeticsPlaceholder(i)}</div><h3>${p.name.replace('\\n','<br>')}</h3><strong>${fmt(p.price)} ₽</strong><div class="cosmetics-qty"><button data-cosmetics-minus="${p.id}" ${q===0?'disabled':''}>−</button><span>${q}</span><button class="plus" data-cosmetics-plus="${p.id}">＋</button></div></article>`}).join(''):`<div class="cosmetics-empty">В этой категории товары отсутствуют</div>`}</div><div class="cosmetics-scroll-controls"><button data-action="cosmetics-scroll-up" aria-label="Прокрутить вверх">⌃</button><div class="cosmetics-scroll-track"><i></i></div><button data-action="cosmetics-scroll-down" aria-label="Прокрутить вниз">⌄</button></div></div>
  </section>
</div>`}
function steps(){if(state.flow==='cosmetics')return cosmeticsSteps();const map={haircuts:1,promos:2,extras:2,phone:3,source:4,rating:5,payment:6,success:6};const current=map[state.screen]||1;const labels=['Стрижка',state.screen==='promos'?'Акции':'Доп. услуги','Данные','Источник','Оценка','Оплата'];return `<div class="steps">${labels.map((x,i)=>`<span class="${i+1===current?'active':''}"><b>${i+1}</b><small>${x}</small></span>`).join('')}</div>`}
function goHome(){Object.assign(state,{screen:'home',base:null,selectedExtras:{},phone:'',master:null,masterBackendId:null,rating:null,selectedSource:null,entry:'haircut',promotionSelection:null,promotionNavigating:false});render();}
function goBackFromExtras(){state.screen=state.entry==='promo'?'promos':state.entry==='extras'?'home':'haircuts';render();}
function changeExtra(id,delta){const n=Math.max(0,Math.min(99,(state.selectedExtras[id]||0)+delta)); if(n===0)delete state.selectedExtras[id];else state.selectedExtras[id]=n; render();}
function phoneText(){const digits=(state.phone+'__________').slice(0,10).split('');return `+7 (${digits.slice(0,3).join('')}) ${digits.slice(3,6).join('')}-${digits.slice(6,8).join('')}-${digits.slice(8,10).join('')}`;}
function nextPhoneScreen(){const knownClients=new Set(['9991234567','9000000000','9211112233']);if(state.phone.length===0){state.screen='source';render();return;}if(state.phone.length===10){state.screen=knownClients.has(state.phone)?'rating':'source';render();return;}if(window.confirm('Номер введён не полностью. Нажмите OK, чтобы очистить поле и продолжить без номера. Нажмите Отмена, чтобы вернуться и завершить ввод.')){state.phone='';state.screen='source';render();}}
function home(){return `<div class="hero"><h1>Здравствуйте!<br/>Выберите раздел</h1><p>Чтобы начать, выберите нужный раздел</p></div><div class="home-grid">
<button class="home-card" data-action="haircuts"><img class="home-card-art" src="./home-icons/haircut.png" alt=""><i></i><b>СТРИЖКА</b><small>Выберите стрижку, которую Вам выполнили</small><strong>→</strong></button>
<button class="home-card" data-action="extras-home"><img class="home-card-art" src="./home-icons/extras.png" alt=""><i></i><b>ДОП УСЛУГИ</b><small>Отметьте выполненные дополнительные услуги</small><strong>→</strong></button>
<button class="home-card" data-action="promos"><img class="home-card-art" src="./home-icons/promos.png" alt=""><i></i><b>АКЦИИ</b><small>Посмотрите актуальные акции и специальные предложения</small><strong>→</strong></button>
<button class="home-card" data-action="cosmetics"><img class="home-card-art" src="./home-icons/cosmetics.png" alt=""><i></i><b>КОСМЕТИКА</b><small>Профессиональная косметика для ухода за волосами и бородой</small><strong>→</strong></button></div>`}
function haircutScreen(){return title('Выберите из списка или нажмите «Далее»','Выберите стрижку')+`<div class="cards">${haircuts.map(i=>`<button class="product ${state.base?.id===i.id?'selected':''}" data-haircut="${i.id}"><span class="check">✓</span><span class="picture"><img src="${i.image}" alt=""></span><span class="product-info"><b>Стрижка «${i.name}»</b><em>${i.price} ₽</em></span></button>`).join('')}</div>`}
function promos(){const selected=state.promotionSelection;return `<div class="promotions-screen">
  <h1>ДОСТУПНЫЕ АКЦИИ</h1>
  <div class="promotions-grid">
    <button class="promotion-card active-promo ${selected==='senior'?'selected':''} ${state.promotionNavigating&&selected==='senior'?'navigating':''}" data-promotion="senior" aria-pressed="${selected==='senior'}">
      <div class="promotion-art"><img src="./brand/action-senior-clean.png" alt="Пенсионер"></div>
      <div class="promotion-content">
        <span class="promotion-badge active"><i>✓</i> АКЦИЯ АКТИВНА</span>
        <h2>ПЕНСИОНЕР</h2>
        <p>Скидка для пенсионеров<br>на мужские стрижки.</p>
        <div class="promotion-price">400 ₽</div>
      </div>
    </button>
    <button class="promotion-card active-promo ${selected==='father-son'?'selected':''} ${state.promotionNavigating&&selected==='father-son'?'navigating':''}" data-promotion="father-son" aria-pressed="${selected==='father-son'}">
      <div class="promotion-art"><img src="./brand/action-family-clean.png" alt="Отец и сын"></div>
      <div class="promotion-content">
        <span class="promotion-badge active"><i>✓</i> АКЦИЯ АКТИВНА</span>
        <h2>ОТЕЦ И СЫН</h2>
        <p>Скидка при стрижке отца<br>и сына в один визит.</p>
        <div class="promotion-price">1 400 ₽</div>
      </div>
    </button>
    <div class="promotion-card inactive-promo" aria-disabled="true">
      <div class="promotion-art coupon-art"><img src="./promotions/coupon-reference-clean.png" alt="Купон на стрижку"></div>
      <div class="promotion-content">
        <span class="promotion-badge inactive"><i>×</i> АКЦИЯ НЕАКТИВНА</span>
        <h2>КУПОН НА СТРИЖКУ</h2>
        <p>Подарите стрижку близкому —<br>удобный формат подарка.</p>
        <div class="promotion-price disabled">НЕДОСТУПНО</div>
      </div>
    </div>
    <div class="promotion-card inactive-promo" aria-disabled="true">
      <div class="promotion-art cosmetics-art"><img src="./home-icons/cosmetics.png" alt="Комплекс"></div>
      <div class="promotion-content">
        <span class="promotion-badge inactive"><i>×</i> АКЦИЯ НЕАКТИВНА</span>
        <h2>КОМПЛЕКС</h2>
        <p>Выгодное предложение<br>на стрижку и уход.</p>
        <div class="promotion-price disabled">НЕДОСТУПНО</div>
      </div>
    </div>
  </div>
</div>`}
function extrasScreen(){const items=selectedExtraItems();const positions=items.length+(state.base?1:0);const density=positions>=10?'dense':positions>=6?'compact':'comfortable';return `<button class="upper-back" data-action="upper-back">← <span>НАЗАД К ВЫБОРУ СТРИЖКИ</span></button>${title('Выберите необходимые услуги. Выбранные позиции будут добавлены к заказу.','Отметьте выполненные дополнительные услуги')}<div class="extras-layout"><div class="extra-grid">${extras.map(i=>{const q=state.selectedExtras[i.id]||0;return `<div class="extra-card ${q>0?'selected':''}" data-extra-card="${i.id}" tabindex="0"><img src="${i.image}" alt=""><span class="extra-copy"><b>${i.name}</b>${i.description?`<small>${i.description}</small>`:''}<em>${i.priceLabel||`${i.price} ₽`}</em></span><span class="counter"><button data-minus="${i.id}">−</button><strong>${q}</strong><button data-plus="${i.id}">＋</button></span></div>`}).join('')}</div><aside class="order-aside"><h3>Ваши услуги</h3><div class="order-items ${density}">${state.base?`<div><span>${state.base.name}</span><b>${fmt(state.base.price)} ₽</b></div>`:''}${items.map(i=>`<div><span>${i.name}${state.selectedExtras[i.id]>1?`<small> × ${state.selectedExtras[i.id]}</small>`:''}</span><b>${fmt(i.price*state.selectedExtras[i.id])} ₽</b></div>`).join('')}</div><footer><div><span>Всего услуг</span><b>${serviceCount()}</b></div><span>К оплате</span><strong>${fmt(total())} ₽</strong></footer></aside></div>`}
function phoneScreen(){return `<div class="phone-screen"><div class="phone-form">${title('Введите номер телефона','Получайте бонусы<br/>за каждое посещение')}<div class="phone-value ${state.phone?'filled':''}">${phoneText()}</div><label class="consent-row"><button type="button" class="consent-box ${state.consentAccepted?'checked':''}" data-action="toggle-consent" aria-pressed="${state.consentAccepted?'true':'false'}">${state.consentAccepted?'✓':''}</button><span class="consent-text">Я согласен с <button type="button" class="consent-link" data-action="policy">Политикой обработки персональных данных</button></span></label><div class="keypad phone-keypad">${'123456789'.split('').map(n=>`<button data-digit="${n}">${n}</button>`).join('')}<span class="keypad-empty" aria-hidden="true"></span><button data-digit="0">0</button><button class="key-delete" data-action="backspace" aria-label="Удалить цифру"><svg class="backspace-icon" viewBox="0 0 34 24" aria-hidden="true"><path d="M11 3.5h17.5a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H11L3.5 12 11 3.5Z"/><path d="m17 8 7 8M24 8l-7 8"/></svg></button></div></div><div class="bonus-drawing"><img class="bonus-illustration-image" src="./reference/phone-bonus-illustration.png" alt="Бонусная карта Стрижём, монеты и блок +150 бонусов"></div></div>`}
function sourceIcon(type){const icons={
'yandex':`<img src="./reference/source-yandex.png" class="source-brand-image source-brand-image-yandex" alt="">`,
'2gis':`<img src="./reference/source-2gis.png" class="source-brand-image source-brand-image-2gis" alt="">`,
'google':`<img src="./reference/source-googlemaps.png" class="source-brand-image source-brand-image-google" alt="">`,
'flyer':`<svg viewBox="0 0 64 64" class="source-svg" aria-hidden="true"><rect x="13" y="10" width="38" height="44" rx="2.5" fill="none" stroke="#111" stroke-width="3"/><rect x="18" y="16" width="10" height="18" fill="#e30613"/><rect x="31" y="16" width="15" height="4" fill="#111" opacity=".9"/><rect x="31" y="24" width="15" height="4" fill="#111" opacity=".75"/><rect x="18" y="39" width="28" height="3.5" fill="#111" opacity=".85"/><rect x="18" y="46" width="28" height="3.5" fill="#111" opacity=".55"/></svg>`,
'recommend':`<svg viewBox="0 0 64 64" class="source-svg" aria-hidden="true"><path fill="#e30613" d="M24 15c0-4.4 3.6-8 8-8s8 3.6 8 8v1c0 4.4-3.6 8-8 8s-8-3.6-8-8z"/><circle cx="23" cy="36" r="7" fill="none" stroke="#111" stroke-width="3"/><circle cx="41" cy="36" r="7" fill="none" stroke="#111" stroke-width="3"/><path d="M11 52c1.2-6.6 6.2-11 12-11s10.8 4.4 12 11" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/><path d="M29 52c1.2-6.6 6.2-11 12-11s10.8 4.4 12 11" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/></svg>`,
'site':`<svg viewBox="0 0 64 64" class="source-svg" aria-hidden="true"><circle cx="32" cy="32" r="19" fill="none" stroke="#111" stroke-width="3"/><path d="M13 32h38M32 13c5.6 5.2 9 11.4 9 19s-3.4 13.8-9 19M32 13c-5.6 5.2-9 11.4-9 19s3.4 13.8 9 19" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/></svg>`,
'social':`<img src="./reference/source-vk.png" class="source-brand-image source-brand-image-vk" alt="">`,
'walkin':`<svg viewBox="0 0 64 64" class="source-svg" aria-hidden="true"><circle cx="24" cy="14" r="5" fill="none" stroke="#111" stroke-width="3"/><path d="M23 20l-4 12 8 8M23 20l11 6 8-1M19 32l-8 7M27 33l-2 16M34 26l7 15" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path fill="#e30613" d="M48 17c-5.8 0-10.5 4.7-10.5 10.5 0 7.9 10.5 15.9 10.5 15.9S58.5 35.4 58.5 27.5C58.5 21.7 53.8 17 48 17Z"/><circle cx="48" cy="27.5" r="4" fill="#fff"/></svg>`,
'regular':`<svg viewBox="0 0 64 64" class="source-svg" aria-hidden="true"><rect x="14" y="13" width="34" height="38" rx="5" fill="#111"/><path d="M48 18l7 4v24l-7 4z" fill="#e30613"/><path d="M32 20.5l3.2 6.5 7.2 1-5.2 5.1 1.3 7.1-6.5-3.5-6.5 3.5 1.3-7.1-5.2-5.1 7.2-1z" fill="#fff"/><rect x="24" y="44" width="16" height="3" rx="1.5" fill="#fff"/></svg>`
};return icons[type]||''}
function sourceScreen(){return `<div class="source-screen"><div class="source-panel"><div class="source-copy"><h2>Откуда Вы узнали о нас?</h2><p>Выберите вариант, который подходит.<br>Это поможет нам стать лучше.</p></div><div class="source-grid">${sources.map((s,i)=>`<button class="source-card ${state.selectedSource===s.id?'selected':''}" data-source="${s.id}"><span class="source-card-icon">${sourceIcon(s.icon)}</span><b>${s.label}</b></button>`).join('')}</div></div><div class="source-drawing"><div class="source-illustration-wrap"><img class="source-illustration-image" src="./reference/source-art-custom-transparent.png" alt="Иллюстрация: лупа с логотипом Стрижём и иконки источников"></div></div></div>`}
function ratingScreen(){return `<div class="rating-screen"><div class="rating-layout"><div class="rating-left"><section class="rating-block rating-block-masters"><h3 class="rating-title">1. Выберите номер своего мастера</h3><div class="master-row">${masters.map(m=>`<button class="master-button ${state.master===m.display?'selected':''} ${!m.enabled?'disabled':''}" data-master="${m.display}" data-enabled="${m.enabled?'true':'false'}" ${m.enabled?'':'disabled'}>${m.display}</button>`).join('')}</div><div class="rating-helper"><span class="rating-helper-icon">i</span><span>Номер мастера указан на рабочем модуле или бейдже</span></div></section><div class="rating-divider"></div><section class="rating-block rating-block-stars"><h3 class="rating-title">2. Оцените работу мастера</h3><div class="star-row">${[1,2,3,4,5].map(n=>`<button class="star-button ${state.rating&&n<=state.rating?'selected':''}" data-rating="${n}" aria-label="Оценка ${n}">★</button>`).join('')}</div><div class="star-legend"><span>1 — плохо</span><span>5 — отлично</span></div></section></div><div class="rating-visual"><img class="rating-illustration-image" src="./reference/rating-art-clean.png" alt="Кресло мастера, зеркало и предметы интерьера"></div></div></div>`}
function paymentScreen(){
const items=selectedExtraItems();
const receiptRows=[];
if(state.base)receiptRows.push({name:serviceNameForReceipt(state.base),price:state.base.price});
items.forEach(i=>receiptRows.push({name:i.name,price:i.price*state.selectedExtras[i.id]}));
const density=receiptRows.length>=10?'dense':receiptRows.length>=6?'compact':'comfortable';
return `<div class="payment-screen">
  <div class="payment-left">
    <button class="home-link" data-action="home-from-payment"><span class="back-arrow">←</span><span>ГЛАВНЫЙ ЭКРАН</span></button>
    <div class="payment-title">
      <h2>Ваши услуги</h2>
      <p>Проверьте состав услуг перед оплатой.</p>
    </div>
    <section class="payment-receipt">
      <div class="receipt-dynamic ${density}">
        <div class="receipt-section-label">УСЛУГИ</div>
        ${receiptRows.slice(0,1).map(r=>`<div class="receipt-line"><span class="receipt-name">${r.name}</span><b class="receipt-price">${fmt(r.price)} ₽</b></div>`).join('')}
        ${items.length?`<div class="receipt-section-label section-gap">ДОПОЛНИТЕЛЬНЫЕ УСЛУГИ</div>`:''}
        ${receiptRows.slice(1).map(r=>`<div class="receipt-line"><span class="receipt-name">${r.name}</span><b class="receipt-price">${fmt(r.price)} ₽</b></div>`).join('')}
      </div>
      <div class="receipt-summary">
        <div class="receipt-section-block">
          <div class="receipt-section-label">СУММА УСЛУГ</div>
          <div class="receipt-line receipt-line-strong"><span class="receipt-name">&nbsp;</span><b class="receipt-price">${fmt(total())} ₽</b></div>
        </div>
        <div class="receipt-section-block">
          <div class="receipt-section-label receipt-section-red">СКИДКИ</div>
          <div class="receipt-line"><span class="receipt-name">Скидка по акции</span><b class="receipt-price receipt-red">− ${fmt(receiptDiscount())} ₽</b></div>
        </div>
        <div class="receipt-section-block">
          <div class="receipt-section-label receipt-section-green">БОНУСЫ</div>
          <div class="receipt-line"><span class="receipt-name">Списание бонусов</span><b class="receipt-price receipt-green">− ${fmt(receiptBonusSpent())} ₽</b></div>
        </div>
      </div>
      <div class="receipt-total-zone" data-service-trigger="true">
        <div class="receipt-total-copy">
          <strong>ИТОГО К ОПЛАТЕ</strong>
          <span>Начислим бонусов: +${fmt(bonusAccrual())} ₽</span>
        </div>
        <div class="receipt-total-value">${fmt(payableTotal())} ₽</div>
      </div>
    </section>
  </div>
  <div class="payment-right">
    <div class="promo-block">
      <div class="promo-icon">%</div>
      <div class="promo-fieldset">
        <label class="promo-label">ПРОМОКОД</label>
        <input id="promoCode" value="${state.promoCode}" placeholder="Введите промокод" readonly data-action="open-promo-modal">
      </div>
      <button class="promo-apply" type="button" data-action="open-promo-modal">ПРИМЕНИТЬ</button>
    </div>
    <div class="bonus-block">
      <div class="bonus-status-icon">★</div>
      <div class="bonus-copy"><strong>СПИСАТЬ БОНУСЫ</strong><span>Доступно: 235 ₽</span></div>
      <button class="bonus-toggle ${state.useBonuses?'on':''}" data-action="toggle-bonus" aria-pressed="${state.useBonuses?'true':'false'}"><i></i></button>
      <button class="bonus-change" type="button" data-action="open-birth-modal">ИЗМЕНИТЬ</button>
    </div>
    <div class="payment-methods-block">
      <h3>ВЫБЕРИТЕ СПОСОБ ОПЛАТЫ</h3>
      <div class="payment-method-list">
        <button class="payment-method-card ${state.paymentMethod==='card'?'selected':''}" data-pay="card"><img src="./payment-icons/card.png" alt=""><span class="payment-method-copy"><b>Банковская карта</b><small>VISA, MasterCard, МИР</small></span><em>›</em></button>
        <button class="payment-method-card ${state.paymentMethod==='sbp'?'selected':''}" data-pay="sbp"><img src="./payment-icons/sbp-v2.png" alt=""><span class="payment-method-copy"><b>СБП</b><small>Оплата по QR-коду</small></span><em>›</em></button>
        <button class="payment-method-card ${state.paymentMethod==='cash'?'selected':''}" data-pay="cash"><span class="cash-icon-v56" aria-hidden="true"><svg viewBox="0 0 44 32"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9.5 34 4l2 8"/><rect x="6" y="10" width="32" height="18" rx="1.8"/><path d="M10 14h3m18 0h3M10 24h3m18 0h3"/><circle cx="22" cy="19" r="4.1"/><path d="M19.8 19h4.4"/></g></svg></span><span class="payment-method-copy"><b>Наличные</b><small>Оплата наличными</small></span><em>›</em></button>
      </div>
    </div>
    <div class="receipt-delivery receipt-delivery-v54">
      <h3>ПОЛУЧЕНИЕ ЧЕКА</h3>
      <p>Выберите, как вы хотите получить чек после оплаты.</p>
      <div class="receipt-options-list">
        <button type="button" class="receipt-option ${state.receiptTo==='email'?'selected':''}" data-action="open-email-modal">
          <span class="receipt-option-icon" aria-hidden="true"><svg viewBox="0 0 32 32"><rect x="4.5" y="7.5" width="23" height="17" rx="1.8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M6.5 9.5 16 17l9.5-7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <span class="receipt-option-label">Отправить на e-mail</span>
          <span class="receipt-radio ${state.receiptTo==='email'?'selected':''}" aria-hidden="true"></span>
        </button>
        <button type="button" class="receipt-option ${state.receiptTo==='print'?'selected':''}" data-action="receipt-print">
          <span class="receipt-option-icon" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M9 12V5.5h14V12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><rect x="6" y="11.5" width="20" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="9" y="18" width="14" height="8.5" rx=".8" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="22.2" cy="15.4" r="1.2" fill="currentColor"/></svg></span>
          <span class="receipt-option-label">Печатный чек</span>
          <span class="receipt-radio ${state.receiptTo==='print'?'selected':''}" aria-hidden="true"></span>
        </button>
        <button type="button" class="receipt-option ${state.receiptTo==='none'?'selected':''}" data-action="receipt-none">
          <span class="receipt-option-icon" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="m8.3 23.7 15.4-15.4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></span>
          <span class="receipt-option-label">Чек не нужен</span>
          <span class="receipt-radio ${state.receiptTo==='none'?'selected':''}" aria-hidden="true"></span>
        </button>
      </div>
      <div class="receipt-profile-note"><span>i</span><small>Мы сохраним e-mail в вашем профиле для отправки чеков в будущем.</small></div>
    </div>
  </div>
</div>`}
function success(){return `<div class="success-screen">
  <section class="success-head">
    <div class="success-indicator"><span>✓</span><i class="sdec s1"></i><i class="sdec s2"></i><i class="sdec s3"></i><i class="sdec s4"></i></div>
    <h1>Оплата прошла успешно!</h1>
    <p>Спасибо, что выбираете СТРИЖЁМ</p>
  </section>

  <section class="success-qr-grid">
    <article class="success-qr-card">
      <h3>Электронный чек</h3>
      <p>Отсканируйте QR-код, чтобы<br>получить чек</p>
      <i class="fake-qr success-qr"></i>
      <div class="qr-note"><span class="info-circle">i</span><small>Чек также отправлен на<br>указанный e-mail</small></div>
    </article>
    <article class="success-qr-card">
      <h3>Чаевые мастеру</h3>
      <p>Если вам всё понравилось,<br>оставьте чаевые мастеру</p>
      <i class="fake-qr alt success-qr"></i>
      <div class="qr-note tip-note"><span class="heart-icon">♡</span><small>Спасибо за вашу<br>поддержку!</small></div>
    </article>
  </section>

  <section class="success-info-panel">
    <div class="success-info-col success-info-left">
      <div class="mini-chair-art"><img src="./reference/rating-art-clean.png" alt=""></div>
      <div class="success-info-copy"><b>Покажите чек мастеру.</b><span>Спасибо за визит.<br>Ждём вас снова.</span></div>
    </div>
    <div class="success-info-divider"></div>
    <div class="success-info-col success-info-right">
      <div class="review-icon"><span>★</span></div>
      <div class="success-info-copy"><b>Будем благодарны<br>за отзыв о своем визите!</b><span>Ваше мнение помогает<br>нам становиться лучше.</span></div>
    </div>
  </section>

  <div class="success-bottom">
    ${steps()}
    <button class="finish-button" data-action="finish">ЗАВЕРШИТЬ <span>→</span></button>
  </div>
</div>`}
function footer(){
if(['home','success'].includes(state.screen))return '';
let next='';
if(state.screen==='cosmetics')next=`<button ${cosmeticsCount()===0?'disabled':''} class="next cosmetics-next" data-action="next-cosmetics">ДАЛЕЕ <span>→</span></button>`;
else if(state.screen==='promos')next='';
else if(state.screen==='extras')next=`<button ${state.entry==='extras'&&serviceCount()===0?'disabled':''} class="next" data-action="next-extras">ПРОДОЛЖИТЬ →</button>`;
else if(state.screen==='phone')next=`<button class="next" data-action="next-phone">ПРОДОЛЖИТЬ →</button>`;
else if(state.screen==='rating')next=`<div class="next-wrap"><button ${!state.master||!state.rating?'disabled':''} class="next" data-action="next-rating">ПРОДОЛЖИТЬ →</button>${state.master&&state.rating?'':`<span class="next-note">Выберите номер мастера и поставьте оценку</span>`}</div>`;
else if(state.screen==='payment')next=`<button ${!state.paymentMethod?'disabled':''} class="next pay-next" data-action="next-payment">ОПЛАТИТЬ <span>→</span></button>`;
else next='<span class="footer-space"></span>';
return `<footer class="footer"><button class="back" data-action="back"><span class="back-arrow">←</span><span class="back-label">НАЗАД</span></button>${steps()}${next}</footer>`}
function modal(){
if(!state.modal)return '';
if(state.modal==='cash-payment'){
  const due=fmt(state.cashPaymentAmount||payableTotal());
  const received=fmt(state.cashReceived||0);
  const change=fmt(cashChange());
  const enough=state.cashReceived>=state.cashPaymentAmount&&state.cashPaymentAmount>0;
  const processing=state.cashPaymentStatus==='processing';
  const failed=state.cashPaymentStatus==='failed';
  return `<div class="overlay cash-payment-overlay"><div class="modal cash-payment-modal" role="dialog" aria-modal="true" aria-labelledby="cashPaymentTitle">
    <div class="cash-payment-brand"><img src="./brand/logo.svg" alt="СТРИЖЁМ — мужские стрижки"></div>
    <h2 id="cashPaymentTitle">ОПЛАТА НАЛИЧНЫМИ</h2>
    <div class="cash-payment-label">СУММА К ОПЛАТЕ</div>
    <div class="cash-payment-due">${due} ₽</div>
    <div class="cash-payment-divider"></div>
    <div class="cash-payment-label received-label">ВНЕСЕНО</div>
    <div class="cash-received-box"><strong>${received} ₽</strong><span class="cash-received-clear" aria-hidden="true">×</span></div>
    <div class="cash-payment-divider second"></div>
    <div class="cash-payment-label change-label">СУММА СДАЧИ</div>
    <div class="cash-payment-change">${change} ₽</div>
    <div class="cash-payment-status ${failed?'error':processing?'processing':''}">${failed?state.cashPaymentMessage:processing?'ФИКСИРУЕМ ОПЛАТУ…':''}</div>
    <div class="cash-payment-actions"><button type="button" class="cash-payment-cancel" data-action="cancel-cash-payment">ОТМЕНА</button><button type="button" class="cash-payment-done" data-action="confirm-cash-payment" ${enough&&!processing?'':'disabled'}>ГОТОВО</button></div>
  </div></div>`;
}
if(state.modal==='sbp-payment'){
  const amount=fmt(state.sbpPaymentAmount||payableTotal());
  const status=state.sbpPaymentStatus;
  const ready=(status==='waiting_for_payment'||status==='processing')&&(state.sbpQrImage||state.sbpQrPayload);
  const qr=state.sbpQrImage?`<img src="${state.sbpQrImage}" alt="QR-код для оплаты через СБП">`:sbpQrSvg(state.sbpQrPayload||state.sbpTransactionId||'creating');
  const statusText=status==='creating'?'СОЗДАЁМ QR-КОД…':status==='processing'?'ПРОВЕРЯЕМ ПЛАТЁЖ…':(status==='failed'||status==='expired')?state.sbpPaymentMessage:'';
  return `<div class="overlay sbp-payment-overlay"><div class="modal sbp-payment-modal" role="dialog" aria-modal="true" aria-labelledby="sbpPaymentTitle">
    <div class="sbp-payment-brand"><img src="./brand/logo.svg" alt="СТРИЖЁМ — мужские стрижки"></div>
    <h2 id="sbpPaymentTitle">ОПЛАТА ЧЕРЕЗ СБП</h2>
    <div class="sbp-payment-instruction">ОТСКАНИРУЙТЕ QR-КОД<br>В ПРИЛОЖЕНИИ ВАШЕГО БАНКА</div>
    <div class="sbp-qr-wrap ${ready?'ready':'loading'}">${ready?qr:'<span class="sbp-loader" aria-hidden="true"></span>'}</div>
    <div class="sbp-payment-amount-label">К ОПЛАТЕ</div>
    <div class="sbp-payment-amount">${amount} ₽</div>
    <div class="sbp-payment-status ${status==='failed'||status==='expired'?'error':status==='processing'||status==='creating'?'processing':''}">${statusText}</div>
    <button class="sbp-payment-cancel" type="button" data-action="cancel-sbp-payment">ОТМЕНА</button>
  </div></div>`;
}
if(state.modal==='card-payment'){
  const amount=fmt(state.cardPaymentAmount||payableTotal());
  const isProcessing=state.cardPaymentStatus==='processing';
  const isFailed=state.cardPaymentStatus==='failed';
  return `<div class="overlay card-payment-overlay"><div class="modal card-payment-modal" role="dialog" aria-modal="true" aria-labelledby="cardPaymentTitle">
    <div class="card-payment-brand"><img src="./brand/logo.svg" alt="СТРИЖЁМ — мужские стрижки"></div>
    <h2 id="cardPaymentTitle">ОПЛАТА КАРТОЙ</h2>
    <div class="card-payment-amount-label">К ОПЛАТЕ</div>
    <div class="card-payment-amount">${amount} ₽</div>
    <div class="card-terminal-art" aria-hidden="true"><img src="reference/card-terminal-reference.png" alt=""></div>
    <div class="card-payment-instruction">ПРИЛОЖИТЕ КАРТУ<br>К БАНКОВСКОМУ ТЕРМИНАЛУ</div>
    <div class="card-payment-cancel-note">ДЛЯ ОТМЕНЫ НАЖМИТЕ КНОПКУ ОТМЕНА<br>НА БАНКОВСКОМ ТЕРМИНАЛЕ</div>
    <div class="card-payment-status ${isFailed?'error':isProcessing?'processing':''}">${isFailed?state.cardPaymentMessage:isProcessing?'ОБРАБОТКА ПЛАТЕЖА…':''}</div>
<button type="button" class="card-payment-cancel-btn" data-action="cancel-card-payment">ОТМЕНА</button>
  </div></div>`;
}
if(state.modal==='birthdate'){
  const parts=birthParts();
  const hasError=!!state.birthError;
  const canOk=state.birthDraft.length===8&&!state.birthValidating;
  const slot=(ch,ph,i)=>`<span class="birth-slot ${i<state.birthDraft.length?'filled':''}">${i<state.birthDraft.length?ch:ph}</span>`;
  return `<div class="overlay promo-overlay birth-overlay"><div class="modal birth-modal" role="dialog" aria-modal="true" aria-labelledby="birthModalTitle"><div class="birth-modal-header"><img src="./brand/logo.svg" alt="СТРИЖЁМ — мужские стрижки"></div><h2 id="birthModalTitle" class="birth-modal-title">ВВЕДИТЕ ДАТУ РОЖДЕНИЯ:</h2><div class="birth-date-row">${slot(parts.day[0],'Д',0)}${slot(parts.day[1],'Д',1)}<b>/</b>${slot(parts.month[0],'М',2)}${slot(parts.month[1],'М',3)}<b>/</b>${slot(parts.year[0],'Г',4)}${slot(parts.year[1],'Г',5)}${slot(parts.year[2],'Г',6)}${slot(parts.year[3],'Г',7)}</div><div class="birth-error-slot ${hasError?'visible':''}">${hasError?`<span class="birth-error-icon">!</span><span>${state.birthError}</span>`:'<span class="birth-error-placeholder" aria-hidden="true"></span>'}</div><div class="birth-keypad">${'123456789'.split('').map(n=>`<button class="birth-key" type="button" data-birth-key="${n}">${n}</button>`).join('')}<button class="birth-key" type="button" data-action="birth-clear">C</button><button class="birth-key" type="button" data-birth-key="0">0</button><button class="birth-key" type="button" data-action="birth-backspace">←</button></div><div class="birth-actions"><button class="birth-cancel" type="button" data-action="cancel-birth-modal">ОТМЕНА</button><button class="birth-ok" type="button" data-action="confirm-birth" ${canOk?'':'disabled'}>${state.birthValidating?'ПРОВЕРКА...':'OK'}</button></div></div></div>`;
}
if(state.modal==='email'){
  const hasError=!!state.emailError;
  const canOk=!!state.emailDraft && !state.emailSaving;
  const letters=(s)=>s.split('').map(ch=>`<button type="button" class="email-key" data-email-key="${ch}">${state.emailShift?ch.toUpperCase():ch}</button>`).join('');
  return `<div class="overlay promo-overlay email-overlay"><div class="modal email-modal" role="dialog" aria-modal="true" aria-labelledby="emailModalTitle"><div class="email-modal-header"><img src="./brand/logo.svg" alt="СТРИЖЁМ — мужские стрижки"></div><h2 id="emailModalTitle" class="email-modal-title">ВВЕДИТЕ E-MAIL</h2><div class="email-input-wrap ${hasError?'error':''}"><span class="email-input-value ${state.emailDraft?'filled':''}">${state.emailDraft||'Введите e-mail'}</span><button type="button" class="email-clear" data-action="email-clear" aria-label="Очистить">×</button></div><div class="email-error-slot ${hasError?'visible':''}">${hasError?`<span class="email-error-icon">!</span><span>${state.emailError}</span>`:'<span class="email-error-placeholder" aria-hidden="true"></span>'}</div><div class="email-keyboard"><div class="email-row email-row-12">${'1234567890'.split('').map(ch=>`<button type="button" class="email-key" data-email-key="${ch}">${ch}</button>`).join('')}<button type="button" class="email-key" data-email-key="-">-</button><button type="button" class="email-key" data-email-key="_">_</button></div><div class="email-row email-row-12">${letters('qwertyuiop')}<button type="button" class="email-key" data-email-key="@">@</button><button type="button" class="email-key" data-email-key=".">.</button></div><div class="email-row email-row-12"><button type="button" class="email-key email-shift ${state.emailShift?'active':''}" data-action="email-shift">⇧</button>${letters('asdfghjkl')}<button type="button" class="email-key" data-email-key=";">;</button><button type="button" class="email-key email-backspace" data-action="email-backspace">⌫</button></div><div class="email-row email-row-10 email-row-letters">${letters('zxcvbnm')}<button type="button" class="email-key" data-email-key=",">,</button><details class="email-domain-inline"><summary class="email-domain-trigger">${state.emailSelectedDomain||'@mail.ru'}</summary><div class="email-domain-menu"><button type="button" class="email-domain-option" data-email-domain="@mail.ru">@mail.ru</button><button type="button" class="email-domain-option" data-email-domain="@gmail.com">@gmail.com</button><button type="button" class="email-domain-option" data-email-domain="@yandex.ru">@yandex.ru</button><button type="button" class="email-domain-option" data-email-domain="@rambler.ru">@rambler.ru</button><button type="button" class="email-domain-option" data-email-domain="@bk.ru">@bk.ru</button><button type="button" class="email-domain-option" data-email-domain="@list.ru">@list.ru</button></div></details></div><div class="email-row email-row-bottom"><button type="button" class="email-key email-muted" data-action="email-numbers">123</button><button type="button" class="email-key email-space" disabled>ПРОБЕЛ</button><button type="button" class="email-key email-muted" data-action="email-backspace">УДАЛИТЬ</button></div></div><div class="email-actions"><button type="button" class="email-cancel" data-action="cancel-email-modal">ОТМЕНА</button><button type="button" class="email-ok" data-action="confirm-email" ${canOk?'':'disabled'}>${state.emailSaving?'СОХРАНЕНИЕ...':'OK'}</button></div></div></div>`;
}
if(state.modal==='promo'){
  const hasError=!!state.promoError;
  const canApply=!!state.promoDraft && !state.promoValidating;
  return `<div class="overlay promo-overlay"><div class="modal promo-modal" role="dialog" aria-modal="true" aria-labelledby="promoModalTitle"><button class="promo-modal-close" data-action="close-promo-modal" aria-label="Закрыть">×</button><div class="promo-modal-header"><img src="./brand/logo.svg" alt="СТРИЖЁМ — мужские стрижки"></div><h2 id="promoModalTitle" class="promo-modal-title">ВВЕДИТЕ ПРОМОКОД</h2><div class="promo-modal-input-wrap ${hasError?'error':''}"><input class="promo-modal-input" type="text" inputmode="none" readonly value="${state.promoDraft}" placeholder=""></div><div class="promo-modal-error-slot ${hasError?'visible':''}">${hasError?`<span class="promo-modal-error-icon">!</span><span class="promo-modal-error-text">${state.promoError}</span>`:'<span class="promo-modal-error-placeholder" aria-hidden="true"></span>'}</div><div class="promo-keypad">${'123456789'.split('').map(n=>`<button class="promo-key promo-key-digit" type="button" data-promo-key="${n}">${n}</button>`).join('')}<button class="promo-key promo-key-alt" type="button" data-action="promo-clear">C</button><button class="promo-key promo-key-alt" type="button" data-promo-key="0">0</button><button class="promo-key promo-key-alt" type="button" data-action="promo-backspace">&lt;</button></div><div class="promo-modal-actions"><button class="promo-modal-cancel" type="button" data-action="cancel-promo-modal">ОТМЕНА</button><button class="promo-modal-apply ${canApply?'ready':''}" type="button" data-action="apply-promo" ${canApply?'':'disabled'}>${state.promoValidating?'ПРОВЕРКА...':'ПРИМЕНИТЬ'}</button></div></div></div>`;
}
let body='';
if(state.modal==='policy'){const hasPolicy=policyContent&&policyContent.html;body=hasPolicy?`<div class="policy-modal-header"><img src="./brand/logo.svg" alt="СТРИЖЁМ — мужские стрижки"></div><div class="policy-scroll-frame"><div class="legal legal-scroll" id="policyScrollArea">${policyContent.html}</div></div><div class="policy-modal-footer"><button class="modal-action" data-action="close-modal">ЗАКРЫТЬ</button></div>`:`<div class="policy-modal-header"><img src="./brand/logo.svg" alt="СТРИЖЁМ — мужские стрижки"></div><div class="policy-scroll-frame"><div class="legal legal-scroll legal-error"><p>Не удалось загрузить документ.</p></div></div><div class="policy-modal-footer"><button class="modal-action" data-action="close-modal">ЗАКРЫТЬ</button></div>`;}
else if(state.modal==='service-pin'){
  const hasError=!!state.servicePinError;
  const canOk=!!state.servicePin && !state.servicePinValidating;
  return `<div class="overlay promo-overlay service-pin-overlay"><div class="modal service-pin-modal" role="dialog" aria-modal="true" aria-labelledby="servicePinTitle"><div class="service-pin-header"><img src="./brand/logo.svg" alt="СТРИЖЁМ — мужские стрижки"></div><div class="service-pin-warning">ВХОД В СЕРВИСНЫЙ РЕЖИМ</div><h2 id="servicePinTitle" class="service-pin-title">ВВЕДИТЕ PIN:</h2><div class="service-pin-field">${state.servicePin?'<span class="service-pin-bullets">'+('•'.repeat(state.servicePin.length))+'</span>':''}</div><div class="service-pin-error-slot ${hasError?'visible':''}">${hasError?`<span class="service-pin-error-icon">!</span><span>${state.servicePinError}</span>`:'<span class="service-pin-error-placeholder" aria-hidden="true"></span>'}</div><div class="service-pin-keypad">${'123456789'.split('').map(n=>`<button class="service-pin-key" type="button" data-service-pin-key="${n}">${n}</button>`).join('')}<button class="service-pin-key" type="button" data-service-pin-key="0">0</button><button class="service-pin-key service-pin-delete" type="button" data-action="service-pin-delete">СТЕРЕТЬ</button></div><div class="service-pin-actions"><button class="service-pin-cancel" type="button" data-action="cancel-service-pin">ОТМЕНА</button><button class="service-pin-ok" type="button" data-action="confirm-service-pin" ${canOk?'':'disabled'}>${state.servicePinValidating?'ПРОВЕРКА...':'OK'}</button></div></div></div>`;
}
return `<div class="overlay"><div class="modal ${state.modal==='policy'?'policy-modal':''}"><button class="modal-close" data-action="close-modal">×</button>${body}</div></div>`
}
function content(){return state.screen==='home'?home():state.screen==='cosmetics'?cosmeticsScreen():state.screen==='haircuts'?haircutScreen():state.screen==='promos'?promos():state.screen==='extras'?extrasScreen():state.screen==='phone'?phoneScreen():state.screen==='source'?sourceScreen():state.screen==='rating'?ratingScreen():state.screen==='payment'?paymentScreen():state.screen==='service'?serviceScreen():success()}
function render(){const s=state.scale||1;if(state.screen==='service' && state.serviceAuthed){
  const shell=app.querySelector('.screen-service');
  if(shell){
    shell.style.transform='scale('+s+')';
    shell.parentElement.style.width=1024*s+'px';
    shell.parentElement.style.height=768*s+'px';
    refreshServiceData();
    return;
  }
  app.innerHTML=`<main class="stage"><div class="terminal-shell" style="width:${1024*s}px;height:${768*s}px"><section class="terminal screen-service" style="transform:scale(${s})">${serviceScreen()}</section></div></main>`;refreshServiceData();return;}app.innerHTML=`<main class="stage"><div class="terminal-shell" style="width:${1024*s}px;height:${768*s}px"><section class="terminal screen-${state.screen}" style="transform:scale(${s})"><header class="topbar"><button class="brand" data-action="brand"><img class="brand-logo" src="./brand/logo.svg" alt="СТРИЖЁМ — мужские стрижки"></button></header><div class="content">${content()}</div>${footer()}${modal()}</section></div></main>`;}
app.addEventListener('dblclick',e=>{if(e.target.closest('[data-service-trigger]')){openServicePinModal();}});
app.addEventListener('click',e=>{const t=e.target;const a=t.closest('[data-action]')?.dataset.action;if(a==='service-exit'){if(typeof window.STRIZHEM_SERVICE_EXIT==='function')window.STRIZHEM_SERVICE_EXIT();state.serviceAuthed=false;state.screen='payment';render();return}const svc=t.closest('[data-service-action]');if(svc){const action=svc.dataset.serviceAction;const label=svc.textContent.trim().replace(/\s+/g,' ');if(/REBOOT|CLOSE_SHIFT|CANCEL_RECEIPT|BILL_EMPTY/.test(action)){if(!window.confirm('Подтвердить действие: '+label+'?'))return;}runServiceAction(action,label);return}if(a==='haircuts'){state.flow='services';state.screen='haircuts';render();return}if(a==='extras-home'){state.flow='services';state.entry='extras';state.screen='extras';render();return}if(a==='promos'){state.flow='services';state.promotionSelection=null;state.promotionNavigating=false;state.screen='promos';render();return}if(a==='next-promotion'){return}if(a==='cosmetics'){state.flow='cosmetics';state.screen='cosmetics';render();return}if(a==='next-cosmetics'){if(cosmeticsCount()===0)return;state.screen='phone';render();return}if(a==='cosmetics-scroll-up'){document.getElementById('cosmeticsCatalog')?.scrollBy({top:-260,behavior:'smooth'});return}if(a==='cosmetics-scroll-down'){document.getElementById('cosmeticsCatalog')?.scrollBy({top:260,behavior:'smooth'});return}if(a==='upper-back'){goBackFromExtras();return}if(a==='policy'){state.modal='policy';render();return}if(a==='close-modal'){state.modal=null;render();return}if(a==='cancel-service-pin'){closeServicePinModal();return}if(a==='service-pin-delete'){state.servicePin=state.servicePin.slice(0,-1);state.servicePinError='';render();return}if(a==='confirm-service-pin'){if(!state.servicePin||state.servicePinValidating)return;state.servicePinValidating=true;state.servicePinError='';render();verifyServiceModePin(state.servicePin).then(result=>{if(result&&result.ok){state.servicePinValidating=false;state.servicePinError='';state.servicePin='';state.modal=null;state.serviceAuthed=true;state.screen='service';state.serviceMessages=[];render();if(typeof window.STRIZHEM_OPEN_SERVICE_MODE==='function')window.STRIZHEM_OPEN_SERVICE_MODE(result);}else{state.servicePinValidating=false;state.servicePinError=(result&&result.message)||'Неверный PIN. Попробуйте ещё раз.';render();}});return}if(a==='cancel-card-payment'){cancelCardPayment();return}if(a==='open-email-modal'){openEmailModal();return}if(a==='cancel-email-modal'){closeEmailModal();return}if(a==='email-clear'){state.emailDraft='';state.emailError='';render();return}if(a==='email-backspace'){state.emailDraft=state.emailDraft.slice(0,-1);state.emailError='';render();return}if(a==='email-shift'){state.emailShift=!state.emailShift;render();return}if(a==='receipt-print'){state.receiptTo='print';render();return}if(a==='receipt-none'){state.receiptTo='none';render();return}if(a==='confirm-email'){if(state.emailSaving)return;const checked=emailLooksValid(state.emailDraft);if(!checked.ok){state.emailError=checked.message;render();return}state.emailSaving=true;state.emailError='';render();saveReceiptEmail(checked.value).then(result=>{if(result&&result.ok){state.receiptEmail=checked.value;state.receiptTo='email';state.emailDraft='';state.emailError='';state.emailSaving=false;state.emailShift=false;state.modal=null;render();}else{state.emailSaving=false;state.emailError=(result&&result.message)||'Не удалось сохранить e-mail. Попробуйте ещё раз.';render();}});return}if(a==='open-promo-modal'){openPromoModal();return}if(a==='close-promo-modal'||a==='cancel-promo-modal'){closePromoModal();return}if(a==='apply-promo'){if(!state.promoDraft||state.promoValidating)return;state.promoValidating=true;render();validatePromoCode(state.promoDraft).then(result=>{if(result.ok){state.promoCode=result.code;state.modal=null;state.promoDraft='';state.promoError='';state.promoValidating=false;render();}else{state.promoValidating=false;state.promoError=result.message||'Промокод не найден или недействителен';render();}});return}if(a==='promo-clear'){state.promoDraft='';state.promoError='';render();return}if(a==='promo-backspace'){state.promoDraft=state.promoDraft.slice(0,-1);state.promoError='';render();return}if(a==='toggle-consent'){state.consentAccepted=!state.consentAccepted;render();return}if(a==='backspace'){state.phone=state.phone.slice(0,-1);render();return}if(a==='toggle-bonus'){if(state.useBonuses&&state.bonusVerified){state.useBonuses=false;state.bonusVerified=false;render();return}openBirthModal();return}if(a==='open-birth-modal'){openBirthModal();return}if(a==='cancel-birth-modal'){closeBirthModal();return}if(a==='birth-clear'){state.birthDraft='';state.birthError='';render();return}if(a==='birth-backspace'){state.birthDraft=state.birthDraft.slice(0,-1);state.birthError='';render();return}if(a==='confirm-birth'){if(state.birthValidating)return;const err=validateBirthLocal(state.birthDraft);if(err){state.birthError=err;render();return}state.birthValidating=true;state.birthError='';render();verifyBirthDate(state.birthDraft).then(result=>{if(result.ok){state.birthValidating=false;state.birthError='';state.birthDraft='';state.modal=null;state.bonusVerified=true;state.useBonuses=true;render();}else{state.birthValidating=false;state.bonusVerified=false;state.useBonuses=false;state.birthError=result.message||'Дата рождения не совпадает с данными клиента.';render();}});return}if(a==='home-from-payment'){if(window.confirm('Вернуться на главный экран? Текущий заказ будет сброшен.'))goHome();return}if(a==='cancel-sbp-payment'){cancelSbpPayment();return}if(a==='cancel-cash-payment'){cancelCashPayment();return}if(a==='confirm-cash-payment'){confirmCashPayment();return}if(a==='next-payment'){if(state.paymentMethod==='card'){openCardPaymentModal();return}if(state.paymentMethod==='sbp'){openSbpPaymentModal();return}if(state.paymentMethod==='cash'){openCashPaymentModal();return}if(state.paymentMethod){state.screen='success';render()}return}if(a==='next-extras'){if(state.entry!=='extras'||serviceCount()>0){state.screen='phone';render()}return}if(a==='next-phone'){nextPhoneScreen();return}if(a==='next-rating'){if(state.master&&state.rating){state.screen='payment';render()}return}if(a==='finish'){goHome();return}if(a==='back'){if(state.screen==='haircuts'||state.screen==='promos'||state.screen==='cosmetics')state.screen='home';else if(state.screen==='extras')return goBackFromExtras();else if(state.screen==='phone')state.screen=state.flow==='cosmetics'?'cosmetics':'extras';else if(state.screen==='source')state.screen='phone';else if(state.screen==='rating')state.screen=state.selectedSource?'source':'phone';else state.screen='rating';render();return}
const hc=t.closest('[data-haircut]');if(hc){state.base=haircuts.find(x=>x.id===hc.dataset.haircut);state.entry='haircut';render();setTimeout(()=>{state.screen='extras';render()},200);return}
const pr=t.closest('[data-promotion]');if(pr){if(state.promotionNavigating)return;const id=pr.dataset.promotion;if(id!=='senior'&&id!=='father-son')return;state.promotionNavigating=true;state.promotionSelection=id;state.base=id==='senior'?{id:'senior',name:'Пенсионер',price:400}:{id:'father-son',name:'Отец и сын',price:1400};state.entry='promo';render();setTimeout(()=>{if(state.screen==='promos'){state.screen='extras';state.promotionNavigating=false;render();}},180);return}
const plus=t.closest('[data-plus]');if(plus){changeExtra(plus.dataset.plus,1);return}const minus=t.closest('[data-minus]');if(minus){changeExtra(minus.dataset.minus,-1);return}const card=t.closest('[data-extra-card]');if(card){const id=card.dataset.extraCard;if((state.selectedExtras[id]||0)===0)changeExtra(id,1);return}
const cc=t.closest('[data-cosmetics-category]');if(cc){state.cosmeticsCategory=cc.dataset.cosmeticsCategory;render();return}const cm=t.closest('[data-cosmetics-manufacturer]');if(cm){state.cosmeticsManufacturer=cm.dataset.cosmeticsManufacturer;render();return}const cp=t.closest('[data-cosmetics-plus]');if(cp){const id=cp.dataset.cosmeticsPlus;state.cosmeticsCart[id]=(state.cosmeticsCart[id]||0)+1;render();return}const cmin=t.closest('[data-cosmetics-minus]');if(cmin){const id=cmin.dataset.cosmeticsMinus;state.cosmeticsCart[id]=Math.max(0,(state.cosmeticsCart[id]||0)-1);render();return}const digit=t.closest('[data-digit]');if(digit){if(state.phone.length<10)state.phone+=digit.dataset.digit;render();return}const emailKey=t.closest('[data-email-key]');if(emailKey){let ch=emailKey.dataset.emailKey||'';if(ch.length===1&&/[a-z]/i.test(ch)&&state.emailShift)ch=ch.toUpperCase();state.emailDraft+=ch;state.emailError='';render();return}const emailDomain=t.closest('[data-email-domain]');if(emailDomain){applyEmailDomain(emailDomain.dataset.emailDomain||'');return}const promoDigit=t.closest('[data-promo-key]');if(promoDigit){if(state.promoDraft.length<12)state.promoDraft+=promoDigit.dataset.promoKey;state.promoError='';render();return}const birthDigit=t.closest('[data-birth-key]');if(birthDigit){if(state.birthDraft.length<8)state.birthDraft+=birthDigit.dataset.birthKey;state.birthError='';render();return}const serviceDigit=t.closest('[data-service-pin-key]');if(serviceDigit){state.servicePin+=serviceDigit.dataset.servicePinKey;state.servicePinError='';render();return}const src=t.closest('[data-source]');if(src){state.selectedSource=src.dataset.source;render();setTimeout(()=>{state.screen='rating';render();},180);return}const m=t.closest('[data-master]');if(m){if(m.dataset.enabled!=='true')return;const selected=masters.find(x=>x.display===Number(m.dataset.master));state.master=selected?.display||null;state.masterBackendId=selected?.id||null;render();return}const r=t.closest('[data-rating]');if(r){state.rating=Number(r.dataset.rating);render();return}const pay=t.closest('[data-pay]');if(pay){const method=pay.dataset.pay;if(method==='card'){openCardPaymentModal();return}if(method==='sbp'){openSbpPaymentModal();return}if(method==='cash'){openCashPaymentModal();return}state.paymentMethod=method;render();return}});
let __serviceTapAt=0;
app.addEventListener('pointerup',e=>{const trigger=e.target.closest('[data-service-trigger]');if(!trigger)return;const now=Date.now();if(now-__serviceTapAt<360){__serviceTapAt=0;openServicePinModal();}else{__serviceTapAt=now;}});
app.addEventListener('input',e=>{if(e.target.id==='promoCode')state.promoCode=e.target.value.toUpperCase();});
fit();
