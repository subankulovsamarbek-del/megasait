// Товары демо-магазина. Общий файл для магазина и учебной админки.
// Простые иллюстрации вещей (без фото)
const ICON = {
  tee: c => `<svg viewBox="0 0 100 100"><path d="M34 14 12 28l8 20 12-6v44h36V42l12 6 8-20-22-14c-4 8-28 8-32 0z" fill="${c}"/></svg>`,
  hood: c => `<svg viewBox="0 0 100 100"><path d="M36 22c0-12 28-12 28 0l22 12-8 22-10-6v36H32V50l-10 6-8-22z" fill="${c}"/><path d="M40 24c4 10 16 10 20 0" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="3"/><path d="M38 66h24v10H38z" fill="rgba(0,0,0,.15)"/></svg>`,
  jacket: c => `<svg viewBox="0 0 100 100"><path d="M36 14 14 26l-6 40 14 4 6-20v36h44V50l6 20 14-4-6-40-22-12-14 10z" fill="${c}"/><path d="M50 26v60" stroke="rgba(0,0,0,.3)" stroke-width="3"/></svg>`,
  bag: c => `<svg viewBox="0 0 100 100"><path d="M34 36V26a16 16 0 0 1 32 0v10" fill="none" stroke="${c}" stroke-width="6"/><path d="M18 36h64l6 52H12z" fill="${c}"/></svg>`,
  cap: c => `<svg viewBox="0 0 100 100"><path d="M16 56c0-22 16-34 34-34s34 12 34 34z" fill="${c}"/><path d="M48 52h46c2 8-4 12-14 12H14z" fill="${c}" opacity=".8"/></svg>`,
  socks: c => `<svg viewBox="0 0 100 100"><path d="M38 10h24v44l14 14c10 10-2 26-14 18L38 66z" fill="${c}"/><path d="M38 20h24" stroke="rgba(255,255,255,.6)" stroke-width="6"/></svg>`,
};
const DEFAULT_GOODS = [
  { id: 1, cat: "top", t: "Футболка базовая", s: "Хлопок, белая", p: 890, ic: "tee", c: "#ffffff", bg: "linear-gradient(160deg,#dfe5ff,#a9b7ff)", tag: "Хит" },
  { id: 2, cat: "top", t: "Худи оверсайз", s: "Чёрный", p: 2490, ic: "hood", c: "#1b1d24", bg: "linear-gradient(160deg,#f3f4f6,#cfd3db)", tag: "Новинка" },
  { id: 3, cat: "outer", t: "Куртка ветровка", s: "Синяя", p: 4590, ic: "jacket", c: "#3d5afe", bg: "linear-gradient(160deg,#fff2e8,#ffd2b8)" },
  { id: 4, cat: "acc", t: "Сумка шопер", s: "Плотный хлопок", p: 790, ic: "bag", c: "#ff7a59", bg: "linear-gradient(160deg,#fff,#ffe0d6)" },
  { id: 5, cat: "top", t: "Футболка с принтом", s: "Зелёная", p: 1190, ic: "tee", c: "#2e9e6b", bg: "linear-gradient(160deg,#e4f7ee,#a9e0c5)" },
  { id: 6, cat: "outer", t: "Бомбер", s: "Хаки", p: 5290, ic: "jacket", c: "#7a7d4a", bg: "linear-gradient(160deg,#f2f1e6,#d8d6b8)", tag: "−20%" },
  { id: 7, cat: "acc", t: "Кепка", s: "Чёрная", p: 690, ic: "cap", c: "#1b1d24", bg: "linear-gradient(160deg,#eef0ff,#c5ccff)" },
  { id: 8, cat: "acc", t: "Носки, 3 пары", s: "Хлопок", p: 390, ic: "socks", c: "#c04cfd", bg: "linear-gradient(160deg,#f8eaff,#e2bdff)" },
];
const som = n => n.toLocaleString("ru-RU") + " сом";

// Учебная админка хранит изменения только в браузере посетителя
const STORE = "kiyim-demo-goods";
function loadGoods() {
  try {
    const list = JSON.parse(localStorage.getItem(STORE));
    if (Array.isArray(list)) return list;
  } catch (e) {}
  return DEFAULT_GOODS.map((g) => ({ ...g }));
}
function saveGoods(list) {
  try { localStorage.setItem(STORE, JSON.stringify(list)); return true; } catch (e) { return false; }
}
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const art = (g) => g.img ? `<img src="${esc(g.img)}" alt="" style="width:100%;height:100%;object-fit:cover">` : ICON[g.ic](g.c);
