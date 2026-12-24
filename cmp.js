// المقارنة: نفس الكود بيشتغل وقت البناء وفي المتصفح
const n = x => Number(x).toLocaleString('en-US');
// المفتاح، الاسم، الوحدة، الأحسن (1 الأكبر، -1 الأصغر)، جملة الفوز، لو يهمك
export const METRICS = [
  ['price', 'السعر', 'جنيه', -1, 'أرخص بـ', 'التوفير'], ['speed', 'أقصى سرعة', 'كم/س', 1, 'أسرع بـ', 'السرعة'], ['range', 'المدى بالشحنة', 'كم', 1, 'بيمشي أكتر بـ', 'المشاوير الطويلة'],
  ['cc', 'الموتور', 'سي سي', 1, 'موتوره أكبر بـ', 'العزم'], ['watt', 'الموتور', 'وات', 1, 'موتوره أكبر بـ', 'العزم'], ['hp', 'القوة', 'حصان', 1, 'أقوى بـ', 'القوة'],
  ['kg', 'الوزن', 'كيلو', -1, 'أخف بـ', 'سهولة الركن'], ['seat', 'ارتفاع الكرسي', 'مم', -1, 'كرسيه أوطى بـ', 'كرسي قريب من الأرض'], ['tank', 'تانك البنزين', 'لتر', 1, 'تانكه أكبر بـ', 'بنزين أقل وقفات'],
];
const round = x => Math.round(x * 10) / 10;
export const rows = (a, b) => METRICS.filter(([k]) => a[k] && b[k]).map(([k, label, unit, best, win, want]) => {
  const close = Math.abs(a[k] - b[k]) / Math.max(a[k], b[k]) < .03, w = close ? 0 : (a[k] - b[k]) * best > 0 ? 1 : 2;
  return { k, label, unit, a: a[k], b: b[k], w, say: w && `${win}${n(round(Math.abs(a[k] - b[k])))} ${unit}`, want };
});
export const table = (a, b) => `<dl class="vs">${rows(a, b).map(r => { const m = Math.max(r.a, r.b); return `<div><dt>${r.label}</dt>${[[r.a, 1], [r.b, 2]].map(([v, i]) => `<dd class="${r.w === i ? 'win' : ''}" style="--w:${Math.round(v / m * 100)}%"><b>${n(v)}</b> <small>${r.unit}</small>${r.w === i ? '<span class="sr">الأحسن</span>' : ''}</dd>`).join('')}</div>`; }).join('')}</dl>`;
export const verdict = (a, b, max = 9) => `<ul class="say">${rows(a, b).filter(r => r.w).slice(0, max).map(r => `<li>لو يهمك ${r.want}: <b>${(r.w === 1 ? a : b).ar}</b>، ${r.say}.</li>`).join('')}</ul>`;
