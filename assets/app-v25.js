const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["./index-yHAhR6At.js", "./react-DSKFEfEy.js"]),
) => i.map((i) => d[i]);
import { r as f, j as e, R as Ze, c as Vs } from "./react-DSKFEfEy.js";
import { B as qs } from "./fb-core-Bl49FyLa.js";
import {
  g as Gs,
  c as Js,
  o as Ks,
  s as Zs,
  a as Ys,
  b as Qs,
  G as Xs,
} from "./fb-auth-DBYahpd0.js";
import {
  i as en,
  c as tn,
  w as Ye,
  d as ae,
  o as sn,
  a as nn,
  g as an,
} from "./fb-firestore-C-SExMMk.js";
(function () {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const r of document.querySelectorAll('link[rel="modulepreload"]')) l(r);
  new MutationObserver((r) => {
    for (const d of r)
      if (d.type === "childList")
        for (const c of d.addedNodes)
          c.tagName === "LINK" && c.rel === "modulepreload" && l(c);
  }).observe(document, { childList: !0, subtree: !0 });
  function a(r) {
    const d = {};
    return (
      r.integrity && (d.integrity = r.integrity),
      r.referrerPolicy && (d.referrerPolicy = r.referrerPolicy),
      r.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : r.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function l(r) {
    if (r.ep) return;
    r.ep = !0;
    const d = a(r);
    fetch(r.href, d);
  }
})();
const ht = "" + new URL("hospital-Cz2hqOkm.jpg", import.meta.url).href,
  Qe = "" + new URL("logo-ZNiGj74b.png", import.meta.url).href;
function qe(s, i) {
  const [a, l] = f.useState(i),
    [r, d] = f.useState({ ready: !1, message: "" });
  return (
    f.useEffect(() => {
      try {
        const n = window.localStorage.getItem(s);
        (n != null && l(JSON.parse(n)), d({ ready: !0, message: "" }));
      } catch {
        d({
          ready: !0,
          message: "Not saved. Changes last only while this page is open.",
        });
      }
    }, [s]),
    [
      a,
      (n) => {
        l(n);
        try {
          (window.localStorage.setItem(s, JSON.stringify(n)),
            d((b) => ({ ...b, message: "" })));
        } catch {
          d((b) => ({
            ...b,
            message: "Not saved. Storage is full or blocked on this device.",
          }));
        }
      },
      r,
    ]
  );
}
const gs = [
    { id: "d1", name: "د.مصطفي الهلباوي", day: "السبت" },
    { id: "d2", name: "د.محمد الملطاوي", day: "الأحد" },
    { id: "d3", name: "د. محمد عباسي", day: "الاثنين" },
    { id: "d4", name: "د.رضا عجلان", day: "الثلاثاء" },
    { id: "d5", name: "د. احمد كمال", day: "الأربعاء" },
    { id: "d6", name: "د.طلعت زكريا", day: "الخميس" },
    { id: "d7", name: "د.محمد الحو", day: "الجمعة" },
    { id: "d8", name: "د.احمد هلال" },
    { id: "d9", name: "د.سيد عمار" },
    { id: "d10", name: "د. حسام بسيوني" },
    { id: "d11", name: "د.احمد ادريس" },
    { id: "d12", name: "د.محمود استشاري الصدر" },
  ],
  on = (s) =>
    (s || "")
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^د\.?\s*/, ""),
  we = (s) => (on(s) === "اشرف شحته" ? "د.اشرف شحاته" : s),
  Ge = (s) => !!s && we(s) !== s,
  rn = {
    VITE_FB_API_KEY: "AIzaSyAb68KhHL0AaAPY4fGfoqEsBQtH8gg9lHI",
    VITE_FB_APP_ID: "1:996959193080:web:c274a25f1599c63db8f80d",
    VITE_FB_AUTH_DOMAIN: "endoscopy-booking-b0297.firebaseapp.com",
    VITE_FB_PROJECT_ID: "endoscopy-booking-b0297",
  },
  ve = rn,
  xs = ve.VITE_USE_EMULATOR === "1",
  ks = (ve.VITE_ADMIN_EMAIL || "mohamedtaha21292@gmail.com").toLowerCase();
let F = null,
  se = null;
{
  const s = qs({
    apiKey: ve.VITE_FB_API_KEY,
    authDomain: ve.VITE_FB_AUTH_DOMAIN,
    projectId: ve.VITE_FB_PROJECT_ID,
    appId: ve.VITE_FB_APP_ID,
  });
  ((se = Gs(s)),
    (F = en(s, {})),
    xs &&
      (Js(se, "http://127.0.0.1:9199", { disableWarnings: !0 }),
      tn(F, "127.0.0.1", 8186)));
}
function ln() {
  const [s, i] = f.useState({ access: "loading", email: "", error: "" });
  return (
    f.useEffect(() => {
      if (!(!se || !F))
        return Ks(se, async (a) => {
          if (!a || !a.email) {
            i({ access: "signed-out", email: "", error: "" });
            return;
          }
          const l = a.email.toLowerCase();
          if (!a.emailVerified) {
            i({ access: "denied", email: l, error: "البريد غير مؤكد" });
            return;
          }
          if (l === ks) {
            i({ access: "admin", email: l, error: "" });
            return;
          }
          try {
            const r = await an(ae(F, "allowed", l));
            i({
              access: r.exists() ? "member" : "denied",
              email: l,
              error: "",
            });
          } catch {
            i({ access: "denied", email: l, error: "" });
          }
        });
    }, []),
    {
      ...s,
      signInGoogle: () => {
        se &&
          Qs(se, new Xs()).catch((a) =>
            i((l) => ({
              ...l,
              error: "فشل الدخول: " + ((a == null ? void 0 : a.code) || ""),
            })),
          );
      },
      signInEmail: (a, l) => {
        se &&
          Ys(se, a, l).catch((r) =>
            i((d) => ({
              ...d,
              error: "فشل الدخول: " + ((r == null ? void 0 : r.code) || ""),
            })),
          );
      },
      logout: () => {
        se && Zs(se);
      },
    }
  );
}
const cn = {
    "bk-doctors.v1": { name: "doctors", kind: "array", adminOnly: !0 },
    "bk-cases.v2": { name: "bookings", kind: "array" },
    "bk-oplist.v1": { name: "oplists", kind: "record" },
    "bk-opextra.v1": { name: "opextras", kind: "record" },
    "bk-xlog.v1": { name: "bookings", kind: "xlog" },
  },
  be = (s) => JSON.parse(JSON.stringify(s ?? null)),
  os = (s, i) => S2(s) === S2(i),
  S2 = (v) =>
    JSON.stringify(v, (k, val) =>
      val && typeof val === "object" && !Array.isArray(val)
        ? Object.keys(val)
            .sort()
            .reduce((o, kk) => ((o[kk] = val[kk]), o), {})
        : val,
    );
function dn(s, i, a) {
  const l = cn[s],
    r = l.kind === "array" ? [] : {},
    [d, c] = f.useState(r),
    [n, b] = f.useState({ ready: !1, message: "" }),
    g = f.useRef(r),
    E = f.useRef(0),
    m = f.useRef(!1),
    p = a.access === "admin" || a.access === "member";
  return (
    f.useEffect(() => {
      if (!F || !p) {
        ((m.current = !1),
          (g.current = r),
          c(r),
          b({ ready: !1, message: "" }));
        return;
      }
      const N = sn(
          nn(F, l.name),
          { includeMetadataChanges: !0 },
          (C) => {
            let R;
            (l.kind === "array"
              ? (R = C.docs
                  .filter(
                    (v) =>
                      !(
                        l.name === "bookings" &&
                        (v.data().kind === "x" || v.data().kind === "y")
                      ),
                  )
                  .map((v) => {
                    const y = v.data();
                    if (l.name === "bookings") {
                      (window.__by = window.__by || {})[v.id] = [y._by, y._at];
                    }
                    return (delete y._by, delete y._at, y);
                  }))
              : l.kind === "xlog"
                ? ((R = {}),
                  C.docs.forEach((v) => {
                    const y = v.data();
                    y &&
                      (y.kind === "x" || y.kind === "y") &&
                      (R[v.id] = y);
                  }))
                : ((R = {}),
                  C.docs.forEach((v) => {
                    R[v.id] = v.data().v;
                  })),
              l.kind === "array" && R.sort((v, y) => (v._o ?? 0) - (y._o ?? 0)),
              (g.current = R),
              c(R));
            const A = C.docs.some((v) => v.metadata.hasPendingWrites);
            (window.clearTimeout(E.current),
              C.metadata.fromCache || (m.current = !0));
            const B = C.metadata.fromCache && m.current,
              x =
                "Not saved: no connection right now. Bookings made now will not reach colleagues until the connection returns.";
            (A &&
              (E.current = window.setTimeout(
                () => b((v) => ({ ...v, message: x })),
                2e3,
              )),
              b({ ready: m.current, message: B ? x : "" }));
          },
          (C) =>
            b({
              ready: !1,
              message:
                "Not saved: cannot read the shared data (" +
                ((C == null ? void 0 : C.code) || "error") +
                ").",
            }),
        ),
        k = window.setTimeout(
          () =>
            b((C) =>
              C.ready
                ? C
                : {
                    ready: !1,
                    message:
                      "Not saved: no connection to the shared data yet. Check the internet.",
                  },
            ),
          1e4,
        );
      return () => {
        (N(), window.clearTimeout(k));
      };
    }, [p, s]),
    [
      d,
      (N) => {
        if (!F || !p)
          return (
            b((x) => ({ ...x, message: "Not saved: sign in first." })),
            Promise.resolve(!1)
          );
        if (l.adminOnly && a.access !== "admin") return Promise.resolve(!1);
        const k = g.current,
          C = N,
          R = Ye(F);
        let A = 0;
        const B = { _by: a.email, _at: Date.now() };
        if (l.kind === "array") {
          const x = new Map(k.map((y) => [y.id, y])),
            v = new Set();
          (C.forEach((y, L) => {
            v.add(y.id);
            const W = x.get(y.id);
            (!W || !os(W, y) || (l.adminOnly && W._o !== L)) &&
              (R.set(ae(F, l.name, y.id), {
                ...be(y),
                ...(l.adminOnly ? { _o: L } : {}),
                ...B,
              }),
              A++);
          }),
            x.forEach((y, L) => {
              v.has(L) || (R.delete(ae(F, l.name, L)), A++);
            }));
        } else
          (Object.keys(C).forEach((x) => {
            os(k[x], C[x]) ||
              (R.set(ae(F, l.name, x), { v: be(C[x]), ...B }), A++);
          }),
            Object.keys(k).forEach((x) => {
              x in C || (R.delete(ae(F, l.name, x)), A++);
            }));
        return A
          ? R.commit().then(
              () => (
                b((x) =>
                  x.message.startsWith("Not saved") ? { ...x, message: "" } : x,
                ),
                !0
              ),
              (x) => (
                b((v) => ({
                  ...v,
                  message:
                    "Not saved: " +
                    ((x == null ? void 0 : x.code) === "permission-denied"
                      ? "you do not have permission for this change."
                      : "the change was rejected (" +
                        ((x == null ? void 0 : x.code) || "error") +
                        ")."),
                })),
                !1
              ),
            )
          : Promise.resolve(!0);
      },
      n,
    ]
  );
}
const rs = {
    b1: {
      doctorId: "d1",
      doctorName: "د.مصطفي الهلباوي",
      patient: "محمد عبد الله",
      proc: "معده",
      time: "09:00",
      status: "confirmed",
      sex: "ذكر",
      age: "45",
      dayOffset: 0,
    },
    b2: {
      doctorId: "d2",
      doctorName: "د.محمد الملطاوي",
      patient: "فاطمة علي",
      proc: "قولون",
      time: "10:00",
      status: "confirmed",
      sex: "أنثى",
      age: "38",
      dayOffset: 0,
    },
    b3: {
      doctorId: "d3",
      doctorName: "د. محمد عباسي",
      patient: "محمود حسن",
      proc: "ERCP",
      time: "11:00",
      status: "confirmed",
      sex: "ذكر",
      age: "52",
      dayOffset: 1,
    },
  },
  ls = (s, i) => {
    const a = new Date(s + "T12:00:00Z");
    return (a.setUTCDate(a.getUTCDate() + i), a.toISOString().slice(0, 10));
  },
  mn = [
    "id",
    "doctorId",
    "doctorName",
    "patient",
    "proc",
    "day",
    "time",
    "status",
    "sex",
    "age",
  ];
function hn(s, i) {
  const a = rs[s == null ? void 0 : s.id];
  if (!a || Object.keys(s).some((r) => !mn.includes(r))) return !1;
  for (const r of [
    "doctorId",
    "doctorName",
    "patient",
    "proc",
    "time",
    "status",
    "sex",
    "age",
  ])
    if (s[r] !== a[r]) return !1;
  const l = ls(s.day, -a.dayOffset);
  return ["b1", "b2", "b3"].every((r) => {
    const d = i.find((c) => (c == null ? void 0 : c.id) === r);
    return !d || d.day === ls(l, rs[r].dayOffset);
  });
}
const Je = (s) => {
  try {
    const i = window.localStorage.getItem(s);
    return i ? JSON.parse(i) : null;
  } catch {
    return null;
  }
};
function un() {
  const s = Je("bk-cases.v2") || [],
    i = s
      .filter((l) => !hn(l, s))
      .map((l) =>
        l && l.doctorName ? { ...l, doctorName: we(l.doctorName) } : l,
      ),
    a = (l) => {
      const r = {};
      return (
        Object.keys(l || {}).forEach((d) => {
          r[d] = Array.isArray(l[d])
            ? l[d].map((c) => (c && c.name ? { ...c, name: we(c.name) } : c))
            : l[d];
        }),
        r
      );
    };
  return {
    bookings: i,
    oplists: Je("bk-oplist.v1") || {},
    opextras: a(Je("bk-opextra.v1") || {}),
    doctors: (Je("bk-doctors.v1") || []).map((l) =>
      l && l.name ? { ...l, name: we(l.name) } : l,
    ),
  };
}
function pn(s, i, a) {
  const l = new Set(i.bookings.map((m) => m.id)),
    r = s.bookings.filter((m) => m && m.id && !l.has(m.id)),
    d = Object.keys(s.oplists).filter((m) => !(m in i.oplists)),
    c = Object.keys(s.opextras).filter((m) => !(m in i.opextras)),
    n = new Set(i.doctors.map((m) => m.id)),
    b = new Set(
      i.doctors.map((m) =>
        (m.name || "")
          .replace(/[\u064B-\u0652\u0640]/g, "")
          .replace(/\s+/g, " ")
          .trim()
          .replace(/^د\.?\s*/, ""),
      ),
    ),
    g = (m) =>
      (m || "")
        .replace(/[\u064B-\u0652\u0640]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/^د\.?\s*/, ""),
    E = a
      ? s.doctors.filter((m) => m && m.id && !n.has(m.id) && !b.has(g(m.name)))
      : [];
  return {
    bookings: r,
    oplists: d,
    opextras: c,
    doctors: E,
    total: r.length + d.length + c.length + E.length,
  };
}
async function fn(s, i, a) {
  if (!F) throw new Error("not shared");
  const l = { _by: a, _at: Date.now() };
  let r = Ye(F),
    d = 0;
  const c = [],
    n = (b) => {
      (b(r), ++d >= 400 && (c.push(r.commit()), (r = Ye(F)), (d = 0)));
    };
  (s.bookings.forEach((b) =>
    n((g) => g.set(ae(F, "bookings", b.id), { ...be(b), ...l })),
  ),
    s.oplists.forEach((b) =>
      n((g) => g.set(ae(F, "oplists", b), { v: be(i.oplists[b]), ...l })),
    ),
    s.opextras.forEach((b) =>
      n((g) => g.set(ae(F, "opextras", b), { v: be(i.opextras[b]), ...l })),
    ),
    s.doctors.forEach((b, g) =>
      n((E) => E.set(ae(F, "doctors", b.id), { ...be(b), _o: 100 + g, ...l })),
    ),
    d && c.push(r.commit()),
    await Promise.all(c));
}
async function bn(s, i) {
  if (!F) return;
  const a = Ye(F);
  (s.forEach((l, r) =>
    a.set(ae(F, "doctors", l.id), {
      ...be(l),
      _o: r,
      _by: ks,
      _at: Date.now(),
    }),
  ),
    await a.commit());
}
async function bnAdd() {
  if (!F) return;
  const a = Ye(F);
  (a.set(ae(F, "doctors", "d12"), {
    ...be({ id: "d12", name: "د.محمود استشاري الصدر" }),
    _o: 11,
    _by: ks,
    _at: Date.now(),
  }),
    await a.commit());
  try {
    window.localStorage.setItem("bk-d12.v1", "1");
  } catch {}
}
const cs = "bk-shared-migrated.v1",
  ut = (s) => String(s).replace(/[0-9]/g, (i) => "٠١٢٣٤٥٦٧٨٩"[Number(i)]);
function gn({ access: s, email: i, ready: a, cloud: l }) {
  const [r, d] = f.useState(!1),
    [c, n] = f.useState("idle"),
    [b, g] = f.useState(() => {
      try {
        return window.localStorage.getItem(cs) === "1";
      } catch {
        return !1;
      }
    }),
    E = f.useMemo(() => un(), [c]),
    m = f.useMemo(() => pn(E, l, s === "admin"), [E, l, s]);
  if (
    b ||
    !a ||
    (s !== "admin" && s !== "member") ||
    (c !== "done" && m.total === 0)
  )
    return null;
  const p = async () => {
    n("busy");
    try {
      (await fn(m, E, i), window.localStorage.setItem(cs, "1"), n("done"));
    } catch {
      n("error");
    }
  };
  return e.jsx("div", {
    className: "bk-card",
    role: "status",
    children:
      c === "done"
        ? e.jsxs(e.Fragment, {
            children: [
              e.jsx("h2", {
                className: "bk-h2",
                children: "اترفع على الحجز المشترك",
              }),
              e.jsx("p", {
                className: "bk-muted",
                children: "النسخة اللي على موبايلك فضلت زي ما هي.",
              }),
              e.jsx("button", {
                type: "button",
                className: "bk-mini",
                onClick: () => g(!0),
                children: "إخفاء",
              }),
            ],
          })
        : e.jsxs(e.Fragment, {
            children: [
              e.jsx("h2", {
                className: "bk-h2",
                children: "رفع الموجود على موبايلك للحجز المشترك",
              }),
              e.jsxs("p", {
                className: "bk-muted",
                children: [
                  ut(m.bookings.length),
                  " حجز، ",
                  ut(m.oplists.length + m.opextras.length),
                  " يوم في الليسته",
                  m.doctors.length ? `، ${ut(m.doctors.length)} دكتور` : "",
                  ". اللي موجود بالفعل مش هيتكرر ولا هيتغير، والنسخة المحلية مش هتتمسح.",
                ],
              }),
              e.jsxs("label", {
                className: "bk-muted",
                style: {
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                  margin: "8px 0",
                },
                children: [
                  e.jsx("input", {
                    type: "checkbox",
                    checked: r,
                    onChange: (u) => d(u.target.checked),
                  }),
                  " أؤكد إنها حجوزات تجريبية ومفيهاش أسماء مرضى حقيقيين",
                ],
              }),
              c === "error"
                ? e.jsxs("p", {
                    className: "bk-hint",
                    children: [
                      e.jsx("strong", { children: "تنبيه حفظ:" }),
                      " Not saved: الرفع ما اتمش، جرّب تاني.",
                    ],
                  })
                : null,
              e.jsx("button", {
                type: "button",
                className: "bk-btn bk-btn-go",
                disabled: c === "busy" || !r,
                onClick: p,
                children: c === "busy" ? "بيترفع..." : "ارفع الآن",
              }),
              e.jsx("button", {
                type: "button",
                className: "bk-mini",
                onClick: () => g(!0),
                children: "ابدأ بحجز تجريبي جديد",
              }),
            ],
          }),
  });
}
const xn = [
    "الأحد",
    "الاثنين",
    "الثلاثاء",
    "الأربعاء",
    "الخميس",
    "الجمعة",
    "السبت",
  ],
  kn = (s) => xn[new Date(s + "T12:00:00").getDay()],
  bt = (s) => {
    const [i, a] = s.split(":").map(Number);
    return `${((i + 11) % 12) + 1}:${String(a).padStart(2, "0")} ${i < 12 ? "صباحًا" : i === 12 ? "ظهرًا" : "مساءً"}`;
  },
  ge = (s) => `‪${s}‬`,
  le = 1080,
  Ke = 1350;
function ne(s, i, a, l, r, d) {
  (s.beginPath(),
    s.moveTo(i + d, a),
    s.arcTo(i + l, a, i + l, a + r, d),
    s.arcTo(i + l, a + r, i, a + r, d),
    s.arcTo(i, a + r, i, a, d),
    s.arcTo(i, a, i + l, a, d),
    s.closePath());
}
function ce(s, i, a, l, r, d = "Cairo") {
  let c = l;
  for (s.font = `${a} ${c}px ${d}`; c > 20 && s.measureText(i).width > r;)
    ((c -= 2), (s.font = `${a} ${c}px ${d}`));
  return c;
}
function ds(s, i, a, l, r) {
  (s.save(),
    s.translate(i, a),
    s.scale(l, l),
    (s.lineCap = "round"),
    (s.lineJoin = "round"),
    (s.strokeStyle = `rgba(15, 90, 99, ${r})`),
    (s.lineWidth = 16),
    s.beginPath(),
    s.moveTo(0, 0),
    s.bezierCurveTo(90, 10, 120, 90, 60, 150),
    s.bezierCurveTo(0, 210, -30, 270, 40, 330),
    s.bezierCurveTo(90, 372, 130, 390, 150, 430),
    s.stroke(),
    (s.fillStyle = `rgba(15, 90, 99, ${r * 1.6})`),
    s.beginPath(),
    s.arc(152, 442, 20, 0, Math.PI * 2),
    s.fill(),
    (s.fillStyle = `rgba(255, 255, 255, ${Math.min(1, r * 4)})`),
    s.beginPath(),
    s.arc(158, 436, 6, 0, Math.PI * 2),
    s.fill(),
    (s.strokeStyle = `rgba(15, 90, 99, ${r * 1.4})`),
    (s.lineWidth = 12),
    ne(s, -46, -128, 92, 128, 34),
    s.stroke(),
    (s.fillStyle = `rgba(15, 90, 99, ${r * 1.2})`),
    s.beginPath(),
    s.arc(0, -92, 13, 0, Math.PI * 2),
    s.fill(),
    s.beginPath(),
    s.arc(0, -56, 9, 0, Math.PI * 2),
    s.fill(),
    s.restore());
}
async function jn(s) {
  try {
    await Promise.all([
      document.fonts.load("700 40px Cairo"),
      document.fonts.load("700 64px Cairo"),
      document.fonts.ready,
    ]);
  } catch {}
  const i = document.createElement("canvas");
  ((i.width = le), (i.height = Ke));
  const a = i.getContext("2d");
  if (!a) throw new Error("no canvas");
  const l = a.createLinearGradient(0, 0, le, Ke);
  (l.addColorStop(0, "#0f5a63"),
    l.addColorStop(1, "#2a8a8c"),
    (a.fillStyle = l),
    a.fillRect(0, 0, le, Ke));
  const r = 48,
    d = 48,
    c = le - 96,
    n = Ke - 96;
  (a.save(),
    ne(a, r, d, c, n, 40),
    (a.fillStyle = "#ffffff"),
    a.fill(),
    a.clip(),
    ds(a, r + 150, d + 560, 1.35, 0.08));
  const b = 210,
    g = a.createLinearGradient(r, d, r + c, d + b);
  (g.addColorStop(0, "#0c4a52"),
    g.addColorStop(1, "#187782"),
    (a.fillStyle = g),
    a.fillRect(r, d, c, b),
    ds(a, r + 120, d + 168, 0.42, 0.2));
  const E = await fetch(Qe),
    m = await createImageBitmap(await E.blob()),
    p = 150,
    u = Math.round(m.width * (p / m.height));
  (ne(a, r + c - u - 42, d + (b - p) / 2, u, p, 28),
    (a.fillStyle = "#ffffff"),
    a.fill(),
    a.drawImage(m, r + c - u - 42, d + (b - p) / 2, u, p),
    (a.textAlign = "right"),
    (a.direction = "rtl"),
    (a.fillStyle = "#ffffff"),
    ce(a, "مستشفى العربي", 700, 64, c - u - 180),
    a.fillText("مستشفى العربي", r + c - u - 84, d + 84),
    (a.fillStyle = "#bfe3e3"),
    ce(a, "Endoscopy Unit · قسم المناظير", 700, 36, c - u - 180, "Cairo"),
    a.fillText("Endoscopy Unit · قسم المناظير", r + c - u - 84, d + 140));
  const N = !!(s.count && !s.patient),
    k = N ? "موعد الإجراء" : "موعد الإجراء";
  ((a.textAlign = "center"), (a.direction = "rtl"));
  const C = ce(a, k, 700, 52, c - 240);
  a.font = `700 ${C}px Cairo`;
  const A = a.measureText(k).width + 96,
    B = 116,
    x = le / 2 - A / 2,
    v = d + b + 40;
  (ne(a, x, v, A, B, 36),
    (a.fillStyle = "#eef6f6"),
    a.fill(),
    (a.lineWidth = 3.5),
    (a.strokeStyle = "#2a8a8c"),
    a.stroke(),
    (a.fillStyle = "#0f4a52"),
    a.fillText(k, le / 2, v + 66),
    ne(a, le / 2 - 70, v + B - 26, 140, 7, 3.5),
    (a.fillStyle = "#d9b23a"),
    a.fill());
  const y = [
      "اليوم",
      `${kn(s.day)} ${ge(`${s.day.slice(8)}/${s.day.slice(5, 7)}/${s.day.slice(0, 4)}`)}`,
    ],
    L = N
      ? [
          ["اسم الاستشاري", s.doctorName],
          ...(s.parts
            ? [
                ...s.parts.map((J) => [
                  J.proc,
                  `${J.count} ${J.count === 1 ? "حالة" : "حالات"}`,
                ]),
                [
                  "عدد الحالات الإجمالي",
                  `${s.count} ${s.count === 1 ? "حالة" : "حالات"}`,
                ],
              ]
            : [
                [
                  "عدد الحالات",
                  `${s.count} ${s.count === 1 ? "حالة" : "حالات"}`,
                ],
                ...(s.proc ? [["تصنيف الحالات", s.proc]] : []),
              ]),
          y,
          ["الساعة", s.time ? ge(bt(s.time)) : "لم يحدد"],
        ]
      : [
          ["اسم المريض", s.patient],
          ["الإجراء", s.proc],
          ["اسم الاستشاري", s.doctorName],
          y,
          ["الساعة", ge(bt(s.time))],
        ];
  let W = d + b + 216;
  const S = r + c - 64,
    O = r + 64,
    M = Math.min(96, Math.floor(660 / L.length));
  ((a.lineWidth = 2),
    (a.strokeStyle = "#d3e3e3"),
    a.setLineDash([8, 8]),
    L.forEach(([J, q], ue) => {
      ((a.textAlign = "right"),
        (a.direction = "rtl"),
        (a.fillStyle = "#7c9496"),
        (a.font = "700 34px Cairo"),
        a.fillText(J, S, W + 42),
        (a.textAlign = "left"),
        (a.direction = "rtl"),
        (a.fillStyle = "#0f4a52"),
        ce(a, q, 700, 44, S - O - 260),
        a.fillText(q, O, W + 42),
        ue < L.length - 1 &&
          (a.beginPath(),
          a.moveTo(O, W + M - 14),
          a.lineTo(S, W + M - 14),
          a.stroke()),
        (W += M));
    }),
    a.setLineDash([]));
  const H = 150,
    Q = d + n - H,
    $ = a.createLinearGradient(r, Q, r + c, Q + H);
  return (
    $.addColorStop(0, "#0c4a52"),
    $.addColorStop(1, "#187782"),
    (a.fillStyle = $),
    a.fillRect(r, Q, c, H),
    (a.textAlign = "center"),
    (a.direction = "ltr"),
    (a.fillStyle = "#ffe58a"),
    (a.font = "700 44px Cairo"),
    a.fillText("H.N.Endoscopy", le / 2, Q + 62),
    (a.fillStyle = "#ffffff"),
    (a.font = "700 40px Cairo"),
    a.fillText("MR.Mohamed Taha", le / 2, Q + 116),
    a.restore(),
    i.toDataURL("image/png")
  );
}
async function ms(s) {
  try {
    await Promise.all([
      document.fonts.load("700 40px Cairo"),
      document.fonts.load("700 64px Cairo"),
      document.fonts.ready,
    ]);
  } catch {}
  const i = 1080,
    a = s.groups.length > 1,
    l = 96,
    r =
      484 +
      s.groups.reduce(
        (M, H) => M + 150 + Math.max(1, H.parts.length) * l + 24 + 48,
        0,
      ) +
      116 +
      210 +
      20,
    d = Math.max(1620, r),
    c = document.createElement("canvas");
  ((c.width = i), (c.height = d));
  const n = c.getContext("2d");
  if (!n) throw new Error("no canvas");
  const b = n.createLinearGradient(0, 0, i, d);
  (b.addColorStop(0, "#0f5a63"),
    b.addColorStop(1, "#2a8a8c"),
    (n.fillStyle = b),
    n.fillRect(0, 0, i, d),
    n.save(),
    n.translate(-40, d - 700),
    n.scale(1.3, 1.3),
    (n.lineCap = "round"),
    (n.lineJoin = "round"),
    (n.strokeStyle = "rgba(255, 255, 255, 0.07)"),
    (n.lineWidth = 16),
    n.beginPath(),
    n.moveTo(0, 0),
    n.bezierCurveTo(90, 10, 120, 90, 60, 150),
    n.bezierCurveTo(0, 210, -30, 270, 40, 330),
    n.bezierCurveTo(90, 372, 130, 390, 150, 430),
    n.stroke(),
    (n.fillStyle = "rgba(255, 255, 255, 0.12)"),
    n.beginPath(),
    n.arc(152, 442, 20, 0, Math.PI * 2),
    n.fill(),
    (n.strokeStyle = "rgba(255, 255, 255, 0.10)"),
    (n.lineWidth = 12),
    ne(n, -46, -128, 92, 128, 34),
    n.stroke(),
    n.restore());
  const g = 64,
    E = await fetch(Qe),
    m = await createImageBitmap(await E.blob()),
    p = 132,
    u = Math.round(m.width * (p / m.height));
  (ne(n, g, 64, u, p, 24),
    (n.fillStyle = "#ffffff"),
    n.fill(),
    n.drawImage(m, g, 64, u, p),
    (n.textAlign = "right"),
    (n.direction = "rtl"),
    (n.fillStyle = "#ffffff"),
    ce(n, "مستشفى العربي", 700, 60, i - u - 340),
    n.fillText("مستشفى العربي", i - g, 122),
    (n.fillStyle = "#bfe3e3"),
    ce(n, "Endoscopy Unit · قسم المناظير", 700, 34, i - u - 340),
    n.fillText("Endoscopy Unit · قسم المناظير", i - g, 172));
  const N = `ليسته المناظير يوم ${s.day}`,
    k = `الموافق ${ge(`${s.date.slice(8)}/${s.date.slice(5, 7)}/${s.date.slice(0, 4)}`)}`,
    C = 252,
    R = 168,
    A = n.createLinearGradient(0, C, i, C + R);
  (A.addColorStop(0, "#e7c34a"),
    A.addColorStop(1, "#c9a227"),
    (n.fillStyle = A),
    n.fillRect(0, C, i, R),
    (n.textAlign = "center"),
    (n.direction = "rtl"),
    (n.fillStyle = "#0f4a52"));
  const B = ce(n, N, 700, 66, i - 200);
  ((n.font = `700 ${B}px Cairo`),
    n.fillText(N, i / 2, C + 84),
    (n.fillStyle = "#0c4a52"),
    (n.font = "700 40px Cairo"),
    n.fillText(k, i / 2, C + 138));
  const x = 72,
    v = i - 144;
  let y = C + R + 64;
  const L = d - 210,
    W = 116,
    S = Math.floor(
      (L - 56 - W - 56 - y - s.groups.reduce((M, H) => M + 150 + 24 + 48, 0)) /
        Math.max(
          1,
          s.groups.reduce((M, H) => M + Math.max(1, H.parts.length), 0),
        ),
    ),
    O = Math.max(60, Math.min(104, S));
  return (
    s.total === 0 &&
      (ne(n, x, y, v, 230, 30),
      (n.fillStyle = "#ffffff"),
      n.fill(),
      (n.textAlign = "center"),
      (n.direction = "rtl"),
      (n.fillStyle = "#2a8a8c"),
      (n.font = "700 32px Cairo"),
      n.fillText("استشاري اليوم", i / 2, y + 78),
      (n.fillStyle = "#0f4a52"),
      (n.font = "700 62px Cairo"),
      n.fillText("لا يوجد حالات", i / 2, y + 168),
      (y += 278)),
    (s.total === 0 ? [] : s.groups).forEach((M, H) => {
      const Q = 150 + Math.max(1, M.parts.length) * O + 24;
      (ne(n, x, y, v, Q, 30),
        (n.fillStyle = "#ffffff"),
        n.fill(),
        (n.fillStyle = H === 0 ? "#2a8a8c" : "#c9a227"),
        (n.textAlign = "right"),
        (n.direction = "rtl"),
        (n.fillStyle = H === 0 ? "#2a8a8c" : "#b8921a"),
        (n.font = "700 32px Cairo"),
        n.fillText("استشاري اليوم", x + v - 40, y + 58),
        M.time &&
          ((n.textAlign = "left"),
          (n.direction = "rtl"),
          (n.font = "700 32px Cairo"),
          n.fillText("الساعة " + ge(bt(M.time)), x + 40, y + 58),
          (n.textAlign = "right"),
          (n.direction = "rtl")),
        (n.fillStyle = "#0f4a52"),
        ce(n, M.doctorName || "—", 700, 54, v - 300),
        n.fillText(M.doctorName || "—", x + v - 40, y + 118),
        a &&
          ((n.textAlign = "left"),
          (n.direction = "rtl"),
          (n.fillStyle = "#187782"),
          (n.font = "700 40px Cairo"),
          n.fillText(
            ge(`${M.total} ${M.total === 1 ? "حالة" : "حالات"}`),
            x + 40,
            y + 100,
          )),
        (n.strokeStyle = H === 0 ? "#2a8a8c" : "#c9a227"),
        (n.lineWidth = 3),
        n.setLineDash([]),
        n.beginPath(),
        n.moveTo(x + 40, y + 148),
        n.lineTo(x + v - 40, y + 148),
        n.stroke());
      let $ = y + 150;
      (M.parts.length ||
        ((n.textAlign = "right"),
        (n.direction = "rtl"),
        (n.fillStyle = "#7c9496"),
        (n.font = "700 40px Cairo"),
        n.fillText("لا يوجد حالات", x + v - 40, $ + O / 2 + 14)),
        M.parts.forEach((J, q) => {
          ((n.textAlign = "right"),
            (n.direction = "rtl"),
            (n.fillStyle = "#0f4a52"),
            ce(n, J.proc, 700, 46, v - 280),
            n.fillText(J.proc, x + v - 40, $ + O / 2 + 16),
            (n.fillStyle = "#187782"),
            n.beginPath(),
            n.arc(x + 78, $ + O / 2, Math.min(42, O / 2 - 8), 0, Math.PI * 2),
            n.fill(),
            (n.fillStyle = "#ffffff"),
            (n.textAlign = "center"),
            (n.direction = "ltr"),
            (n.font = "700 46px Cairo"),
            n.fillText(String(J.count), x + 78, $ + O / 2 + 17),
            q < M.parts.length - 1 &&
              ((n.strokeStyle = "#d3e3e3"),
              (n.lineWidth = 2),
              n.setLineDash([8, 8]),
              n.beginPath(),
              n.moveTo(x + 40, $ + O),
              n.lineTo(x + v - 40, $ + O),
              n.stroke(),
              n.setLineDash([])),
            ($ += O));
        }),
        (y += Q + 48));
    }),
    ne(n, x, y, v, W, 28),
    (n.fillStyle = "#0c4a52"),
    n.fill(),
    (n.lineWidth = 3),
    (n.strokeStyle = "#c9a227"),
    n.stroke(),
    (n.textAlign = "right"),
    (n.direction = "rtl"),
    (n.fillStyle = "#bfe3e3"),
    (n.font = "700 38px Cairo"),
    n.fillText("إجمالي الحالات", x + v - 40, y + 70),
    (n.textAlign = "left"),
    (n.direction = "rtl"),
    (n.fillStyle = "#e7c34a"),
    (n.font = "700 52px Cairo"),
    n.fillText(
      ge(`${s.total} ${s.total === 1 ? "حالة" : "حالات"}`),
      x + 40,
      y + 74,
    ),
    (n.textAlign = "center"),
    (n.direction = "ltr"),
    (n.fillStyle = "#e7c34a"),
    (n.font = "700 42px Cairo"),
    n.fillText("H.N.Endoscopy", i / 2, d - 128),
    (n.fillStyle = "#ffffff"),
    (n.font = "700 38px Cairo"),
    n.fillText("MR.Mohamed Taha", i / 2, d - 74),
    c.toDataURL("image/png")
  );
}
async function bkCombCard(day, list) {
  try {
    await Promise.all([
      document.fonts.load("700 40px Cairo"),
      document.fonts.load("700 64px Cairo"),
      document.fonts.ready,
    ]);
  } catch {}
  const W = 1080;
  const groups = [];
  list.forEach((b) => {
    const dn = b.doctorName || "—";
    let g = groups.find((x) => x.name === dn);
    if (!g) {
      g = { name: dn, total: 0, rows: [] };
      groups.push(g);
    }
    const isCount = !!(b.count && !b.patient);
    const cnt = b.count || 1;
    if (isCount) {
      if (b.parts && b.parts.length) {
        b.parts.forEach((p) =>
          g.rows.push([
            p.proc,
            `${p.count} ${p.count === 1 ? "حالة" : "حالات"}`,
          ]),
        );
      } else if (b.proc) {
        g.rows.push(["الإجراء", b.proc]);
      }
    } else {
      g.rows.push(["اسم المريض", b.patient || "—"]);
      g.rows.push(["الإجراء", b.proc || "—"]);
    }
    g.rows.push(["الساعة", b.time ? ge(bt(b.time)) : "لم يحدد"]);
    g.total += cnt;
  });
  const total = groups.reduce((acc, g) => acc + g.total, 0);
  const M = 48,
    cw = W - 96;
  const hh = 210;
  const pillY = M + hh + 40,
    pillH = 116;
  const line1Y = pillY + pillH + 56,
    line2Y = line1Y + 46;
  const rowH = 92,
    padY = 26,
    gapY = 22;
  const blockH = (g) => padY * 2 + (g.rows.length + 2) * rowH;
  let y = line2Y + 44;
  const blockTop = [];
  groups.forEach((g) => {
    blockTop.push(y);
    y += blockH(g) + gapY;
  });
  const sumY = y + 6;
  const H = sumY + rowH + 72 + 150 + 48;
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const a = cv.getContext("2d");
  if (!a) throw new Error("no canvas");
  const bg = a.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0f5a63");
  bg.addColorStop(1, "#2a8a8c");
  a.fillStyle = bg;
  a.fillRect(0, 0, W, H);
  const chh = H - 96;
  a.save();
  ne(a, M, M, cw, chh, 40);
  a.fillStyle = "#ffffff";
  a.fill();
  a.clip();
  ds(a, M + 140, H - 620, 1.15, 0.07);
  const hg = a.createLinearGradient(M, M, M + cw, M + hh);
  hg.addColorStop(0, "#0c4a52");
  hg.addColorStop(1, "#187782");
  a.fillStyle = hg;
  a.fillRect(M, M, cw, hh);
  ds(a, M + 120, M + 160, 0.42, 0.2);
  const logo = await createImageBitmap(await (await fetch(Qe)).blob());
  const lh = 150,
    lw = Math.round(logo.width * (lh / logo.height));
  ne(a, M + cw - lw - 42, M + (hh - lh) / 2, lw, lh, 28);
  a.fillStyle = "#ffffff";
  a.fill();
  a.drawImage(logo, M + cw - lw - 42, M + (hh - lh) / 2, lw, lh);
  a.textAlign = "right";
  a.direction = "rtl";
  a.fillStyle = "#ffffff";
  a.font = `700 ${ce(a, "مستشفى العربي", 700, 64, cw - lw - 180)}px Cairo`;
  a.fillText("مستشفى العربي", M + cw - lw - 84, M + 84);
  a.fillStyle = "#bfe3e3";
  a.font = `700 ${ce(a, "Endoscopy Unit · قسم المناظير", 700, 36, cw - lw - 180)}px Cairo`;
  a.fillText("Endoscopy Unit · قسم المناظير", M + cw - lw - 84, M + 140);
  const ttl = "موعد الإجراء";
  a.textAlign = "center";
  a.direction = "rtl";
  a.font = `700 ${ce(a, ttl, 700, 52, cw - 240)}px Cairo`;
  const tw = a.measureText(ttl).width + 96,
    tx = W / 2 - tw / 2;
  ne(a, tx, pillY, tw, pillH, 36);
  a.fillStyle = "#eef6f6";
  a.fill();
  a.lineWidth = 3.5;
  a.strokeStyle = "#2a8a8c";
  a.stroke();
  a.fillStyle = "#0f4a52";
  a.fillText(ttl, W / 2, pillY + 66);
  ne(a, W / 2 - 70, pillY + pillH - 26, 140, 7, 3.5);
  a.fillStyle = "#d9b23a";
  a.fill();
  a.fillStyle = "#7c9496";
  a.font = "700 36px Cairo";
  a.fillText(
    `${kn(day)} ${ge(`${day.slice(8)}/${day.slice(5, 7)}/${day.slice(0, 4)}`)}`,
    W / 2,
    line1Y,
  );
  a.font = "700 32px Cairo";
  a.fillText(ge(`عدد الاستشاريين: ${groups.length}`), W / 2, line2Y);
  const bx = M + 40,
    bw = cw - 80;
  groups.forEach((g, gi) => {
    const top = blockTop[gi];
    const h = blockH(g);
    ne(a, bx, top, bw, h, 28);
    a.fillStyle = "#f4fafa";
    a.fill();
    a.lineWidth = 2;
    a.strokeStyle = "#d3e3e3";
    a.stroke();
    const S = bx + bw - 36,
      O = bx + 36;
    const rows = [
      ["اسم الاستشاري", g.name],
      [
        "عدد الحالات الإجمالي",
        `${g.total} ${g.total === 1 ? "حالة" : "حالات"}`,
      ],
      ...g.rows,
    ];
    a.lineWidth = 2;
    a.strokeStyle = "#d3e3e3";
    rows.forEach(([label, value], i) => {
      const ry = top + padY + i * rowH;
      a.textAlign = "right";
      a.direction = "rtl";
      a.fillStyle = "#7c9496";
      a.font = "700 34px Cairo";
      a.fillText(label, S, ry + 56);
      a.textAlign = "left";
      a.direction = "rtl";
      a.fillStyle = "#0f4a52";
      a.font = `700 ${ce(a, value, 700, 44, S - O - 260)}px Cairo`;
      a.fillText(value, O, ry + 56);
      if (i < rows.length - 1) {
        a.setLineDash([8, 8]);
        a.beginPath();
        a.moveTo(O, ry + rowH - 12);
        a.lineTo(S, ry + rowH - 12);
        a.stroke();
        a.setLineDash([]);
      }
    });
  });
  const S = bx + bw - 36,
    O = bx + 36;
  a.textAlign = "right";
  a.direction = "rtl";
  a.fillStyle = "#7c9496";
  a.font = "700 34px Cairo";
  a.fillText("إجمالي الحالات", S, sumY + 56);
  a.textAlign = "left";
  a.direction = "rtl";
  a.fillStyle = "#0f4a52";
  a.font = "700 44px Cairo";
  a.fillText(ge(`${total} ${total === 1 ? "حالة" : "حالات"}`), O, sumY + 56);
  const fb = H - 48 - 150;
  const fg = a.createLinearGradient(M, fb, M + cw, fb + 150);
  fg.addColorStop(0, "#0c4a52");
  fg.addColorStop(1, "#187782");
  a.fillStyle = fg;
  a.fillRect(M, fb, cw, 150);
  a.textAlign = "center";
  a.direction = "ltr";
  a.fillStyle = "#ffe58a";
  a.font = "700 44px Cairo";
  a.fillText("H.N.Endoscopy", W / 2, fb + 62);
  a.fillStyle = "#ffffff";
  a.font = "700 40px Cairo";
  a.fillText("MR.Mohamed Taha", W / 2, fb + 116);
  a.restore();
  return cv.toDataURL("image/png");
}
const yn = "modulepreload",
  Nn = function (s, i) {
    return new URL(s, i).href;
  },
  hs = {},
  vn = function (i, a, l) {
    let r = Promise.resolve();
    if (a && a.length > 0) {
      const c = document.getElementsByTagName("link"),
        n = document.querySelector("meta[property=csp-nonce]"),
        b =
          (n == null ? void 0 : n.nonce) ||
          (n == null ? void 0 : n.getAttribute("nonce"));
      r = Promise.allSettled(
        a.map((g) => {
          if (((g = Nn(g, l)), g in hs)) return;
          hs[g] = !0;
          const E = g.endsWith(".css"),
            m = E ? '[rel="stylesheet"]' : "";
          if (!!l)
            for (let N = c.length - 1; N >= 0; N--) {
              const k = c[N];
              if (k.href === g && (!E || k.rel === "stylesheet")) return;
            }
          else if (document.querySelector(`link[href="${g}"]${m}`)) return;
          const u = document.createElement("link");
          if (
            ((u.rel = E ? "stylesheet" : yn),
            E || (u.as = "script"),
            (u.crossOrigin = ""),
            (u.href = g),
            b && u.setAttribute("nonce", b),
            document.head.appendChild(u),
            E)
          )
            return new Promise((N, k) => {
              (u.addEventListener("load", N),
                u.addEventListener("error", () =>
                  k(new Error(`Unable to preload CSS for ${g}`)),
                ));
            });
        }),
      );
    }
    function d(c) {
      const n = new Event("vite:preloadError", { cancelable: !0 });
      if (((n.payload = c), window.dispatchEvent(n), !n.defaultPrevented))
        throw c;
    }
    return r.then((c) => {
      for (const n of c || []) n.status === "rejected" && d(n.reason);
      return i().catch(d);
    });
  },
  wn = "٠١٢٣٤٥٦٧٨٩",
  Se = (s) =>
    s
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[٠-٩]/g, (i) => String(wn.indexOf(i)))
      .toLowerCase(),
  Xe = (s, i) => {
    const a = s.length,
      l = i.length;
    if (!a) return l;
    if (!l) return a;
    let r = Array.from({ length: l + 1 }, (d, c) => c);
    for (let d = 1; d <= a; d++) {
      const c = [d];
      for (let n = 1; n <= l; n++)
        c[n] = Math.min(
          r[n] + 1,
          c[n - 1] + 1,
          r[n - 1] + (s[d - 1] === i[n - 1] ? 0 : 1),
        );
      r = c;
    }
    return r[l];
  },
  $e = (s, i) =>
    s === i ||
    (Math.min(s.length, i.length) >= 4 &&
      Xe(s, i) <= (Math.max(s.length, i.length) >= 7 ? 2 : 1)),
  xe = (s) =>
    Se(s)
      .replace(/(\d)([a-z])/g, "$1 $2")
      .replace(/([a-z])(\d)/g, "$1 $2")
      .split(/[^\u0621-\u064Aa-z0-9]+/)
      .filter(Boolean),
  pt = (s, i) => s.some((a) => $e(a.replace(/^(و|ب|ال)/, ""), i) || $e(a, i)),
  js = (s) => /^(egd|edg|eqd|ecd|e9d|gastro\w*|endo)$/.test(s),
  ys = (s) => /^col/.test(s) || (s.length >= 7 && Xe(s, "colonoscopy") <= 3),
  Ns = (s) =>
    s === "ercp" ||
    (s.length >= 4 && s.length <= 5 && /^[ec][rn][cdo][pbq]$/.test(s));
function Ae(s) {
  const i = Se(s),
    a = xe(s),
    l = i.replace(/\b([a-z])\s+(?=[a-z]\b)/g, "$1"),
    r = xe(l);
  if (/ercp|ارسيبي|ار سي بي/.test(l) || r.some(Ns)) return "ERCP";
  const d = pt(a, "معده") || r.some(js),
    c = pt(a, "قولون") || pt(a, "كولون") || r.some(ys);
  return d && c ? "معده و قولون" : d ? "معده" : c ? "قولون" : null;
}
const Sn = [
    "معده",
    "قولون",
    "كولون",
    "و",
    "ercp",
    "egd",
    "colonoscopy",
    "منظار",
    "علوي",
    "سفلي",
    "حاله",
    "حالات",
    "حالة",
    "x",
  ],
  Cn = (s) => xe(s).every((i) => /^\d+$/.test(i) || Sn.some((a) => $e(i, a))),
  En = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z ]/g, " ")
      .split(/\s+/)
      .filter((i) => i.length >= 3)
      .join(" ");
function us(s) {
  const i = Ae(s);
  if (!i) return null;
  const a = s
    .replace(/[^A-Za-z' -]/g, " ")
    .split(/\s+/)
    .map((l) => l.replace(/^[-']+|[-']+$/g, ""))
    .filter((l) => l.length >= 3)
    .filter((l) => {
      const r = l.toLowerCase();
      return !(
        js(r) ||
        ys(r) ||
        Ns(r) ||
        ["and", "strt", "team", "surgery", "procedures"].includes(r)
      );
    });
  return a.length < 2
    ? null
    : { proc: i, key: En(a.join(" ")), label: a.join(" ") };
}
const Tn = {
  "hassan abdelaziz elhaw mohammed": "د.محمد الحو",
  "shehata ashraf": "د.اشرف شحاته",
};
function Mn(s, i, a = {}) {
  const l = s
      .split(
        `
`,
      )
      .some((m) => us(m.trim())),
    r = (m) => {
      const p = xe(m).filter((u) => u !== "د" && u !== "دكتور");
      return p[p.length - 1] || "";
    },
    d = i.map((m) => ({ name: m.name, last: r(m.name) })).filter((m) => m.last),
    c = [];
  let n = null;
  const b = new Map(),
    g = (m, p) => {
      let u = c.find((N) => N.name === m);
      return (
        u || ((u = { name: m, known: p, parts: [], amb: [] }), c.push(u)),
        u
      );
    },
    E = (m) => {
      let p = c.find(
        (u) =>
          u.key &&
          (u.key === m.key ||
            (Math.min(u.key.length, m.key.length) >= 10 &&
              Xe(u.key, m.key) <= 3)),
      );
      if (!p) {
        const u = Object.keys(a).find(
            (k) =>
              k === m.key ||
              (Math.min(k.length, m.key.length) >= 10 && Xe(k, m.key) <= 3),
          ),
          N = u ? i.find((k) => k.name === a[u]) : void 0;
        ((p = {
          name: N ? N.name : m.label,
          known: !!N,
          parts: [],
          amb: [],
          key: m.key,
        }),
          c.push(p));
      }
      return p;
    };
  for (const m of s.split(`
`)) {
    const p = m.trim();
    if (p.length < 2) continue;
    const u = us(p);
    if (u) {
      const S = E(u),
        O = S.parts.find((M) => M.proc === u.proc);
      O ? O.count++ : S.parts.push({ proc: u.proc, count: 1 });
      continue;
    }
    if (l && Ae(p)) {
      let S = c.find((H) => H.unassigned);
      S ||
        ((S = {
          name: "غير محدد (سطر من غير اسم جراح)",
          known: !1,
          parts: [],
          amb: [],
          unassigned: !0,
        }),
        c.push(S));
      const O = Ae(p),
        M = S.parts.find((H) => H.proc === O);
      M ? M.count++ : S.parts.push({ proc: O, count: 1 });
      continue;
    }
    const N = xe(p),
      k = Ae(p),
      C = d.find((S) => N.some((O) => $e(O, S.last))),
      R =
        /^\s*(د\s*[.\/\\:،-]|د\s|دكتور|استشاري|dr\b)/i.test(Se(p)) ||
        N.includes("استشاري") ||
        N.includes("دكتور");
    if (C && (N.length <= 6 || R) && !(k && N.length > 6)) {
      n = g(C.name, !0);
      continue;
    }
    if (!k && R && N.length <= 6) {
      const S = p
        .replace(
          /^[\s.,:;\-_*#]*(استشاري)?[\s.,:;\-_]*(دكتور|د\s*[.\/\\:،-]?)?[\s.:\/\\-]*/,
          "",
        )
        .replace(/[^\u0600-\u06FFa-zA-Z .]/g, "")
        .trim();
      S.length >= 3 && (n = g(S.startsWith("د") ? S : "د. " + S, !1));
      continue;
    }
    if (!k) continue;
    const A = n || g("", !0);
    let B = 1,
      x = !1;
    const v = Se(p).replace(/(\d)([a-z])/g, "$1 $2"),
      y = v.match(/^\s*(\d{1,2})\s*([x×:\-]?)\s*(.*)$/),
      L = v.match(/(?:^|\s)(\d{1,2})\s*(حاله|حالات|cases?|case)?\s*$/);
    if (y) {
      const S = Number(y[1]),
        O = b.get(A) ?? 0,
        M = y[2] === "x" || y[2] === "×";
      (Cn(y[3])
        ? M || S !== O + 1
          ? (B = Math.max(1, S))
          : S >= 2 && ((x = !0), A.amb.push({ line: p, proc: k, n: S }))
        : S >= 2 && S <= 20 && /(حاله|حالات|cases?)/.test(y[3]) && (B = S),
        b.set(A, S));
    } else if (L) {
      const S = Number(L[1]);
      L[2]
        ? (B = Math.max(1, S))
        : S >= 2 &&
          S <= 20 &&
          ((x = !0), A.amb.push({ line: p, proc: k, n: S }));
    }
    if (x) continue;
    const W = A.parts.find((S) => S.proc === k);
    W ? (W.count += B) : A.parts.push({ proc: k, count: B });
  }
  return c.filter((m) => m.parts.length || m.amb.length || m.name);
}
async function In(s) {
  const i = await createImageBitmap(s),
    a = Math.min(2.5, 2200 / Math.max(i.width, i.height)),
    l = document.createElement("canvas");
  ((l.width = Math.round(i.width * a)), (l.height = Math.round(i.height * a)));
  const r = l.getContext("2d");
  return (
    (r.fillStyle = "#fff"),
    r.fillRect(0, 0, l.width, l.height),
    r.drawImage(i, 0, 0, l.width, l.height),
    l
  );
}
function Dn(s) {
  const i = s.width,
    a = s.height,
    r = s.getContext("2d").getImageData(0, 0, i, a),
    d = r.data;
  let c = new Float32Array(i * a);
  for (let u = 0; u < i * a; u++)
    c[u] = 0.299 * d[u * 4] + 0.587 * d[u * 4 + 1] + 0.114 * d[u * 4 + 2];
  const n = (u, N) => {
    const k = new Float32Array(u.length),
      C = N ? i : a,
      R = N ? a : i;
    for (let A = 0; A < R; A++)
      for (let B = 0; B < C; B++) {
        let x = 0,
          v = 0;
        for (let y = -1; y <= 1; y++) {
          const L = B + y;
          L >= 0 && L < C && ((x += u[N ? A * i + L : L * i + A]), v++);
        }
        k[N ? A * i + B : B * i + A] = x / v;
      }
    return k;
  };
  for (let u = 0; u < 3; u++) c = n(n(c, !0), !1);
  const b = new Uint32Array(256);
  for (let u = 0; u < c.length; u++)
    b[Math.max(0, Math.min(255, Math.round(c[u])))]++;
  const g = (u) => {
      let N = 0;
      for (let k = 0; k < 256; k++)
        if (((N += b[k]), N >= c.length * u)) return k;
      return 255;
    },
    E = g(0.01),
    m = Math.max(E + 1, g(0.99));
  for (let u = 0; u < c.length; u++) {
    const N = Math.max(0, Math.min(255, ((c[u] - E) * 255) / (m - E)));
    ((d[u * 4] = d[u * 4 + 1] = d[u * 4 + 2] = N), (d[u * 4 + 3] = 255));
  }
  const p = document.createElement("canvas");
  return (
    (p.width = i),
    (p.height = a),
    p.getContext("2d").putImageData(r, 0, 0),
    p
  );
}
async function An(s, i) {
  const a = await vn(
      () => import("./index-yHAhR6At.js").then((m) => m.i),
      __vite__mapDeps([0, 1]),
      import.meta.url,
    ),
    l = new URL("./ocr/", document.baseURI).href,
    r = 5;
  let d = 0;
  const c = await In(s),
    n = (m) =>
      a.createWorker(m, 1, {
        workerPath: l + "worker.min.js",
        corePath: l,
        langPath: l,
        gzip: !0,
        workerBlobURL: !1,
        logger: (p) => {
          p.status === "recognizing text" && i((d + p.progress) / r);
        },
      }),
    b = [],
    g = await n("eng");
  try {
    const m = Dn(c);
    for (const p of ["6", "4"]) {
      await g.setParameters({ tessedit_pageseg_mode: p });
      const u = await g.recognize(m);
      (b.push(String(u.data.text || "")), d++);
    }
  } finally {
    await g.terminate();
  }
  const E = await n("ara+eng");
  try {
    for (const m of ["4", "11", "3"]) {
      await E.setParameters({ tessedit_pageseg_mode: m });
      const p = await E.recognize(c);
      (b.push(String(p.data.text || "")), d++);
    }
  } finally {
    await E.terminate();
  }
  return b;
}
function Ie(s, i) {
  const a = (r) => {
      const d = xe(r).filter((c) => c !== "د" && c !== "دكتور");
      return d[d.length - 1] || "";
    },
    l = i.map((r) => a(r.name)).filter(Boolean);
  return s
    .split(
      `
`,
    )
    .map((r) => r.trim())
    .filter((r) =>
      r.length < 2 || !/[0-9٠-٩]/.test(r) || Ae(r)
        ? !1
        : !xe(r).some((c) => l.some((n) => $e(c, n))),
    );
}
function ps({ value: s, onCommit: i, multi: a, ...l }) {
  const [r, d] = f.useState(s),
    c = Ze.useRef(!1),
    n = Ze.useRef(0),
    b = Ze.useRef({ v: s, onCommit: i });
  ((b.current.onCommit = i),
    f.useEffect(() => {
      c.current || (d(s), (b.current.v = s));
    }, [s]));
  const g = () => {
    (window.clearTimeout(n.current),
      (n.current = 0),
      b.current.onCommit(b.current.v));
  };
  f.useEffect(
    () => () => {
      n.current && g();
    },
    [],
  );
  const E = (p) => {
      (d(p),
        (b.current.v = p),
        (c.current = !0),
        window.clearTimeout(n.current),
        (n.current = window.setTimeout(g, 400)));
    },
    m = {
      ...l,
      value: r,
      onChange: (p) => E(p.target.value),
      onFocus: () => {
        c.current = !0;
      },
      onBlur: () => {
        (n.current && g(), (c.current = !1), d(b.current.v));
      },
    };
  return a ? e.jsx("textarea", { ...m }) : e.jsx("input", { ...m });
}
const vs = "Africa/Cairo",
  fs = ["معده", "قولون", "معده و قولون", "ERCP"],
  ft = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
  ],
  $n = [
    "الأحد",
    "الاثنين",
    "الثلاثاء",
    "الأربعاء",
    "الخميس",
    "الجمعة",
    "السبت",
  ],
  Pn = [
    "السبت",
    "الأحد",
    "الاثنين",
    "الثلاثاء",
    "الأربعاء",
    "الخميس",
    "الجمعة",
  ],
  _n = gs,
  On = (s) =>
    /no connection/.test(s)
      ? "مفيش اتصال بالإنترنت دلوقتي. أي حجز دلوقتي مش هيوصل للزمايل لحد ما النت يرجع."
      : /sign in/.test(s)
        ? "سجّل الدخول الأول."
        : /permission/.test(s)
          ? "مفيش صلاحية للتعديل ده."
          : /cannot read/.test(s)
            ? "مش قادر أقرأ البيانات المشتركة."
            : "التعديل ما اتحفظش.",
  te = () =>
    new Intl.DateTimeFormat("en-CA", {
      timeZone: vs,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date()),
  gt = (s, i) => {
    const a = new Date(s + "T12:00:00");
    return (
      a.setDate(a.getDate() + i),
      new Intl.DateTimeFormat("en-CA", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(a)
    );
  },
  Y = (s) => $n[new Date(s + "T12:00:00").getDay()],
  Rn = (s) =>
    new Intl.DateTimeFormat("ar-EG", {
      timeZone: vs,
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(new Date(s + "T12:00:00")),
  Ne = (s) => {
    if (!s) return "";
    const [i, a] = s.split(":").map(Number);
    return `${((i + 11) % 12) + 1}:${String(a).padStart(2, "0")} ${i < 12 ? "صباحًا" : i === 12 ? "ظهرًا" : "مساءً"}`;
  },
  De = (s) => `${s.slice(8)}/${s.slice(5, 7)}`,
  bs = (s) => String(s).replace(/[0-9]/g, (i) => "٠١٢٣٤٥٦٧٨٩"[Number(i)]),
  Ln = () => {
    const s = te();
    return [
      {
        id: "b1",
        doctorId: "d1",
        doctorName: "د.مصطفي الهلباوي",
        patient: "محمد عبد الله",
        proc: "معده",
        day: s,
        time: "09:00",
        status: "confirmed",
        sex: "ذكر",
        age: "45",
      },
      {
        id: "b2",
        doctorId: "d2",
        doctorName: "د.محمد الملطاوي",
        patient: "فاطمة علي",
        proc: "قولون",
        day: s,
        time: "10:00",
        status: "confirmed",
        sex: "أنثى",
        age: "38",
      },
      {
        id: "b3",
        doctorId: "d3",
        doctorName: "د. محمد عباسي",
        patient: "محمود حسن",
        proc: "ERCP",
        day: gt(s, 1),
        time: "11:00",
        status: "confirmed",
        sex: "ذكر",
        age: "52",
      },
    ];
  },
  P = ({ d: s, size: i = 24 }) =>
    e.jsx("svg", {
      className: "bk-ico",
      width: i,
      height: i,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: e.jsx("path", { d: s }),
    }),
  _ = {
    cal: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
    doc: "M4.8 2.3A.3.3 0 1 0 5 2a.3.3 0 0 0-.2.3M6.7 3.3a1 1 0 0 0-1.4 1.4l3.2 3.2a3.5 3.5 0 0 0 4.2 4.9l4.3 4.3a2 2 0 0 0 2.8-2.8l-4.3-4.3a3.5 3.5 0 0 0-4.9-4.2L7.4 2.6M19 15l1.5 1.5M7 5l1.5 1.5",
    plus: "M12 5v14M5 12h14",
    check: "M20 6 9 17l-5-5",
    send: "m22 2-7 20-4-9-9-4zM22 2 11 13",
    scope:
      "M4.8 2.3A.3.3 0 1 0 5 2a.3.3 0 0 0-.2.3M6.7 3.3a1 1 0 0 0-1.4 1.4l3.2 3.2a3.5 3.5 0 0 0 4.2 4.9l4.3 4.3a2 2 0 0 0 2.8-2.8l-4.3-4.3a3.5 3.5 0 0 0-4.9-4.2L7.4 2.6M19 15l1.5 1.5M7 5l1.5 1.5",
    clock: "M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",
    back: "m9 18 6-6-6-6",
  };
function Bn({ onLogin: s }) {
  const [i, a] = f.useState(""),
    [l, r] = f.useState("");
  return e.jsxs("div", {
    children: [
      e.jsx("input", {
        "aria-label": "test-email",
        value: i,
        onChange: (d) => a(d.target.value),
      }),
      e.jsx("input", {
        "aria-label": "test-pass",
        type: "password",
        value: l,
        onChange: (d) => r(d.target.value),
      }),
      e.jsx("button", {
        type: "button",
        onClick: () => s(i, l),
        children: "test sign-in",
      }),
    ],
  });
}
const PLf = (K) =>
  K
    ? Array.isArray(K.procs) && K.procs.length
      ? K.procs
      : K.id === "d12"
        ? ["Bronchoscopy"]
        : K.name === "د.احمد عبدالرازق"
          ? ["TEE"]
          : fs
    : fs;
function Fn() {
  const s = f.useMemo(
      () =>
        typeof window < "u" && window.location
          ? new URLSearchParams(window.location.search).get("demo")
          : null,
      [],
    ),
    i = ln(),
    a = i.access === "admin",
    cd =
      a ||
      ["iprahimkhalilll8@gmail.com", "asmaaahmedali413@gmail.com"].includes(
        i.email,
      ),
    l = (t, o) => dn(t, o, i),
    [r, d] = f.useState("login"),
    [c, n] = f.useState(s === "cases" || s === "card" ? "cases" : "doctors"),
    [b, g] = f.useState(s === "doc" ? "d1" : null),
    [E, m] = f.useState(s === "card" ? "b2" : null),
    [p, u, N] = l("bk-doctors.v1", _n),
    [k, C, R] = l("bk-cases.v2", Ln()),
    [A, B, x] = qe("bk-cases.v1", []),
    [v, y, L] = qe("bk-mig.v1", !1),
    [W, S, O] = qe("bk-mig-doctors.v2", !1),
    [M, H, Q] = l("bk-oplist.v1", {}),
    [XG, , XQ] = l("bk-xlog.v1", {}),
    $ =
      N.ready &&
      R.ready &&
      x.ready &&
      L.ready &&
      O.ready &&
      Q.ready &&
      XQ.ready,
    J = Array.from(
      new Set(
        [
          R.message,
          N.message,
          x.message,
          L.message,
          O.message,
          Q.message,
          XQ.message,
        ].filter(Boolean),
      ),
    ).join(" ");
  (f.useEffect(() => {
    if (!(!$ || v)) {
      y(!0);
      return;
    }
  }, [$, v]),
    f.useEffect(() => {
      if (!(!$ || W)) {
        S(!0);
        return;
      }
    }, [$, W]),
    f.useEffect(() => {
      !$ ||
        i.access !== "admin" ||
        (p.some((t) => Ge(t.name)) &&
          u(p.map((t) => (Ge(t.name) ? { ...t, name: we(t.name) } : t))),
        k.some((t) => Ge(t.doctorName)) &&
          C(
            k.map((t) =>
              Ge(t.doctorName) ? { ...t, doctorName: we(t.doctorName) } : t,
            ),
          ));
    }, [$, i.access, p, k]),
    f.useEffect(() => {
      $ && i.access === "admin" && p.length === 0 && bn(gs).catch(() => {});
    }, [$, i.access, p.length]),
    f.useEffect(() => {
      let t = "1";
      try {
        t = window.localStorage.getItem("bk-d12.v1");
      } catch {}
      $ &&
        i.access === "admin" &&
        p.length > 0 &&
        !t &&
        !p.some((o) => o.id === "d12" || o.name === "د.محمود استشاري الصدر") &&
        bnAdd().catch(() => {});
    }, [$, i.access, p.length]),
    f.useEffect(() => {
      let t = "1";
      try {
        t = window.localStorage.getItem("bk-tee.v1");
      } catch {}
      if (t || !$ || i.access !== "admin" || p.length === 0) return;
      const o = p.find(
        (h) =>
          h.id !== "d10" &&
          String(h.name).replace(/\s/g, "") === "د.حسامبسيوني",
      );
      if (!o) return;
      try {
        window.localStorage.setItem("bk-tee.v1", "1");
      } catch {}
      u(p.map((h) => (h.id === o.id ? { ...h, name: "د.احمد عبدالرازق" } : h)));
    }, [$, i.access, p.length]));
  f.useEffect(() => {
    if (!$ || i.access !== "admin" || p.length === 0) return;
    let ch = !1,
      L = [...p];
    const im = L.findIndex((h) => h.id === "d12"),
      ia = L.findIndex(
        (h) => on(h.name) === "اشرف شحاته" || on(h.name) === "اشرف شحته",
      );
    if (im >= 0 && ia >= 0 && im < ia) {
      const T = L[im];
      ((L[im] = L[ia]), (L[ia] = T), (ch = !0));
    }
    ((L = L.map((h) =>
      h.procs
        ? h
        : h.id === "d12"
          ? ((ch = !0), { ...h, procs: ["Bronchoscopy"] })
          : h.name === "د.احمد عبدالرازق"
            ? ((ch = !0), { ...h, procs: ["TEE"] })
            : h,
    )),
      ch && u(L));
  }, [$, i.access, p.length]);
  const [q, ue] = f.useState(te()),
    [Pe, xt] = f.useState(""),
    [kt, ws] = f.useState("ذكر"),
    [jt, yt] = f.useState(""),
    [Nt, Ss] = f.useState(fs[0]),
    [ie, vt] = f.useState(te()),
    [et, Cs] = f.useState("09:00"),
    [ke, wt] = f.useState(""),
    [ED, SED] = f.useState(null),
    [St, Ct] = f.useState(""),
    Et = St.split(
      `
`,
    )
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => {
        const o = t.match(/^([0-9٠-٩]+)[\s:：-]*(.*)$/),
          h = o
            ? Math.min(
                99,
                Number(
                  o[1].replace(/[٠-٩]/g, (w) =>
                    String("٠١٢٣٤٥٦٧٨٩".indexOf(w)),
                  ),
                ),
              )
            : 1;
        return { proc: o && o[2] ? o[2].trim() : t, count: h };
      }),
    Ce = Et.reduce((t, o) => t + o.count, 0),
    [Tt, Mt] = f.useState(null),
    [_e, It] = f.useState(""),
    Dt = (t) => {
      let o = te();
      for (let h = 0; h < 7; h++) {
        if (Y(o) === t) return o;
        o = gt(o, 1);
      }
      return te();
    },
    [X, At] = f.useState(te()),
    ee = Y(X),
    [tt, st] = f.useState(""),
    [Ee, oe] = f.useState(null),
    [$t, je] = f.useState("");
  (f.useEffect(() => {
    if (!$) return;
    const t = dayCounts(ee);
    st(
      t.map((o) => `${o.count} ${o.proc}`).join(`
`),
    );
  }, [ee, $]),
    f.useEffect(() => {
      (oe(null), je(""));
    }, [X, tt]));
  const de = p.find((t) => t.day === ee) || null,
    Oe = (t) =>
      t
        .split(
          `
`,
        )
        .map((o) => o.trim())
        .filter(Boolean)
        .map((o) => {
          const h = o.match(/^([0-9٠-٩]+)[\s:：-]*(.*)$/),
            j = h
              ? Math.min(
                  99,
                  Number(
                    h[1].replace(/[٠-٩]/g, (D) =>
                      String("٠١٢٣٤٥٦٧٨٩".indexOf(D)),
                    ),
                  ),
                )
              : 1;
          return { proc: h && h[2] ? h[2].trim() : o, count: j };
        }),
    Re = Oe(tt),
    Pt = Re.reduce((t, o) => t + o.count, 0),
    [Le, _t] = l("bk-opextra.v1", {}),
    xLatest = (d) => {
      let best = null;
      for (const id in XG) {
        const y = XG[id];
        if (y && y.day === d && (!best || (y._at ?? 0) > (best._at ?? 0)))
          best = y;
      }
      return best;
    },
    extrasFor = (d) => {
      const y = xLatest(d);
      return y && Array.isArray(y.v) ? y.v : Le[d] || [];
    },
    yLatest = (w) => {
      let best = null;
      for (const id in XG) {
        const y = XG[id];
        if (y && y.kind === "y" && y.day === "wd-" + w && (!best || (y._at ?? 0) > (best._at ?? 0)))
          best = y;
      }
      return best;
    },
    dayCounts = (w) => {
      const y = yLatest(w);
      return y && Array.isArray(y.v) ? y.v : M[w] || [];
    },
    [ex, setEx] = f.useState({ d: X, l: Le[X] || [] }),
    exW = Ze.useRef(null),
    re = ex.d === X ? ex.l : extrasFor(X),
    Te = Ze.useRef(re);
  (f.useEffect(() => {
    Te.current = re;
  }, [re]),
    f.useEffect(() => {
      ex.d !== X && ((exW.current = null), setEx({ d: X, l: extrasFor(X) }));
    }, [X]),
    f.useEffect(() => {
      if (ex.d !== X) return;
      const t = extrasFor(X);
      if (exW.current) {
        os(t, exW.current) && (exW.current = null);
        return;
      }
      os(t, ex.l) || setEx({ d: X, l: t });
    }, [Le, XG, X]));
  const saveX = async (d, list) => {
      if (!F || !cd) return !1;
      const old = Object.keys(XG).filter((id) => XG[id] && XG[id].day === d),
        id =
          "x-" +
          d +
          "-" +
          Date.now().toString(36) +
          Math.random().toString(36).slice(2, 6);
      try {
        const b1 = Ye(F);
        (b1.set(ae(F, "bookings", id), {
          id,
          day: d,
          kind: "x",
          v: be(list),
          _by: i.email,
          _at: Date.now(),
        }),
          await b1.commit());
      } catch {
        return !1;
      }
      if (old.length) {
        try {
          const b2 = Ye(F);
          (old.forEach((o) => b2.delete(ae(F, "bookings", o))),
            await b2.commit());
        } catch {}
      }
      return !0;
    },
    saveY = async (w, list) => {
      if (!F || !cd) return !1;
      const key = "wd-" + w,
        old = Object.keys(XG).filter(
          (id) => XG[id] && XG[id].kind === "y" && XG[id].day === key,
        ),
        id =
          "y-" +
          Date.now().toString(36) +
          Math.random().toString(36).slice(2, 6);
      try {
        const b1 = Ye(F);
        (b1.set(ae(F, "bookings", id), {
          id,
          day: key,
          kind: "y",
          v: be(list),
          _by: i.email,
          _at: Date.now(),
        }),
          await b1.commit());
      } catch {
        return !1;
      }
      if (old.length) {
        try {
          const b2 = Ye(F);
          (old.forEach((o) => b2.delete(ae(F, "bookings", o))),
            await b2.commit());
        } catch {}
      }
      return !0;
    },
    ye = (t) => {
      ((Te.current = t),
        (exW.current = t),
        setEx({ d: X, l: t }),
        saveX(X, t));
    },
    migrateX = f.useEffect(() => {
      if (!$ || !cd) return;
      if (Object.keys(XG).some((id) => XG[id] && XG[id].day === X)) return;
      const legacy = Le[X];
      if (!legacy || !legacy.length) return;
      saveX(X, legacy);
    }, [$, X, Le, XG]),
    migrateY = f.useEffect(() => {
      if (!$ || !cd) return;
      if (yLatest(ee)) return;
      const legacy = M[ee];
      if (!legacy || !legacy.length) return;
      saveY(ee, legacy);
    }, [$, ee, M, XG]);
    Ot = re
      .map((t) => {
        const o = Oe(t.text || "");
        return {
          doctorName: (t.name || "").trim(),
          time: t.time || "",
          parts: o,
          total: o.reduce((h, j) => h + j.count, 0),
        };
      })
      .filter((t) => t.total > 0),
    Rt = re.some((t) => !(t.name || "").trim() && Oe(t.text || "").length > 0),
    nt = [
      ...(Pt > 0 || Ot.length > 0
        ? [{ doctorName: de ? de.name : "", parts: Re, total: Pt }]
        : []),
      ...Ot,
    ],
    pe = nt.reduce((t, o) => t + o.total, 0),
    Es = JSON.stringify(re),
    Ts = JSON.stringify(nt.map((t) => [t.doctorName, t.total, t.time || ""]));
  f.useEffect(() => {
    (oe(null), je(""));
  }, [Es, Ts, ee]);
  const [Ms, Lt] = f.useState(!1),
    [Is, Bt] = f.useState(0),
    [Ft, at] = f.useState(""),
    [V, Z] = f.useState(null),
    [Me, it] = f.useState(""),
    [zt, Ut] = f.useState(!1),
    [Wt, Ht] = f.useState(""),
    [Vt, Ds] = qe("bk-alias.v1", {}),
    qt = async (t) => {
      const o = t.target.files && t.target.files[0];
      if (((t.target.value = ""), !!o)) {
        (Lt(!0), Bt(0), at(""), Z(null), Ut(!1), Ht(""));
        try {
          const h = await An(o, Bt),
            j = (z) =>
              z.reduce(
                (me, U) =>
                  me +
                  (U.parts.reduce((he, Ve) => he + Ve.count, 0) +
                    U.amb.length) *
                    (U.unassigned ? -2 : 1),
                0,
              ),
            w = h.map((z, me) => ({
              t: z,
              i: me,
              g: Mn(z, p, { ...Tn, ...Vt }),
            })),
            D = w.filter((z) => z.i < 2 && z.g.some((me) => me.key)),
            T = D.length ? D : w.filter((z) => z.i >= 2);
          T.sort((z, me) => j(me.g) - j(z.g));
          const G = T[0].t,
            as = T[0].g;
          if ((it(G), !as.some((z) => z.parts.length || z.amb.length)))
            at(
              "ما قدرتش ألاقي تصنيفات واضحة (معده / قولون / ERCP) في الصورة. جرّب صورة أوضح ومن فوق، أو اكتب الأعداد بإيدك.",
            );
          else {
            const z = as
              .filter((U) => U.parts.length || U.amb.length)
              .map((U) => ({
                name: U.name || (de ? de.name : ""),
                known: U.known,
                text: U.parts.map((he) => `${he.count} ${he.proc}`).join(`
`),
                amb: U.amb.map((he) => ({ ...he, pick: "" })),
                skip: !1,
                ok: !1,
                aliasKey: U.key,
              }));
            Ie(G, p).length === 0 &&
            z.every((U) => U.name.trim() && Be(U.name) && U.amb.length === 0)
              ? (Jt(z),
                Ht(
                  "اتوزعت تلقائيًا: " +
                    z
                      .map(
                        (U) =>
                          `${U.name} ${U.text
                            .split(
                              `
`,
                            )
                            .reduce((he, Ve) => {
                              const is = Ve.match(/^\s*([0-9]+)/);
                              return (
                                he + (is ? Number(is[1]) : Ve.trim() ? 1 : 0)
                              );
                            }, 0)}`,
                      )
                      .join(" ، "),
                ))
              : Z(z);
          }
        } catch {
          at("القراءة ما نفعتش على الجهاز ده. اكتب الأعداد بإيدك.");
        }
        Lt(!1);
      }
    },
    Be = (t) =>
      p.some(
        (o) => Se(o.name).replace(/\s+/g, "") === Se(t).replace(/\s+/g, ""),
      ),
    Gt =
      !V ||
      (Ie(Me, p).length > 0 && !zt) ||
      V.some(
        (t) =>
          !t.skip &&
          (!t.name.trim() ||
            t.amb.some((o) => !o.pick) ||
            (!Be(t.name) && !t.ok)),
      ),
    As = () => {
      !V || Gt || Jt(V);
    },
    Jt = (t) => {
      const o = de ? de.name : "",
        h = t
          .filter((T) => !T.skip)
          .map((T) => ({
            ...T,
            text: [
              T.text.trim(),
              ...T.amb.map((G) => `${G.pick === "count" ? G.n : 1} ${G.proc}`),
            ].filter(Boolean).join(`
`),
          })),
        j = h.filter((T) => T.name === o),
        w = h.filter((T) => T.name !== o);
      j.length &&
        st(
          j.map((T) => T.text).join(`
`),
        );
      const D = new Map();
      (w.forEach((T) =>
        D.set(
          T.name,
          D.has(T.name)
            ? D.get(T.name) +
                `
` +
                T.text
            : T.text,
        ),
      ),
        w.length && ye(Array.from(D, ([T, G]) => ({ name: T, text: G }))),
        Z(null),
        it(""));
    },
    $s = async () => {
      if (!(!$ || !pe || Rt)) {
        (Re.length && saveY(ee, Re), je(""));
        try {
          oe(await ms({ day: ee, date: X, groups: nt, total: pe }));
        } catch {
          oe(null);
        }
      }
    },
    Ps = async () => {
      if ((je(""), pe > 0)) {
        oe(null);
        return;
      }
      try {
        oe(await ms({ day: ee, date: X, groups: [], total: 0 }));
      } catch {
        oe(null);
      }
    },
    _s = async () => {
      if (Ee) {
        je("");
        try {
          const t = await (await fetch(Ee)).blob(),
            o = new File([t], "lista-amaliyat.png", { type: "image/png" }),
            h = navigator;
          if (h.canShare && h.canShare({ files: [o] })) {
            await h.share({ files: [o], title: `ليسته المناظير يوم ${ee}` });
            return;
          }
        } catch {}
        je(
          "المشاركة المباشرة مش متاحة من هنا — اضغط مطولًا على الصورة لحفظها وابعتها من واتساب عندك.",
        );
      }
    },
    Fe = f.useMemo(() => Array.from({ length: 7 }, (t, o) => gt(te(), o)), []),
    [TK, setTK] = f.useState(0),
    TKE = f.useEffect(() => {
      const i = setInterval(() => setTK((x) => x + 1), 3e4);
      return () => clearInterval(i);
    }, []),
    AB = (t) => {
      const d = te();
      if (t.day > d) return !0;
      if (t.day < d) return !1;
      if (!t.time) return !0;
      const p = new Intl.DateTimeFormat("en-GB", {
        timeZone: vs,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).format(new Date());
      return String(t.time).slice(0, 5) > p;
    },
    Kt = k.filter(AB).reduce((t, o) => t + (o.count ?? 1), 0),
    [NS, setNS] = f.useState(() => {
      try {
        return JSON.parse(window.localStorage.getItem("bk-seen.v1") || "null");
      } catch {
        return null;
      }
    }),
    SV = (t) => {
      try {
        window.localStorage.setItem("bk-seen.v1", JSON.stringify(t));
      } catch {}
      setNS(t);
    },
    BY = (t) => ((window.__by || {})[t] || [])[0],
    NU =
      NS && $
        ? k.filter((t) => !NS.includes(t.id) && BY(t.id) !== i.email && AB(t))
        : [],
    NN = f.useEffect(() => {
      if (!$) return;
      const t = window.__by || {};
      if (NS === null) {
        const o = Date.now() - 1728e5;
        SV(
          k
            .filter((h) => {
              const j = t[h.id] || [];
              return !(j[1] > o && j[0] !== i.email);
            })
            .map((h) => h.id),
        );
      } else {
        const o = k
          .filter((h) => !NS.includes(h.id) && BY(h.id) === i.email)
          .map((h) => h.id);
        o.length && SV([...NS, ...o]);
      }
    }, [k, $, NS]),
    NV = f.useEffect(() => {
      NU.length > 0 && navigator.vibrate && navigator.vibrate([200, 100, 200]);
    }, [NU.length]),
    fe = k.filter((t) => t.day === q),
    ot = Array.from(new Set(fe.map((t) => t.doctorName))),
    Zt = f.useMemo(() => {
      const t = te(),
        o = Array.from(new Set(k.map((D) => D.day))),
        h = (D) =>
          k.filter((T) => T.day === D).reduce((T, G) => T + (G.count ?? 1), 0),
        j = o.filter((D) => D >= t).sort(),
        w = o
          .filter((D) => D < t)
          .sort()
          .reverse();
      return [...j].map((D) => ({ day: D, count: h(D) }));
    }, [k]),
    Os = (t) => {
      (m(null),
        ue(t),
        setTimeout(() => {
          const o = document.getElementById("bk-day-section");
          o && o.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60));
    },
    [rt, Yt] = f.useState({}),
    Qt = rt[q] || null,
    Rs = async (t) => {
      const o = t.target.files && t.target.files[0];
      if (((t.target.value = ""), !!o))
        try {
          const h = await createImageBitmap(o),
            j = Math.min(1, 1e3 / h.width),
            w = document.createElement("canvas");
          ((w.width = Math.max(1, Math.round(h.width * j))),
            (w.height = Math.max(1, Math.round(h.height * j))));
          const D = w.getContext("2d");
          if (!D) return;
          (D.drawImage(h, 0, 0, w.width, w.height),
            Yt({ ...rt, [q]: w.toDataURL("image/jpeg", 0.75) }));
        } catch {}
    },
    K = p.find((t) => t.id === b) || null,
    Xt = K ? k.filter((t) => t.doctorId === K.id) : [],
    I = k.find((t) => t.id === E) || null,
    [ze, lt] = f.useState(null),
    [es, Ue] = f.useState(null),
    [ts, ss] = f.useState(""),
    [bkCombImg, bkSetImg] = f.useState(null),
    [bkCombMode, bkSetMode] = f.useState("per"),
    [bkCombMsg, bkSetMsg] = f.useState(""),
    bkCombDay = fe.filter(
      (t) => t.status === "confirmed" || (t.count && !t.patient),
    ),
    bkCombSkipped = fe.length - bkCombDay.length,
    bkCombGen = async () => {
      if (!bkCombDay.length) {
        bkSetMsg("مفيش حجوزات مؤكدة في اليوم ده.");
        return;
      }
      (bkSetMsg(""), m(null));
      try {
        bkSetImg(await bkCombCard(q, bkCombDay));
      } catch {
        (bkSetImg(null), bkSetMsg("مش قادر أعمل الصورة المجمعة. جرّب تاني."));
      }
    },
    bkCombShare = async () => {
      if (!bkCombImg) return;
      bkSetMsg("");
      try {
        const t = await (await fetch(bkCombImg)).blob(),
          o = new File([t], "ta2kid-mogmaa.png", { type: "image/png" }),
          h = navigator;
        if (h.canShare && h.canShare({ files: [o] })) {
          await h.share({ files: [o], title: "موعد الإجراء" });
          return;
        }
      } catch {}
      bkSetMsg(
        "المشاركة المباشرة مش متاحة من هنا — اضغط مطولًا على الصورة لحفظها وابعتها من واتساب عندك.",
      );
    },
    Ls = async () => {
      if (!(!I || !ze)) {
        ss("");
        try {
          const t = await (await fetch(ze)).blob(),
            o = new File([t], "ta2kid.png", { type: "image/png" }),
            h = navigator;
          if (h.canShare && h.canShare({ files: [o] })) {
            await h.share({ files: [o], title: "تأكيد موعد منظار" });
            return;
          }
        } catch {}
        ss(
          "المشاركة المباشرة مش متاحة من هنا — اضغط مطولًا على الصورة لحفظها وابعتها للدكتور من واتساب عندك.",
        );
      }
    };
  f.useEffect(() => {
    let t = !0;
    return (
      lt(null),
      I &&
        I.status === "confirmed" &&
        (I.time || (I.count && !I.patient)) &&
        jn(I)
          .then((o) => {
            t && lt(o);
          })
          .catch(() => {
            t && lt(null);
          }),
      () => {
        t = !1;
      }
    );
  }, [I]);
  const [We, ns] = f.useState(!1),
    [ct, dt] = f.useState(""),
    Bs = /no connection/.test(J),
    mt = (t, o) => {
      if (!We) {
        if (Bs) {
          dt(
            "مفيش اتصال بالإنترنت: الحجز ما اتحفظش ولا اتبعت للزمايل. البيانات لسه مكتوبة، جرّب تاني لما النت يرجع.",
          );
          return;
        }
        (ns(!0), dt(""));
        let __z = !1,
          __w = window.setTimeout(() => {
            __z ||
              ((__z = !0),
              ns(!1),
              dt(
                "الحفظ لسه ما اتأكدش من السيرفر (النت بطيء). الحجز ظاهر في اللستة — لو مش ظاهر اضغط تاني.",
              ));
          }, 1e4);
        const __f = (h) => {
          if (!__z) {
            ((__z = !0), window.clearTimeout(__w), ns(!1));
            h ? o() : dt("الحجز ما اتحفظش. البيانات لسه مكتوبة، جرّب تاني.");
          }
        };
        try {
          C(t).then(
            (h) => __f(h),
            () => __f(!1),
          );
        } catch (h) {
          __f(!1);
        }
      }
    },
    Fs = () => {
      if (!K || !Ce) return;
      const t = Et,
        o = {
          id: "b" + Date.now(),
          doctorId: K.id,
          doctorName: K.name,
          patient: "",
          proc: t.map((h) => h.proc).join("، "),
          day: ie,
          time: et,
          status: "confirmed",
          count: Math.min(999, Ce),
          parts: t,
        };
      mt([...k, o], () => {
        (Ct(""), m(o.id), ue(ie));
      });
    },
    zs = () => {
      !$ ||
        !ke.trim() ||
        (u([
          ...p,
          {
            id: "d" + Date.now(),
            name: ke.trim().startsWith("د.") ? ke.trim() : "د. " + ke.trim(),
          },
        ]),
        wt(""));
    },
    Us = (t) => {
      $ && (u(p.filter((o) => o.id !== t)), g(null));
    },
    Ws = () => {
      if (!$ || !K || !Pe.trim()) return;
      const t = {
        id: "b" + Date.now(),
        doctorId: K.id,
        doctorName: K.name,
        patient: Pe.trim(),
        proc: PLf(K).includes(Nt) ? Nt : PLf(K)[0],
        day: ie,
        time: et,
        status: "confirmed",
        sex: kt,
        age: jt.trim(),
      };
      mt([...k, t], () => {
        (xt(""), yt(""), m(t.id), ue(ie));
      });
    },
    He = (t) => {
      $ && cd && C(k.filter((o) => o.id !== t));
    },
    Hs = (t) => {
      $ &&
        a &&
        _e &&
        mt(
          k.map((o) =>
            o.id === t ? { ...o, status: "confirmed", time: _e } : o,
          ),
          () => Mt(null),
        );
    };
  return r === "login"
    ? e.jsxs("div", {
        className: "bk-app bk-login",
        lang: "ar",
        dir: "rtl",
        children: [
          e.jsx("img", { className: "bk-hosp", src: ht, alt: "مستشفى العربي" }),
          e.jsxs("h1", {
            className: "bk-login-hero",
            children: [
              e.jsx("span", {
                className: "bk-hero-main",
                dir: "ltr",
                children: "Endoscopy",
              }),
              e.jsx("span", {
                className: "bk-hero-sub",
                children: "حجز حالات المناظير وتأكيد المواعيد",
              }),
            ],
          }),
          e.jsxs("div", {
            className: "bk-card",
            children: [
              e.jsxs("div", {
                className: "bk-row",
                children: [
                  e.jsx("div", {
                    className: "bk-badge",
                    children: e.jsx(P, { d: _.cal }),
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("h2", { className: "bk-h2", children: Rn(te()) }),
                      e.jsx("p", {
                        className: "bk-muted",
                        children: "وحدة المناظير · مستشفى العربي",
                      }),
                    ],
                  }),
                ],
              }),
              !1,
              (i.access === "admin" || i.access === "member") &&
                e.jsx("button", {
                  type: "button",
                  className: "bk-btn bk-btn-go",
                  onClick: () => d("main"),
                  children: "دخول",
                }),
              (i.access === "signed-out" || i.access === "loading") &&
                e.jsx("button", {
                  type: "button",
                  className: "bk-btn bk-btn-go",
                  disabled: i.access === "loading",
                  onClick: i.signInGoogle,
                  children: "الدخول بحساب Google",
                }),
              xs &&
                i.access === "signed-out" &&
                e.jsx(Bn, { onLogin: i.signInEmail }),
              i.access === "denied" &&
                e.jsxs("p", {
                  className: "bk-hint",
                  role: "status",
                  children: [
                    "الحساب ",
                    i.email,
                    " مش مضاف لقائمة الدخول. اطلب من محمد طه يضيفك.",
                  ],
                }),
              i.error
                ? e.jsx("p", {
                    className: "bk-hint",
                    role: "status",
                    children: i.error,
                  })
                : null,
              i.access !== "signed-out" &&
                i.access !== "loading" &&
                e.jsxs("button", {
                  type: "button",
                  className: "bk-mini",
                  onClick: i.logout,
                  children: ["خروج (", i.email, ")"],
                }),
            ],
          }),
          !1,
          e.jsxs("footer", {
            className: "bk-credit",
            dir: "ltr",
            children: [
              e.jsx("img", { src: Qe, alt: "" }),
              e.jsxs("div", {
                className: "bk-credit-text",
                children: [
                  e.jsx("span", {
                    className: "bk-credit-label",
                    children: "Designed by",
                  }),
                  e.jsx("strong", { children: "Mr. Mohamed Taha" }),
                ],
              }),
              e.jsx("span", {
                className: "bk-credit-org",
                children: "H.N. Endoscopy",
              }),
            ],
          }),
        ],
      })
    : e.jsxs("div", {
        className: "bk-app",
        lang: "ar",
        dir: "rtl",
        children: [
          e.jsxs("div", {
            className: "bk-topbar",
            children: [
              e.jsxs("button", {
                type: "button",
                className: "bk-home",
                onClick: () => {
                  (d("login"), n("doctors"), g(null), m(null));
                },
                children: [e.jsx(P, { d: _.back, size: 18 }), "الرئيسية"],
              }),
              null,
            ],
          }),
          J && !ct
            ? e.jsxs("p", {
                className: "bk-hint",
                role: "status",
                style: { width: "100%", boxSizing: "border-box" },
                children: [
                  e.jsx("strong", { children: "تنبيه حفظ:" }),
                  " ",
                  On(J),
                ],
              })
            : null,
          e.jsx("div", {
            className: "bk-banner",
            children: e.jsx("div", {
              className: "bk-banner-text",
              dir: "ltr",
              children: "Endoscopy Booking",
            }),
          }),
          e.jsx(gn, {
            access: i.access,
            email: i.email,
            ready: $,
            cloud: { bookings: k, oplists: M, opextras: Le, doctors: p },
          }),
          e.jsxs("div", {
            className: "bk-tabs",
            style: { gridTemplateColumns: "1fr 1fr 1fr" },
            children: [
              e.jsxs("button", {
                type: "button",
                className: "bk-tab" + (c === "doctors" ? " on" : ""),
                onClick: () => {
                  (n("doctors"), m(null));
                },
                children: [e.jsx(P, { d: _.doc }), "الأطباء"],
              }),
              e.jsxs("button", {
                type: "button",
                className: "bk-tab" + (c === "cases" ? " on" : ""),
                onClick: () => {
                  (n("cases"), m(null), g(null), oe(null));
                },
                children: [
                  e.jsx(P, { d: _.cal }),
                  e.jsxs("span", {
                    className: "bk-tab-label",
                    children: [
                      "الحجوزات",
                      Kt > 0 &&
                        e.jsx("span", {
                          className: "bk-weekbadge",
                          title: "عدد الحالات المحجوزة خلال الأسبوع",
                          children: bs(Kt),
                        }),
                    ],
                  }),
                ],
              }),
              cd &&
                e.jsxs("button", {
                  type: "button",
                  className: "bk-tab" + (c === "oplist" ? " on" : ""),
                  onClick: () => {
                    (n("oplist"), m(null), g(null));
                  },
                  children: [e.jsx(P, { d: _.scope }), "ليسته المناظير"],
                }),
            ],
          }),
          NU.length > 0 &&
            e.jsxs("div", {
              role: "alert",
              "data-testid": "new-booking",
              style: {
                margin: "12px 0 0",
                padding: "12px 14px",
                borderRadius: 14,
                background: "#fde8e6",
                border: "2px solid #c0392b",
                color: "#6b1209",
                fontSize: 14,
                fontWeight: 700,
                lineHeight: 1.8,
              },
              children: [
                e.jsx("strong", {
                  children: "🔔 حجز جديد (" + bs(NU.length) + ")",
                }),
                ...NU.slice(0, 6).map((t) =>
                  e.jsx(
                    "div",
                    {
                      children:
                        (t.doctorName || "") +
                        " · " +
                        Y(t.day) +
                        " " +
                        De(t.day) +
                        (t.time ? " · " + Ne(t.time) : "") +
                        " · " +
                        (t.proc || "") +
                        (t.count > 1 ? " ×" + bs(t.count) : "") +
                        " · سجّله: " +
                        String(BY(t.id) || "").split("@")[0],
                    },
                    t.id,
                  ),
                ),
                e.jsx("button", {
                  type: "button",
                  className: "bk-btn bk-btn-light",
                  style: { marginTop: 8 },
                  onClick: () => SV([...NS, ...NU.map((t) => t.id)]),
                  children: "تمام، شفت",
                }),
              ],
            }),
          Kt > 0 &&
            e.jsxs("button", {
              type: "button",
              "data-testid": "book-notice",
              onClick: () => {
                n("cases");
                m(null);
                g(null);
                oe(null);
              },
              style: {
                display: "block",
                width: "100%",
                boxSizing: "border-box",
                textAlign: "right",
                margin: "12px 0 0",
                padding: "12px 14px",
                borderRadius: 14,
                background: "#fff6d6",
                border: "1px solid #e0a800",
                color: "#5a3b00",
                font: "inherit",
                fontSize: 14,
                fontWeight: 700,
                lineHeight: 1.7,
                cursor: "pointer",
              },
              children: [
                e.jsxs("strong", {
                  children: [
                    "🔔 عندك ",
                    bs(Kt),
                    " ",
                    Kt === 1 ? "حالة محجوزة" : "حالات محجوزة",
                  ],
                }),
                ": ",
                (() => {
                  const m = {};
                  k.filter(AB).forEach((t) => {
                    m[t.day] = (m[t.day] || 0) + (t.count ?? 1);
                  });
                  return Object.keys(m)
                    .sort()
                    .slice(0, 5)
                    .map((d) => Y(d) + " " + De(d) + " (" + bs(m[d]) + ")");
                })().join("، "),
              ],
            }),
          ct
            ? e.jsxs("p", {
                className: "bk-hint",
                role: "alert",
                style: { width: "100%", boxSizing: "border-box" },
                children: [
                  e.jsx("strong", { children: "تنبيه حفظ:" }),
                  " ",
                  ct,
                ],
              })
            : null,
          c === "doctors" &&
            !K &&
            e.jsxs("div", {
              className: "bk-card",
              children: [
                e.jsx("h2", { className: "bk-h2", children: "الأطباء" }),
                e.jsx("p", {
                  className: "bk-muted",
                  children: "ادخل على الدكتور لتسجيل حالة وتحديد اليوم والوقت",
                }),
                ED &&
                  e.jsxs("div", {
                    id: "bk-ed-panel",
                    className: "bk-card",
                    style: { marginBottom: 12 },
                    children: [
                      e.jsx("h2", {
                        className: "bk-h2",
                        children: "تعديل الدكتور",
                      }),
                      e.jsxs("label", {
                        className: "bk-field",
                        children: [
                          e.jsx("span", { children: "اسم الدكتور" }),
                          e.jsx("input", {
                            type: "text",
                            value: ED.name,
                            onChange: (o) =>
                              SED({ ...ED, name: o.target.value }),
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "bk-field",
                        children: [
                          e.jsx("span", {
                            children: "الإجراءات (نوع المنظار)",
                          }),
                          ED.procs.map((o, h) =>
                            e.jsxs(
                              "div",
                              {
                                style: {
                                  display: "flex",
                                  gap: 8,
                                  marginBottom: 8,
                                },
                                children: [
                                  e.jsx("input", {
                                    type: "text",
                                    style: { flex: 1 },
                                    value: o,
                                    onChange: (j) =>
                                      SED({
                                        ...ED,
                                        procs: ED.procs.map((D, w) =>
                                          w === h ? j.target.value : D,
                                        ),
                                      }),
                                  }),
                                  e.jsx("button", {
                                    type: "button",
                                    className: "bk-btn bk-btn-light bk-del",
                                    onClick: () =>
                                      SED({
                                        ...ED,
                                        procs: ED.procs.filter(
                                          (D, w) => w !== h,
                                        ),
                                      }),
                                    children: "حذف",
                                  }),
                                ],
                              },
                              h,
                            ),
                          ),
                          e.jsxs("div", {
                            style: { display: "flex", gap: 8 },
                            children: [
                              e.jsx("input", {
                                type: "text",
                                style: { flex: 1 },
                                value: ED.np,
                                placeholder: "إجراء جديد",
                                onChange: (o) =>
                                  SED({ ...ED, np: o.target.value }),
                              }),
                              e.jsx("button", {
                                type: "button",
                                className: "bk-btn bk-btn-light",
                                style: {
                                  width: "auto",
                                  flex: "none",
                                  whiteSpace: "nowrap",
                                },
                                disabled: !ED.np.trim(),
                                onClick: () =>
                                  SED({
                                    ...ED,
                                    procs: [...ED.procs, ED.np.trim()],
                                    np: "",
                                  }),
                                children: "+ إضافة",
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx("button", {
                        type: "button",
                        className: "bk-btn bk-btn-go",
                        disabled: !ED.name.trim(),
                        onClick: () => {
                          const o = Array.from(
                              new Set(
                                [...ED.procs, ED.np]
                                  .map((h) => h.trim())
                                  .filter(Boolean),
                              ),
                            ),
                            h = ED.name.trim();
                          (u(
                            p.map((j) => {
                              if (j.id !== ED.id) return j;
                              const D = { ...j, name: h };
                              return (
                                o.length ? (D.procs = o) : delete D.procs,
                                D
                              );
                            }),
                          ),
                            SED(null),
                            setTimeout(
                              () =>
                                window.scrollTo({
                                  top: window.__edY || 0,
                                  behavior: "smooth",
                                }),
                              80,
                            ));
                        },
                        children: "حفظ",
                      }),
                      e.jsx("button", {
                        type: "button",
                        className: "bk-btn bk-btn-light",
                        onClick: () => {
                          (SED(null),
                            setTimeout(
                              () =>
                                window.scrollTo({
                                  top: window.__edY || 0,
                                  behavior: "smooth",
                                }),
                              80,
                            ));
                        },
                        children: "إلغاء",
                      }),
                    ],
                  }),
                e.jsx("div", {
                  className: "bk-docs",
                  children: p.map((t) =>
                    e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "bk-doc",
                        style: { position: "relative" },
                        onClick: () => g(t.id),
                        children: [
                          a &&
                            e.jsx("span", {
                              role: "button",
                              "aria-label": "تعديل الدكتور",
                              tabIndex: 0,
                              style: {
                                position: "absolute",
                                top: 2,
                                left: 6,
                                padding: "6px 12px",
                                fontSize: 30,
                                lineHeight: "1",
                                fontWeight: 900,
                                color: "#116B66",
                                cursor: "pointer",
                              },
                              onClick: (o) => {
                                (o.stopPropagation(),
                                  SED({
                                    id: t.id,
                                    name: t.name,
                                    procs: [...PLf(t)],
                                    np: "",
                                  }),
                                  (window.__edY = window.scrollY),
                                  setTimeout(() => {
                                    const z =
                                      document.getElementById("bk-ed-panel");
                                    z &&
                                      z.scrollIntoView({
                                        behavior: "smooth",
                                        block: "start",
                                      });
                                  }, 80));
                              },
                              children: "\u22EE",
                            }),
                          e.jsx("div", {
                            className: "bk-badge",
                            children: e.jsx(P, { d: _.doc }),
                          }),
                          t.name,
                          t.day
                            ? e.jsxs("span", {
                                className: "bk-count-sm",
                                children: ["(", t.day, ")"],
                              })
                            : null,
                        ],
                      },
                      t.id,
                    ),
                  ),
                }),
                a &&
                  e.jsxs("label", {
                    className: "bk-field",
                    children: [
                      e.jsx("span", { children: "إضافة دكتور" }),
                      e.jsx("input", {
                        type: "text",
                        value: ke,
                        placeholder: "اسم الدكتور",
                        onChange: (t) => wt(t.target.value),
                      }),
                    ],
                  }),
                a &&
                  e.jsxs("button", {
                    type: "button",
                    className: "bk-btn",
                    disabled: !ke.trim(),
                    onClick: zs,
                    children: [e.jsx(P, { d: _.plus, size: 20 }), "إضافة"],
                  }),
              ],
            }),
          c === "doctors" &&
            K &&
            !I &&
            e.jsxs(e.Fragment, {
              children: [
                e.jsxs("div", {
                  className: "bk-card",
                  children: [
                    e.jsxs("div", {
                      className: "bk-row",
                      children: [
                        e.jsx("div", {
                          className: "bk-badge",
                          children: e.jsx(P, { d: _.doc }),
                        }),
                        e.jsxs("div", {
                          style: { flex: 1 },
                          children: [
                            e.jsx("h2", {
                              className: "bk-h2",
                              children: K.name,
                            }),
                            e.jsx("p", {
                              className: "bk-muted",
                              children: "تسجيل حالة جديدة",
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("label", {
                      className: "bk-field",
                      children: [
                        e.jsx("span", { children: "اسم المريض" }),
                        e.jsx("input", {
                          type: "text",
                          value: Pe,
                          placeholder: "اسم وهمي للتجربة",
                          onChange: (t) => xt(t.target.value),
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "bk-field",
                      children: [
                        e.jsx("span", { children: "النوع" }),
                        e.jsx("div", {
                          className: "bk-chips",
                          children: ["ذكر", "أنثى"].map((t) =>
                            e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "bk-chip" + (t === kt ? " on" : ""),
                                onClick: () => ws(t),
                                children: t,
                              },
                              t,
                            ),
                          ),
                        }),
                      ],
                    }),
                    e.jsxs("label", {
                      className: "bk-field",
                      children: [
                        e.jsx("span", { children: "السن" }),
                        e.jsx("input", {
                          type: "text",
                          inputMode: "numeric",
                          value: jt,
                          placeholder: "مثال: 45",
                          onChange: (t) => yt(t.target.value),
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "bk-field",
                      children: [
                        e.jsx("span", { children: "نوع المنظار" }),
                        e.jsx("div", {
                          className: "bk-chips",
                          children: PLf(K).map((t) =>
                            e.jsx(
                              "button",
                              {
                                type: "button",
                                className:
                                  "bk-chip" +
                                  (t === (PLf(K).includes(Nt) ? Nt : PLf(K)[0])
                                    ? " on"
                                    : ""),
                                onClick: () => Ss(t),
                                children: t,
                              },
                              t,
                            ),
                          ),
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "bk-field",
                      children: [
                        e.jsx("span", { children: "اليوم" }),
                        e.jsx("div", {
                          className: "bk-days",
                          children: Fe.map((t) =>
                            e.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "bk-day" + (t === ie ? " on" : ""),
                                onClick: () => vt(t),
                                children: [
                                  Y(t),
                                  e.jsx("small", {
                                    children: e.jsx("bdi", {
                                      dir: "ltr",
                                      children: De(t),
                                    }),
                                  }),
                                ],
                              },
                              t,
                            ),
                          ),
                        }),
                        e.jsxs("label", {
                          className: "bk-field bk-far",
                          children: [
                            e.jsxs("span", {
                              children: [
                                "أو اختار تاريخ بعيد (حجز مسبق)",
                                !Fe.includes(ie) &&
                                  e.jsxs("b", {
                                    children: [
                                      " — المختار: ",
                                      Y(ie),
                                      " ",
                                      e.jsx("bdi", {
                                        dir: "ltr",
                                        children: ie
                                          .split("-")
                                          .reverse()
                                          .join("/"),
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                            e.jsx("input", {
                              type: "date",
                              value: ie,
                              min: te(),
                              onChange: (t) => {
                                t.target.value && vt(t.target.value);
                              },
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "bk-field",
                      children: [
                        e.jsx("span", { children: "الساعة" }),
                        e.jsx("div", {
                          className: "bk-chips",
                          children: ft.map((t) =>
                            e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "bk-chip" + (t === et ? " on" : ""),
                                onClick: () => Cs(t),
                                children: e.jsx("bdi", {
                                  dir: "ltr",
                                  children: Ne(t),
                                }),
                              },
                              t,
                            ),
                          ),
                        }),
                      ],
                    }),
                    e.jsxs("button", {
                      type: "button",
                      className: "bk-btn bk-btn-go",
                      disabled: !Pe.trim() || We,
                      onClick: Ws,
                      children: [
                        e.jsx(P, { d: _.check, size: 20 }),
                        "تسجيل الحجز وإنشاء صورة التأكيد",
                      ],
                    }),
                    e.jsxs("div", {
                      className: "bk-quick",
                      children: [
                        e.jsx("span", {
                          className: "bk-muted",
                          children:
                            "أو سجّل العدد بس من غير أسماء المرضى — اكتب كل تصنيف وعدده في سطر",
                        }),
                        e.jsx("textarea", {
                          className: "bk-quick-text",
                          rows: 3,
                          dir: "rtl",
                          placeholder: `مثال:
1 معده
1 قولون`,
                          value: St,
                          onChange: (t) => Ct(t.target.value),
                        }),
                        (K.id === "d12" ||
                          K.name === "د.احمد عبدالرازق" ||
                          (K.procs && K.procs.length)) &&
                          e.jsx("div", {
                            className: "bk-chips",
                            children: PLf(K).map((pc) =>
                              e.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "bk-chip",
                                  onClick: () =>
                                    Ct(
                                      (St.trim()
                                        ? St.replace(/\s+$/, "") + "\n"
                                        : "") +
                                        "1 " +
                                        pc,
                                    ),
                                  children: pc,
                                },
                                pc,
                              ),
                            ),
                          }),
                        e.jsx("div", {
                          className: "bk-quick-row",
                          children: e.jsxs("button", {
                            type: "button",
                            className: "bk-btn",
                            disabled: !Ce || We,
                            onClick: Fs,
                            children: [
                              e.jsx(P, { d: _.plus, size: 18 }),
                              "تسجيل العدد",
                              Ce ? ` (الإجمالي ${Ce})` : "",
                            ],
                          }),
                        }),
                      ],
                    }),
                    e.jsx("button", {
                      type: "button",
                      className: "bk-btn bk-btn-light",
                      onClick: () => g(null),
                      children: "رجوع للأطباء",
                    }),
                    a &&
                      e.jsx("div", {
                        style: { marginTop: 10, textAlign: "start" },
                        children: e.jsx("button", {
                          type: "button",
                          className: "bk-mini del",
                          onClick: () => Us(K.id),
                          children: "مسح الدكتور",
                        }),
                      }),
                  ],
                }),
                Xt.length > 0 &&
                  e.jsxs("div", {
                    className: "bk-card",
                    children: [
                      e.jsxs("h2", {
                        className: "bk-h2",
                        children: ["حجوزات ", K.name],
                      }),
                      Xt.map((t) =>
                        t.count && !t.patient
                          ? e.jsxs(
                              "div",
                              {
                                className: "bk-docrow",
                                children: [
                                  e.jsxs("div", {
                                    style: { flex: 1 },
                                    children: [
                                      e.jsxs("strong", {
                                        children: [
                                          "بدون أسماء: ",
                                          e.jsx("bdi", {
                                            dir: "ltr",
                                            children: t.count,
                                          }),
                                          " ",
                                          t.count === 1 ? "حالة" : "حالات",
                                        ],
                                      }),
                                      e.jsxs("p", {
                                        className: "bk-muted",
                                        style: { margin: 0 },
                                        children: [
                                          t.parts
                                            ? t.parts
                                                .map(
                                                  (o) => `${o.count} ${o.proc}`,
                                                )
                                                .join(" · ") + " · "
                                            : t.proc
                                              ? t.proc + " · "
                                              : "",
                                          Y(t.day),
                                          " ",
                                          e.jsx("bdi", {
                                            dir: "ltr",
                                            children: De(t.day),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsxs("div", {
                                    className: "bk-row-actions",
                                    children: [
                                      e.jsx("button", {
                                        type: "button",
                                        className: "bk-mini",
                                        onClick: () => m(t.id),
                                        children: "صورة التأكيد",
                                      }),
                                      cd &&
                                        (es === t.id
                                          ? e.jsx("button", {
                                              type: "button",
                                              className: "bk-mini del",
                                              onClick: () => {
                                                (He(t.id), Ue(null));
                                              },
                                              children: "تأكيد المسح؟",
                                            })
                                          : e.jsx("button", {
                                              type: "button",
                                              className: "bk-mini",
                                              onClick: () => Ue(t.id),
                                              children: "مسح",
                                            })),
                                    ],
                                  }),
                                ],
                              },
                              t.id,
                            )
                          : e.jsxs(
                              "div",
                              {
                                className: "bk-docrow",
                                children: [
                                  e.jsxs("div", {
                                    style: { flex: 1 },
                                    children: [
                                      e.jsx("strong", { children: t.patient }),
                                      e.jsxs("p", {
                                        className: "bk-muted",
                                        style: { margin: 0 },
                                        children: [
                                          t.proc,
                                          " · ",
                                          Y(t.day),
                                          " ",
                                          e.jsx("bdi", {
                                            dir: "ltr",
                                            children: De(t.day),
                                          }),
                                          " · ",
                                          t.time
                                            ? e.jsx("bdi", {
                                                dir: "ltr",
                                                children: Ne(t.time),
                                              })
                                            : "لم يحدد",
                                          t.status === "pending"
                                            ? " · بانتظار التأكيد"
                                            : "",
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsxs("div", {
                                    className: "bk-row-actions",
                                    children: [
                                      t.status === "confirmed" &&
                                        e.jsx("button", {
                                          type: "button",
                                          className: "bk-mini",
                                          onClick: () => m(t.id),
                                          children: "صورة التأكيد",
                                        }),
                                      cd &&
                                        (es === t.id
                                          ? e.jsx("button", {
                                              type: "button",
                                              className: "bk-mini del",
                                              onClick: () => {
                                                (He(t.id), Ue(null));
                                              },
                                              children: "تأكيد المسح؟",
                                            })
                                          : e.jsx("button", {
                                              type: "button",
                                              className: "bk-mini",
                                              onClick: () => Ue(t.id),
                                              children: "مسح",
                                            })),
                                    ],
                                  }),
                                ],
                              },
                              t.id,
                            ),
                      ),
                    ],
                  }),
              ],
            }),
          c === "cases" &&
            !I &&
            e.jsxs(e.Fragment, {
              children: [
                Zt.length > 0 &&
                  e.jsxs("div", {
                    className: "bk-card",
                    children: [
                      e.jsx("h2", {
                        className: "bk-h2",
                        children: "الأيام اللي فيها حجز",
                      }),
                      e.jsx("p", {
                        className: "bk-muted",
                        children: "اضغط على اليوم لعرض حجوزاته على طول",
                      }),
                      Zt.map((t) =>
                        e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "bk-dayrow" + (t.day === q ? " on" : ""),
                            onClick: () => Os(t.day),
                            children: [
                              e.jsxs("span", {
                                className: "bk-dayrow-main",
                                children: [
                                  Y(t.day),
                                  t.day === te() ? " · اليوم" : "",
                                  " ",
                                  e.jsx("bdi", {
                                    dir: "ltr",
                                    children: De(t.day),
                                  }),
                                ],
                              }),
                              e.jsxs("span", {
                                className: "bk-pill ok",
                                children: [
                                  e.jsx("bdi", {
                                    dir: "ltr",
                                    children: bs(t.count),
                                  }),
                                  " ",
                                  t.count === 1 ? "حالة" : "حالات",
                                ],
                              }),
                            ],
                          },
                          t.day,
                        ),
                      ),
                    ],
                  }),
                e.jsxs("div", {
                  className: "bk-card",
                  children: [
                    e.jsx("h2", {
                      className: "bk-h2",
                      children: "ليستة عمليات اليوم",
                    }),
                    Qt
                      ? e.jsxs(e.Fragment, {
                          children: [
                            e.jsx("img", {
                              className: "bk-listimg",
                              src: Qt,
                              alt: "صورة ليستة العمليات",
                            }),
                            e.jsx("button", {
                              type: "button",
                              className: "bk-mini del",
                              onClick: () => {
                                const t = { ...rt };
                                (delete t[q], Yt(t));
                              },
                              children: "مسح الصورة",
                            }),
                          ],
                        })
                      : e.jsxs(e.Fragment, {
                          children: [
                            e.jsx("p", {
                              className: "bk-muted",
                              children:
                                "صوّر ورقة الليستة أو ارفقها هنا للرجوع لها أثناء الشغل. الصورة للمعاينة بس وبتتمسح لما تقفل الصفحة، ومش بتحوّل الأسماء لحجوزات.",
                            }),
                            e.jsxs("label", {
                              className: "bk-btn bk-btn-light",
                              style: { cursor: "pointer" },
                              children: [
                                e.jsx(P, { d: _.plus, size: 20 }),
                                "أرفق صورة الليستة",
                                e.jsx("input", {
                                  type: "file",
                                  accept: "image/*",
                                  style: { display: "none" },
                                  onChange: Rs,
                                }),
                              ],
                            }),
                          ],
                        }),
                  ],
                }),
                e.jsx("div", {
                  className: "bk-days",
                  id: "bk-day-section",
                  children: Fe.map((t) =>
                    e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "bk-day" + (t === q ? " on" : ""),
                        onClick: () => ue(t),
                        children: [
                          Y(t),
                          e.jsx("small", {
                            children: e.jsx("bdi", {
                              dir: "ltr",
                              children: De(t),
                            }),
                          }),
                        ],
                      },
                      t,
                    ),
                  ),
                }),
                e.jsxs("label", {
                  className: "bk-field",
                  children: [
                    e.jsx("span", {
                      children: "الأرشيف: اختار أي تاريخ لعرض حالاته المسجّلة",
                    }),
                    e.jsx("input", {
                      type: "date",
                      value: q,
                      onChange: (t) => {
                        t.target.value && ue(t.target.value);
                      },
                    }),
                  ],
                }),
                fe.length > 0 &&
                  e.jsxs("p", {
                    className: "bk-count",
                    children: [
                      "عدد الحالات يوم ",
                      Y(q),
                      ": ",
                      e.jsx("bdi", {
                        dir: "ltr",
                        children: fe.reduce((t, o) => t + (o.count || 1), 0),
                      }),
                    ],
                  }),
                fe.length === 0 &&
                  e.jsxs("div", {
                    className: "bk-card bk-empty",
                    children: [
                      e.jsx(P, { d: _.cal, size: 32 }),
                      "لا توجد حالات في هذا اليوم",
                    ],
                  }),
                ot.map((t) =>
                  e.jsxs(
                    "div",
                    {
                      className: "bk-card",
                      children: [
                        e.jsxs("h2", {
                          className: "bk-h2",
                          children: [
                            e.jsx(P, { d: _.doc, size: 20 }),
                            " ",
                            t,
                            " ",
                            e.jsxs("span", {
                              className: "bk-count-sm",
                              children: [
                                "(",
                                e.jsx("bdi", {
                                  dir: "ltr",
                                  children: fe
                                    .filter((o) => o.doctorName === t)
                                    .reduce((o, h) => o + (h.count || 1), 0),
                                }),
                                " ",
                                fe
                                  .filter((o) => o.doctorName === t)
                                  .reduce((o, h) => o + (h.count || 1), 0) === 1
                                  ? "حالة"
                                  : "حالات",
                                ")",
                              ],
                            }),
                          ],
                        }),
                        fe
                          .filter((o) => o.doctorName === t)
                          .map((o) =>
                            o.count && !o.patient
                              ? e.jsxs(
                                  "div",
                                  {
                                    className: "bk-case",
                                    children: [
                                      e.jsxs("div", {
                                        className: "bk-case-head",
                                        children: [
                                          e.jsxs("strong", {
                                            children: [
                                              "بدون أسماء: ",
                                              e.jsx("bdi", {
                                                dir: "ltr",
                                                children: o.count,
                                              }),
                                              " ",
                                              o.count === 1 ? "حالة" : "حالات",
                                            ],
                                          }),
                                          e.jsx("span", {
                                            className: "bk-pill ok",
                                            children: "مسجّل",
                                          }),
                                        ],
                                      }),
                                      o.parts || o.proc
                                        ? e.jsx("div", {
                                            className: "bk-case-meta",
                                            children: e.jsxs("span", {
                                              children: [
                                                e.jsx(P, { d: _.scope }),
                                                o.parts
                                                  ? o.parts
                                                      .map(
                                                        (h) =>
                                                          `${h.count} ${h.proc}`,
                                                      )
                                                      .join(" · ")
                                                  : o.proc,
                                              ],
                                            }),
                                          })
                                        : null,
                                      e.jsxs("div", {
                                        className: "bk-two",
                                        children: [
                                          e.jsxs("button", {
                                            type: "button",
                                            className: "bk-btn bk-btn-light",
                                            onClick: () => m(o.id),
                                            children: [
                                              e.jsx(P, { d: _.send, size: 20 }),
                                              "صورة التأكيد",
                                            ],
                                          }),
                                          e.jsx("button", {
                                            type: "button",
                                            className: "bk-btn bk-btn-light",
                                            onClick: () => He(o.id),
                                            children: "مسح",
                                          }),
                                        ],
                                      }),
                                    ],
                                  },
                                  o.id,
                                )
                              : e.jsxs(
                                  "div",
                                  {
                                    className: "bk-case",
                                    children: [
                                      e.jsxs("div", {
                                        className: "bk-case-head",
                                        children: [
                                          e.jsx("strong", {
                                            children: o.patient,
                                          }),
                                          e.jsx("span", {
                                            className:
                                              "bk-pill" +
                                              (o.status === "confirmed"
                                                ? " ok"
                                                : ""),
                                            children:
                                              o.status === "confirmed"
                                                ? "مؤكد"
                                                : "بانتظار التأكيد",
                                          }),
                                        ],
                                      }),
                                      e.jsxs("div", {
                                        className: "bk-case-meta",
                                        children: [
                                          e.jsxs("span", {
                                            children: [
                                              e.jsx(P, { d: _.scope }),
                                              o.proc,
                                            ],
                                          }),
                                          e.jsxs("span", {
                                            children: [
                                              e.jsx(P, { d: _.clock }),
                                              o.time
                                                ? e.jsx("bdi", {
                                                    dir: "ltr",
                                                    children: Ne(o.time),
                                                  })
                                                : "لم يحدد",
                                            ],
                                          }),
                                          (o.sex || o.age) &&
                                            e.jsx("span", {
                                              children: [
                                                o.sex,
                                                o.age ? o.age + " سنة" : "",
                                              ]
                                                .filter(Boolean)
                                                .join(" · "),
                                            }),
                                        ],
                                      }),
                                      o.status === "pending" &&
                                        Tt === o.id &&
                                        e.jsxs("div", {
                                          className: "bk-field",
                                          children: [
                                            e.jsx("span", {
                                              children: "اختار الساعة",
                                            }),
                                            e.jsx("div", {
                                              className: "bk-chips",
                                              children: ft.map((h) =>
                                                e.jsx(
                                                  "button",
                                                  {
                                                    type: "button",
                                                    className:
                                                      "bk-chip" +
                                                      (h === _e ? " on" : ""),
                                                    onClick: () => It(h),
                                                    children: e.jsx("bdi", {
                                                      dir: "ltr",
                                                      children: Ne(h),
                                                    }),
                                                  },
                                                  h,
                                                ),
                                              ),
                                            }),
                                          ],
                                        }),
                                      e.jsxs("div", {
                                        className: "bk-two",
                                        children: [
                                          o.status === "confirmed"
                                            ? e.jsxs("button", {
                                                type: "button",
                                                className:
                                                  "bk-btn bk-btn-light",
                                                onClick: () => m(o.id),
                                                children: [
                                                  e.jsx(P, {
                                                    d: _.send,
                                                    size: 20,
                                                  }),
                                                  "صورة التأكيد",
                                                ],
                                              })
                                            : Tt === o.id
                                              ? e.jsxs("button", {
                                                  type: "button",
                                                  className: "bk-btn bk-btn-go",
                                                  disabled: !_e || We,
                                                  onClick: () => Hs(o.id),
                                                  children: [
                                                    e.jsx(P, {
                                                      d: _.check,
                                                      size: 20,
                                                    }),
                                                    "تأكيد وإنشاء الصورة",
                                                  ],
                                                })
                                              : e.jsxs("button", {
                                                  type: "button",
                                                  className: "bk-btn",
                                                  onClick: () => {
                                                    (Mt(o.id),
                                                      It(o.time || ""));
                                                  },
                                                  children: [
                                                    e.jsx(P, {
                                                      d: _.clock,
                                                      size: 20,
                                                    }),
                                                    "تحديد الموعد",
                                                  ],
                                                }),
                                          e.jsx("button", {
                                            type: "button",
                                            className: "bk-btn bk-btn-light",
                                            onClick: () => He(o.id),
                                            children: "مسح",
                                          }),
                                        ],
                                      }),
                                    ],
                                  },
                                  o.id,
                                ),
                          ),
                      ],
                    },
                    t,
                  ),
                ),
                ot.length > 1 &&
                  e.jsxs("div", {
                    className: "bk-card",
                    children: [
                      e.jsx("h2", {
                        className: "bk-h2",
                        children: "يوم فيه أكتر من استشاري",
                      }),
                      e.jsxs("p", {
                        className: "bk-muted",
                        children: [
                          "يوم ",
                          Y(q),
                          " فيه حالات لـ (",
                          ot.join("، "),
                          "). اختار طريقة الإرسال:",
                        ],
                      }),
                      e.jsxs("div", {
                        className: "bk-chips",
                        children: [
                          e.jsx("button", {
                            type: "button",
                            className:
                              "bk-chip" + (bkCombMode === "per" ? " on" : ""),
                            onClick: () => bkSetMode("per"),
                            children: "كل دكتور لوحده",
                          }),
                          e.jsx("button", {
                            type: "button",
                            className:
                              "bk-chip" + (bkCombMode === "comb" ? " on" : ""),
                            onClick: () => bkSetMode("comb"),
                            children: "صورة واحدة مجمعة",
                          }),
                        ],
                      }),
                      bkCombMode === "comb"
                        ? e.jsxs(e.Fragment, {
                            children: [
                              e.jsxs("button", {
                                type: "button",
                                className: "bk-btn bk-btn-go",
                                style: { marginTop: 12 },
                                onClick: bkCombGen,
                                children: [
                                  e.jsx(P, { d: _.send, size: 20 }),
                                  "إنشاء صورة مجمعة لكل الأطباء",
                                ],
                              }),
                              e.jsx("p", {
                                className: "bk-hint",
                                children:
                                  "الصورة المجمعة فيها كل استشاري ليه حالات اليوم، بحالاته وساعتها، في صورة واحدة.",
                              }),
                              bkCombSkipped > 0
                                ? e.jsxs("p", {
                                    className: "bk-hint",
                                    children: [
                                      "في ",
                                      e.jsx("bdi", {
                                        dir: "ltr",
                                        children: bkCombSkipped,
                                      }),
                                      " حجز لسه مش متأكد ومش داخل في الصورة. أكّده الأول لو عايز يبان.",
                                    ],
                                  })
                                : null,
                            ],
                          })
                        : e.jsx("p", {
                            className: "bk-hint",
                            children:
                              "كل دكتور ليه زر «صورة التأكيد» في كارته فوق.",
                          }),
                      bkCombMsg
                        ? e.jsx("p", {
                            className: "bk-hint",
                            children: bkCombMsg,
                          })
                        : null,
                    ],
                  }),
              ],
            }),
          c === "oplist" &&
            !Ee &&
            e.jsxs(e.Fragment, {
              children: [
                e.jsxs("div", {
                  className: "bk-card",
                  children: [
                    e.jsx("h2", {
                      className: "bk-h2",
                      children: "ليسته المناظير الأسبوعية",
                    }),
                    e.jsx("div", {
                      className: "bk-days",
                      children: Pn.map((t) => {
                        const o = p.find((h) => h.day === t);
                        return e.jsxs(
                          "button",
                          {
                            type: "button",
                            className:
                              "bk-day" + (t === ee && X === Dt(t) ? " on" : ""),
                            onClick: () => At(Dt(t)),
                            children: [
                              t,
                              e.jsx("small", {
                                children: o
                                  ? o.name.replace(/^د\.\s*/, "")
                                  : "—",
                              }),
                            ],
                          },
                          t,
                        );
                      }),
                    }),
                    e.jsxs("label", {
                      className: "bk-field",
                      children: [
                        e.jsx("span", { children: "تاريخ اللستة" }),
                        e.jsx("input", {
                          type: "date",
                          value: X,
                          onChange: (t) => {
                            t.target.value && At(t.target.value);
                          },
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "bk-card",
                  children: [
                    e.jsx("h2", {
                      className: "bk-h2",
                      children: "تصوير الليستة",
                    }),
                    e.jsxs("div", {
                      className: "bk-two",
                      children: [
                        e.jsxs("label", {
                          className: "bk-btn bk-btn-go",
                          style: { cursor: "pointer" },
                          children: [
                            e.jsx(P, { d: _.plus, size: 20 }),
                            "صوّر الليستة",
                            e.jsx("input", {
                              type: "file",
                              accept: "image/*",
                              capture: "environment",
                              style: { display: "none" },
                              onChange: qt,
                            }),
                          ],
                        }),
                        e.jsxs("label", {
                          className: "bk-btn bk-btn-light",
                          style: { cursor: "pointer" },
                          children: [
                            "من المعرض",
                            e.jsx("input", {
                              type: "file",
                              accept: "image/*",
                              style: { display: "none" },
                              onChange: qt,
                            }),
                          ],
                        }),
                      ],
                    }),
                    Ms
                      ? e.jsxs("p", {
                          className: "bk-muted",
                          role: "status",
                          children: [
                            "بقرا الصورة على موبايلك… ",
                            Math.round(Is * 100),
                            "%",
                          ],
                        })
                      : null,
                    Ft
                      ? e.jsx("p", { className: "bk-err", children: Ft })
                      : null,
                    Wt
                      ? e.jsx("p", {
                          className: "bk-muted",
                          role: "status",
                          children: Wt,
                        })
                      : null,
                    V
                      ? e.jsxs("div", {
                          className: "bk-quick",
                          children: [
                            e.jsx("strong", { children: "راجع قبل الاعتماد" }),
                            e.jsx("span", {
                              className: "bk-muted",
                              children:
                                "القراءة الآلية ممكن تغلط، خصوصًا الخط اليدوي. عدّل أي سطر.",
                            }),
                            Ie(Me, p).length
                              ? e.jsxs("p", {
                                  className: "bk-err",
                                  children: [
                                    "سطور مش واضحة ومتحسبتش، راجعها وضيفها بإيدك لو لازم: ",
                                    Ie(Me, p).join(" | "),
                                  ],
                                })
                              : null,
                            Ie(Me, p).length
                              ? e.jsxs("label", {
                                  className: "bk-muted",
                                  children: [
                                    e.jsx("input", {
                                      type: "checkbox",
                                      checked: zt,
                                      onChange: (t) => Ut(t.target.checked),
                                    }),
                                    " راجعت السطور دي وهضيفها بإيدي لو لازم",
                                  ],
                                })
                              : null,
                            e.jsxs("span", {
                              className: "bk-muted",
                              children: [
                                "الإجمالي المقروء: ",
                                V.filter((t) => !t.skip).reduce(
                                  (t, o) =>
                                    t +
                                    o.text
                                      .split(
                                        `
`,
                                      )
                                      .reduce((h, j) => {
                                        const w = j.match(/^\s*([0-9٠-٩]+)/);
                                        return (
                                          h +
                                          (w
                                            ? Number(
                                                w[1].replace(/[٠-٩]/g, (D) =>
                                                  String(
                                                    "٠١٢٣٤٥٦٧٨٩".indexOf(D),
                                                  ),
                                                ),
                                              )
                                            : j.trim()
                                              ? 1
                                              : 0)
                                        );
                                      }, 0),
                                  0,
                                ),
                                " حالة",
                                V.some((t) => t.amb.some((o) => !o.pick))
                                  ? ` + ${V.reduce((t, o) => t + o.amb.filter((h) => !h.pick).length, 0)} سطر مستني اختيارك`
                                  : "",
                              ],
                            }),
                            V.map((t, o) =>
                              e.jsxs(
                                "div",
                                {
                                  className: "bk-field",
                                  children: [
                                    e.jsx("input", {
                                      dir: "rtl",
                                      value: t.name,
                                      placeholder: "اسم الاستشاري",
                                      onChange: (h) =>
                                        Z(
                                          V.map((j, w) =>
                                            w === o
                                              ? { ...j, name: h.target.value }
                                              : j,
                                          ),
                                        ),
                                    }),
                                    !t.skip && t.aliasKey && !Be(t.name)
                                      ? e.jsxs("div", {
                                          className: "bk-field",
                                          children: [
                                            e.jsxs("span", {
                                              className: "bk-muted",
                                              children: [
                                                "اسم الجراح في الصورة بالإنجليزي: ",
                                                t.name,
                                                ". اختار الدكتور المسجل ليه (هيتحفظ للمرة الجاية):",
                                              ],
                                            }),
                                            e.jsxs("select", {
                                              dir: "rtl",
                                              value: "",
                                              onChange: (h) => {
                                                const j = h.target.value;
                                                j &&
                                                  (Ds({
                                                    ...Vt,
                                                    [t.aliasKey]: j,
                                                  }),
                                                  Z(
                                                    V.map((w, D) =>
                                                      D === o
                                                        ? { ...w, name: j }
                                                        : w,
                                                    ),
                                                  ));
                                              },
                                              children: [
                                                e.jsx("option", {
                                                  value: "",
                                                  children: "اختار الدكتور",
                                                }),
                                                p.map((h) =>
                                                  e.jsx(
                                                    "option",
                                                    {
                                                      value: h.name,
                                                      children: h.name,
                                                    },
                                                    h.id,
                                                  ),
                                                ),
                                              ],
                                            }),
                                          ],
                                        })
                                      : null,
                                    !t.skip && !Be(t.name)
                                      ? e.jsxs("div", {
                                          className: "bk-err",
                                          role: "group",
                                          children: [
                                            e.jsx("div", {
                                              children:
                                                "الاسم ده مش من الأطباء المسجلين. صححه، أو أكده، أو استبعد المجموعة دي (مش هتتوزع قبل كده).",
                                            }),
                                            e.jsxs("div", {
                                              className: "bk-two",
                                              children: [
                                                e.jsxs("button", {
                                                  type: "button",
                                                  className:
                                                    "bk-btn bk-btn-light",
                                                  "aria-pressed": t.ok,
                                                  onClick: () =>
                                                    Z(
                                                      V.map((h, j) =>
                                                        j === o
                                                          ? { ...h, ok: !h.ok }
                                                          : h,
                                                      ),
                                                    ),
                                                  children: [
                                                    t.ok ? "✓ " : "",
                                                    "أكد الاسم",
                                                  ],
                                                }),
                                                e.jsx("button", {
                                                  type: "button",
                                                  className:
                                                    "bk-btn bk-btn-light",
                                                  onClick: () =>
                                                    Z(
                                                      V.map((h, j) =>
                                                        j === o
                                                          ? { ...h, skip: !0 }
                                                          : h,
                                                      ),
                                                    ),
                                                  children: "استبعد المجموعة",
                                                }),
                                              ],
                                            }),
                                          ],
                                        })
                                      : null,
                                    t.skip
                                      ? e.jsxs("div", {
                                          className: "bk-err",
                                          role: "group",
                                          children: [
                                            e.jsx("div", {
                                              children:
                                                "المجموعة دي مستبعدة ومش هتتوزع.",
                                            }),
                                            e.jsx("button", {
                                              type: "button",
                                              className: "bk-btn bk-btn-light",
                                              onClick: () =>
                                                Z(
                                                  V.map((h, j) =>
                                                    j === o
                                                      ? { ...h, skip: !1 }
                                                      : h,
                                                  ),
                                                ),
                                              children: "رجّعها",
                                            }),
                                          ],
                                        })
                                      : null,
                                    t.amb.map((h, j) =>
                                      e.jsxs(
                                        "div",
                                        {
                                          className: "bk-err",
                                          role: "group",
                                          children: [
                                            e.jsxs("div", {
                                              children: [
                                                "سطر محتاج اختيارك (مش متحسب لحد ما تختار): ",
                                                h.line,
                                              ],
                                            }),
                                            e.jsxs("div", {
                                              className: "bk-two",
                                              children: [
                                                e.jsxs("button", {
                                                  type: "button",
                                                  className:
                                                    "bk-btn bk-btn-light",
                                                  "aria-pressed":
                                                    h.pick === "count",
                                                  style:
                                                    h.pick === "count"
                                                      ? {
                                                          outline:
                                                            "3px solid #0a7",
                                                        }
                                                      : void 0,
                                                  onClick: () =>
                                                    Z(
                                                      V.map((w, D) =>
                                                        D === o
                                                          ? {
                                                              ...w,
                                                              amb: w.amb.map(
                                                                (T, G) =>
                                                                  G === j
                                                                    ? {
                                                                        ...T,
                                                                        pick: "count",
                                                                      }
                                                                    : T,
                                                              ),
                                                            }
                                                          : w,
                                                      ),
                                                    ),
                                                  children: [h.n, " حالات"],
                                                }),
                                                e.jsx("button", {
                                                  type: "button",
                                                  className:
                                                    "bk-btn bk-btn-light",
                                                  "aria-pressed":
                                                    h.pick === "row",
                                                  style:
                                                    h.pick === "row"
                                                      ? {
                                                          outline:
                                                            "3px solid #0a7",
                                                        }
                                                      : void 0,
                                                  onClick: () =>
                                                    Z(
                                                      V.map((w, D) =>
                                                        D === o
                                                          ? {
                                                              ...w,
                                                              amb: w.amb.map(
                                                                (T, G) =>
                                                                  G === j
                                                                    ? {
                                                                        ...T,
                                                                        pick: "row",
                                                                      }
                                                                    : T,
                                                              ),
                                                            }
                                                          : w,
                                                      ),
                                                    ),
                                                  children:
                                                    "رقم صف (حالة واحدة)",
                                                }),
                                              ],
                                            }),
                                          ],
                                        },
                                        j,
                                      ),
                                    ),
                                    e.jsx("textarea", {
                                      className: "bk-quick-text",
                                      rows: Math.max(
                                        3,
                                        t.text.split(`
`).length,
                                      ),
                                      dir: "rtl",
                                      value: t.text,
                                      onChange: (h) =>
                                        Z(
                                          V.map((j, w) =>
                                            w === o
                                              ? { ...j, text: h.target.value }
                                              : j,
                                          ),
                                        ),
                                    }),
                                  ],
                                },
                                o,
                              ),
                            ),
                            e.jsxs("details", {
                              children: [
                                e.jsx("summary", {
                                  className: "bk-muted",
                                  children: "النص اللي اتقرا",
                                }),
                                e.jsx("pre", {
                                  dir: "rtl",
                                  style: {
                                    whiteSpace: "pre-wrap",
                                    fontSize: 13,
                                  },
                                  children: Me,
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "bk-two",
                              children: [
                                e.jsxs("button", {
                                  type: "button",
                                  className: "bk-btn bk-btn-go",
                                  disabled: Gt,
                                  onClick: As,
                                  children: [
                                    e.jsx(P, { d: _.check, size: 20 }),
                                    "اعتمد ووزّع",
                                  ],
                                }),
                                e.jsx("button", {
                                  type: "button",
                                  className: "bk-btn bk-btn-light",
                                  onClick: () => {
                                    (Z(null), it(""));
                                  },
                                  children: "إلغاء",
                                }),
                              ],
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
                e.jsxs("div", {
                  className: "bk-card",
                  children: [
                    e.jsxs("div", {
                      className: "bk-row",
                      children: [
                        e.jsx("div", {
                          className: "bk-badge",
                          children: e.jsx(P, { d: _.doc }),
                        }),
                        e.jsxs("div", {
                          style: { flex: 1 },
                          children: [
                            e.jsx("h2", {
                              className: "bk-h2",
                              children: de
                                ? de.name
                                : "مفيش دكتور ثابت مسجّل لليوم ده",
                            }),
                            e.jsxs("p", {
                              className: "bk-muted",
                              children: ["ليسته المناظير يوم ", ee],
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "bk-quick",
                      children: [
                        e.jsx("span", {
                          className: "bk-muted",
                          children: "اكتب كل تصنيف وعدده في سطر",
                        }),
                        e.jsx("textarea", {
                          className: "bk-quick-text",
                          rows: 4,
                          dir: "rtl",
                          placeholder: `مثال:
3 معده
2 قولون
1 ERCP`,
                          value: tt,
                          onChange: (t) => st(t.target.value),
                        }),
                      ],
                    }),
                  ],
                }),
                re.map((t, o) =>
                  e.jsxs(
                    "div",
                    {
                      className: "bk-card",
                      children: [
                        e.jsxs("div", {
                          className: "bk-row",
                          children: [
                            e.jsx("div", {
                              className: "bk-badge",
                              children: e.jsx(P, { d: _.doc }),
                            }),
                            e.jsx("div", {
                              style: { flex: 1 },
                              children: e.jsxs("h2", {
                                className: "bk-h2",
                                children: [
                                  "استشاري آخر",
                                  re.length > 1 ? ` · ${o + 1}` : "",
                                ],
                              }),
                            }),
                            e.jsx("button", {
                              type: "button",
                              className: "bk-btn bk-btn-light bk-del",
                              onClick: () => ye(re.filter((h, j) => j !== o)),
                              children: "حذف",
                            }),
                          ],
                        }),
                        e.jsxs("label", {
                          className: "bk-field",
                          children: [
                            e.jsx("span", { children: "اسم الاستشاري" }),
                            e.jsx(
                              ps,
                              {
                                list: "bk-op-docs",
                                dir: "rtl",
                                value: t.name,
                                placeholder: "اختار من الأطباء أو اكتب الاسم",
                                onCommit: (h) =>
                                  ye(
                                    Te.current.map((j, w) =>
                                      w === o
                                        ? {
                                            ...j,
                                            name: h,
                                            text: (() => {
                                              const n = (h || "")
                                                .replace(/[أإآ]/g, "ا")
                                                .replace(/ة/g, "ه")
                                                .replace(/ى/g, "ي")
                                                .replace(/[\s.\u0640]/g, "");
                                              const p =
                                                /عبدالرازق|عبدالرزاق/.test(n)
                                                  ? "TEE"
                                                  : n.includes("محمود") &&
                                                      n.includes("صدر")
                                                    ? "Bronchoscopy"
                                                    : null;
                                              const tx = j.text || "";
                                              return p &&
                                                !tx
                                                  .toLowerCase()
                                                  .includes(p.toLowerCase())
                                                ? (tx.trim()
                                                    ? tx.replace(/\s+$/, "") +
                                                      "\n"
                                                    : "") +
                                                    "1 " +
                                                    p
                                                : tx;
                                            })(),
                                          }
                                        : j,
                                    ),
                                  ),
                              },
                              X + ":n" + o,
                            ),
                          ],
                        }),
                        !(t.name || "").trim() && Oe(t.text || "").length > 0
                          ? e.jsx("p", {
                              className: "bk-err",
                              children:
                                "اكتب اسم الاستشاري الأول عشان تتعمل الصورة.",
                            })
                          : null,
                        e.jsxs("div", {
                          className: "bk-field",
                          children: [
                            e.jsx("span", { children: "الساعة (اختياري)" }),
                            e.jsxs("div", {
                              className: "bk-chips",
                              children: [
                                e.jsx("button", {
                                  type: "button",
                                  className: "bk-chip" + (t.time ? "" : " on"),
                                  onClick: () =>
                                    ye(
                                      Te.current.map((h, j) =>
                                        j === o ? { ...h, time: "" } : h,
                                      ),
                                    ),
                                  children: "غير محدد",
                                }),
                                ft.map((h) =>
                                  e.jsx(
                                    "button",
                                    {
                                      type: "button",
                                      className:
                                        "bk-chip" + (h === t.time ? " on" : ""),
                                      onClick: () =>
                                        ye(
                                          Te.current.map((j, w) =>
                                            w === o ? { ...j, time: h } : j,
                                          ),
                                        ),
                                      children: e.jsx("bdi", {
                                        dir: "ltr",
                                        children: Ne(h),
                                      }),
                                    },
                                    h,
                                  ),
                                ),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "bk-quick",
                          children: [
                            e.jsx("span", {
                              className: "bk-muted",
                              children: "اكتب كل تصنيف وعدده في سطر",
                            }),
                            e.jsx(
                              ps,
                              {
                                multi: !0,
                                className: "bk-quick-text",
                                rows: 3,
                                dir: "rtl",
                                placeholder: `مثال:
2 معده
1 قولون`,
                                value: t.text,
                                onCommit: (h) =>
                                  ye(
                                    Te.current.map((j, w) =>
                                      w === o ? { ...j, text: h } : j,
                                    ),
                                  ),
                              },
                              X + ":t" + o,
                            ),
                            (() => {
                              const n = (t.name || "")
                                .replace(/[أإآ]/g, "ا")
                                .replace(/ة/g, "ه")
                                .replace(/ى/g, "ي")
                                .replace(/[\s.\u0640]/g, "");
                              const w = /عبدالرازق|عبدالرزاق/.test(n)
                                ? "TEE"
                                : n.includes("محمود") && n.includes("صدر")
                                  ? "Bronchoscopy"
                                  : null;
                              return (
                                null &&
                                e.jsx("div", {
                                  className: "bk-chips",
                                  children: e.jsx("button", {
                                    type: "button",
                                    className: "bk-chip",
                                    onClick: () =>
                                      ye(
                                        Te.current.map((j, k) =>
                                          k === o
                                            ? {
                                                ...j,
                                                text:
                                                  ((j.text || "").trim()
                                                    ? (j.text || "").replace(
                                                        /\s+$/,
                                                        "",
                                                      ) + "\n"
                                                    : "") +
                                                  "1 " +
                                                  w,
                                              }
                                            : j,
                                        ),
                                      ),
                                    children: w,
                                  }),
                                })
                              );
                            })(),
                          ],
                        }),
                      ],
                    },
                    o,
                  ),
                ),
                e.jsx("datalist", {
                  id: "bk-op-docs",
                  children: p.map((t) =>
                    e.jsx("option", { value: t.name }, t.id),
                  ),
                }),
                e.jsxs("div", {
                  className: "bk-card",
                  children: [
                    e.jsx("button", {
                      type: "button",
                      className: "bk-btn bk-btn-light",
                      onClick: () => ye([...re, { name: "", text: "" }]),
                      children: "+ إضافة استشاري آخر",
                    }),
                    e.jsxs("button", {
                      type: "button",
                      className: "bk-btn bk-btn-go",
                      disabled: !pe || Rt,
                      onClick: $s,
                      children: [
                        e.jsx(P, { d: _.check, size: 20 }),
                        "حفظ وإنشاء صورة اللستة",
                        pe ? ` (الإجمالي ${pe})` : "",
                      ],
                    }),
                    !pe &&
                      e.jsx("button", {
                        type: "button",
                        className: "bk-btn bk-btn-light",
                        onClick: Ps,
                        children: "لا يوجد حالات اليوم (صورة)",
                      }),
                  ],
                }),
              ],
            }),
          c === "oplist" &&
            Ee &&
            e.jsxs(e.Fragment, {
              children: [
                e.jsx("img", {
                  className: "bk-cardimg",
                  src: Ee,
                  alt: `صورة ليسته المناظير يوم ${ee}`,
                }),
                e.jsx("p", {
                  className: "bk-hint",
                  children:
                    "الصورة جاهزة: اضغط عليها مطولًا لحفظها أو خذ لقطة شاشة لها، وابعتها من واتساب عندك.",
                }),
                e.jsxs("div", {
                  className: "bk-two",
                  children: [
                    e.jsxs("button", {
                      type: "button",
                      className: "bk-btn bk-btn-go",
                      onClick: _s,
                      children: [
                        e.jsx(P, { d: _.send, size: 20 }),
                        "مشاركة على واتساب",
                      ],
                    }),
                    e.jsx("button", {
                      type: "button",
                      className: "bk-btn bk-btn-light",
                      onClick: () => oe(null),
                      children: "تم",
                    }),
                  ],
                }),
                $t ? e.jsx("p", { className: "bk-hint", children: $t }) : null,
              ],
            }),
          bkCombImg &&
            e.jsxs(e.Fragment, {
              children: [
                e.jsx("img", {
                  className: "bk-cardimg",
                  src: bkCombImg,
                  alt: "صورة موعد الإجراء لكل الأطباء",
                }),
                e.jsx("p", {
                  className: "bk-hint",
                  children:
                    "الصورة المجمعة جاهزة: كل الأطباء اللي ليهم حالات اليوم في صورة واحدة. اضغط عليها مطولًا لحفظها أو خذ لقطة شاشة لها، وابعتها من واتساب عندك.",
                }),
                e.jsxs("div", {
                  className: "bk-two",
                  children: [
                    e.jsxs("button", {
                      type: "button",
                      className: "bk-btn bk-btn-go",
                      onClick: bkCombShare,
                      children: [
                        e.jsx(P, { d: _.send, size: 20 }),
                        "مشاركة على واتساب",
                      ],
                    }),
                    e.jsx("button", {
                      type: "button",
                      className: "bk-btn bk-btn-light",
                      onClick: () => bkSetImg(null),
                      children: "تم",
                    }),
                  ],
                }),
                bkCombMsg
                  ? e.jsx("p", { className: "bk-hint", children: bkCombMsg })
                  : null,
              ],
            }),
          I &&
            e.jsxs(e.Fragment, {
              children: [
                ze
                  ? e.jsx("img", {
                      className: "bk-cardimg",
                      src: ze,
                      alt: "صورة تأكيد الموعد",
                    })
                  : I.count && !I.patient
                    ? e.jsxs("div", {
                        className: "bk-ticket",
                        dir: "rtl",
                        children: [
                          e.jsx("img", { src: ht, alt: "مستشفى العربي" }),
                          e.jsxs("div", {
                            className: "bk-ticket-body",
                            children: [
                              e.jsxs("div", {
                                className: "bk-ticket-title",
                                children: [
                                  e.jsx("div", {
                                    className: "bk-badge",
                                    children: e.jsx(P, { d: _.check }),
                                  }),
                                  e.jsx("strong", { children: "موعد الإجراء" }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "bk-tline",
                                children: [
                                  e.jsx("span", { children: "الدكتور" }),
                                  e.jsx("strong", { children: I.doctorName }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "bk-tline",
                                children: [
                                  e.jsx("span", { children: "عدد الحالات" }),
                                  e.jsxs("strong", {
                                    children: [
                                      e.jsx("bdi", {
                                        dir: "ltr",
                                        children: I.count,
                                      }),
                                      " ",
                                      I.count === 1 ? "حالة" : "حالات",
                                    ],
                                  }),
                                ],
                              }),
                              I.parts
                                ? I.parts.map((t) =>
                                    e.jsxs(
                                      "div",
                                      {
                                        className: "bk-tline",
                                        children: [
                                          e.jsx("span", { children: t.proc }),
                                          e.jsxs("strong", {
                                            children: [
                                              e.jsx("bdi", {
                                                dir: "ltr",
                                                children: t.count,
                                              }),
                                              " ",
                                              t.count === 1 ? "حالة" : "حالات",
                                            ],
                                          }),
                                        ],
                                      },
                                      t.proc,
                                    ),
                                  )
                                : I.proc
                                  ? e.jsxs("div", {
                                      className: "bk-tline",
                                      children: [
                                        e.jsx("span", {
                                          children: "تصنيف الحالات",
                                        }),
                                        e.jsx("strong", { children: I.proc }),
                                      ],
                                    })
                                  : null,
                              e.jsxs("div", {
                                className: "bk-tline",
                                children: [
                                  e.jsx("span", { children: "اليوم" }),
                                  e.jsxs("strong", {
                                    children: [
                                      Y(I.day),
                                      " ",
                                      e.jsxs("bdi", {
                                        dir: "ltr",
                                        children: [
                                          I.day.slice(8),
                                          "/",
                                          I.day.slice(5, 7),
                                          "/",
                                          I.day.slice(0, 4),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "bk-tline",
                                style: { borderBottom: 0 },
                                children: [
                                  e.jsx("span", { children: "المكان" }),
                                  e.jsx("strong", {
                                    children: "وحدة المناظير · مستشفى العربي",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "bk-ticket-foot",
                            dir: "ltr",
                            children: [
                              e.jsx("strong", { children: "H.N.Endoscopy" }),
                              "MR.Mohamed Taha",
                            ],
                          }),
                        ],
                      })
                    : e.jsxs("div", {
                        className: "bk-ticket",
                        dir: "rtl",
                        children: [
                          e.jsx("img", { src: ht, alt: "مستشفى العربي" }),
                          e.jsxs("div", {
                            className: "bk-ticket-body",
                            children: [
                              e.jsxs("div", {
                                className: "bk-ticket-title",
                                children: [
                                  e.jsx("div", {
                                    className: "bk-badge",
                                    children: e.jsx(P, { d: _.check }),
                                  }),
                                  e.jsx("strong", { children: "موعد الإجراء" }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "bk-tline",
                                children: [
                                  e.jsx("span", { children: "المريض" }),
                                  e.jsx("strong", { children: I.patient }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "bk-tline",
                                children: [
                                  e.jsx("span", { children: "الدكتور" }),
                                  e.jsx("strong", { children: I.doctorName }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "bk-tline",
                                children: [
                                  e.jsx("span", { children: "نوع المنظار" }),
                                  e.jsx("strong", { children: I.proc }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "bk-tline",
                                children: [
                                  e.jsx("span", { children: "اليوم" }),
                                  e.jsxs("strong", {
                                    children: [
                                      Y(I.day),
                                      " ",
                                      e.jsxs("bdi", {
                                        dir: "ltr",
                                        children: [
                                          I.day.slice(8),
                                          "/",
                                          I.day.slice(5, 7),
                                          "/",
                                          I.day.slice(0, 4),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "bk-tline",
                                children: [
                                  e.jsx("span", { children: "الساعة" }),
                                  e.jsx("strong", {
                                    children: e.jsx("bdi", {
                                      dir: "ltr",
                                      children: Ne(I.time),
                                    }),
                                  }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "bk-tline",
                                style: { borderBottom: 0 },
                                children: [
                                  e.jsx("span", { children: "المكان" }),
                                  e.jsx("strong", {
                                    children: "وحدة المناظير · مستشفى العربي",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "bk-ticket-foot",
                            dir: "ltr",
                            children: [
                              e.jsx("strong", { children: "H.N.Endoscopy" }),
                              "MR.Mohamed Taha",
                            ],
                          }),
                        ],
                      }),
                e.jsx("p", {
                  className: "bk-hint",
                  children:
                    "الصورة جاهزة: اضغط عليها مطولًا لحفظها أو خذ لقطة شاشة لها، وابعتها للدكتور من واتساب عندك.",
                }),
                e.jsxs("div", {
                  className: "bk-two",
                  children: [
                    e.jsxs("button", {
                      type: "button",
                      className: "bk-btn bk-btn-go",
                      onClick: Ls,
                      children: [
                        e.jsx(P, { d: _.send, size: 20 }),
                        "مشاركة على واتساب",
                      ],
                    }),
                    e.jsx("button", {
                      type: "button",
                      className: "bk-btn bk-btn-light",
                      onClick: () => {
                        (m(null), n("doctors"), g(null));
                      },
                      children: "الشاشة الرئيسية",
                    }),
                  ],
                }),
                ts ? e.jsx("p", { className: "bk-hint", children: ts }) : null,
                e.jsx("button", {
                  type: "button",
                  className: "bk-btn bk-btn-light",
                  onClick: () => m(null),
                  children: "تم",
                }),
              ],
            }),
          e.jsxs("footer", {
            className: "bk-credit",
            dir: "ltr",
            children: [
              e.jsx("img", { src: Qe, alt: "" }),
              e.jsxs("div", {
                className: "bk-credit-text",
                children: [
                  e.jsx("span", {
                    className: "bk-credit-label",
                    children: "Designed by",
                  }),
                  e.jsx("strong", { children: "Mr. Mohamed Taha" }),
                ],
              }),
              e.jsx("span", {
                className: "bk-credit-org",
                children: "H.N. Endoscopy",
              }),
            ],
          }),
        ],
      });
}
class __EB extends f.Component {
  constructor(t) {
    (super(t), (this.state = { bad: !1 }));
  }
  static getDerivedStateFromError(t) {
    window.__EBERR = String((t && (t.stack || t.message)) || t);
    return { bad: !0 };
  }
  render() {
    return this.state.bad
      ? e.jsxs("div", {
          className: "bk-card",
          style: { margin: 16, padding: 16, textAlign: "right" },
          children: [
            e.jsx("h2", {
              className: "bk-h2",
              children: "حصل خطأ غير متوقع في الصفحة",
            }),
            e.jsx("p", {
              className: "bk-muted",
              children:
                "الحجوزات المحفوظة مش اتأثرت. اضغط إعادة التحميل وكمل عادي.",
            }),
            e.jsx("pre", {
              dir: "ltr",
              style: { whiteSpace: "pre-wrap", fontSize: 11 },
              children: String(window.__EBERR || ""),
            }),
            e.jsx("button", {
              type: "button",
              className: "bk-btn bk-btn-go",
              onClick: () => window.location.reload(),
              children: "إعادة التحميل",
            }),
          ],
        })
      : this.props.children;
  }
}
Vs(document.getElementById("root")).render(
  e.jsx(__EB, { children: e.jsx(Fn, {}) }),
);
