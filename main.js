const $=s=>document.querySelector(s), view=$('#view'), demo=location.port!=='8501'||location.hostname!=='127.0.0.1'
const pages=['Security overview','Live events','Investigations','AI analyst','Vulnerabilities','MITRE ATT&CK','Detection coverage','Remediation','Reports','Simulation lab','System settings','About']
let data,models=[],page=0,id=0,term='',enabled=false
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(name,action,n=0)=>`<button data-act="${action}" data-id="${n}">${name}</button>`
const card=(title,body)=>`<article><h2>${title}</h2>${body}</article>`
const weight={Critical:15,High:10,Medium:5,Low:2,Info:0}
const api=async(action,args={})=>{
 const res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...args})})
 if(!res.ok)throw Error('Request rejected. Check the input and refresh.')
 return res.json()
}
function table(events){
 if(!events.length)return '<p>No matching records. Open the simulation lab or sign in to CyberCorp.</p>'
 return `<table><tr><th>ID / UTC</th><th>Event</th><th>Origin</th><th>Severity</th><th>Status</th></tr>${events.map(e=>`<tr><td>#${e.id} · ${e.time.slice(11,19)}</td><td>${btn(esc(e.title),'detail',e.id)}</td><td>${e.source}</td><td><em class="${e.level}">${e.level}</em></td><td>${e.status}</td></tr>`).join('')}</table>`
}
function render(){
 const events=data.events, rules=data.rules, findings=events.filter(e=>e.level!='Info'),open=findings.filter(e=>e.status==='Open')
 const sims=events.filter(e=>e.source==='Simulation'), count=sims.filter(e=>e.level!='Info').length
 const coverage=sims.length?Math.round(100*count/sims.length)+'%':'—'
 const score=Math.max(0,100-open.reduce((n,e)=>n+weight[e.level],0))
 const metrics=[['EVENTS',events.length,'All sources'],['OPEN FINDINGS',open.length,findings.length+' total findings'],['COVERAGE',coverage,count+' / '+sims.length+' simulations'],['LAB HEALTH',events.length?score+'/100':'—','Based on open risk']]
 $('h1').textContent=demo&&page===1?'Sample events':pages[page]
 $('nav').innerHTML=pages.map((p,i)=>`<button class="${i===page?'active':''}" data-act="page" data-id="${i}"><b>${String(i+1).padStart(2,'0')}</b>${p}</button>`).join('')
 $('#status').textContent=demo?'● SAMPLE DATA ONLY':models.length?'● OLLAMA AVAILABLE':'● RULES ONLY'
 const selected=events.find(e=>e.id===id)
 const r=rules[selected?.kind]
 const sorted=[...findings].sort((a,b)=>weight[b.level]-weight[a.level])
 let html=''
 if(page===0){
 const end=demo?Date.parse(events[0].time):Date.now(),bins=Array(24).fill(0)
 for(const e of events){const age=Math.floor((end-Date.parse(e.time))/3600000);if(age>=0&&age<24)bins[23-age]++}
 html=`<div class="grid">${metrics.map(m=>`<article><label>${m[0]}</label><big>${m[1]}</big><small>${m[2]}</small></article>`).join('')}</div><div class="pair">`+
 card('Event activity  /  24 h',`<div class="bars">${bins.map((n,i)=>`<div title="${23-i}h ago · ${n} events" style="height:${100*n/Math.max(...bins,1)}%"></div>`).join('')}</div><div class="row"><span>23h ago</span><span>12h</span><span>Latest</span></div>`)+
 card('Open risk',Object.keys(weight).slice(0,4).map(l=>{const n=open.filter(e=>e.level===l).length;return `<div class="row"><span>${l}</span>${n}</div><progress value="${n}" max="${open.length||1}"></progress>`}).join(''))+'</div>'+
 card('Recent activity',table(events.slice(0,6))+`<br>${btn('All events →','page',1)} ${btn('Simulation lab →','page',9)}`)
 }
 if(page===1)html=card('Event stream',`<input id="search" placeholder="Search title, source, date…" value="${esc(term)}"><div id="results"></div>`)
 if(page===2){
 html=card('Incident queue',table(findings))
 if(selected){
 const e=selected
 html=card('#'+id+' / '+esc(e.title),`<em>${e.source}</em> ${e.status}<p>${e.time} · ${e.actor} · ${esc(e.detail)}</p>`+
 (r?`<p>${r[2]} · CWE-${r[3]} · OWASP 2021 ${r[6]}</p><b>Potential impact</b><p>${r[5]}</p><b>Recommended control</b><p>${r[4]}</p>`:'')+
 btn('Ask analyst','page',3)+' '+(!demo&&e.status==='Open'?btn('Mark mitigated','mitigate',id):'')+
 (!demo&&e.source==='Simulation'&&e.status==='Mitigated'?btn('Run mock retest','retest',id):''))+
 card('Related timeline',table(events.filter(x=>x.id===(e.parent||id)||x.parent===(e.parent||id)).reverse()))+html
 }}
 if(page===3)html=card(demo?'Example investigation · scripted':'Evidence assistant',`<select id="scope"><option value="0">Recent records</option>${events.map(e=>`<option value="${e.id}" ${id===e.id?'selected':''}>#${e.id} ${esc(e.title)}</option>`).join('')}</select>
 <select id="model">${models.map(m=>`<option>${esc(m)}</option>`).join('')}<option value="">Rules only</option></select><textarea id="q" aria-label="Question">Explain the evidence and the recommended control.</textarea>${btn(demo?'View example':'Investigate','ask')}<pre id="answer"></pre>`)
 if(page===4)html=card('Prioritized findings',table(sorted))+(!demo?card('Import sanitized findings','<p>JSON array or simple CSV with title,severity columns. Up to 100 records. No private data.</p><input type="file" id="file" accept=".csv,.json"> '+btn('Import','import')):'')
 if(page===5)html=card('Candidate technique · T1110 Brute Force','<p>Repeated failures can indicate guessing. They do not prove intent. Only matching sign-in alerts are listed.</p>'+table(events.filter(e=>e.kind==='login'&&e.level!=='Info')))
 if(page===6)html=card('Detection coverage · '+coverage,`<p>${count} detected / ${sims.length-count} missed. Only labeled simulations count. False positives require reviewed benign samples and are not measured.</p>`+table(sims))
 if(page===7)html=card('Control verification','<p>Select a finding to record mitigation. Scripted retests compare mock decisions only.</p>'+table(findings))
 if(page===8)html=card('Assessment package','<p>PDF summary, all findings, supporting evidence and available retest results.</p><a href="'+$('#pdf').href+'" target="_blank">Open assessment ↗</a> '+(demo?'':'<a download href="/events.json">Export private JSON</a>'))
 if(page===9)html=card('Controlled scenarios',demo?'Explore the recorded scenarios below. Public playback uses fixed examples.':'<p>No payloads or real changes. The API volume scenario starts without a matching detector.</p><label><input id="enabled" type="checkbox" '+(enabled?'checked':'')+'> Enable API volume rule</label>')+
 Object.entries(rules).map(([k,r])=>card(r[0],`<div class="row"><span>${r[2]} / CWE-${r[3]}</span>${demo?btn('See sample','detail',sims.find(e=>e.kind===k)?.id):btn('Run simulation','run',k)}</div>`)).join('')
 if(page===10)html=card('Runtime',demo?'Static demonstration · offline sample data':`<p>${data.ram}</p><p>Windows metadata / ${data.monitor}</p>${data.monitor==='Off'?btn('Enable read-only sampling','monitor'):''}<p>Local models / ${esc(models.join(', ')||'None available')}</p>${btn('Refresh models','models')}`)
 if(page===11)html=card('SentinelMind AI','<p>CyberCorp · Educational purple team lab. All employee records are fictional.</p><p>Health starts at 100. Each open critical, high, medium or low finding subtracts 15, 10, 5 or 2 points. Minimum 0. This is a teaching metric, not a security certification.</p><p>Click event titles to investigate. Model answers require human review.</p>')
 view.innerHTML=html
 if(page===1){
 const filter=()=>$('#results').innerHTML=table(events.filter(e=>JSON.stringify(e).toLowerCase().includes(term.toLowerCase())))
 $('#search').oninput=e=>{term=e.target.value;filter()};filter()
 }
}
document.onclick=async evt=>{
 const b=evt.target.closest('[data-act]');if(!b)return
 const {act,id:n}=b.dataset
 try{
 if(act==='page'){page=+n;if(page!==3)id=0}
 else if(act==='detail'){page=2;id=+n}
 else if(act==='ask'){
 const i=+$('#scope').value,e=data.events.find(e=>e.id===i)||data.events[0],output=$('#answer')
 output.textContent='Retrieving evidence…'
 output.textContent=demo?`Scripted sample · #${e.id} / ${e.time}\n${e.title}. ${data.rules[e.kind]?.[4]||'Review the recorded decision'}.`:(await api('ask',{id:i,q:$('#q').value,model:$('#model').value})).answer
 return
 }else if(!demo){
 if(act==='models'){models=await (await fetch('/models')).json()}
 else if(act==='run'){enabled=$('#enabled').checked;data=await api('run',{kind:n,enabled});id=data.events[0].id;page=2}
 else if(act==='import'){
 const f=$('#file').files[0];if(!f||f.size>50000)throw Error('Select a file under 50 KB.')
 const raw=(await f.text()).trim()
 data=await api('import',{items:f.name.endsWith('.json')?JSON.parse(raw):raw.split(/\r?\n/).slice(1).map(line=>{const [title,severity]=line.split(',');return {title,severity}})})
 }else data=await api(act,{id:+n})
 }
 render();window.scrollTo(0,0)
 }catch(err){alert(err.message)}
}
$('#mode').textContent=demo?'CYBERCORP   /   FICTIONAL DEMO':'CYBERCORP   /   LOCAL LAB'
$('#pdf').href=demo?'sample.pdf':'/report.pdf'
async function start(){
 data=demo?window.sample:await api('state')
 render()
 if(!demo){
 fetch('/models').then(r=>r.json()).then(m=>{models=m;if(page===0)render()})
 setInterval(async()=>{try{
 data=await api('state')
 $('#mode').textContent='CYBERCORP   /   LOCAL LAB'
 if([0,2,5,6,7,10].includes(page))render()
 if(page===1)$('#search').oninput()
 }catch{$('#mode').textContent='DISCONNECTED / LAST KNOWN DATA'}},3000)
 }}
start()
