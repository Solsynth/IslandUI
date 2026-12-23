import { Fragment as e, TransitionGroup as t, computed as n, createBlock as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createStaticVNode as s, createTextVNode as c, createVNode as l, defineComponent as u, mergeModels as d, mergeProps as f, nextTick as p, normalizeClass as m, normalizeStyle as h, onBeforeUnmount as g, onMounted as _, openBlock as v, ref as y, renderList as b, renderSlot as x, resolveComponent as S, resolveDynamicComponent as C, toDisplayString as w, unref as T, useAttrs as ee, useId as te, useModel as ne, useSlots as E, watch as D, withCtx as O, withModifiers as k } from "vue";
import { Checkmark16 as re, Close16 as ie, Copy16 as ae, Plug16 as oe, User16 as se, WarningAlt16 as ce } from "@carbon/icons-vue";
// src/components/AppMark.vue?vue&type=script&setup=true&lang.ts
var le = ["src"], A = /* @__PURE__ */ u({
	__name: "AppMark",
	props: {
		src: { default: null },
		name: { default: "" },
		size: { default: 44 },
		shape: { default: "chip" }
	},
	setup(e) {
		let t = e, i = y(null), o = n(() => t.src && i.value !== t.src ? t.src : ""), s = n(() => {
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
		return (n, u) => o.value ? (v(), a("img", {
			key: 0,
			src: o.value,
			alt: "",
			style: h(c.value),
			class: m(["shrink-0 object-cover", l.value]),
			onError: u[0] ||= (t) => i.value = e.src ?? null
		}, null, 46, le)) : (v(), a("span", {
			key: 1,
			style: h(c.value),
			class: m(["flex shrink-0 items-center justify-center bg-base-300/60 select-none", [l.value, s.value ? "text-base-content" : "text-faint"]]),
			"aria-hidden": "true"
		}, [s.value ? (v(), a("span", {
			key: 0,
			class: "font-sans font-semibold",
			style: h({ fontSize: `${Math.round(t.size * .36)}px` })
		}, w(s.value), 5)) : (v(), r(T(oe), { key: 1 }))], 6));
	}
}), ue = ["aria-label"], de = { class: "modal-box sheet max-w-sm overflow-hidden p-0" }, et = { class: "px-6 py-5" }, j = { class: "flex items-center gap-2 text-sm font-semibold text-base-content" }, M = { class: "voice mt-2" }, N = { class: "flex items-center justify-end gap-2 bg-base-200/50 px-5 py-3" }, P = ["disabled"], F = ["disabled"], I = /* @__PURE__ */ u({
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
		let n = e, s = t, l = y(null);
		_(() => {
			let e = l.value;
			e && (typeof e.showModal == "function" ? e.open || e.showModal() : e.setAttribute("open", ""));
		}), g(() => {
			let e = l.value;
			e && e.open && typeof e.close == "function" && e.close();
		});
		function u() {
			n.busy || s("cancel");
		}
		return (t, n) => (v(), a("dialog", {
			ref_key: "dialog",
			ref: l,
			class: "modal modal-open",
			"aria-modal": "true",
			"aria-label": e.title,
			onCancel: k(u, ["prevent"]),
			onClick: k(u, ["self"])
		}, [o("div", de, [o("div", et, [o("h2", j, [e.tone === "error" ? (v(), r(T(ce), {
			key: 0,
			class: "shrink-0 text-error",
			"aria-hidden": "true"
		})) : i("", !0), c(" " + w(e.title), 1)]), o("p", M, w(e.body), 1)]), o("footer", N, [o("button", {
			type: "button",
			class: "btn btn-quiet btn-xs",
			disabled: e.busy,
			onClick: n[0] ||= (e) => s("cancel")
		}, w(e.cancelLabel), 9, P), o("button", {
			type: "button",
			class: m(["btn btn-xs", e.tone === "error" ? "btn-error" : "btn-primary"]),
			disabled: e.busy,
			onClick: n[1] ||= (e) => s("confirm")
		}, w(e.busy ? e.workingLabel : e.action), 11, F)])])], 40, ue));
	}
}), L = {
	key: 0,
	class: "flex flex-wrap items-start justify-between gap-x-3 gap-y-1 px-6 pb-1.5 pt-5"
}, R = { class: "flex min-w-0 flex-1 items-start gap-3" }, z = { class: "min-w-0 flex-1" }, B = {
	key: 0,
	class: "text-2xs font-semibold uppercase tracking-[0.16em] text-dim"
}, V = {
	key: 1,
	class: "mt-1 text-2xs leading-relaxed text-faint"
}, tt = {
	key: 0,
	class: "shrink-0 text-2xs tabular-nums text-faint"
}, nt = {
	key: 1,
	class: "px-6 pb-4 pt-1"
}, H = /* @__PURE__ */ u({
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
		let t = E();
		return (n, s) => (v(), a("section", { class: m(["overflow-hidden rounded-card", e.tone === "danger" ? "bg-error/8" : "bg-base-200/50"]) }, [
			e.title || e.description || e.note || T(t).header ? (v(), a("header", L, [
				o("div", R, [e.icon ? (v(), a("span", {
					key: 0,
					class: m(["icon-tile", e.tone === "danger" ? "icon-tile-error" : "icon-tile-primary"])
				}, [(v(), r(C(e.icon), { "aria-hidden": "true" }))], 2)) : i("", !0), o("div", z, [e.title ? (v(), a("h2", B, w(e.title), 1)) : i("", !0), e.description ? (v(), a("p", V, w(e.description), 1)) : i("", !0)])]),
				e.note ? (v(), a("span", tt, w(e.note), 1)) : i("", !0),
				x(n.$slots, "header")
			])) : i("", !0),
			o("div", { class: m(e.flush ? e.title || e.description || e.note || T(t).header ? "pb-4" : "" : "px-6 py-5") }, [x(n.$slots, "default")], 2),
			T(t).footer ? (v(), a("footer", nt, [x(n.$slots, "footer")])) : i("", !0)
		], 2));
	}
}), rt = ["title", "aria-label"], U = /* @__PURE__ */ u({
	__name: "CopyButton",
	props: {
		value: {},
		label: {},
		copiedLabel: { default: "Copied" },
		resetAfter: { default: 2e3 }
	},
	emits: ["copied"],
	setup(e, { emit: t }) {
		let i = e, o = t, s = y(!1), c, l = n(() => s.value ? i.copiedLabel : i.label);
		async function u() {
			try {
				await navigator.clipboard.writeText(i.value), s.value = !0, o("copied", i.value), clearTimeout(c), c = window.setTimeout(() => {
					s.value = !1;
				}, i.resetAfter);
			} catch {
				s.value = !1;
			}
		}
		return g(() => clearTimeout(c)), (e, t) => (v(), a("button", {
			type: "button",
			class: "chip justify-center",
			title: l.value,
			"aria-label": l.value,
			onClick: u
		}, [s.value ? (v(), r(T(re), {
			key: 0,
			"aria-hidden": "true"
		})) : (v(), r(T(ae), {
			key: 1,
			"aria-hidden": "true"
		}))], 8, rt));
	}
}), it = { class: "flex flex-col items-center gap-2.5 px-5 py-7 text-center" }, at = {
	key: 0,
	class: "grid size-10 place-items-center rounded-card bg-base-300/60 text-faint"
}, ot = {
	key: 0,
	class: "mx-auto mt-1 max-w-sm text-[13px] leading-relaxed text-dim"
}, st = {
	key: 1,
	class: "mt-1"
}, W = /* @__PURE__ */ u({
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
		return (t, n) => (v(), a("div", it, [
			e.icon ? (v(), a("span", at, [(v(), r(C(e.icon), { "aria-hidden": "true" }))])) : i("", !0),
			o("div", null, [o("p", { class: m(e.body ? "text-2xs text-faint" : "text-[13px] font-semibold leading-snug text-dim") }, w(e.title), 3), e.body ? (v(), a("p", ot, w(e.body), 1)) : i("", !0)]),
			t.$slots.default ? (v(), a("div", st, [x(t.$slots, "default")])) : i("", !0)
		]));
	}
}), ct = [
	"title",
	"aria-label",
	"disabled"
], G = /* @__PURE__ */ u({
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
		return (t, r) => (v(), a("button", {
			type: "button",
			class: m(["btn btn-quiet px-1", [e.size === "xs" ? "btn-xs" : "btn-sm", e.tone === "danger" ? "hover:text-error" : ""]]),
			title: e.label,
			"aria-label": e.label,
			disabled: e.disabled,
			onClick: r[0] ||= (e) => n("click", e)
		}, [x(t.$slots, "default")], 10, ct));
	}
}), lt = { class: "w-full" }, ut = {
	key: 0,
	class: "flex flex-col gap-3"
}, dt = { class: "min-w-0 flex-1 space-y-2.5" }, en = {
	key: 1,
	class: "flex flex-col gap-1.5"
}, tn = {
	key: 0,
	class: "flex gap-4 pb-2 px-3"
}, nn = { class: "flex flex-col gap-1.5" }, K = /* @__PURE__ */ u({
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
		return (n, r) => (v(), a("div", { class: m(t.compact ? "flex min-h-32 items-center" : "") }, [o("div", lt, [t.variant === "feed" ? (v(), a("div", ut, [(v(!0), a(e, null, b(t.rows, (e) => (v(), a("div", {
			key: `feed-${e}`,
			class: m(["flex gap-3 px-4 py-4 sm:px-5", t.rules ? "rounded-card bg-raised" : ""])
		}, [r[2] ||= o("span", {
			class: "skeleton size-9 shrink-0 rounded-full",
			"aria-hidden": "true"
		}, null, -1), o("div", dt, [
			r[0] ||= o("div", { class: "flex items-center gap-2" }, [o("span", {
				class: "skeleton h-2.5 w-28",
				"aria-hidden": "true"
			}), o("span", {
				class: "skeleton h-2.5 w-16",
				"aria-hidden": "true"
			})], -1),
			o("span", {
				class: "skeleton h-2",
				style: h({ width: `${68 + e * 7 % 27}%` }),
				"aria-hidden": "true"
			}, null, 4),
			r[1] ||= o("span", {
				class: "skeleton h-2 w-1/2",
				"aria-hidden": "true"
			}, null, -1)
		])], 2))), 128))])) : t.variant === "rows" ? (v(), a("div", en, [(v(!0), a(e, null, b(t.rows, (e) => (v(), a("div", {
			key: `row-${e}`,
			class: m(["space-y-2 px-2 py-3", t.rules ? "rounded-chip bg-raised" : ""])
		}, [...r[3] ||= [s("<div class=\"flex items-center gap-2\"><span class=\"skeleton h-3 w-32\" aria-hidden=\"true\"></span><span class=\"skeleton h-4 w-14\" aria-hidden=\"true\"></span></div><span class=\"skeleton h-2 w-full max-w-md\" aria-hidden=\"true\"></span><span class=\"skeleton h-2 w-24\" aria-hidden=\"true\"></span>", 3)]], 2))), 128))])) : (v(), a(e, { key: 2 }, [t.header ? (v(), a("div", tn, [(v(!0), a(e, null, b(t.columns, (e, t) => (v(), a("span", {
			key: `head-${t}`,
			class: "skeleton h-2",
			style: h({ width: l(e) }),
			"aria-hidden": "true"
		}, null, 4))), 128))])) : i("", !0), o("div", nn, [(v(!0), a(e, null, b(t.rows, (n) => (v(), a("div", {
			key: n,
			class: m(["flex items-center gap-4 px-3 py-3", t.rules ? "rounded-chip bg-raised" : ""])
		}, [(v(!0), a(e, null, b(t.columns, (e, r) => (v(), a("span", {
			key: `${n}-${r}`,
			class: m(["skeleton", t.height]),
			style: h({ width: l(e) }),
			"aria-hidden": "true"
		}, null, 6))), 128))], 2))), 128))])], 64))])], 2));
	}
}), rn = { class: "mb-7 flex flex-wrap items-end justify-between gap-4" }, an = { class: "min-w-0" }, on = { class: "title text-xl text-base-content sm:text-2xl" }, sn = {
	key: 0,
	class: "voice mt-2.5 max-w-2xl"
}, cn = {
	key: 0,
	class: "flex flex-wrap items-center gap-2"
}, q = /* @__PURE__ */ u({
	__name: "PageHeader",
	props: {
		title: {},
		description: {}
	},
	setup(e) {
		return (t, n) => (v(), a("header", rn, [o("div", an, [
			o("h1", on, w(e.title), 1),
			e.description ? (v(), a("p", sn, w(e.description), 1)) : i("", !0),
			x(t.$slots, "meta")
		]), t.$slots.actions ? (v(), a("div", cn, [x(t.$slots, "actions")])) : i("", !0)]));
	}
}), ln = { class: "pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[1100] flex justify-center px-4" }, un = ["role"], dn = { class: "min-w-0 flex-1 text-xs leading-relaxed text-base-content" }, er = [
	"aria-label",
	"title",
	"onClick"
], J = /* @__PURE__ */ u({
	__name: "StatusNotice",
	props: {
		items: {},
		dismissLabel: { default: "Dismiss" }
	},
	emits: ["dismiss"],
	setup(n, { emit: r }) {
		let i = r;
		return (r, s) => (v(), a("div", ln, [l(t, {
			tag: "div",
			class: "flex w-full max-w-[min(28rem,calc(100vw-2rem))] flex-col gap-2",
			"enter-active-class": "transition duration-200 ease-out",
			"enter-from-class": "translate-y-2 opacity-0",
			"leave-active-class": "transition duration-150 ease-in",
			"leave-to-class": "translate-y-1 opacity-0"
		}, {
			default: O(() => [(v(!0), a(e, null, b(n.items, (e) => (v(), a("div", {
				key: e.id,
				class: "pointer-events-auto flex items-start gap-2.5 rounded-card bg-base-200 px-4 py-3 shadow-[0_18px_44px_-20px_rgb(0_0_0/0.5)]",
				role: e.tone === "error" ? "alert" : "status"
			}, [
				o("span", { class: m(["mt-0.5 shrink-0 text-2xs font-semibold tracking-[0.12em]", e.tone === "error" ? "text-error" : "text-success"]) }, w(e.tone === "error" ? "ERROR" : "OK"), 3),
				o("p", dn, w(e.message), 1),
				o("button", {
					type: "button",
					class: "-mr-1.5 -mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-faint transition-colors hover:bg-base-300/70 hover:text-base-content",
					"aria-label": n.dismissLabel,
					title: n.dismissLabel,
					onClick: (t) => i("dismiss", e.id)
				}, [l(T(ie), {
					class: "size-3",
					"aria-hidden": "true"
				})], 8, er)
			], 8, un))), 128))]),
			_: 1
		})]));
	}
}), tr = ["aria-label"], nr = ["aria-pressed", "onClick"], Y = /* @__PURE__ */ u({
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
		let o = t, s = S("RouterLink"), l = n(() => o.linkComponent ?? s), u = i, d = y(null), f = (e) => e ? "bg-raised font-semibold text-base-content shadow-[0_1px_2px_rgb(0_0_0_/_0.06)]" : "font-medium text-faint hover:text-base-content";
		function h() {
			let e = d.value;
			if (!e) return;
			let t = e.querySelector("[aria-current=\"page\"], [aria-pressed=\"true\"]");
			if (!t) return;
			let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
			r.left < n.left ? e.scrollLeft -= n.left - r.left : r.right > n.right && (e.scrollLeft += r.right - n.right);
		}
		let x = null;
		return _(() => {
			h(), d.value && typeof ResizeObserver < "u" && (x = new ResizeObserver(h), x.observe(d.value));
		}), D(() => o.active, () => p(h)), g(() => x?.disconnect()), (n, i) => (v(), a("nav", {
			ref_key: "root",
			ref: d,
			class: m(["flex w-fit max-w-full gap-0.5 overflow-x-auto rounded-card bg-base-200/60 p-1 scrollbar-none", t.flush ? "" : "mb-6"]),
			"aria-label": t.label
		}, [(v(!0), a(e, null, b(t.tabs, (n) => (v(), a(e, { key: n.key }, [n.to ? (v(), r(C(l.value), {
			key: 0,
			to: n.to,
			class: m(["whitespace-nowrap rounded-control px-3.5 py-1.5 text-2xs tracking-[0.02em] transition-colors", f(t.active === n.key)]),
			"aria-current": t.active === n.key ? "page" : void 0
		}, {
			default: O(() => [c(w(n.label), 1)]),
			_: 2
		}, 1032, [
			"to",
			"class",
			"aria-current"
		])) : (v(), a("button", {
			key: 1,
			type: "button",
			class: m(["whitespace-nowrap rounded-control px-3.5 py-1.5 text-2xs tracking-[0.02em] transition-colors", f(t.active === n.key)]),
			"aria-pressed": t.active === n.key,
			onClick: (e) => u("select", n.key)
		}, w(n.label), 11, nr))], 64))), 128))], 10, tr));
	}
}), rr = { class: "field-box" }, ir = {
	"aria-hidden": "true",
	class: "field-outline"
}, ar = {
	key: 0,
	class: "field-legend"
}, X = ["for"], or = [
	"id",
	"rows",
	"value",
	"placeholder",
	"disabled",
	"aria-invalid"
], sr = [
	"id",
	"value",
	"disabled",
	"aria-invalid"
], cr = [
	"id",
	"type",
	"value",
	"placeholder",
	"disabled",
	"aria-invalid"
], lr = {
	key: 4,
	class: "field-suffix"
}, Z = /* @__PURE__ */ u({
	inheritAttrs: !1,
	__name: "TextField",
	props: /*@__PURE__*/ d({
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
		let s = e, c = ne(e, "modelValue"), l = ee(), u = E(), d = te(), p = n(() => typeof l.id == "string" && l.id !== "" ? l.id : d), h = y(null), g = n(() => {
			if (s.as === "select" || s.as === "textarea") return !0;
			let e = c.value;
			return e !== "" && e != null;
		}), _ = n(() => !!s.label && !s.bare), b = n(() => g.value || !_.value), S = n(() => !!s.suffixIcon || !!u.suffix || !!u.action);
		function T(e) {
			let t = e.target;
			c.value = s.modelModifiers?.number ? Number(t.value) : t.value;
		}
		return t({
			focus: () => h.value?.focus(),
			el: h
		}), (e, t) => (v(), a("div", { class: m([
			"field",
			`field-${s.size}`,
			s.rootClass,
			{
				"field-bare": !_.value,
				"is-floated": b.value,
				"is-invalid": s.invalid,
				"is-disabled": s.disabled,
				"has-suffix": S.value
			}
		]) }, [o("div", rr, [
			o("fieldset", ir, [_.value ? (v(), a("legend", ar, [o("span", null, w(s.label), 1)])) : i("", !0)]),
			_.value ? (v(), a("label", {
				key: 0,
				for: p.value,
				class: "field-label-float"
			}, w(s.label), 9, X)) : i("", !0),
			s.as === "textarea" ? (v(), a("textarea", f({
				key: 1,
				id: p.value,
				ref_key: "control",
				ref: h
			}, e.$attrs, {
				rows: s.rows ?? 3,
				class: ["field-control", s.controlClass],
				value: c.value,
				placeholder: s.placeholder,
				disabled: s.disabled,
				"aria-invalid": s.invalid || void 0,
				onInput: T
			}), null, 16, or)) : s.as === "select" ? (v(), a("select", f({
				key: 2,
				id: p.value,
				ref_key: "control",
				ref: h
			}, e.$attrs, {
				class: ["field-control", s.controlClass],
				value: c.value,
				disabled: s.disabled,
				"aria-invalid": s.invalid || void 0,
				onChange: T
			}), [x(e.$slots, "default")], 16, sr)) : (v(), a("input", f({
				key: 3,
				id: p.value,
				ref_key: "control",
				ref: h
			}, e.$attrs, {
				class: ["field-control", s.controlClass],
				type: s.type,
				value: c.value,
				placeholder: s.placeholder,
				disabled: s.disabled,
				"aria-invalid": s.invalid || void 0,
				onInput: T
			}), null, 16, cr)),
			s.suffixIcon || e.$slots.suffix ? (v(), a("div", lr, [x(e.$slots, "suffix", {}, () => [s.suffixIcon ? (v(), r(C(s.suffixIcon), {
				key: 0,
				class: "size-4 shrink-0",
				"aria-hidden": "true"
			})) : i("", !0)])])) : i("", !0),
			x(e.$slots, "action")
		]), s.hint ? (v(), a("p", {
			key: 0,
			class: m(["field-hint", {
				"field-hint-error": s.invalid,
				"field-hint-warning": !s.invalid && s.hintTone === "warning"
			}])
		}, w(s.hint), 3)) : i("", !0)], 2));
	}
}), ur = ["src", "alt"], dr = {
	key: 1,
	class: "font-semibold",
	"aria-hidden": "true"
}, Q = /* @__PURE__ */ u({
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
		let t = e, i = y(null), o = n(() => !!t.src && i.value !== t.src), s = n(() => ({
			xs: "size-5 text-[9px]",
			sm: "size-7 text-[10px]",
			md: "size-9 text-xs",
			lg: "size-12 text-sm"
		})[t.size]), c = n(() => (t.name ?? "").trim().split(/\s+/).filter(Boolean).slice(0, 2).map((e) => e[0].toUpperCase()).join(""));
		return (t, n) => (v(), a("span", { class: m(["grid shrink-0 place-items-center overflow-hidden bg-base-300/50 select-none", [
			s.value,
			e.square ? "rounded-mark" : "rounded-full",
			o.value ? "" : "text-dim"
		]]) }, [o.value ? (v(), a("img", {
			key: 0,
			src: e.src,
			alt: e.name ?? "",
			class: "h-full w-full object-cover",
			loading: "lazy",
			decoding: "async",
			onError: n[0] ||= (t) => i.value = e.src ?? null
		}, null, 40, ur)) : c.value ? (v(), a("span", dr, w(c.value), 1)) : (v(), r(T(se), {
			key: 2,
			"aria-hidden": "true"
		}))], 2));
	}
}), ei = {
	light: "console-light",
	dark: "console"
}, $ = {
	UiAppMark: A,
	UiConfirmAction: I,
	UiConsolePanel: H,
	UiCopyButton: U,
	UiEmptyState: W,
	UiIconButton: G,
	UiLoadingSkeleton: K,
	UiPageHeader: q,
	UiStatusNotice: J,
	UiTabBox: Y,
	UiTextField: Z,
	UiUserAvatar: Q
}, ti = { install(e) {
	for (let [t, n] of Object.entries($)) e.component(t, n);
} };
export { A as AppMark, I as ConfirmAction, H as ConsolePanel, U as CopyButton, W as EmptyState, G as IconButton, K as LoadingSkeleton, q as PageHeader, J as StatusNotice, ei as THEME_NAMES, Y as TabBox, Z as TextField, Q as UserAvatar, $ as components, ti as default };

//# sourceMappingURL=index.js.map