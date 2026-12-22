/* =====================================================================
   CEMENTUM website: script.js
   Edit the three blocks marked STEP 1, 2 and 3. Nothing below them needs
   changing for normal updates.

   ADDING PHOTOS   Create a folder called "images" next to index.html, upload
                   the photo there, then write its path, e.g. "images/door-01.jpg".
                   Until a photo is added, a labelled illustration from images/art is shown.
   ADDING PDFs     Create a folder called "catalogues", upload the PDF, then
                   write its path in CONFIG.files.
   ===================================================================== */

/* ---------- STEP 1: COMPANY DETAILS ---------- */
const CONFIG = {
  companyName: "CEMENTUM",
siteUrl: "https://cementumeco.com/",
  logo: "",                              // e.g. "images/cementum-logo.png". Empty = text wordmark
  phone: "+91 91874 57190",              // CHECK before launch
  whatsapp: "919187457190",              // CHECK: country code + number, digits only
  email: "cementumeco@gmail.com",        // CHECK before launch
  officeAddress: "",
  factoryAddress: "",
  youtube: "https://www.youtube.com/@CEMENTUMECO", instagram: "https://www.instagram.com/cementumeco/", facebook: "https://www.facebook.com/profile.php?id=61597084996285",

  // Where enquiry forms are delivered (Formspree, your own PHP page, etc.).
  // Empty = visitors send the enquiry themselves by WhatsApp or email.
  formEndpoint: "",
  googleAnalyticsId: "",                 // e.g. "G-XXXXXXX"

  // true = show "to be added" markers while you build. Set to false at launch.
  showPlaceholders: false,

  // PDF files. Empty = the button becomes "Request by enquiry".
  files: {
    doors: "", walls: "", uv: "", specifications: "", installation: "",
    doorConstruction: "", cad: "", bim: "", panelDimensions: "", finishes: "",
    maintenance: "", boq: "", testReports: "", certifications: ""
  },

  // Optional site photos. Empty = illustration.
  photos: {
    heroDoors: "", heroWalls: "", heroUv: "",
    cardDoors: "", cardWalls: "", cardUv: "",
    // manufacturing steps, in order
    making1: "", making2: "", making3: "", making4: "",
    making5: "", making6: "", making7: "", making8: ""
  },

  // YouTube videos: { title: "Door CNC engraving", youtubeId: "xxxxxxxxxxx" }
  videos: []
};

/* ---------- STEP 2: PRODUCTS ----------
   One line per design. To add a design, copy a line and change it.
   code        your model number (must be unique)
   photo       full product photo          closeup  engraving or texture close-up
   room        photo in an interior        video    YouTube ID
   pattern     the stand-in illustration, used only until "photo" is filled
   The codes, names and patterns here are STAND-INS. Replace with your own. */
const PRODUCTS = [
  { cat:"doors", code:"DR-01", name:"Nested Frame",     collection:"Contemporary geometric", pattern:"d_frames",  photo:"", closeup:"", room:"", video:"" },
  { cat:"doors", code:"DR-02", name:"Concentric Arch",  collection:"Heritage arch",          pattern:"d_arches",  photo:"", closeup:"", room:"", video:"" },
  { cat:"doors", code:"DR-03", name:"Climbing Leaf",    collection:"Botanical",              pattern:"d_leaf",    photo:"", closeup:"", room:"", video:"" },
  { cat:"doors", code:"DR-04", name:"Two Lines",        collection:"Minimalist",             pattern:"d_minimal", photo:"", closeup:"", room:"", video:"" },
  { cat:"doors", code:"DR-05", name:"Sunrise",          collection:"Art Deco-inspired",      pattern:"d_deco",    photo:"", closeup:"", room:"", video:"" },
  { cat:"doors", code:"DR-06", name:"Crossed Reeds",    collection:"Modern linear",          pattern:"d_linear",  photo:"", closeup:"", room:"", video:"" },
  { cat:"doors", code:"DR-07", name:"Long Diamond",     collection:"Contemporary geometric", pattern:"d_diamond", photo:"", closeup:"", room:"", video:"" },
  { cat:"doors", code:"DR-08", name:"Chevron",          collection:"Modern linear",          pattern:"d_chevron", photo:"", closeup:"", room:"", video:"" },
  { cat:"doors", code:"DR-09", name:"Petal Grid",       collection:"Luxury architectural",   pattern:"d_petal",   photo:"", closeup:"", room:"", video:"" },
  { cat:"doors", code:"DR-10", name:"Fluted Arch",      collection:"Heritage arch",          pattern:"d_flutearch",photo:"",closeup:"", room:"", video:"" },
  { cat:"doors", code:"DR-11", name:"Falling Water",    collection:"Luxury architectural",   pattern:"d_wave",    photo:"", closeup:"", room:"", video:"" },
  { cat:"doors", code:"DR-12", name:"Offset Planes",    collection:"Minimalist",             pattern:"d_offset",  photo:"", closeup:"", room:"", video:"" },

  { cat:"walls", code:"WL-01", name:"Fine Flute",       collection:"Linear",                 pattern:"w_flute",   photo:"", closeup:"", room:"", video:"" },
  { cat:"walls", code:"WL-02", name:"Diamond Lattice",  collection:"Geometric",              pattern:"w_diamond", photo:"", closeup:"", room:"", video:"" },
  { cat:"walls", code:"WL-03", name:"Honeycomb",        collection:"Hexagonal",              pattern:"w_hex",     photo:"", closeup:"", room:"", video:"" },
  { cat:"walls", code:"WL-04", name:"Long Wave",        collection:"Abstract",               pattern:"w_wave",    photo:"", closeup:"", room:"", video:"" },
  { cat:"walls", code:"WL-05", name:"Stacked Cube",     collection:"Geometric",              pattern:"w_cube",    photo:"", closeup:"", room:"", video:"" },
  { cat:"walls", code:"WL-06", name:"Quiet Grid",       collection:"Minimalist",             pattern:"w_grid",    photo:"", closeup:"", room:"", video:"" },
  { cat:"walls", code:"WL-07", name:"Leaf Row",         collection:"Botanical",              pattern:"w_leaf",    photo:"", closeup:"", room:"", video:"" },
  { cat:"walls", code:"WL-08", name:"Scallop",          collection:"Architectural texture",  pattern:"w_scallop", photo:"", closeup:"", room:"", video:"" },

  { cat:"uv", code:"UV-01", name:"White Vein",          collection:"Natural marble",         pattern:"u_marble",  photo:"", closeup:"", room:"", video:"" },
  { cat:"uv", code:"UV-02", name:"Forest Vein",         collection:"Natural marble",         pattern:"u_green",   photo:"", closeup:"", room:"", video:"" },
  { cat:"uv", code:"UV-03", name:"Grey Speckle",        collection:"Granite-inspired",       pattern:"u_granite", photo:"", closeup:"", room:"", video:"" },
  { cat:"uv", code:"UV-04", name:"Riverbed",            collection:"Natural stone",          pattern:"u_stone",   photo:"", closeup:"", room:"", video:"" },
  { cat:"uv", code:"UV-05", name:"Book-matched Walnut", collection:"Wood grain",             pattern:"u_walnut",  photo:"", closeup:"", room:"", video:"" },
  { cat:"uv", code:"UV-06", name:"Pale Oak",            collection:"Wood grain",             pattern:"u_oak",     photo:"", closeup:"", room:"", video:"" },
  { cat:"uv", code:"UV-07", name:"Sand Band",           collection:"Travertine-inspired",    pattern:"u_travertine",photo:"",closeup:"",room:"", video:"" },
  { cat:"uv", code:"UV-08", name:"Cast Grey",           collection:"Concrete textures",      pattern:"u_concrete",photo:"", closeup:"", room:"", video:"" },
  { cat:"uv", code:"UV-09", name:"Courtyard Chip",      collection:"Terrazzo",               pattern:"u_terrazzo",photo:"", closeup:"", room:"", video:"" },
  { cat:"uv", code:"UV-10", name:"Colour Field",        collection:"Abstract art",           pattern:"u_abstract",photo:"", closeup:"", room:"", video:"" },
  { cat:"uv", code:"UV-11", name:"Understorey",         collection:"Botanical prints",       pattern:"u_botanic", photo:"", closeup:"", room:"", video:"" },
  { cat:"uv", code:"UV-12", name:"Gilded Arc",          collection:"Contemporary luxury",    pattern:"u_arcs",    photo:"", closeup:"", room:"", video:"" }
];

/* ---------- STEP 3: SPECIFICATIONS SHARED BY EACH CATEGORY ---------- */
const CATS = {
  doors: {
    label:"CEMENTUM Doors", short:"Doors", unit:"door", route:"doors",
    intro:"A cement fibre centre panel, CNC-engraved and set in a natural mahogany frame.",
    finishes:["Natural cement with natural wood","Protective finish (to be confirmed)"],
    specs:[["Standard size","84 × 36 inches"],["Centre panel","12 mm cement fibre"],["Frame","Natural mahogany"],
      ["Frame width","5 inches on all four sides"],["Frame thickness","30 mm"],["Engraving tool","6 mm diameter"],
      ["Engraving depth","3 mm"],["Surface","Natural cement appearance"],["Customisation","Subject to manufacturing feasibility"]],
    rooms:["entrance"]
  },
  walls: {
    label:"CEMENTUM Walls", short:"Walls", unit:"panel", route:"walls",
    intro:"A cement fibre wall panel with a CNC-engraved design that repeats from panel to panel.",
    finishes:["Natural cement texture","Custom finish (to be confirmed)"],
    specs:[["Standard format","96 × 24 inches, for applicable models"],["Substrate","Cement fibre board"],
      ["Engraving tool","6 mm, for applicable collections"],["Engraving depth","3 mm, for applicable collections"],
      ["Layout","Modular and repeatable"],["Installation","Concealed options where suitable"],["Custom sizes","Subject to confirmation"]],
    rooms:["living","bedroom","office","reception"]
  },
  uv: {
    label:"CEMENTUM UV Prints", short:"UV Prints", unit:"panel", route:"uv-prints",
    intro:"A high-resolution design printed with UV technology on a cement fibre-based panel.",
    finishes:["As printed","Custom finish (to be confirmed)"],
    specs:[["Substrate","Cement fibre-based panel"],["Surface","High-resolution UV digital print"],
      ["Panel size","Confirmed with your quotation"],["Thickness","Confirmed with your quotation"],
      ["Finish and installation","According to product specification"],["Custom artwork","Available on enquiry"]],
    rooms:["living","bedroom","office","reception"]
  }
};

/* =====================================================================
   Everything below runs the site.
   ===================================================================== */
const ROOMS = { entrance:"Entrance", living:"Living room", bedroom:"Bedroom", office:"Office", reception:"Commercial reception" };
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const find = code => PRODUCTS.find(p => p.code === code);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------------------
   PICTURES
   Illustrations are ready-made files in images/art. Only the home page
   "move the light" panel is drawn live, and only while someone uses it.
   --------------------------------------------------------------------- */
const Light = (() => {
  const COMMON = `precision highp float;
  uniform vec2 uRes; uniform vec4 uWin; uniform vec3 uL; uniform float uFall; 
  float hash(vec2 p){ p=fract(p*vec2(.1031,.1030)+.07); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.31+p.y*3.17); }
  float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
  float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return s; }
  float rep(float x,float s){ return abs(mod(x+s*.5,s)-s*.5); }
  vec3 cement(vec2 p){ float m=fbm(p*.11),f=fbm(p*1.3); vec3 c=mix(vec3(.4,.405,.385),vec3(.52,.522,.49),m*.75+f*.3); c*=.95+.1*noise(p*14.); return mix(c,c*.6,smoothstep(.84,.9,noise(p*4.1))*.7); }
  `;
  const WALL = `float gd(vec2 p){ vec2 q=vec2(p.x,p.y*.6); return min(min(rep(q.x+q.y,12.),rep(q.x-q.y,12.)),min(rep(q.x+q.y-2.,12.),rep(q.x-q.y-2.,12.)))*.82; } float GD(vec2 p){ return 1.-.34*smoothstep(.17,.07,gd(p)); }
      float H(vec2 p,float w){ float j=min(rep(p.x,24.),rep(p.y,96.)); return -.118*clamp((.118-gd(p))/max(w,.012)+.5,0.,1.)-.1*clamp((.03-j)/w+.5,0.,1.); }
      vec3 col(vec2 p){ return cement(p+floor(p.x/24.)*37.)*GD(p); }`;
  const SHADE = `
  vec3 nrm(vec2 p,float w){ float e=max(w,.03); float h=H(p,w); return normalize(vec3(-(H(p+vec2(e,0),w)-H(p-vec2(e,0),w))*.5/e,-(H(p+vec2(0,e),w)-H(p-vec2(0,e),w))*.5/e,1.)); }
  float gsh(vec2 p,vec3 l,float w){ float h=H(p,w),s=1.; vec2 d=l.xy/max(l.z,.12); for(int i=1;i<=6;i++){ float t=.024*float(i); s=min(s,1.-clamp((H(p+d*t,w)-h-t)*22.,0.,1.)); } return s; }
  vec3 tone(vec3 c){ c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); return pow(clamp(c,0.,1.),vec3(1./2.2)); }`;

  const SURFACE = `void main(){ vec2 f=gl_FragCoord.xy/uRes; vec2 p=uWin.xy+(f-.5)*uWin.zw; float w=uWin.z/uRes.x;
    vec3 d=vec3(uL.xy-p,uL.z); vec3 l=normalize(d); vec3 n=nrm(p,w); float s=gsh(p,l,w); vec3 c=col(p);
    float at=mix(1.,1./(1.+dot(d,d)/(uFall*uFall+.001)),step(.5,uFall));
    float df=max(dot(n,l),0.)*s; float k=uFall>.5?2.9:1.12; vec3 hv=normalize(l+vec3(0,0,1)); float sp=pow(max(dot(n,hv),0.),40.)*.05*s;
    vec3 o=c*(vec3(1.,.95,.87)*df*at*k*(uFall>.5?1.25:1.1)+vec3(.24,.27,.29)*(uFall>.5?.32:.72))+sp*at;
    gl_FragColor=vec4(tone(o),1.); }`;


  let gl, cv, U, ok = true, q = 1, n = 0;
  function init(){
    if (gl || !ok) return ok;
    cv = document.createElement("canvas"); gl = cv.getContext("webgl", { preserveDrawingBuffer:true, antialias:false, powerPreference:"high-performance" });
    if (!gl) return (ok = false);
    cv.addEventListener("webglcontextlost", () => { ok = false; });
    const P = gl.createProgram();
    for (const [t, src] of [[gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"], [gl.FRAGMENT_SHADER, COMMON + WALL + SHADE + SURFACE]]) { const sh = gl.createShader(t); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(P, sh); }
    gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return (ok = false);
    gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(P, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    U = {}; for (const k of ["uRes","uWin","uL","uFall"]) U[k] = gl.getUniformLocation(P, k);
    return true;
  }
  // Slower devices get a lighter picture while moving, then a sharp one when the pointer rests.
  return function draw(canvas, light, rest){
    if (!init()) return false;
    const k = Math.min(devicePixelRatio || 1, 1.5) * (rest ? Math.min(1, q * 3) : q), W = Math.round(canvas.clientWidth * k), H = Math.round(canvas.clientHeight * k); if (!W || !H) return false;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const asp = W / H, w = asp > 1.4 ? 46 : 24, h = w / asp, t = performance.now();
    gl.viewport(0, 0, W, H); gl.uniform2f(U.uRes, W, H); gl.uniform4f(U.uWin, 12, h / 2, w, h);
    gl.uniform3f(U.uL, 12 + (light[0] - .5) * w, h / 2 + (.5 - light[1]) * h, w * .13); gl.uniform1f(U.uFall, w * .42);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    canvas.getContext("2d").drawImage(cv, 0, 0);
    if (!rest && n++) q = Math.max(.25, Math.min(1, q * Math.sqrt(Math.min(1.3, 11 / Math.max(1, performance.now() - t)))));
    return q < 1;
  };
})();

// Which ready-made picture suits this slot: [name, widths, shape, crop]
function picture(el, pr, view){
  const A = el.clientWidth / (el.clientHeight || 1), D = pr.cat === "doors", f = pr.pattern;
  if (view === "light") return [A > 1.4 ? "light-wide" : "light", [1400], A > 1.4 ? 1.72 : 1.29, "50% 50%"];
  if (view === "detail") return [f + "-close", [700, 1280], .8, "50% 50%"];
  if (view === "room") { const r = el.dataset.room || CATS[pr.cat].rooms[0]; return el.dataset.shift && A > 1.15 ? ["hero-" + f, [1400, 2000], 2, "50% 50%"] : [`${f}-${r}`, [800, 1600], 5 / 3, "50% 50%"]; }
  if (D) return A < .47 ? [f + "-full", [360, 720], 3 / 7, "50% 50%"] : [f + "-wide", [300, 1000], 1, "50% 50%"];
  return [f + "-full", [200, 600, 1200], 1200 / 1840, "50% 100%"];
}

function photoFor(pr, view, room){
  if (view === "surface" || view === "light") return pr.photo;
  if (view === "detail") return pr.closeup;
  if (view === "room") return pr.room;
}
function fillArt(el){
  const pr = find(el.dataset.code), view = el.dataset.view || "surface";
  const photo = (el.dataset.photo && CONFIG.photos[el.dataset.photo]) || (!el.dataset.force && pr && photoFor(pr, view));
  let alt = el.dataset.alt || (pr ? `${pr.name} ${pr.code}, ${CATS[pr.cat].label}${view === "detail" ? ", close-up" : view === "room" ? " in an interior" : ""}` : "");
  const img = new Image(), old = $("img", el), tag = !photo && !el.dataset.notag;
  img.decoding = "async"; if (el.dataset.eager) img.fetchPriority = "high"; else if (!old) img.loading = "lazy";
  img.onload = () => { if (el._img !== img) return; if (old) old.replaceWith(img); el.classList.remove("noart"); el.classList.add("ready"); };
  img.onerror = () => { if (el._img === img) el.classList.add("noart"); };
  el._img = img;
  if (photo) img.src = photo;
  else {
    const [name, widths, shape, crop] = picture(el, pr, view), url = w => `images/art/${name}-${w}.webp`;
    alt += " (illustration)"; img.style.objectPosition = crop;
    const need = Math.max(el.clientWidth, el.clientHeight * shape) * Math.min(devicePixelRatio || 1, 2), max = widths[widths.length - 1];
    img.dataset.big = url(max); img.src = url(widths.find(w => w >= need) || max); el._pic = name;
  }
  img.alt = alt;
  if (!old) { el.replaceChildren(img); if (tag) el.insertAdjacentHTML("beforeend", `<span class="tag">${view === "room" ? "Illustrative preview" : "Illustration"}</span>`); }
  if (view === "light" && !photo) bindLight(el);
}
const hydrate = (root=document) => $$(".art", root).filter(el => !el._img && el.offsetWidth).forEach(fillArt); // hidden pages load when opened
// After a phone is turned or a window resized, swap the picture only if a different crop suits better
let sizeT; addEventListener("resize", () => { clearTimeout(sizeT); sizeT = setTimeout(() => $$(".art").forEach(el => { if (el._pic && el.clientWidth && picture(el, find(el.dataset.code), el.dataset.view || "surface")[0] !== el._pic) fillArt(el); }), 250); });
function bindLight(el){
  if (el._bound) return; el._bound = true; let raf = 0, rest = 0, c;
  const go = () => { raf = 0; if (!c) { c = document.createElement("canvas"); el.append(c); }
    clearTimeout(rest); if (Light(c, el._light)) rest = setTimeout(() => Light(c, el._light, true), 160); };
  const set = (x, y) => { el._light = [x, y]; if (!raf) raf = requestAnimationFrame(go); };
  el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); set((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
  el.tabIndex = 0; el.setAttribute("aria-label", "Move the light across the panel with the arrow keys");
  el.addEventListener("keydown", e => {
    const d = { ArrowLeft:[-.06,0], ArrowRight:[.06,0], ArrowUp:[0,-.06], ArrowDown:[0,.06] }[e.key]; if (!d) return;
    e.preventDefault(); const l = el._light || [.3,.3]; set(Math.min(1, Math.max(0, l[0] + d[0])), Math.min(1, Math.max(0, l[1] + d[1])));
  });
}
const art = (pr, view="surface", extra="") => `<div class="art art-${pr.cat}" data-code="${esc(pr.code)}" data-view="${view}" ${extra}></div>`;

/* ---------- Storage, toast ---------- */
const store = {
  get(k){ try { return JSON.parse(localStorage.getItem("cementum-" + k)) || []; } catch { return store[k] || []; } },
  set(k, v){ store[k] = v; try { localStorage.setItem("cementum-" + k, JSON.stringify(v)); } catch {} }
};
let toastT; function toast(msg){ const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 3200); }
const shortlist = () => store.get("shortlist").filter(i => find(i.code));
const compare = () => store.get("compare").filter(find);
function counts(){
  const n = shortlist().length; $$("[data-count]").forEach(e => { e.textContent = n; e.hidden = !n; });
  const c = compare(); $("#comparebar").hidden = !c.length || route().name === "compare";
  $("#comparebar span").textContent = `${c.length} of 3 selected to compare`;
  $$("[data-short]").forEach(b => { const on = shortlist().some(i => i.code === b.dataset.short); b.setAttribute("aria-pressed", on); b.textContent = on ? "Shortlisted" : "Shortlist"; });
  $$("[data-compare]").forEach(b => { if (b.closest("#compare")) return; const on = c.includes(b.dataset.compare); b.setAttribute("aria-pressed", on); b.textContent = on ? "Comparing" : "Compare"; });
}

/* ---------- WhatsApp and email ---------- */
const wa = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const productMsg = p => `Hello CEMENTUM, I would like details of ${p.name} (model ${p.code}) from ${CATS[p.cat].label}.\n\nMy requirement: `;

/* ---------- Product cards and grids ---------- */
const card = p => `<article class="pcard pcard-${p.cat}">
  <a href="#/product/${esc(p.code)}" aria-label="${esc(p.name)}, ${esc(p.code)}">${art(p)}</a>
  <div class="pcard-t"><h3><a href="#/product/${esc(p.code)}">${esc(p.name)}</a></h3><p>${esc(p.code)}, ${esc(p.collection)}</p></div>
  <div class="pcard-a"><button type="button" class="txt" data-short="${esc(p.code)}" aria-pressed="false">Shortlist</button><button type="button" class="txt" data-compare="${esc(p.code)}" aria-pressed="false">Compare</button></div>
</article>`;

function renderGrid(box, pick){
  const cat = box.dataset.cat, by = box.dataset.by; let list = PRODUCTS.filter(p => !cat || p.cat === cat);
  const featured = box.dataset.featured; if (featured) list = featured.split(",").map(find).filter(Boolean);
  const key = by === "cat" ? p => CATS[p.cat].short : p => p.collection;
  const opts = [...new Set(list.map(key))]; if (pick && !opts.includes(pick)) pick = "";
  const show = pick ? list.filter(p => key(p) === pick) : list;
  box.innerHTML = `<div class="filters" role="group" aria-label="Filter designs">${["", ...opts].map(o => `<button type="button" data-pick="${esc(o)}" aria-pressed="${o === (pick || "")}">${esc(o || "All")}</button>`).join("")}</div>
    <div class="grid" data-mix="${new Set(show.map(p => p.cat)).size > 1 ? "mixed" : show[0]?.cat || ""}">${show.map(card).join("")}</div>`;
  hydrate(box); counts();
}

/* ---------- Product page ---------- */
function renderProduct(code){
  const p = find(code); if (!p) return false;
  const C = CATS[p.cat], el = $("#product"), file = CONFIG.files[p.cat];
  const views = [["surface", p.cat === "doors" ? "Full door" : "Design"], ["detail", p.cat === "uv" ? "Texture close-up" : "Engraving close-up"]].concat(p.room ? [["room", "In an interior"]] : C.rooms.map(r => ["room:" + r, ROOMS[r]]));
  el.innerHTML = `<div class="pd">
    <div class="pd-view"><div class="pd-stage pd-${p.cat}" id="stage"></div>
      <div class="filters" role="group" aria-label="Views">${views.map((v, i) => `<button type="button" data-view="${v[0]}" aria-pressed="${!i}">${v[1]}</button>`).join("")}<button type="button" data-zoom>Zoom</button></div>
      ${p.video ? `<div class="video" data-yt="${esc(p.video)}" data-title="${esc(p.name)} video"></div>` : ""}</div>
    <div class="pd-info"><h1 tabindex="-1">${esc(p.name)}</h1><p class="lead">Model ${esc(p.code)}. ${esc(p.collection)} collection.</p><p>${C.intro}</p>
      <div class="btns"><a class="btn" href="#/contact?product=${esc(p.code)}&type=Quotation">Request a quotation</a><a class="btn line" href="#/contact?product=${esc(p.code)}&type=Sample">Request a sample</a></div>
      <div class="links"><a href="${wa(productMsg(p))}" target="_blank" rel="noopener">Ask on WhatsApp</a>${file ? `<a href="${esc(file)}" download>Download catalogue</a>` : `<a href="#/contact?product=${esc(p.code)}&type=Catalogue">Request the catalogue</a>`}<button type="button" class="txt" data-short="${esc(p.code)}">Shortlist</button><button type="button" class="txt" data-compare="${esc(p.code)}">Compare</button></div>
      <h2>Specifications</h2><dl class="spec">${C.specs.map(s => `<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join("")}</dl>
      <h2>Finishes</h2><ul class="plain">${C.finishes.map(f => `<li>${f}</li>`).join("")}</ul>
      ${p.photo && p.closeup && p.room ? "" : `<p class="note">Pictures marked as illustrations are stand-ins drawn by computer. They are not photographs of the finished product or of completed projects.</p>`}</div></div>
    <h2 class="more-h">More from this range</h2><div class="grid" data-mix="${p.cat}">${PRODUCTS.filter(x => x.cat === p.cat && x !== p).sort((a, b) => (b.collection === p.collection) - (a.collection === p.collection)).slice(0, 4).map(card).join("")}</div>`;
  const show = v => { const [view, room] = v.split(":"); $("#stage").innerHTML = art(p, view, `${room ? `data-room="${room}"` : ""} data-eager="1"`); $("#stage").dataset.view = view; hydrate($("#stage")); };
  show("surface"); hydrate(el); videos(el);
  el.onclick = e => {
    const b = e.target.closest("[data-view]"); if (b && b.tagName === "BUTTON") { $$("button[data-view]", el).forEach(x => x.setAttribute("aria-pressed", x === b)); show(b.dataset.view); }
    if (e.target.closest("[data-zoom],#stage")) zoom(p, $("#stage .art"));
  };
  return p;
}

/* ---------- Zoom ---------- */
async function zoom(p, from){
  const d = $("#zoom"), box = $(".zoom-in", d), img = $("img", from);
  $(".zoom-cap", d).textContent = `${p.name}, ${p.code}. ${img?.dataset.big ? "Illustration. " : ""}Click to zoom, move to look around.`;
  box.innerHTML = `<p class="loading">Loading</p>`; box.classList.remove("in"); d.showModal();
  const node = new Image(); node.alt = img ? img.alt : "";
  node.src = img?.dataset.big || img?.src || "";
  try { await node.decode(); } catch { box.innerHTML = `<p class="loading">This picture could not be loaded.</p>`; return; }
  box.replaceChildren(node);
  const at = e => { const b = box.getBoundingClientRect(); node.style.transformOrigin = `${(e.clientX - b.left) / b.width * 100}% ${(e.clientY - b.top) / b.height * 100}%`; };
  box.onpointermove = at; box.onclick = e => { at(e); box.classList.toggle("in"); };
}

/* ---------- Design studio (also the wall visualiser) ---------- */
const studio = { cat:"walls", code:"WL-03", room:"living", finish:0 };
function drawStudio(full){
  const el = $("#studio"), C = CATS[studio.cat];
  if (full) {
    const list = PRODUCTS.filter(p => p.cat === studio.cat); if (!list.some(p => p.code === studio.code)) studio.code = list[0].code;
    if (!C.rooms.includes(studio.room)) studio.room = C.rooms[0]; studio.finish = 0;
    const radios = (n, arr) => arr.map(([v, t, on]) => `<label><input type="radio" name="st-${n}" value="${esc(v)}" ${on ? "checked" : ""}><span>${esc(t)}</span></label>`).join("");
    $(".st-ctl", el).innerHTML = `<fieldset><legend>Product</legend><div class="seg">${radios("cat", Object.entries(CATS).map(([k, c]) => [k, c.short, k === studio.cat]))}</div></fieldset>
      <fieldset><legend>Design</legend><div class="sw sw-${studio.cat}">${list.map(p => `<label title="${esc(p.name)}"><input type="radio" name="st-code" value="${esc(p.code)}" ${p.code === studio.code ? "checked" : ""} aria-label="${esc(p.name)} ${esc(p.code)}">${art(p, "surface", 'data-notag="1"')}</label>`).join("")}</div></fieldset>
      <fieldset><legend>Finish</legend><div class="seg col">${radios("finish", C.finishes.map((f, i) => [i, f, !i]))}</div></fieldset>
      ${C.rooms.length > 1 ? `<fieldset><legend>Room</legend><div class="seg">${radios("room", C.rooms.map(r => [r, ROOMS[r], r === studio.room]))}</div></fieldset>` : ""}`;
    hydrate($(".st-ctl", el));
  }
  const p = find(studio.code), v = $(".st-view .art", el);
  v.dataset.code = p.code; v.dataset.view = "room"; v.dataset.room = studio.room; v.dataset.force = "1";
  if (v._key !== p.code + studio.room) { v._key = p.code + studio.room; fillArt(v); }
  $(".st-name", el).textContent = `${p.name}, ${p.code}`;
  $(".st-finish", el).textContent = C.finishes[studio.finish];
  $("[data-st-short]", el).textContent = shortlist().some(i => i.code === p.code) ? "Update shortlist" : "Add to shortlist";
}

/* ---------- Shortlist and compare pages ---------- */
function renderShortlist(){
  const l = shortlist(), el = $("#shortlist");
  el.innerHTML = l.length ? `<ul class="slist">${l.map(i => { const p = find(i.code); return `<li>${art(p, "surface", 'data-notag="1"')}<div><h2><a href="#/product/${esc(p.code)}">${esc(p.name)}</a></h2><p>${esc(p.code)}, ${CATS[p.cat].label}</p><p>${esc(i.finish || CATS[p.cat].finishes[0])}</p></div><button type="button" class="txt" data-remove="${esc(p.code)}">Remove</button></li>`; }).join("")}</ul>
    <div class="btns"><a class="btn" href="#/contact?list=1&type=Quotation">Send shortlist with an enquiry</a><a class="btn line" href="#/gallery">Add more designs</a></div>`
    : `<p class="lead">Nothing here yet. Open the gallery and choose Shortlist on any design to collect it here.</p><a class="btn" href="#/gallery">Open the design gallery</a>`;
  $$("[data-remove]", el).forEach(b => b.onclick = () => { store.set("shortlist", shortlist().filter(x => x.code !== b.dataset.remove)); renderShortlist(); counts(); });
  hydrate(el);
}
function renderCompare(){
  const l = compare().map(find), el = $("#compare");
  if (!l.length) { el.innerHTML = `<p class="lead">Choose Compare on up to three designs to see them side by side.</p><a class="btn" href="#/gallery">Open the design gallery</a>`; return; }
  const keys = [...new Set(l.flatMap(p => CATS[p.cat].specs.map(s => s[0])))];
  el.innerHTML = `<div class="scroll"><table class="cmp"><thead><tr><td></td>${l.map(p => `<th scope="col">${art(p, "surface", 'data-notag="1"')}<a href="#/product/${esc(p.code)}">${esc(p.name)}</a><button type="button" class="txt" data-compare="${esc(p.code)}">Remove</button></th>`).join("")}</tr></thead>
    <tbody><tr><th scope="row">Model</th>${l.map(p => `<td>${esc(p.code)}</td>`).join("")}</tr><tr><th scope="row">Range</th>${l.map(p => `<td>${CATS[p.cat].label}</td>`).join("")}</tr><tr><th scope="row">Collection</th>${l.map(p => `<td>${esc(p.collection)}</td>`).join("")}</tr>
    ${keys.map(k => `<tr><th scope="row">${k}</th>${l.map(p => `<td>${(CATS[p.cat].specs.find(s => s[0] === k) || ["", "Not applicable"])[1]}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  hydrate(el);
}

/* ---------- Catalogues, resources, videos, contact details ---------- */
function fileRows(){
  $$("[data-file]").forEach(li => {
    const f = CONFIG.files[li.dataset.file], name = $("h3", li).textContent, a = $(".file-a", li);
    a.innerHTML = f ? `<a href="${esc(f)}" target="_blank" rel="noopener">View online</a><a href="${esc(f)}" download>Download PDF</a>` : `<a href="#/contact?type=Catalogue&note=${encodeURIComponent("Please send: " + name)}">Request by enquiry</a>`;
  });
}
function videos(root=document){
  $$("[data-yt]", root).forEach(v => {
    if (v.firstChild) return;
    v.innerHTML = `<button type="button" aria-label="Play ${esc(v.dataset.title)}"><img src="https://i.ytimg.com/vi/${esc(v.dataset.yt)}/hqdefault.jpg" alt="" loading="lazy"><span>Play</span></button>`;
    $("button", v).onclick = () => v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.dataset.yt)}?autoplay=1" title="${esc(v.dataset.title)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
  });
}
const todo = t => CONFIG.showPlaceholders ? `<span class="todo">${esc(t)}</span>` : "";
function details(){
  const tel = CONFIG.phone.replace(/[^\d+]/g, "");
  $$("[data-tel]").forEach(a => { a.href = "tel:" + tel; a.textContent = CONFIG.phone; });
  $$("[data-mail]").forEach(a => { a.href = "mailto:" + CONFIG.email; a.textContent = CONFIG.email; });
  $$("[data-wa]").forEach(a => { a.href = wa("Hello CEMENTUM, I would like to know more about your products."); a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-address]").forEach(e => { const v = CONFIG[e.dataset.address]; e.innerHTML = v ? esc(v) : todo("Address to be added"); e.closest("[data-row]").hidden = !v && !CONFIG.showPlaceholders; });
  const so = ["youtube", "instagram", "facebook"].filter(k => CONFIG[k]), nm = { youtube:"YouTube", instagram:"Instagram", facebook:"Facebook" };
    $$("[data-social]").forEach(e => e.innerHTML = so.map(k => `<a href="${esc(CONFIG[k])}" target="_blank" rel="noopener" aria-label="${nm[k]}" title="${nm[k]}"><span style="display:inline-block;width:26px;height:26px;background:currentColor;-webkit-mask:url(https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/${k}.svg) center/contain no-repeat;mask:url(https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/${k}.svg) center/contain no-repeat"></span></a>`).join("") || todo("Social links to be added"));
  $("#videos").innerHTML = CONFIG.videos.map(v => `<figure><div class="video" data-yt="${esc(v.youtubeId)}" data-title="${esc(v.title)}"></div><figcaption>${esc(v.title)}</figcaption></figure>`).join("") || todo("YouTube videos to be added");
  $("#media").hidden = !CONFIG.videos.length && !so.length && !CONFIG.showPlaceholders; videos();
  $$("[data-making]").forEach((li, i) => { const s = CONFIG.photos["making" + (i + 1)], m = $(".mk", li); if (m) m.innerHTML = s ? `<img src="${esc(s)}" alt="${esc($("h3", li).textContent)}" loading="lazy">` : todo("Photo to be added"); if (m && !m.innerHTML) m.remove(); });
  if (CONFIG.logo) $$(".logo").forEach(l => l.innerHTML = `<img src="${esc(CONFIG.logo)}" alt="CEMENTUM">`);
  $$("[data-year]").forEach(e => e.textContent = new Date().getFullYear()); $$("[data-company]").forEach(e => e.textContent = CONFIG.companyName);
  fileRows();
}

/* ---------- Forms ---------- */
function setupForms(){
  const sel = $("#f-product");
  sel.innerHTML = `<option value="">Not decided yet</option>` + Object.entries(CATS).map(([k, c]) => `<optgroup label="${c.label}">${PRODUCTS.filter(p => p.cat === k).map(p => `<option value="${esc(p.name)} (${esc(p.code)})" data-code="${esc(p.code)}">${esc(p.code)} ${esc(p.name)}</option>`).join("")}</optgroup>`).join("");
  sel.onchange = () => { const p = find(sel.selectedOptions[0]?.dataset.code); if (p) $("#f-cat").value = CATS[p.cat].label; };
  $$("form[data-form]").forEach(f => {
    const hasEnd = !!CONFIG.formEndpoint;
    $$("[data-backend]", f).forEach(e => e.hidden = !hasEnd); $$("[data-nobackend]", f).forEach(e => e.hidden = hasEnd);
    $$("[data-backend] input", f).forEach(e => e.disabled = !hasEnd);
    f.noValidate = true;
    f.addEventListener("input", e => check(e.target)); f.addEventListener("change", e => check(e.target));
    f.addEventListener("submit", e => { e.preventDefault(); send(f, hasEnd ? "server" : (e.submitter?.value || "whatsapp")); });
  });
}
function check(i, force){
  if (!i.willValidate || !i.name || !i.closest(".f")) return true;
  if (!force && !i.hasAttribute("aria-invalid")) return true;
  let m = "";
  if (i.validity.valueMissing) m = i.type === "checkbox" ? "Tick this box so we can reply to you." : i.tagName === "SELECT" ? "Choose an option." : "Fill in this field.";
  else if (i.type === "email" && i.validity.typeMismatch) m = "Enter an email address like name@company.com.";
  else if (i.type === "tel" && i.value && !/^\+?\d{10,14}$/.test(i.value.replace(/[\s()-]/g, ""))) m = "Enter a mobile number with at least 10 digits.";
  else if (i.type === "number" && !i.validity.valid) m = "Enter a whole number of 1 or more.";
  else if (i.type === "file" && i.files[0]?.size > 10e6) m = "Choose a file smaller than 10 MB.";
  const w = i.closest(".f"); let e = $(".err", w);
  if (m) { if (!e) { e = document.createElement("span"); e.className = "err"; e.id = i.id + "-e"; w.append(e); } e.textContent = m; i.setAttribute("aria-invalid", "true"); i.setAttribute("aria-describedby", e.id); }
  else { e?.remove(); i.removeAttribute("aria-describedby"); if (i.hasAttribute("aria-invalid")) i.setAttribute("aria-invalid", "false"); }
  return !m;
}
async function send(f, how){
  const st = $(".status", f), bad = [...f.elements].filter(i => !check(i, true));
  if (bad.length) { st.className = "status bad"; st.textContent = `${bad.length === 1 ? "One field needs" : bad.length + " fields need"} attention before this can be sent.`; bad[0].focus(); return; }
  if (f.elements._gotcha?.value) return; // spam trap
  if (how === "server") {
    const b = $("[data-backend][type=submit]", f); b.disabled = true; st.className = "status"; st.textContent = "Sending";
    try {
      const r = await fetch(CONFIG.formEndpoint, { method:"POST", body:new FormData(f), headers:{ Accept:"application/json" } });
      if (!r.ok) throw new Error(r.status);
      st.className = "status good"; st.textContent = "Enquiry sent. We will reply on the mobile number or email you gave."; f.reset(); updateListField();
    } catch { st.className = "status bad"; st.textContent = `The enquiry was not sent. Check your connection and try again, or call ${CONFIG.phone}.`; }
    b.disabled = false; return;
  }
  const lines = [...new FormData(f)].filter(([k, v]) => typeof v === "string" && v && k !== "_gotcha" && k !== "Consent").map(([k, v]) => `${k}: ${v}`);
  const title = f.dataset.form === "partner" ? "CEMENTUM partner application" : "CEMENTUM enquiry", text = `${title}\n\n${lines.join("\n")}`;
  if (how === "email") location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(title + ", " + f.elements.Name.value)}&body=${encodeURIComponent(text)}`;
  else window.open(wa(text), "_blank", "noopener");
  st.className = "status"; st.textContent = how === "email" ? "Your email app should now be open with the enquiry written. Press send there to deliver it." : "WhatsApp should now be open with the enquiry written. Press send there to deliver it.";
}
function updateListField(){
  const l = shortlist(), w = $("#f-list-wrap"); w.hidden = !l.length;
  $("#f-list").value = l.map(i => { const p = find(i.code); return `${p.name} (${p.code})${i.finish ? ", " + i.finish : ""}`; }).join("; "); $("#f-list").disabled = !l.length;
}
function prefill(q){
  updateListField(); const f = $("#enquiry");
  if (q.get("product")) { const o = $(`#f-product option[data-code="${CSS.escape(q.get("product"))}"]`); if (o) { o.selected = true; $("#f-product").onchange(); } }
  if (q.get("type")) f.elements["Enquiry type"].value = q.get("type");
  if (q.get("cat") && CATS[q.get("cat")]) $("#f-cat").value = CATS[q.get("cat")].label;
  const more = f.elements["Additional requirements"], note = q.get("note") || "";
  if (!more.value || more.value === f._note) { more.value = note; f._note = note; }
}

/* ---------- Search ---------- */
function setupSearch(){
  const d = $("#search"), i = $("input", d), out = $(".results", d);
  const pages = $$("[data-page]").filter(p => p.dataset.title && !["404", "product"].includes(p.dataset.page));
  const run = () => {
    const q = i.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!q.length) { out.innerHTML = `<p>Try a model number, a pattern such as arch, or a material such as marble.</p>`; return; }
    const hit = s => q.every(w => s.toLowerCase().includes(w));
    const ps = PRODUCTS.filter(p => hit([p.code, p.name, p.collection, CATS[p.cat].label].join(" "))).slice(0, 8), pg = pages.filter(p => hit(p.dataset.title + " " + (p.dataset.desc || ""))).slice(0, 5);
    out.innerHTML = ps.map(p => `<a href="#/product/${esc(p.code)}">${art(p, "surface", 'data-notag="1"')}<span>${esc(p.name)}<small>${esc(p.code)}, ${CATS[p.cat].label}</small></span></a>`).join("") + pg.map(p => `<a href="#/${p.dataset.page === "home" ? "" : p.dataset.page}"><span>${esc(p.dataset.crumb || "Home")}<small>Page</small></span></a>`).join("") || `<p>No match for “${esc(i.value)}”. Try fewer words, or <a href="#/gallery">browse every design</a>.</p>`;
    hydrate(out);
  };
  i.oninput = run; $$("[data-search]").forEach(b => b.onclick = () => { d.showModal(); i.value = ""; run(); i.focus(); });
  $("form", d).onsubmit = e => { e.preventDefault(); $("a", out)?.click(); };
  out.onclick = e => { if (e.target.closest("a")) d.close(); };
}

/* ---------- Hero ---------- */
let heroI = 0, heroT, heroStop = reduceMotion;
function hero(n){
  const s = $$(".hero-s"), t = $$(".hero-tabs button[data-slide]"); heroI = (n + s.length) % s.length;
  s.forEach((e, i) => { e.classList.toggle("on", i === heroI); }); t.forEach((b, i) => b.setAttribute("aria-pressed", i === heroI));
  $("#hero-link").href = "#/" + s[heroI].dataset.to; $("#hero-link").textContent = "See " + s[heroI].dataset.name;
}
function heroRun(){ clearInterval(heroT); const b = $("#hero-pause"); b.textContent = heroStop ? "Play" : "Pause"; b.setAttribute("aria-label", heroStop ? "Play slides" : "Pause slides"); if (!heroStop) heroT = setInterval(() => { if (!document.hidden && route().name === "home") hero(heroI + 1); }, 7000); }

/* ---------- Routing: each page has its own address, e.g. #/doors ---------- */
function route(){
  const [path, q] = decodeURI(location.hash.replace(/^#\/?/, "")).split("?"), [name, arg] = path.split("/");
  return { name: name || "home", arg, q: new URLSearchParams(q || "") };
}
let first = true;
function go(){
  if (location.hash && !location.hash.startsWith("#/")) return; // skip link
  const r = route(); let page = $(`[data-page="${CSS.escape(r.name)}"]`), p;
  if (r.name === "product") { p = renderProduct(r.arg); if (!p) page = null; }
  if (!page) page = $('[data-page="404"]');
  $$("[data-page]").forEach(e => e.hidden = e !== page);
  const title = p ? `${p.name} ${p.code} | ${CATS[p.cat].label}` : page.dataset.title, desc = p ? `${p.name}, model ${p.code}. ${CATS[p.cat].intro}` : page.dataset.desc;
  document.title = title; if (desc) { $('meta[name="description"]').content = desc; $('meta[property="og:description"]').content = desc; } $('meta[property="og:title"]').content = title;
  // breadcrumb
  $("#crumbs").hidden = page.dataset.page === "home";
  const trail = [["Home", "#/"]]; if (p) trail.push([CATS[p.cat].label, "#/" + CATS[p.cat].route], [p.name]); else if (page.dataset.page !== "home") trail.push([page.dataset.crumb]);
  $("#crumbs ol").innerHTML = trail.map(t => `<li>${t[1] ? `<a href="${t[1]}">${esc(t[0])}</a>` : `<span aria-current="page">${esc(t[0])}</span>`}</li>`).join("");
  $("#crumb-ld").textContent = JSON.stringify({ "@context":"https://schema.org", "@type":"BreadcrumbList", itemListElement:trail.map((t, i) => ({ "@type":"ListItem", position:i + 1, name:t[0], item:CONFIG.siteUrl + (t[1] ?? location.hash) })) });
  // shared blocks move to whichever page needs them
  for (const n of ["enquiry", "studio"]) { const s = $(`[data-slot="${n}"]`, page); if (s) s.append($(n === "enquiry" ? "#enquiry" : "#studio")); }
  $$(".products", page).forEach(b => renderGrid(b, r.q.get("collection") || ""));
  if ($("#studio", page)) { const c = find(r.q.get("product")); if (c) { studio.cat = c.cat; studio.code = c.code; } else if (CATS[r.q.get("cat")]) studio.cat = r.q.get("cat"); drawStudio(true); }
  if ($("#enquiry", page)) prefill(r.q);
  if (r.name === "shortlist") renderShortlist(); if (r.name === "compare") renderCompare();
  hydrate(page); $$("header nav a").forEach(a => a.getAttribute("href") === "#/" + (r.name === "home" ? "" : r.name) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  menu(false); $$("dialog[open]").forEach(d => d.close()); counts();
  scrollTo({ top:0, behavior:"instant" }); if (!first) $("h1", page)?.focus({ preventScroll:true }); first = false;
  if (window.gtag) gtag("event", "page_view", { page_title:title, page_location:location.href });
}

/* ---------- Menu ---------- */
function menu(open){ const n = $("#nav"), b = $("#burger"); n.classList.toggle("open", open); b.setAttribute("aria-expanded", open); b.textContent = open ? "Close" : "Menu"; document.body.classList.toggle("lock", open); if (!open) $$("#nav details[open]").forEach(d => d.open = false); }

/* ---------- Start ---------- */
function start(){
  details(); setupForms(); setupSearch();
  $("#burger").onclick = () => menu(!$("#nav").classList.contains("open"));
  $$("#nav details").forEach(d => d.addEventListener("toggle", () => { if (d.open) $$("#nav details").forEach(x => { if (x !== d) x.open = false; }); }));
  document.addEventListener("click", e => {
    const t = e.target;
    if (!t.closest("#nav details")) $$("#nav details[open]").forEach(d => d.open = false);
    const pick = t.closest("[data-pick]"); if (pick) { const g = pick.closest(".products"); renderGrid(g, pick.dataset.pick); $(`[data-pick="${CSS.escape(pick.dataset.pick)}"]`, g)?.focus({ preventScroll:true }); }
    const s = t.closest("[data-short]"); if (s) { const c = s.dataset.short, l = shortlist(), on = l.some(i => i.code === c); store.set("shortlist", on ? l.filter(i => i.code !== c) : [...l, { code:c }]); toast(on ? "Removed from shortlist" : "Added to shortlist"); counts(); }
    const m = t.closest("[data-compare]"); if (m) { const c = m.dataset.compare, l = compare(); if (l.includes(c)) store.set("compare", l.filter(x => x !== c)); else if (l.length >= 3) return toast("You can compare three designs. Remove one first."); else store.set("compare", [...l, c]); if (route().name === "compare") renderCompare(); counts(); }
    const x = t.closest("[data-close]"); if (x) x.closest("dialog").close(); if (t.tagName === "DIALOG") t.close();
    const ap = t.closest("[data-app]"); if (ap) { const b = ap.closest(".apps"); $$("[data-app]", b).forEach(a => a.setAttribute("aria-pressed", a === ap)); const v = $(".apps-v .art", b); v.dataset.code = ap.dataset.code; v.dataset.room = ap.dataset.room; fillArt(v); $(".apps-d", b).textContent = ap.dataset.d; $(".apps-l", b).href = `#/product/${ap.dataset.code}`; $(".apps-l", b).textContent = `See ${find(ap.dataset.code).name}`; }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { const d = $("#nav details[open]"); if (d) { d.open = false; $("summary", d).focus(); } else if ($("#nav").classList.contains("open")) { menu(false); $("#burger").focus(); } } });
  $(".st-ctl").addEventListener("change", e => { const k = e.target.name.replace("st-", ""); studio[k] = k === "finish" ? +e.target.value : e.target.value; drawStudio(k === "cat"); if (k === "cat") $('input[name="st-cat"]:checked').focus(); });
  $("[data-st-short]").onclick = () => { const l = shortlist().filter(i => i.code !== studio.code); store.set("shortlist", [...l, { code:studio.code, finish:CATS[studio.cat].finishes[studio.finish] }]); toast("Saved to shortlist"); counts(); drawStudio(); };
  $("[data-st-send]").onclick = () => { if (!shortlist().some(i => i.code === studio.code)) $("[data-st-short]").click(); location.hash = `#/contact?product=${studio.code}&type=Quotation`; };
  $$(".hero-tabs button[data-slide]").forEach((b, i) => b.onclick = () => { heroStop = true; heroRun(); hero(i); });
  $("#hero-pause").onclick = () => { heroStop = !heroStop; heroRun(); }; hero(0); heroRun();
  const top = $("#top"); top.onclick = () => scrollTo({ top:0, behavior:reduceMotion ? "auto" : "smooth" }); addEventListener("scroll", () => top.classList.toggle("on", scrollY > 900), { passive:true });
  if (CONFIG.googleAnalyticsId) { const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + CONFIG.googleAnalyticsId; document.head.append(s); window.dataLayer = []; window.gtag = function(){ dataLayer.push(arguments); }; gtag("js", new Date()); gtag("config", CONFIG.googleAnalyticsId, { send_page_view:false }); }
  $("#org-ld").textContent = JSON.stringify({ "@context":"https://schema.org", "@type":"Organization", name:CONFIG.companyName, url:CONFIG.siteUrl, email:CONFIG.email, telephone:CONFIG.phone, slogan:"Where Materials Meet Imagination.", ...(CONFIG.logo ? { logo:CONFIG.siteUrl + CONFIG.logo } : {}), sameAs:[CONFIG.youtube, CONFIG.instagram, CONFIG.facebook].filter(Boolean) });
  addEventListener("hashchange", go); go();
}
start();


/* ---------- Smooth premium animations ---------- */
(() => {
  if (reduceMotion || !("IntersectionObserver" in window) || !document.body.animate) return;
  const EASE = "cubic-bezier(.22,1,.36,1)";
  const css = document.createElement("style");
  css.textContent = `
    .pcard .art{overflow:hidden;transition:transform .7s ${EASE},box-shadow .7s ${EASE}}
    .pcard .art img{transition:opacity .9s ${EASE},transform 1.2s ${EASE}}
    @media (hover:hover){
      .pcard:hover .art{transform:translateY(-6px);box-shadow:0 2px 4px #1b1d1c30,0 28px 40px -18px #1b1d1c80}
      .pcard:hover .art img{transform:scale(1.045)}
    }
    .btn,.filters button{transition:transform .4s ${EASE},background-color .4s,color .4s,border-color .4s}
    .btn:active,.filters button:active{transform:scale(.96)}
  `;
  document.head.append(css);

  // Sections and cards rise in gently as they are scrolled into view
  const seen = new WeakSet();
  const io = new IntersectionObserver(entries => {
    let n = 0;
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      io.unobserve(target);
      const a = target.animate([{ opacity:0, translate:"0 32px" }, { opacity:1, translate:"0 0" }],
        { duration:1000, delay:Math.min(n++, 5) * 80, easing:EASE, fill:"backwards" });
      target.style.opacity = "";
      a.onfinish = () => a.cancel();
    });
  }, { rootMargin:"0px 0px -40px 0px" });
  const scan = () => $$("[data-page]:not([hidden]) h2, [data-page]:not([hidden]) .pcard, [data-page]:not([hidden]) figure, [data-page]:not([hidden]) [data-making]").forEach(el => {
    if (seen.has(el) || !el.offsetParent) return;
    seen.add(el);
    if (el.getBoundingClientRect().top < innerHeight) return; // already on screen, no flicker
    el.style.opacity = "0"; io.observe(el);
  });

  // Soft fade when moving between pages
  const enter = () => {
    const page = $("[data-page]:not([hidden])");
    if (page) page.animate([{ opacity:0, translate:"0 18px" }, { opacity:1, translate:"0 0" }], { duration:700, easing:EASE });
    requestAnimationFrame(scan);
  };
  addEventListener("hashchange", () => { if (!location.hash || location.hash.startsWith("#/")) enter(); });
  let raf = 0;
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; scan(); }); })
    .observe(document.body, { childList:true, subtree:true });
  scan();
})();
