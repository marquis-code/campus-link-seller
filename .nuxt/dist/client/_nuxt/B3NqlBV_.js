import { _ as i } from "./BGK4ekO7.js"; import { _ as l, c, a as t, b as a, w as o, L as n, d, u as r, o as p } from "./CQvI0RgE.js"; import { S as x } from "./CKbj3Smq.js"; import { T as u } from "./D1YLcD7a.js"; const m = { class: "min-h-screen bg-dark-900 text-white" }, b = { class: "fixed top-0 w-full z-50 bg-dark-900/70 backdrop-blur-xl border-b border-white/10" }, v = { class: "max-w-screen-xl mx-auto px-6 h-20 flex items-center justify-between" }, f = { class: "w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6" }, g = { class: "flex items-center gap-4" }, h = { class: "pt-40 pb-32 px-6" }, _ = { class: "max-w-5xl mx-auto" }, w = { class: "mb-20 animate-fade-in-up" }, k = { class: "flex items-center gap-4" }, y = { class: "px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-500 transition-colors flex items-center gap-3" }, L = {
  __name: "api", setup(B) {
    return (N, e) => {
      const s = i; return p(), c("div", m, [t("nav", b, [t("div", v, [a(s, { to: "/", class: "flex items-center gap-3 group" }, { default: o(() => [t("div", f, [a(r(x), { class: "text-white w-6 h-6" })]), e[0] || (e[0] = t("div", { class: "flex flex-col" }, [t("span", { class: "text-xl font-bold tracking-tight leading-none text-white" }, "CampusLink"), t("span", { class: "text-sm font-bold text-indigo-400  mt-1 uppercase" }, "Developers")], -1))]), _: 1 }), t("div", g, [a(s, { to: "/login", class: "font-bold text-dark-300 hover:text-white transition-colors text-sm" }, { default: o(() => [...e[1] || (e[1] = [d("Dashboard", -1)])]), _: 1 }), e[2] || (e[2] = t("button", { class: "px-6 py-2.5 bg-white text-dark-900 rounded-2xl font-bold text-sm hover:bg-indigo-50 transition-all" }, "Generate Keys", -1))])])]), t("div", h, [t("div", _, [t("div", w, [e[4] || (e[4] = n('<div class="inline-flex items-center gap-3 px-4 py-2 bg-indigo-500/10 rounded-full border border-indigo-500/20 mb-8" data-v-9e7012ba><span class="flex h-2 w-2 rounded-full bg-indigo-400 animate-pulse" data-v-9e7012ba></span><span class="text-indigo-400 font-bold text-sm  uppercase" data-v-9e7012ba>v2.0 Beta Available</span></div><h1 class="text-5xl md:text-7xl font-bold tracking-tight mb-6" data-v-9e7012ba>Build the future of <br data-v-9e7012ba><span class="text-indigo-400" data-v-9e7012ba>campus commerce.</span></h1><p class="text-xl text-dark-400 font-medium max-w-2xl leading-relaxed mb-10" data-v-9e7012ba> Integrate CampusLink&#39;s powerful backend infrastructure into your custom apps. Manage products, process orders, and handle payouts programmatically. </p>', 3)), t("div", k, [t("button", y, [e[3] || (e[3] = d(" Read Documentation ", -1)), a(r(u), { class: "w-5 h-5" })])])]), e[5] || (e[5] = n(`<div class="bg-[#0D1117] rounded-[32px] border border-white/10 overflow-hidden shadow-2xl animate-fade-in" data-v-9e7012ba><div class="flex items-center px-6 py-4 border-b border-white/10 bg-[#161B22]" data-v-9e7012ba><div class="flex gap-2 mr-6" data-v-9e7012ba><div class="w-3 h-3 rounded-full bg-red-500" data-v-9e7012ba></div><div class="w-3 h-3 rounded-full bg-yellow-500" data-v-9e7012ba></div><div class="w-3 h-3 rounded-full bg-green-500" data-v-9e7012ba></div></div><span class="text-xs font-mono text-dark-400" data-v-9e7012ba>fetch-products.js</span></div><div class="p-8 overflow-x-auto text-sm font-mono leading-relaxed text-emerald-400" data-v-9e7012ba><pre data-v-9e7012ba><code data-v-9e7012ba>import { CampusLink } from &#39;@campuslink/node&#39;;

const client = new CampusLink(&#39;sk_live_...&#39;);

async function getProducts() {
  try {
    const products = await client.products.list({
      campus: &#39;UNILAG&#39;,
      limit: 10,
      active: true
    });
    
    console.log(\`Found \${products.total} active products.\`);
    return products.data;
  } catch (error) {
    console.error(&#39;API Error:&#39;, error.message);
  }
}</code></pre></div></div>`, 1))])])])
    }
  }
}, j = l(L, [["__scopeId", "data-v-9e7012ba"]]); export { j as default };
