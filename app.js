// BCS News Finder v3 — publisher-restricted headline discovery.
const SOURCES = [
 {id:'prothomalo',name:'Prothom Alo',domain:'prothomalo.com',lang:'bn'},
 {id:'samakal',name:'Samakal',domain:'samakal.com',lang:'bn'},
 {id:'kalerkantho',name:'Kaler Kantho',domain:'kalerkantho.com',lang:'bn'},
 {id:'dailystar',name:'The Daily Star',domain:'thedailystar.net',lang:'en'},
 {id:'dhakatribune',name:'Dhaka Tribune',domain:'dhakatribune.com',lang:'en'},
 {id:'newage',name:'New Age',domain:'newagebd.net',lang:'en'},
 {id:'financialexpress',name:'The Financial Express',domain:'thefinancialexpress.com.bd',lang:'en'}
];
const CATS = ['Bangladesh Affairs','International Affairs','Economy','Governance & Constitution','Science & Technology','Environment & Climate','Society'];
const $ = id => document.getElementById(id);
const esc = s => String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let all=[], active='All', sourceStates={};
const rules = [
 ['Economy',/econom|inflation|budget|bank|trade|export|import|remittance|tax|fiscal|অর্থনীতি|মূল্যস্ফীতি|বাজেট|ব্যাংক|রপ্তানি|আমদানি|রেমিট্যান্স|কর/],
 ['International Affairs',/international|foreign|diplomac|geopolit|united nations|south asia|global|war |treaty|পররাষ্ট্র|আন্তর্জাতিক|কূটনীতি|জাতিসংঘ|বিশ্ব|যুদ্ধ/],
 ['Governance & Constitution',/constitution|parliament|judiciar|court|election|governance|cabinet|law|rights|সংবিধান|সংসদ|আদালত|নির্বাচন|সরকার|আইন|অধিকার/],
 ['Science & Technology',/technology|science|artificial intelligence|ict|digital|cyber|research|প্রযুক্তি|বিজ্ঞান|কৃত্রিম বুদ্ধিমত্তা|সাইবার|গবেষণা/],
 ['Environment & Climate',/climate|environment|pollution|river|biodiversity|disaster|renewable|জলবায়ু|পরিবেশ|দূষণ|নদী|দুর্যোগ|জীববৈচিত্র্য/],
 ['Society',/education|health|poverty|gender|population|migration|labour|culture|শিক্ষা|স্বাস্থ্য|দারিদ্র্য|নারী|জনসংখ্যা|অভিবাসন|শ্রম|সংস্কৃতি/]
];
function classify(x){const t=(x.title+' '+x.description).toLowerCase();for(const [c,re] of rules)if(re.test(t))return c;return 'Bangladesh Affairs'}
function newsRss(source){
 const q=`site:${source.domain} (Bangladesh OR বাংলাদেশ) when:7d`;
 const hl=source.lang==='bn'?'bn':'en-US', ceid=source.lang==='bn'?'BD:bn':'BD:en';
 return `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=${hl}&gl=BD&ceid=${ceid}`;
}
async function fetchSource(source){
 const rss=newsRss(source);
 const api='https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent(rss);
 const r=await fetch(api,{cache:'no-store'}); if(!r.ok)throw Error('HTTP '+r.status);
 const data=await r.json(); if(data.status!=='ok'||!Array.isArray(data.items))throw Error(data.message||'Invalid feed');
 return data.items.map(it=>({
  title:it.title||'Untitled',link:it.link||'',description:(it.description||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim().slice(0,500),
  date:it.pubDate||'',source:source.name,sourceId:source.id,domain:source.domain,lang:source.lang
 })).filter(x=>x.link && x.title && (x.link.includes(source.domain)||x.title.toLowerCase().includes(source.name.toLowerCase())));
}
function renderSources(){
 $('sources').innerHTML=SOURCES.map(s=>{const st=sourceStates[s.id]||'Waiting';const cls=st==='Working'?'ok':st==='Unavailable'?'bad':'pending';return `<div class="source"><b>${esc(s.name)}</b><span class="state ${cls}">${esc(st)}</span></div>`}).join('');
}
function render(){
 const term=$('search').value.toLowerCase(),lang=$('language').value,src=$('source').value;
 let rows=all.filter(x=>(active==='All'||x.category===active)&&(lang==='all'||x.lang===lang)&&(src==='all'||x.sourceId===src)&&(!term||(x.title+' '+x.description+' '+x.source).toLowerCase().includes(term)));
 $('feedTitle').textContent=active==='All'?'Latest relevant articles':active;
 $('count').textContent=rows.length+' articles';
 $('articles').innerHTML=rows.length?rows.slice(0,100).map(x=>{
 const key=encodeURIComponent(x.link);const saved=JSON.parse(localStorage.getItem('bcs_saved')||'[]').includes(x.link);
 return `<article class="article"><div class="meta"><span class="tag">${esc(x.category)}</span><span>${esc(x.source)}</span><span>${x.date?new Date(x.date).toLocaleDateString():''}</span><span>${x.lang==='bn'?'বাংলা':'English'}</span></div><h3>${esc(x.title)}</h3><p>${esc(x.description||'Open the publisher page to read the full report.')}</p><div class="actions"><a href="${esc(x.link)}" target="_blank" rel="noopener">Read original ↗</a><button data-ai="${key}">Analyse with ChatGPT</button><button class="${saved?'saved':''}" data-save="${key}">${saved?'★ Saved':'☆ Save'}</button></div></article>`;
 }).join(''):'<div class="empty">No matching articles found. Try another category or refresh the feed.</div>';
}
async function load(){
 $('refresh').disabled=true;$('status').textContent='Checking the seven selected newspaper sources…';
 sourceStates={};SOURCES.forEach(s=>sourceStates[s.id]='Checking');renderSources();
 const settled=await Promise.all(SOURCES.map(async s=>{try{const items=await fetchSource(s);sourceStates[s.id]='Working';return items.map(x=>({...x,category:classify(x)}))}catch(e){sourceStates[s.id]='Unavailable';return []}}));
 const flat=settled.flat(),seen=new Set();
 all=flat.filter(x=>{const k=x.link||x.title;if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>new Date(b.date)-new Date(a.date));
 renderSources();
 const failed=SOURCES.filter(s=>sourceStates[s.id]==='Unavailable').map(s=>s.name);
 $('status').textContent=`Checked ${SOURCES.length} selected newspapers. ${all.length} matching headlines found.${failed.length?' Could not load: '+failed.join(', ')+'.':''} Last checked: ${new Date().toLocaleTimeString()}.`;
 render();$('refresh').disabled=false;
}
function populateSourceFilter(){SOURCES.forEach(s=>{const o=document.createElement('option');o.value=s.id;o.textContent=s.name;$('source').appendChild(o)})}
document.querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-cat]').forEach(x=>x.classList.remove('active'));b.classList.add('active');active=b.dataset.cat;render()}));
$('search').addEventListener('input',render);$('language').addEventListener('change',render);$('source').addEventListener('change',render);$('refresh').addEventListener('click',load);
$('articles').addEventListener('click',async e=>{
 const ai=e.target.closest('[data-ai]'),save=e.target.closest('[data-save]');
 if(save){const url=decodeURIComponent(save.dataset.save);let a=JSON.parse(localStorage.getItem('bcs_saved')||'[]');a=a.includes(url)?a.filter(v=>v!==url):[...a,url];localStorage.setItem('bcs_saved',JSON.stringify(a));render();return}
 if(ai){const x=all.find(v=>v.link===decodeURIComponent(ai.dataset.ai));if(!x)return;
 const prompt=`Act as a precise BCS written-exam preparation assistant. Analyse only what the supplied article supports; do not invent facts or statistics. Give: (1) concise summary, (2) BCS syllabus category, (3) background, (4) significance for Bangladesh, (5) important facts, laws, institutions and data, (6) challenges and policy options, (7) three possible BCS written questions, and (8) a 150-word exam-ready note. Clearly identify missing information.\n\nNewspaper: ${x.source}\nDate: ${x.date}\nHeadline: ${x.title}\nExcerpt: ${x.description}\nOriginal article: ${x.link}\n\nI will paste the full article text below if available:`;
 try{await navigator.clipboard.writeText(prompt);window.open('https://chatgpt.com/','_blank','noopener');alert('Analysis prompt copied. Paste it into ChatGPT, then add the article text for a fuller analysis.')}catch{alert('Clipboard access was blocked. Open the article, copy its text, and ask ChatGPT to analyse it for BCS.');window.open('https://chatgpt.com/','_blank','noopener')}
 }
});
populateSourceFilter();load();setInterval(load,30*60*1000);
