/* اختبار منطق أسواق: ترميز الرابط، السلة، الهاتف، نص الطلب، والملف المستقل */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { Lib, WILAYAS, defaultStore, normalizeStore, buildExportHtml } = require('./app.js');

let failures = 0;
const check = (name, cond) => { console.log((cond ? '✓ ' : '✗ ') + name); if (!cond) failures++; };

const store = defaultStore();
store.name = 'عطور الأطلس & أولادها <تجربة>';
store.whatsapp = '0550123456';

/* ترميز/فك رابط النشر ببيانات عربية */
const code = Lib.encodeStore(store);
check('رابط النشر بلا أحرف خطرة', /^[A-Za-z0-9_-]+$/.test(code));
const back = Lib.decodeStore(code);
check('فك الترميز يرجّع الاسم العربي', back.name === store.name);
check('فك الترميز يرجّع المنتجات', back.products.length === store.products.length && back.products[0].price === 4500);

/* السلة والتوصيل */
const cart = { [store.products[0].id]: 2, [store.products[1].id]: 1 };
let t = Lib.cartTotals(store, cart, 'home');
check('المجموع الفرعي 2×4500+1800', t.subtotal === 10800);
check('توصيل مجاني فوق 8000', t.ship === 0 && t.freeShip && t.total === 10800);
t = Lib.cartTotals(store, { [store.products[1].id]: 1 }, 'office');
check('توصيل مكتب 400 تحت الحد', t.subtotal === 1800 && t.ship === 400 && t.total === 2200);
check('سلة فارغة', Lib.cartTotals(store, {}, 'home').total === 600);

/* الهاتف الجزائري */
check('هاتف صحيح 05', Lib.validDzPhone('0550 12 34 56'));
check('هاتف صحيح 07', Lib.validDzPhone('0770123456'));
check('هاتف خاطئ قصير', !Lib.validDzPhone('0550123'));
check('هاتف خاطئ بداية', !Lib.validDzPhone('0450123456'));
check('تحويل دولي', Lib.intlPhone('0550123456') === '213550123456');

/* نص الطلب */
const text = Lib.orderText(store, Lib.cartTotals(store, cart, 'home'),
  { name:'أمين', phone:'0550123456', wilaya:'16 — الجزائر', commune:'باب الزوار', address:'حي 5', notes:'', delivery:'home' }, 'ASW-TEST');
check('نص الطلب فيه المجموع والولاية', text.includes('10.800') && text.includes('باب الزوار') && text.includes('ASW-TEST'));

/* الولايات */
check('69 ولاية', WILAYAS.length === 69 && WILAYAS[15] === 'الجزائر' && WILAYAS[57] === 'المنيعة' && WILAYAS[68] === 'الأبيض سيدي الشيخ');

/* الملف المستقل */
const html = buildExportHtml(store);
check('الملف المستقل فيه اسم المتجر مهرباً', html.includes('عطور الأطلس &amp;') && !html.includes('<تجربة>'));
check('الملف المستقل بلا كسر سكريبت من البيانات', !html.includes('</script>\n<script>') && (html.match(/<script>/g) || []).length === 1);
const scriptBody = html.split('<script>')[1].split('</script>')[0];
let scriptOk = true;
try { new Function(scriptBody); } catch (e) { scriptOk = false; console.log(e.message); }
check('سكريبت الملف المستقل سليم الصياغة', scriptOk);
check('الملف المستقل فيه واتساب والولايات', html.includes('0550123456') && html.includes('المنيعة'));

/* تطبيع بيانات ناقصة من رابط قديم */
const norm = normalizeStore({ name:'متجر قديم' });
check('تطبيع متجر ناقص', norm.name === 'متجر قديم' && Array.isArray(norm.products) && norm.shipHome > 0);

/* قصة المتجر في رابط النشر والملف المستقل */
const storyStore = normalizeStore({ ...defaultStore(), headline:'لكل رائحة حكاية', story:'قصة قصيرة', highlights:['أ','ب'] });
const storyBack = Lib.decodeStore(Lib.encodeStore(storyStore));
check('العنوان والقصة في رابط النشر', storyBack.headline === 'لكل رائحة حكاية' && storyBack.highlights.length === 2);
check('القصة في الملف المستقل', buildExportHtml(storyStore).includes('لكل رائحة حكاية'));

console.log(failures ? `\n${failures} فشل` : '\nكل الاختبارات نجحت');
process.exit(failures ? 1 : 0);
