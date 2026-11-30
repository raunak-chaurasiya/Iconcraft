import e, { forwardRef as t } from "react";
import * as n from "lucide-react";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
export * from "lucide-react";
// src/lib/createIcon.tsx
function a(n, r) {
	let a = t(({ color: t = "currentColor", size: a = 24, strokeWidth: o = 2, strokeLinecap: s = "round", strokeLinejoin: c = "round", className: l = "", children: u, ...d }, f) => /* @__PURE__ */ i("svg", {
		ref: f,
		xmlns: "http://www.w3.org/2000/svg",
		width: a,
		height: a,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: t,
		strokeWidth: o,
		strokeLinecap: s,
		strokeLinejoin: c,
		className: `iconcraft-icon iconcraft-${n.toLowerCase()} ${l}`,
		...d,
		children: [r.map(([t, n], r) => e.createElement(t, {
			key: r,
			...n
		})), u]
	}));
	return a.displayName = n, a;
}
// src/lib/index.tsx
var o = t(({ name: e, size: t = 24, strokeWidth: i = 2, color: a = "currentColor", ...o }, s) => {
	let c = n[e] || n.HelpCircle;
	return /* @__PURE__ */ r(c, {
		ref: s,
		size: t,
		strokeWidth: i,
		color: a,
		...o
	});
});
o.displayName = "Icon";
export { o as Icon, a as createIcon };
