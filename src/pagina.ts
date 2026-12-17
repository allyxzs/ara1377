// Trilingual page (EN default, PT, ES).
export const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1377 — Folklore Archive</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 500px at 14% -10%,#713f12,transparent),radial-gradient(800px 500px at 112% 112%,#713f12,transparent),#140e06;color:#fef9ec}
.wrap{max-width:1180px;margin:auto;padding:22px}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#fef9ec;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#d6a35c,#b45309);color:#111}
h1{font-size:clamp(30px,5vw,54px);margin:18px 0 4px}.sub{color:#d9c39a;max-width:760px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);margin-top:18px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px;min-width:0}
.kpi b{font-size:clamp(24px,4vw,38px);display:block;overflow-wrap:anywhere}.kpi span{color:#d9c39a;font-size:13px;text-transform:uppercase;letter-spacing:.06em}
.item strong{font-size:19px;display:block;overflow-wrap:anywhere}.item .meta{color:#d9c39a;display:block;margin:6px 0;overflow-wrap:anywhere}
.bar{height:11px;border-radius:99px;background:rgba(255,255,255,.15);margin-top:10px;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,#d6a35c,#b45309)}
.chip{display:inline-block;border:1px solid #d6a35c;color:#d6a35c;border-radius:999px;padding:3px 12px;font-weight:700;font-size:13px}
textarea{width:100%;min-height:130px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.35);color:#fef9ec;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#d6a35c,#b45309);color:#111;cursor:pointer;margin-top:12px}
.note{color:#d9c39a;font-size:14px;line-height:1.55;margin-top:16px}
.items{display:grid;gap:12px}.item{position:relative;padding:18px 22px 18px 84px;border-radius:10px;background:linear-gradient(180deg,rgba(255,255,255,.11),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.2)}.item:before{content:'';position:absolute;left:22px;top:50%;width:42px;height:12px;margin-top:-6px;border-radius:99px;background:linear-gradient(90deg,#d6a35c,#b45309);box-shadow:0 2px 8px rgba(0,0,0,.5)}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1377</strong></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="card"><div class="kpis">
<div class="kpi"><span data-i18n="k1"></span><b id="k-count">–</b></div>
<div class="kpi"><span data-i18n="k2"></span><b id="k-mean">–</b></div>
<div class="kpi"><span data-i18n="k3"></span><b id="k-top">–</b></div>
<div class="kpi"><span data-i18n="k4"></span><b id="k-flag">–</b></div></div></section>
<section class="card"><h2 data-i18n="hero"></h2><div class="items" id="items"></div></section>
<section class="card"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="run"></button><p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p></div>
<script>
const I18N={"en":{"title":"Folklore Archive","subtitle":"Preserve folklore records and metadata — drawer by drawer, on your machine only.","hero":"Record drawers","k1":"Records","k2":"Mean preservation score","k3":"Best preserved","k4":"Urgent","list":"Ranking","try":"Try your own data","tryhint":"Paste JSON like the example ({\"records\":[...]}) and run it locally.","run":"Run","limits":"A local preservation checklist based on metadata you provide. It does not replace archivists, conservation labs or backup strategy; keep real copies in more than one place.","ok":"Updated.","err":"Invalid JSON or data.","score":"score","preserved":"preserved","at_risk":"at risk","urgent":"urgent"},"pt":{"title":"Arquivo de Folclore","subtitle":"Preserve registros e metadados de folclore — gaveta por gaveta, só na sua máquina.","hero":"Gavetas de relatos","k1":"Registros","k2":"Pontuação média de preservação","k3":"Melhor preservado","k4":"Urgentes","list":"Classificação","try":"Teste seus próprios dados","tryhint":"Cole JSON como o exemplo ({\"records\":[...]}) e rode localmente.","run":"Executar","limits":"Lista local de verificação de preservação a partir de metadados que você fornece. Não substitui arquivistas, laboratórios de conservação nem estratégia de backup; mantenha cópias reais em mais de um lugar.","ok":"Atualizado.","err":"JSON ou dados inválidos.","score":"pontos","preserved":"preservado","at_risk":"em risco","urgent":"urgente"},"es":{"title":"Archivo de Folclore","subtitle":"Preserva registros y metadatos de folclore — cajón por cajón, solo en tu máquina.","hero":"Cajones de relatos","k1":"Registros","k2":"Puntuación media de preservación","k3":"Mejor preservado","k4":"Urgentes","list":"Clasificación","try":"Prueba tus propios datos","tryhint":"Pega JSON como el ejemplo ({\"records\":[...]}) y ejecútalo localmente.","run":"Ejecutar","limits":"Lista local de verificación de preservación a partir de metadatos que aportas. No sustituye a archiveros, laboratorios de conservación ni estrategia de respaldo; guarda copias reales en más de un lugar.","ok":"Actualizado.","err":"JSON o datos no válidos.","score":"puntos","preserved":"preservado","at_risk":"en riesgo","urgent":"urgente"}};
let lang=localStorage.getItem("ara1377-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function render(){const t=I18N[lang],d=data;
 document.getElementById("k-count").textContent=d.count;
 document.getElementById("k-mean").textContent=Number(d.mean_score).toFixed(1);
 document.getElementById("k-top").textContent=d.top;
 document.getElementById("k-flag").textContent=d.flagged;
 document.getElementById("items").innerHTML=d.items.map(i=>'<div class="item"><strong>'+i.name+'</strong><span class="meta">'+i.meta+'</span><span class="chip">'+(t[i.status]||i.status)+'</span><div class="bar"><i style="width:'+Math.min(100,Math.max(0,i.score))+'%"></i></div><span class="meta">'+t.score+' '+Number(i.score).toFixed(1)+'</span></div>').join("");}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1377-lang",lang);apply();});
document.getElementById("run").onclick=async()=>{try{const r=await fetch("/api/archive",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value});
 if(!r.ok)throw 0; data=await r.json(); render(); document.getElementById("msg").textContent=I18N[lang].ok;}
 catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
document.getElementById("input").value="{\"records\": [{\"id\": \"FOLK-001\", \"title\": \"River Serpent Interview\", \"year\": 1987, \"media\": \"audio\", \"fields_present\": 8, \"checksum\": true}, {\"id\": \"FOLK-002\", \"title\": \"Forest Guardian Songs\", \"year\": 1994, \"media\": \"audio\", \"fields_present\": 7, \"checksum\": true}, {\"id\": \"FOLK-003\", \"title\": \"river serpent interview\", \"year\": 1987, \"media\": \"audio\", \"fields_present\": 5, \"checksum\": false}, {\"id\": \"FOLK-004\", \"title\": \"Drought Procession Photos\", \"year\": 1962, \"media\": \"photo\", \"fields_present\": 4, \"checksum\": false}, {\"id\": \"FOLK-005\", \"title\": \"Pampas Ghost Light Notes\", \"year\": 2008, \"media\": \"text\", \"fields_present\": 8, \"checksum\": true}, {\"id\": \"FOLK-006\", \"title\": \"Unlabelled Reel 12\", \"year\": 0, \"media\": \"film\", \"fields_present\": 1, \"checksum\": false}]}";
apply();
</script></body></html>
`;
