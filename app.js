'use strict';
/* أسواق — منشئ المتاجر الإلكترونية | HiTech AI
   المنشئ والمعاينة والنشر في ملف واحد، بلا خادم: رابط النشر يحمل بيانات المتجر،
   والتحميل يولّد متجراً مستقلاً. الطلبات: دفع عند الاستلام + واتساب. */

const WILAYAS = ['أدرار','الشلف','الأغواط','أم البواقي','باتنة','بجاية','بسكرة','بشار','البليدة','البويرة','تمنراست','تبسة','تلمسان','تيارت','تيزي وزو','الجزائر','الجلفة','جيجل','سطيف','سعيدة','سكيكدة','سيدي بلعباس','عنابة','قالمة','قسنطينة','المدية','مستغانم','المسيلة','معسكر','ورقلة','وهران','البيض','إليزي','برج بوعريريج','بومرداس','الطارف','تندوف','تيسمسيلت','الوادي','خنشلة','سوق أهراس','تيبازة','ميلة','عين الدفلى','النعامة','عين تموشنت','غرداية','غليزان','تيميمون','برج باجي مختار','أولاد جلال','بني عباس','عين صالح','عين قزام','تقرت','جانت','المغير','المنيعة','أفلو','بريكة','القنطرة','بئر العاتر','العريشة','قصر الشلالة','عين وسارة','مسعد','قصر البخاري','بوسعادة','الأبيض سيدي الشيخ'];

const TILE_COLORS = ['#fdeeda','#e7f3ec','#fde8e0','#e8eefb','#f6e8f5','#fff3d6','#e2f2f0','#fdeef2'];

const TEMPLATES = [
  { id:'souk',    name:'سوق عصري',   desc:'أخضر وكهرماني، دافئ وقريب',      category:'perfume', color:'#0e7a4f', bg:'#fffdf8', ink:'#17231c', layout:'grid' },
  { id:'boutique',name:'بوتيك أنيق', desc:'أسود وذهبي للعلامات الراقية',    category:'fashion', color:'#1c1a17', bg:'#fbf9f4', ink:'#1c1a17', layout:'featured' },
  { id:'vivid',   name:'ملون حيوي',  desc:'برتقالي صريح يلفت العين',        category:'sweets',  color:'#e85d04', bg:'#fffaf2', ink:'#2b1608', layout:'grid' },
  { id:'tech',    name:'تقنية داكنة',desc:'داكن وسماوي للإلكترونيات',       category:'tech',    color:'#0891b2', bg:'#0b1220', ink:'#e8f1f8', layout:'grid' },
  { id:'natural', name:'طبيعي هادئ', desc:'أخضر مريمي وبيج للحرف والطبيعة', category:'crafts',  color:'#5f7a4e', bg:'#f7f3e8', ink:'#26301f', layout:'list' },
  { id:'maison',  name:'دار فاخرة',  desc:'كريمي وذهبي لدار عطور راقية',   category:'perfume', preset:'maison', color:'#8a6d2f', bg:'#f7f1e5', ink:'#241c10', layout:'featured' },
  { id:'classic', name:'كلاسيك أزرق',desc:'أزرق موثوق لمتجر عام',           category:'general', color:'#1d4ed8', bg:'#ffffff', ink:'#16233c', layout:'grid' },
];

const PRESETS = {
  perfume: { name:'عطور الأطلس', tagline:'عطور أصلية · توصيل 69 ولاية', products:[
    { name:'عطر العود الملكي 100مل', price:4500, old:6000, emoji:'🧴', desc:'ثبات يدوم طوال اليوم', cat:'عطور' },
    { name:'مسك الطهارة الأبيض', price:1800, old:0, emoji:'🤍', desc:'رائحة نظيفة وهادئة', cat:'مسك' },
    { name:'بخور العود الفاخر', price:2500, old:3200, emoji:'🪔', desc:'للبيت والمناسبات', cat:'بخور' },
    { name:'زيت الأرغان الطبيعي', price:2200, old:0, emoji:'🌿', desc:'للشعر والبشرة، طبيعي بالكامل', cat:'عناية' },
    { name:'عطر الياسمين الصيفي', price:3200, old:4000, emoji:'🌸', desc:'خفيف ومنعش للنهار', cat:'عطور' },
    { name:'كريم مرطب بالعسل', price:1500, old:0, emoji:'🍯', desc:'ترطيب عميق للبشرة الجافة', cat:'عناية' },
  ]},
  fashion: { name:'بوتيك الأناقة', tagline:'ملابس عصرية · الدفع عند الاستلام', products:[
    { name:'قميص صيفي قطني', price:2900, old:3800, emoji:'👕', desc:'قطن خفيف، مقاسات S إلى XXL', cat:'رجال' },
    { name:'فستان سهرة أنيق', price:7500, old:9800, emoji:'👗', desc:'قماش فاخر وتفصيل راقٍ', cat:'نساء' },
    { name:'حذاء رياضي مريح', price:5200, old:0, emoji:'👟', desc:'نعل خفيف للجري والمشي', cat:'أحذية' },
    { name:'حقيبة يد جلدية', price:4300, old:5500, emoji:'👜', desc:'جلد طبيعي، ألوان متعددة', cat:'إكسسوارات' },
    { name:'عباية مطرزة', price:6800, old:0, emoji:'🧕', desc:'تطريز يدوي دقيق', cat:'نساء' },
    { name:'نظارات شمسية', price:2100, old:2800, emoji:'🕶️', desc:'حماية UV400', cat:'إكسسوارات' },
  ]},
  tech: { name:'تك ستور DZ', tagline:'إلكترونيات أصلية بضمان', products:[
    { name:'سماعات بلوتوث لاسلكية', price:3900, old:5200, emoji:'🎧', desc:'بطارية 30 ساعة، عزل ضوضاء', cat:'صوتيات' },
    { name:'ساعة ذكية رياضية', price:6400, old:8500, emoji:'⌚', desc:'قياس نبض ونوم ورياضة', cat:'ساعات' },
    { name:'شاحن سريع 65W', price:2400, old:0, emoji:'🔌', desc:'يشحن الهاتف في 40 دقيقة', cat:'ملحقات' },
    { name:'مكبر صوت محمول', price:4700, old:6000, emoji:'🔊', desc:'صوت قوي ومقاوم للماء', cat:'صوتيات' },
    { name:'لوحة مفاتيح ميكانيكية', price:8900, old:0, emoji:'⌨️', desc:'إضاءة RGB ومفاتيح سريعة', cat:'حاسوب' },
    { name:'كاميرا مراقبة Wi-Fi', price:7200, old:9500, emoji:'📷', desc:'رؤية ليلية وتنبيه للهاتف', cat:'منزل ذكي' },
  ]},
  sweets: { name:'حلويات الدار', tagline:'حلويات تقليدية تُصنع عند الطلب', products:[
    { name:'قلب اللوز بالعسل', price:1600, old:0, emoji:'🍯', desc:'الكيلو، وصفة العاصمة الأصلية', cat:'تقليدي' },
    { name:'بقلاوة بالفستق', price:3800, old:4500, emoji:'🥮', desc:'طبقات رقيقة وحشوة غنية', cat:'تقليدي' },
    { name:'مقروط التمر', price:1400, old:0, emoji:'🌴', desc:'سميد وتمر طبيعي، الكيلو', cat:'تقليدي' },
    { name:'كيكة شوكولاتة عائلية', price:2900, old:3500, emoji:'🎂', desc:'تكفي 10 أشخاص، عند الطلب', cat:'كيك' },
    { name:'علبة مشكلة فاخرة', price:4200, old:0, emoji:'🎁', desc:'تشكيلة للهدايا والمناسبات', cat:'هدايا' },
    { name:'زلابية رمضانية', price:900, old:1200, emoji:'🍩', desc:'مقرمشة ومعسلة، الكيلو', cat:'تقليدي' },
  ]},
  crafts: { name:'صنعة بلادي', tagline:'حرف جزائرية أصيلة بأيدي حرفيينا', products:[
    { name:'زربية صوف تقليدية', price:18500, old:24000, emoji:'🧶', desc:'نسيج يدوي، ألوان طبيعية', cat:'نسيج' },
    { name:'طاجين فخار مزخرف', price:2600, old:0, emoji:'🏺', desc:'صناعة يدوية من القبائل', cat:'فخار' },
    { name:'سلة خوص مضفورة', price:1800, old:2300, emoji:'🧺', desc:'للتسوق والديكور', cat:'خوص' },
    { name:'حلي فضية أمازيغية', price:5600, old:0, emoji:'💍', desc:'فضة خالصة ونقش تقليدي', cat:'حلي' },
    { name:'لوحة خط عربي', price:3400, old:4200, emoji:'🖼️', desc:'إطار خشبي، مقاسات متعددة', cat:'ديكور' },
    { name:'زيت زيتون بكر 1ل', price:1500, old:0, emoji:'🫒', desc:'عصرة أولى على البارد', cat:'منتجات طبيعية' },
  ]},
  maison: { name:'دار العنبر', tagline:'عطور مركّزة تُعبّأ عند الطلب', products:[
    { name:'عنبر الليل', price:3800, old:4600, emoji:'🌙', desc:'عنبري دافئ · فانيليا، خشب الصندل، مسك', cat:'عنبري' },
    { name:'نسيم الحمضيات', price:2900, old:0, emoji:'🍋', desc:'منعش · برغموت، ليمون، زهر البرتقال', cat:'منعش' },
    { name:'عود الملوك', price:5200, old:6400, emoji:'👑', desc:'خشبي فاخر · عود، زعفران، جلد', cat:'خشبي' },
    { name:'ورد الطائف', price:3400, old:0, emoji:'🌹', desc:'زهري رقيق · ورد، ليلي، مسك أبيض', cat:'زهري' },
    { name:'بحر الصيف', price:2700, old:3300, emoji:'🌊', desc:'مائي خفيف · ملح البحر، يوسفي، خشب أبيض', cat:'منعش' },
    { name:'علبة اكتشاف 3×10مل', price:2100, old:2600, emoji:'🎁', desc:'ثلاثة عطور صغيرة للتجربة قبل القارورة الكاملة', cat:'علب' },
  ]},
  general: { name:'متجري', tagline:'منتجات مختارة بعناية، توصيل سريع', products:[
    { name:'منتج مميز', price:2500, old:3200, emoji:'⭐', desc:'وصف قصير للمنتج', cat:'عام' },
    { name:'عرض خاص', price:1900, old:0, emoji:'🎁', desc:'وصف قصير للمنتج', cat:'عام' },
    { name:'الأكثر مبيعاً', price:3400, old:4100, emoji:'🔥', desc:'وصف قصير للمنتج', cat:'عام' },
    { name:'جديدنا', price:2700, old:0, emoji:'✨', desc:'وصف قصير للمنتج', cat:'عام' },
  ]},
};

const EMOJIS = ['🧴','👕','👗','👟','👜','🎧','⌚','📱','💻','🎂','🍯','🧶','🏺','💍','🌿','⭐','🎁','🔥','✨','🛒','🧸','📚','🕯️','🧼'];
const SWATCHES = ['#0e7a4f','#1c1a17','#e85d04','#0891b2','#5f7a4e','#1d4ed8','#b4235a','#7c3aed','#c7512c','#0f766e'];

let uidCounter = 1;
const uid = () => 'p' + (uidCounter++) + Math.random().toString(36).slice(2, 7);

/* ---------- مكتبة نقية (تُختبر وحدها) ---------- */
const Lib = {
  fmt(n){ return Number(n || 0).toLocaleString('fr-FR').replace(/[^0-9]/g, '.'); },
  esc(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); },
  validDzPhone(p){ return /^0[567]\d{8}$/.test(String(p || '').replace(/[\s-]/g, '')); },
  intlPhone(p){
    let d = String(p || '').replace(/\D/g, '');
    if (d.startsWith('213')) return d;
    if (d.startsWith('0')) d = d.slice(1);
    return d ? '213' + d : '';
  },
  compact(store){
    return { s:[store.name, store.tagline, store.category, store.city, store.whatsapp, store.phone,
      store.shipHome, store.shipOffice, store.freeOver, store.cod ? 1 : 0, store.returns ? 1 : 0,
      store.template, store.color, store.bg, store.ink, store.layout,
      store.headline || '', store.story || '', (store.highlights || []).join('،')],
      p:store.products.map(p => [p.name, p.price, p.old || 0, p.emoji, p.desc, p.cat, p.img || '']) };
  },
  expand(c){
    if (!c || !Array.isArray(c.s)) return c;
    const s = c.s;
    return { name:s[0], tagline:s[1], category:s[2], city:s[3], whatsapp:s[4], phone:s[5],
      shipHome:s[6], shipOffice:s[7], freeOver:s[8], cod:!!s[9], returns:!!s[10],
      template:s[11], color:s[12], bg:s[13], ink:s[14], layout:s[15],
      headline:s[16] || '', story:s[17] || '', highlights:s[18] ? s[18].split('،') : [],
      products:(c.p || []).map((p, i) => ({ id:'p' + (i + 1), name:p[0], price:p[1], old:p[2],
        emoji:p[3], desc:p[4], cat:p[5], img:p[6] })) };
  },
  encodeStore(store){
    const json = JSON.stringify(Lib.compact(store));
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  },
  decodeStore(code){
    const b64 = String(code).replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '='.repeat((4 - b64.length % 4) % 4));
    const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    return Lib.expand(JSON.parse(new TextDecoder().decode(bytes)));
  },
  cartTotals(store, cart, delivery){
    const lines = [];
    let subtotal = 0;
    for (const p of store.products){
      const qty = cart[p.id] || 0;
      if (qty > 0){ lines.push({ product:p, qty, lineTotal:p.price * qty }); subtotal += p.price * qty; }
    }
    let ship = delivery === 'office' ? Number(store.shipOffice || 0) : Number(store.shipHome || 0);
    const freeOver = Number(store.freeOver || 0);
    const freeShip = freeOver > 0 && subtotal >= freeOver && subtotal > 0;
    if (freeShip) ship = 0;
    return { lines, subtotal, ship, freeShip, total:subtotal + ship, count:lines.reduce((a, l) => a + l.qty, 0) };
  },
  orderRef(){ return 'ASW-' + Date.now().toString(36).toUpperCase().slice(-6); },
  orderText(store, totals, form, ref){
    const L = [];
    L.push('طلب جديد من متجر «' + store.name + '» — مرجع ' + ref);
    L.push('— — —');
    for (const l of totals.lines) L.push('• ' + l.product.name + ' × ' + l.qty + ' = ' + Lib.fmt(l.lineTotal) + ' دج');
    L.push('المجموع الفرعي: ' + Lib.fmt(totals.subtotal) + ' دج');
    L.push('التوصيل (' + (form.delivery === 'office' ? 'للمكتب' : 'للمنزل') + '): ' + (totals.ship === 0 ? 'مجاني' : Lib.fmt(totals.ship) + ' دج'));
    L.push('المجموع عند الاستلام: ' + Lib.fmt(totals.total) + ' دج');
    L.push('— — —');
    L.push('الاسم: ' + form.name);
    L.push('الهاتف: ' + form.phone);
    L.push('الولاية: ' + form.wilaya + (form.commune ? ' — ' + form.commune : ''));
    if (form.address) L.push('العنوان: ' + form.address);
    if (form.notes) L.push('ملاحظة: ' + form.notes);
    return L.join('\n');
  },
};

function defaultStore(){
  const t = TEMPLATES[0], preset = PRESETS[t.category];
  return {
    name:preset.name, tagline:preset.tagline, category:t.category, city:'الجزائر العاصمة',
    whatsapp:'', phone:'', shipHome:600, shipOffice:400, freeOver:8000,
    cod:true, returns:true,
    headline:'منتجات مختارة بعناية، توصل لباب دارك',
    story:'كل منتج عندنا يمر بيدينا قبل ما يوصلك: نختاروه، نتحققو منو، ونغلّفوه بعناية. تطلب اليوم، وتخلّص غير كي يوصلك.',
    highlights:['جودة متحققة قبل الشحن','توصيل 24–72 ساعة','الدفع عند الاستلام'],
    template:t.id, color:t.color, bg:t.bg, ink:t.ink, layout:t.layout,
    products:preset.products.map(p => ({ id:uid(), ...p, img:'' })),
  };
}
function normalizeStore(s){
  const d = defaultStore();
  const out = { ...d, ...(s || {}) };
  out.products = Array.isArray(out.products) ? out.products.map(p => ({
    id:p.id || uid(), name:String(p.name || 'منتج'), price:Number(p.price || 0),
    old:Number(p.old || 0), emoji:p.emoji || '🛒', desc:String(p.desc || ''),
    cat:String(p.cat || 'عام'), img:String(p.img || ''),
  })) : d.products;
  return out;
}

/* ---------- واجهة المتجر: معاينة ومنشور بنفس المحرك ---------- */
function createShop(container){
  let store = defaultStore();
  let view = 'browse';           // browse | cart | done
  let cart = {};
  let query = '', activeCat = 'الكل';
  let lastOrder = null;
  let detailId = null;
  let finder = null;             // {step, answers}
  let bundleSel = new Set();

  const totals = delivery => Lib.cartTotals(store, cart, delivery || 'home');
  const tile = (p, i) => p.img
    ? `<div class="tile"><img src="${Lib.esc(p.img)}" alt="${Lib.esc(p.name)}" loading="lazy">${offBadge(p)}</div>`
    : `<div class="tile" style="background:${TILE_COLORS[i % TILE_COLORS.length]}">${Lib.esc(p.emoji)}${offBadge(p)}</div>`;
  const offBadge = p => (p.old > p.price && p.old > 0)
    ? `<span class="off">-${Math.round((1 - p.price / p.old) * 100)}%</span>` : '';

  function productsHtml(){
    const list = store.products.filter(p =>
      (activeCat === 'الكل' || p.cat === activeCat) &&
      (!query || (p.name + ' ' + p.desc).toLowerCase().includes(query.toLowerCase())));
    if (!list.length) return '<div class="shop-empty">ما كاش منتجات هنا دروك.<br>جرّب كلمة أخرى ولا تصنيف آخر.</div>';
    return list.map(p => {
      const i = store.products.indexOf(p);
      return `<article class="shop-product">${tile(p, i)}
        <div style="display:flex;flex-direction:column;flex:1">
          <h4>${Lib.esc(p.name)}</h4>
          ${p.desc ? `<p class="desc">${Lib.esc(p.desc)}</p>` : ''}
          <div class="shop-price"><strong>${Lib.fmt(p.price)} دج</strong>${p.old > p.price ? `<s>${Lib.fmt(p.old)} دج</s>` : ''}</div>
          <button type="button" class="shop-details" data-action="detail" data-id="${p.id}">عرض التفاصيل</button>
          <button type="button" class="shop-add" data-action="add" data-id="${p.id}">زيد للسلة</button>
        </div></article>`;
    }).join('');
  }

  function browseHtml(){
    const cats = ['الكل', ...new Set(store.products.map(p => p.cat).filter(Boolean))];
    const badges = [];
    if (store.cod) badges.push('الدفع عند الاستلام');
    badges.push('توصيل 69 ولاية');
    if (store.returns) badges.push('استبدال عند العيب');
    if (store.freeOver > 0) badges.push('توصيل مجاني فوق ' + Lib.fmt(store.freeOver) + ' دج');
    const t = totals();
    return `
    <div class="shop-head">
      <div class="shop-brand">
        <span class="shop-logo">${Lib.esc((store.name || 'م').trim().charAt(0) || 'م')}</span>
        <div><h3>${Lib.esc(store.name)}</h3><p>${Lib.esc(store.tagline)}${store.city ? ' · ' + Lib.esc(store.city) : ''}</p></div>
      </div>
      <div class="shop-badges">${badges.map(b => `<span class="shop-badge">${Lib.esc(b)}</span>`).join('')}</div>
    </div>
    ${store.headline ? `<div class="shop-hero">
      <h4>${Lib.esc(store.headline)}</h4>
      ${store.story ? `<p>${Lib.esc(store.story)}</p>` : ''}
      ${(store.highlights || []).filter(Boolean).length ? `<ul>${store.highlights.filter(Boolean).map(x => `<li>${Lib.esc(x.trim())}</li>`).join('')}</ul>` : ''}
      <div class="shop-hero-actions">
        <button type="button" data-action="finder">اكتشف منتجك في دقيقة</button>
        <button type="button" data-action="bundle">ابنِ علبة التجربة</button>
      </div>
    </div>` : ''}
    <div class="shop-search"><input type="search" placeholder="حوّس على منتج…" value="${Lib.esc(query)}" data-role="search" aria-label="البحث في المنتجات"></div>
    <div class="shop-cats">${cats.map(c => `<button type="button" class="shop-cat ${c === activeCat ? 'is-on' : ''}" data-action="cat" data-cat="${Lib.esc(c)}">${Lib.esc(c)}</button>`).join('')}</div>
    <div class="shop-products layout-${store.layout}" data-role="products">${productsHtml()}</div>
    <div class="shop-foot">${Lib.esc(store.name)}${store.phone ? ' · للاستفسار: ' + Lib.esc(store.phone) : ''}<br>بياناتك تُستعمل غير لتوصيل طلبك.</div>
    <div class="shop-cartbar" ${t.count ? '' : 'hidden'}>
      <span>${t.count} منتج</span><span class="total">${Lib.fmt(t.subtotal)} دج</span>
      <button type="button" data-action="open-cart">أكمل الطلب</button>
    </div>`;
  }

  function detailHtml(){
    const p = store.products.find(x => x.id === detailId) || store.products[0];
    if (!p) return browseHtml();
    const i = store.products.indexOf(p);
    const related = store.products.filter(x => x.id !== p.id && x.cat === p.cat).slice(0, 2);
    return `<div class="shop-sheet">
      <button type="button" class="back-link" data-action="back">→ رجوع للمتجر</button>
      <div class="detail-tile">${tile(p, i)}</div>
      <p class="detail-cat">${Lib.esc(p.cat)}</p>
      <h3 class="detail-name">${Lib.esc(p.name)}</h3>
      ${p.desc ? `<p class="detail-desc">${Lib.esc(p.desc)}</p>` : ''}
      <div class="shop-price detail-price"><strong>${Lib.fmt(p.price)} دج</strong>${p.old > p.price ? `<s>${Lib.fmt(p.old)} دج</s><span class="off-inline">وفّر ${Lib.fmt(p.old - p.price)} دج</span>` : ''}</div>
      <ul class="detail-points">
        ${store.cod ? '<li>الدفع عند الاستلام، بلا بطاقة</li>' : ''}
        <li>توصيل للمنزل ${Lib.fmt(store.shipHome)} دج · للمكتب ${Lib.fmt(store.shipOffice)} دج</li>
        ${store.freeOver > 0 ? `<li>توصيل مجاني للطلبات فوق ${Lib.fmt(store.freeOver)} دج</li>` : ''}
        ${store.returns ? '<li>استبدال عند وجود عيب</li>' : ''}
      </ul>
      <button type="button" class="shop-add" style="padding:14px" data-action="add" data-id="${p.id}">زيد للسلة — ${Lib.fmt(p.price)} دج</button>
      ${related.length ? `<h4 class="detail-related-title">قد يعجبك أيضاً</h4><div class="shop-products" style="padding:0">${related.map(r => `
        <article class="shop-product">${tile(r, store.products.indexOf(r))}
          <h4>${Lib.esc(r.name)}</h4>
          <div class="shop-price"><strong>${Lib.fmt(r.price)} دج</strong></div>
          <button type="button" class="shop-details" data-action="detail" data-id="${r.id}">عرض التفاصيل</button>
        </article>`).join('')}</div>` : ''}
    </div>`;
  }

  const FINDER_QS = [
    { key:'cat', q:'واش راك تحوّس بالضبط؟', opts:() => ['ما نعرفش، اقترح عليّا', ...new Set(store.products.map(p => p.cat).filter(Boolean))] },
    { key:'budget', q:'ميزانيتك تقريباً؟', opts:() => ['أقل من 2.000 دج', 'بين 2.000 و4.000 دج', 'أكثر من 4.000 دج', 'ما تهمش، الجودة أولاً'] },
    { key:'use', q:'لمن هذا الشراء؟', opts:() => ['ليّا شخصياً', 'هدية لشخص عزيز', 'نجرّب أولاً قبل ما نقرر'] },
  ];
  function finderResults(){
    const a = finder.answers;
    const scored = store.products.map(p => {
      let score = 0; const reasons = [];
      if (a.cat && p.cat === a.cat){ score += 3; reasons.push('من تصنيف «' + p.cat + '» اللي اخترتو'); }
      const inBudget = a.budget === 'أقل من 2.000 دج' ? p.price < 2000
        : a.budget === 'بين 2.000 و4.000 دج' ? (p.price >= 2000 && p.price <= 4000)
        : a.budget === 'أكثر من 4.000 دج' ? p.price > 4000 : true;
      if (inBudget && a.budget !== 'ما تهمش، الجودة أولاً'){ score += 2; reasons.push('داخل ميزانيتك'); }
      if (a.use === 'هدية لشخص عزيز' && p.old > p.price){ score += 1; reasons.push('عليه تخفيض، هدية بقيمة أكبر'); }
      if (a.use === 'نجرّب أولاً قبل ما نقرر' && p.price <= 2500){ score += 1; reasons.push('سعرو مناسب للتجربة الأولى'); }
      if (p.old > p.price) score += 0.5;
      return { p, score, reason:reasons[0] || 'من مختارات المتجر' };
    }).sort((x, y) => y.score - x.score).slice(0, 3);
    return scored;
  }
  function finderHtml(){
    if (finder.step >= FINDER_QS.length){
      return `<div class="shop-sheet">
        <button type="button" class="back-link" data-action="back">→ رجوع للمتجر</button>
        <h3>اقتراحاتنا ليك</h3>
        <p class="detail-desc">بناءً على أجوبتك، هادو أقرب ثلاثة لذوقك وميزانيتك:</p>
        ${finderResults().map(({ p, reason }) => `<div class="cart-line">
          ${tile(p, store.products.indexOf(p))}
          <div><strong>${Lib.esc(p.name)}</strong><small>${Lib.esc(reason)}</small></div>
          <b>${Lib.fmt(p.price)} دج</b>
          <button type="button" class="shop-add" style="width:auto;padding:9px 16px;margin:0" data-action="add" data-id="${p.id}">زيد</button>
        </div>`).join('')}
        <button type="button" class="back-link" data-action="finder" style="margin-top:16px">↺ عاود الاختبار</button>
      </div>`;
    }
    const q = FINDER_QS[finder.step];
    return `<div class="shop-sheet">
      <button type="button" class="back-link" data-action="back">→ رجوع للمتجر</button>
      <p class="detail-cat">اكتشف منتجك · سؤال ${finder.step + 1} من ${FINDER_QS.length}</p>
      <h3 style="margin-bottom:16px">${q.q}</h3>
      <div class="finder-opts">${q.opts().map(o =>
        `<button type="button" data-action="finder-answer" data-value="${Lib.esc(o)}">${Lib.esc(o)}</button>`).join('')}</div>
    </div>`;
  }

  function bundleHtml(){
    const chosen = store.products.filter(p => bundleSel.has(p.id));
    const sum = chosen.reduce((a, p) => a + p.price, 0);
    return `<div class="shop-sheet">
      <button type="button" class="back-link" data-action="back">→ رجوع للمتجر</button>
      <h3>علبة التجربة</h3>
      <p class="detail-desc">اختار 3 منتجات أو أكثر، جرّبهم، ومن بعد قرّر واش يعجبك بصح. العلبة علبتك.</p>
      <div class="shop-products" style="padding:14px 0">${store.products.map((p, i) => `
        <article class="shop-product ${bundleSel.has(p.id) ? 'is-picked' : ''}">${tile(p, i)}
          <h4>${Lib.esc(p.name)}</h4>
          <div class="shop-price"><strong>${Lib.fmt(p.price)} دج</strong></div>
          <button type="button" class="shop-add" data-action="bundle-toggle" data-id="${p.id}">${bundleSel.has(p.id) ? '✓ في العلبة' : 'زيد للعلبة'}</button>
        </article>`).join('')}</div>
      <div class="totals"><div class="grand"><span>علبتك: ${chosen.length} منتج</span><span>${Lib.fmt(sum)} دج</span></div></div>
      ${chosen.length < 3 ? `<p class="hint">زيد ${3 - chosen.length} منتج آخر باش تكمل العلبة.</p>` :
        `<button type="button" class="shop-add" style="padding:14px" data-action="bundle-add">زيد العلبة كاملة للسلة</button>`}
    </div>`;
  }

  function cartHtml(){
    const t = totals('home');
    if (!t.lines.length) return `<div class="shop-sheet">
      <button type="button" class="back-link" data-action="back">→ رجوع للمتجر</button>
      <div class="shop-empty">سلتك فارغة.<br>زيد منتج وارجع هنا باش تكمل الطلب.</div></div>`;
    return `<div class="shop-sheet">
      <button type="button" class="back-link" data-action="back">→ رجوع للمتجر</button>
      <h3>سلة الطلب</h3>
      ${t.lines.map(l => `<div class="cart-line">
        ${tile(l.product, store.products.indexOf(l.product))}
        <div><strong>${Lib.esc(l.product.name)}</strong><small>${Lib.fmt(l.product.price)} دج</small></div>
        <div class="qty">
          <button type="button" data-action="dec" data-id="${l.product.id}" aria-label="إنقاص">−</button>
          <b>${l.qty}</b>
          <button type="button" data-action="inc" data-id="${l.product.id}" aria-label="زيادة">+</button>
        </div>
        <b>${Lib.fmt(l.lineTotal)} دج</b>
      </div>`).join('')}
      <form class="order-form" data-role="order-form" novalidate>
        <h3 style="margin-top:14px">بيانات التوصيل</h3>
        <div data-role="form-error"></div>
        <label>الاسم الكامل<input name="name" autocomplete="name" placeholder="مثال: أمين بن يوسف"></label>
        <label>رقم الهاتف<input name="phone" inputmode="tel" autocomplete="tel" placeholder="05xxxxxxxx"></label>
        <div class="row">
          <label>الولاية<select name="wilaya">${WILAYAS.map((w, i) => `<option value="${i + 1} — ${w}">${i + 1} — ${w}</option>`).join('')}</select></label>
          <label>البلدية<input name="commune" placeholder="مثال: باب الزوار"></label>
        </div>
        <label>العنوان<input name="address" placeholder="الحي، الشارع، علامة قريبة"></label>
        <div class="delivery-opts" role="radiogroup" aria-label="نوع التوصيل">
          <label><input type="radio" name="delivery" value="home" checked> للمنزل · ${Lib.fmt(store.shipHome)} دج</label>
          <label><input type="radio" name="delivery" value="office"> للمكتب · ${Lib.fmt(store.shipOffice)} دج</label>
        </div>
        <label>ملاحظة (اختيارية)<textarea name="notes" rows="2" placeholder="أي حاجة لازم يعرفها الموصّل؟"></textarea></label>
        <div class="totals" data-role="totals">${totalsHtml('home')}</div>
        <button type="submit" class="shop-add" style="padding:14px;font-size:1.05rem">تأكيد الطلب — الدفع عند الاستلام</button>
      </form>
    </div>`;
  }

  function totalsHtml(delivery){
    const t = totals(delivery);
    return `<div><span>المجموع الفرعي</span><b>${Lib.fmt(t.subtotal)} دج</b></div>
      <div><span>التوصيل</span>${t.ship === 0 ? '<span class="free">مجاني</span>' : `<b>${Lib.fmt(t.ship)} دج</b>`}</div>
      <div class="grand"><span>المجموع عند الاستلام</span><span>${Lib.fmt(t.total)} دج</span></div>`;
  }

  function doneHtml(){
    const wa = Lib.intlPhone(store.whatsapp);
    return `<div class="shop-sheet"><div class="order-done">
      <div class="big">✅</div>
      <h3>وصل طلبك، شكراً!</h3>
      <p>مرجع الطلب: <b>${Lib.esc(lastOrder.ref)}</b><br>نتصلو بيك للتأكيد قبل الشحن، وتخلّص عند الاستلام.</p>
      <div class="order-summary">${Lib.esc(lastOrder.text)}</div>
      ${wa ? `<a class="shop-add" style="display:block;text-decoration:none;padding:14px" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent(lastOrder.text)}">ابعث الطلب في واتساب للمتجر</a>` : ''}
      <button type="button" class="back-link" data-action="back" style="margin-top:16px">→ رجوع للمتجر</button>
    </div></div>`;
  }

  function render(){
    container.innerHTML = `<div class="shop" style="--shop:${Lib.esc(store.color)};--shop-bg:${Lib.esc(store.bg)};--shop-ink:${Lib.esc(store.ink)}">${
      view === 'cart' ? cartHtml() : view === 'done' ? doneHtml() : view === 'detail' ? detailHtml() : view === 'finder' ? finderHtml() : view === 'bundle' ? bundleHtml() : browseHtml()}</div>`;
    const search = container.querySelector('[data-role="search"]');
    if (search) search.addEventListener('input', () => {
      query = search.value;
      container.querySelector('[data-role="products"]').innerHTML = productsHtml();
    });
    const form = container.querySelector('[data-role="order-form"]');
    if (form){
      form.addEventListener('change', e => {
        if (e.target.name === 'delivery')
          container.querySelector('[data-role="totals"]').innerHTML = totalsHtml(e.target.value);
      });
      form.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(form);
        const data = { name:String(fd.get('name') || '').trim(), phone:String(fd.get('phone') || '').trim(),
          wilaya:String(fd.get('wilaya') || ''), commune:String(fd.get('commune') || '').trim(),
          address:String(fd.get('address') || '').trim(), notes:String(fd.get('notes') || '').trim(),
          delivery:String(fd.get('delivery') || 'home') };
        const errBox = container.querySelector('[data-role="form-error"]');
        const fail = msg => { errBox.innerHTML = `<div class="form-error">${msg}</div>`; };
        if (data.name.length < 3) return fail('اكتب اسمك الكامل باش نعرفو لمن نوصّلو.');
        if (!Lib.validDzPhone(data.phone)) return fail('رقم الهاتف ما يبانش صحيح: لازم 10 أرقام ويبدا بـ05 ولا 06 ولا 07.');
        if (!data.commune) return fail('اكتب البلدية باش الموصّل يلقاك بلا ما يضيع.');
        const ref = Lib.orderRef();
        lastOrder = { ref, text:Lib.orderText(store, totals(data.delivery), data, ref) };
        cart = {}; view = 'done'; render();
        container.scrollIntoView({ behavior:'smooth', block:'start' });
      });
    }
  }

  container.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, id, cat } = btn.dataset;
    if (action === 'add' || action === 'inc'){ cart[id] = (cart[id] || 0) + 1; render(); }
    else if (action === 'dec'){ cart[id] = Math.max(0, (cart[id] || 0) - 1); if (!cart[id]) delete cart[id]; render(); }
    else if (action === 'cat'){ activeCat = cat; render(); }
    else if (action === 'open-cart'){ view = 'cart'; render(); }
    else if (action === 'detail'){ detailId = id; view = 'detail'; render(); container.scrollIntoView({ behavior:'smooth', block:'start' }); }
    else if (action === 'finder'){ finder = { step:0, answers:{} }; view = 'finder'; render(); }
    else if (action === 'finder-answer'){
      finder.answers[FINDER_QS[finder.step].key] = btn.dataset.value;
      finder.step++; render();
    }
    else if (action === 'bundle'){ view = 'bundle'; render(); }
    else if (action === 'bundle-toggle'){
      bundleSel.has(id) ? bundleSel.delete(id) : bundleSel.add(id); render();
    }
    else if (action === 'bundle-add'){
      bundleSel.forEach(pid => { cart[pid] = (cart[pid] || 0) + 1; });
      bundleSel = new Set(); view = 'cart'; render();
    }
    else if (action === 'back'){ view = 'browse'; render(); }
  });

  return {
    update(next){ store = normalizeStore(next); if (view === 'browse') render(); },
    setStore(next){ store = normalizeStore(next); view = 'browse'; cart = {}; query = ''; activeCat = 'الكل'; render(); },
    render,
  };
}

/* ---------- توليد متجر مستقل (ملف HTML واحد) ---------- */
function buildExportHtml(store){
  const s = normalizeStore(store);
  const data = JSON.stringify(s).replace(/</g, '\\u003c');
  const wilayas = JSON.stringify(WILAYAS);
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Lib.esc(s.name)} — ${Lib.esc(s.tagline)}</title>
<meta name="description" content="${Lib.esc(s.tagline)} · الدفع عند الاستلام">
<style>
body{margin:0;font-family:"Segoe UI",Tahoma,sans-serif;background:${s.bg};color:${s.ink};line-height:1.6}
.wrap{max-width:860px;margin:auto;padding:20px}
.head{display:flex;gap:14px;align-items:center;padding-bottom:16px;border-bottom:1px solid rgba(0,0,0,.1)}
.logo{width:54px;height:54px;border-radius:16px 16px 16px 5px;background:${s.color};color:#fff;display:grid;place-items:center;font-size:1.5rem;font-weight:900}
h1{margin:0;font-size:1.6rem}.tag{opacity:.7;margin:2px 0 0}
.badges{display:flex;gap:7px;flex-wrap:wrap;margin-top:14px}
.badge{font-size:.8rem;font-weight:700;border:1.5px solid ${s.color};color:${s.color};border-radius:999px;padding:3px 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:15px;margin-top:20px}
.card{border:1px solid rgba(0,0,0,.1);border-radius:16px;padding:13px;background:rgba(255,255,255,.65);display:flex;flex-direction:column}
.tile{height:110px;border-radius:12px;display:grid;place-items:center;font-size:2.8rem;overflow:hidden;margin-bottom:10px}
.tile img{width:100%;height:100%;object-fit:cover}
.card h3{margin:0}.desc{opacity:.68;font-size:.9rem;margin:3px 0 8px}
.price{margin-top:auto}.price b{color:${s.color};font-size:1.15rem}.price s{opacity:.5}
button.add{margin-top:9px;border:0;border-radius:10px;background:${s.color};color:#fff;font-weight:800;padding:11px;cursor:pointer;width:100%}
.bar{position:sticky;bottom:0;background:#17231c;color:#fff;padding:14px 18px;display:flex;gap:14px;align-items:center;border-radius:14px 14px 0 0}
.bar button{margin-inline-start:auto;border:0;background:#e8a020;font-weight:900;border-radius:11px;padding:11px 22px;cursor:pointer}
form{display:flex;flex-direction:column;gap:12px;margin-top:18px}
label{display:flex;flex-direction:column;gap:5px;font-weight:600}
input,select,textarea{padding:11px 13px;border:1.5px solid rgba(0,0,0,.18);border-radius:11px;font:inherit;background:#fff;color:#17231c}
.row{display:grid;grid-template-columns:1fr 1fr;gap:11px}
.line{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed rgba(0,0,0,.15)}
.grand{font-weight:900;font-size:1.15rem}
.err{background:#fdeee8;border:1px solid #f2bda6;color:#8c3413;border-radius:11px;padding:10px 14px}
.done{text-align:center;padding:30px 10px}.summary{text-align:start;background:rgba(0,0,0,.05);border-radius:13px;padding:15px;white-space:pre-wrap}
a.wa{display:block;text-decoration:none;text-align:center;background:#25d366;color:#06351a;font-weight:900;border-radius:12px;padding:14px;margin-top:14px}
.foot{text-align:center;opacity:.65;font-size:.85rem;padding:22px}
</style></head><body><div class="wrap" id="app"></div>
<div class="foot">${Lib.esc(s.name)} · صُنع بـ <b>أسواق</b> من HiTech AI</div>
<script>
const S=${data}, W=${wilayas}, TILES=${JSON.stringify(TILE_COLORS)};
let cart={}, view='browse', last=null;
const fmt=n=>Number(n||0).toLocaleString('fr-FR').replace(/[^0-9]/g,'.');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app=document.getElementById('app');
function totals(d){let sub=0,lines=[];for(const p of S.products){const q=cart[p.id]||0;if(q){lines.push({p,q});sub+=p.price*q}}
let ship=d==='office'?S.shipOffice:S.shipHome;if(S.freeOver>0&&sub>=S.freeOver&&sub>0)ship=0;
return{lines,sub,ship,total:sub+ship,count:lines.reduce((a,l)=>a+l.q,0)}}
function tile(p,i){return p.img?'<div class="tile"><img src="'+esc(p.img)+'" alt=""></div>':'<div class="tile" style="background:'+TILES[i%TILES.length]+'">'+esc(p.emoji)+'</div>'}
function render(){
 if(view==='done'){app.innerHTML='<div class="done"><div style="font-size:3rem">✅</div><h1>وصل طلبك، شكراً!</h1><p>مرجع الطلب: <b>'+last.ref+'</b></p><div class="summary">'+esc(last.text)+'</div>'
  +(last.wa?'<a class="wa" target="_blank" href="https://wa.me/'+last.wa+'?text='+encodeURIComponent(last.text)+'">ابعث الطلب في واتساب</a>':'')
  +'<p><button class="add" onclick="view=\\'browse\\';render()">رجوع للمتجر</button></p></div>';return}
 if(view==='cart'){const t=totals('home');
  app.innerHTML='<button onclick="view=\\'browse\\';render()" style="border:0;background:none;font-weight:800;cursor:pointer">→ رجوع للمتجر</button><h1>سلة الطلب</h1>'
  +t.lines.map(l=>'<div class="line"><span>'+esc(l.p.name)+' × '+l.q+'</span><b>'+fmt(l.p.price*l.q)+' دج</b></div>').join('')
  +'<form id="f"><div id="err"></div>'
  +'<label>الاسم الكامل<input name="name"></label><label>رقم الهاتف<input name="phone" inputmode="tel" placeholder="05xxxxxxxx"></label>'
  +'<div class="row"><label>الولاية<select name="wilaya">'+W.map((w,i)=>'<option>'+(i+1)+' — '+w+'</option>').join('')+'</select></label>'
  +'<label>البلدية<input name="commune"></label></div><label>العنوان<input name="address"></label>'
  +'<div class="row"><label><span><input type="radio" name="delivery" value="home" checked> للمنزل · '+fmt(S.shipHome)+' دج</span></label>'
  +'<label><span><input type="radio" name="delivery" value="office"> للمكتب · '+fmt(S.shipOffice)+' دج</span></label></div>'
  +'<label>ملاحظة<textarea name="notes" rows="2"></textarea></label><div id="tot"></div>'
  +'<button class="add" style="padding:14px">تأكيد الطلب — الدفع عند الاستلام</button></form>';
  const tot=d=>{const x=totals(d);document.getElementById('tot').innerHTML='<div class="line"><span>المجموع الفرعي</span><b>'+fmt(x.sub)+' دج</b></div><div class="line"><span>التوصيل</span><b>'+(x.ship?fmt(x.ship)+' دج':'مجاني')+'</b></div><div class="line grand"><span>المجموع عند الاستلام</span><span>'+fmt(x.total)+' دج</span></div>'};
  tot('home');
  document.getElementById('f').addEventListener('change',e=>{if(e.target.name==='delivery')tot(e.target.value)});
  document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(e.target);
   const d={name:String(fd.get('name')||'').trim(),phone:String(fd.get('phone')||'').trim(),wilaya:fd.get('wilaya'),commune:String(fd.get('commune')||'').trim(),address:String(fd.get('address')||'').trim(),notes:String(fd.get('notes')||'').trim(),delivery:fd.get('delivery')};
   const err=m=>document.getElementById('err').innerHTML='<div class="err">'+m+'</div>';
   if(d.name.length<3)return err('اكتب اسمك الكامل.');
   if(!/^0[567]\\d{8}$/.test(d.phone.replace(/[\\s-]/g,'')))return err('رقم الهاتف لازم 10 أرقام ويبدا بـ05 ولا 06 ولا 07.');
   if(!d.commune)return err('اكتب البلدية.');
   const x=totals(d.delivery),ref='ASW-'+Date.now().toString(36).toUpperCase().slice(-6);
   const L=['طلب جديد من متجر «'+S.name+'» — مرجع '+ref,'— — —'];
   x.lines.forEach(l=>L.push('• '+l.p.name+' × '+l.q+' = '+fmt(l.p.price*l.q)+' دج'));
   L.push('المجموع الفرعي: '+fmt(x.sub)+' دج','التوصيل: '+(x.ship?fmt(x.ship)+' دج':'مجاني'),'المجموع عند الاستلام: '+fmt(x.total)+' دج','— — —','الاسم: '+d.name,'الهاتف: '+d.phone,'الولاية: '+d.wilaya+' — '+d.commune);
   if(d.address)L.push('العنوان: '+d.address);if(d.notes)L.push('ملاحظة: '+d.notes);
   let wa=String(S.whatsapp||'').replace(/\\D/g,'');if(wa.startsWith('0'))wa='213'+wa.slice(1);
   last={ref,text:L.join('\\n'),wa};cart={};view='done';render()});
  return}
 const t=totals('home');
 app.innerHTML='<div class="head"><span class="logo">'+esc((S.name||'م').charAt(0))+'</span><div><h1>'+esc(S.name)+'</h1><p class="tag">'+esc(S.tagline)+(S.city?' · '+esc(S.city):'')+'</p></div></div>'
 +'<div class="badges">'+(S.cod?'<span class="badge">الدفع عند الاستلام</span>':'')+'<span class="badge">توصيل 69 ولاية</span>'+(S.returns?'<span class="badge">استبدال عند العيب</span>':'')+'</div>'
 +(S.headline?'<div style="margin-top:22px"><h2 style="margin:0 0 8px">'+esc(S.headline)+'</h2>'+(S.story?'<p style="opacity:.75;margin:0">'+esc(S.story)+'</p>':'')
 +((S.highlights||[]).length?'<ul>'+S.highlights.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+'</div>':'')
 +'<div class="grid">'+S.products.map((p,i)=>'<article class="card">'+tile(p,i)+'<h3>'+esc(p.name)+'</h3>'+(p.desc?'<p class="desc">'+esc(p.desc)+'</p>':'')
 +'<div class="price"><b>'+fmt(p.price)+' دج</b>'+(p.old>p.price?' <s>'+fmt(p.old)+' دج</s>':'')+'</div>'
 +'<button class="add" data-add="'+p.id+'">زيد للسلة</button></article>').join('')+'</div>'
 +(t.count?'<div class="bar"><span>'+t.count+' منتج</span><b>'+fmt(t.sub)+' دج</b><button onclick="view=\\'cart\\';render()">أكمل الطلب</button></div>':'');
 app.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{cart[b.dataset.add]=(cart[b.dataset.add]||0)+1;render()});
}
render();
<\/script></body></html>`;
}

/* ---------- المنصة والمنشئ ---------- */
if (typeof document !== 'undefined'){
  const $ = sel => document.querySelector(sel);
  const $$ = sel => [...document.querySelectorAll(sel)];
  let toastTimer;
  const toast = msg => {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  };

  /* توجيه: رابط متجر منشور #/s/... */
  function route(){
    const m = location.hash.match(/^#\/s\/(.+)$/);
    if (m){
      try {
        const store = normalizeStore(Lib.decodeStore(m[1]));
        document.title = store.name + ' — ' + store.tagline;
        $('#platform').hidden = true;
        const sf = $('#storefront'); sf.hidden = false;
        sf.innerHTML = '<div id="publishedShop"></div><p class="powered">متجر صُنع بـ <a href="' + location.pathname + '">أسواق</a> من HiTech AI — أنشئ متجرك مجاناً</p>';
        createShop($('#publishedShop')).setStore(store);
        window.scrollTo(0, 0);
        return;
      } catch (e) { /* رابط تالف: نرجع للمنصة */ }
    }
    $('#platform').hidden = false;
    $('#storefront').hidden = true;
  }
  window.addEventListener('hashchange', route);

  /* حالة المنشئ */
  let state;
  try { state = normalizeStore(JSON.parse(localStorage.getItem('aswaq:draft') || 'null')); }
  catch (e) { state = defaultStore(); }
  const preview = createShop($('#preview'));

  function persist(){ try { localStorage.setItem('aswaq:draft', JSON.stringify(state)); } catch (e) {} }
  function shareUrl(){ return location.origin + location.pathname + '#/s/' + Lib.encodeStore(state); }
  function refresh(){
    preview.update(state);
    persist();
    const link = shareUrl();
    $('#shareLink').value = link;
    $('#linkHint').textContent = link.length > 1800
      ? 'تنبيه: رابطك طوال شوية (' + link.length + ' حرف) خاطر المنتجات كثيرة. يخدم عادي، بصح للنسخة الأنظف حمّل ملف HTML المستقل.'
      : 'طول الرابط ' + link.length + ' حرف — خفيف ويتشارك بسهولة.';
    $('#productCount').textContent = state.products.length + ' منتج';
  }

  /* ربط حقول المتجر */
  const fields = { fName:'name', fTagline:'tagline', fCategory:'category', fCity:'city',
    fWhatsapp:'whatsapp', fPhone:'phone', fHeadline:'headline', fStory:'story' };
  const numFields = { fShipHome:'shipHome', fShipOffice:'shipOffice', fFreeOver:'freeOver' };
  function syncFields(){
    for (const [id, key] of Object.entries(fields)) $('#' + id).value = state[key] ?? '';
    for (const [id, key] of Object.entries(numFields)) $('#' + id).value = state[key] ?? 0;
    $('#fHighlights').value = (state.highlights || []).join('، ');
    $('#fCod').checked = !!state.cod;
    $('#fReturns').checked = !!state.returns;
    $('#fColor').value = state.color;
    $$('#layoutSeg button').forEach(b => b.classList.toggle('is-on', b.dataset.layout === state.layout));
    $$('#templateGrid .template-card').forEach(c => c.classList.toggle('is-on', c.dataset.template === state.template));
    $$('#swatches .swatch').forEach(c => c.classList.toggle('is-on', c.dataset.color === state.color));
  }
  for (const [id, key] of Object.entries(fields))
    $('#' + id).addEventListener('input', e => { state[key] = e.target.value; refresh(); });
  for (const [id, key] of Object.entries(numFields))
    $('#' + id).addEventListener('input', e => { state[key] = Math.max(0, Number(e.target.value || 0)); refresh(); });
  $('#fHighlights').addEventListener('input', e => {
    state.highlights = e.target.value.split(/[،,]/).map(x => x.trim()).filter(Boolean).slice(0, 3);
    refresh();
  });
  $('#fCod').addEventListener('change', e => { state.cod = e.target.checked; refresh(); });
  $('#fReturns').addEventListener('change', e => { state.returns = e.target.checked; refresh(); });
  $('#fColor').addEventListener('input', e => { state.color = e.target.value; state.template = 'custom'; syncFields(); refresh(); });
  $('#layoutSeg').addEventListener('click', e => {
    const b = e.target.closest('[data-layout]'); if (!b) return;
    state.layout = b.dataset.layout; syncFields(); refresh();
  });
  $('#deviceSeg').addEventListener('click', e => {
    const b = e.target.closest('[data-device]'); if (!b) return;
    $$('#deviceSeg button').forEach(x => x.classList.toggle('is-on', x === b));
    $('#previewFrame').className = 'preview-frame is-' + b.dataset.device;
  });

  /* الخطوات */
  function gotoStep(step){
    $$('.step').forEach(s => { s.classList.toggle('is-on', s.dataset.step === step); s.setAttribute('aria-selected', s.dataset.step === step); });
    $$('.panel').forEach(p => p.classList.toggle('is-on', p.dataset.panel === step));
  }
  $$('.step').forEach(s => s.addEventListener('click', () => gotoStep(s.dataset.step)));
  $$('[data-goto]').forEach(b => b.addEventListener('click', () => gotoStep(b.dataset.goto)));

  /* القوالب والألوان */
  function applyTemplate(t, withPreset){
    state.template = t.id; state.color = t.color; state.bg = t.bg; state.ink = t.ink; state.layout = t.layout;
    if (withPreset){
      const preset = PRESETS[t.preset || t.category];
      state.category = t.category; state.name = preset.name; state.tagline = preset.tagline;
      state.products = preset.products.map(p => ({ id:uid(), ...p, img:'' }));
      renderProducts();
    }
    syncFields(); refresh();
  }
  $('#templateGrid').innerHTML = TEMPLATES.map(t => `
    <button type="button" class="template-card" data-template="${t.id}">
      <span class="mini" style="background:${t.bg};border:1px solid rgba(0,0,0,.08)">
        <i style="background:${t.color};width:34%"></i><i style="background:${t.color};opacity:.45;width:22%"></i>
      </span><strong>${t.name}</strong><small>${t.desc}</small>
    </button>`).join('');
  $('#templateGrid').addEventListener('click', e => {
    const card = e.target.closest('[data-template]'); if (!card) return;
    applyTemplate(TEMPLATES.find(t => t.id === card.dataset.template), false);
    toast('تركّب قالب «' + card.querySelector('strong').textContent + '» — شوف المعاينة');
  });
  $('#swatches').innerHTML = SWATCHES.map(c =>
    `<button type="button" class="swatch" data-color="${c}" style="background:${c}" aria-label="لون ${c}"></button>`).join('');
  $('#swatches').addEventListener('click', e => {
    const b = e.target.closest('[data-color]'); if (!b) return;
    state.color = b.dataset.color; state.template = 'custom'; syncFields(); refresh();
  });

  /* معرض القوالب */
  $('#gallery').innerHTML = TEMPLATES.map(t => {
    const preset = PRESETS[t.preset || t.category];
    return `<button type="button" class="gallery-card" data-gallery="${t.id}">
      <span class="mock" style="background:${t.bg}">
        <span class="bar" style="background:${t.color}"></span>
        <span class="tiles">${preset.products.slice(0, 3).map((p, i) =>
          `<i style="background:${TILE_COLORS[i % TILE_COLORS.length]}">${p.emoji}</i>`).join('')}</span>
      </span>
      <span class="meta"><h3>${t.name} — ${preset.name}</h3><p>${t.desc}. يجي بـ${preset.products.length} منتجات نموذجية تعدّلها على ذوقك.</p>
      <span class="use">استعمل هاد القالب ←</span></span>
    </button>`;
  }).join('');
  $('#gallery').addEventListener('click', e => {
    const card = e.target.closest('[data-gallery]'); if (!card) return;
    applyTemplate(TEMPLATES.find(t => t.id === card.dataset.gallery), true);
    gotoStep('store');
    document.getElementById('builder').scrollIntoView({ behavior:'smooth' });
    toast('القالب تركّب بمنتجاتو النموذجية — بدّل الاسم والأسعار وخلاص');
  });

  /* محرر المنتجات */
  function renderProducts(){
    const list = $('#productList');
    if (!state.products.length){
      list.innerHTML = '<div class="empty-box">ما كاش منتجات بعد.<br>زيد منتجك الأول ولا حمّل منتجات نموذجية لقطاعك.</div>';
      refresh(); return;
    }
    list.innerHTML = state.products.map((p, i) => `
    <div class="product-edit" data-i="${i}">
      <div class="product-edit-top">
        <div class="tile" style="background:${TILE_COLORS[i % TILE_COLORS.length]}">${p.img ? `<img src="${Lib.esc(p.img)}" alt="">` : Lib.esc(p.emoji)}</div>
        <div class="product-fields">
          <label class="field"><span>اسم المنتج</span><input data-k="name" value="${Lib.esc(p.name)}"></label>
          <label class="field"><span>السعر (دج)</span><input data-k="price" type="number" min="0" step="50" value="${p.price}"></label>
          <label class="field"><span>السعر القديم</span><input data-k="old" type="number" min="0" step="50" value="${p.old || ''}" placeholder="اختياري"></label>
          <label class="field"><span>التصنيف</span><input data-k="cat" value="${Lib.esc(p.cat)}"></label>
          <label class="field wide"><span>وصف قصير</span><input data-k="desc" value="${Lib.esc(p.desc)}"></label>
          <label class="field wide"><span>رابط صورة المنتج (اختياري)</span><input data-k="img" value="${Lib.esc(p.img)}" placeholder="https://… ولا خليه فارغ واستعمل رمزاً"></label>
        </div>
        <button type="button" class="icon-btn" data-del="${i}" aria-label="حذف المنتج">✕</button>
      </div>
      <div class="emoji-row">${EMOJIS.map(em =>
        `<button type="button" data-emoji="${em}" data-i="${i}" class="${p.emoji === em && !p.img ? 'is-on' : ''}" aria-label="رمز ${em}">${em}</button>`).join('')}</div>
    </div>`).join('');
    refresh();
  }
  $('#productList').addEventListener('input', e => {
    const input = e.target.closest('[data-k]'); if (!input) return;
    const i = Number(input.closest('.product-edit').dataset.i);
    const k = input.dataset.k;
    state.products[i][k] = (k === 'price' || k === 'old') ? Math.max(0, Number(input.value || 0)) : input.value;
    if (k === 'img') renderProducts(); else refresh();
  });
  $('#productList').addEventListener('click', e => {
    const del = e.target.closest('[data-del]');
    if (del){ state.products.splice(Number(del.dataset.del), 1); renderProducts(); toast('تحذف المنتج'); return; }
    const em = e.target.closest('[data-emoji]');
    if (em){
      const p = state.products[Number(em.dataset.i)];
      p.emoji = em.dataset.emoji; p.img = ''; renderProducts();
    }
  });
  $('#addProduct').addEventListener('click', () => {
    state.products.push({ id:uid(), name:'منتج جديد', price:1000, old:0, emoji:'🛒', desc:'', cat:'عام', img:'' });
    renderProducts();
    const inputs = $$('#productList [data-k="name"]');
    if (inputs.length){ inputs[inputs.length - 1].focus(); inputs[inputs.length - 1].select(); }
  });
  $('#loadPreset').addEventListener('click', () => {
    const preset = PRESETS[state.category] || PRESETS.general;
    state.products = preset.products.map(p => ({ id:uid(), ...p, img:'' }));
    renderProducts(); toast('تركّبت منتجات نموذجية — عدّل الأسماء والأسعار على منتجاتك الحقيقية');
  });

  /* النشر */
  $('#copyLink').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(shareUrl()); toast('تنسخ رابط متجرك — انشرو وين تحب'); }
    catch (e) { $('#shareLink').select(); document.execCommand('copy'); toast('تنسخ الرابط'); }
  });
  $('#openStore').addEventListener('click', () => window.open(shareUrl(), '_blank'));
  $('#downloadStore').addEventListener('click', () => {
    const blob = new Blob([buildExportHtml(state)], { type:'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (state.name || 'متجري').replace(/[^\p{L}\p{N} -]/gu, '').trim().replace(/\s+/g, '-') + '.html';
    a.click(); URL.revokeObjectURL(a.href);
    toast('تحمّل متجرك ملفاً مستقلاً — يخدم وحدو في أي استضافة');
  });

  /* متاجري المحفوظة */
  const loadSaved = () => { try { return JSON.parse(localStorage.getItem('aswaq:stores') || '[]'); } catch (e) { return []; } };
  function renderSaved(){
    const saved = loadSaved();
    $('#savedStores').innerHTML = saved.length ? saved.map((s, i) => `
      <li><div><strong>${Lib.esc(s.name)}</strong><br><small>${s.products.length} منتج · ${Lib.esc(s.city || '')}</small></div>
      <span class="spacer">
        <button type="button" class="btn btn-ghost btn-sm" data-open-saved="${i}">افتح</button>
        <button type="button" class="btn btn-ghost btn-sm" data-del-saved="${i}">احذف</button>
      </span></li>`).join('')
      : '<li style="justify-content:center;color:var(--ink-soft)">ما حفظت حتى متجر بعد.</li>';
  }
  $('#saveStore').addEventListener('click', () => {
    const saved = loadSaved();
    saved.unshift(JSON.parse(JSON.stringify(state)));
    try { localStorage.setItem('aswaq:stores', JSON.stringify(saved.slice(0, 20))); } catch (e) {}
    renderSaved(); toast('تحفظ متجر «' + state.name + '» في متصفحك');
  });
  $('#newStore').addEventListener('click', () => {
    state = defaultStore();
    state.name = 'متجري الجديد'; state.tagline = 'وصف قصير لمتجرك'; state.products = [];
    syncFields(); renderProducts(); gotoStep('store');
    toast('متجر جديد فارغ — سمّيه وزيد منتجاتك');
  });
  $('#savedStores').addEventListener('click', e => {
    const open = e.target.closest('[data-open-saved]');
    const del = e.target.closest('[data-del-saved]');
    const saved = loadSaved();
    if (open){
      state = normalizeStore(saved[Number(open.dataset.openSaved)]);
      syncFields(); renderProducts(); gotoStep('store');
      toast('تفتح متجر «' + state.name + '» للتعديل');
    } else if (del){
      saved.splice(Number(del.dataset.delSaved), 1);
      localStorage.setItem('aswaq:stores', JSON.stringify(saved));
      renderSaved(); toast('تحذف المتجر المحفوظ');
    }
  });

  /* معاينة الواجهة التجريبية */
  let demoCart = 0;
  function renderDemo(cat){
    const preset = PRESETS[cat];
    $('#demoName').textContent = preset.name;
    $('#demoTag').textContent = preset.tagline;
    $('#demoLogo').textContent = preset.name.charAt(0);
    $('#demoProducts').innerHTML = preset.products.slice(0, 4).map((p, i) => `
      <div class="demo-product">
        <div class="tile" style="background:${TILE_COLORS[i % TILE_COLORS.length]}">${p.emoji}</div>
        <h4>${p.name}</h4>
        <span class="price">${Lib.fmt(p.price)} دج</span>${p.old > p.price ? `<span class="old">${Lib.fmt(p.old)}</span>` : ''}
        <button type="button" class="demo-add" data-demo-add>زيد للسلة</button>
      </div>`).join('');
  }
  $$('.demo-chips .chip').forEach(chip => chip.addEventListener('click', () => {
    $$('.demo-chips .chip').forEach(c => c.classList.toggle('is-on', c === chip));
    renderDemo(chip.dataset.demo);
  }));
  $('#demoProducts').addEventListener('click', e => {
    if (!e.target.closest('[data-demo-add]')) return;
    demoCart++; $('#demoCartCount').textContent = demoCart;
    toast('تزاد للسلة — هكذا يشري الزبون من متجرك');
  });

  /* إقلاع */
  syncFields();
  renderProducts();
  renderSaved();
  renderDemo('perfume');
  preview.setStore(state);
  refresh();
  route();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http'))
    navigator.serviceWorker.register('sw.js').catch(() => {});
}

if (typeof module !== 'undefined' && module.exports)
  module.exports = { Lib, WILAYAS, TEMPLATES, PRESETS, defaultStore, normalizeStore, buildExportHtml };
