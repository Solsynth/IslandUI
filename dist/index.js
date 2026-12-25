import { Fragment as e, TransitionGroup as t, computed as n, createBlock as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createStaticVNode as s, createTextVNode as c, createVNode as l, defineComponent as u, inject as d, mergeModels as f, mergeProps as p, nextTick as m, normalizeClass as h, normalizeStyle as g, onBeforeUnmount as _, onMounted as v, openBlock as y, provide as b, reactive as x, readonly as S, ref as C, renderList as w, renderSlot as T, resolveComponent as E, resolveDynamicComponent as D, toDisplayString as O, unref as k, useAttrs as A, useId as j, useModel as M, useSlots as ee, vShow as te, watch as N, withCtx as P, withDirectives as ne, withModifiers as F } from "vue";
import { Archive16 as re, ArrowUp16 as ie, Checkmark16 as ae, ChevronRight16 as oe, Close16 as se, Code16 as ce, Copy16 as le, DataBase16 as ue, DataTable16 as de, Document16 as fe, DocumentBlank16 as pe, DocumentPdf16 as me, Folder16 as he, Image16 as ge, Moon16 as _e, Music16 as et, Plug16 as tt, PresentationFile16 as nt, Renew16 as rt, Search16 as it, Sun16 as at, Upload16 as ot, User16 as st, Video16 as ct, WarningAlt16 as lt } from "@carbon/icons-vue";
// \0rolldown/runtime.js
var ut = Object.defineProperty, dt = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) ut(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || ut(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, ft = ["src", "alt"], pt = {
	key: 1,
	class: "font-semibold",
	"aria-hidden": "true"
}, mt = /* @__PURE__ */ u({
	__name: "UserAvatar",
	props: {
		src: {},
		name: {},
		size: { default: "sm" },
		square: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, i = C(null), o = n(() => !!t.src && i.value !== t.src), s = n(() => ({
			xs: "size-5 text-[9px]",
			sm: "size-7 text-[10px]",
			md: "size-9 text-xs",
			lg: "size-12 text-sm"
		})[t.size]), c = n(() => (t.name ?? "").trim().split(/\s+/).filter(Boolean).slice(0, 2).map((e) => e[0].toUpperCase()).join(""));
		return (t, n) => (y(), a("span", { class: h(["grid shrink-0 place-items-center overflow-hidden bg-base-300/50 select-none", [
			s.value,
			e.square ? "rounded-mark" : "rounded-full",
			o.value ? "" : "text-dim"
		]]) }, [o.value ? (y(), a("img", {
			key: 0,
			src: e.src,
			alt: e.name ?? "",
			class: "h-full w-full object-cover",
			loading: "lazy",
			decoding: "async",
			onError: n[0] ||= (t) => i.value = e.src ?? null
		}, null, 40, ft)) : c.value ? (y(), a("span", pt, O(c.value), 1)) : (y(), r(k(st), {
			key: 2,
			"aria-hidden": "true"
		}))], 2));
	}
}), ht = ["open"], I = [
	"title",
	"aria-label",
	"aria-expanded"
], L = ["src"], gt = ["aria-label"], _t = {
	class: "account-menu-identity",
	role: "none"
}, R = { class: "account-menu-name" }, en = { class: "account-menu-handle" }, tn = ["href"], nn = { role: "none" }, rn = ["href"], an = /* @__PURE__ */ u({
	__name: "AccountMenu",
	props: {
		account: { default: null },
		signInUrl: { default: "" },
		items: { default: () => [] },
		signInLabel: { default: "Sign in" },
		signOutLabel: { default: "Sign out" }
	},
	emits: ["signout"],
	setup(t, { emit: s }) {
		let c = t, l = s, u = E("RouterLink"), d = n(() => u), f = C(null), p = C(!1), m = C(null), g = n(() => !!c.account?.avatar && m.value !== c.account?.avatar);
		function b() {
			p.value = !p.value;
		}
		function x() {
			p.value = !1;
		}
		function S(e) {
			p.value && !f.value?.contains(e.target) && x();
		}
		function T(e) {
			e.key === "Escape" && p.value && x();
		}
		function k() {
			x(), l("signout");
		}
		return N(() => c.account?.handle, () => {
			m.value = null, x();
		}), v(() => {
			document.addEventListener("click", S), document.addEventListener("keydown", T);
		}), _(() => {
			document.removeEventListener("click", S), document.removeEventListener("keydown", T);
		}), (t, n) => c.account ? (y(), a("details", {
			key: 0,
			ref_key: "menu",
			ref: f,
			class: "dropdown dropdown-end account-menu",
			open: p.value
		}, [o("summary", {
			class: "account-trigger flex items-center rounded-control p-0.5",
			title: c.account.name,
			"aria-label": c.account.name,
			"aria-haspopup": "menu",
			"aria-expanded": p.value,
			onClick: F(b, ["prevent"])
		}, [g.value ? (y(), a("img", {
			key: 0,
			src: c.account.avatar,
			alt: "",
			class: "account-avatar",
			onError: n[0] ||= (e) => m.value = c.account.avatar ?? null
		}, null, 40, L)) : (y(), r(mt, {
			key: 1,
			name: c.account.name,
			size: "sm"
		}, null, 8, ["name"]))], 8, I), p.value ? (y(), a("ul", {
			key: 0,
			class: "menu-plate dropdown-content account-menu-list z-50 mt-2",
			role: "menu",
			"aria-label": c.account.name
		}, [
			o("li", _t, [o("p", R, O(c.account.name), 1), o("p", en, "@" + O(c.account.handle), 1)]),
			(y(!0), a(e, null, w(c.items, (e) => (y(), a("li", {
				key: e.key,
				role: "none"
			}, [e.to && e.external ? (y(), a("a", {
				key: 0,
				href: e.to,
				target: "_blank",
				rel: "noopener noreferrer",
				class: h(["menu-row", { "menu-row-danger": e.danger }]),
				role: "menuitem",
				onClick: x
			}, [e.icon ? (y(), r(D(e.icon), {
				key: 0,
				class: "menu-row-icon",
				"aria-hidden": "true"
			})) : i("", !0), o("span", null, O(e.label), 1)], 10, tn)) : e.to ? (y(), r(D(d.value), {
				key: 1,
				to: e.to,
				class: h(["menu-row", { "menu-row-danger": e.danger }]),
				role: "menuitem",
				onClick: x
			}, {
				default: P(() => [e.icon ? (y(), r(D(e.icon), {
					key: 0,
					class: "menu-row-icon",
					"aria-hidden": "true"
				})) : i("", !0), o("span", null, O(e.label), 1)]),
				_: 2
			}, 1032, ["to", "class"])) : (y(), a("button", {
				key: 2,
				type: "button",
				class: h(["menu-row", { "menu-row-danger": e.danger }]),
				role: "menuitem",
				onClick: x
			}, [e.icon ? (y(), r(D(e.icon), {
				key: 0,
				class: "menu-row-icon",
				"aria-hidden": "true"
			})) : i("", !0), o("span", null, O(e.label), 1)], 2))]))), 128)),
			n[1] ||= o("li", {
				class: "menu-sep",
				role: "separator"
			}, null, -1),
			o("li", nn, [o("button", {
				type: "button",
				class: "menu-row menu-row-danger",
				role: "menuitem",
				onClick: k
			}, O(c.signOutLabel), 1)])
		], 8, gt)) : i("", !0)], 8, ht)) : c.signInUrl ? (y(), a("a", {
			key: 1,
			href: c.signInUrl,
			class: "btn btn-primary btn-xs"
		}, O(c.signInLabel), 9, rn)) : i("", !0);
	}
}), on = { class: "mx-auto flex h-14 w-full max-w-7xl items-center gap-4 px-page sm:px-page-wide" }, sn = {
	key: 0,
	class: "flex shrink-0 items-center gap-2.5"
}, cn = { class: "flex min-w-0 flex-1 items-center gap-2" }, ln = {
	key: 1,
	class: "flex shrink-0 items-center gap-1.5"
}, un = /* @__PURE__ */ u({
	__name: "AppBar",
	props: {
		sticky: {
			type: Boolean,
			default: !0
		},
		claimed: { default: "scroll" }
	},
	setup(e) {
		let t = e, r = C(!1), s = n(() => t.claimed === "always" || t.sticky && t.claimed === "scroll" && r.value), c = !1;
		function l() {
			r.value = window.scrollY > 4;
		}
		return v(() => {
			typeof window < "u" && t.sticky && t.claimed === "scroll" && (c = !0, l(), window.addEventListener("scroll", l, { passive: !0 }));
		}), _(() => {
			c && typeof window < "u" && window.removeEventListener("scroll", l);
		}), (e, n) => (y(), a("header", { class: h(["app-bar", {
			"app-bar-static": !t.sticky,
			"is-claimed": s.value
		}]) }, [o("div", on, [
			e.$slots.start ? (y(), a("div", sn, [T(e.$slots, "start")])) : i("", !0),
			o("div", cn, [T(e.$slots, "default")]),
			e.$slots.actions ? (y(), a("div", ln, [T(e.$slots, "actions")])) : i("", !0)
		])], 2));
	}
}), dn = { class: "app-nav scrollbar-none" }, fn = /* @__PURE__ */ u({
	__name: "AppBarNav",
	props: { items: {} },
	emits: ["select"],
	setup(t, { emit: s }) {
		let c = t, l = s, u = E("RouterLink"), d = n(() => u), f = n(() => c.items.filter((e) => e.visible !== !1));
		return (t, n) => (y(), a("nav", dn, [(y(!0), a(e, null, w(f.value, (e) => (y(), r(D(e.to ? d.value : "button"), {
			key: e.key,
			class: h(["nav-tab", { "nav-tab-active": e.active }]),
			to: e.to,
			type: e.to ? void 0 : "button",
			"aria-current": e.active ? "page" : void 0,
			"active-class": e.to ? "nav-tab-active" : void 0,
			onClick: (t) => l("select", e)
		}, {
			default: P(() => [e.icon ? (y(), r(D(e.icon), {
				key: 0,
				class: "nav-tab-icon",
				"aria-hidden": "true"
			})) : i("", !0), o("span", null, O(e.label), 1)]),
			_: 2
		}, 1032, [
			"class",
			"to",
			"type",
			"aria-current",
			"active-class",
			"onClick"
		]))), 128))]));
	}
}), pn = ["src"], mn = /* @__PURE__ */ u({
	__name: "AppMark",
	props: {
		src: { default: null },
		name: { default: "" },
		size: { default: 44 },
		shape: { default: "chip" }
	},
	setup(e) {
		let t = e, i = C(null), o = n(() => t.src && i.value !== t.src ? t.src : ""), s = n(() => {
			let e = (t.name ?? "").trim().split(/[\s\-_.]+/).filter(Boolean);
			return e.length ? e.length >= 2 ? (e[0].slice(0, 1) + e[1].slice(0, 1)).toUpperCase() : e[0].slice(0, 2).toUpperCase() : "";
		}), c = n(() => ({
			width: `${t.size}px`,
			height: `${t.size}px`
		})), l = n(() => ({
			chip: "rounded-chip",
			mark: "rounded-mark",
			round: "rounded-full"
		})[t.shape]);
		return (n, u) => o.value ? (y(), a("img", {
			key: 0,
			src: o.value,
			alt: "",
			style: g(c.value),
			class: h(["shrink-0 object-cover", l.value]),
			onError: u[0] ||= (t) => i.value = e.src ?? null
		}, null, 46, pn)) : (y(), a("span", {
			key: 1,
			style: g(c.value),
			class: h(["flex shrink-0 items-center justify-center bg-base-300/60 select-none", [l.value, s.value ? "text-base-content" : "text-faint"]]),
			"aria-hidden": "true"
		}, [s.value ? (y(), a("span", {
			key: 0,
			class: "font-sans font-semibold",
			style: g({ fontSize: `${Math.round(t.size * .36)}px` })
		}, O(s.value), 5)) : (y(), r(k(tt), { key: 1 }))], 6));
	}
}), hn = "island:shell-collapsed", gn = {
	key: 0,
	class: "app-shell-titlebar"
}, _n = { class: "app-shell-body" }, er = { class: "app-shell-drawer-head" }, tr = { class: "app-shell-sidebar-body" }, nr = {
	key: 0,
	class: "app-shell-sidebar-footer"
}, rr = { class: "app-shell-content" }, ir = /* @__PURE__ */ u({
	__name: "AppShell",
	props: {
		sidebarOpen: {
			type: Boolean,
			default: !1
		},
		collapsed: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:sidebarOpen", "update:collapsed"],
	setup(e, { emit: t }) {
		let r = e, s = t;
		b(hn, n(() => r.collapsed));
		function c() {
			r.sidebarOpen && s("update:sidebarOpen", !1);
		}
		function u(e) {
			e.key === "Escape" && r.sidebarOpen && (e.preventDefault(), c());
		}
		let d = null;
		function f(e) {
			typeof document < "u" && (e ? (d === null && (d = document.body.style.overflow), document.body.style.overflow = "hidden") : d !== null && (document.body.style.overflow = d, d = null));
		}
		return N(() => r.sidebarOpen, (e) => f(e), { immediate: !0 }), v(() => {
			document.addEventListener("keydown", u);
		}), _(() => {
			document.removeEventListener("keydown", u), f(!1);
		}), (t, n) => (y(), a("div", { class: h(["app-shell", { "is-collapsed": e.collapsed }]) }, [t.$slots.titlebar ? (y(), a("header", gn, [T(t.$slots, "titlebar")])) : i("", !0), o("div", _n, [
			t.$slots.sidebar || t.$slots.sidebarFooter ? (y(), a("aside", {
				key: 0,
				class: h(["app-shell-sidebar", {
					"is-open": e.sidebarOpen,
					"is-collapsed": e.collapsed
				}]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Sidebar"
			}, [
				o("div", er, [n[0] ||= o("span", { class: "app-shell-drawer-label" }, "Navigation", -1), o("button", {
					type: "button",
					class: "app-shell-close",
					"aria-label": "Close sidebar",
					onClick: c
				}, [l(k(se), { "aria-hidden": "true" })])]),
				o("div", tr, [T(t.$slots, "sidebar")]),
				t.$slots.sidebarFooter ? (y(), a("div", nr, [T(t.$slots, "sidebarFooter")])) : i("", !0)
			], 2)) : i("", !0),
			e.sidebarOpen ? (y(), a("button", {
				key: 1,
				type: "button",
				class: "app-shell-backdrop",
				"aria-label": "Close sidebar",
				onClick: c
			})) : i("", !0),
			o("main", rr, [T(t.$slots, "default")])
		])], 2));
	}
}), z = {
	driveBaseUrl: "https://api.solian.app",
	stickerBaseUrl: "https://api.solian.app"
};
function ar(e) {
	return z = {
		...z,
		...e
	}, { ...z };
}
function or() {
	return { ...z };
}
// src/lib/files.ts
var sr = [
	"jpg",
	"jpeg",
	"png",
	"gif",
	"webp",
	"bmp",
	"svg",
	"ico",
	"avif"
], cr = [
	"mp4",
	"webm",
	"ogg",
	"mov",
	"mkv",
	"avi",
	"flv",
	"m4v",
	"3gp"
], lr = [
	"mp3",
	"wav",
	"ogg",
	"m4a",
	"flac",
	"aac",
	"wma",
	"opus"
], ur = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i;
function dr(e) {
	if (typeof e == "number" && Number.isFinite(e) && e > 0) return e;
	if (typeof e == "string" && e.trim() !== "") {
		let t = Number(e);
		if (Number.isFinite(t) && t > 0) return t;
	}
	return null;
}
function fr(e, t) {
	if (!e) return "";
	let n = `${or().driveBaseUrl.replace(/\/+$/, "")}/drive/files/${encodeURIComponent(e)}`;
	return t === "thumbnail" ? `${n}?thumbnail=true` : n;
}
function pr(e, t) {
	if (!e) return "";
	let n = typeof e.url == "string" ? e.url.trim() : "";
	return n && ur.test(n) ? n : e.id ? fr(e.id, t) : n;
}
function mr(e, t) {
	let n = (e ?? "").trim().toLowerCase();
	if (n.startsWith("image/")) return "image";
	if (n.startsWith("video/")) return "video";
	if (n.startsWith("audio/")) return "audio";
	if (!n || n === "application/octet-stream") {
		let e = function(e) {
			let t = e.split(/[?#]/)[0] ?? "", n = t.lastIndexOf(".");
			return n >= 0 ? t.slice(n + 1).toLowerCase() : "";
		}(t ?? "");
		if (sr.includes(e)) return "image";
		if (cr.includes(e)) return "video";
		if (lr.includes(e)) return "audio";
	}
	return "file";
}
function hr(e) {
	if (!e) return;
	if (typeof e.blurhash == "string" && e.blurhash) return e.blurhash;
	let t = e.fileMeta?.blurhash;
	if (typeof t == "string" && t) return t;
}
function gr(e) {
	let t = e?.fileMeta, n = dr(t?.width), r = dr(t?.height);
	return n && r ? n / r : dr(t?.ratio) || 4 / 3;
}
// src/lib/lightbox.ts
var B = x({
	isOpen: !1,
	attachments: [],
	currentIndex: 0
});
function _r() {
	return {
		state: S(B),
		open: function(e, t = 0) {
			B.attachments = e, B.currentIndex = Math.max(0, Math.min(t, Math.max(0, e.length - 1))), B.isOpen = e.length > 0;
		},
		close: function() {
			B.isOpen = !1;
		},
		setCurrentIndex: function(e) {
			e >= 0 && e < B.attachments.length && (B.currentIndex = e);
		}
	};
}
// node_modules/unlazy/dist/png-QEm-RDi7.js
function ei(e, t, n) {
	let r = e * 4 + 1, i = 6 + t * (5 + r), a = [
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10,
		0,
		0,
		0,
		13,
		73,
		72,
		68,
		82,
		0,
		0,
		e >> 8,
		e & 255,
		0,
		0,
		t >> 8,
		t & 255,
		8,
		6,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		i >>> 24,
		i >> 16 & 255,
		i >> 8 & 255,
		i & 255,
		73,
		68,
		65,
		84,
		120,
		1
	], o = [
		0,
		498536548,
		997073096,
		651767980,
		0x76dc4190,
		0x6b6b51f4,
		0x4db26158,
		0x5005713c,
		-306674912,
		-0xff06cbc,
		-690576408,
		-882789492,
		-0x649b3d50,
		-0x792c2d2c,
		-0x5ff51d88,
		-0x42420de4
	], s = 1, c = 0;
	for (let e = 0, i = 0, o = r - 1; e < t; e++, o += r - 1) for (a.push(e + 1 < t ? 0 : 1, r & 255, r >> 8, ~r & 255, r >> 8 ^ 255, 0), c = (c + s) % 65521; i < o; i++) {
		let e = n[i] & 255;
		a.push(e), s = (s + e) % 65521, c = (c + s) % 65521;
	}
	a.push(c >> 8, c & 255, s >> 8, s & 255, 0, 0, 0, 0, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130);
	for (let [e, t] of [[12, 29], [37, 41 + i]]) {
		let n = -1;
		for (let r = e; r < t; r++) n ^= a[r], n = n >>> 4 ^ o[n & 15], n = n >>> 4 ^ o[n & 15];
		n = ~n, a[t++] = n >>> 24, a[t++] = n >> 16 & 255, a[t++] = n >> 8 & 255, a[t++] = n & 255;
	}
	return `data:image/png;base64,${globalThis.btoa(String.fromCharCode(...a))}`;
}
// node_modules/unlazy/dist/blurhash-wDyOVxBX.js
var ti = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%*+,-.:;=?@[]^_{|}~", ni = (e, t, n) => {
	let r = 0;
	for (; t < n;) r = r * 83 + ti.indexOf(e[t++]);
	return r;
}, ri = Math.pow, ii = Math.PI, ai = 3294.6, oi = 269.025, si = (e) => e > 10.31475 ? ri(e / oi + .052132, 2.4) : e / ai, ci = (e) => ~~(e > 1227e-8 ? oi * ri(e, .416666) - 13.025 : e * ai + 1), li = 4096, ui = /* @__PURE__ */ new Uint8ClampedArray(4097);
for (let e = 0; e <= li; e++) ui[e] = ci(e / li);
var di = (e) => e <= 0 ? 0 : e >= 1 ? 255 : ui[e * li + .5 | 0], fi = (e) => (e < 0 ? -1 : 1) * e * e, pi = (e) => {
	for (e += ii / 2; e > ii;) e -= ii * 2;
	let t = 1.27323954 * e - .405284735 * fi(e);
	return .225 * (fi(t) - t) + t;
};
function mi(e, t, n, r) {
	let i = ni(e, 0, 1), a = i % 9 + 1, o = ~~(i / 9) + 1, s = a * o, c, l, u, d, f, p, m, h, g, _, v, y, b = (ni(e, 1, 2) + 1) / 13446 * (r | 1), x = new Float64Array(s * 3), S = function(e) {
		let t = ni(e, 2, 6);
		return [
			t >> 16,
			t >> 8 & 255,
			t & 255
		];
	}(e);
	for (c = 0; c < 3; c++) x[c] = si(S[c]);
	for (c = 1; c < s; c++) y = ni(e, 4 + c * 2, 6 + c * 2), x[c * 3] = fi(~~(y / 361) - 9) * b, x[c * 3 + 1] = fi(~~(y / 19) % 19 - 9) * b, x[c * 3 + 2] = fi(y % 19 - 9) * b;
	let C = new Float64Array(o * n), w = new Float64Array(a * t);
	for (l = 0; l < o; l++) for (d = 0; d < n; d++) C[l * n + d] = pi(ii * d * l / n);
	for (c = 0; c < a; c++) for (u = 0; u < t; u++) w[c * t + u] = pi(ii * u * c / t);
	let T = t * 4, E = new Uint8ClampedArray(T * n), D = new Float64Array(a * 3);
	for (d = 0; d < n; d++) {
		for (c = 0; c < a; c++) {
			for (l = f = p = m = 0; l < o; l++) g = C[l * n + d], _ = (c + l * a) * 3, f += x[_] * g, p += x[_ + 1] * g, m += x[_ + 2] * g;
			D[c * 3] = f, D[c * 3 + 1] = p, D[c * 3 + 2] = m;
		}
		for (u = 0; u < t; u++) {
			for (c = f = p = m = 0; c < a; c++) h = w[c * t + u], _ = c * 3, f += D[_] * h, p += D[_ + 1] * h, m += D[_ + 2] * h;
			v = 4 * u + d * T, E[v] = di(f), E[v + 1] = di(p), E[v + 2] = di(m), E[v + 3] = 255;
		}
	}
	return E;
}
var hi = "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3C/svg%3E";
function gi(e, { ratio: t = 1, size: n = 32 } = {}) {
	let { width: r, height: i } = function(e, t) {
		let n = e >= 1;
		return {
			width: n ? t : Math.round(t * e),
			height: n ? Math.round(t / e) : t
		};
	}(t, Math.min(n, 100));
	return ei(r, i, mi(e, r, i));
}
// node_modules/unlazy/dist/thumbhash-Vfsy7Sic.js
function _i(e) {
	let { PI: t, min: n, max: r, cos: i, round: a } = Math, o = e[0] | e[1] << 8 | e[2] << 16, s = e[3] | e[4] << 8, c = (o & 63) / 63, l = (o >> 6 & 63) / 31.5 - 1, u = (o >> 12 & 63) / 31.5 - 1, d = (o >> 18 & 31) / 31, f = o >> 23, p = (s >> 3 & 63) / 63, m = (s >> 9 & 63) / 63, h = s >> 15, g = r(3, h ? f ? 5 : 7 : s & 7), _ = r(3, h ? s & 7 : f ? 5 : 7), v = f ? (e[5] & 15) / 15 : 1, y = (e[5] >> 4) / 15, b = f ? 6 : 5, x = 0, S = (t, n, r) => {
		let i = [];
		for (let a = 0; a < n; a++) for (let o = +!a; o * n < t * (n - a); o++) i.push(((e[b + (x >> 1)] >> ((x++ & 1) << 2) & 15) / 7.5 - 1) * r);
		return i;
	}, C = S(g, _, d), w = S(3, 3, p * 1.25), T = S(3, 3, m * 1.25), E = f && S(5, 5, y), D = function(e) {
		let t = e[3], n = e[2] & 128, r = e[4] & 128;
		return (r ? n ? 5 : 7 : t & 7) / (r ? t & 7 : n ? 5 : 7);
	}(e), O = a(D > 1 ? 32 : 32 * D), k = a(D > 1 ? 32 / D : 32), A = new Uint8Array(O * k * 4), j = [], M = [];
	for (let e = 0, a = 0; e < k; e++) for (let o = 0; o < O; o++, a += 4) {
		let s = c, d = l, p = u, m = v;
		for (let e = 0, n = r(g, f ? 5 : 3); e < n; e++) j[e] = i(t / O * (o + .5) * e);
		for (let n = 0, a = r(_, f ? 5 : 3); n < a; n++) M[n] = i(t / k * (e + .5) * n);
		for (let e = 0, t = 0; e < _; e++) for (let n = +!e, r = M[e] * 2; n * _ < g * (_ - e); n++, t++) s += C[t] * j[n] * r;
		for (let e = 0, t = 0; e < 3; e++) for (let n = +!e, r = M[e] * 2; n < 3 - e; n++, t++) {
			let e = j[n] * r;
			d += w[t] * e, p += T[t] * e;
		}
		if (f) for (let e = 0, t = 0; e < 5; e++) for (let n = +!e, r = M[e] * 2; n < 5 - e; n++, t++) m += E[t] * j[n] * r;
		let h = s - 2 / 3 * d, y = (3 * s - h + p) / 2, b = y - p;
		A[a] = r(0, 255 * n(1, y)), A[a + 1] = r(0, 255 * n(1, b)), A[a + 2] = r(0, 255 * n(1, h)), A[a + 3] = r(0, 255 * n(1, m));
	}
	return {
		w: O,
		h: k,
		rgba: A
	};
}
function ea(e) {
	let { w: t, h: n, rgba: r } = _i(function(e) {
		return Uint8Array.from(globalThis.atob(e.replaceAll("-", "+").replaceAll("_", "/")), (e) => e.charCodeAt(0));
	}(e));
	return ei(t, n, r);
}
// node_modules/unlazy/dist/index.js
function ta({ src: e, srcSet: t, sources: n = [], autoSizes: r = !1, blurhash: i, thumbhash: a, placeholderSrc: o, placeholderSize: s, preload: c = !1, loading: l, lazyLoad: u = !0 }) {
	let d = l === "eager" && !r && u, f = !u && !c, p = r ? "auto" : void 0, m = {
		...d ? {
			src: e,
			srcset: t
		} : {
			...o !== void 0 && { src: o },
			"data-src": e,
			"data-srcset": t,
			"data-sizes": p
		},
		loading: l || (f ? "eager" : "lazy")
	}, h = n.map((e) => ({
		type: e.type,
		media: e.media,
		width: e.width,
		height: e.height,
		...d ? {
			srcset: e.srcSet,
			sizes: e.sizes
		} : {
			"data-srcset": e.srcSet,
			...e.sizes && e.sizes !== "auto" ? { sizes: e.sizes } : { "data-sizes": e.sizes || p }
		}
	})), g = {
		hash: a || i,
		hashType: a ? "thumbhash" : "blurhash",
		placeholderSize: s,
		updateSizesOnResize: r,
		preload: c,
		hold: f
	};
	return {
		image: m,
		sources: h,
		lazyLoadOptions: g,
		loadKey: JSON.stringify([
			m,
			h,
			g
		])
	};
}
var na = 0;
function ra(e, t = "") {
	return `${e}#${t}${++na}`;
}
var ia = typeof window < "u" && (!("onscroll" in window) || function(e) {
	return /bot|crawl|spider/i.test(e);
}(navigator.userAgent));
function aa(e) {
	return typeof e == "string" ? [...document.querySelectorAll(e)] : e instanceof Element ? [e] : [...e];
}
function oa(e, t) {
	let n, r = () => {
		clearTimeout(n), n = void 0;
	};
	return Object.assign((...i) => {
		r(), n = setTimeout(() => {
			n = void 0, e(...i);
		}, t);
	}, { cancel: r });
}
var sa = /* @__PURE__ */ new WeakSet(), ca = /* @__PURE__ */ new WeakMap(), la = /* @__PURE__ */ new WeakMap(), ua = [
	"referrerpolicy",
	"crossorigin",
	"fetchpriority",
	"decoding"
];
function da(e = "img[data-src], img[data-srcset]", { hash: t = !0, hashType: n = "blurhash", placeholderSize: r = 32, updateSizesOnResize: i = !1, preload: a = !1, hold: o = !1, onImageLoad: s, onImageError: c } = {}) {
	let l = /* @__PURE__ */ new Set();
	for (let u of aa(e)) {
		if (sa.has(u)) continue;
		if (o) {
			(oo(u) || !u.hasAttribute("src") && !u.hasAttribute("srcset")) && io(u, {
				hash: t,
				hashType: n,
				size: r
			});
			continue;
		}
		let e = u.loading !== "lazy";
		e && !u.hasAttribute("fetchpriority") && u.setAttribute("fetchpriority", "high"), l.add(fa(u, { updateOnResize: i }));
		let d = e || ia, f = oo(u);
		if (!f && typeof ca.get(u) == "object") {
			l.add(no(u)), l.add(uo(u, {
				onImageLoad: s,
				onImageError: c
			}));
			continue;
		}
		if (!f) {
			if (!u.hasAttribute("src") && !u.hasAttribute("srcset")) continue;
			l.add(no(u)), l.add(ro(u, {
				onImageLoad: s,
				onImageError: c
			}));
			continue;
		}
		if (l.add(no(u)), d) {
			lo(u), l.add(uo(u, {
				onImageLoad: s,
				onImageError: c
			}));
			continue;
		}
		if (ca.has(u) && !co(u) && (u.hasAttribute("src") || u.hasAttribute("srcset"))) {
			l.add(to(u, {
				onImageLoad: s,
				onImageError: c
			}, { shouldLoadEagerly: a }));
			continue;
		}
		if (io(u, {
			hash: t,
			hashType: n,
			size: r
		}), a) {
			l.add(pa(u, {
				onImageLoad: s,
				onImageError: c
			}));
			continue;
		}
		if (u.src ||= ra(hi), u.complete && u.naturalWidth > 0) {
			l.add(to(u, {
				onImageLoad: s,
				onImageError: c
			}));
			continue;
		}
		let p = new AbortController();
		l.add(() => p.abort()), u.addEventListener("load", () => {
			p.abort(), l.add(to(u, {
				onImageLoad: s,
				onImageError: c
			}));
		}, { signal: p.signal });
	}
	return () => {
		for (let e of l) e();
		l.clear();
	};
}
function fa(e = "img[data-sizes=\"auto\"], source[data-sizes=\"auto\"]", { updateOnResize: t = !1 } = {}) {
	let n = [], r = aa(e), i = /* @__PURE__ */ new Set();
	for (let e of r) e instanceof HTMLImageElement && ho(e) && i.add(e.parentElement);
	for (let e of r) e instanceof HTMLSourceElement && e.parentElement && i.has(e.parentElement) || n.push(ga(e, t));
	return () => {
		for (let e of n) e();
		n.length = 0;
	};
}
function pa(e, t = {}) {
	return to(e, t, { shouldLoadEagerly: !0 });
}
function ma({ image: e, hash: t, hashType: n = "blurhash", size: r = 32, ratio: i } = {}) {
	if (e && !t) {
		let { blurhash: r, thumbhash: i } = e.dataset;
		t = i || r, n = i ? "thumbhash" : "blurhash";
	}
	if (t) try {
		return n === "blurhash" ? (e && !i && e.width && e.height && (i = e.width / e.height), gi(t, {
			ratio: i,
			size: r
		})) : ea(t);
	} catch {}
}
function ha(e, t, { onImageLoad: n, onImageError: r } = {}) {
	la.set(e, so(e)), t.type === "error" ? (e.setAttribute("data-error", ""), r?.(e, t)) : (e.removeAttribute("data-error"), n?.(e));
}
function ga(e, t) {
	let n = eo(e);
	for (let e of n) ao(e);
	if (!t || !n.some(_a)) return go;
	let r = e instanceof HTMLImageElement ? e : e.parentElement?.getElementsByTagName("img")[0] ?? null;
	if (!r) return go;
	let i = oa(() => {
		for (let t of eo(e)) ao(t);
	}, 500), a = new ResizeObserver(i);
	return a.observe(r), () => {
		a.disconnect(), i.cancel();
	};
}
function _a(e) {
	return e.dataset.sizes === "auto";
}
function eo(e) {
	let t = [e];
	if (e instanceof HTMLImageElement && e.parentElement?.tagName.toLowerCase() === "picture") for (let n of e.parentElement.querySelectorAll("source[data-sizes=\"auto\"]")) t.push(n);
	return t;
}
function to(e, { onImageLoad: t, onImageError: n }, { shouldLoadEagerly: r = !1 } = {}) {
	let i = ho(e) ? e.parentElement : void 0, { srcset: a, src: o, sizes: s } = e.dataset;
	if (!oo(e)) return go;
	let c = e.sizes;
	if (s === "auto") {
		let t = mo(e);
		t && (c = `${t}px`);
	}
	let l = new Image();
	for (let t of ua) {
		let n = e.getAttribute(t);
		n !== null && l.setAttribute(t, n);
	}
	if (c && (l.sizes = c), i) {
		let e = document.createElement("picture");
		for (let t of i.querySelectorAll("source")) {
			ao(t);
			let n = t.cloneNode();
			t.dataset.srcset && (n.srcset = t.dataset.srcset), e.append(n);
		}
		e.append(l);
	}
	let u = new AbortController(), d = go;
	l.addEventListener("load", () => {
		u.abort();
		let i = e.currentSrc;
		r && (e.loading = "eager"), ao(e), lo(e, {
			placeholderSource: i,
			preloadedSource: l.currentSrc
		}), d = uo(e, {
			onImageLoad: t,
			onImageError: n
		});
	}, { signal: u.signal }), l.addEventListener("error", (r) => {
		u.abort(), e.setAttribute("data-error", ""), e.dispatchEvent(new Event("error")), ha(e, r, {
			onImageLoad: t,
			onImageError: n
		});
	}, { signal: u.signal });
	let f = co(e), p = f ? a : e.getAttribute("srcset"), m = f ? o : e.getAttribute("src");
	return p && (l.srcset = p), m && (l.src = m), () => {
		u.abort(), d(), l.src = "";
	};
}
function no(e) {
	return sa.add(e), () => sa.delete(e);
}
function ro(e, t) {
	if (e.complete) {
		if (la.get(e) === so(e)) return go;
		let n = e.currentSrc, r = e.naturalWidth > 0 ? Promise.resolve("load") : e.decode().then(() => "load", () => "error"), i = !1;
		return r.then((r) => {
			!i && e.currentSrc === n && ha(e, new Event(r), t);
		}), () => {
			i = !0;
		};
	}
	let n = new AbortController(), r = (r) => {
		n.abort(), ha(e, r, t);
	};
	return e.addEventListener("load", r, { signal: n.signal }), e.addEventListener("error", r, { signal: n.signal }), () => n.abort();
}
function io(e, { hash: t, hashType: n, size: r }) {
	if (typeof __UNLAZY_HASH_DECODING__ < "u" && !__UNLAZY_HASH_DECODING__ || !t) return;
	let i = ma({
		image: e,
		hash: typeof t == "string" ? t : void 0,
		hashType: n,
		size: r
	});
	i && (e.src = ra(i));
}
function ao(e) {
	if (e.dataset.sizes !== "auto") return;
	let t = mo(e);
	if (!t) return;
	let n = `${t}px`;
	e.sizes !== n && (e.sizes = n);
}
function oo(e) {
	return co(e) || ho(e) && !!e.parentElement.querySelector("source[data-srcset]:not([data-srcset=\"\"])");
}
function so(e) {
	let t = ho(e) ? [...e.parentElement.getElementsByTagName("source")].map((e) => e.srcset) : [];
	return JSON.stringify([
		e.getAttribute("src"),
		e.getAttribute("srcset"),
		...t
	]);
}
function co(e) {
	return !!(e.dataset.src || e.dataset.srcset);
}
function lo(e, { placeholderSource: t, preloadedSource: n } = {}) {
	let r = po(e), i = fo(e, "srcset"), a = fo(e, "src");
	if (!r && !i && !a) return;
	let o = ca.get(e);
	typeof o == "object" && o.settleListeners.abort();
	let s = { settleListeners: new AbortController() };
	ca.set(e, s);
	let c = (r) => {
		(r.type !== "load" || t === void 0 || e.currentSrc !== t || e.currentSrc === n) && (s.settleListeners.abort(), ca.set(e, "settled"), s.reportOutcome?.(r));
	};
	e.addEventListener("load", c, { signal: s.settleListeners.signal }), e.addEventListener("error", c, { signal: s.settleListeners.signal });
}
function uo(e, t) {
	let n = ca.get(e);
	if (typeof n != "object") return go;
	let r = (n) => ha(e, n, t);
	return n.reportOutcome = r, () => {
		n.reportOutcome === r && (n.reportOutcome = void 0);
	};
}
function fo(e, t) {
	let n = e.dataset[t];
	return n ? (e[t] = n, e.removeAttribute(`data-${t}`), !0) : !1;
}
function po(e) {
	let t = e.parentElement;
	if (t?.tagName.toLowerCase() !== "picture") return !1;
	let n = !1;
	for (let e of t.querySelectorAll("source[data-srcset]")) ao(e), fo(e, "srcset") && (n = !0);
	return n;
}
function mo(e) {
	return e instanceof HTMLSourceElement ? e.parentElement?.getElementsByTagName("img")[0]?.offsetWidth : e.offsetWidth;
}
function ho(e) {
	return e.parentElement?.tagName.toLowerCase() === "picture";
}
function go() {}
// node_modules/@unlazy/vue/dist/components-2kOehAC7.js
var _o = { key: 0 }, es = /*@__PURE__*/ u({
	inheritAttrs: !1,
	__name: "UnLazyImage",
	props: {
		src: {},
		srcSet: {},
		sources: {},
		autoSizes: { type: Boolean },
		blurhash: {},
		thumbhash: {},
		placeholderSrc: {},
		placeholderSize: {},
		preload: { type: Boolean },
		loading: {},
		lazyLoad: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["imageLoad", "imageError"],
	setup(t, { emit: r }) {
		let i = t, s = r, c = C(), l = {
			onImageLoad: (e) => s("imageLoad", e),
			onImageError: (e, t) => s("imageError", e, t)
		}, u = n(() => ta(i)), d = n(() => u.value.loadKey);
		return N([c, d], ([e], t, n) => {
			e && n(da(e, {
				...u.value.lazyLoadOptions,
				...l
			}));
		}, {
			flush: "post",
			immediate: !0
		}), (n, r) => t.sources?.length ? (y(), a("picture", _o, [(y(!0), a(e, null, w(u.value.sources, (e, t) => (y(), a("source", p({ key: t }, { ref_for: !0 }, e), null, 16))), 128)), o("img", p({
			ref_key: "target",
			ref: c
		}, {
			...n.$attrs,
			...u.value.image
		}), null, 16)])) : (y(), a("img", p({
			key: 1,
			ref_key: "target",
			ref: c
		}, {
			...n.$attrs,
			...u.value.image
		}), null, 16));
	}
}), ts = {
	key: 0,
	class: "file-image-skeleton skeleton",
	"aria-hidden": "true"
}, ns = /* @__PURE__ */ u({
	__name: "FileImage",
	props: {
		file: { default: null },
		src: { default: "" },
		alt: { default: "" },
		loading: { default: "lazy" }
	},
	setup(e) {
		let t = e, r = C(!1), o = C(!1), s = n(() => t.src ? t.src : t.file ? pr(t.file, t.file.hasThumbnail ? "thumbnail" : void 0) : ""), c = n(() => hr(t.file)), u = n(() => t.file ? gr(t.file) : void 0);
		N(s, () => {
			r.value = !1, o.value = !1;
		});
		function d() {
			r.value = !0;
		}
		function f() {
			o.value = !0;
		}
		return (t, n) => s.value && !o.value ? (y(), a("div", {
			key: 0,
			class: h(["file-image", { "is-loaded": r.value }])
		}, [r.value ? i("", !0) : (y(), a("span", ts)), l(k(es), {
			src: s.value,
			alt: e.alt,
			blurhash: c.value,
			"placeholder-ratio": u.value,
			loading: e.loading,
			decoding: "async",
			class: "file-image-img",
			onImageLoad: d,
			onImageError: f
		}, null, 8, [
			"src",
			"alt",
			"blurhash",
			"placeholder-ratio",
			"loading"
		])], 2)) : T(t.$slots, "fallback", {}, void 0, void 0, 1);
	}
}), rs = { class: "attachment-fallback" }, is = { class: "attachment-fallback-name" }, as = {
	key: 1,
	class: "relative h-full w-full"
}, os = ["src"], ss = { class: "attachment-video-overlay" }, cs = { class: "flex flex-col items-center gap-2" }, ls = { class: "attachment-video-name" }, us = {
	key: 2,
	class: "attachment-fallback"
}, ds = { class: "attachment-fallback-name" }, fs = {
	key: 3,
	class: "attachment-fallback"
}, ps = { class: "attachment-fallback-name" }, ms = /* @__PURE__ */ u({
	__name: "AttachmentItem",
	props: {
		attachment: {},
		clickable: {
			type: Boolean,
			default: !0
		},
		flush: {
			type: Boolean,
			default: !1
		},
		fit: { default: "cover" },
		transparent: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let s = e, c = t, { open: l } = _r(), u = n(() => pr(s.attachment)), d = n(() => mr(s.attachment.mimeType, s.attachment.name));
		function f() {
			s.clickable ? d.value === "file" ? u.value && window.open(u.value, "_blank", "noopener,noreferrer") : l([s.attachment], 0) : c("click");
		}
		return (t, n) => (y(), a("div", {
			class: h(["attachment-item", [
				s.clickable ? "cursor-pointer" : "",
				s.flush ? "rounded-none" : "rounded-card",
				s.transparent ? "bg-transparent" : "bg-raised",
				s.fit === "contain" ? "attachment-item-contain" : ""
			]]),
			onClick: f
		}, [d.value === "image" ? (y(), r(ns, {
			key: 0,
			file: e.attachment,
			alt: e.attachment.name,
			class: "h-full w-full"
		}, {
			fallback: P(() => [o("div", rs, [n[0] ||= o("svg", {
				viewBox: "0 0 32 32",
				fill: "currentColor",
				class: "size-10 text-faint",
				"aria-hidden": "true"
			}, [o("path", { d: "M19,14a3,3,0,1,0-3-3A3,3,0,0,0,19,14Zm0-4a1,1,0,1,1-1,1A1,1,0,0,1,19,10Z" }), o("path", { d: "M26,4H6A2,2,0,0,0,4,6V26a2,2,0,0,0,2,2H26a2,2,0,0,0,2-2V6A2,2,0,0,0,26,4Zm0,22H6V20l5-5,5.59,5.59a2,2,0,0,0,2.82,0L21,19l5,5Zm0-4.83-3.59-3.59a2,2,0,0,0-2.82,0L18,19.17l-5.59-5.59a2,2,0,0,0-2.82,0L6,17.17V6H26Z" })], -1), o("span", is, O(e.attachment.name), 1)])]),
			_: 1
		}, 8, ["file", "alt"])) : d.value === "video" ? (y(), a("div", as, [u.value ? (y(), a("video", {
			key: 0,
			src: u.value,
			class: "attachment-media",
			preload: "metadata",
			playsinline: ""
		}, null, 8, os)) : i("", !0), o("div", ss, [o("div", cs, [n[1] ||= o("span", { class: "attachment-play" }, [o("svg", {
			viewBox: "0 0 32 32",
			fill: "currentColor",
			class: "size-6 text-white",
			"aria-hidden": "true"
		}, [o("path", { d: "M7,28a1,1,0,0,1-1-1V5a1,1,0,0,1,1.4819-.8763l20,11a1,1,0,0,1,0,1.7525l-20,11A1.0005,1.0005,0,0,1,7,28Z" })])], -1), o("span", ls, O(e.attachment.name), 1)])])])) : d.value === "audio" ? (y(), a("div", us, [n[2] ||= o("svg", {
			viewBox: "0 0 32 32",
			fill: "currentColor",
			class: "size-10 text-faint",
			"aria-hidden": "true"
		}, [o("path", { d: "M25,16V15A9,9,0,0,0,7,15v1A5,5,0,0,0,7,26H9V15a7,7,0,0,1,14,0V26h2a5,5,0,0,0,0-10ZM4,21a3,3,0,0,1,3-3v6A3,3,0,0,1,4,21Zm21,3V18a3,3,0,0,1,0,6Z" })], -1), o("span", ds, O(e.attachment.name), 1)])) : (y(), a("div", fs, [n[3] ||= o("svg", {
			viewBox: "0 0 32 32",
			fill: "currentColor",
			class: "size-10 text-faint",
			"aria-hidden": "true"
		}, [
			o("path", { d: "M25.7,9.3l-7-7C18.5,2.1,18.3,2,18,2H8C6.9,2,6,2.9,6,4v24c0,1.1,0.9,2,2,2h16c1.1,0,2-0.9,2-2V10C26,9.7,25.9,9.5,25.7,9.3z M18,4.4l5.6,5.6H18V4.4z M24,28H8V4h8v6c0,1.1,0.9,2,2,2h6V28z" }),
			o("path", { d: "M10 22H22V24H10z" }),
			o("path", { d: "M10 16H22V18H10z" })
		], -1), o("span", ps, O(e.attachment.name), 1)]))], 2));
	}
}), hs = {
	key: 0,
	class: "single-attachment"
}, gs = {
	class: "absolute inset-0",
	"aria-hidden": "true"
}, _s = {
	key: 1,
	class: "h-full w-full bg-base-300"
}, ec = { class: "relative h-full w-full" }, tc = {
	key: 1,
	class: "multi-attachment relative group"
}, nc = ["onClick"], rc = { class: "attachment-counter" }, ic = /* @__PURE__ */ u({
	__name: "AttachmentGrid",
	props: {
		attachments: {},
		maxHeight: { default: 500 },
		maxVisible: { default: 6 },
		flush: {
			type: Boolean,
			default: !1
		}
	},
	setup(t) {
		let s = t, u = C(!1), d = C(null), f = C(!1), p = C(!1), { open: _ } = _r(), b = n(() => u.value ? s.attachments : s.attachments.slice(0, s.maxVisible)), x = n(() => s.attachments[0] ?? null), S = n(() => {
			let e = x.value;
			if (!e) return { width: "100%" };
			let t = gr(e);
			if (s.flush) {
				let e = Math.min(Math.max(t, .1), 10);
				return {
					width: "100%",
					aspectRatio: String(e),
					maxHeight: `${e > 1 ? 300 : 380}px`
				};
			}
			return {
				width: "100%",
				aspectRatio: String(t),
				maxHeight: `${s.maxHeight}px`
			};
		});
		function T(e) {
			return mr(e.mimeType, e.name);
		}
		function E() {
			let e = d.value;
			e && (f.value = e.scrollLeft > 10, p.value = e.scrollLeft < e.scrollWidth - e.clientWidth - 10);
		}
		function D(e) {
			let t = d.value;
			if (!t || typeof t.scrollBy != "function") return;
			let n = t.clientWidth * .75;
			t.scrollBy({
				left: n * e,
				behavior: "smooth"
			});
		}
		function k(e) {
			let t = b.value[e];
			if (!t) return;
			let n = s.attachments.filter((e) => T(e) !== "file"), r = n.findIndex((e) => e.id === t.id);
			r >= 0 && _(n, r);
		}
		return v(() => {
			m(E);
		}), (n, s) => t.attachments.length ? (y(), a("div", {
			key: 0,
			class: h(["attachment-collection", { "attachment-collection--flush": t.flush }])
		}, [t.attachments.length === 1 ? (y(), a("div", hs, [o("div", {
			class: h(["relative cursor-pointer overflow-hidden", t.flush ? "rounded-none" : "rounded-card"]),
			style: g(S.value),
			onClick: s[0] ||= F((e) => k(0), ["prevent", "stop"])
		}, [t.flush && x.value ? (y(), a(e, { key: 0 }, [o("div", gs, [T(x.value) === "image" ? (y(), r(ns, {
			key: 0,
			file: x.value,
			alt: "",
			class: "h-full w-full scale-110 blur-2xl"
		}, null, 8, ["file"])) : (y(), a("div", _s))]), o("div", ec, [l(ms, {
			attachment: x.value,
			clickable: !1,
			flush: t.flush,
			fit: "contain",
			transparent: "",
			class: "h-full w-full"
		}, null, 8, ["attachment", "flush"])])], 64)) : x.value ? (y(), r(ms, {
			key: 1,
			attachment: x.value,
			clickable: !1,
			flush: t.flush,
			class: "h-full w-full"
		}, null, 8, ["attachment", "flush"])) : i("", !0)], 6)])) : (y(), a("div", tc, [
			o("div", {
				ref_key: "scrollContainer",
				ref: d,
				class: h(["attachment-scroll flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1", t.flush ? "px-4 scroll-pl-4 scroll-pr-4" : ""]),
				onScroll: E
			}, [(y(!0), a(e, null, w(b.value, (e, n) => (y(), a("div", {
				key: e.id,
				class: "relative shrink-0 cursor-pointer snap-start overflow-hidden rounded-card",
				style: g(function(e) {
					let t = T(e);
					return t === "audio" ? {
						width: "280px",
						height: "120px"
					} : t === "image" ? {
						width: `${Math.min(Math.round(240 * gr(e)), 400)}px`,
						height: "240px"
					} : {
						width: "280px",
						height: "180px"
					};
				}(e)),
				onClick: F((e) => k(n), ["prevent", "stop"])
			}, [l(ms, {
				attachment: e,
				clickable: !1,
				class: "h-full w-full"
			}, null, 8, ["attachment"]), o("div", rc, O(n + 1) + "/" + O(t.attachments.length), 1)], 12, nc))), 128))], 34),
			f.value ? (y(), a("button", {
				key: 0,
				type: "button",
				class: "attachment-arrow attachment-arrow-prev",
				"aria-label": "Scroll left",
				onClick: s[1] ||= F((e) => D(-1), ["prevent", "stop"])
			}, [...s[5] ||= [o("svg", {
				viewBox: "0 0 16 16",
				fill: "currentColor",
				"aria-hidden": "true"
			}, [o("path", { d: "M5 8 10 3 10.7 3.7 6.4 8 10.7 12.3 10 13z" })], -1)]])) : i("", !0),
			p.value ? (y(), a("button", {
				key: 1,
				type: "button",
				class: "attachment-arrow attachment-arrow-next",
				"aria-label": "Scroll right",
				onClick: s[2] ||= F((e) => D(1), ["prevent", "stop"])
			}, [...s[6] ||= [o("svg", {
				viewBox: "0 0 16 16",
				fill: "currentColor",
				"aria-hidden": "true"
			}, [o("path", { d: "M11 8 6 13 5.3 12.3 9.6 8 5.3 3.7 6 3z" })], -1)]])) : i("", !0)
		])), t.attachments.length > t.maxVisible && !u.value ? (y(), a("button", {
			key: 2,
			type: "button",
			class: "btn btn-ghost btn-xs mt-2 gap-1",
			onClick: s[3] ||= F((e) => u.value = !0, ["prevent", "stop"])
		}, [s[7] ||= o("svg", {
			viewBox: "0 0 16 16",
			fill: "currentColor",
			class: "size-3",
			"aria-hidden": "true"
		}, [o("path", { d: "M8 11 3 6 3.7 5.3 8 9.6 12.3 5.3 13 6z" })], -1), c(" Show " + O(t.attachments.length - t.maxVisible) + " more ", 1)])) : u.value && t.attachments.length > t.maxVisible ? (y(), a("button", {
			key: 3,
			type: "button",
			class: "btn btn-ghost btn-xs mt-2 gap-1",
			onClick: s[4] ||= F((e) => u.value = !1, ["prevent", "stop"])
		}, [...s[8] ||= [o("svg", {
			viewBox: "0 0 16 16",
			fill: "currentColor",
			class: "size-3",
			"aria-hidden": "true"
		}, [o("path", { d: "M8 5 13 10 12.3 10.7 8 6.4 3.7 10.7 3 10z" })], -1), c(" Show less ", -1)]])) : i("", !0)], 2)) : i("", !0);
	}
}), ac = { class: "brand-lockup" }, oc = {
	class: "brand-mark",
	"aria-hidden": "true"
}, sc = ["src"], cc = { class: "brand-copy" }, lc = { class: "brand-name" }, uc = {
	key: 0,
	class: "brand-tagline"
}, dc = /* @__PURE__ */ u({
	__name: "BrandLockup",
	props: {
		name: {},
		tagline: { default: "" },
		src: { default: "" }
	},
	setup(e) {
		let t = e, s = C(null), c = n(() => !!t.src && s.value !== t.src);
		return (e, n) => (y(), a("span", ac, [o("span", oc, [c.value ? (y(), a("img", {
			key: 0,
			src: t.src,
			alt: "",
			onError: n[0] ||= (e) => s.value = t.src ?? null
		}, null, 40, sc)) : (y(), r(k(tt), { key: 1 }))]), o("span", cc, [o("span", lc, O(t.name), 1), t.tagline ? (y(), a("span", uc, O(t.tagline), 1)) : i("", !0)])]));
	}
}), fc = ["aria-label"], pc = { class: "modal-box sheet max-w-sm overflow-hidden p-0" }, mc = { class: "px-6 py-5" }, hc = { class: "flex items-center gap-2 text-sm font-semibold text-base-content" }, gc = { class: "voice mt-2" }, _c = { class: "flex items-center justify-end gap-2 bg-base-200/50 px-5 py-3" }, el = ["disabled"], tl = ["disabled"], nl = /* @__PURE__ */ u({
	__name: "ConfirmAction",
	props: {
		title: {},
		body: {},
		action: {},
		tone: { default: "neutral" },
		busy: {
			type: Boolean,
			default: !1
		},
		cancelLabel: { default: "Cancel" },
		workingLabel: { default: "Working…" }
	},
	emits: ["confirm", "cancel"],
	setup(e, { emit: t }) {
		let n = e, s = t, l = C(null);
		v(() => {
			let e = l.value;
			e && (typeof e.showModal == "function" ? e.open || e.showModal() : e.setAttribute("open", ""));
		}), _(() => {
			let e = l.value;
			e && e.open && typeof e.close == "function" && e.close();
		});
		function u() {
			n.busy || s("cancel");
		}
		return (t, n) => (y(), a("dialog", {
			ref_key: "dialog",
			ref: l,
			class: "modal modal-open",
			"aria-modal": "true",
			"aria-label": e.title,
			onCancel: F(u, ["prevent"]),
			onClick: F(u, ["self"])
		}, [o("div", pc, [o("div", mc, [o("h2", hc, [e.tone === "error" ? (y(), r(k(lt), {
			key: 0,
			class: "shrink-0 text-error",
			"aria-hidden": "true"
		})) : i("", !0), c(" " + O(e.title), 1)]), o("p", gc, O(e.body), 1)]), o("footer", _c, [o("button", {
			type: "button",
			class: "btn btn-quiet btn-xs",
			disabled: e.busy,
			onClick: n[0] ||= (e) => s("cancel")
		}, O(e.cancelLabel), 9, el), o("button", {
			type: "button",
			class: h(["btn btn-xs", e.tone === "error" ? "btn-error" : "btn-primary"]),
			disabled: e.busy,
			onClick: n[1] ||= (e) => s("confirm")
		}, O(e.busy ? e.workingLabel : e.action), 11, tl)])])], 40, fc));
	}
}), rl = {
	key: 0,
	class: "flex flex-wrap items-start justify-between gap-x-3 gap-y-1 px-6 pb-1.5 pt-5"
}, il = { class: "flex min-w-0 flex-1 items-start gap-3" }, al = { class: "min-w-0 flex-1" }, ol = {
	key: 0,
	class: "text-2xs font-semibold uppercase tracking-[0.16em] text-dim"
}, sl = {
	key: 1,
	class: "mt-1 text-2xs leading-relaxed text-faint"
}, cl = {
	key: 0,
	class: "shrink-0 text-2xs tabular-nums text-faint"
}, ll = {
	key: 1,
	class: "px-6 pb-4 pt-1"
}, ul = /* @__PURE__ */ u({
	__name: "ConsolePanel",
	props: {
		title: { default: "" },
		description: { default: "" },
		note: { default: void 0 },
		icon: {
			type: [Object, Function],
			default: void 0
		},
		tone: { default: "default" },
		flush: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = ee();
		return (n, s) => (y(), a("section", { class: h(["overflow-hidden rounded-card", e.tone === "danger" ? "bg-error/8" : "bg-base-200/50"]) }, [
			e.title || e.description || e.note || k(t).header ? (y(), a("header", rl, [
				o("div", il, [e.icon ? (y(), a("span", {
					key: 0,
					class: h(["icon-tile", e.tone === "danger" ? "icon-tile-error" : "icon-tile-primary"])
				}, [(y(), r(D(e.icon), { "aria-hidden": "true" }))], 2)) : i("", !0), o("div", al, [e.title ? (y(), a("h2", ol, O(e.title), 1)) : i("", !0), e.description ? (y(), a("p", sl, O(e.description), 1)) : i("", !0)])]),
				e.note ? (y(), a("span", cl, O(e.note), 1)) : i("", !0),
				T(n.$slots, "header")
			])) : i("", !0),
			o("div", { class: h(e.flush ? e.title || e.description || e.note || k(t).header ? "pb-4" : "" : "px-6 py-5") }, [T(n.$slots, "default")], 2),
			k(t).footer ? (y(), a("footer", ll, [T(n.$slots, "footer")])) : i("", !0)
		], 2));
	}
}), dl = ["title", "aria-label"], fl = /* @__PURE__ */ u({
	__name: "CopyButton",
	props: {
		value: {},
		label: {},
		copiedLabel: { default: "Copied" },
		resetAfter: { default: 2e3 }
	},
	emits: ["copied"],
	setup(e, { emit: t }) {
		let i = e, o = t, s = C(!1), c, l = n(() => s.value ? i.copiedLabel : i.label);
		async function u() {
			try {
				await navigator.clipboard.writeText(i.value), s.value = !0, o("copied", i.value), clearTimeout(c), c = window.setTimeout(() => {
					s.value = !1;
				}, i.resetAfter);
			} catch {
				s.value = !1;
			}
		}
		return _(() => clearTimeout(c)), (e, t) => (y(), a("button", {
			type: "button",
			class: "chip justify-center",
			title: l.value,
			"aria-label": l.value,
			onClick: u
		}, [s.value ? (y(), r(k(ae), {
			key: 0,
			"aria-hidden": "true"
		})) : (y(), r(k(le), {
			key: 1,
			"aria-hidden": "true"
		}))], 8, dl));
	}
}), pl = { class: "flex flex-col items-center gap-2.5 px-5 py-7 text-center" }, ml = {
	key: 0,
	class: "grid size-10 place-items-center rounded-card bg-base-300/60 text-faint"
}, hl = {
	key: 0,
	class: "mx-auto mt-1 max-w-sm text-[13px] leading-relaxed text-dim"
}, gl = {
	key: 1,
	class: "mt-1"
}, _l = /* @__PURE__ */ u({
	__name: "EmptyState",
	props: {
		icon: {
			type: [Object, Function],
			default: void 0
		},
		title: {},
		body: { default: "" }
	},
	setup(e) {
		return (t, n) => (y(), a("div", pl, [
			e.icon ? (y(), a("span", ml, [(y(), r(D(e.icon), { "aria-hidden": "true" }))])) : i("", !0),
			o("div", null, [o("p", { class: h(e.body ? "text-2xs text-faint" : "text-[13px] font-semibold leading-snug text-dim") }, O(e.title), 3), e.body ? (y(), a("p", hl, O(e.body), 1)) : i("", !0)]),
			t.$slots.default ? (y(), a("div", gl, [T(t.$slots, "default")])) : i("", !0)
		]));
	}
}), V = class extends Error {
	status;
	code;
	detail;
	traceId;
	errors;
	meta;
	useProxiedUpload;
	constructor(e, t, n = {}) {
		super(e), this.name = "ApiError", this.status = t, this.code = n.code ?? `HTTP_${t}`, this.detail = n.detail, this.traceId = n.traceId, this.errors = n.errors, this.meta = n.meta, this.useProxiedUpload = n.useProxiedUpload === !0;
	}
	get isUnauthenticated() {
		return this.status === 401;
	}
	hasCode(e) {
		return this.code === e;
	}
}, eu = /_([a-z])/g, tu = /[A-Z]/g;
function nu(e, t) {
	if (Array.isArray(e)) return e.map((e) => nu(e, t));
	if (typeof e != "object" || !e) return e;
	let n = Object.getPrototypeOf(e);
	if (n !== Object.prototype && n !== null) return e;
	let r = {};
	for (let [n, i] of Object.entries(e)) r[t(n)] = nu(i, t);
	return r;
}
function ru(e) {
	return nu(e, (e) => e.replace(eu, (e, t) => t.toUpperCase()));
}
function iu(e) {
	return nu(e, (e) => e.replace(tu, (e) => `_${e.toLowerCase()}`));
}
function H(e) {
	return typeof e == "string" && e.trim() ? e : void 0;
}
function au(e) {
	if (Array.isArray(e)) {
		let t = e.filter((e) => typeof e == "string");
		return t.length > 0 ? t : void 0;
	}
	let t = H(e);
	return t ? [t] : void 0;
}
async function ou(e) {
	try {
		let t = await e.text();
		return t.trim() ? JSON.parse(t) : void 0;
	} catch {}
}
async function su(e) {
	let t = e.statusText || `HTTP ${e.status}`, n = await ou(e);
	if (typeof n == "object" && n && !Array.isArray(n)) {
		let r = n, i = H(r.detail), a = H(r.message) ?? i ?? H(r.error_description) ?? H(r.error) ?? t, o = r.meta;
		return new V(a, e.status, {
			code: H(r.code) ?? H(r.error),
			detail: i,
			traceId: H(r.traceId) ?? H(r.trace_id),
			errors: au(r.errors),
			meta: typeof o == "object" && o && !Array.isArray(o) ? o : void 0,
			useProxiedUpload: r.use_proxied_upload === !0 || r.useProxiedUpload === !0
		});
	}
	return typeof n == "string" && n.trim() ? new V(n, e.status) : new V(t, e.status);
}
function cu(e) {
	return typeof e == "string" || typeof Blob < "u" && e instanceof Blob || typeof FormData < "u" && e instanceof FormData || typeof URLSearchParams < "u" && e instanceof URLSearchParams || e instanceof ArrayBuffer || ArrayBuffer.isView(e) || typeof ReadableStream < "u" && e instanceof ReadableStream;
}
function lu(e) {
	if (!e) return !1;
	if (typeof window > "u") return e.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(e);
	try {
		return new URL(e, window.location.origin).origin !== window.location.origin;
	} catch {
		return e.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(e);
	}
}
function uu(e, t) {
	return t || (lu(e) ? "include" : "same-origin");
}
function du(e = {}) {
	let t = (e.baseUrl ?? "").trim().replace(/\/+$/, ""), n = e.snakeToCamel ?? !0, r = uu(t, e.credentials), i = e.headers, a = e.onUnauthorized ?? null, o = null;
	function s() {
		if (o) return o;
		let e = a;
		if (!e) return Promise.resolve();
		let t = Promise.resolve().then(() => e()).then(() => void 0, () => void 0).finally(() => {
			o === t && (o = null);
		});
		return o = t, t;
	}
	function c(e) {
		let t = new Headers();
		if (i) {
			let e = typeof i == "function" ? i() : i;
			new Headers(e).forEach((e, n) => t.set(n, e));
		}
		return e && new Headers(e).forEach((e, n) => t.set(n, e)), t;
	}
	async function l(e, n) {
		let r = t ? `${t}${e.startsWith("/") ? e : `/${e}`}` : e, i = !1;
		for (;;) {
			let e;
			try {
				e = await fetch(r, n);
			} catch (e) {
				throw e instanceof DOMException && e.name === "AbortError" ? e : new V(e instanceof Error ? e.message : "The network request failed.", 0, { code: "NETWORK_ERROR" });
			}
			if (e.ok) return e;
			let t = await su(e);
			if (t.status === 401 && !i && a !== null) i = !0, await s();
			else throw t;
		}
	}
	function u(e, t) {
		let { body: n, ...i } = e ?? {}, a = c(i.headers), o;
		return a.has("Accept") || a.set("Accept", t), n != null && (cu(n) ? o = n : (o = JSON.stringify(n), a.has("Content-Type") || a.set("Content-Type", "application/json"))), {
			...i,
			method: i.method ?? "GET",
			headers: a,
			credentials: i.credentials ?? r,
			body: o
		};
	}
	async function d(e) {
		if (e.status === 204 || e.status === 205) return;
		let t = await e.text();
		if (!t.trim()) return;
		let r = JSON.parse(t);
		return n ? ru(r) : r;
	}
	return {
		request: async function(e, t) {
			return d(await l(e, u(t, "application/json")));
		},
		requestForm: async function(e, t, n) {
			let { body: i, ...a } = n ?? {}, o = c(a.headers);
			return o.has("Accept") || o.set("Accept", "application/json"), o.set("Content-Type", "application/x-www-form-urlencoded"), d(await l(e, {
				...a,
				method: a.method ?? "POST",
				headers: o,
				credentials: a.credentials ?? r,
				body: new URLSearchParams(t).toString()
			}));
		},
		requestBlob: async function(e, t) {
			return (await l(e, u(t, "*/*"))).blob();
		},
		requestPage: async function(e, t) {
			let n = await l(e, u(t, "application/json")), r = await d(n), i = Array.isArray(r) ? r : [], a = n.headers.get("X-Total"), o = a === null || a.trim() === "" ? NaN : Number(a);
			return {
				data: i,
				count: Number.isFinite(o) ? o : i.length
			};
		},
		setOnUnauthorized: function(e) {
			a = e;
		}
	};
}
// src/lib/drive.ts
function fu() {
	let e = or().driveBaseUrl.trim().replace(/\/+$/, "");
	return e ? /\/drive$/i.test(e) ? e : `${e}/drive` : "/drive";
}
function pu(e) {
	let t = new Headers();
	if (!e) return t;
	try {
		let n = typeof e == "function" ? e() : e;
		new Headers(n).forEach((e, n) => t.set(n, e));
	} catch {}
	return t;
}
function mu(e, t) {
	let n = new URLSearchParams();
	for (let [e, r] of Object.entries(t)) r != null && r !== "" && n.set(e, String(r));
	let r = n.toString();
	return r ? `${e}?${r}` : e;
}
function hu(e = {}) {
	return {
		take: e.take ?? 50,
		offset: e.offset,
		query: e.query?.trim() || void 0,
		order: e.order,
		orderDesc: e.orderDesc,
		pool_id: e.poolId,
		is_folder: e.isFolder,
		indexed: e.indexed,
		recycled: e.recycled
	};
}
function gu(e) {
	return e instanceof V ? e.useProxiedUpload || e.status === 0 || e.status === 404 || e.status === 405 || e.status >= 500 : !1;
}
function _u(e, t = "The transfer failed.") {
	return e instanceof Error && e.message ? e.message : t;
}
var ed = 67108864, td = 3;
function nd(e, t, n) {
	n <= 0 ? e.onProgress?.(100) : e.onProgress?.(Math.min(100, Math.round(t / n * 100)));
}
function rd(e, t, n, r, i) {
	let { promise: a, resolve: o, reject: s } = Promise.withResolvers(), c = new XMLHttpRequest();
	c.open("PUT", e), c.withCredentials = !1, n && c.setRequestHeader("Content-Type", n);
	let l = () => c.abort();
	i.addEventListener("abort", l, { once: !0 });
	let u = (e) => {
		i.removeEventListener("abort", l), e();
	};
	return c.upload.addEventListener("progress", (e) => {
		e.lengthComputable && r(Math.min(e.loaded, t.size));
	}), c.addEventListener("load", () => {
		u(() => {
			c.status >= 200 && c.status < 300 ? (r(t.size), o()) : s(new V(c.statusText || "Upload failed", c.status));
		});
	}), c.addEventListener("error", () => {
		u(() => s(new V("The connection dropped during the upload.", 0)));
	}), c.addEventListener("abort", () => {
		u(() => s(new V("The upload was cancelled.", 0)));
	}), c.send(t), a;
}
function id(e, t, n) {
	let { promise: r, resolve: i, reject: a } = Promise.withResolvers(), o = new FormData();
	o.set("file", t), o.set("index", String(n.indexed !== !1)), n.parentId && o.set("parent_id", n.parentId), n.poolId && o.set("pool_id", n.poolId), n.usage && o.set("usage", n.usage), n.applicationType && o.set("application_type", n.applicationType), n.description && o.set("description", n.description);
	let s = "/files/upload/direct", c = e.baseUrl ? `${e.baseUrl}${s}` : s, l = new XMLHttpRequest();
	l.open("POST", c), l.withCredentials = e.credentials === "include";
	let u = pu(e.headers);
	u.has("Accept") || u.set("Accept", "application/json"), u.forEach((e, t) => l.setRequestHeader(t, e));
	let d = () => l.abort();
	if (n.signal?.aborted) return a(new V("The upload was cancelled.", 0)), r;
	n.signal?.addEventListener("abort", d, { once: !0 }), l.upload.addEventListener("progress", (e) => {
		e.lengthComputable && e.total !== 0 && n.onProgress?.(Math.round(e.loaded / e.total * 100));
	});
	let f = () => n.signal?.removeEventListener("abort", d);
	return l.addEventListener("load", () => {
		if (f(), l.status >= 200 && l.status < 300) {
			try {
				let e = JSON.parse(l.responseText);
				n.onProgress?.(100), i(e);
			} catch {
				a(new V("The drive returned an unreadable answer.", 502));
			}
			return;
		}
		let t = l.statusText || "Upload failed";
		try {
			let e = JSON.parse(l.responseText);
			t = e.message || e.error || t;
		} catch {}
		l.status === 401 && Promise.resolve(e.onUnauthorized?.()).catch(() => void 0), a(new V(t, l.status));
	}), l.addEventListener("error", () => {
		f(), a(new V("The connection dropped during the upload.", 0));
	}), l.addEventListener("abort", () => {
		f(), a(new V("The upload was cancelled.", 0));
	}), l.send(o), r;
}
async function ad(e, t) {
	try {
		await e.api.request(`/files/upload/${encodeURIComponent(t)}`, { method: "DELETE" });
	} catch {}
}
async function od(e, t, n, r, i, a) {
	let o = r.partSize ?? 0, s = r.partCount ?? 0;
	if (o <= 0 || s <= 0) throw new V("The drive returned an unreadable upload plan.", 502);
	let c = new Set(r.uploadedParts ?? []), l = (e) => Math.max(0, Math.min(o, t.size - (e - 1) * o)), u = 0;
	for (let e of c) u += l(e);
	let d = [];
	for (let e = 1; e <= s; e += 1) c.has(e) || d.push(e);
	let f = 0, p = async () => {
		for (; f < d.length;) {
			let r = d[f];
			if (f += 1, r === void 0) return;
			let s = await e.api.request(`/files/upload/${encodeURIComponent(n)}/part`, {
				method: "POST",
				body: { part_number: r },
				signal: a
			}), c = (r - 1) * o, l = t.slice(c, Math.min(c + o, t.size), "");
			await rd(s.uploadUrl, l, null, (e) => nd(i, u + e, t.size), a), u += l.size, nd(i, u, t.size);
		}
	}, m = Math.min(td, d.length);
	await Promise.all(Array.from({ length: m }, p));
}
async function sd(e, t, n) {
	let r = t.type || "application/octet-stream", i = new AbortController(), a = () => i.abort();
	n.signal?.aborted ? i.abort() : n.signal?.addEventListener("abort", a, { once: !0 });
	let o = i.signal, s = "";
	try {
		let i = await e.api.request("/files/upload/prepare", {
			method: "POST",
			body: {
				file_name: t.name,
				file_size: t.size,
				content_type: r,
				index: n.indexed !== !1,
				...n.parentId ? { parent_id: n.parentId } : {},
				...n.poolId ? { pool_id: n.poolId } : {},
				...n.usage ? { usage: n.usage } : {},
				...n.applicationType ? { application_type: n.applicationType } : {},
				...n.description ? { description: n.description } : {},
				...t.size > ed ? { multipart: !0 } : {}
			},
			signal: o
		});
		if (!(s = i.taskId ?? "")) throw new V("The drive returned an unreadable upload task.", 502);
		if (i.uploadUrl) await rd(i.uploadUrl, t, i.contentType || r, (e) => nd(n, e, t.size), o);
		else if (i.uploadId && i.partSize && i.partSize > 0 && i.partCount && i.partCount > 0) await od(e, t, s, i, n, o);
		else throw new V("The drive returned an unreadable upload plan.", 502);
		let a = await e.api.request(`/files/upload/${encodeURIComponent(s)}/complete`, {
			method: "POST",
			signal: o
		});
		return n.onProgress?.(100), a;
	} catch (t) {
		throw i.abort(), s && !n.signal?.aborted && await ad(e, s), t;
	} finally {
		n.signal?.removeEventListener("abort", a);
	}
}
function cd(e = {}) {
	let t = (e.baseUrl ?? fu()).trim().replace(/\/+$/, ""), n = uu(t, e.credentials), r = e.headers, i = du({
		...e,
		baseUrl: t,
		credentials: n
	}), a = {
		api: i,
		baseUrl: t,
		credentials: n,
		headers: r,
		onUnauthorized: e.onUnauthorized
	};
	return {
		baseUrl: t,
		async list(e, t = {}, n) {
			let r = e ? `/files/${encodeURIComponent(e)}/children` : "/files/root/children", a = await i.requestPage(mu(r, hu(t)), { signal: n });
			return {
				items: a.data,
				total: a.count
			};
		},
		async unindexed(e = {}, t) {
			let n = await i.requestPage(mu("/files/unindexed", hu(e)), { signal: t });
			return {
				items: n.data,
				total: n.count
			};
		},
		async breadcrumb(e, t) {
			let n = await i.request(`/files/${encodeURIComponent(e)}/breadcrumb`, { signal: t });
			return Array.isArray(n) ? n : [];
		},
		file(e, t) {
			return i.request(`/files/${encodeURIComponent(e)}/info`, { signal: t });
		},
		upload: async function(e, t = {}) {
			try {
				return await sd(a, e, t);
			} catch (n) {
				if (t.signal?.aborted || !gu(n)) throw n;
				return t.onProgress?.(0), id(a, e, t);
			}
		},
		cancelUpload: (e) => ad(a, e)
	};
}
async function ld(e, t, n = {}) {
	try {
		return await e.upload(t, n);
	} catch (e) {
		throw e instanceof Error ? e : Error(_u(e));
	}
}
// src/lib/driveFiles.ts
var ud = {
	folder: [],
	image: [
		"png",
		"jpg",
		"jpeg",
		"gif",
		"webp",
		"avif",
		"heic",
		"svg",
		"bmp",
		"tif",
		"tiff",
		"ico"
	],
	video: [
		"mp4",
		"mov",
		"mkv",
		"webm",
		"avi",
		"m4v",
		"mpg",
		"mpeg",
		"ogv"
	],
	audio: [
		"mp3",
		"flac",
		"wav",
		"ogg",
		"m4a",
		"aac",
		"opus",
		"wma"
	],
	document: [
		"pdf",
		"doc",
		"docx",
		"odt",
		"rtf",
		"txt",
		"md",
		"markdown",
		"pages",
		"ppt",
		"pptx",
		"odp",
		"key"
	],
	archive: [
		"zip",
		"tar",
		"gz",
		"tgz",
		"bz2",
		"xz",
		"zst",
		"7z",
		"rar",
		"dmg",
		"iso"
	],
	code: /* @__PURE__ */ "js.mjs.cjs.ts.tsx.jsx.vue.py.go.rs.rb.java.kt.c.h.cpp.hpp.cs.sh.zsh.bash.css.scss.less.html.htm.xml.yaml.yml.toml.ini.env.sql.proto.graphql".split("."),
	data: [
		"json",
		"jsonl",
		"ndjson",
		"csv",
		"tsv",
		"xls",
		"xlsx",
		"ods",
		"parquet",
		"sqlite",
		"db"
	]
}, dd = {
	png: "image/png",
	jpg: "image/jpeg",
	jpeg: "image/jpeg",
	gif: "image/gif",
	webp: "image/webp",
	avif: "image/avif",
	svg: "image/svg+xml",
	bmp: "image/bmp",
	ico: "image/x-icon",
	mp4: "video/mp4",
	webm: "video/webm",
	mov: "video/quicktime",
	mkv: "video/x-matroska",
	avi: "video/x-msvideo",
	mp3: "audio/mpeg",
	wav: "audio/wav",
	ogg: "audio/ogg",
	flac: "audio/flac",
	m4a: "audio/mp4",
	aac: "audio/aac",
	opus: "audio/opus",
	pdf: "application/pdf",
	txt: "text/plain",
	md: "text/markdown",
	csv: "text/csv",
	json: "application/json",
	zip: "application/zip",
	gz: "application/gzip",
	tar: "application/x-tar",
	zst: "application/zstd"
}, fd = [
	["image/", "image"],
	["video/", "video"],
	["audio/", "audio"]
];
function pd(e) {
	let t = (e ?? "").split(/[?#]/)[0] ?? "", n = t.lastIndexOf(".");
	return n >= 0 ? t.slice(n + 1).toLowerCase() : "";
}
function md(e) {
	if (e.isFolder) return "inode/directory";
	let t = e.object?.mimeType;
	if (typeof t == "string" && t.trim()) return t;
	let n = e.fileMeta ?? e.object?.meta ?? {}, r = n.mime_type ?? n.mimeType ?? n.content_type;
	return typeof r == "string" && r.trim() ? r : dd[pd(e.name)] ?? "application/octet-stream";
}
function hd(e) {
	let t = e.object?.size ?? e.fileMeta?.size;
	return typeof t == "number" && Number.isFinite(t) && t > 0 ? t : 0;
}
function gd(e) {
	if (e.isFolder) return "folder";
	let t = pd(e.name), n = md(e).toLowerCase();
	for (let [e, t] of fd) if (n.startsWith(e)) return t;
	for (let [e, n] of Object.entries(ud)) if (n.includes(t)) return e;
	return n === "application/pdf" || n.startsWith("text/") || n.includes("word") || n.includes("presentation") || n.includes("opendocument.text"), "document";
}
var _d = {
	folder: "Folder",
	image: "Image",
	video: "Video",
	audio: "Audio",
	document: "Document",
	archive: "Archive",
	code: "Source",
	data: "Data"
};
function ef(e) {
	let t = gd(e);
	if (t === "document" && !e.isFolder) {
		let n = pd(e.name);
		if (n === "pdf") return {
			group: t,
			label: "PDF"
		};
		if (n) return {
			group: t,
			label: n.toUpperCase()
		};
	}
	return {
		group: t,
		label: _d[t]
	};
}
function tf(e, t = 1) {
	if (!e || e <= 0) return "0 B";
	let n = [
		"B",
		"KB",
		"MB",
		"GB",
		"TB"
	], r = Math.min(n.length - 1, Math.floor(Math.log(e) / Math.log(1024))), i = e / 1024 ** r;
	return `${(r === 0 ? Math.round(i).toString() : i.toFixed(t)).replace(/\.0+$/, "")} ${n[r]}`;
}
function nf(e = {}) {
	return {
		view: e.view === "folders" || e.view === "any" ? e.view : "files",
		multiple: e.multiple === !0,
		mimeTypes: (e.mimeTypes ?? []).map((e) => e.trim()).filter(Boolean),
		kinds: (e.kinds ?? []).map((e) => e.trim().toLowerCase()).filter(Boolean),
		extensions: (e.extensions ?? []).map((e) => e.trim().replace(/^\./, "").toLowerCase()).filter(Boolean),
		startFolderId: e.startFolderId?.trim() || null,
		upload: e.upload === !0,
		title: e.title?.trim() ?? "",
		description: e.description?.trim() ?? "",
		emptyHint: e.emptyHint?.trim() ?? "",
		allowUnindexed: e.allowUnindexed !== !1,
		pageSize: e.pageSize && e.pageSize > 0 ? e.pageSize : 100
	};
}
function rf(e, t) {
	let n = md(e).toLowerCase();
	return t.some((e) => {
		let t = e.trim().toLowerCase();
		return t ? t.endsWith("/*") ? n.startsWith(t.slice(0, -1)) : n === t : !1;
	});
}
function af(e, t) {
	if (e.isFolder) return t.view === "folders" || t.view === "any";
	if (t.view === "folders") return !1;
	if (!(t.mimeTypes.length > 0 || t.kinds.length > 0 || t.extensions.length > 0)) return !0;
	if (t.mimeTypes.length > 0 && !rf(e, t.mimeTypes)) return !1;
	if (t.kinds.length > 0) {
		let n = gd(e);
		if (!t.kinds.some((e) => e === n)) return !1;
	}
	if (t.extensions.length > 0) {
		let n = pd(e.name);
		if (!t.extensions.some((e) => e === n)) return !1;
	}
	return !0;
}
function of(e) {
	return [...e.mimeTypes, ...e.extensions.map((e) => `.${e}`)].join(",");
}
function sf(e) {
	return e.permissionStatus?.visibility === "public";
}
function cf(e) {
	let t = e.object?.meta ?? {}, n = e.fileMeta ?? {}, r = {
		...t,
		...n
	};
	return {
		id: e.id,
		name: e.name,
		mimeType: md(e),
		hasCompression: e.object?.hasCompression,
		hasThumbnail: e.object?.hasThumbnail,
		fileMeta: r
	};
}
function lf(e, t) {
	switch (e) {
		case "folder": return t.kindFolder;
		case "image": return t.kindImage;
		case "video": return t.kindVideo;
		case "audio": return t.kindAudio;
		case "archive": return t.kindArchive;
		case "code": return t.kindCode;
		case "data": return t.kindData;
		default: return t.kindDocument;
	}
}
// src/lib/labels.ts
function U(e, t) {
	return e.replace(/\{(\w+)\}/g, (e, n) => n in t ? String(t[n]) : e);
}
// src/lib/picker.ts
var uf = 100, df = 24, ff = 5e3, pf = 240;
function mf(e) {
	let t = () => typeof e.client == "function" ? e.client() : e.client, r = () => typeof e.options == "function" ? e.options() : e.options, i = () => e.rootLabel?.() ?? "My Drive", a = (t) => e.describeError ? e.describeError(t) : t instanceof Error ? t.message : "The drive did not answer.", o = C("drive"), s = C(r().startFolderId), c = C([{
		id: null,
		name: i()
	}]), l = C([]), u = C(0), d = C(!1), f = C(!1), p = C(""), m = C(""), h = s.value, g = c.value, _ = 0, v, y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = 0, S = n(() => l.value.length < u.value), w = n(() => !d.value && !p.value && l.value.length === 0);
	function T() {
		if (m.value.trim()) return null;
		let e = o.value === "drive" ? s.value ?? "" : "";
		return `${o.value}:${e}:${r().view}`;
	}
	function E(e, t) {
		for (y.delete(e), y.set(e, t); y.size > df;) {
			let e = y.keys().next().value;
			if (e === void 0) break;
			y.delete(e);
		}
	}
	function D(e) {
		let t = y.get(e);
		if (t) return y.delete(e), y.set(e, t), t;
	}
	function O(e) {
		let t = b.get(e);
		if (t) return t;
		let n = x, r = k(0).then((t) => {
			let r = {
				...t,
				at: Date.now()
			};
			return n === x && E(e, r), r;
		});
		return b.set(e, r), r.then(() => b.delete(e), () => b.delete(e)), r;
	}
	async function k(e) {
		let n = r(), i = {
			offset: e,
			take: n.pageSize || uf,
			query: m.value.trim() || void 0,
			order: "name",
			orderDesc: !1,
			recycled: !1,
			isFolder: n.view === "folders" || void 0
		};
		return o.value === "unindexed" ? t().unindexed(i) : s.value ? t().list(s.value, i) : t().list(null, i);
	}
	async function A(e, t, n) {
		try {
			let r = await O(e);
			if (t !== _ || T() !== e || l.value.length > n) return;
			l.value = r.items, u.value = r.total;
		} catch {}
	}
	async function j(e = !1, t = !1) {
		let n = ++_;
		e ? f.value = !0 : d.value = !0, e || (p.value = "");
		let r = T();
		try {
			if (!e && r && !t) {
				let e = D(r);
				if (e) {
					l.value = e.items, u.value = e.total, d.value = !1, Date.now() - e.at >= ff && A(r, n, e.items.length);
					return;
				}
			}
			let i = e ? l.value.length : 0, a = !e && r && !t ? await O(r) : await k(i).then((e) => ({
				...e,
				at: Date.now()
			}));
			if (n !== _) return;
			e ? (l.value = [...l.value, ...a.items], u.value = a.total) : (l.value = a.items, u.value = a.total, r && E(r, a));
		} catch (t) {
			if (n !== _ || t instanceof DOMException && t.name === "AbortError") return;
			p.value = a(t), e || (l.value = [], u.value = 0);
		} finally {
			n === _ && (d.value = !1, f.value = !1);
		}
	}
	async function M(e) {
		if (o.value !== "drive") return;
		if (s.value = e, h = e, m.value = "", e === null) {
			c.value = [{
				id: null,
				name: i()
			}], g = c.value, await j();
			return;
		}
		let n = c.value.findIndex((t) => t.id === e);
		n >= 0 && (c.value = c.value.slice(0, n + 1)), g = c.value;
		let r = t().breadcrumb(e).catch(() => null);
		await j();
		let a = await r;
		a && o.value === "drive" && s.value === e && (c.value = [{
			id: null,
			name: i()
		}, ...a.map((e) => ({
			id: e.id,
			name: e.name
		}))], g = c.value);
	}
	return e.immediate !== !1 && M(s.value), {
		source: o,
		folderId: s,
		crumbs: c,
		items: l,
		total: u,
		loading: d,
		loadingMore: f,
		error: p,
		query: m,
		hasMore: S,
		isEmpty: w,
		load: j,
		enter: M,
		jumpTo: function(e) {
			let t = c.value[e];
			t && t.id !== s.value && M(t.id);
		},
		search: function(e) {
			m.value = e, window.clearTimeout(v), v = window.setTimeout(() => {
				j();
			}, pf);
		},
		setSource: function(e) {
			e !== o.value && (e !== "unindexed" || r().view !== "folders") && (o.value === "drive" && (h = s.value, g = c.value), o.value = e, m.value = "", p.value = "", l.value = [], u.value = 0, e === "unindexed" ? s.value = null : (s.value = h, c.value = g), j());
		},
		reset: function() {
			window.clearTimeout(v), o.value = "drive", s.value = r().startFolderId, h = s.value, c.value = [{
				id: null,
				name: i()
			}], g = c.value, m.value = "", l.value = [], u.value = 0, p.value = "", d.value = !1, f.value = !1, y.clear(), x += 1, b.clear(), M(s.value);
		},
		reload: () => j(!1, !0),
		loadMore: () => j(!0),
		dispose: function() {
			window.clearTimeout(v), b.clear();
		}
	};
}
// src/types/picker.ts
var hf = {
	root: "My Drive",
	title: "Choose a file",
	description: "Pick something from your Solar Network drive.",
	breadcrumb: "Location",
	up: "Go up one folder",
	openFolder: "Open folder",
	search: "Search this folder",
	searchPlaceholder: "Search this folder",
	searchUnindexed: "Search uploads",
	retry: "Try again",
	loadMore: "Load more",
	loadingMore: "Loading…",
	cancel: "Cancel",
	close: "Close",
	select: "Select",
	selectedOne: "1 selected",
	selectedMany: "{n} selected",
	nothingSelected: "Nothing selected",
	empty: "This folder is empty.",
	emptyFiltered: "Nothing here matches what this app accepts.",
	emptySearch: "Nothing here matches “{query}”.",
	emptyUnindexed: "No uploads here yet. Upload a file to keep it out of your drive tree.",
	sources: "File source",
	driveTab: "Drive",
	unindexedTab: "Uploads",
	upload: "Upload",
	uploading: "{percent}%",
	uploadingFile: "Uploading {name}…",
	drop: "Drop to upload",
	dropHintFolder: "Files land in {folder}.",
	dropHintUnindexed: "The file stays out of your drive tree until you pick it.",
	new: "New",
	removeNew: "Remove this upload",
	notAccepted: "Not accepted",
	errorForbidden: "This folder is not readable with this account.",
	errorMissing: "This folder no longer exists.",
	errorUnknown: "The drive did not answer.",
	errorUpload: "The upload failed.",
	kindFolder: "Folder",
	kindImage: "Image",
	kindVideo: "Video",
	kindAudio: "Audio",
	kindDocument: "Document",
	kindArchive: "Archive",
	kindCode: "Source",
	kindData: "Data"
}, gf = ["aria-label"], _f = { class: "file-picker-head" }, ep = { class: "icon-tile icon-tile-primary" }, tp = { class: "file-picker-head-copy" }, np = { class: "title file-picker-title" }, rp = { class: "voice file-picker-guidance" }, ip = ["aria-label", "title"], ap = ["aria-label"], op = ["aria-selected"], sp = ["aria-selected"], cp = {
	key: 1,
	class: "file-picker-trail"
}, lp = [
	"aria-label",
	"title",
	"disabled"
], up = ["aria-label"], dp = {
	key: 0,
	class: "file-picker-sep",
	"aria-hidden": "true"
}, fp = ["onClick"], pp = { class: "file-picker-toolbar" }, mp = { class: "file-picker-search" }, hp = [
	"value",
	"placeholder",
	"aria-label"
], gp = ["accept", "multiple"], _p = ["disabled", "title"], em = {
	key: 0,
	class: "file-picker-skeletons",
	"aria-hidden": "true"
}, tm = {
	key: 1,
	class: "file-picker-state"
}, nm = { class: "file-picker-state-text is-error" }, rm = {
	key: 2,
	class: "file-picker-state"
}, im = { class: "file-picker-empty-icon" }, am = { class: "voice file-picker-state-text" }, om = ["aria-multiselectable"], sm = [
	"id",
	"aria-selected",
	"aria-disabled",
	"onClick",
	"onDblclick",
	"onFocus"
], cm = {
	key: 0,
	class: "file-picker-check",
	"aria-hidden": "true"
}, lm = {
	key: 1,
	class: "file-picker-check-spacer",
	"aria-hidden": "true"
}, um = ["title"], dm = {
	key: 2,
	class: "chip chip-active file-picker-new"
}, fm = {
	key: 3,
	class: "file-picker-not-accepted"
}, pm = { class: "file-picker-size" }, mm = { class: "file-picker-kind" }, hm = [
	"aria-label",
	"title",
	"onClick"
], gm = [
	"aria-label",
	"title",
	"onClick"
], _m = {
	key: 0,
	class: "file-picker-more"
}, eh = ["disabled"], th = {
	key: 2,
	class: "file-picker-overlay",
	role: "status",
	"aria-live": "polite"
}, nh = { class: "file-picker-overlay-icon" }, rh = { class: "voice file-picker-overlay-text" }, ih = {
	key: 0,
	class: "file-picker-overlay-meter",
	"aria-hidden": "true"
}, ah = {
	key: 1,
	class: "file-picker-overlay-hint"
}, oh = { class: "file-picker-foot" }, sh = { class: "file-picker-actions" }, ch = ["disabled"], lh = /* @__PURE__ */ u({
	__name: "FilePicker",
	props: {
		open: {
			type: Boolean,
			default: !1
		},
		client: {},
		options: {},
		labels: {},
		dismissible: {
			type: Boolean,
			default: !0
		}
	},
	emits: [
		"update:open",
		"picked",
		"cancelled",
		"error"
	],
	setup(t, { expose: s, emit: u }) {
		let d = t, f = u, p = n(() => ({
			...hf,
			...d.labels
		})), v = n(() => nf(d.options)), b = null;
		function x() {
			return d.client ? d.client : b ??= cd();
		}
		let { source: S, folderId: T, crumbs: E, items: A, loading: M, loadingMore: ee, error: te, query: P, hasMore: ne, isEmpty: le, enter: _e, jumpTo: tt, search: rt, setSource: at, reset: st, reload: ut, loadMore: dt, dispose: ft } = mf({
			client: x,
			options: () => v.value,
			rootLabel: () => p.value.root,
			describeError: function(e) {
				return e instanceof V ? e.status === 403 ? p.value.errorForbidden : e.status === 404 ? p.value.errorMissing : e.message || p.value.errorUnknown : e instanceof Error && e.message ? e.message : p.value.errorUnknown;
			},
			immediate: !1
		}), pt = n(() => JSON.stringify(v.value)), mt = C(null), ht = C(null), I = C(/* @__PURE__ */ new Map()), L = C([]), gt = C(null), _t = C(0), R = C(!1), en = C(0), tn = C(""), nn = C(""), rn = null, an = j(), on = n(() => v.value.multiple), sn = n(() => [...I.value.values()]), cn = n(() => I.value.size), ln = n(() => v.value.upload), un = n(() => v.value.allowUnindexed && v.value.view !== "folders"), dn = n(() => _t.value > 0), fn = n(() => E.value[E.value.length - 1]?.name ?? p.value.root), pn = n(() => S.value === "unindexed" ? p.value.searchUnindexed : p.value.searchPlaceholder), mn = n(() => S.value === "drive" ? U(p.value.dropHintFolder, { folder: fn.value }) : p.value.dropHintUnindexed), hn = n(() => v.value.title || p.value.title), gn = n(() => v.value.description || p.value.description), _n = n(() => of(v.value) || void 0), er = n(() => cn.value === 0 ? !1 : !on.value || sn.value.every((e) => af(e, v.value))), tr = n(() => {
			let e = P.value.trim();
			return e ? U(p.value.emptySearch, { query: e }) : v.value.emptyHint ? v.value.emptyHint : v.value.view === "files" && A.value.length > 0 ? p.value.emptyFiltered : S.value === "unindexed" ? p.value.emptyUnindexed : p.value.empty;
		}), nr = n(() => {
			if (S.value === "drive") return A.value;
			let e = new Set(L.value.map((e) => e.id));
			return [...L.value, ...A.value.filter((t) => !e.has(t.id))];
		}), rr = {
			folder: he,
			image: ge,
			video: ct,
			audio: et,
			document: fe,
			archive: re,
			code: ce,
			data: ue
		};
		function ir(e) {
			let t = gd(e);
			if (t === "document" && !e.isFolder) {
				let t = pd(e.name);
				if (t === "pdf") return me;
				if (t === "xlsx" || t === "xls" || t === "csv" || t === "ods") return de;
				if (t === "pptx" || t === "ppt" || t === "odp" || t === "key") return nt;
				if (!t) return pe;
			}
			return rr[t];
		}
		function z(e) {
			return I.value.has(e.id);
		}
		function ar(e) {
			return af(e, v.value);
		}
		function or(e) {
			return L.value.some((t) => t.id === e.id);
		}
		function sr(e) {
			return e.isFolder && v.value.view === "files";
		}
		function cr(e) {
			return `${an}-row-${e}`;
		}
		function lr(e) {
			e.isFolder && S.value === "drive" && (gt.value = null, _e(e.id));
		}
		function ur(e) {
			if (!ar(e)) return;
			let t = new Map(I.value);
			t.has(e.id) ? t.delete(e.id) : (on.value || t.clear(), t.set(e.id, e)), I.value = t;
		}
		function dr(e) {
			sr(e) ? lr(e) : (e.isFolder, ur(e));
		}
		function fr(e) {
			if (e.isFolder) {
				if (v.value.view === "files") {
					lr(e);
					return;
				}
				z(e) || ur(e), on.value || _r();
			} else ar(e) && (z(e) || ur(e), on.value || _r());
		}
		function pr(e) {
			let t = nr.value;
			if (t.length === 0) return;
			let n = t.findIndex((e) => e.id === gt.value), r = n < 0 ? 0 : Math.min(t.length - 1, Math.max(0, n + e));
			gt.value = t[r]?.id ?? null;
			let i = document.getElementById(cr(gt.value ?? ""));
			i?.focus(), i?.scrollIntoView?.({ block: "nearest" });
		}
		function mr(e) {
			if (e.key === "ArrowDown") e.preventDefault(), pr(1);
			else if (e.key === "ArrowUp") e.preventDefault(), pr(-1);
			else if (e.key === "Enter") {
				let t = nr.value.find((e) => e.id === gt.value);
				if (!t) return;
				e.preventDefault(), dr(t);
			}
		}
		function hr(e) {
			let t = ef(e);
			return {
				id: e.id,
				name: e.name,
				isFolder: e.isFolder,
				mimeType: md(e),
				size: hd(e),
				extension: pd(e.name),
				kind: t.label,
				parentId: e.parentId ?? null,
				createdAt: e.createdAt ?? "",
				updatedAt: e.updatedAt ?? "",
				isPublic: sf(e),
				file: e
			};
		}
		function gr() {
			let e = mt.value;
			e?.open && typeof e.close == "function" && e.close();
		}
		function B() {
			rn?.abort(), rn = null;
		}
		function _r() {
			er.value && !R.value && function(e) {
				f("picked", e), f("update:open", !1), gr();
			}(sn.value.map(hr));
		}
		function ei() {
			d.dismissible && (B(), f("cancelled"), f("update:open", !1), gr());
		}
		function ti() {
			I.value = /* @__PURE__ */ new Map();
		}
		function ni() {
			R.value || ht.value?.click();
		}
		function ri(e) {
			let t = e.target, n = Array.from(t.files ?? []);
			t.value = "", n.length && li(n);
		}
		function ii(e) {
			return Array.from(e.dataTransfer?.types ?? []).includes("Files");
		}
		function ai(e) {
			ln.value && ii(e) && (e.preventDefault(), _t.value += 1);
		}
		function oi(e) {
			ln.value && ii(e) && (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = "copy"));
		}
		function si() {
			_t.value = Math.max(0, _t.value - 1);
		}
		function ci(e) {
			if (!ln.value) return;
			e.preventDefault(), _t.value = 0;
			let t = Array.from(e.dataTransfer?.files ?? []);
			t.length && li(t);
		}
		async function li(e) {
			if (!ln.value || R.value || e.length === 0) return;
			R.value = !0, nn.value = "";
			let t = S.value === "drive", n = t ? T.value : null, r = new AbortController();
			rn = r;
			let i = new Map(I.value), a = [];
			try {
				for (let [o, s] of e.entries()) {
					tn.value = s.name, en.value = 0;
					let c = await x().upload(s, {
						indexed: t,
						parentId: n,
						signal: r.signal,
						onProgress: (e) => {
							en.value = e;
						}
					});
					a.push(c), t || (L.value = [c, ...L.value]), af(c, v.value) && (on.value || i.clear(), i.set(c.id, c)), en.value = Math.round((o + 1) / e.length * 100);
				}
				I.value = i;
			} catch (e) {
				if (!r.signal.aborted) {
					let t = e instanceof Error && e.message ? e.message : p.value.errorUpload;
					nn.value = t, f("error", t);
				}
			} finally {
				rn === r && (rn = null), R.value = !1, tn.value = "";
			}
			a.length > 0 && !r.signal.aborted && await ut();
		}
		function ui() {
			B(), ti(), L.value = [], nn.value = "", tn.value = "", en.value = 0, gt.value = null, _t.value = 0, st();
		}
		return N(() => d.open, async (e) => {
			e ? (await m(), function() {
				let e = mt.value;
				e && (e.open || (typeof e.showModal == "function" ? e.showModal() : e.setAttribute("open", "")));
			}(), ui()) : (B(), gr());
		}, { immediate: !0 }), N(pt, () => {
			d.open && ui();
		}), _(() => {
			B(), ft(), gr();
		}), s({
			confirm: _r,
			cancel: ei,
			clearSelection: ti,
			resetPicker: ui
		}), (n, s) => t.open ? (y(), a("dialog", {
			key: 0,
			ref_key: "dialogEl",
			ref: mt,
			class: "file-picker-dialog",
			"aria-modal": "true",
			"aria-label": hn.value,
			onCancel: F(ei, ["prevent"]),
			onClick: F(ei, ["self"])
		}, [o("div", {
			class: "file-picker",
			onDragenter: ai,
			onDragover: oi,
			onDragleave: si,
			onDrop: ci
		}, [
			o("header", _f, [
				o("span", ep, [l(k(he), { "aria-hidden": "true" })]),
				o("div", tp, [o("h2", np, O(hn.value), 1), o("p", rp, O(gn.value), 1)]),
				t.dismissible ? (y(), a("button", {
					key: 0,
					type: "button",
					class: "file-picker-close",
					"aria-label": p.value.close,
					title: p.value.close,
					onClick: ei
				}, [l(k(se), { "aria-hidden": "true" })], 8, ip)) : i("", !0)
			]),
			un.value ? (y(), a("div", {
				key: 0,
				class: "file-picker-sources",
				role: "tablist",
				"aria-label": p.value.sources
			}, [o("button", {
				type: "button",
				role: "tab",
				class: "file-picker-tab",
				"aria-selected": k(S) === "drive",
				onClick: s[0] ||= (e) => k(at)("drive")
			}, O(p.value.driveTab), 9, op), o("button", {
				type: "button",
				role: "tab",
				class: "file-picker-tab",
				"aria-selected": k(S) === "unindexed",
				onClick: s[1] ||= (e) => k(at)("unindexed")
			}, O(p.value.unindexedTab), 9, sp)], 8, ap)) : i("", !0),
			k(S) === "drive" ? (y(), a("div", cp, [o("button", {
				type: "button",
				class: "file-picker-up",
				"aria-label": p.value.up,
				title: p.value.up,
				disabled: k(E).length <= 1,
				onClick: s[2] ||= (e) => k(_e)(k(E)[k(E).length - 2]?.id ?? null)
			}, [l(k(ie), { "aria-hidden": "true" })], 8, lp), o("nav", {
				class: "file-picker-crumbs",
				"aria-label": p.value.breadcrumb
			}, [(y(!0), a(e, null, w(k(E), (t, n) => (y(), a(e, { key: t.id ?? "root" }, [n > 0 ? (y(), a("span", dp, "/")) : i("", !0), o("button", {
				type: "button",
				class: h(["file-picker-crumb", { "is-current": n === k(E).length - 1 }]),
				onClick: (e) => k(tt)(n)
			}, O(t.name), 11, fp)], 64))), 128))], 8, up)])) : i("", !0),
			o("div", pp, [o("label", mp, [l(k(it), { "aria-hidden": "true" }), o("input", {
				type: "search",
				value: k(P),
				placeholder: pn.value,
				"aria-label": p.value.search,
				onInput: s[3] ||= (e) => k(rt)(e.target.value)
			}, null, 40, hp)]), ln.value ? (y(), a(e, { key: 0 }, [o("input", {
				ref_key: "fileInput",
				ref: ht,
				class: "sr-only",
				type: "file",
				tabindex: "-1",
				"aria-hidden": "true",
				accept: _n.value,
				multiple: on.value,
				onChange: ri
			}, null, 40, gp), o("button", {
				type: "button",
				class: "btn btn-ghost btn-sm file-picker-upload",
				disabled: R.value,
				title: ln.value ? p.value.upload : void 0,
				onClick: ni
			}, [l(k(ot), {
				class: "size-3.5",
				"aria-hidden": "true"
			}), c(" " + O(R.value ? k(U)(p.value.uploading, { percent: en.value }) : p.value.upload), 1)], 8, _p)], 64)) : i("", !0)]),
			o("div", {
				class: "file-picker-list",
				onKeydown: mr
			}, [k(M) ? (y(), a("div", em, [(y(), a(e, null, w(6, (e) => o("div", {
				key: e,
				class: "file-picker-skeleton"
			})), 64))])) : k(te) ? (y(), a("div", tm, [
				l(k(lt), {
					class: "size-5 text-error",
					"aria-hidden": "true"
				}),
				o("p", nm, O(k(te)), 1),
				o("button", {
					type: "button",
					class: "btn btn-ghost btn-xs",
					onClick: s[4] ||= (e) => k(ut)()
				}, O(p.value.retry), 1)
			])) : k(le) && cn.value === 0 ? (y(), a("div", rm, [
				o("span", im, [l(k(he), {
					class: "size-5 text-faint",
					"aria-hidden": "true"
				})]),
				o("p", am, O(tr.value), 1),
				ln.value ? (y(), a("button", {
					key: 0,
					type: "button",
					class: "btn btn-outline btn-xs",
					onClick: ni
				}, [l(k(ot), {
					class: "size-3",
					"aria-hidden": "true"
				}), c(" " + O(p.value.upload), 1)])) : i("", !0)
			])) : (y(), a(e, { key: 3 }, [o("ul", {
				class: "file-picker-rows",
				role: "listbox",
				"aria-multiselectable": on.value
			}, [(y(!0), a(e, null, w(nr.value, (e) => (y(), a("li", {
				id: cr(e.id),
				key: e.id,
				tabindex: "0",
				role: "option",
				"aria-selected": z(e),
				"aria-disabled": !ar(e) && !sr(e),
				class: h(["file-picker-row", {
					"is-chosen": z(e),
					"is-dimmed": !ar(e) && !sr(e),
					"is-folder": e.isFolder
				}]),
				onClick: (t) => dr(e),
				onDblclick: F((t) => fr(e), ["stop"]),
				onFocus: (t) => gt.value = e.id
			}, [
				ar(e) ? (y(), a("span", cm, [z(e) ? (y(), r(k(ae), {
					key: 0,
					class: "size-3"
				})) : i("", !0)])) : (y(), a("span", lm)),
				(y(), r(D(ir(e)), {
					class: "size-4 shrink-0 text-faint",
					"aria-hidden": "true"
				})),
				o("span", {
					class: "file-picker-name",
					title: e.name
				}, O(e.name), 9, um),
				or(e) ? (y(), a("span", dm, O(p.value.new), 1)) : !e.isFolder && !ar(e) ? (y(), a("span", fm, O(p.value.notAccepted), 1)) : i("", !0),
				o("span", pm, O(e.isFolder ? "—" : k(tf)(k(hd)(e))), 1),
				o("span", mm, O(function(e) {
					return lf(gd(e), p.value);
				}(e)), 1),
				or(e) ? (y(), a("button", {
					key: 4,
					type: "button",
					class: "file-picker-remove",
					"aria-label": p.value.removeNew,
					title: p.value.removeNew,
					onClick: F((t) => function(e) {
						L.value = L.value.filter((t) => t.id !== e.id);
						let t = new Map(I.value);
						t.delete(e.id), I.value = t;
					}(e), ["stop"])
				}, [l(k(se), {
					class: "size-3",
					"aria-hidden": "true"
				})], 8, hm)) : i("", !0),
				e.isFolder ? (y(), a("button", {
					key: 5,
					type: "button",
					class: "file-picker-open",
					"aria-label": `${p.value.openFolder}: ${e.name}`,
					title: p.value.openFolder,
					onClick: F((t) => lr(e), ["stop"])
				}, [l(k(oe), {
					class: "size-4",
					"aria-hidden": "true"
				})], 8, gm)) : i("", !0)
			], 42, sm))), 128))], 8, om), k(ne) ? (y(), a("div", _m, [o("button", {
				type: "button",
				class: "btn btn-ghost btn-xs",
				disabled: k(ee),
				onClick: s[5] ||= (e) => k(dt)()
			}, O(k(ee) ? p.value.loadingMore : p.value.loadMore), 9, eh)])) : i("", !0)], 64))], 32),
			dn.value || R.value ? (y(), a("div", th, [
				o("span", nh, [l(k(ot), {
					class: "size-6",
					"aria-hidden": "true"
				})]),
				o("p", rh, O(R.value ? k(U)(p.value.uploadingFile, { name: tn.value }) : p.value.drop), 1),
				R.value ? (y(), a("div", ih, [o("span", { style: g({ width: `${en.value}%` }) }, null, 4)])) : (y(), a("p", ah, O(mn.value), 1))
			])) : i("", !0),
			o("footer", oh, [o("span", {
				class: h(["file-picker-summary", { "is-error": nn.value }]),
				"aria-live": "polite"
			}, [nn.value ? (y(), a(e, { key: 0 }, [c(O(nn.value), 1)], 64)) : cn.value === 0 ? (y(), a(e, { key: 1 }, [c(O(p.value.nothingSelected), 1)], 64)) : cn.value === 1 ? (y(), a(e, { key: 2 }, [c(O(p.value.selectedOne), 1)], 64)) : (y(), a(e, { key: 3 }, [c(O(k(U)(p.value.selectedMany, { n: cn.value })), 1)], 64))], 2), o("div", sh, [t.dismissible ? (y(), a("button", {
				key: 0,
				type: "button",
				class: "btn btn-ghost btn-sm",
				onClick: ei
			}, O(p.value.cancel), 1)) : i("", !0), o("button", {
				type: "button",
				class: "btn btn-primary btn-sm",
				disabled: !er.value || R.value,
				onClick: _r
			}, O(p.value.select), 9, ch)])])
		], 32)], 40, gf)) : i("", !0);
	}
});
// src/lib/upload.ts
function uh(e) {
	return typeof e == "function" ? e() : e;
}
var dh = 2;
function fh(e) {
	let t = C([]), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = [], o = 0, s = 1, c = n(() => t.value.filter((e) => e.status === "queued" || e.status === "uploading"));
	function l(e, n) {
		let r = t.value.findIndex((t) => t.id === e);
		if (r < 0) return;
		let i = {
			...t.value[r],
			...n
		};
		return t.value[r] = i, i;
	}
	function u(e) {
		return t.value.find((t) => t.id === e);
	}
	function d(n, r, i) {
		let a = {
			id: n,
			name: r.name,
			size: r.size,
			progress: 0,
			status: "error",
			error: i,
			retryable: !1
		};
		return t.value = [...t.value, a], e.onFailed?.(i, r, a), a;
	}
	function f() {
		return typeof e.client == "function" ? e.client() : e.client;
	}
	function p() {
		let t = Math.max(1, e.concurrency ?? dh);
		for (; o < t && a.length > 0;) {
			let e = a.shift();
			if (!e) return;
			i.has(e) && (o += 1, m(e).finally(() => {
				--o, p();
			}));
		}
	}
	async function m(t) {
		let n = i.get(t);
		if (!n) return;
		let a = new AbortController();
		r.set(t, a), l(t, {
			status: "uploading",
			progress: 0,
			error: ""
		});
		let o = {
			parentId: n.parentId,
			indexed: n.indexed,
			poolId: n.poolId,
			usage: n.usage,
			applicationType: n.applicationType,
			signal: a.signal,
			onProgress: (e) => l(t, { progress: e })
		};
		try {
			let r = await f().upload(n.file, o), a = l(t, {
				status: "done",
				progress: 100,
				result: r,
				error: ""
			});
			i.delete(t), a && e.onUploaded?.(r, a);
		} catch (r) {
			if (a.signal.aborted) {
				l(t, {
					status: "cancelled",
					error: ""
				});
				return;
			}
			let i = r instanceof Error && r.message ? r.message : "The upload failed.", o = l(t, {
				status: "error",
				error: i
			});
			o && e.onFailed?.(i, n.file, o);
		} finally {
			r.delete(t);
		}
	}
	function h(e) {
		let t = u(e);
		if (t) {
			if (t.status === "queued") {
				let t = a.indexOf(e);
				t >= 0 && a.splice(t, 1), l(e, {
					status: "cancelled",
					error: ""
				});
			} else t.status === "uploading" && r.get(e)?.abort();
		}
	}
	return {
		tasks: t,
		active: c,
		activeCount: n(() => c.value.length),
		busy: n(() => c.value.length > 0),
		overallProgress: n(() => {
			let e = c.value;
			return e.length === 0 ? 0 : Math.round(e.reduce((e, t) => e + t.progress, 0) / e.length);
		}),
		enqueue: function(n) {
			let r = [], o = uh(e.parentId) ?? null, c = uh(e.indexed) !== !1, l = uh(e.poolId), u = uh(e.usage), f = uh(e.applicationType);
			for (let p of n) {
				let n = `upload-${s++}`;
				r.push(n);
				let m = e.validate?.(p);
				m ? d(n, p, m) : (t.value = [...t.value, {
					id: n,
					name: p.name,
					size: p.size,
					progress: 0,
					status: "queued",
					error: ""
				}], i.set(n, {
					file: p,
					parentId: o,
					indexed: c,
					poolId: l,
					usage: u,
					applicationType: f
				}), a.push(n));
			}
			return a.length > 0 && p(), r;
		},
		cancel: h,
		retry: function(t) {
			let n = u(t), r = i.get(t);
			if (!n || !r || n.retryable === !1 || n.status !== "error" && n.status !== "cancelled") return;
			let o = e.validate?.(r.file);
			if (o) {
				let n = l(t, {
					status: "error",
					error: o
				});
				n && e.onFailed?.(o, r.file, n);
			} else l(t, {
				status: "queued",
				progress: 0,
				error: "",
				result: void 0
			}), a.includes(t) || a.push(t), p();
		},
		remove: function(e) {
			h(e), r.get(e)?.abort(), i.delete(e);
			let n = a.indexOf(e);
			n >= 0 && a.splice(n, 1), t.value = t.value.filter((t) => t.id !== e);
		},
		clearFinished: function() {
			let e = /* @__PURE__ */ new Set([
				"done",
				"error",
				"cancelled"
			]);
			t.value = t.value.filter((t) => !e.has(t.status));
		},
		reset: function() {
			for (let e of r.values()) e.abort();
			r.clear(), i.clear(), a.length = 0, o = 0, t.value = [];
		}
	};
}
// src/types/upload.ts
var ph = {
	drop: "Drop files here to upload",
	dropActive: "Drop to upload",
	dropHint: "Or choose files from this device.",
	chooseFiles: "Choose files",
	chooseFile: "Choose file",
	queue: "Uploads",
	queued: "Waiting",
	uploading: "Uploading",
	done: "Uploaded",
	failed: "Failed",
	cancelled: "Cancelled",
	cancel: "Cancel upload of {name}",
	retry: "Upload {name} again",
	remove: "Remove {name} from the list",
	clearFinished: "Clear finished",
	summaryActive: "{n} uploading",
	summaryDone: "{n} uploaded",
	summaryFailed: "{n} failed",
	failedUpload: "The upload failed.",
	notAccepted: "{name} is not an accepted file type.",
	tooLarge: "{name} is too large.",
	disabledHint: "Uploads are unavailable right now."
}, mh = [
	"accept",
	"multiple",
	"disabled"
], hh = {
	key: 0,
	class: "file-upload-drop"
}, gh = { class: "file-upload-icon" }, _h = { class: "file-upload-copy" }, eg = { class: "file-upload-title" }, tg = { class: "file-upload-hint" }, ng = ["disabled"], rg = ["disabled"], ig = ["aria-label"], ag = { class: "file-upload-queue-head" }, og = { class: "file-upload-queue-title" }, sg = {
	class: "file-upload-queue-summary",
	"aria-live": "polite"
}, cg = { class: "file-upload-list" }, lg = { class: "file-upload-task-body" }, ug = { class: "file-upload-task-line" }, dg = ["title"], fg = { class: "file-upload-task-status" }, pg = ["aria-label", "aria-valuenow"], mg = {
	key: 0,
	class: "file-upload-task-error"
}, hg = { class: "file-upload-task-size" }, gg = [
	"aria-label",
	"title",
	"onClick"
], _g = [
	"aria-label",
	"title",
	"onClick"
], e_ = [
	"aria-label",
	"title",
	"onClick"
], t_ = /* @__PURE__ */ u({
	__name: "FileUpload",
	props: {
		client: {},
		parentId: { default: null },
		indexed: {
			type: Boolean,
			default: !0
		},
		multiple: {
			type: Boolean,
			default: !0
		},
		accept: { default: "" },
		disabled: {
			type: Boolean,
			default: !1
		},
		variant: { default: "dropzone" },
		maxSize: {},
		showQueue: {
			type: Boolean,
			default: !0
		},
		labels: {}
	},
	emits: [
		"uploaded",
		"error",
		"update:busy"
	],
	setup(t, { expose: s, emit: u }) {
		let d = t, f = u, p = n(() => ({
			...ph,
			...d.labels
		})), m = C(null), v = C(0), b = n(() => v.value > 0), x = null;
		function S(e) {
			let t = d.accept.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
			if (t.length === 0) return !0;
			let n = e.name.toLowerCase(), r = (e.type || "").toLowerCase();
			return t.some((e) => e.startsWith(".") ? n.endsWith(e) : e.endsWith("/*") ? r.startsWith(e.slice(0, -1)) : r === e);
		}
		let { tasks: T, busy: E, enqueue: D, cancel: A, retry: j, remove: M, clearFinished: ee, reset: te } = fh({
			client: function() {
				return d.client ? d.client : x ??= cd();
			},
			parentId: () => d.parentId ?? null,
			indexed: () => d.indexed,
			validate: (e) => S(e) ? d.maxSize && e.size > d.maxSize ? U(p.value.tooLarge, { name: e.name }) : null : U(p.value.notAccepted, { name: e.name }),
			onUploaded: (e) => f("uploaded", e),
			onFailed: (e, t) => f("error", e, t)
		});
		N(E, (e) => f("update:busy", e));
		let P = n(() => T.value.some((e) => e.status === "done" || e.status === "error" || e.status === "cancelled")), ne = n(() => {
			let e = T.value.filter((e) => e.status === "queued" || e.status === "uploading").length;
			if (e > 0) return U(p.value.summaryActive, { n: e });
			let t = T.value.filter((e) => e.status === "error").length;
			if (t > 0) return U(p.value.summaryFailed, { n: t });
			let n = T.value.filter((e) => e.status === "done").length;
			return n > 0 ? U(p.value.summaryDone, { n }) : p.value.queue;
		});
		function F(e) {
			switch (e.status) {
				case "queued": return p.value.queued;
				case "uploading": return `${p.value.uploading} ${e.progress}%`;
				case "done": return p.value.done;
				case "cancelled": return p.value.cancelled;
				default: return p.value.failed;
			}
		}
		function re() {
			d.disabled || m.value?.click();
		}
		function ie(e) {
			let t = Array.from(e ?? []);
			t.length !== 0 && D(d.multiple ? t : t.slice(0, 1));
		}
		function oe(e) {
			let t = e.target;
			ie(t.files), t.value = "";
		}
		function ce(e) {
			return Array.from(e.dataTransfer?.types ?? []).includes("Files");
		}
		function le(e) {
			!d.disabled && ce(e) && (e.preventDefault(), v.value += 1);
		}
		function ue(e) {
			!d.disabled && ce(e) && (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = "copy"));
		}
		function de() {
			v.value = Math.max(0, v.value - 1);
		}
		function fe(e) {
			d.disabled || (e.preventDefault(), v.value = 0, ie(e.dataTransfer?.files));
		}
		return _(() => te()), s({
			tasks: T,
			busy: E,
			enqueue: D,
			cancel: A,
			retry: j,
			remove: M,
			clearFinished: ee,
			reset: te
		}), (n, s) => (y(), a("div", {
			class: h(["file-upload", [`file-upload-${t.variant}`, {
				"is-dragging": b.value,
				"is-disabled": t.disabled
			}]]),
			onDragenter: le,
			onDragover: ue,
			onDragleave: de,
			onDrop: fe
		}, [
			o("input", {
				ref_key: "fileInput",
				ref: m,
				class: "sr-only",
				type: "file",
				tabindex: "-1",
				"aria-hidden": "true",
				accept: t.accept || void 0,
				multiple: t.multiple,
				disabled: t.disabled,
				onChange: oe
			}, null, 40, mh),
			t.variant === "dropzone" ? (y(), a("div", hh, [
				o("span", gh, [l(k(ot), { "aria-hidden": "true" })]),
				o("div", _h, [o("p", eg, O(b.value ? p.value.dropActive : p.value.drop), 1), o("p", tg, O(t.disabled ? p.value.disabledHint : p.value.dropHint), 1)]),
				o("button", {
					type: "button",
					class: "btn btn-primary btn-sm",
					disabled: t.disabled,
					onClick: re
				}, O(t.multiple ? p.value.chooseFiles : p.value.chooseFile), 9, ng)
			])) : (y(), a("button", {
				key: 1,
				type: "button",
				class: "btn btn-outline btn-sm gap-1.5",
				disabled: t.disabled,
				onClick: re
			}, [l(k(ot), {
				class: "size-3.5",
				"aria-hidden": "true"
			}), c(" " + O(t.multiple ? p.value.chooseFiles : p.value.chooseFile), 1)], 8, rg)),
			t.showQueue && k(T).length > 0 ? (y(), a("section", {
				key: 2,
				class: "file-upload-queue",
				"aria-label": p.value.queue
			}, [o("header", ag, [
				o("span", og, O(p.value.queue), 1),
				o("span", sg, O(ne.value), 1),
				P.value ? (y(), a("button", {
					key: 0,
					type: "button",
					class: "btn btn-ghost btn-xs file-upload-clear",
					onClick: s[0] ||= (...e) => k(ee) && k(ee)(...e)
				}, O(p.value.clearFinished), 1)) : i("", !0)
			]), o("ul", cg, [(y(!0), a(e, null, w(k(T), (e) => (y(), a("li", {
				key: e.id,
				class: "file-upload-task"
			}, [
				o("span", {
					class: h(["file-upload-state", `is-${e.status}`]),
					"aria-hidden": "true"
				}, [e.status === "done" ? (y(), r(k(ae), { key: 0 })) : e.status === "error" ? (y(), r(k(lt), { key: 1 })) : (y(), a("span", {
					key: 2,
					class: h(["dot", e.status === "cancelled" ? "bg-faint" : "bg-primary"])
				}, null, 2))], 2),
				o("div", lg, [
					o("div", ug, [o("span", {
						class: "file-upload-task-name",
						title: e.name
					}, O(e.name), 9, dg), o("span", fg, O(F(e)), 1)]),
					o("div", {
						class: "file-upload-meter",
						role: "progressbar",
						"aria-label": e.name,
						"aria-valuemin": "0",
						"aria-valuemax": "100",
						"aria-valuenow": e.status === "done" ? 100 : e.progress
					}, [o("span", {
						class: h(["file-upload-meter-fill", {
							"is-error": e.status === "error",
							"is-done": e.status === "done"
						}]),
						style: g({ width: `${e.status === "done" ? 100 : e.progress}%` })
					}, null, 6)], 8, pg),
					e.error ? (y(), a("p", mg, O(e.error), 1)) : i("", !0),
					o("span", hg, O(k(tf)(e.size)), 1)
				]),
				e.status === "queued" || e.status === "uploading" ? (y(), a("button", {
					key: 0,
					type: "button",
					class: "file-upload-action",
					"aria-label": k(U)(p.value.cancel, { name: e.name }),
					title: k(U)(p.value.cancel, { name: e.name }),
					onClick: (t) => k(A)(e.id)
				}, [l(k(se), { "aria-hidden": "true" })], 8, gg)) : (e.status === "error" || e.status === "cancelled") && e.retryable !== !1 ? (y(), a("button", {
					key: 1,
					type: "button",
					class: "file-upload-action",
					"aria-label": k(U)(p.value.retry, { name: e.name }),
					title: k(U)(p.value.retry, { name: e.name }),
					onClick: (t) => k(j)(e.id)
				}, [l(k(rt), { "aria-hidden": "true" })], 8, _g)) : i("", !0),
				e.status !== "uploading" && e.status !== "queued" ? (y(), a("button", {
					key: 2,
					type: "button",
					class: "file-upload-action",
					"aria-label": k(U)(p.value.remove, { name: e.name }),
					title: k(U)(p.value.remove, { name: e.name }),
					onClick: (t) => k(M)(e.id)
				}, [l(k(se), { "aria-hidden": "true" })], 8, e_)) : i("", !0)
			]))), 128))])], 8, ig)) : i("", !0)
		], 34));
	}
}), n_ = [
	"title",
	"aria-label",
	"disabled"
], r_ = /* @__PURE__ */ u({
	__name: "IconButton",
	props: {
		label: {},
		tone: { default: "neutral" },
		disabled: { type: Boolean },
		size: { default: "xs" }
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => (y(), a("button", {
			type: "button",
			class: h(["btn btn-quiet px-1", [e.size === "xs" ? "btn-xs" : "btn-sm", e.tone === "danger" ? "hover:text-error" : ""]]),
			title: e.label,
			"aria-label": e.label,
			disabled: e.disabled,
			onClick: r[0] ||= (e) => n("click", e)
		}, [T(t.$slots, "default")], 10, n_));
	}
}), i_ = {
	key: 0,
	class: "lightbox-spinner",
	"aria-hidden": "true"
}, a_ = ["src", "alt"], o_ = ["src"], s_ = {
	key: 3,
	class: "lightbox-audio"
}, c_ = { class: "lightbox-audio-name" }, l_ = ["src"], u_ = {
	key: 4,
	class: "lightbox-file"
}, d_ = { class: "lightbox-audio-name" }, f_ = {
	key: 5,
	class: "lightbox-failed"
}, p_ = ["href"], m_ = { class: "lightbox-bar" }, h_ = {
	class: "lightbox-count",
	"aria-live": "polite"
}, g_ = { class: "lightbox-actions" }, __ = ["href", "download"], e1 = ["aria-label"], t1 = {
	key: 0,
	viewBox: "0 0 16 16",
	fill: "currentColor",
	class: "size-4",
	"aria-hidden": "true"
}, n1 = {
	key: 1,
	viewBox: "0 0 16 16",
	fill: "currentColor",
	class: "size-4",
	"aria-hidden": "true"
}, r1 = ["disabled"], i1 = ["disabled"], a1 = {
	key: 2,
	class: "lightbox-caption",
	"aria-hidden": "true"
}, o1 = /* @__PURE__ */ u({
	__name: "Lightbox",
	setup(t) {
		let { state: r, close: s, setCurrentIndex: l } = _r(), u = C(null), d = C(!1), f = C(!1), p = C(!1), g = 0, b = !1, x = ["", ""], S = C(""), w = n(() => r.attachments.length), T = n(() => r.currentIndex), E = n(() => {
			let e = r.attachments[r.currentIndex];
			return e ? {
				kind: mr(e.mimeType, e.name),
				url: pr(e),
				name: e.name
			} : null;
		});
		function D() {
			d.value = !1, f.value = !1, S.value = "";
		}
		function A(e) {
			let t = T.value + e;
			t < 0 || t >= w.value || (l(t), D(), j());
		}
		function j() {
			if (typeof Image < "u") for (let e of [1, -1]) {
				let t = r.attachments[T.value + e];
				if (!t || mr(t.mimeType, t.name) !== "image") continue;
				let n = new Image();
				n.src = pr(t);
			}
		}
		function M(e) {
			let t = E.value?.url, n = e.target;
			t && n?.getAttribute("src") === t && (S.value = t, f.value = !1);
		}
		function ee(e) {
			let t = E.value?.url, n = e.target;
			t && n?.getAttribute("src") === t && (f.value = !0);
		}
		function te() {
			window.clearTimeout(g), p.value = !1;
			let e = u.value;
			e?.open && typeof e.close == "function" && e.close(), s();
		}
		function P() {
			p.value || (typeof window > "u" || typeof window.matchMedia != "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? te() : (p.value = !0, g = window.setTimeout(te, 400)));
		}
		function ne(e) {
			e.target === u.value && p.value && te();
		}
		function re(e) {
			e !== b && (b = e, e ? (x = [document.documentElement.style.overflow, document.body.style.overflow], document.documentElement.style.overflow = "hidden", document.body.style.overflow = "hidden") : [document.documentElement.style.overflow, document.body.style.overflow] = x);
		}
		function ie(e) {
			r.isOpen && (e.key === "ArrowRight" ? (e.preventDefault(), A(1)) : e.key === "ArrowLeft" ? (e.preventDefault(), A(-1)) : e.key === "Escape" && (e.preventDefault(), P()));
		}
		N(() => E.value?.url, () => D());
		function ae() {
			let e = u.value;
			e && (e.open || (typeof e.showModal == "function" ? e.showModal() : e.setAttribute("open", "")), re(!0), D(), j());
		}
		return N(() => r.isOpen, async (e) => {
			if (e) await m(), ae();
			else {
				window.clearTimeout(g), p.value = !1;
				let e = u.value;
				e?.open && typeof e.close == "function" && e.close(), re(!1);
			}
		}), v(() => {
			window.addEventListener("keydown", ie), r.isOpen && ae();
		}), _(() => {
			window.clearTimeout(g), window.removeEventListener("keydown", ie), re(!1);
		}), (t, n) => k(r).isOpen ? (y(), a("dialog", {
			key: 0,
			ref_key: "dialogEl",
			ref: u,
			class: h(["lightbox", { "is-closing": p.value }]),
			"aria-modal": "true",
			"aria-label": "Media viewer",
			onCancel: F(P, ["prevent"]),
			onAnimationend: ne
		}, [
			o("div", {
				class: "lightbox-stage",
				onClick: F(P, ["self"])
			}, [E.value?.kind === "image" && !f.value && S.value !== E.value.url ? (y(), a("span", i_)) : i("", !0), E.value?.kind === "image" && !f.value ? (y(), a("img", {
				key: E.value.url,
				class: h(["lightbox-image", {
					"is-loaded": S.value === E.value.url,
					"is-zoomed": d.value
				}]),
				src: E.value.url,
				alt: E.value.name,
				draggable: "false",
				decoding: "async",
				onClick: n[0] ||= (e) => d.value = !d.value,
				onLoad: M,
				onError: ee
			}, null, 42, a_)) : E.value?.kind === "video" && !f.value ? (y(), a("video", {
				key: E.value.url,
				class: "lightbox-video",
				src: E.value.url,
				controls: "",
				autoplay: "",
				playsinline: "",
				onError: ee
			}, null, 40, o_)) : E.value?.kind === "audio" && !f.value ? (y(), a("div", s_, [
				n[4] ||= o("svg", {
					viewBox: "0 0 32 32",
					fill: "currentColor",
					class: "size-10",
					"aria-hidden": "true"
				}, [o("path", { d: "M25,16V15A9,9,0,0,0,7,15v1A5,5,0,0,0,7,26H9V15a7,7,0,0,1,14,0V26h2a5,5,0,0,0,0-10ZM4,21a3,3,0,0,1,3-3v6A3,3,0,0,1,4,21Zm21,3V18a3,3,0,0,1,0,6Z" })], -1),
				o("p", c_, O(E.value.name), 1),
				o("audio", {
					src: E.value.url,
					controls: "",
					autoplay: "",
					class: "w-full"
				}, null, 8, l_)
			])) : E.value && !f.value ? (y(), a("div", u_, [n[5] ||= o("svg", {
				viewBox: "0 0 32 32",
				fill: "currentColor",
				class: "size-10",
				"aria-hidden": "true"
			}, [
				o("path", { d: "M25.7,9.3l-7-7C18.5,2.1,18.3,2,18,2H8C6.9,2,6,2.9,6,4v24c0,1.1,0.9,2,2,2h16c1.1,0,2-0.9,2-2V10C26,9.7,25.9,9.5,25.7,9.3z M18,4.4l5.6,5.6H18V4.4z M24,28H8V4h8v6c0,1.1,0.9,2,2,2h6V28z" }),
				o("path", { d: "M10 22H22V24H10z" }),
				o("path", { d: "M10 16H22V18H10z" })
			], -1), o("p", d_, O(E.value.name), 1)])) : f.value ? (y(), a("p", f_, [n[6] ||= c(" The file could not be loaded. ", -1), E.value ? (y(), a("a", {
				key: 0,
				href: E.value.url,
				target: "_blank",
				rel: "noopener noreferrer"
			}, " Open in new tab ", 8, p_)) : i("", !0)])) : i("", !0)]),
			o("div", m_, [o("span", h_, [w.value > 1 ? (y(), a(e, { key: 0 }, [c(O(T.value + 1) + " / " + O(w.value), 1)], 64)) : i("", !0)]), o("div", g_, [
				E.value?.url ? (y(), a("a", {
					key: 0,
					class: "btn btn-circle btn-sm lightbox-btn",
					href: E.value.url,
					download: E.value.name,
					target: "_blank",
					rel: "noopener noreferrer",
					"aria-label": "Download"
				}, [...n[7] ||= [o("svg", {
					viewBox: "0 0 16 16",
					fill: "currentColor",
					class: "size-4",
					"aria-hidden": "true"
				}, [o("path", { d: "M13 7 12.3 6.3 8.5 10.1 8.5 1 7.5 1 7.5 10.1 3.7 6.3 3 7 8 12z" }), o("path", { d: "M13,12v2H3v-2H2v2l0,0c0,0.6,0.4,1,1,1h10c0.6,0,1-0.4,1-1l0,0v-2H13z" })], -1)]], 8, __)) : i("", !0),
				E.value?.kind === "image" && !f.value ? (y(), a("button", {
					key: 1,
					type: "button",
					class: "btn btn-circle btn-sm lightbox-btn",
					"aria-label": d.value ? "Zoom out" : "Zoom in",
					onClick: n[1] ||= (e) => d.value = !d.value
				}, [d.value ? (y(), a("svg", t1, [...n[8] ||= [o("path", { d: "M4 6H9V7H4z" }, null, -1), o("path", { d: "M10.7,10C11.5,9,12,7.8,12,6.5C12,3.5,9.5,1,6.5,1S1,3.5,1,6.5S3.5,12,6.5,12c1.3,0,2.5-0.5,3.5-1.3l3.8,3.8l0.7-0.7L10.7,10z M6.5,11C4,11,2,9,2,6.5S4,2,6.5,2S11,4,11,6.5S9,11,6.5,11L6.5,11z" }, null, -1)]])) : (y(), a("svg", n1, [...n[9] ||= [o("path", { d: "M9 6 7 6 7 4 6 4 6 6 4 6 4 7 6 7 6 9 7 9 7 7 9 7z" }, null, -1), o("path", { d: "M10.7,10C11.5,9,12,7.8,12,6.5C12,3.5,9.5,1,6.5,1S1,3.5,1,6.5S3.5,12,6.5,12c1.3,0,2.5-0.5,3.5-1.3l3.8,3.8l0.7-0.7L10.7,10z M6.5,11C4,11,2,9,2,6.5S4,2,6.5,2S11,4,11,6.5S9,11,6.5,11L6.5,11z" }, null, -1)]]))], 8, e1)) : i("", !0),
				o("button", {
					type: "button",
					class: "btn btn-circle btn-sm lightbox-btn",
					"aria-label": "Close",
					onClick: P
				}, [...n[10] ||= [o("svg", {
					viewBox: "0 0 32 32",
					fill: "currentColor",
					class: "size-4",
					"aria-hidden": "true"
				}, [o("path", { d: "M17.4141 16 24 9.4141 22.5859 8 16 14.5859 9.4143 8 8 9.4141 14.5859 16 8 22.5859 9.4143 24 16 17.4141 22.5859 24 24 22.5859 17.4141 16z" })], -1)]])
			])]),
			w.value > 1 ? (y(), a("button", {
				key: 0,
				type: "button",
				class: "btn btn-circle lightbox-step lightbox-step-prev",
				"aria-label": "Previous",
				disabled: T.value === 0,
				onClick: n[2] ||= (e) => A(-1)
			}, [...n[11] ||= [o("svg", {
				viewBox: "0 0 16 16",
				fill: "currentColor",
				class: "size-5",
				"aria-hidden": "true"
			}, [o("path", { d: "M5 8 10 3 10.7 3.7 6.4 8 10.7 12.3 10 13z" })], -1)]], 8, r1)) : i("", !0),
			w.value > 1 ? (y(), a("button", {
				key: 1,
				type: "button",
				class: "btn btn-circle lightbox-step lightbox-step-next",
				"aria-label": "Next",
				disabled: T.value === w.value - 1,
				onClick: n[3] ||= (e) => A(1)
			}, [...n[12] ||= [o("svg", {
				viewBox: "0 0 16 16",
				fill: "currentColor",
				class: "size-5",
				"aria-hidden": "true"
			}, [o("path", { d: "M11 8 6 13 5.3 12.3 9.6 8 5.3 3.7 6 3z" })], -1)]], 8, i1)) : i("", !0),
			E.value?.name ? (y(), a("p", a1, O(E.value.name), 1)) : i("", !0)
		], 34)) : i("", !0);
	}
}), s1 = { class: "w-full" }, c1 = {
	key: 0,
	class: "flex flex-col gap-3"
}, l1 = { class: "min-w-0 flex-1 space-y-2.5" }, u1 = {
	key: 1,
	class: "flex flex-col gap-1.5"
}, d1 = {
	key: 0,
	class: "flex gap-4 pb-2 px-3"
}, f1 = { class: "flex flex-col gap-1.5" }, p1 = /* @__PURE__ */ u({
	__name: "LoadingSkeleton",
	props: {
		rows: { default: 4 },
		columns: { default: () => [3, 2] },
		height: { default: "h-3" },
		rules: {
			type: Boolean,
			default: !0
		},
		header: {
			type: Boolean,
			default: !1
		},
		variant: { default: "columns" },
		compact: {
			type: Boolean,
			default: !1
		}
	},
	setup(t) {
		let r = t, c = n(() => r.columns.reduce((e, t) => e + t, 0)), l = (e) => `${e / c.value * 100}%`;
		return (n, r) => (y(), a("div", { class: h(t.compact ? "flex min-h-32 items-center" : "") }, [o("div", s1, [t.variant === "feed" ? (y(), a("div", c1, [(y(!0), a(e, null, w(t.rows, (e) => (y(), a("div", {
			key: `feed-${e}`,
			class: h(["flex gap-3 px-4 py-4 sm:px-5", t.rules ? "rounded-card bg-raised" : ""])
		}, [r[2] ||= o("span", {
			class: "skeleton size-9 shrink-0 rounded-full",
			"aria-hidden": "true"
		}, null, -1), o("div", l1, [
			r[0] ||= o("div", { class: "flex items-center gap-2" }, [o("span", {
				class: "skeleton h-2.5 w-28",
				"aria-hidden": "true"
			}), o("span", {
				class: "skeleton h-2.5 w-16",
				"aria-hidden": "true"
			})], -1),
			o("span", {
				class: "skeleton h-2",
				style: g({ width: `${68 + e * 7 % 27}%` }),
				"aria-hidden": "true"
			}, null, 4),
			r[1] ||= o("span", {
				class: "skeleton h-2 w-1/2",
				"aria-hidden": "true"
			}, null, -1)
		])], 2))), 128))])) : t.variant === "rows" ? (y(), a("div", u1, [(y(!0), a(e, null, w(t.rows, (e) => (y(), a("div", {
			key: `row-${e}`,
			class: h(["space-y-2 px-2 py-3", t.rules ? "rounded-chip bg-raised" : ""])
		}, [...r[3] ||= [s("<div class=\"flex items-center gap-2\"><span class=\"skeleton h-3 w-32\" aria-hidden=\"true\"></span><span class=\"skeleton h-4 w-14\" aria-hidden=\"true\"></span></div><span class=\"skeleton h-2 w-full max-w-md\" aria-hidden=\"true\"></span><span class=\"skeleton h-2 w-24\" aria-hidden=\"true\"></span>", 3)]], 2))), 128))])) : (y(), a(e, { key: 2 }, [t.header ? (y(), a("div", d1, [(y(!0), a(e, null, w(t.columns, (e, t) => (y(), a("span", {
			key: `head-${t}`,
			class: "skeleton h-2",
			style: g({ width: l(e) }),
			"aria-hidden": "true"
		}, null, 4))), 128))])) : i("", !0), o("div", f1, [(y(!0), a(e, null, w(t.rows, (n) => (y(), a("div", {
			key: n,
			class: h(["flex items-center gap-4 px-3 py-3", t.rules ? "rounded-chip bg-raised" : ""])
		}, [(y(!0), a(e, null, w(t.columns, (e, r) => (y(), a("span", {
			key: `${n}-${r}`,
			class: h(["skeleton", t.height]),
			style: g({ width: l(e) }),
			"aria-hidden": "true"
		}, null, 6))), 128))], 2))), 128))])], 64))])], 2));
	}
}), m1 = { class: "locale-switch" }, h1 = ["for"], g1 = ["id", "value"], _1 = ["value"], e0 = /* @__PURE__ */ u({
	__name: "LocaleSwitch",
	props: {
		locales: {},
		modelValue: {},
		label: { default: "Language" }
	},
	emits: ["update:modelValue"],
	setup(t, { emit: n }) {
		let r = t, i = n, s = j();
		function c(e) {
			i("update:modelValue", e.target.value);
		}
		return (t, n) => (y(), a("span", m1, [o("label", {
			for: k(s),
			class: "sr-only"
		}, O(r.label), 9, h1), o("select", {
			id: k(s),
			class: "select select-xs control-select",
			value: r.modelValue,
			onChange: c
		}, [(y(!0), a(e, null, w(r.locales, (e) => (y(), a("option", {
			key: e.value,
			value: e.value
		}, O(e.label), 9, _1))), 128))], 40, g1)]));
	}
}), t0 = {};
function n0(e) {
	let t = t0[e];
	if (t) return t;
	t = t0[e] = [];
	for (let e = 0; e < 128; e++) {
		let n = String.fromCharCode(e);
		t.push(n);
	}
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		t[r] = "%" + ("0" + r.toString(16).toUpperCase()).slice(-2);
	}
	return t;
}
function r0(e, t) {
	typeof t != "string" && (t = r0.defaultChars);
	let n = n0(t);
	return e.replace(/(%[a-f0-9]{2})+/gi, function(e) {
		let t = "";
		for (let r = 0, i = e.length; r < i; r += 3) {
			let a = parseInt(e.slice(r + 1, r + 3), 16);
			if (a < 128) t += n[a];
			else {
				if ((a & 224) == 192 && r + 3 < i) {
					let n = parseInt(e.slice(r + 4, r + 6), 16);
					if ((n & 192) == 128) {
						let e = a << 6 & 1984 | n & 63;
						t += e < 128 ? "��" : String.fromCharCode(e), r += 3;
						continue;
					}
				}
				if ((a & 240) == 224 && r + 6 < i) {
					let n = parseInt(e.slice(r + 4, r + 6), 16), i = parseInt(e.slice(r + 7, r + 9), 16);
					if ((n & 192) == 128 && (i & 192) == 128) {
						let e = a << 12 & 61440 | n << 6 & 4032 | i & 63;
						t += e < 2048 || e >= 55296 && e <= 57343 ? "���" : String.fromCharCode(e), r += 6;
						continue;
					}
				}
				if ((a & 248) == 240 && r + 9 < i) {
					let n = parseInt(e.slice(r + 4, r + 6), 16), i = parseInt(e.slice(r + 7, r + 9), 16), o = parseInt(e.slice(r + 10, r + 12), 16);
					if ((n & 192) == 128 && (i & 192) == 128 && (o & 192) == 128) {
						let e = a << 18 & 1835008 | n << 12 & 258048 | i << 6 & 4032 | o & 63;
						e < 65536 || e > 1114111 ? t += "����" : (e -= 65536, t += String.fromCharCode(55296 + (e >> 10), 56320 + (e & 1023))), r += 9;
						continue;
					}
				}
				t += "�";
			}
		}
		return t;
	});
}
r0.defaultChars = ";/?:@&=+$,#", r0.componentChars = "";
// node_modules/mdurl/lib/encode.mjs
var i0 = {};
function a0(e) {
	let t = i0[e];
	if (t) return t;
	t = i0[e] = [];
	for (let e = 0; e < 128; e++) {
		let n = String.fromCharCode(e);
		/^[0-9a-z]$/i.test(n) ? t.push(n) : t.push("%" + ("0" + e.toString(16).toUpperCase()).slice(-2));
	}
	for (let n = 0; n < e.length; n++) t[e.charCodeAt(n)] = e[n];
	return t;
}
function o0(e, t, n) {
	typeof t != "string" && (n = t, t = o0.defaultChars), n === void 0 && (n = !0);
	let r = a0(t), i = "";
	for (let t = 0, a = e.length; t < a; t++) {
		let o = e.charCodeAt(t);
		if (n && o === 37 && t + 2 < a && /^[0-9a-f]{2}$/i.test(e.slice(t + 1, t + 3))) i += e.slice(t, t + 3), t += 2;
		else if (o < 128) i += r[o];
		else if (o >= 55296 && o <= 57343) {
			if (o >= 55296 && o <= 56319 && t + 1 < a) {
				let n = e.charCodeAt(t + 1);
				if (n >= 56320 && n <= 57343) {
					i += encodeURIComponent(e[t] + e[t + 1]), t++;
					continue;
				}
			}
			i += "%EF%BF%BD";
		} else i += encodeURIComponent(e[t]);
	}
	return i;
}
o0.defaultChars = ";/?:@&=+$,-_.!~*'()#", o0.componentChars = "-_.!~*'()";
// node_modules/mdurl/lib/format.mjs
function s0(e) {
	let t = "";
	return t += e.protocol || "", t += e.slashes ? "//" : "", t += e.auth ? e.auth + "@" : "", e.hostname && e.hostname.indexOf(":") !== -1 ? t += "[" + e.hostname + "]" : t += e.hostname || "", t += e.port ? ":" + e.port : "", t += e.pathname || "", t += e.search || "", t += e.hash || "";
}
// node_modules/mdurl/lib/parse.mjs
function c0() {
	this.protocol = null, this.slashes = null, this.auth = null, this.port = null, this.hostname = null, this.hash = null, this.search = null, this.pathname = null;
}
var l0 = /^([a-z0-9.+-]+:)/i, u0 = /:[0-9]*$/, d0 = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/, f0 = [
	"%",
	"/",
	"?",
	";",
	"#",
	"'",
	"{",
	"}",
	"|",
	"\\",
	"^",
	"`",
	"<",
	">",
	"\"",
	"`",
	" ",
	"\r",
	"\n",
	"	"
], p0 = [
	"/",
	"?",
	"#"
], m0 = 255, h0 = /^[+a-z0-9A-Z_-]{0,63}$/, g0 = /^([+a-z0-9A-Z_-]{0,63})(.*)$/, _0 = {
	javascript: !0,
	"javascript:": !0
}, ev = {
	http: !0,
	https: !0,
	ftp: !0,
	gopher: !0,
	file: !0,
	"http:": !0,
	"https:": !0,
	"ftp:": !0,
	"gopher:": !0,
	"file:": !0
};
function tv(e, t) {
	if (e && e instanceof c0) return e;
	let n = new c0();
	return n.parse(e, t), n;
}
c0.prototype.parse = function(e, t) {
	let n, r, i, a = e;
	if (a = a.trim(), !t && e.split("#").length === 1) {
		let e = d0.exec(a);
		if (e) return this.pathname = e[1], e[2] && (this.search = e[2]), this;
	}
	let o = l0.exec(a);
	if (o && (o = o[0], n = o.toLowerCase(), this.protocol = o, a = a.substr(o.length)), (t || o || a.match(/^\/\/[^@\/]+@[^@\/]+/)) && (i = a.substr(0, 2) === "//") && !(o && _0[o]) && (a = a.substr(2), this.slashes = !0), !_0[o] && (i || o && !ev[o])) {
		let e = -1, t, n;
		for (let t = 0; t < p0.length; t++) (r = a.indexOf(p0[t])) !== -1 && (e === -1 || r < e) && (e = r);
		(n = e === -1 ? a.lastIndexOf("@") : a.lastIndexOf("@", e)) !== -1 && (t = a.slice(0, n), a = a.slice(n + 1), this.auth = t), e = -1;
		for (let t = 0; t < f0.length; t++) (r = a.indexOf(f0[t])) !== -1 && (e === -1 || r < e) && (e = r);
		e === -1 && (e = a.length), a[e - 1] === ":" && e--;
		let i = a.slice(0, e);
		a = a.slice(e), this.parseHost(i), this.hostname = this.hostname || "";
		let o = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
		if (!o) {
			let e = this.hostname.split(/\./);
			for (let t = 0, n = e.length; t < n; t++) {
				let n = e[t];
				if (n && !n.match(h0)) {
					let r = "";
					for (let e = 0, t = n.length; e < t; e++) n.charCodeAt(e) > 127 ? r += "x" : r += n[e];
					if (!r.match(h0)) {
						let r = e.slice(0, t), i = e.slice(t + 1), o = n.match(g0);
						o && (r.push(o[1]), i.unshift(o[2])), i.length && (a = i.join(".") + a), this.hostname = r.join(".");
						break;
					}
				}
			}
		}
		this.hostname.length > m0 && (this.hostname = ""), o && (this.hostname = this.hostname.substr(1, this.hostname.length - 2));
	}
	let s = a.indexOf("#");
	s !== -1 && (this.hash = a.substr(s), a = a.slice(0, s));
	let c = a.indexOf("?");
	return c !== -1 && (this.search = a.substr(c), a = a.slice(0, c)), a && (this.pathname = a), ev[n] && this.hostname && !this.pathname && (this.pathname = ""), this;
}, c0.prototype.parseHost = function(e) {
	let t = u0.exec(e);
	t && ((t = t[0]) !== ":" && (this.port = t.substr(1)), e = e.substr(0, e.length - t.length)), e && (this.hostname = e);
};
// node_modules/mdurl/index.mjs
var nv = /* @__PURE__ */ dt({
	decode: () => r0,
	encode: () => o0,
	format: () => s0,
	parse: () => tv
}), rv = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, iv = /[\0-\x1F\x7F-\x9F]/, av = /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/, ov = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/, sv = /[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/, cv = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/, lv = /* @__PURE__ */ dt({
	Any: () => rv,
	Cc: () => iv,
	Cf: () => av,
	P: () => ov,
	S: () => sv,
	Z: () => cv
}), uv = new Uint16Array("ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻\"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻\xA0ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌".split("").map((e) => e.charCodeAt(0))), dv = new Uint16Array("Ȁaglq	\x1Bɭ\0\0p;䀦os;䀧t;䀾t;䀼uot;䀢".split("").map((e) => e.charCodeAt(0))), fv = /* @__PURE__ */ new Map([
	[0, 65533],
	[128, 8364],
	[130, 8218],
	[131, 402],
	[132, 8222],
	[133, 8230],
	[134, 8224],
	[135, 8225],
	[136, 710],
	[137, 8240],
	[138, 352],
	[139, 8249],
	[140, 338],
	[142, 381],
	[145, 8216],
	[146, 8217],
	[147, 8220],
	[148, 8221],
	[149, 8226],
	[150, 8211],
	[151, 8212],
	[152, 732],
	[153, 8482],
	[154, 353],
	[155, 8250],
	[156, 339],
	[158, 382],
	[159, 376]
]), pv = String.fromCodePoint ?? function(e) {
	let t = "";
	return e > 65535 && (e -= 65536, t += String.fromCharCode(e >>> 10 & 1023 | 55296), e = 56320 | e & 1023), t += String.fromCharCode(e);
};
function mv(e) {
	return e >= 55296 && e <= 57343 || e > 1114111 ? 65533 : fv.get(e) ?? e;
}
// node_modules/entities/lib/esm/decode.js
var W;
{
	let e = W ||= {};
	e[e.NUM = 35] = "NUM", e[e.SEMI = 59] = "SEMI", e[e.EQUALS = 61] = "EQUALS", e[e.ZERO = 48] = "ZERO", e[e.NINE = 57] = "NINE", e[e.LOWER_A = 97] = "LOWER_A", e[e.LOWER_F = 102] = "LOWER_F", e[e.LOWER_X = 120] = "LOWER_X", e[e.LOWER_Z = 122] = "LOWER_Z", e[e.UPPER_A = 65] = "UPPER_A", e[e.UPPER_F = 70] = "UPPER_F", e[e.UPPER_Z = 90] = "UPPER_Z";
}
var hv = 32, gv;
{
	let e = gv ||= {};
	e[e.VALUE_LENGTH = 49152] = "VALUE_LENGTH", e[e.BRANCH_LENGTH = 16256] = "BRANCH_LENGTH", e[e.JUMP_TABLE = 127] = "JUMP_TABLE";
}
function _v(e) {
	return e >= W.ZERO && e <= W.NINE;
}
function ey(e) {
	return e >= W.UPPER_A && e <= W.UPPER_F || e >= W.LOWER_A && e <= W.LOWER_F;
}
function ty(e) {
	return e === W.EQUALS || e >= W.UPPER_A && e <= W.UPPER_Z || e >= W.LOWER_A && e <= W.LOWER_Z || _v(e);
}
var G;
{
	let e = G ||= {};
	e[e.EntityStart = 0] = "EntityStart", e[e.NumericStart = 1] = "NumericStart", e[e.NumericDecimal = 2] = "NumericDecimal", e[e.NumericHex = 3] = "NumericHex", e[e.NamedEntity = 4] = "NamedEntity";
}
var ny;
{
	let e = ny ||= {};
	e[e.Legacy = 0] = "Legacy", e[e.Strict = 1] = "Strict", e[e.Attribute = 2] = "Attribute";
}
var ry = class {
	constructor(e, t, n) {
		this.decodeTree = e, this.emitCodePoint = t, this.errors = n, this.state = G.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = ny.Strict;
	}
	startEntity(e) {
		this.decodeMode = e, this.state = G.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1;
	}
	write(e, t) {
		switch (this.state) {
			case G.EntityStart: return e.charCodeAt(t) === W.NUM ? (this.state = G.NumericStart, this.consumed += 1, this.stateNumericStart(e, t + 1)) : (this.state = G.NamedEntity, this.stateNamedEntity(e, t));
			case G.NumericStart: return this.stateNumericStart(e, t);
			case G.NumericDecimal: return this.stateNumericDecimal(e, t);
			case G.NumericHex: return this.stateNumericHex(e, t);
			case G.NamedEntity: return this.stateNamedEntity(e, t);
		}
	}
	stateNumericStart(e, t) {
		return t >= e.length ? -1 : (e.charCodeAt(t) | hv) === W.LOWER_X ? (this.state = G.NumericHex, this.consumed += 1, this.stateNumericHex(e, t + 1)) : (this.state = G.NumericDecimal, this.stateNumericDecimal(e, t));
	}
	addToNumericResult(e, t, n, r) {
		if (t !== n) {
			let i = n - t;
			this.result = this.result * r ** +i + parseInt(e.substr(t, i), r), this.consumed += i;
		}
	}
	stateNumericHex(e, t) {
		let n = t;
		for (; t < e.length;) {
			let r = e.charCodeAt(t);
			if (_v(r) || ey(r)) t += 1;
			else return this.addToNumericResult(e, n, t, 16), this.emitNumericEntity(r, 3);
		}
		return this.addToNumericResult(e, n, t, 16), -1;
	}
	stateNumericDecimal(e, t) {
		let n = t;
		for (; t < e.length;) {
			let r = e.charCodeAt(t);
			if (_v(r)) t += 1;
			else return this.addToNumericResult(e, n, t, 10), this.emitNumericEntity(r, 2);
		}
		return this.addToNumericResult(e, n, t, 10), -1;
	}
	emitNumericEntity(e, t) {
		var n;
		if (this.consumed <= t) return (n = this.errors) == null || n.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
		if (e === W.SEMI) this.consumed += 1;
		else if (this.decodeMode === ny.Strict) return 0;
		return this.emitCodePoint(mv(this.result), this.consumed), this.errors && (e !== W.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
	}
	stateNamedEntity(e, t) {
		let { decodeTree: n } = this, r = n[this.treeIndex], i = (r & gv.VALUE_LENGTH) >> 14;
		for (; t < e.length; t++, this.excess++) {
			let a = e.charCodeAt(t);
			if (this.treeIndex = ay(n, r, this.treeIndex + Math.max(1, i), a), this.treeIndex < 0) return this.result === 0 || this.decodeMode === ny.Attribute && (i === 0 || ty(a)) ? 0 : this.emitNotTerminatedNamedEntity();
			if (r = n[this.treeIndex], (i = (r & gv.VALUE_LENGTH) >> 14) != 0) {
				if (a === W.SEMI) return this.emitNamedEntityData(this.treeIndex, i, this.consumed + this.excess);
				this.decodeMode !== ny.Strict && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
			}
		}
		return -1;
	}
	emitNotTerminatedNamedEntity() {
		var e;
		let { result: t, decodeTree: n } = this, r = (n[t] & gv.VALUE_LENGTH) >> 14;
		return this.emitNamedEntityData(t, r, this.consumed), (e = this.errors) == null || e.missingSemicolonAfterCharacterReference(), this.consumed;
	}
	emitNamedEntityData(e, t, n) {
		let { decodeTree: r } = this;
		return this.emitCodePoint(t === 1 ? r[e] & ~gv.VALUE_LENGTH : r[e + 1], n), t === 3 && this.emitCodePoint(r[e + 2], n), n;
	}
	end() {
		var e;
		switch (this.state) {
			case G.NamedEntity: return this.result !== 0 && (this.decodeMode !== ny.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
			case G.NumericDecimal: return this.emitNumericEntity(0, 2);
			case G.NumericHex: return this.emitNumericEntity(0, 3);
			case G.NumericStart: return (e = this.errors) == null || e.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
			case G.EntityStart: return 0;
		}
	}
};
function iy(e) {
	let t = "", n = new ry(e, (e) => t += pv(e));
	return function(e, r) {
		let i = 0, a = 0;
		for (; (a = e.indexOf("&", a)) >= 0;) {
			t += e.slice(i, a), n.startEntity(r);
			let o = n.write(e, a + 1);
			if (o < 0) {
				i = a + n.end();
				break;
			}
			i = a + o, a = o === 0 ? i + 1 : i;
		}
		let o = t + e.slice(i);
		return t = "", o;
	};
}
function ay(e, t, n, r) {
	let i = (t & gv.BRANCH_LENGTH) >> 7, a = t & gv.JUMP_TABLE;
	if (i === 0) return a !== 0 && r === a ? n : -1;
	if (a) {
		let t = r - a;
		return t < 0 || t >= i ? -1 : e[n + t] - 1;
	}
	let o = n, s = o + i - 1;
	for (; o <= s;) {
		let t = o + s >>> 1, n = e[t];
		if (n < r) o = t + 1;
		else if (n > r) s = t - 1;
		else return e[t + i];
	}
	return -1;
}
var oy = iy(uv);
iy(dv);
function sy(e, t = ny.Legacy) {
	return oy(e, t);
}
// node_modules/markdown-it/lib/common/utils.mjs
var cy = /* @__PURE__ */ dt({
	arrayReplaceAt: () => py,
	asciiTrim: () => _2,
	assign: () => fy,
	escapeHtml: () => c2,
	escapeRE: () => u2,
	fromCodePoint: () => hy,
	has: () => dy,
	isMdAsciiPunct: () => m2,
	isPunctChar: () => f2,
	isPunctCharCode: () => p2,
	isSpace: () => K,
	isString: () => ly,
	isValidEntityCode: () => my,
	isWhiteSpace: () => d2,
	lib: () => e4,
	normalizeReference: () => h2,
	unescapeAll: () => r2,
	unescapeMd: () => n2
});
function ly(e) {
	return function(e) {
		return Object.prototype.toString.call(e);
	}(e) === "[object String]";
}
var uy = Object.prototype.hasOwnProperty;
function dy(e, t) {
	return uy.call(e, t);
}
function fy(e) {
	return Array.prototype.slice.call(arguments, 1).forEach(function(t) {
		if (t) {
			if (typeof t != "object") throw TypeError(t + "must be object");
			Object.keys(t).forEach(function(n) {
				e[n] = t[n];
			});
		}
	}), e;
}
function py(e, t, n) {
	return [].concat(e.slice(0, t), n, e.slice(t + 1));
}
function my(e) {
	return !(e >= 55296 && e <= 57343 || e >= 64976 && e <= 65007 || (e & 65535) == 65535 || (e & 65535) == 65534 || e >= 0 && e <= 8 || e === 11 || e >= 14 && e <= 31 || e >= 127 && e <= 159 || e > 1114111);
}
function hy(e) {
	if (e > 65535) {
		e -= 65536;
		let t = 55296 + (e >> 10), n = 56320 + (e & 1023);
		return String.fromCharCode(t, n);
	}
	return String.fromCharCode(e);
}
var gy = /\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g, _y = RegExp(gy.source + "|&([a-z#][a-z0-9]{1,31});", "gi"), e2 = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;
function t2(e, t) {
	if (t.charCodeAt(0) === 35 && e2.test(t)) {
		let n = t[1].toLowerCase() === "x" ? parseInt(t.slice(2), 16) : parseInt(t.slice(1), 10);
		return my(n) ? hy(n) : e;
	}
	let n = sy(e);
	return n === e ? e : n;
}
function n2(e) {
	return e.indexOf("\\") < 0 ? e : e.replace(gy, "$1");
}
function r2(e) {
	return e.indexOf("\\") < 0 && e.indexOf("&") < 0 ? e : e.replace(_y, function(e, t, n) {
		return t || t2(e, n);
	});
}
var i2 = /[&<>"]/, a2 = /[&<>"]/g, o2 = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
};
function s2(e) {
	return o2[e];
}
function c2(e) {
	return i2.test(e) ? e.replace(a2, s2) : e;
}
var l2 = /[.?*+^$[\]\\(){}|-]/g;
function u2(e) {
	return e.replace(l2, "\\$&");
}
function K(e) {
	switch (e) {
		case 9:
		case 32: return !0;
	}
	return !1;
}
function d2(e) {
	if (e >= 8192 && e <= 8202) return !0;
	switch (e) {
		case 9:
		case 10:
		case 11:
		case 12:
		case 13:
		case 32:
		case 160:
		case 5760:
		case 8239:
		case 8287:
		case 12288: return !0;
	}
	return !1;
}
function f2(e) {
	return ov.test(e) || sv.test(e);
}
function p2(e) {
	return f2(hy(e));
}
function m2(e) {
	switch (e) {
		case 33:
		case 34:
		case 35:
		case 36:
		case 37:
		case 38:
		case 39:
		case 40:
		case 41:
		case 42:
		case 43:
		case 44:
		case 45:
		case 46:
		case 47:
		case 58:
		case 59:
		case 60:
		case 61:
		case 62:
		case 63:
		case 64:
		case 91:
		case 92:
		case 93:
		case 94:
		case 95:
		case 96:
		case 123:
		case 124:
		case 125:
		case 126: return !0;
		default: return !1;
	}
}
function h2(e) {
	return (e = e.trim().replace(/\s+/g, " ")).toLowerCase().toUpperCase();
}
function g2(e) {
	return e === 32 || e === 9 || e === 10 || e === 13;
}
function _2(e) {
	let t = 0;
	for (; t < e.length && g2(e.charCodeAt(t)); t++);
	let n = e.length - 1;
	for (; n >= t && g2(e.charCodeAt(n)); n--);
	return e.slice(t, n + 1);
}
var e4 = {
	mdurl: nv,
	ucmicro: lv
};
// node_modules/markdown-it/lib/helpers/parse_link_label.mjs
function t4(e, t, n) {
	let r = n ? e.linkLabelEnds ??= {} : e.imageLabelEnds ??= {}, i = e.posMax, a = r[t];
	if (a !== void 0) return a < i ? a : -1;
	let o = e.pos, s = -1, c = 1;
	for (e.pos = t + 1; e.pos < i;) {
		let t = e.src.charCodeAt(e.pos);
		if (t === 93 && --c === 0) {
			s = e.pos;
			break;
		}
		let i = e.pos;
		if (e.md.inline.skipToken(e), t !== 91) continue;
		if (e.pos !== i + 1) {
			if (n) break;
			continue;
		}
		if (r[i] === -1) break;
		let a = r[i] ?? e.linkLabelEnds?.[i];
		a !== void 0 && a >= 0 && (e.pos = a), c++;
	}
	return e.pos = o, (s >= 0 || i === e.src.length) && (r[t] = s), s;
}
// node_modules/markdown-it/lib/helpers/parse_link_destination.mjs
function n4(e, t, n) {
	let r, i = t, a = {
		ok: !1,
		pos: 0,
		str: ""
	};
	if (e.charCodeAt(i) === 60) {
		for (i++; i < n;) {
			if ((r = e.charCodeAt(i)) === 10 || r === 60) return a;
			if (r === 62) return a.pos = i + 1, a.str = r2(e.slice(t + 1, i)), a.ok = !0, a;
			r === 92 && i + 1 < n ? i += 2 : i++;
		}
		return a;
	}
	let o = 0;
	for (; i < n && !((r = e.charCodeAt(i)) === 32 || r < 32 || r === 127);) if (r === 92 && i + 1 < n) {
		if (e.charCodeAt(i + 1) === 32) {
			i++;
			continue;
		}
		i += 2;
	} else {
		if (r === 40 && ++o > 32) return a;
		if (r === 41) {
			if (o === 0) break;
			o--;
		}
		i++;
	}
	return t === i || o !== 0 || (a.str = r2(e.slice(t, i)), a.pos = i, a.ok = !0), a;
}
// node_modules/markdown-it/lib/helpers/parse_link_title.mjs
function r4(e, t, n, r) {
	let i, a = t, o = {
		ok: !1,
		can_continue: !1,
		pos: 0,
		str: "",
		marker: 0
	};
	if (r) o.str = r.str, o.marker = r.marker;
	else {
		if (a >= n) return o;
		let r = e.charCodeAt(a);
		if (r !== 34 && r !== 39 && r !== 40) return o;
		t++, a++, r === 40 && (r = 41), o.marker = r;
	}
	for (; a < n;) {
		if ((i = e.charCodeAt(a)) === o.marker) return o.pos = a + 1, o.str += r2(e.slice(t, a)), o.ok = !0, o;
		if (i === 40 && o.marker === 41) return o;
		i === 92 && a + 1 < n && a++, a++;
	}
	return o.can_continue = !0, o.str += r2(e.slice(t, a)), o;
}
// node_modules/markdown-it/lib/helpers/index.mjs
var i4 = /* @__PURE__ */ dt({
	parseLinkDestination: () => n4,
	parseLinkLabel: () => t4,
	parseLinkTitle: () => r4
}), q = {};
q.code_inline = function(e, t, n, r, i) {
	let a = e[t];
	return "<code" + i.renderAttrs(a) + ">" + c2(a.content) + "</code>";
}, q.code_block = function(e, t, n, r, i) {
	let a = e[t];
	return "<pre" + i.renderAttrs(a) + "><code>" + c2(e[t].content) + "</code></pre>\n";
}, q.fence = function(e, t, n, r, i) {
	let a = e[t], o = a.info ? r2(a.info).trim() : "", s = "", c = "", l;
	if (o) {
		let e = o.split(/(\s+)/g);
		s = e[0], c = e.slice(2).join("");
	}
	if ((l = n.highlight && n.highlight(a.content, s, c) || c2(a.content)).indexOf("<pre") === 0) return l + "\n";
	if (o) {
		let e = a.attrIndex("class"), t = a.attrs ? a.attrs.slice() : [];
		e < 0 ? t.push(["class", n.langPrefix + s]) : (t[e] = t[e].slice(), t[e][1] += " " + n.langPrefix + s);
		let r = { attrs: t };
		return `<pre><code${i.renderAttrs(r)}>${l}</code></pre>
`;
	}
	return `<pre><code${i.renderAttrs(a)}>${l}</code></pre>
`;
}, q.image = function(e, t, n, r, i) {
	let a = e[t];
	return a.attrs[a.attrIndex("alt")][1] = i.renderInlineAsText(a.children, n, r), i.renderToken(e, t, n);
}, q.hardbreak = function(e, t, n) {
	return n.xhtmlOut ? "<br />\n" : "<br>\n";
}, q.softbreak = function(e, t, n) {
	return n.breaks ? n.xhtmlOut ? "<br />\n" : "<br>\n" : "\n";
}, q.text = function(e, t) {
	return c2(e[t].content);
}, q.html_block = function(e, t) {
	return e[t].content;
}, q.html_inline = function(e, t) {
	return e[t].content;
};
function a4() {
	this.rules = fy({}, q);
}
a4.prototype.renderAttrs = function(e) {
	let t, n, r;
	if (!e.attrs) return "";
	for (r = "", t = 0, n = e.attrs.length; t < n; t++) r += " " + c2(e.attrs[t][0]) + "=\"" + c2(e.attrs[t][1]) + "\"";
	return r;
}, a4.prototype.renderToken = function(e, t, n) {
	let r = e[t], i = "";
	if (r.hidden) return "";
	r.block && r.nesting !== -1 && t && e[t - 1].hidden && (i += "\n"), i += (r.nesting === -1 ? "</" : "<") + r.tag, i += this.renderAttrs(r), r.nesting === 0 && n.xhtmlOut && (i += " /");
	let a = !1;
	if (r.block && (a = !0, r.nesting === 1 && t + 1 < e.length)) {
		let n = e[t + 1];
		(n.type === "inline" || n.hidden || n.nesting === -1 && n.tag === r.tag) && (a = !1);
	}
	return i += a ? ">\n" : ">";
}, a4.prototype.renderInline = function(e, t, n) {
	let r = "", i = this.rules;
	for (let a = 0, o = e.length; a < o; a++) {
		let o = e[a].type;
		i[o] === void 0 ? r += this.renderToken(e, a, t) : r += i[o](e, a, t, n, this);
	}
	return r;
}, a4.prototype.renderInlineAsText = function(e, t, n) {
	let r = "";
	for (let i = 0, a = e.length; i < a; i++) switch (e[i].type) {
		case "text":
			r += e[i].content;
			break;
		case "image":
			r += this.renderInlineAsText(e[i].children, t, n);
			break;
		case "html_inline":
		case "html_block":
			r += e[i].content;
			break;
		case "softbreak":
		case "hardbreak": r += "\n";
	}
	return r;
}, a4.prototype.render = function(e, t, n) {
	let r = "", i = this.rules;
	for (let a = 0, o = e.length; a < o; a++) {
		let o = e[a].type;
		o === "inline" ? r += this.renderInline(e[a].children, t, n) : i[o] === void 0 ? r += this.renderToken(e, a, t, n) : r += i[o](e, a, t, n, this);
	}
	return r;
};
// node_modules/markdown-it/lib/ruler.mjs
function J() {
	this.__rules__ = [], this.__cache__ = null;
}
J.prototype.__find__ = function(e) {
	for (let t = 0; t < this.__rules__.length; t++) if (this.__rules__[t].name === e) return t;
	return -1;
}, J.prototype.__compile__ = function() {
	let e = this, t = [""];
	e.__rules__.forEach(function(e) {
		e.enabled && e.alt.forEach(function(e) {
			t.indexOf(e) < 0 && t.push(e);
		});
	}), e.__cache__ = {}, t.forEach(function(t) {
		e.__cache__[t] = [], e.__rules__.forEach(function(n) {
			n.enabled && (t && n.alt.indexOf(t) < 0 || e.__cache__[t].push(n.fn));
		});
	});
}, J.prototype.at = function(e, t, n) {
	let r = this.__find__(e), i = n || {};
	if (r === -1) throw Error("Parser rule not found: " + e);
	this.__rules__[r].fn = t, this.__rules__[r].alt = i.alt || [], this.__cache__ = null;
}, J.prototype.before = function(e, t, n, r) {
	let i = this.__find__(e), a = r || {};
	if (i === -1) throw Error("Parser rule not found: " + e);
	this.__rules__.splice(i, 0, {
		name: t,
		enabled: !0,
		fn: n,
		alt: a.alt || []
	}), this.__cache__ = null;
}, J.prototype.after = function(e, t, n, r) {
	let i = this.__find__(e), a = r || {};
	if (i === -1) throw Error("Parser rule not found: " + e);
	this.__rules__.splice(i + 1, 0, {
		name: t,
		enabled: !0,
		fn: n,
		alt: a.alt || []
	}), this.__cache__ = null;
}, J.prototype.push = function(e, t, n) {
	let r = n || {};
	this.__rules__.push({
		name: e,
		enabled: !0,
		fn: t,
		alt: r.alt || []
	}), this.__cache__ = null;
}, J.prototype.enable = function(e, t) {
	Array.isArray(e) || (e = [e]);
	let n = [];
	return e.forEach(function(e) {
		let r = this.__find__(e);
		if (r < 0) {
			if (t) return;
			throw Error("Rules manager: invalid rule name " + e);
		}
		this.__rules__[r].enabled = !0, n.push(e);
	}, this), this.__cache__ = null, n;
}, J.prototype.enableOnly = function(e, t) {
	Array.isArray(e) || (e = [e]), this.__rules__.forEach(function(e) {
		e.enabled = !1;
	}), this.enable(e, t);
}, J.prototype.disable = function(e, t) {
	Array.isArray(e) || (e = [e]);
	let n = [];
	return e.forEach(function(e) {
		let r = this.__find__(e);
		if (r < 0) {
			if (t) return;
			throw Error("Rules manager: invalid rule name " + e);
		}
		this.__rules__[r].enabled = !1, n.push(e);
	}, this), this.__cache__ = null, n;
}, J.prototype.getRules = function(e) {
	return this.__cache__ === null && this.__compile__(), this.__cache__[e] || [];
};
// node_modules/markdown-it/lib/token.mjs
function Y(e, t, n) {
	this.type = e, this.tag = t, this.attrs = null, this.map = null, this.nesting = n, this.level = 0, this.children = null, this.content = "", this.markup = "", this.info = "", this.meta = null, this.block = !1, this.hidden = !1;
}
Y.prototype.attrIndex = function(e) {
	if (!this.attrs) return -1;
	let t = this.attrs;
	for (let n = 0, r = t.length; n < r; n++) if (t[n][0] === e) return n;
	return -1;
}, Y.prototype.attrPush = function(e) {
	this.attrs ? this.attrs.push(e) : this.attrs = [e];
}, Y.prototype.attrSet = function(e, t) {
	let n = this.attrIndex(e), r = [e, t];
	n < 0 ? this.attrPush(r) : this.attrs[n] = r;
}, Y.prototype.attrGet = function(e) {
	let t = this.attrIndex(e), n = null;
	return t >= 0 && (n = this.attrs[t][1]), n;
}, Y.prototype.attrJoin = function(e, t) {
	let n = this.attrIndex(e);
	n < 0 ? this.attrPush([e, t]) : this.attrs[n][1] = this.attrs[n][1] + " " + t;
};
// node_modules/markdown-it/lib/rules_core/state_core.mjs
function o4(e, t, n) {
	this.src = e, this.env = n, this.tokens = [], this.inlineMode = !1, this.md = t;
}
o4.prototype.Token = Y;
// node_modules/markdown-it/lib/rules_core/normalize.mjs
var s4 = /\r\n?|\n/g, c4 = /\0/g;
// node_modules/markdown-it/lib/rules_core/linkify.mjs
function l4(e) {
	return /^<a[>\s]/i.test(e);
}
function u4(e) {
	return /^<\/a\s*>/i.test(e);
}
// node_modules/markdown-it/lib/rules_core/replacements.mjs
var d4 = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/, f4 = /\((c|tm|r)\)/i, p4 = /\((c|tm|r)\)/gi, m4 = {
	c: "©",
	r: "®",
	tm: "™"
};
function h4(e, t) {
	return m4[t.toLowerCase()];
}
function g4(e) {
	let t = 0;
	for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		r.type === "text" && !t && (r.content = r.content.replace(p4, h4)), r.type === "link_open" && r.info === "auto" && t--, r.type === "link_close" && r.info === "auto" && t++;
	}
}
function _4(e) {
	let t = 0;
	for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		r.type === "text" && !t && d4.test(r.content) && (r.content = r.content.replace(/\+-/g, "±").replace(/\.{2,}/g, "…").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/gm, "$1—").replace(/(^|\s)--(?=\s|$)/gm, "$1–").replace(/(^|[^-\s])--(?=[^-\s]|$)/gm, "$1–")), r.type === "link_open" && r.info === "auto" && t--, r.type === "link_close" && r.info === "auto" && t++;
	}
}
// node_modules/markdown-it/lib/rules_core/smartquotes.mjs
var e3 = /['"]/, t3 = /['"]/g, n3 = "’", r3 = 1e3;
function i3(e, t, n) {
	for (; e.length > n;) {
		let n = e.pop();
		n.isSingleQuote ? t.single = n.prevSameQuoteIdx : t.double = n.prevSameQuoteIdx;
	}
}
function a3(e, t, n, r) {
	e[t] || (e[t] = []), e[t].push({
		pos: n,
		ch: r
	});
}
function o3(e, t) {
	let n = "", r = 0;
	t.sort((e, t) => e.pos - t.pos);
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		n += e.slice(r, a.pos) + a.ch, r = a.pos + 1;
	}
	return n + e.slice(r);
}
function s3(e, t) {
	let n, r = [], i = {
		single: -1,
		double: -1
	}, a = {};
	for (let o = 0; o < e.length; o++) {
		let s = e[o], c = e[o].level;
		for (n = r.length - 1; n >= 0 && !(r[n].level <= c); n--);
		if (i3(r, i, n + 1), s.type !== "text") continue;
		let l = s.content, u = 0, d = l.length;
		for (; u < d;) {
			t3.lastIndex = u;
			let s = t3.exec(l);
			if (!s) break;
			let f = !0, p = !0;
			u = s.index + 1;
			let m = s[0] === "'", h = 32;
			if (s.index - 1 >= 0) h = l.charCodeAt(s.index - 1);
			else for (n = o - 1; n >= 0 && e[n].type !== "softbreak" && e[n].type !== "hardbreak"; n--) if (e[n].content) {
				h = e[n].content.charCodeAt(e[n].content.length - 1);
				break;
			}
			let g = 32;
			if (u < d) g = l.charCodeAt(u);
			else for (n = o + 1; n < e.length && e[n].type !== "softbreak" && e[n].type !== "hardbreak"; n++) if (e[n].content) {
				g = e[n].content.charCodeAt(0);
				break;
			}
			let _ = m2(h) || p2(h), v = m2(g) || p2(g), y = d2(h), b = d2(g);
			if (b ? f = !1 : v && (y || _ || (f = !1)), y ? p = !1 : _ && (b || v || (p = !1)), g === 34 && s[0] === "\"" && h >= 48 && h <= 57 && (p = f = !1), f && p && (f = _, p = v), !f && !p) m && a3(a, o, s.index, n3);
			else {
				if (p && (n = m ? i.single : i.double) >= 0 && r[n].level === c) {
					let e = r[n], c, l;
					m ? (c = t.md.options.quotes[2], l = t.md.options.quotes[3]) : (c = t.md.options.quotes[0], l = t.md.options.quotes[1]), a3(a, o, s.index, l), a3(a, e.tokenIdx, e.contentPos, c), i3(r, i, n);
					continue;
				}
				if (f) {
					if (r.length >= r3) return;
					r.push({
						tokenIdx: o,
						contentPos: s.index,
						isSingleQuote: m,
						level: c,
						prevSameQuoteIdx: m ? i.single : i.double
					}), m ? i.single = r.length - 1 : i.double = r.length - 1;
				} else p && m && a3(a, o, s.index, n3);
			}
		}
	}
	Object.keys(a).forEach(function(t) {
		e[t].content = o3(e[t].content, a[t]);
	});
}
// node_modules/markdown-it/lib/parser_core.mjs
var c3 = [
	["normalize", function(e) {
		let t;
		t = e.src.replace(s4, "\n"), t = t.replace(c4, "�"), e.src = t;
	}],
	["block", function(e) {
		let t;
		e.inlineMode ? (t = new e.Token("inline", "", 0), t.content = e.src, t.map = [0, 1], t.children = [], e.tokens.push(t)) : e.md.block.parse(e.src, e.md, e.env, e.tokens);
	}],
	["inline", function(e) {
		let t = e.tokens;
		e.env?.references && (e.env.referenceBudget = Math.max(1e5, e.src.length));
		for (let n = 0, r = t.length; n < r; n++) {
			let r = t[n];
			r.type === "inline" && e.md.inline.parse(r.content, e.md, e.env, r.children);
		}
	}],
	["linkify", function(e) {
		let t = e.tokens;
		if (e.md.options.linkify) for (let n = 0, r = t.length; n < r; n++) {
			if (t[n].type !== "inline" || !e.md.linkify.pretest(t[n].content)) continue;
			let r = t[n].children, i = [], a = 0;
			for (let t = r.length - 1; t >= 0; t--) {
				let n = r[t];
				if (n.type === "link_close") for (t--; r[t].level !== n.level && r[t].type !== "link_open";) t--;
				else if (n.type === "html_inline" && (l4(n.content) && a > 0 && a--, u4(n.content) && a++), !(a > 0) && n.type === "text" && e.md.linkify.test(n.content)) {
					let a = n.content, o = e.md.linkify.match(a), s = [], c = n.level, l = 0;
					o.length > 0 && o[0].index === 0 && t > 0 && r[t - 1].type === "text_special" && (o = o.slice(1));
					for (let t = 0; t < o.length; t++) {
						let n = o[t].url, r = e.md.normalizeLink(n);
						if (!e.md.validateLink(r)) continue;
						let i = o[t].text;
						i = o[t].schema ? o[t].schema === "mailto:" && !/^mailto:/i.test(i) ? e.md.normalizeLinkText("mailto:" + i).replace(/^mailto:/, "") : e.md.normalizeLinkText(i) : e.md.normalizeLinkText("http://" + i).replace(/^http:\/\//, "");
						let u = o[t].index;
						if (u > l) {
							let t = new e.Token("text", "", 0);
							t.content = a.slice(l, u), t.level = c, s.push(t);
						}
						let d = new e.Token("link_open", "a", 1);
						d.attrs = [["href", r]], d.level = c++, d.markup = "linkify", d.info = "auto", s.push(d);
						let f = new e.Token("text", "", 0);
						f.content = i, f.level = c, s.push(f);
						let p = new e.Token("link_close", "a", -1);
						p.level = --c, p.markup = "linkify", p.info = "auto", s.push(p), l = o[t].lastIndex;
					}
					if (l < a.length) {
						let t = new e.Token("text", "", 0);
						t.content = a.slice(l), t.level = c, s.push(t);
					}
					i.push({
						index: t,
						nodes: s
					});
				}
			}
			if (i.length > 0) {
				let e = r.length;
				for (let t of i) e += t.nodes.length - 1;
				let a = Array(e), o = 0, s = 0;
				i.reverse();
				for (let e = 0; e < r.length; e++) {
					let t = i[o];
					if (t?.index === e) {
						for (let e of t.nodes) a[s++] = e;
						o++;
					} else a[s++] = r[e];
				}
				t[n].children = a;
			}
		}
	}],
	["replacements", function(e) {
		let t;
		if (e.md.options.typographer) for (t = e.tokens.length - 1; t >= 0; t--) e.tokens[t].type === "inline" && (f4.test(e.tokens[t].content) && g4(e.tokens[t].children), d4.test(e.tokens[t].content) && _4(e.tokens[t].children));
	}],
	["smartquotes", function(e) {
		if (e.md.options.typographer) for (let t = e.tokens.length - 1; t >= 0; t--) e.tokens[t].type === "inline" && e3.test(e.tokens[t].content) && s3(e.tokens[t].children, e);
	}],
	["text_join", function(e) {
		let t, n, r = e.tokens, i = r.length;
		for (let e = 0; e < i; e++) {
			if (r[e].type !== "inline") continue;
			let i = r[e].children, a = i.length;
			for (t = 0; t < a; t++) i[t].type === "text_special" && (i[t].type = "text");
			for (t = n = 0; t < a; t++) i[t].type === "text" && t + 1 < a && i[t + 1].type === "text" ? i[t + 1].content = i[t].content + i[t + 1].content : (t !== n && (i[n] = i[t]), n++);
			t !== n && (i.length = n);
		}
	}]
];
function l3() {
	this.ruler = new J();
	for (let e = 0; e < c3.length; e++) this.ruler.push(c3[e][0], c3[e][1]);
}
l3.prototype.process = function(e) {
	let t = this.ruler.getRules("");
	for (let n = 0, r = t.length; n < r; n++) t[n](e);
}, l3.prototype.State = o4;
// node_modules/markdown-it/lib/rules_block/state_block.mjs
function X(e, t, n, r) {
	this.src = e, this.md = t, this.env = n, this.tokens = r, this.bMarks = [], this.eMarks = [], this.tShift = [], this.sCount = [], this.bsCount = [], this.blkIndent = 0, this.line = 0, this.lineMax = 0, this.tight = !1, this.ddIndent = -1, this.listIndent = -1, this.parentType = "root", this.level = 0;
	let i = this.src;
	for (let e = 0, t = 0, n = 0, r = 0, a = i.length, o = !1; t < a; t++) {
		let s = i.charCodeAt(t);
		if (!o) {
			if (K(s)) {
				n++, s === 9 ? r += 4 - r % 4 : r++;
				continue;
			}
			o = !0;
		}
		(s === 10 || t === a - 1) && (s !== 10 && t++, this.bMarks.push(e), this.eMarks.push(t), this.tShift.push(n), this.sCount.push(r), this.bsCount.push(0), o = !1, n = 0, r = 0, e = t + 1);
	}
	this.bMarks.push(i.length), this.eMarks.push(i.length), this.tShift.push(0), this.sCount.push(0), this.bsCount.push(0), this.lineMax = this.bMarks.length - 1;
}
X.prototype.push = function(e, t, n) {
	let r = new Y(e, t, n);
	return r.block = !0, n < 0 && this.level--, r.level = this.level, n > 0 && this.level++, this.tokens.push(r), r;
}, X.prototype.isEmpty = function(e) {
	return this.bMarks[e] + this.tShift[e] >= this.eMarks[e];
}, X.prototype.skipEmptyLines = function(e) {
	for (let t = this.lineMax; e < t && !(this.bMarks[e] + this.tShift[e] < this.eMarks[e]); e++);
	return e;
}, X.prototype.skipSpaces = function(e) {
	for (let t = this.src.length; e < t && K(this.src.charCodeAt(e)); e++);
	return e;
}, X.prototype.skipSpacesBack = function(e, t) {
	if (e <= t) return e;
	for (; e > t;) if (!K(this.src.charCodeAt(--e))) return e + 1;
	return e;
}, X.prototype.skipChars = function(e, t) {
	for (let n = this.src.length; e < n && this.src.charCodeAt(e) === t; e++);
	return e;
}, X.prototype.skipCharsBack = function(e, t, n) {
	if (e <= n) return e;
	for (; e > n;) if (t !== this.src.charCodeAt(--e)) return e + 1;
	return e;
}, X.prototype.getLines = function(e, t, n, r) {
	if (e >= t) return "";
	let i = Array(t - e);
	for (let a = 0, o = e; o < t; o++, a++) {
		let e = 0, s = this.bMarks[o], c = s, l;
		for (l = o + 1 < t || r ? this.eMarks[o] + 1 : this.eMarks[o]; c < l && e < n;) {
			let t = this.src.charCodeAt(c);
			if (K(t)) t === 9 ? e += 4 - (e + this.bsCount[o]) % 4 : e++;
			else if (c - s < this.tShift[o]) e++;
			else break;
			c++;
		}
		e > n ? i[a] = Array(e - n + 1).join(" ") + this.src.slice(c, l) : i[a] = this.src.slice(c, l);
	}
	return i.join("");
}, X.prototype.Token = Y;
// node_modules/markdown-it/lib/rules_block/table.mjs
function u3(e, t) {
	let n = e.bMarks[t] + e.tShift[t], r = e.eMarks[t];
	return e.src.slice(n, r);
}
function d3(e) {
	let t = [], n = e.length, r = 0, i = e.charCodeAt(r), a = !1, o = 0, s = "";
	for (; r < n;) i === 124 && (a ? (s += e.substring(o, r - 1), o = r) : (t.push(s + e.substring(o, r)), s = "", o = r + 1)), a = i === 92, r++, i = e.charCodeAt(r);
	return t.push(s + e.substring(o)), t;
}
// node_modules/markdown-it/lib/rules_block/list.mjs
function f3(e, t) {
	let n = e.eMarks[t], r = e.bMarks[t] + e.tShift[t], i = e.src.charCodeAt(r++);
	return i !== 42 && i !== 45 && i !== 43 || r < n && !K(e.src.charCodeAt(r)) ? -1 : r;
}
function p3(e, t) {
	let n = e.bMarks[t] + e.tShift[t], r = e.eMarks[t], i = n;
	if (i + 1 >= r) return -1;
	let a = e.src.charCodeAt(i++);
	if (a < 48 || a > 57) return -1;
	for (;;) {
		if (i >= r) return -1;
		if ((a = e.src.charCodeAt(i++)) >= 48 && a <= 57) {
			if (i - n >= 10) return -1;
		} else {
			if (a === 41 || a === 46) break;
			return -1;
		}
	}
	return i < r && (a = e.src.charCodeAt(i), !K(a)) ? -1 : i;
}
function m3(e, t) {
	let n = e.level + 2;
	for (let r = t + 2, i = e.tokens.length - 2; r < i; r++) e.tokens[r].level === n && e.tokens[r].type === "paragraph_open" && (e.tokens[r + 2].hidden = !0, e.tokens[r].hidden = !0, r += 2);
}
// node_modules/markdown-it/lib/rules_block/reference.mjs
var h3 = 999;
function g3(e) {
	let t = e.length;
	for (let n = 0; n < e.length - 1; n++) {
		let r = e.charCodeAt(n);
		if (r < 55296 || r > 56319) continue;
		let i = e.charCodeAt(n + 1);
		i >= 56320 && i <= 57343 && (t--, n++);
	}
	return t;
}
function _3(e, t) {
	return Math.min(e.eMarks[t] + 1, e.src.length);
}
function e6(e, t) {
	let n = e.lineMax;
	if (t >= n || e.isEmpty(t)) return -1;
	let r = !1;
	if (e.sCount[t] - e.blkIndent > 3 && (r = !0), e.sCount[t] < 0 && (r = !0), !r) {
		let r = e.md.block.ruler.getRules("reference"), i = e.parentType;
		e.parentType = "reference";
		let a = !1;
		for (let i = 0, o = r.length; i < o; i++) if (r[i](e, t, n, !0)) {
			a = !0;
			break;
		}
		if (e.parentType = i, a) return -1;
	}
	return e.bMarks[t] + e.tShift[t];
}
// node_modules/markdown-it/lib/common/html_blocks.mjs
var t6 = /* @__PURE__ */ "address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul".split("."), n6 = "[ \\t\\n\\r]", r6 = `<[A-Za-z][A-Za-z0-9\\-]*(?:${n6}+[a-zA-Z_:][a-zA-Z0-9:._-]*(?:${n6}*=${n6}*(?:[^"'=<>\`\\x00-\\x20]+|'[^']*'|"[^"]*"))?)*${n6}*\\/?>`, i6 = `<\\/[A-Za-z][A-Za-z0-9\\-]*${n6}*>`;
RegExp("^(?:" + r6 + "|" + i6 + "|<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->|<[?][\\s\\S]*?[?]>|<![A-Za-z][^>]*>|<!\\[CDATA\\[[\\s\\S]*?\\]\\]>)");
var a6 = RegExp("^(?:" + r6 + "|" + i6 + ")"), o6 = [
	[
		/^<(script|pre|style|textarea)(?=(\s|>|$))/i,
		/<\/(script|pre|style|textarea)>/i,
		!0
	],
	[
		/^<!--/,
		/-->/,
		!0
	],
	[
		/^<\?/,
		/\?>/,
		!0
	],
	[
		/^<![A-Za-z]/,
		/>/,
		!0
	],
	[
		/^<!\[CDATA\[/,
		/\]\]>/,
		!0
	],
	[
		RegExp("^</?(" + t6.join("|") + ")(?=(\\s|/?>|$))", "i"),
		/^$/,
		!0
	],
	[
		RegExp(a6.source + "\\s*$"),
		/^$/,
		!1
	]
], s6 = [
	[
		"table",
		function(e, t, n, r) {
			if (t + 2 > n) return !1;
			let i = t + 1;
			if (e.sCount[i] < e.blkIndent || e.sCount[i] - e.blkIndent >= 4) return !1;
			let a = e.bMarks[i] + e.tShift[i];
			if (a >= e.eMarks[i]) return !1;
			let o = e.src.charCodeAt(a++);
			if (o !== 124 && o !== 45 && o !== 58 || a >= e.eMarks[i]) return !1;
			let s = e.src.charCodeAt(a++);
			if (s !== 124 && s !== 45 && s !== 58 && !K(s) || o === 45 && K(s)) return !1;
			for (; a < e.eMarks[i];) {
				let t = e.src.charCodeAt(a);
				if (t !== 124 && t !== 45 && t !== 58 && !K(t)) return !1;
				a++;
			}
			let c = u3(e, t + 1), l = c.split("|"), u = [];
			for (let e = 0; e < l.length; e++) {
				let t = l[e].trim();
				if (!t) {
					if (e === 0 || e === l.length - 1) continue;
					return !1;
				}
				if (!/^:?-+:?$/.test(t)) return !1;
				t.charCodeAt(t.length - 1) === 58 ? u.push(t.charCodeAt(0) === 58 ? "center" : "right") : t.charCodeAt(0) === 58 ? u.push("left") : u.push("");
			}
			if ((c = u3(e, t).trim()).indexOf("|") === -1 || e.sCount[t] - e.blkIndent >= 4) return !1;
			(l = d3(c)).length && l[0] === "" && l.shift(), l.length && l[l.length - 1] === "" && l.pop();
			let d = l.length;
			if (d === 0 || d !== u.length) return !1;
			if (r) return !0;
			e.env ||= {}, e.env.tableCellBudget = e.env.tableCellBudget ?? 1e5;
			let f = e.parentType;
			e.parentType = "table";
			let p = e.md.block.ruler.getRules("blockquote"), m = e.push("table_open", "table", 1), h = [t, 0];
			m.map = h;
			let g = e.push("thead_open", "thead", 1);
			g.map = [t, t + 1];
			let _ = e.push("tr_open", "tr", 1), v;
			_.map = [t, t + 1];
			for (let t = 0; t < l.length; t++) {
				let n = e.push("th_open", "th", 1);
				u[t] && (n.attrs = [["style", "text-align:" + u[t]]]);
				let r = e.push("inline", "", 0);
				r.content = l[t].trim(), r.children = [], e.push("th_close", "th", -1);
			}
			for (e.push("tr_close", "tr", -1), e.push("thead_close", "thead", -1), i = t + 2; i < n && !(e.sCount[i] < e.blkIndent); i++) {
				let r = !1;
				for (let t = 0, a = p.length; t < a; t++) if (p[t](e, i, n, !0)) {
					r = !0;
					break;
				}
				if (r || !(c = u3(e, i).trim()) || e.sCount[i] - e.blkIndent >= 4) break;
				(l = d3(c)).length && l[0] === "" && l.shift(), l.length && l[l.length - 1] === "" && l.pop();
				let a = Math.max(0, d - l.length);
				if (a > e.env.tableCellBudget) break;
				if (e.env.tableCellBudget -= a, i === t + 2) {
					let n = e.push("tbody_open", "tbody", 1);
					n.map = v = [t + 2, 0];
				}
				let o = e.push("tr_open", "tr", 1);
				o.map = [i, i + 1];
				for (let t = 0; t < d; t++) {
					let n = e.push("td_open", "td", 1);
					u[t] && (n.attrs = [["style", "text-align:" + u[t]]]);
					let r = e.push("inline", "", 0);
					r.content = l[t] ? l[t].trim() : "", r.children = [], e.push("td_close", "td", -1);
				}
				e.push("tr_close", "tr", -1);
			}
			return v && (e.push("tbody_close", "tbody", -1), v[1] = i), e.push("table_close", "table", -1), h[1] = i, e.parentType = f, e.line = i, !0;
		},
		["paragraph", "reference"]
	],
	["code", function(e, t, n) {
		if (e.sCount[t] - e.blkIndent < 4) return !1;
		let r = t + 1, i = r;
		for (; r < n;) if (e.isEmpty(r)) r++;
		else if (e.sCount[r] - e.blkIndent >= 4) r++, i = r;
		else break;
		e.line = i;
		let a = e.push("code_block", "code", 0);
		return a.content = e.getLines(t, i, 4 + e.blkIndent, !1) + "\n", a.map = [t, e.line], !0;
	}],
	[
		"fence",
		function(e, t, n, r) {
			let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t];
			if (e.sCount[t] - e.blkIndent >= 4 || i + 3 > a) return !1;
			let o = e.src.charCodeAt(i);
			if (o !== 126 && o !== 96) return !1;
			let s = i;
			i = e.skipChars(i, o);
			let c = i - s;
			if (c < 3) return !1;
			let l = e.src.slice(s, i), u = e.src.slice(i, a);
			if (o === 96 && u.indexOf(String.fromCharCode(o)) >= 0) return !1;
			if (r) return !0;
			let d = t, f = !1;
			for (; !(++d >= n || (i = s = e.bMarks[d] + e.tShift[d], a = e.eMarks[d], i < a && e.sCount[d] < e.blkIndent));) if (e.src.charCodeAt(i) === o && !(e.sCount[d] - e.blkIndent >= 4) && !((i = e.skipChars(i, o)) - s < c) && !((i = e.skipSpaces(i)) < a)) {
				f = !0;
				break;
			}
			c = e.sCount[t], e.line = d + +!!f;
			let p = e.push("fence", "code", 0);
			return p.info = u, p.content = e.getLines(t + 1, d, c, !0), p.markup = l, p.map = [t, e.line], !0;
		},
		[
			"paragraph",
			"reference",
			"blockquote",
			"list"
		]
	],
	[
		"blockquote",
		function(e, t, n, r) {
			let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t], o = e.lineMax;
			if (e.sCount[t] - e.blkIndent >= 4 || e.src.charCodeAt(i) !== 62) return !1;
			if (r) return !0;
			let s = [], c = [], l = [], u = [], d = e.md.block.ruler.getRules("blockquote"), f = e.parentType;
			e.parentType = "blockquote";
			let p = !1, m;
			for (m = t; m < n; m++) {
				let t = e.sCount[m] < e.blkIndent;
				if (i = e.bMarks[m] + e.tShift[m], a = e.eMarks[m], i >= a) break;
				if (e.src.charCodeAt(i++) === 62 && !t) {
					let t = e.sCount[m] + 1, n, r;
					e.src.charCodeAt(i) === 32 ? (i++, t++, r = !1, n = !0) : e.src.charCodeAt(i) === 9 ? (n = !0, (e.bsCount[m] + t) % 4 == 3 ? (i++, t++, r = !1) : r = !0) : n = !1;
					let o = t;
					for (s.push(e.bMarks[m]), e.bMarks[m] = i; i < a;) {
						let t = e.src.charCodeAt(i);
						if (K(t)) t === 9 ? o += 4 - (o + e.bsCount[m] + +!!r) % 4 : o++;
						else break;
						i++;
					}
					p = i >= a, c.push(e.bsCount[m]), e.bsCount[m] = e.sCount[m] + 1 + +!!n, l.push(e.sCount[m]), e.sCount[m] = o - t, u.push(e.tShift[m]), e.tShift[m] = i - e.bMarks[m];
					continue;
				}
				if (p) break;
				let r = !1;
				for (let t = 0, i = d.length; t < i; t++) if (d[t](e, m, n, !0)) {
					r = !0;
					break;
				}
				if (r) {
					e.lineMax = m, e.blkIndent !== 0 && (s.push(e.bMarks[m]), c.push(e.bsCount[m]), u.push(e.tShift[m]), l.push(e.sCount[m]), e.sCount[m] -= e.blkIndent);
					break;
				}
				s.push(e.bMarks[m]), c.push(e.bsCount[m]), u.push(e.tShift[m]), l.push(e.sCount[m]), e.sCount[m] = -1;
			}
			let h = e.blkIndent;
			e.blkIndent = 0;
			let g = e.push("blockquote_open", "blockquote", 1);
			g.markup = ">";
			let _ = [t, 0];
			g.map = _, e.md.block.tokenize(e, t, m);
			let v = e.push("blockquote_close", "blockquote", -1);
			v.markup = ">", e.lineMax = o, e.parentType = f, _[1] = e.line;
			for (let n = 0; n < u.length; n++) e.bMarks[n + t] = s[n], e.tShift[n + t] = u[n], e.sCount[n + t] = l[n], e.bsCount[n + t] = c[n];
			return e.blkIndent = h, !0;
		},
		[
			"paragraph",
			"reference",
			"blockquote",
			"list"
		]
	],
	[
		"hr",
		function(e, t, n, r) {
			let i = e.eMarks[t];
			if (e.sCount[t] - e.blkIndent >= 4) return !1;
			let a = e.bMarks[t] + e.tShift[t], o = e.src.charCodeAt(a++);
			if (o !== 42 && o !== 45 && o !== 95) return !1;
			let s = 1;
			for (; a < i;) {
				let t = e.src.charCodeAt(a++);
				if (t !== o && !K(t)) return !1;
				t === o && s++;
			}
			if (s < 3) return !1;
			if (r) return !0;
			e.line = t + 1;
			let c = e.push("hr", "hr", 0);
			return c.map = [t, e.line], c.markup = Array(s + 1).join(String.fromCharCode(o)), !0;
		},
		[
			"paragraph",
			"reference",
			"blockquote",
			"list"
		]
	],
	[
		"list",
		function(e, t, n, r) {
			let i, a, o, s, c = t, l = !0;
			if (e.sCount[c] - e.blkIndent >= 4 || e.listIndent >= 0 && e.sCount[c] - e.listIndent >= 4 && e.sCount[c] < e.blkIndent) return !1;
			let u = !1, d, f, p;
			if (r && e.parentType === "paragraph" && e.sCount[c] >= e.blkIndent && (u = !0), (p = p3(e, c)) >= 0) {
				if (d = !0, o = e.bMarks[c] + e.tShift[c], f = Number(e.src.slice(o, p - 1)), u && f !== 1) return !1;
			} else if ((p = f3(e, c)) >= 0) d = !1;
			else return !1;
			if (u && e.skipSpaces(p) >= e.eMarks[c]) return !1;
			if (r) return !0;
			let m = e.src.charCodeAt(p - 1), h = e.tokens.length;
			d ? (s = e.push("ordered_list_open", "ol", 1), f !== 1 && (s.attrs = [["start", f]])) : s = e.push("bullet_list_open", "ul", 1);
			let g = [c, 0];
			s.map = g, s.markup = String.fromCharCode(m);
			let _ = !1, v = e.md.block.ruler.getRules("list"), y = e.parentType;
			for (e.parentType = "list"; c < n;) {
				a = p, i = e.eMarks[c];
				let t = e.sCount[c] + p - (e.bMarks[c] + e.tShift[c]), r = t;
				for (; a < i;) {
					let t = e.src.charCodeAt(a);
					if (t === 9) r += 4 - (r + e.bsCount[c]) % 4;
					else if (t === 32) r++;
					else break;
					a++;
				}
				let u = a, f;
				(f = u >= i ? 1 : r - t) > 4 && (f = 1);
				let h = t + f;
				s = e.push("list_item_open", "li", 1), s.markup = String.fromCharCode(m);
				let g = [c, 0];
				s.map = g, d && (s.info = e.src.slice(o, p - 1));
				let y = e.tight, b = e.tShift[c], x = e.sCount[c], S = e.listIndent;
				if (e.listIndent = e.blkIndent, e.blkIndent = h, e.tight = !0, e.tShift[c] = u - e.bMarks[c], e.sCount[c] = r, u >= i && e.isEmpty(c + 1) ? e.line = Math.min(e.line + 2, n) : e.md.block.tokenize(e, c, n, !0), (!e.tight || _) && (l = !1), _ = e.line - c > 1 && e.isEmpty(e.line - 1), e.blkIndent = e.listIndent, e.listIndent = S, e.tShift[c] = b, e.sCount[c] = x, e.tight = y, s = e.push("list_item_close", "li", -1), s.markup = String.fromCharCode(m), c = e.line, g[1] = c, c >= n || e.sCount[c] < e.blkIndent || e.sCount[c] - e.blkIndent >= 4) break;
				let C = !1;
				for (let t = 0, r = v.length; t < r; t++) if (v[t](e, c, n, !0)) {
					C = !0;
					break;
				}
				if (C) break;
				if (d) {
					if ((p = p3(e, c)) < 0) break;
					o = e.bMarks[c] + e.tShift[c];
				} else if ((p = f3(e, c)) < 0) break;
				if (m !== e.src.charCodeAt(p - 1)) break;
			}
			return s = d ? e.push("ordered_list_close", "ol", -1) : e.push("bullet_list_close", "ul", -1), s.markup = String.fromCharCode(m), g[1] = c, e.line = c, e.parentType = y, l && m3(e, h), !0;
		},
		[
			"paragraph",
			"reference",
			"blockquote"
		]
	],
	["reference", function(e, t, n, r) {
		let i = e.src, a = e.bMarks[t] + e.tShift[t], o = t + 1;
		if (e.sCount[t] - e.blkIndent >= 4 || i.charCodeAt(a) !== 91) return !1;
		let s = _3(e, t), c = "", l = -1, u = ++a;
		for (; a < s;) {
			if (c.length + a - u > h3 * 2) return !1;
			let t = i.charCodeAt(a);
			if (t === 91) return !1;
			if (t === 93) {
				l = a;
				break;
			}
			if (t === 92 && (t = i.charCodeAt(++a)), t === 10 && a < s) {
				let t = e6(e, o);
				if (t < 0) return !1;
				c += i.slice(u, s), a = u = t, s = _3(e, o++);
			} else a++;
		}
		if (l < 0 || i.charCodeAt(l + 1) !== 58 || (c += i.slice(u, l)).length > h3 && g3(c) > h3) return !1;
		for (a = l + 2; a < s;) {
			let t = i.charCodeAt(a);
			if (t === 10) {
				let t = e6(e, o);
				if (t < 0) break;
				a = t, s = _3(e, o++);
			} else if (K(t)) a++;
			else break;
		}
		let d = e.md.helpers.parseLinkDestination(i, a, s);
		if (!d.ok) return !1;
		let f = e.md.normalizeLink(d.str);
		if (!e.md.validateLink(f)) return !1;
		a = d.pos;
		let p = a, m = s, h = o;
		for (; a < s;) {
			let t = i.charCodeAt(a);
			if (t === 10) {
				let t = e6(e, o);
				if (t < 0) break;
				a = t, s = _3(e, o++);
			} else if (K(t)) a++;
			else break;
		}
		let g = a, _ = e.md.helpers.parseLinkTitle(i, a, s), v;
		for (; _.can_continue;) {
			let t = e6(e, o);
			if (t < 0) break;
			a = t, s = _3(e, o++), _ = e.md.helpers.parseLinkTitle(i, a, s, _);
		}
		for (g !== p && _.ok ? (v = _.str, a = _.pos) : (v = "", a = p, s = m, o = h); a < s && K(i.charCodeAt(a));) a++;
		if (a < s && i.charCodeAt(a) !== 10 && v) for (v = "", a = p, s = m, o = h; a < s && K(i.charCodeAt(a));) a++;
		if (a < s && i.charCodeAt(a) !== 10) return !1;
		let y = h2(c);
		return y ? 
		/* istanbul ignore if */
		(r || (e.env.references === void 0 && (e.env.references = {}), e.env.references[y] === void 0 && (e.env.references[y] = {
			title: v,
			href: f
		}), e.line = o), !0) : !1;
	}],
	[
		"html_block",
		function(e, t, n, r) {
			let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t];
			if (e.sCount[t] - e.blkIndent >= 4 || !e.md.options.html || e.src.charCodeAt(i) !== 60) return !1;
			let o = e.src.slice(i, a), s = 0;
			for (; s < o6.length && !o6[s][0].test(o); s++);
			if (s === o6.length) return !1;
			if (r) return o6[s][2];
			let c = t + 1, l = o6[s][1].test("");
			if (!o6[s][1].test(o)) {
				for (; c < n && !(e.sCount[c] < e.blkIndent && (l || !e.isEmpty(c))); c++) if (i = e.bMarks[c] + e.tShift[c], a = e.eMarks[c], o = e.src.slice(i, a), o6[s][1].test(o)) {
					o.length !== 0 && c++;
					break;
				}
			}
			e.line = c;
			let u = e.push("html_block", "", 0);
			return u.map = [t, c], u.content = e.getLines(t, c, e.blkIndent, !0), !0;
		},
		[
			"paragraph",
			"reference",
			"blockquote"
		]
	],
	[
		"heading",
		function(e, t, n, r) {
			let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t];
			if (e.sCount[t] - e.blkIndent >= 4) return !1;
			let o = e.src.charCodeAt(i);
			if (o !== 35 || i >= a) return !1;
			let s = 1;
			for (o = e.src.charCodeAt(++i); o === 35 && i < a && s <= 6;) s++, o = e.src.charCodeAt(++i);
			if (s > 6 || i < a && !K(o)) return !1;
			if (r) return !0;
			a = e.skipSpacesBack(a, i);
			let c = e.skipCharsBack(a, 35, i);
			c > i && K(e.src.charCodeAt(c - 1)) && (a = c), e.line = t + 1;
			let l = e.push("heading_open", "h" + String(s), 1);
			l.markup = "########".slice(0, s), l.map = [t, e.line];
			let u = e.push("inline", "", 0);
			u.content = _2(e.src.slice(i, a)), u.map = [t, e.line], u.children = [];
			let d = e.push("heading_close", "h" + String(s), -1);
			return d.markup = "########".slice(0, s), !0;
		},
		[
			"paragraph",
			"reference",
			"blockquote"
		]
	],
	["lheading", function(e, t, n) {
		let r = e.md.block.ruler.getRules("paragraph");
		if (e.sCount[t] - e.blkIndent >= 4) return !1;
		let i = e.parentType;
		e.parentType = "paragraph";
		let a = 0, o, s = t + 1;
		for (; s < n && !e.isEmpty(s); s++) {
			if (e.sCount[s] - e.blkIndent > 3) continue;
			if (e.sCount[s] >= e.blkIndent) {
				let t = e.bMarks[s] + e.tShift[s], n = e.eMarks[s];
				if (t < n && ((o = e.src.charCodeAt(t)) === 45 || o === 61) && (t = e.skipChars(t, o), (t = e.skipSpaces(t)) >= n)) {
					a = o === 61 ? 1 : 2;
					break;
				}
			}
			if (e.sCount[s] < 0) continue;
			let t = !1;
			for (let i = 0, a = r.length; i < a; i++) if (r[i](e, s, n, !0)) {
				t = !0;
				break;
			}
			if (t) break;
		}
		if (!a) return e.parentType = i, !1;
		let c = _2(e.getLines(t, s, e.blkIndent, !1));
		e.line = s + 1;
		let l = e.push("heading_open", "h" + String(a), 1);
		l.markup = String.fromCharCode(o), l.map = [t, e.line];
		let u = e.push("inline", "", 0);
		u.content = c, u.map = [t, e.line - 1], u.children = [];
		let d = e.push("heading_close", "h" + String(a), -1);
		return d.markup = String.fromCharCode(o), e.parentType = i, !0;
	}],
	["paragraph", function(e, t, n) {
		let r = e.md.block.ruler.getRules("paragraph"), i = e.parentType, a = t + 1;
		for (e.parentType = "paragraph"; a < n && !e.isEmpty(a); a++) {
			if (e.sCount[a] - e.blkIndent > 3 || e.sCount[a] < 0) continue;
			let t = !1;
			for (let i = 0, o = r.length; i < o; i++) if (r[i](e, a, n, !0)) {
				t = !0;
				break;
			}
			if (t) break;
		}
		let o = _2(e.getLines(t, a, e.blkIndent, !1));
		e.line = a;
		let s = e.push("paragraph_open", "p", 1);
		s.map = [t, e.line];
		let c = e.push("inline", "", 0);
		return c.content = o, c.map = [t, e.line], c.children = [], e.push("paragraph_close", "p", -1), e.parentType = i, !0;
	}]
];
function c6() {
	this.ruler = new J();
	for (let e = 0; e < s6.length; e++) this.ruler.push(s6[e][0], s6[e][1], { alt: (s6[e][2] || []).slice() });
}
c6.prototype.tokenize = function(e, t, n) {
	let r = this.ruler.getRules(""), i = r.length, a = e.md.options.maxNesting, o = t, s = !1;
	for (; o < n && (e.line = o = e.skipEmptyLines(o), !(o >= n || e.sCount[o] < e.blkIndent));) {
		if (e.level >= a) {
			e.line = n;
			break;
		}
		let t = e.line, c = !1;
		for (let a = 0; a < i; a++) if (c = r[a](e, o, n, !1)) {
			if (t >= e.line) throw Error("block rule didn't increment state.line");
			break;
		}
		if (!c) throw Error("none of the block rules matched");
		e.tight = !s, e.isEmpty(e.line - 1) && (s = !0), (o = e.line) < n && e.isEmpty(o) && (s = !0, o++, e.line = o);
	}
}, c6.prototype.parse = function(e, t, n, r) {
	if (!e) return;
	let i = new this.State(e, t, n, r);
	this.tokenize(i, i.line, i.lineMax);
}, c6.prototype.State = X;
// node_modules/markdown-it/lib/rules_inline/state_inline.mjs
function l6(e, t, n, r) {
	this.src = e, this.env = n, this.md = t, this.tokens = r, this.tokens_meta = Array(r.length), this.pos = 0, this.posMax = this.src.length, this.level = 0, this.pending = "", this.pendingLevel = 0, this.cache = {}, this.linkLabelEnds = void 0, this.imageLabelEnds = void 0, this.delimiters = [], this._prev_delimiters = [], this.backticks = {}, this.backticksScanned = !1, this.htmlCommentEnd = e.length, this.htmlCdataEnd = e.length, this.htmlPiEnd = e.length, this.htmlDeclarationEnd = e.length, this.linkLevel = 0;
}
l6.prototype.pushPending = function() {
	let e = new Y("text", "", 0);
	return e.content = this.pending, e.level = this.pendingLevel, this.tokens.push(e), this.pending = "", e;
}, l6.prototype.push = function(e, t, n) {
	this.pending && this.pushPending();
	let r = new Y(e, t, n), i = null;
	return n < 0 && (this.level--, this.delimiters = this._prev_delimiters.pop()), r.level = this.level, n > 0 && (this.level++, this._prev_delimiters.push(this.delimiters), this.delimiters = [], i = { delimiters: this.delimiters }), this.pendingLevel = this.level, this.tokens.push(r), this.tokens_meta.push(i), r;
}, l6.prototype.scanDelims = function(e, t) {
	let n = this.posMax, r = this.src.charCodeAt(e), i;
	if (e === 0) i = 32;
	else if (e === 1) ((i = this.src.charCodeAt(0)) & 63488) == 55296 && (i = 65533);
	else if (((i = this.src.charCodeAt(e - 1)) & 64512) == 56320) {
		let t = this.src.charCodeAt(e - 2);
		i = (t & 64512) == 55296 ? 65536 + (t - 55296 << 10) + (i - 56320) : 65533;
	} else (i & 64512) == 55296 && (i = 65533);
	let a = e;
	for (; a < n && this.src.charCodeAt(a) === r;) a++;
	let o = a - e, s = a < n ? this.src.charCodeAt(a) : 32;
	if ((s & 64512) == 55296) {
		let e = this.src.charCodeAt(a + 1);
		s = (e & 64512) == 56320 ? 65536 + (s - 55296 << 10) + (e - 56320) : 65533;
	} else (s & 64512) == 56320 && (s = 65533);
	let c = m2(i) || p2(i), l = m2(s) || p2(s), u = d2(i), d = d2(s), f = !d && (!l || u || c), p = !u && (!c || d || l);
	return {
		can_open: f && (t || !p || c),
		can_close: p && (t || !f || l),
		length: o
	};
}, l6.prototype.Token = Y;
// node_modules/markdown-it/lib/rules_inline/text.mjs
function u6(e) {
	switch (e) {
		case 10:
		case 33:
		case 35:
		case 36:
		case 37:
		case 38:
		case 42:
		case 43:
		case 45:
		case 58:
		case 60:
		case 61:
		case 62:
		case 64:
		case 91:
		case 92:
		case 93:
		case 94:
		case 95:
		case 96:
		case 123:
		case 125:
		case 126: return !0;
		default: return !1;
	}
}
function d6(e) {
	return e >= 65 && e <= 90 || e >= 97 && e <= 122 || e >= 48 && e <= 57 || e === 43 || e === 45 || e === 46;
}
// node_modules/markdown-it/lib/rules_inline/escape.mjs
var f6 = [];
for (let e = 0; e < 256; e++) f6.push(0);
"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(e) {
	f6[e.charCodeAt(0)] = 1;
});
// node_modules/markdown-it/lib/rules_inline/backticks.mjs
function p6(e) {
	let t = {}, n = 0;
	for (; (n = e.indexOf("`", n)) !== -1;) {
		let r = n;
		for (; e.charCodeAt(++n) === 96;);
		t[n - r] = r;
	}
	return t;
}
function m6(e, t) {
	let n, r = [], i = t.length;
	for (let a = 0; a < i; a++) {
		let i = t[a];
		if (i.marker !== 126 || i.end === -1) continue;
		let o = t[i.end];
		n = e.tokens[i.token], n.type = "s_open", n.tag = "s", n.nesting = 1, n.markup = "~~", n.content = "", n = e.tokens[o.token], n.type = "s_close", n.tag = "s", n.nesting = -1, n.markup = "~~", n.content = "", e.tokens[o.token - 1].type === "text" && e.tokens[o.token - 1].content === "~" && r.push(o.token - 1);
	}
	for (; r.length;) {
		let t = r.pop(), i = t + 1;
		for (; i < e.tokens.length && e.tokens[i].type === "s_close";) i++;
		i--, t !== i && (n = e.tokens[i], e.tokens[i] = e.tokens[t], e.tokens[t] = n);
	}
}
var h6 = {
	tokenize: 
	// node_modules/markdown-it/lib/rules_inline/strikethrough.mjs
	function(e, t) {
		let n = e.pos, r = e.src.charCodeAt(n);
		if (t || r !== 126) return !1;
		let i = e.scanDelims(e.pos, !0), a = i.length, o = String.fromCharCode(r), s;
		if (a < 2) return !1;
		a % 2 && (s = e.push("text", "", 0), s.content = o, a--);
		for (let t = 0; t < a; t += 2) s = e.push("text", "", 0), s.content = o + o, e.delimiters.push({
			marker: r,
			length: 0,
			token: e.tokens.length - 1,
			end: -1,
			open: i.can_open,
			close: i.can_close
		});
		return e.pos += i.length, !0;
	},
	postProcess: function(e) {
		let t = e.tokens_meta, n = e.tokens_meta.length;
		m6(e, e.delimiters);
		for (let r = 0; r < n; r++) t[r] && t[r].delimiters && m6(e, t[r].delimiters);
	}
};
function g6(e, t) {
	let n = t.length;
	for (let r = n - 1; r >= 0; r--) {
		let n = t[r];
		if (n.marker !== 95 && n.marker !== 42 || n.end === -1) continue;
		let i = t[n.end], a = r > 0 && t[r - 1].end === n.end + 1 && t[r - 1].marker === n.marker && t[r - 1].token === n.token - 1 && t[n.end + 1].token === i.token + 1, o = String.fromCharCode(n.marker), s = e.tokens[n.token];
		s.type = a ? "strong_open" : "em_open", s.tag = a ? "strong" : "em", s.nesting = 1, s.markup = a ? o + o : o, s.content = "";
		let c = e.tokens[i.token];
		c.type = a ? "strong_close" : "em_close", c.tag = a ? "strong" : "em", c.nesting = -1, c.markup = a ? o + o : o, c.content = "", a && (e.tokens[t[r - 1].token].content = "", e.tokens[t[n.end + 1].token].content = "", r--);
	}
}
var _6 = {
	tokenize: 
	// node_modules/markdown-it/lib/rules_inline/emphasis.mjs
	function(e, t) {
		let n = e.pos, r = e.src.charCodeAt(n);
		if (t || r !== 95 && r !== 42) return !1;
		let i = e.scanDelims(e.pos, r === 42);
		for (let t = 0; t < i.length; t++) {
			let t = e.push("text", "", 0);
			t.content = String.fromCharCode(r), e.delimiters.push({
				marker: r,
				length: i.length,
				token: e.tokens.length - 1,
				end: -1,
				open: i.can_open,
				close: i.can_close
			});
		}
		return e.pos += i.length, !0;
	},
	postProcess: function(e) {
		let t = e.tokens_meta, n = e.tokens_meta.length;
		g6(e, e.delimiters);
		for (let r = 0; r < n; r++) t[r] && t[r].delimiters && g6(e, t[r].delimiters);
	}
}, eb = /^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/, tb = /^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;
function nb(e) {
	let t = e | 32;
	return t >= 97 && t <= 122;
}
function rb(e, t) {
	let n = e.src;
	if (n.startsWith("<!--", t)) {
		let r = t + 4;
		if (n.startsWith(">", r)) return r + 1;
		if (n.startsWith("->", r)) return r + 2;
		if (r > e.htmlCommentEnd) return -1;
		let i = n.indexOf("-->", r);
		if (i >= 0) return i + 3;
		e.htmlCommentEnd = n.lastIndexOf("-->", r - 1);
	} else if (n.startsWith("<![CDATA[", t)) {
		let r = t + 9;
		if (r > e.htmlCdataEnd) return -1;
		let i = n.indexOf("]]>", r);
		if (i >= 0) return i + 3;
		e.htmlCdataEnd = n.lastIndexOf("]]>", r - 1);
	} else if (n.charCodeAt(t + 1) === 63) {
		let r = t + 2;
		if (r > e.htmlPiEnd) return -1;
		let i = n.indexOf("?>", r);
		if (i >= 0) return i + 2;
		e.htmlPiEnd = n.lastIndexOf("?>", r - 1);
	} else if (nb(n.charCodeAt(t + 2))) {
		let r = t + 3;
		if (r > e.htmlDeclarationEnd) return -1;
		let i = n.indexOf(">", r);
		if (i >= 0) return i + 1;
		e.htmlDeclarationEnd = n.lastIndexOf(">", r - 1);
	}
	return -1;
}
// node_modules/markdown-it/lib/rules_inline/entity.mjs
var ib = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i, ab = /^&([a-z][a-z0-9]{1,31});/i;
// node_modules/markdown-it/lib/rules_inline/balance_pairs.mjs
function ob(e) {
	let t = {}, n = e.length;
	if (!n) return;
	let r = 0, i = -2, a = [];
	for (let o = 0; o < n; o++) {
		let n = e[o];
		if (a.push(0), (e[r].marker !== n.marker || i !== n.token - 1) && (r = o), i = n.token, n.length = n.length || 0, !n.close) continue;
		t.hasOwnProperty(n.marker) || (t[n.marker] = [
			-1,
			-1,
			-1,
			-1,
			-1,
			-1
		]);
		let s = t[n.marker][(n.open ? 3 : 0) + n.length % 3], c = r - a[r] - 1, l = c;
		for (; c > s; c -= a[c] + 1) {
			let t = e[c];
			if (t.marker === n.marker && t.open && t.end < 0) {
				let r = !1;
				if ((t.close || n.open) && (t.length + n.length) % 3 == 0 && (t.length % 3 != 0 || n.length % 3 != 0) && (r = !0), !r) {
					let r = c > 0 && !e[c - 1].open ? a[c - 1] + 1 : 0;
					a[o] = o - c + r, a[c] = r, n.open = !1, t.end = o, t.close = !1, l = -1, i = -2;
					break;
				}
			}
		}
		l !== -1 && (t[n.marker][(n.open ? 3 : 0) + (n.length || 0) % 3] = l);
	}
}
// node_modules/markdown-it/lib/parser_inline.mjs
var sb = [
	["text", function(e, t) {
		let n = e.pos;
		for (; n < e.posMax && !u6(e.src.charCodeAt(n));) n++;
		return n !== e.pos && (t || (e.pending += e.src.slice(e.pos, n)), e.pos = n, !0);
	}],
	["linkify", function(e, t) {
		var n;
		if (t || !e.md.options.linkify || e.linkLevel > 0) return !1;
		let r = e.pos, i = e.posMax;
		if (r + 3 > i || e.src.charCodeAt(r) !== 58 || e.src.charCodeAt(r + 1) !== 47 || e.src.charCodeAt(r + 2) !== 47) return !1;
		let a = r - Math.min(10, e.pending.length, r), o = r;
		for (; o > a && d6(e.src.charCodeAt(o - 1));) o--;
		if (o === r || !((n = e.src.charCodeAt(o)) >= 65 && n <= 90 || n >= 97 && n <= 122)) return !1;
		let s = r - o, c = e.md.linkify.matchAtStart(e.src.slice(o, i));
		if (!c) return !1;
		let l = c.url;
		if (l.length <= s) return !1;
		let u = l.length;
		for (; u > 0 && l.charCodeAt(u - 1) === 42;) u--;
		u !== l.length && (l = l.slice(0, u));
		let d = e.md.normalizeLink(l);
		if (!e.md.validateLink(d)) return !1;
		e.pending = e.pending.slice(0, -s);
		let f = e.push("link_open", "a", 1);
		f.attrs = [["href", d]], f.markup = "linkify", f.info = "auto";
		let p = e.push("text", "", 0);
		p.content = e.md.normalizeLinkText(l);
		let m = e.push("link_close", "a", -1);
		return m.markup = "linkify", m.info = "auto", e.pos += l.length - s, !0;
	}],
	["newline", function(e, t) {
		let n = e.pos;
		if (e.src.charCodeAt(n) !== 10) return !1;
		let r = e.pending.length - 1, i = e.posMax;
		if (!t) {
			if (r >= 0 && e.pending.charCodeAt(r) === 32) {
				if (r >= 1 && e.pending.charCodeAt(r - 1) === 32) {
					let t = r - 1;
					for (; t >= 1 && e.pending.charCodeAt(t - 1) === 32;) t--;
					e.pending = e.pending.slice(0, t), e.push("hardbreak", "br", 0);
				} else e.pending = e.pending.slice(0, -1), e.push("softbreak", "br", 0);
			} else e.push("softbreak", "br", 0);
		}
		for (n++; n < i && K(e.src.charCodeAt(n));) n++;
		return e.pos = n, !0;
	}],
	["escape", function(e, t) {
		let n = e.pos, r = e.posMax;
		if (e.src.charCodeAt(n) !== 92 || ++n >= r) return !1;
		let i = e.src.charCodeAt(n);
		if (i === 10) {
			for (t || e.push("hardbreak", "br", 0), n++; n < r && (i = e.src.charCodeAt(n), K(i));) n++;
			return e.pos = n, !0;
		}
		if (i === 32) {
			if (!t) {
				let t = e.push("text_special", "", 0);
				t.content = "\\", t.markup = "\\", t.info = "escape";
			}
			return e.pos = n, !0;
		}
		let a = e.src[n];
		if (i >= 55296 && i <= 56319 && n + 1 < r) {
			let t = e.src.charCodeAt(n + 1);
			t >= 56320 && t <= 57343 && (a += e.src[n + 1], n++);
		}
		let o = "\\" + a;
		if (!t) {
			let t = e.push("text_special", "", 0);
			t.content = i < 256 && f6[i] !== 0 ? a : o, t.markup = o, t.info = "escape";
		}
		return e.pos = n + 1, !0;
	}],
	["backticks", function(e, t) {
		let n = e.pos;
		if (e.src.charCodeAt(n) !== 96) return !1;
		let r = e.posMax, i = n + 1;
		for (; i < r && e.src.charCodeAt(i) === 96;) i++;
		let a = e.src.slice(n, i), o = a.length;
		if (e.backticksScanned ||= (e.backticks = p6(e.src), !0), (e.backticks[o] ?? -1) >= i) {
			let n = i, s;
			for (; (s = e.src.indexOf("`", n)) !== -1 && s < r;) {
				for (n = s + 1; e.src.charCodeAt(n) === 96;) n++;
				if (n > r) break;
				if (n - s === o) {
					if (!t) {
						let t = e.push("code_inline", "code", 0);
						t.markup = a, t.content = e.src.slice(i, s).replace(/\n/g, " ").replace(/^ (.+) $/, "$1");
					}
					return e.pos = n, !0;
				}
			}
		}
		return t || (e.pending += a), e.pos = i, !0;
	}],
	["strikethrough", h6.tokenize],
	["emphasis", _6.tokenize],
	["link", function(e, t) {
		let n, r, i, a, o = "", s = "", c = e.pos, l = !0;
		if (e.src.charCodeAt(e.pos) !== 91) return !1;
		let u = e.pos, d = e.posMax, f = e.pos + 1, p = e.md.helpers.parseLinkLabel(e, e.pos, !0);
		if (p < 0) return !1;
		let m = p + 1;
		if (m < d && e.src.charCodeAt(m) === 40) {
			for (l = !1, m++; m < d && (n = e.src.charCodeAt(m), K(n) || n === 10); m++);
			if (m >= d) return !1;
			if (c = m, (i = e.md.helpers.parseLinkDestination(e.src, m, e.posMax)).ok) {
				for (o = e.md.normalizeLink(i.str), e.md.validateLink(o) ? m = i.pos : o = "", c = m; m < d && (n = e.src.charCodeAt(m), K(n) || n === 10); m++);
				if (i = e.md.helpers.parseLinkTitle(e.src, m, e.posMax), m < d && c !== m && i.ok) for (s = i.str, m = i.pos; m < d && (n = e.src.charCodeAt(m), K(n) || n === 10); m++);
			}
			(m >= d || e.src.charCodeAt(m) !== 41) && (l = !0), m++;
		}
		if (l) {
			if (e.env.references === void 0) return !1;
			if (m < d && e.src.charCodeAt(m) === 91) {
				let t = m + 1, i = !1;
				for (let a = 0; t < d && a <= 999 && (n = e.src.charCodeAt(t), i || n !== 91); a++) {
					if (!i && n === 93) {
						r = e.src.slice(m + 1, t), m = t + 1;
						break;
					}
					if (i = !i && n === 92, t++, n >= 55296 && n <= 56319 && t < d) {
						let n = e.src.charCodeAt(t);
						n >= 56320 && n <= 57343 && t++;
					}
				}
			}
			if (r === void 0 && (m = p + 1), !r) {
				if (p - f > 1998) return !1;
				if (p - f > 999) {
					let t = 0;
					for (let n = f; n < p; n++) {
						if (++t > 999) return !1;
						e.src.codePointAt(n) > 65535 && n++;
					}
				}
				r = e.src.slice(f, p);
			}
			if (!(a = e.env.references[h2(r)])) return e.pos = u, !1;
			if (o = a.href, s = a.title, e.env.referenceBudget !== void 0) {
				let n = o.length + (s?.length ?? 0);
				if (n > e.env.referenceBudget) return e.pos = u, !1;
				t || (e.env.referenceBudget -= n);
			}
		}
		if (!t) {
			e.pos = f, e.posMax = p;
			let t = e.push("link_open", "a", 1), n = [["href", o]];
			t.attrs = n, s && n.push(["title", s]), e.linkLevel++, e.md.inline.tokenize(e), e.linkLevel--, e.push("link_close", "a", -1);
		}
		return e.pos = m, e.posMax = d, !0;
	}],
	["image", function(e, t) {
		let n, r, i, a, o, s, c, l = "", u = e.pos, d = e.posMax;
		if (e.src.charCodeAt(e.pos) !== 33 || e.src.charCodeAt(e.pos + 1) !== 91) return !1;
		let f = e.pos + 2, p = e.md.helpers.parseLinkLabel(e, e.pos + 1, !1);
		if (p < 0) return !1;
		if ((i = p + 1) < d && e.src.charCodeAt(i) === 40) {
			for (i++; i < d && (n = e.src.charCodeAt(i), K(n) || n === 10); i++);
			if (i >= d) return !1;
			for (c = i, (o = e.md.helpers.parseLinkDestination(e.src, i, e.posMax)).ok && (l = e.md.normalizeLink(o.str), e.md.validateLink(l) ? i = o.pos : l = ""), c = i; i < d && (n = e.src.charCodeAt(i), K(n) || n === 10); i++);
			if (o = e.md.helpers.parseLinkTitle(e.src, i, e.posMax), i < d && c !== i && o.ok) for (s = o.str, i = o.pos; i < d && (n = e.src.charCodeAt(i), K(n) || n === 10); i++);
			else s = "";
			if (i >= d || e.src.charCodeAt(i) !== 41) return e.pos = u, !1;
			i++;
		} else {
			if (e.env.references === void 0) return !1;
			if (i < d && e.src.charCodeAt(i) === 91) {
				let t = i + 1, a = !1;
				for (let o = 0; t < d && o <= 999 && (n = e.src.charCodeAt(t), a || n !== 91); o++) {
					if (!a && n === 93) {
						r = e.src.slice(i + 1, t), i = t + 1;
						break;
					}
					if (a = !a && n === 92, t++, n >= 55296 && n <= 56319 && t < d) {
						let n = e.src.charCodeAt(t);
						n >= 56320 && n <= 57343 && t++;
					}
				}
			}
			if (!r) {
				if (p - f > 1998) return !1;
				if (p - f > 999) {
					let t = 0;
					for (let n = f; n < p; n++) {
						if (++t > 999) return !1;
						e.src.codePointAt(n) > 65535 && n++;
					}
				}
				r = e.src.slice(f, p);
			}
			if (!(a = e.env.references[h2(r)])) return e.pos = u, !1;
			if (l = a.href, s = a.title, e.env.referenceBudget !== void 0) {
				let n = l.length + (s?.length ?? 0);
				if (n > e.env.referenceBudget) return e.pos = u, !1;
				t || (e.env.referenceBudget -= n);
			}
		}
		if (!t) {
			let t = e.push("image", "img", 0), n = [["src", l], ["alt", ""]];
			if (t.attrs = n, t.children = [], t.content = e.src.slice(f, p), f < p) {
				let { tokens: n, tokens_meta: r, delimiters: i, _prev_delimiters: a, level: o, linkLevel: s } = e;
				e.pos = f, e.posMax = p, e.tokens = t.children, e.tokens_meta = [], e.delimiters = [], e._prev_delimiters = [], e.level = e.pendingLevel = 0, e.linkLevel = 0, e.md.inline.tokenize(e);
				for (let t of e.md.inline.ruler2.getRules("")) t(e);
				e.tokens = n, e.tokens_meta = r, e.delimiters = i, e._prev_delimiters = a, e.level = e.pendingLevel = o, e.linkLevel = s;
			}
			s && n.push(["title", s]);
		}
		return e.pos = i, e.posMax = d, !0;
	}],
	["autolink", function(e, t) {
		let n = e.pos;
		if (e.src.charCodeAt(n) !== 60) return !1;
		let r = e.pos, i = e.posMax;
		for (;;) {
			if (++n >= i) return !1;
			let t = e.src.charCodeAt(n);
			if (t === 60) return !1;
			if (t === 62) break;
		}
		let a = e.src.slice(r + 1, n);
		if (tb.test(a)) {
			let n = e.md.normalizeLink(a);
			if (!e.md.validateLink(n)) return !1;
			if (!t) {
				let t = e.push("link_open", "a", 1);
				t.attrs = [["href", n]], t.markup = "autolink", t.info = "auto";
				let r = e.push("text", "", 0);
				r.content = e.md.normalizeLinkText(a);
				let i = e.push("link_close", "a", -1);
				i.markup = "autolink", i.info = "auto";
			}
			return e.pos += a.length + 2, !0;
		}
		if (eb.test(a)) {
			let n = e.md.normalizeLink("mailto:" + a);
			if (!e.md.validateLink(n)) return !1;
			if (!t) {
				let t = e.push("link_open", "a", 1);
				t.attrs = [["href", n]], t.markup = "autolink", t.info = "auto";
				let r = e.push("text", "", 0);
				r.content = e.md.normalizeLinkText(a);
				let i = e.push("link_close", "a", -1);
				i.markup = "autolink", i.info = "auto";
			}
			return e.pos += a.length + 2, !0;
		}
		return !1;
	}],
	["html_inline", function(e, t) {
		if (!e.md.options.html) return !1;
		let n = e.posMax, r = e.pos;
		if (e.src.charCodeAt(r) !== 60 || r + 2 >= n) return !1;
		let i, a = e.src.charCodeAt(r + 1);
		if (a === 33 || a === 63) i = rb(e, r);
		else if (a === 47 || nb(a)) {
			let t = e.src.slice(r).match(a6);
			i = t ? r + t[0].length : -1;
		} else return !1;
		if (i < 0) return !1;
		if (!t) {
			let t = e.push("html_inline", "", 0);
			t.content = e.src.slice(r, i), function(e) {
				return /^<a[>\s]/i.test(e);
			}(t.content) && e.linkLevel++, function(e) {
				return /^<\/a\s*>/i.test(e);
			}(t.content) && e.linkLevel--;
		}
		return e.pos = i, !0;
	}],
	["entity", function(e, t) {
		let n = e.pos, r = e.posMax;
		if (e.src.charCodeAt(n) !== 38 || n + 1 >= r) return !1;
		if (e.src.charCodeAt(n + 1) === 35) {
			let r = e.src.slice(n).match(ib);
			if (r) {
				if (!t) {
					let t = r[1][0].toLowerCase() === "x" ? parseInt(r[1].slice(1), 16) : parseInt(r[1], 10), n = e.push("text_special", "", 0);
					n.content = my(t) ? hy(t) : hy(65533), n.markup = r[0], n.info = "entity";
				}
				return e.pos += r[0].length, !0;
			}
		} else {
			let r = e.src.slice(n).match(ab);
			if (r) {
				let n = function(e) {
					return oy(e, ny.Strict);
				}(r[0]);
				if (n !== r[0]) {
					if (!t) {
						let t = e.push("text_special", "", 0);
						t.content = n, t.markup = r[0], t.info = "entity";
					}
					return e.pos += r[0].length, !0;
				}
			}
		}
		return !1;
	}]
], cb = [
	["balance_pairs", function(e) {
		let t = e.tokens_meta, n = e.tokens_meta.length;
		ob(e.delimiters);
		for (let e = 0; e < n; e++) t[e] && t[e].delimiters && ob(t[e].delimiters);
	}],
	["strikethrough", h6.postProcess],
	["emphasis", _6.postProcess],
	["fragments_join", function(e) {
		let t, n, r = 0, i = e.tokens, a = e.tokens.length;
		for (t = n = 0; t < a; t++) i[t].nesting < 0 && r--, i[t].level = r, i[t].nesting > 0 && r++, i[t].type === "text" && t + 1 < a && i[t + 1].type === "text" ? i[t + 1].content = i[t].content + i[t + 1].content : (t !== n && (i[n] = i[t]), n++);
		t !== n && (i.length = n);
	}]
];
function lb() {
	this.ruler = new J();
	for (let e = 0; e < sb.length; e++) this.ruler.push(sb[e][0], sb[e][1]);
	this.ruler2 = new J();
	for (let e = 0; e < cb.length; e++) this.ruler2.push(cb[e][0], cb[e][1]);
}
lb.prototype.skipToken = function(e) {
	let t = e.pos, n = this.ruler.getRules(""), r = n.length, i = e.md.options.maxNesting, a = e.cache;
	if (a[t] !== void 0) {
		e.pos = a[t];
		return;
	}
	let o = !1;
	if (e.level < i) {
		for (let i = 0; i < r; i++) if (e.level++, o = n[i](e, !0), e.level--, o) {
			if (t >= e.pos) throw Error("inline rule didn't increment state.pos");
			break;
		}
	} else e.pos = e.posMax;
	o || e.pos++, a[t] = e.pos;
}, lb.prototype.tokenize = function(e) {
	let t = this.ruler.getRules(""), n = t.length, r = e.posMax, i = e.md.options.maxNesting;
	for (; e.pos < r;) {
		let a = e.pos, o = !1;
		if (e.level < i) {
			for (let r = 0; r < n; r++) if (o = t[r](e, !1)) {
				if (a >= e.pos) throw Error("inline rule didn't increment state.pos");
				break;
			}
		}
		if (o) {
			if (e.pos >= r) break;
		} else e.pending += e.src[e.pos++];
	}
	e.pending && e.pushPending();
}, lb.prototype.parse = function(e, t, n, r) {
	let i = new this.State(e, t, n, r);
	this.tokenize(i);
	let a = this.ruler2.getRules(""), o = a.length;
	for (let e = 0; e < o; e++) a[e](i);
}, lb.prototype.State = l6;
// node_modules/linkify-it/lib/re.mjs
function ub(e) {
	let t = {};
	e ||= {}, t.src_Any = rv.source, t.src_Cc = iv.source, t.src_Z = cv.source, t.src_P = ov.source, t.src_ZPCc = [
		t.src_Z,
		t.src_P,
		t.src_Cc
	].join("|"), t.src_ZCc = [t.src_Z, t.src_Cc].join("|");
	let n = "[><｜]";
	return t.src_pseudo_letter = `(?:(?!${n}|${t.src_ZPCc})${t.src_Any})`, t.src_ip4 = "(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)", t.src_auth = `(?:(?:(?!${t.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`, t.src_port = "(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?", t.src_host_terminator = `(?=$|${n}|${t.src_ZPCc})(?!${e["---"] ? "-(?!--)|" : "-|"}_|:\\d|\\.-|\\.(?!$|${t.src_ZPCc}))`, t.src_path = `(?:[/?#](?:(?!${t.src_ZCc}|${n}|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!${t.src_ZCc}|\\]).)*\\]|\\((?:(?!${t.src_ZCc}|[)]).)*\\)|\\{(?:(?!${t.src_ZCc}|[}]).)*\\}|\\"(?:(?!${t.src_ZCc}|["]).)+\\"|\\'(?:(?!${t.src_ZCc}|[']).)+\\'|\\'(?=${t.src_pseudo_letter}|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!${t.src_ZCc}|[.]|$)|` + (e["---"] ? "\\-(?!--(?:[^-]|$))(?:-*)|" : "\\-+|") + `,(?!${t.src_ZCc}|$)|;(?!${t.src_ZCc}|$)|\\!+(?!${t.src_ZCc}|[!]|$)|\\?(?!${t.src_ZCc}|[?]|$))+|\\/)?`, t.src_email_name = "[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\\"\\.a-zA-Z0-9_]{0,63}", t.src_xn = "xn--[a-z0-9\\-]{1,59}", t.src_domain_root = "(?:" + t.src_xn + `|${t.src_pseudo_letter}{1,63})`, t.src_domain = `(?:(?:${t.src_pseudo_letter})|(?:${t.src_pseudo_letter}(?:-|${t.src_pseudo_letter}){0,61}${t.src_pseudo_letter}))`, t.src_host = `(?:(?:(?:(?:${t.src_domain})\\.)*${t.src_domain}))`, t.tpl_host_fuzzy = "(?:" + t.src_ip4 + `|(?:(?:(?:${t.src_domain})\\.)+(?:%TLDS%)))`, t.tpl_host_no_ip_fuzzy = `(?:(?:(?:${t.src_domain})\\.)+(?:%TLDS%))`, t.src_host_strict = t.src_host + t.src_host_terminator, t.tpl_host_fuzzy_strict = t.tpl_host_fuzzy + t.src_host_terminator, t.src_host_port_strict = t.src_host + t.src_port + t.src_host_terminator, t.tpl_host_port_fuzzy_strict = t.tpl_host_fuzzy + t.src_port + t.src_host_terminator, t.tpl_host_port_no_ip_fuzzy_strict = t.tpl_host_no_ip_fuzzy + t.src_port + t.src_host_terminator, t.tpl_host_fuzzy_test = `localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:${t.src_ZPCc}|>|$))`, t.tpl_email_fuzzy = `(^|${n}|"|\\(|${t.src_ZCc})(${t.src_email_name}@${t.tpl_host_fuzzy_strict})`, t.tpl_link_fuzzy = `(^|(?![.:/\\-_@])(?:[$+<=>^\`|｜]|${t.src_ZPCc}))((?![$+<=>^\`|｜])${t.tpl_host_port_fuzzy_strict}${t.src_path})`, t.tpl_link_no_ip_fuzzy = `(^|(?![.:/\\-_@])(?:[$+<=>^\`|｜]|${t.src_ZPCc}))((?![$+<=>^\`|｜])${t.tpl_host_port_no_ip_fuzzy_strict}${t.src_path})`, t;
}
// node_modules/linkify-it/index.mjs
function db(e) {
	return Array.prototype.slice.call(arguments, 1).forEach(function(t) {
		t && Object.keys(t).forEach(function(n) {
			e[n] = t[n];
		});
	}), e;
}
function fb(e) {
	return Object.prototype.toString.call(e);
}
function pb(e) {
	return fb(e) === "[object Function]";
}
function mb(e) {
	return e.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
}
var hb = {
	fuzzyLink: !0,
	fuzzyEmail: !0,
	fuzzyIP: !1
}, gb = {
	"http:": { validate: function(e, t, n) {
		let r = e.slice(t);
		return n.re.http || (n.re.http = RegExp(`^\\/\\/${n.re.src_auth}${n.re.src_host_port_strict}${n.re.src_path}`, "i")), n.re.http.test(r) ? r.match(n.re.http)[0].length : 0;
	} },
	"https:": "http:",
	"ftp:": "http:",
	"//": { validate: function(e, t, n) {
		if (t >= 3 && (e[t - 3] === ":" || e[t - 3] === "/")) return 0;
		let r = e.slice(t);
		return n.re.no_http || (n.re.no_http = RegExp("^" + n.re.src_auth + `(?:localhost|(?:(?:${n.re.src_domain})\\.)+${n.re.src_domain_root})` + n.re.src_port + n.re.src_host_terminator + n.re.src_path, "i")), n.re.no_http.test(r) ? r.match(n.re.no_http)[0].length : 0;
	} },
	"mailto:": { validate: function(e, t, n) {
		let r = e.slice(t);
		return n.re.mailto || (n.re.mailto = RegExp(`^${n.re.src_email_name}@${n.re.src_host_strict}`, "i")), n.re.mailto.test(r) ? r.match(n.re.mailto)[0].length : 0;
	} }
}, _b = "a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]", e8 = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф".split("|");
function t8() {
	return function(e, t) {
		t.normalize(e);
	};
}
function n8(e) {
	let t = e.re = ub(e.__opts__), n = e.__tlds__.slice();
	e.onCompile(), e.__tlds_replaced__ || n.push(_b), n.push(t.src_xn), t.src_tlds = n.join("|");
	function r(e) {
		return e.replace("%TLDS%", t.src_tlds);
	}
	t.email_fuzzy = RegExp(r(t.tpl_email_fuzzy), "i"), t.email_fuzzy_global = RegExp(r(t.tpl_email_fuzzy), "ig"), t.link_fuzzy = RegExp(r(t.tpl_link_fuzzy), "i"), t.link_fuzzy_global = RegExp(r(t.tpl_link_fuzzy), "ig"), t.link_no_ip_fuzzy = RegExp(r(t.tpl_link_no_ip_fuzzy), "i"), t.link_no_ip_fuzzy_global = RegExp(r(t.tpl_link_no_ip_fuzzy), "ig"), t.host_fuzzy_test = RegExp(r(t.tpl_host_fuzzy_test), "i");
	let i = [];
	e.__compiled__ = {};
	function a(e, t) {
		throw Error(`(LinkifyIt) Invalid schema "${e}": ${t}`);
	}
	Object.keys(e.__schemas__).forEach(function(t) {
		let n = e.__schemas__[t];
		if (n === null) return;
		let r = {
			validate: null,
			link: null
		};
		e.__compiled__[t] = r, function(e) {
			return fb(e) === "[object Object]";
		}(n) ? (function(e) {
			return fb(e) === "[object RegExp]";
		}(n.validate) ? r.validate = function(e) {
			return function(t, n) {
				let r = t.slice(n);
				return e.test(r) ? r.match(e)[0].length : 0;
			};
		}(n.validate) : pb(n.validate) ? r.validate = n.validate : a(t, n), pb(n.normalize) ? r.normalize = n.normalize : n.normalize ? a(t, n) : r.normalize = t8()) : function(e) {
			return fb(e) === "[object String]";
		}(n) ? i.push(t) : a(t, n);
	}), i.forEach(function(t) {
		e.__compiled__[e.__schemas__[t]] && (e.__compiled__[t].validate = e.__compiled__[e.__schemas__[t]].validate, e.__compiled__[t].normalize = e.__compiled__[e.__schemas__[t]].normalize);
	}), e.__compiled__[""] = {
		validate: null,
		normalize: t8()
	};
	let o = Object.keys(e.__compiled__).filter(function(t) {
		return t.length > 0 && e.__compiled__[t];
	}).map(mb).join("|");
	e.re.schema_test = RegExp(`(^|(?!_)(?:[><｜]|${t.src_ZPCc}))(${o})`, "i"), e.re.schema_search = RegExp(`(^|(?!_)(?:[><｜]|${t.src_ZPCc}))(${o})`, "ig"), e.re.schema_at_start = RegExp(`^${e.re.schema_search.source}`, "i"), e.re.pretest = RegExp(`(${e.re.schema_test.source})|(${e.re.host_fuzzy_test.source})|@`, "i");
}
function r8(e, t, n, r) {
	let i = e.slice(n, r);
	this.schema = t.toLowerCase(), this.index = n, this.lastIndex = r, this.raw = i, this.text = i, this.url = i;
}
function Z(e, t) {
	if (!(this instanceof Z)) return new Z(e, t);
	t || function(e) {
		return Object.keys(e || {}).reduce(function(e, t) {
			return e || hb.hasOwnProperty(t);
		}, !1);
	}(e) && (t = e, e = {}), this.__opts__ = db({}, hb, t), this.__schemas__ = db({}, gb, e), this.__compiled__ = {}, this.__tlds__ = e8, this.__tlds_replaced__ = !1, this.re = {}, n8(this);
}
Z.prototype.add = function(e, t) {
	return this.__schemas__[e] = t, n8(this), this;
}, Z.prototype.set = function(e) {
	return this.__opts__ = db(this.__opts__, e), this;
}, Z.prototype.test = function(e) {
	if (!e.length) return !1;
	let t, n;
	if (this.re.schema_test.test(e)) {
		for (n = this.re.schema_search, n.lastIndex = 0; (t = n.exec(e)) !== null;) if (this.testSchemaAt(e, t[2], n.lastIndex)) return !0;
	}
	return !!(this.__opts__.fuzzyLink && this.__compiled__["http:"] && e.search(this.re.host_fuzzy_test) >= 0 && e.match(this.__opts__.fuzzyIP ? this.re.link_fuzzy : this.re.link_no_ip_fuzzy) !== null || this.__opts__.fuzzyEmail && this.__compiled__["mailto:"] && e.indexOf("@") >= 0 && e.match(this.re.email_fuzzy) !== null);
}, Z.prototype.pretest = function(e) {
	return this.re.pretest.test(e);
}, Z.prototype.testSchemaAt = function(e, t, n) {
	return this.__compiled__[t.toLowerCase()] ? this.__compiled__[t.toLowerCase()].validate(e, n, this) : 0;
}, Z.prototype.match = function(e) {
	let t = [], n = [], r = [], i = [], a, o, s;
	function c(e, t) {
		return e ? t ? e.index === t.index ? e.lastIndex >= t.lastIndex ? e : t : e.index < t.index ? e : t : e : t;
	}
	if (!e.length) return null;
	if (this.re.schema_test.test(e)) for (s = this.re.schema_search, s.lastIndex = 0; (a = s.exec(e)) !== null;) (o = this.testSchemaAt(e, a[2], s.lastIndex)) && n.push({
		schema: a[2],
		index: a.index + a[1].length,
		lastIndex: a.index + a[0].length + o
	});
	if (this.__opts__.fuzzyLink && this.__compiled__["http:"]) for (s = this.__opts__.fuzzyIP ? this.re.link_fuzzy_global : this.re.link_no_ip_fuzzy_global, s.lastIndex = 0; (a = s.exec(e)) !== null;) r.push({
		schema: "",
		index: a.index + a[1].length,
		lastIndex: a.index + a[0].length
	});
	if (this.__opts__.fuzzyEmail && this.__compiled__["mailto:"]) for (s = this.re.email_fuzzy_global, s.lastIndex = 0; (a = s.exec(e)) !== null;) i.push({
		schema: "mailto:",
		index: a.index + a[1].length,
		lastIndex: a.index + a[0].length
	});
	let l = [
		0,
		0,
		0
	], u = 0;
	for (;;) {
		let a = [
			n[l[0]],
			i[l[1]],
			r[l[2]]
		], o = c(c(a[0], a[1]), a[2]);
		if (!o) break;
		if (o === a[0] ? l[0]++ : o === a[1] ? l[1]++ : l[2]++, o.index < u) continue;
		let s = new r8(e, o.schema, o.index, o.lastIndex);
		this.__compiled__[s.schema].normalize(s, this), t.push(s), u = o.lastIndex;
	}
	return t.length ? t : null;
}, Z.prototype.matchAtStart = function(e) {
	if (!e.length) return null;
	let t = this.re.schema_at_start.exec(e);
	if (!t) return null;
	let n = this.testSchemaAt(e, t[2], t[0].length);
	if (!n) return null;
	let r = new r8(e, t[2], t.index + t[1].length, t.index + t[0].length + n);
	return this.__compiled__[r.schema].normalize(r, this), r;
}, Z.prototype.tlds = function(e, t) {
	return e = Array.isArray(e) ? e : [e], t ? (this.__tlds__ = this.__tlds__.concat(e).sort().filter(function(e, t, n) {
		return e !== n[t - 1];
	}).reverse(), n8(this), this) : (this.__tlds__ = e.slice(), this.__tlds_replaced__ = !0, n8(this), this);
}, Z.prototype.normalize = function(e) {
	e.schema || (e.url = `http://${e.url}`), e.schema === "mailto:" && !/^mailto:/i.test(e.url) && (e.url = `mailto:${e.url}`);
}, Z.prototype.onCompile = function() {};
// node_modules/punycode.js/punycode.es6.js
var i8 = 0x7fffffff, a8 = 36, o8 = 1, s8 = 26, c8 = 38, l8 = 700, u8 = 72, d8 = 128, f8 = "-", p8 = /^xn--/, m8 = /[^\0-\x7F]/, h8 = /[\x2E\u3002\uFF0E\uFF61]/g, g8 = {
	overflow: "Overflow: input needs wider integers to process",
	"not-basic": "Illegal input >= 0x80 (not a basic code point)",
	"invalid-input": "Invalid input"
}, _8 = 35, Q = Math.floor, ex = String.fromCharCode;
function tx(e) {
	throw RangeError(g8[e]);
}
function nx(e, t) {
	let n = [], r = e.length;
	for (; r--;) n[r] = t(e[r]);
	return n;
}
function rx(e, t) {
	let n = e.split("@"), r = "";
	n.length > 1 && (r = n[0] + "@", e = n[1]), e = e.replace(h8, ".");
	let i = nx(e.split("."), t).join(".");
	return r + i;
}
function ix(e) {
	let t = [], n = 0, r = e.length;
	for (; n < r;) {
		let i = e.charCodeAt(n++);
		if (i >= 55296 && i <= 56319 && n < r) {
			let r = e.charCodeAt(n++);
			(r & 64512) == 56320 ? t.push(((i & 1023) << 10) + (r & 1023) + 65536) : (t.push(i), n--);
		} else t.push(i);
	}
	return t;
}
var ax = (e) => String.fromCodePoint(...e), ox = function(e) {
	return e >= 48 && e < 58 ? 26 + (e - 48) : e >= 65 && e < 91 ? e - 65 : e >= 97 && e < 123 ? e - 97 : a8;
}, sx = function(e, t) {
	return e + 22 + 75 * (e < 26) - ((t != 0) << 5);
}, cx = function(e, t, n) {
	let r = 0;
	for (e = n ? Q(e / l8) : e >> 1, e += Q(e / t); e > 455; r += a8) e = Q(e / _8);
	return Q(r + 36 * e / (e + c8));
}, lx = function(e) {
	let t = [], n = e.length, r = 0, i = d8, a = u8, o = e.lastIndexOf(f8);
	o < 0 && (o = 0);
	for (let n = 0; n < o; ++n) e.charCodeAt(n) >= 128 && tx("not-basic"), t.push(e.charCodeAt(n));
	for (let s = o > 0 ? o + 1 : 0; s < n;) {
		let o = r;
		for (let t = 1, i = a8;; i += a8) {
			s >= n && tx("invalid-input");
			let o = ox(e.charCodeAt(s++));
			o >= a8 && tx("invalid-input"), o > Q((i8 - r) / t) && tx("overflow"), r += o * t;
			let c = i <= a ? o8 : i >= a + s8 ? s8 : i - a;
			if (o < c) break;
			let l = a8 - c;
			t > Q(i8 / l) && tx("overflow"), t *= l;
		}
		let c = t.length + 1;
		a = cx(r - o, c, o == 0), Q(r / c) > i8 - i && tx("overflow"), i += Q(r / c), r %= c, t.splice(r++, 0, i);
	}
	return String.fromCodePoint(...t);
}, ux = function(e) {
	let t = [];
	e = ix(e);
	let n = e.length, r = d8, i = 0, a = u8;
	for (let n of e) n < 128 && t.push(ex(n));
	let o = t.length, s = o;
	for (o && t.push(f8); s < n;) {
		let n = i8;
		for (let t of e) t >= r && t < n && (n = t);
		let c = s + 1;
		n - r > Q((i8 - i) / c) && tx("overflow"), i += (n - r) * c, r = n;
		for (let n of e) if (n < r && ++i > i8 && tx("overflow"), n === r) {
			let e = i;
			for (let n = a8;; n += a8) {
				let r = n <= a ? o8 : n >= a + s8 ? s8 : n - a;
				if (e < r) break;
				let i = e - r, o = a8 - r;
				t.push(ex(sx(r + i % o, 0))), e = Q(i / o);
			}
			t.push(ex(sx(e, 0))), a = cx(i, c, s === o), i = 0, ++s;
		}
		++i, ++r;
	}
	return t.join("");
}, dx = {
	version: "2.3.1",
	ucs2: {
		decode: ix,
		encode: ax
	},
	decode: lx,
	encode: ux,
	toASCII: function(e) {
		return rx(e, function(e) {
			return m8.test(e) ? "xn--" + ux(e) : e;
		});
	},
	toUnicode: function(e) {
		return rx(e, function(e) {
			return p8.test(e) ? lx(e.slice(4).toLowerCase()) : e;
		});
	}
}, fx = {
	default: {
		options: {
			html: !1,
			xhtmlOut: !1,
			breaks: !1,
			langPrefix: "language-",
			linkify: !1,
			typographer: !1,
			quotes: "“”‘’",
			highlight: null,
			maxNesting: 100
		},
		components: {
			core: {},
			block: {},
			inline: {}
		}
	},
	zero: {
		options: {
			html: !1,
			xhtmlOut: !1,
			breaks: !1,
			langPrefix: "language-",
			linkify: !1,
			typographer: !1,
			quotes: "“”‘’",
			highlight: null,
			maxNesting: 20
		},
		components: {
			core: { rules: [
				"normalize",
				"block",
				"inline",
				"text_join"
			] },
			block: { rules: ["paragraph"] },
			inline: {
				rules: ["text"],
				rules2: ["balance_pairs", "fragments_join"]
			}
		}
	},
	commonmark: {
		options: {
			html: !0,
			xhtmlOut: !0,
			breaks: !1,
			langPrefix: "language-",
			linkify: !1,
			typographer: !1,
			quotes: "“”‘’",
			highlight: null,
			maxNesting: 20
		},
		components: {
			core: { rules: [
				"normalize",
				"block",
				"inline",
				"text_join"
			] },
			block: { rules: [
				"blockquote",
				"code",
				"fence",
				"heading",
				"hr",
				"html_block",
				"lheading",
				"list",
				"reference",
				"paragraph"
			] },
			inline: {
				rules: [
					"autolink",
					"backticks",
					"emphasis",
					"entity",
					"escape",
					"html_inline",
					"image",
					"link",
					"newline",
					"text"
				],
				rules2: [
					"balance_pairs",
					"emphasis",
					"fragments_join"
				]
			}
		}
	}
}, px = /^(vbscript|javascript|file|data):/, mx = /^data:image\/(gif|png|jpeg|webp);/;
function hx(e) {
	let t = e.trim().toLowerCase();
	return !px.test(t) || mx.test(t);
}
var gx = [
	"http:",
	"https:",
	"mailto:"
];
function _x(e) {
	let t = tv(e, !0);
	if (t.hostname && (!t.protocol || gx.indexOf(t.protocol) >= 0)) try {
		t.hostname = dx.toASCII(t.hostname);
	} catch {}
	return o0(s0(t));
}
function e5(e) {
	let t = tv(e, !0);
	if (t.hostname && (!t.protocol || gx.indexOf(t.protocol) >= 0)) try {
		t.hostname = dx.toUnicode(t.hostname);
	} catch {}
	return r0(s0(t), r0.defaultChars + "%");
}
function $(e, t) {
	if (!(this instanceof $)) return new $(e, t);
	t || ly(e) || (t = e || {}, e = "default"), this.inline = new lb(), this.block = new c6(), this.core = new l3(), this.renderer = new a4(), this.linkify = new Z(), this.validateLink = hx, this.normalizeLink = _x, this.normalizeLinkText = e5, this.utils = cy, this.helpers = fy({}, i4), this.options = {}, this.configure(e), t && this.set(t);
}
$.prototype.set = function(e) {
	return fy(this.options, e), this;
}, $.prototype.configure = function(e) {
	let t = this;
	if (ly(e)) {
		let t = e;
		if (!(e = fx[t])) throw Error("Wrong `markdown-it` preset \"" + t + "\", check name");
	}
	if (!e) throw Error("Wrong `markdown-it` preset, can't be empty");
	return e.options && t.set(e.options), e.components && Object.keys(e.components).forEach(function(n) {
		e.components[n].rules && t[n].ruler.enableOnly(e.components[n].rules), e.components[n].rules2 && t[n].ruler2.enableOnly(e.components[n].rules2);
	}), this;
}, $.prototype.enable = function(e, t) {
	let n = [];
	Array.isArray(e) || (e = [e]), [
		"core",
		"block",
		"inline"
	].forEach(function(t) {
		n = n.concat(this[t].ruler.enable(e, !0));
	}, this), n = n.concat(this.inline.ruler2.enable(e, !0));
	let r = e.filter(function(e) {
		return n.indexOf(e) < 0;
	});
	if (r.length && !t) throw Error("MarkdownIt. Failed to enable unknown rule(s): " + r);
	return this;
}, $.prototype.disable = function(e, t) {
	let n = [];
	Array.isArray(e) || (e = [e]), [
		"core",
		"block",
		"inline"
	].forEach(function(t) {
		n = n.concat(this[t].ruler.disable(e, !0));
	}, this), n = n.concat(this.inline.ruler2.disable(e, !0));
	let r = e.filter(function(e) {
		return n.indexOf(e) < 0;
	});
	if (r.length && !t) throw Error("MarkdownIt. Failed to disable unknown rule(s): " + r);
	return this;
}, $.prototype.use = function(e) {
	let t = [this].concat(Array.prototype.slice.call(arguments, 1));
	return e.apply(e, t), this;
}, $.prototype.parse = function(e, t) {
	if (typeof e != "string") throw Error("Input data should be a String");
	let n = new this.core.State(e, this, t);
	return this.core.process(n), n.tokens;
}, $.prototype.render = function(e, t) {
	return t ||= {}, this.renderer.render(this.parse(e, t), this.options, t);
}, $.prototype.parseInline = function(e, t) {
	let n = new this.core.State(e, this, t);
	return n.inlineMode = !0, this.core.process(n), n.tokens;
}, $.prototype.renderInline = function(e, t) {
	return t ||= {}, this.renderer.render(this.parseInline(e, t), this.options, t);
};
// src/lib/markdown/plugins/mention.ts
var t5 = /@(\w+(?:\/\w+)?)/g, n5 = /:([-\w]*\+[-\w]*):/g;
function r5() {
	return `${or().stickerBaseUrl.replace(/\/+$/, "")}/sphere/stickers/lookup`;
}
var i5 = /* @__PURE__ */ new Map(), a5 = /* @__PURE__ */ new Map(), o5 = /* @__PURE__ */ new Set(), s5;
function c5(e) {
	if (!e || typeof e != "object") return null;
	let t = e, n = t.sticker && typeof t.sticker == "object" ? t.sticker : t;
	return !("size" in n) && !("mode" in n) ? null : {
		size: n.size,
		mode: n.mode
	};
}
function l5(e, t) {
	let n = e?.size;
	return n === 1 || n === "1" || n === "small" ? "small" : n === 2 || n === "2" || n === "medium" ? "medium" : n === 3 || n === "3" || n === "large" ? "large" : n != null && n !== 0 && n !== "0" && n !== "auto" ? "medium" : e?.mode === 1 || e?.mode === "1" || e?.mode === "emote" ? t ? "medium" : "small" : t ? "large" : "medium";
}
function u5(e, t) {
	typeof document < "u" && setTimeout(() => {
		document.querySelectorAll(".sticker-img").forEach((n) => {
			n.dataset.symbol === e && (n.dataset.stickerSize = l5(t, n.dataset.standalone === "true"));
		});
	}, 0);
}
function d5(e) {
	if (i5.has(e)) return Promise.resolve(i5.get(e) ?? null);
	let t = a5.get(e);
	if (t) return t.promise;
	let n, r = new Promise((e) => {
		n = e;
	});
	return a5.set(e, {
		promise: r,
		resolve: n
	}), o5.add(e), s5 === void 0 && (s5 = window.setTimeout(() => {
		s5 = void 0, f5();
	}, 0)), r;
}
async function f5() {
	let e = [...o5];
	if (o5.clear(), e.length !== 0) for (let t = 0; t < e.length; t += 100) {
		let n = e.slice(t, t + 100);
		try {
			let e = await fetch(`${r5()}/batch`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ placeholders: n })
			});
			if (!e.ok) throw Error(`Sticker lookup failed: ${e.status}`);
			let t = await e.json(), r = Array.isArray(t) ? t : [], i = /* @__PURE__ */ new Map();
			for (let e of r) {
				if (!e || typeof e != "object") continue;
				let t = e, n = t.placeholder;
				typeof n == "string" && i.set(n, c5(t));
			}
			for (let e of n) {
				let t = i.get(e) ?? null;
				i5.set(e, t);
				let n = a5.get(e);
				a5.delete(e), n?.resolve(t);
			}
		} catch {
			for (let e of n) {
				i5.set(e, null);
				let t = a5.get(e);
				a5.delete(e), t?.resolve(null);
			}
		}
	}
}
// src/lib/markdown/plugins/postEmbed.ts
var p5 = /^(?:https?:\/\/(?:www\.)?solian\.app\/posts\/|solian:\/\/posts\/)([0-9a-zA-Z_-]+)\/?$/i, m5 = /<div class="post-embed" data-post-id="([^"]+)"><\/div>/g;
function h5(e) {
	return p5.exec(e.trim())?.[1] ?? null;
}
function g5(e) {
	let t = e.children;
	if (!t || t.length === 0) return null;
	if (t.length === 1) {
		let e = t[0];
		return e?.type === "text" ? h5(e.content) : null;
	}
	if (t.length !== 3) return null;
	let [n, r, i] = t;
	if (n?.type !== "link_open" || i?.type !== "link_close" || r?.type !== "text") return null;
	let a = n.attrGet("href");
	return !a || r.content.trim() !== a ? null : h5(a);
}
function _5(e) {
	if (!e.env?.embedPosts) return;
	let t = e.tokens;
	for (let n = 0; n < t.length; n++) {
		let r = t[n], i = t[n + 1], a = t[n + 2];
		if (r?.type !== "paragraph_open" || i?.type !== "inline" || a?.type !== "paragraph_close") continue;
		let o = g5(i);
		if (!o) continue;
		let s = new e.Token("post_embed", "", 0);
		s.block = !0, s.meta = { id: o }, t.splice(n, 3, s);
	}
}
function e7(e) {
	let t = [], n = 0, r;
	for (m5.lastIndex = 0; (r = m5.exec(e)) !== null;) {
		let i = e.slice(n, r.index);
		i.trim() !== "" && t.push({
			type: "html",
			html: i
		});
		let a = r[1];
		a && t.push({
			type: "post",
			id: a
		}), n = r.index + r[0].length;
	}
	let i = e.slice(n);
	return i.trim() !== "" && t.push({
		type: "html",
		html: i
	}), t;
}
// src/lib/markdown/index.ts
var t7 = new $({
	html: !1,
	breaks: !0,
	linkify: !0
});
t7.use(function(e) {
	e.core.ruler.push("mention", (e) => {
		let t = e.tokens;
		for (let n = 0; n < t.length; n++) {
			let r = t[n];
			if (!r || r.type !== "inline") continue;
			let i = r.children || [], a = [];
			for (let t = 0; t < i.length; t++) {
				let n = i[t];
				if (!n) continue;
				if (n.type !== "text") {
					a.push(n);
					continue;
				}
				let r = n.content, o = 0, s;
				for (t5.lastIndex = 0; (s = t5.exec(r)) !== null;) {
					if (s.index > o) {
						let t = new e.Token("text", "", 0);
						t.content = r.slice(o, s.index), a.push(t);
					}
					let t = s[1] ?? "", n = t.split("/"), i, c;
					if (n.length === 1) i = "accounts", c = n[0] ?? "";
					else {
						let e = n[0];
						c = n[1] ?? "", i = e === "u" ? "accounts" : e === "r" ? "realms" : e === "p" ? "publishers" : "accounts";
					}
					let l = new e.Token("mention_open", "a", 1);
					l.attrSet("class", "mention-chip"), l.attrSet("href", `/${i}/${c}`), l.attrSet("data-mention-type", i), l.attrSet("data-mention-id", c), l.content = `@${t}`, a.push(l);
					let u = new e.Token("mention_text", "", 0);
					u.content = `@${t}`, a.push(u);
					let d = new e.Token("mention_close", "a", -1);
					a.push(d), o = s.index + s[0].length;
				}
				if (o < r.length) {
					let t = new e.Token("text", "", 0);
					t.content = r.slice(o), a.push(t);
				}
			}
			r.children = a;
		}
	}), e.renderer.rules.mention_open = (e, t) => `<a class="mention-chip" href="${e[t]?.attrGet("href") || "#"}">`, e.renderer.rules.mention_text = (t, n) => e.utils.escapeHtml(t[n]?.content ?? ""), e.renderer.rules.mention_close = () => "</a>";
}), t7.use(function(e) {
	e.core.ruler.push("sticker", (e) => {
		let t = e.tokens;
		for (let n = 0; n < t.length; n++) {
			let r = t[n];
			if (!r || r.type !== "inline") continue;
			let i = r.content.trim(), a = (i.match(n5) || []).length === 1 && i.replace(n5, "").trim().length === 0, o = r.children || [], s = [];
			for (let t = 0; t < o.length; t++) {
				let n = o[t];
				if (!n) continue;
				if (n.type !== "text") {
					s.push(n);
					continue;
				}
				let r = n.content, i = 0, c;
				for (n5.lastIndex = 0; (c = n5.exec(r)) !== null;) {
					if (c.index > i) {
						let t = new e.Token("text", "", 0);
						t.content = r.slice(i, c.index), s.push(t);
					}
					let t = c[1] ?? "", n = new e.Token("sticker", "img", 0);
					n.attrSet("src", `${r5()}/${encodeURIComponent(t)}/open`), n.attrSet("alt", `:${t}:`), n.attrSet("class", "sticker-img"), n.attrSet("data-sticker-size", l5(null, a)), n.attrSet("data-standalone", String(a)), n.attrSet("data-symbol", t), n.attrSet("loading", "lazy"), typeof window < "u" && d5(t).then((e) => {
						u5(t, e);
					}), s.push(n), i = c.index + c[0].length;
				}
				if (i < r.length) {
					let t = new e.Token("text", "", 0);
					t.content = r.slice(i), s.push(t);
				}
			}
			r.children = s;
		}
	}), e.renderer.rules.sticker = (t, n) => {
		let r = t[n], i = r?.attrGet("src") || "", a = r?.attrGet("alt") || "", o = r?.attrGet("class") || "sticker-img", s = r?.attrGet("data-sticker-size") || "medium", c = r?.attrGet("data-standalone") || "false", l = r?.attrGet("data-symbol") || "";
		return `<img src="${i}" alt="${e.utils.escapeHtml(a)}" class="${o}" data-sticker-size="${s}" data-standalone="${c}" data-symbol="${e.utils.escapeHtml(l)}" loading="lazy" />`;
	};
}), t7.use(
	// src/lib/markdown/plugins/highlight.ts
	function(e) {
		e.inline.ruler.before("emphasis", "highlight", (e, t) => {
			let n = e.pos, r = e.posMax;
			if (n + 1 >= r || e.src.charCodeAt(n) !== 61 || e.src.charCodeAt(n + 1) !== 61 || n + 2 < r && e.src.charCodeAt(n + 2) === 32) return !1;
			let i = n + 2;
			for (; i < r;) {
				if (e.src.charCodeAt(i) === 61 && i + 1 < r && e.src.charCodeAt(i + 1) === 61) {
					if (i > n + 2 && e.src.charCodeAt(i - 1) === 32) {
						i++;
						continue;
					}
					break;
				}
				i++;
			}
			if (i >= r || i === n + 2) return !1;
			if (!t) {
				let t = e.push("highlight", "", 0);
				t.markup = "==", t.content = e.src.slice(n + 2, i);
			}
			return e.pos = i + 2, !0;
		}), e.renderer.rules.highlight = (t, n) => {
			let r = t[n];
			return `<mark class="highlight">${e.utils.escapeHtml(r?.content ?? "")}</mark>`;
		};
	}
), t7.use(
	// src/lib/markdown/plugins/spoiler.ts
	function(e) {
		if (e.inline.ruler.before("emphasis", "spoiler", (e, t) => {
			let n = e.pos, r = e.posMax;
			if (n + 1 >= r || e.src.charCodeAt(n) !== 61 || e.src.charCodeAt(n + 1) !== 33 || n + 2 < r && e.src.charCodeAt(n + 2) === 32) return !1;
			let i = n + 2;
			for (; i < r;) {
				if (e.src.charCodeAt(i) === 33 && i + 1 < r && e.src.charCodeAt(i + 1) === 61) {
					if (i > n + 2 && e.src.charCodeAt(i - 1) === 32) {
						i++;
						continue;
					}
					break;
				}
				i++;
			}
			if (i >= r || i === n + 2) return !1;
			if (!t) {
				let t = e.push("spoiler", "", 0);
				t.markup = "=!", t.content = e.src.slice(n + 2, i);
			}
			return e.pos = i + 2, !0;
		}), typeof document < "u" && document.documentElement.dataset.spoilerHandlerInstalled !== "true") {
			let e = (e) => {
				let t = e.classList.toggle("revealed");
				e.setAttribute("aria-expanded", String(t));
			};
			document.addEventListener("click", (t) => {
				let n = t.target;
				if (!(n instanceof Element)) return;
				let r = n.closest(".spoiler");
				r && (t.preventDefault(), t.stopPropagation(), e(r));
			}, !0), document.addEventListener("keydown", (t) => {
				if (t.key !== "Enter" && t.key !== " ") return;
				let n = t.target;
				if (!(n instanceof Element)) return;
				let r = n.closest(".spoiler");
				r && (t.preventDefault(), t.stopPropagation(), e(r));
			}, !0), document.documentElement.dataset.spoilerHandlerInstalled = "true";
		}
		e.renderer.rules.spoiler = (t, n) => {
			let r = t[n];
			return `<span class="spoiler" role="button" tabindex="0" aria-expanded="false" title="Click to reveal">${e.utils.escapeHtml(r?.content ?? "")}</span>`;
		};
	}
), t7.use(
	// src/lib/markdown/plugins/solian.ts
	function(e) {
		let t = e.validateLink;
		e.validateLink = (e) => e.startsWith("solian://") ? !0 : t(e);
		let n = e.renderer.rules.link_open || ((e, t, n, r, i) => i.renderToken(e, t, n));
		e.renderer.rules.link_open = (e, t, r, i, a) => {
			let o = e[t], s = o?.attrGet("href") || "";
			if (o && s.startsWith("solian://")) {
				let e = s.replace("solian://", "/");
				o.attrSet("href", e), o.attrSet("data-internal", "true"), o.attrSet("data-solian-href", s);
			}
			return n(e, t, r, i, a);
		};
		let r = e.renderer.rules.image || ((e, t, n, r, i) => i.renderToken(e, t, n));
		e.renderer.rules.image = (e, t, n, i, a) => {
			let o = e[t], s = o?.attrGet("src") || "";
			if (o && s.startsWith("solian://files/")) {
				let e = s.replace("solian://files/", ""), t = `${or().driveBaseUrl.replace(/\/+$/, "")}/drive/files/${e}`;
				o.attrSet("src", t), o.attrSet("data-file-id", e), o.attrSet("class", "cloud-file-image"), o.attrSet("loading", "lazy"), o.attrSet("decoding", "async");
			}
			return r(e, t, n, i, a);
		};
	}
), t7.use(function(e) {
	e.core.ruler.push("post_embed", _5), e.renderer.rules.post_embed = (t, n) => {
		let r = t[n]?.meta;
		return r?.id ? `<div class="post-embed" data-post-id="${e.utils.escapeHtml(r.id)}"></div>` : "";
	};
});
function n7(e, t = {}) {
	return t7.render(e, { embedPosts: t.embedPosts === !0 });
}
function r7(e) {
	return e7(t7.render(e, { embedPosts: !0 }));
}
// src/components/MarkdownContent.vue?vue&type=script&setup=true&lang.ts
var i7 = { key: 1 }, a7 = ["href"], o7 = ["innerHTML"], s7 = /* @__PURE__ */ u({
	__name: "MarkdownContent",
	props: {
		content: {},
		embedPosts: {
			type: Boolean,
			default: !1
		},
		postEmbed: {
			type: [Object, Function],
			default: void 0
		}
	},
	setup(t) {
		let i = t, s = n(() => i.embedPosts ? r7(i.content) : [{
			type: "html",
			html: n7(i.content)
		}]);
		function c(e) {
			return `https://solian.app/posts/${e}`;
		}
		return (n, i) => (y(), a("div", null, [(y(!0), a(e, null, w(s.value, (n, i) => (y(), a(e, { key: i }, [n.type === "post" && t.postEmbed ? (y(), r(D(t.postEmbed), {
			key: 0,
			"post-id": n.id
		}, null, 8, ["post-id"])) : n.type === "post" ? (y(), a("p", i7, [o("a", { href: c(n.id) }, O(c(n.id)), 9, a7)])) : (y(), a("div", {
			key: 2,
			class: "contents",
			innerHTML: n.html
		}, null, 8, o7))], 64))), 128))]));
	}
}), c7 = ["src", "alt"], l7 = /* @__PURE__ */ u({
	__name: "MediaThumb",
	props: {
		file: {},
		alt: {}
	},
	setup(e) {
		let t = e, r = C(!1), i = n(() => {
			let e = t.file;
			return e ? e.id ? fr(e.id) : e.url ?? "" : "";
		});
		return N(i, () => {
			r.value = !1;
		}), (t, n) => i.value && !r.value ? (y(), a("img", {
			key: 0,
			src: i.value,
			alt: e.alt ?? "",
			loading: "lazy",
			decoding: "async",
			class: "h-full w-full object-cover",
			onError: n[0] ||= (e) => r.value = !0
		}, null, 40, c7)) : T(t.$slots, "default", {}, void 0, void 0, 1);
	}
}), u7 = { class: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line-soft pt-4 text-2xs text-faint" }, d7 = { key: 0 }, f7 = {
	key: 1,
	class: "ms-auto flex flex-wrap items-center gap-x-4 gap-y-1"
}, p7 = /* @__PURE__ */ u({
	__name: "PageFooter",
	props: { copyright: { default: "" } },
	setup(e) {
		let t = e;
		return (e, n) => (y(), a("footer", u7, [t.copyright ? (y(), a("span", d7, O(t.copyright), 1)) : i("", !0), e.$slots.links ? (y(), a("div", f7, [T(e.$slots, "links")])) : i("", !0)]));
	}
}), m7 = { class: "mb-7 flex flex-wrap items-end justify-between gap-4" }, h7 = { class: "min-w-0" }, g7 = { class: "title text-xl text-base-content sm:text-2xl" }, _7 = {
	key: 0,
	class: "voice mt-2.5 max-w-2xl"
}, e9 = {
	key: 0,
	class: "flex flex-wrap items-center gap-2"
}, t9 = /* @__PURE__ */ u({
	__name: "PageHeader",
	props: {
		title: {},
		description: {}
	},
	setup(e) {
		return (t, n) => (y(), a("header", m7, [o("div", h7, [
			o("h1", g7, O(e.title), 1),
			e.description ? (y(), a("p", _7, O(e.description), 1)) : i("", !0),
			T(t.$slots, "meta")
		]), t.$slots.actions ? (y(), a("div", e9, [T(t.$slots, "actions")])) : i("", !0)]));
	}
}), n9 = { class: "side-nav-list" }, r9 = {
	key: 0,
	class: "side-nav-footer"
}, i9 = /* @__PURE__ */ u({
	__name: "SideNav",
	props: { items: {} },
	emits: ["select"],
	setup(t, { emit: s }) {
		let c = t, l = s, u = d(hn, !1), f = n(() => !!k(u)), p = E("RouterLink"), m = n(() => p), g = n(() => c.items.filter((e) => e.visible !== !1));
		return (t, n) => (y(), a("nav", { class: h(["side-nav", { "is-collapsed": f.value }]) }, [o("ul", n9, [(y(!0), a(e, null, w(g.value, (e) => (y(), a("li", { key: e.key }, [(y(), r(D(e.to ? m.value : "button"), {
			class: h(["side-nav-item", { "is-active": e.active }]),
			to: e.to,
			type: e.to ? void 0 : "button",
			"aria-current": e.active ? "page" : void 0,
			"aria-label": f.value ? e.label : void 0,
			title: f.value ? e.label : void 0,
			onClick: (t) => l("select", e)
		}, {
			default: P(() => [e.icon ? (y(), r(D(e.icon), {
				key: 0,
				class: "side-nav-icon",
				"aria-hidden": "true"
			})) : i("", !0), ne(o("span", { class: "side-nav-label" }, O(e.label), 513), [[te, !f.value]])]),
			_: 2
		}, 1032, [
			"class",
			"to",
			"type",
			"aria-current",
			"aria-label",
			"title",
			"onClick"
		]))]))), 128))]), t.$slots.footer ? (y(), a("div", r9, [T(t.$slots, "footer")])) : i("", !0)], 2));
	}
}), a9 = { class: "pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[1100] flex justify-center px-4" }, o9 = ["role"], s9 = { class: "min-w-0 flex-1 text-xs leading-relaxed text-base-content" }, c9 = [
	"aria-label",
	"title",
	"onClick"
], l9 = /* @__PURE__ */ u({
	__name: "StatusNotice",
	props: {
		items: {},
		dismissLabel: { default: "Dismiss" }
	},
	emits: ["dismiss"],
	setup(n, { emit: r }) {
		let i = r;
		return (r, s) => (y(), a("div", a9, [l(t, {
			tag: "div",
			class: "flex w-full max-w-[min(28rem,calc(100vw-2rem))] flex-col gap-2",
			"enter-active-class": "transition duration-200 ease-out",
			"enter-from-class": "translate-y-2 opacity-0",
			"leave-active-class": "transition duration-150 ease-in",
			"leave-to-class": "translate-y-1 opacity-0"
		}, {
			default: P(() => [(y(!0), a(e, null, w(n.items, (e) => (y(), a("div", {
				key: e.id,
				class: "pointer-events-auto flex items-start gap-2.5 rounded-card bg-base-200 px-4 py-3 shadow-[0_18px_44px_-20px_rgb(0_0_0/0.5)]",
				role: e.tone === "error" ? "alert" : "status"
			}, [
				o("span", { class: h(["mt-0.5 shrink-0 text-2xs font-semibold tracking-[0.12em]", e.tone === "error" ? "text-error" : "text-success"]) }, O(e.tone === "error" ? "ERROR" : "OK"), 3),
				o("p", s9, O(e.message), 1),
				o("button", {
					type: "button",
					class: "-mr-1.5 -mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-faint transition-colors hover:bg-base-300/70 hover:text-base-content",
					"aria-label": n.dismissLabel,
					title: n.dismissLabel,
					onClick: (t) => i("dismiss", e.id)
				}, [l(k(se), {
					class: "size-3",
					"aria-hidden": "true"
				})], 8, c9)
			], 8, o9))), 128))]),
			_: 1
		})]));
	}
}), u9 = ["aria-label"], d9 = ["aria-pressed", "onClick"], f9 = /* @__PURE__ */ u({
	__name: "TabBox",
	props: {
		tabs: {},
		active: {},
		label: {},
		flush: {
			type: Boolean,
			default: !1
		},
		linkComponent: {}
	},
	emits: ["select"],
	setup(t, { emit: i }) {
		let o = t, s = E("RouterLink"), l = n(() => o.linkComponent ?? s), u = i, d = C(null), f = (e) => e ? "bg-raised font-semibold text-base-content shadow-[0_1px_2px_rgb(0_0_0_/_0.06)]" : "font-medium text-faint hover:text-base-content";
		function p() {
			let e = d.value;
			if (!e) return;
			let t = e.querySelector("[aria-current=\"page\"], [aria-pressed=\"true\"]");
			if (!t) return;
			let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
			r.left < n.left ? e.scrollLeft -= n.left - r.left : r.right > n.right && (e.scrollLeft += r.right - n.right);
		}
		let g = null;
		return v(() => {
			p(), d.value && typeof ResizeObserver < "u" && (g = new ResizeObserver(p), g.observe(d.value));
		}), N(() => o.active, () => m(p)), _(() => g?.disconnect()), (n, i) => (y(), a("nav", {
			ref_key: "root",
			ref: d,
			class: h(["flex w-fit max-w-full gap-0.5 overflow-x-auto rounded-card bg-base-200/60 p-1 scrollbar-none", t.flush ? "" : "mb-6"]),
			"aria-label": t.label
		}, [(y(!0), a(e, null, w(t.tabs, (n) => (y(), a(e, { key: n.key }, [n.to ? (y(), r(D(l.value), {
			key: 0,
			to: n.to,
			class: h(["whitespace-nowrap rounded-control px-3.5 py-1.5 text-2xs tracking-[0.02em] transition-colors", f(t.active === n.key)]),
			"aria-current": t.active === n.key ? "page" : void 0
		}, {
			default: P(() => [c(O(n.label), 1)]),
			_: 2
		}, 1032, [
			"to",
			"class",
			"aria-current"
		])) : (y(), a("button", {
			key: 1,
			type: "button",
			class: h(["whitespace-nowrap rounded-control px-3.5 py-1.5 text-2xs tracking-[0.02em] transition-colors", f(t.active === n.key)]),
			"aria-pressed": t.active === n.key,
			onClick: (e) => u("select", n.key)
		}, O(n.label), 11, d9))], 64))), 128))], 10, u9));
	}
}), p9 = { class: "field-box" }, m9 = {
	"aria-hidden": "true",
	class: "field-outline"
}, h9 = {
	key: 0,
	class: "field-legend"
}, g9 = ["for"], _9 = [
	"id",
	"rows",
	"value",
	"placeholder",
	"disabled",
	"aria-invalid"
], eS = [
	"id",
	"value",
	"disabled",
	"aria-invalid"
], tS = [
	"id",
	"type",
	"value",
	"placeholder",
	"disabled",
	"aria-invalid"
], nS = {
	key: 4,
	class: "field-suffix"
}, rS = /* @__PURE__ */ u({
	inheritAttrs: !1,
	__name: "TextField",
	props: /*@__PURE__*/ f({
		label: {},
		as: { default: "input" },
		size: { default: "sm" },
		type: { default: "text" },
		bare: { type: Boolean },
		invalid: { type: Boolean },
		hint: {},
		hintTone: {},
		placeholder: {},
		disabled: { type: Boolean },
		rows: {},
		controlClass: {},
		rootClass: {},
		suffixIcon: {},
		modelModifiers: {}
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e, { expose: t }) {
		let s = e, c = M(e, "modelValue"), l = A(), u = ee(), d = j(), f = n(() => typeof l.id == "string" && l.id !== "" ? l.id : d), m = C(null), g = n(() => {
			if (s.as === "select" || s.as === "textarea") return !0;
			let e = c.value;
			return e !== "" && e != null;
		}), _ = n(() => !!s.label && !s.bare), v = n(() => g.value || !_.value), b = n(() => !!s.suffixIcon || !!u.suffix || !!u.action);
		function x(e) {
			let t = e.target;
			c.value = s.modelModifiers?.number ? Number(t.value) : t.value;
		}
		return t({
			focus: () => m.value?.focus(),
			el: m
		}), (e, t) => (y(), a("div", { class: h([
			"field",
			`field-${s.size}`,
			s.rootClass,
			{
				"field-bare": !_.value,
				"is-floated": v.value,
				"is-invalid": s.invalid,
				"is-disabled": s.disabled,
				"has-suffix": b.value
			}
		]) }, [o("div", p9, [
			o("fieldset", m9, [_.value ? (y(), a("legend", h9, [o("span", null, O(s.label), 1)])) : i("", !0)]),
			_.value ? (y(), a("label", {
				key: 0,
				for: f.value,
				class: "field-label-float"
			}, O(s.label), 9, g9)) : i("", !0),
			s.as === "textarea" ? (y(), a("textarea", p({
				key: 1,
				id: f.value,
				ref_key: "control",
				ref: m
			}, e.$attrs, {
				rows: s.rows ?? 3,
				class: ["field-control", s.controlClass],
				value: c.value,
				placeholder: s.placeholder,
				disabled: s.disabled,
				"aria-invalid": s.invalid || void 0,
				onInput: x
			}), null, 16, _9)) : s.as === "select" ? (y(), a("select", p({
				key: 2,
				id: f.value,
				ref_key: "control",
				ref: m
			}, e.$attrs, {
				class: ["field-control", s.controlClass],
				value: c.value,
				disabled: s.disabled,
				"aria-invalid": s.invalid || void 0,
				onChange: x
			}), [T(e.$slots, "default")], 16, eS)) : (y(), a("input", p({
				key: 3,
				id: f.value,
				ref_key: "control",
				ref: m
			}, e.$attrs, {
				class: ["field-control", s.controlClass],
				type: s.type,
				value: c.value,
				placeholder: s.placeholder,
				disabled: s.disabled,
				"aria-invalid": s.invalid || void 0,
				onInput: x
			}), null, 16, tS)),
			s.suffixIcon || e.$slots.suffix ? (y(), a("div", nS, [T(e.$slots, "suffix", {}, () => [s.suffixIcon ? (y(), r(D(s.suffixIcon), {
				key: 0,
				class: "size-4 shrink-0",
				"aria-hidden": "true"
			})) : i("", !0)])])) : i("", !0),
			T(e.$slots, "action")
		]), s.hint ? (y(), a("p", {
			key: 0,
			class: h(["field-hint", {
				"field-hint-error": s.invalid,
				"field-hint-warning": !s.invalid && s.hintTone === "warning"
			}])
		}, O(s.hint), 3)) : i("", !0)], 2));
	}
}), iS = [
	"title",
	"aria-label",
	"aria-pressed"
], aS = /* @__PURE__ */ u({
	__name: "ThemeToggle",
	props: { modelValue: {} },
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let i = e, o = t, s = n(() => i.modelValue === "dark"), c = n(() => s.value ? "Switch to light theme" : "Switch to dark theme");
		function l() {
			o("update:modelValue", s.value ? "light" : "dark");
		}
		return (e, t) => (y(), a("button", {
			type: "button",
			class: "btn btn-ghost btn-xs theme-toggle px-1.5",
			title: c.value,
			"aria-label": c.value,
			"aria-pressed": s.value,
			onClick: l
		}, [s.value ? (y(), r(k(at), {
			key: 0,
			class: "size-4",
			"aria-hidden": "true"
		})) : (y(), r(k(_e), {
			key: 1,
			class: "size-4",
			"aria-hidden": "true"
		}))], 8, iS));
	}
}), oS = {
	light: "console-light",
	dark: "console"
}, sS = {
	UiAccountMenu: an,
	UiAppBar: un,
	UiAppBarNav: fn,
	UiAppMark: mn,
	UiAppShell: ir,
	UiAttachmentGrid: ic,
	UiAttachmentItem: ms,
	UiBrandLockup: dc,
	UiConfirmAction: nl,
	UiConsolePanel: ul,
	UiCopyButton: fl,
	UiEmptyState: _l,
	UiFileImage: ns,
	UiFilePicker: lh,
	UiFileUpload: t_,
	UiIconButton: r_,
	UiLightbox: o1,
	UiLoadingSkeleton: p1,
	UiLocaleSwitch: e0,
	UiMarkdownContent: s7,
	UiMediaThumb: l7,
	UiPageFooter: p7,
	UiPageHeader: t9,
	UiSideNav: i9,
	UiStatusNotice: l9,
	UiTabBox: f9,
	UiTextField: rS,
	UiThemeToggle: aS,
	UiUserAvatar: mt
}, cS = { install(e) {
	for (let [t, n] of Object.entries(sS)) e.component(t, n);
} };
export { an as AccountMenu, V as ApiError, un as AppBar, fn as AppBarNav, mn as AppMark, ir as AppShell, ic as AttachmentGrid, ms as AttachmentItem, dc as BrandLockup, nl as ConfirmAction, ul as ConsolePanel, fl as CopyButton, hf as DEFAULT_FILE_PICKER_LABELS, ph as DEFAULT_FILE_UPLOAD_LABELS, _l as EmptyState, ns as FileImage, lh as FilePicker, t_ as FileUpload, r_ as IconButton, o1 as Lightbox, p1 as LoadingSkeleton, e0 as LocaleSwitch, s7 as MarkdownContent, l7 as MediaThumb, p7 as PageFooter, t9 as PageHeader, hn as SHELL_COLLAPSED_KEY, i9 as SideNav, l9 as StatusNotice, oS as THEME_NAMES, f9 as TabBox, rS as TextField, aS as ThemeToggle, mt as UserAvatar, iu as camelToSnake, sS as components, ar as configureIsland, du as createApiClient, cd as createDriveClient, cS as default, pd as driveFileExtension, gd as driveFileGroup, sf as driveFileIsPublic, ef as driveFileKind, md as driveFileMime, hd as driveFileSize, tf as formatBytes, U as formatLabel, gr as getAspectRatio, hr as getBlurhash, fu as getDriveApiBase, mr as getFileKind, fr as getFileUrl, or as getIslandConfig, af as isFileSelectable, nf as normalizePickerOptions, of as pickerAcceptAttribute, n7 as renderMarkdown, r7 as renderMarkdownSegments, pr as resolveFileUrl, ru as snakeToCamel, cf as toFileAttachment, ld as uploadDriveFile, mf as useFilePickerBrowser, fh as useFileUploads, _r as useLightbox };

//# sourceMappingURL=index.js.map