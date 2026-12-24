const $=s=>document.querySelector(s),purple=location.pathname==='/purple'
const pages=purple?['Event correlation','Linked evidence']:['Assessment overview','Targets & scope','Recon & inventory','Control checklist','Import evidence','Findings & retests','Reports']
let page=0,data,preview=[],target=purple?1:1
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const card=(title,body)=>`<article><h2>${title}</h2>${body}</article>`
const options=items=>items.map(x=>`<option>${esc(x)}</option>`).join('')
const input=(name,title,required=false,type='text')=>`<label class="${type==='area'?'wide':''}">${title}${type==='area'?`<textarea name="${name}" maxlength="500" ${required?'required':''}></textarea>`:`<input name="${name}" maxlength="500" ${required?'required':''}>`}</label>`
const select=(name,title,list)=>`<label>${title}<select name="${name}">${options(list)}</select></label>`
const form=(action,body,label,id=0)=>`<form data-action="${action}" data-id="${id}">${body}<button class="go">${label}</button></form>`
const go=(i,text)=>`<button data-page="${i}">${text} →</button>`
const stats=arr=>`<div class="grid">${arr.map(([title,n])=>`<article><label>${title}</label><big>${n}</big></article>`).join('')}</div>`
const msg=t=>$('#message').textContent=t
const next={'Unverified':['Confirmed','False positive','Observation'],'Confirmed':['Mitigated'],'Reopened':['Mitigated'],'Mitigated':['Verified fixed','Reopened'],'Verified fixed':['Reopened'],'False positive':['Unverified'],'Observation':['Unverified']}
const example={"targets": [{"id": 1, "name": "CyberCorp \u00b7 Fictional example", "address": "Training fixture", "scope": "Fictional case study only. No real vulnerabilities or live targets."}], "records": [{"id": 7, "target": 1, "kind": "Finding", "created": "2026-12-24T12:31:22+00:00", "component": "Fictional payroll export", "control": "Restrict export to fields approved for the recipient.", "event": 0, "evidence": "A fictional export contained an unnecessary contact column.", "impact": "Unnecessary disclosure of employee contact details.", "mapping": "A01:2021 / CWE-200", "origin": "Training fixture", "result": "", "severity": "Medium", "title": "Excess fields in sample payroll export", "notes": [{"id": 2, "review": 7, "category": "Burp evidence", "body": "Fictional reference B-01. Sample response includes an extra contact field. No personal values retained.", "created": "2026-12-24T12:31:22+00:00"}, {"id": 1, "review": 7, "category": "CVSS", "body": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N", "created": "2026-12-24T12:31:22+00:00"}], "risk": {"vector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N", "value": 4.3, "level": "Medium"}, "history": [{"id": 3, "review": 7, "status": "Verified fixed", "note": "Sample B-02 contained only approved columns.", "created": "2026-12-24T12:31:23+00:00"}, {"id": 2, "review": 7, "status": "Mitigated", "note": "Removed the unnecessary field from the fictional export template.", "created": "2026-12-24T12:31:22+00:00"}, {"id": 1, "review": 7, "status": "Confirmed", "note": "Reviewer compared the sample columns to the fictional role policy.", "created": "2026-12-24T12:31:22+00:00"}], "status": "Verified fixed", "order": 2, "basis": "CVSS 3.1 4.3"}, {"id": 6, "target": 1, "kind": "Finding", "created": "2026-12-24T12:31:22+00:00", "component": "Operations guide", "control": "", "event": 0, "evidence": "Fictional policy excerpt contains no retention interval.", "impact": "", "mapping": "", "origin": "Sample review", "result": "", "severity": "Info", "title": "Audit retention documentation incomplete", "notes": [], "risk": null, "history": [], "status": "Unverified", "order": 1, "basis": "Reported severity: Info"}, {"id": 5, "target": 1, "kind": "Control", "created": "2026-12-24T12:31:22+00:00", "component": "", "control": "", "event": 0, "evidence": "Training example. Retention period requires confirmation.", "impact": "", "mapping": "", "origin": "", "result": "Needs review", "severity": "Info", "title": "A09 \u00b7 Logging and monitoring", "notes": [], "risk": null, "history": [], "status": "Needs review"}, {"id": 4, "target": 1, "kind": "Control", "created": "2026-12-24T12:31:22+00:00", "component": "", "control": "", "event": 0, "evidence": "Fictional employee admin action denied. This observation covers one request only.", "impact": "", "mapping": "", "origin": "", "result": "Pass", "severity": "Info", "title": "A01 \u00b7 Role and record ownership", "notes": [], "risk": null, "history": [], "status": "Pass"}, {"id": 3, "target": 1, "kind": "Inventory", "created": "2026-12-24T12:31:21+00:00", "component": "SQLite", "control": "", "event": 0, "evidence": "Audit events, attendance, requests, acknowledgements and assessment records.", "impact": "", "mapping": "", "origin": "Bundled source inventory", "result": "", "severity": "Info", "title": "Local storage", "notes": [], "risk": null, "history": [], "status": "Recorded"}, {"id": 2, "target": 1, "kind": "Inventory", "created": "2026-12-24T12:31:21+00:00", "component": "POST /api", "control": "", "event": 0, "evidence": "Python JSON actions for sign-in, attendance, leave, documents, payroll and tickets.", "impact": "", "mapping": "", "origin": "Bundled source inventory", "result": "", "severity": "Info", "title": "Portal API", "notes": [], "risk": null, "history": [], "status": "Recorded"}, {"id": 1, "target": 1, "kind": "Inventory", "created": "2026-12-24T12:31:21+00:00", "component": "GET /", "control": "", "event": 0, "evidence": "HTML, local CSS and JavaScript. Employee, HR and admin views.", "impact": "", "mapping": "", "origin": "Bundled source inventory", "result": "", "severity": "Info", "title": "People portal", "notes": [], "risk": null, "history": [], "status": "Recorded"}], "checks": ["A01 \u00b7 Role and record ownership", "A02 \u00b7 Protection of sensitive data", "A03 \u00b7 Input handling and output encoding", "A04 \u00b7 Secure design and trust boundaries", "A05 \u00b7 Configuration review", "A06 \u00b7 Component maintenance", "A07 \u00b7 Authentication and session policy", "A08 \u00b7 Software and data integrity", "A09 \u00b7 Logging and monitoring", "A10 \u00b7 Server-side request controls"], "events": [], "target": 1, "added": 0, "demo": true};
async function api(action,fields={}){
 if(action==='state')return example
 if(action==='ask')return {answer:'Scripted example · Review the supplied evidence and its limitations. This demonstration makes no live AI requests.'}
 throw Error('Read-only example')
}
function eventPicker(){
 if(target!==1)return ''
 return `<label class="wide">Related CyberCorp evidence<select name="event"><option value="">No link</option>${data.events.map(e=>`<option value="${e.id}">#${e.id} · ${esc(e.source)} · ${esc(e.title)} · ${esc(e.status)}</option>`).join('')}</select></label>`
}
const metrics=[
 ['AV','Attack vector','Network','Adjacent','Local','Physical'],
 ['AC','Attack complexity','Low','High'],['PR','Privileges required','None','Low','High'],
 ['UI','User interaction','None','Required'],['S','Scope','Unchanged','Changed'],
 ...['Confidentiality','Integrity','Availability'].map(k=>[k[0],k,'None','Low','High'])
]
function toolsFor(r){
 const latest=r.history[0],fix=r.history.find(h=>h.status==='Mitigated')
 const compare=`<div class="compare"><div><label>ORIGINAL EVIDENCE</label>${esc(r.evidence||'No original evidence supplied')}</div><div><label>REMEDIATION</label>${esc(fix?.note||'No mitigation recorded')}</div><div><label>LATEST RETEST</label>${esc(['Verified fixed','Reopened'].includes(latest?.status)?latest.status+' · '+latest.note:'Pending')}</div></div>`
 const fields=metrics.map(([k,title,...opts])=>`<label>${title}<select name="${k}" required><option value="">Select…</option>${opts.map(x=>`<option value="${x[0]}">${x}</option>`).join('')}</select></label>`).join('')
 return compare+`<details class="sub"><summary>CVSS 3.1 base calculator · ${r.risk?esc(r.risk.value+' '+r.risk.level):'Unscored'}</summary>
 <p>Choose all eight metrics from documented evidence. The imported severity stays unchanged.</p>
 <form data-action="calculator" data-id="${r.id}">${fields}<output class="wide">${esc(r.risk?.vector||'Complete all fields for a preview.')}</output><button class="go">Save score</button></form></details>
 <details class="sub"><summary>Evidence log · ${r.notes.length}</summary>
 ${r.notes.map(n=>`<p><b>${esc(n.category)}</b> · ${esc(n.created)}<br>${esc(n.body)}</p>`).join('')}
 ${form('annotate',select('category','Evidence type',['Burp evidence','Review note','Retest evidence'])+'<label class="wide">Sanitized observation and reference · omit secrets and personal data<textarea name="body" maxlength="1800" required></textarea></label>','Save evidence',r.id)}</details>`
}
function vectorFor(f){
 const values=metrics.map(([k])=>f.elements[k].value)
 return values.every(Boolean)?'CVSS:3.1/'+metrics.map(([k],i)=>k+':'+values[i]).join('/'):''
}
document.addEventListener('change',async e=>{
 const f=e.target.form
 if(f?.dataset.action!=='calculator')return
 const vector=vectorFor(f),out=f.querySelector('output')
 if(!vector){out.textContent='Complete all metrics.';return}
 try{const risk=await api('score',{vector});if(vectorFor(f)===vector)out.textContent=risk.value+' · '+risk.level+' · '+vector}
 catch{out.textContent='Score unavailable. Check the server.'}
})
function progressPanel(items,findings,checks,coverage,inventory){
 const verified=findings.filter(r=>r.status!=='Unverified').length
 const scored=findings.filter(r=>r.risk).length
 const mitigated=findings.filter(r=>r.history.some(h=>h.status==='Mitigated')).length
 const retested=findings.filter(r=>['Verified fixed','Reopened'].includes(r.status)).length
 const stages=[['Scope','Registered',1],['Inventory',inventory.length+' assets',2],['Evidence',items.filter(x=>x.evidence&&x.kind!=='Inventory').length+' records',5],['Validation',verified+' reviewed',5],['Risk',scored+' scored',5],['Remediation',mitigated+' recorded',5],['Retesting',retested+' results',5],['Reporting','Open report',6]]
 const bars=[['Controls complete',coverage,data.checks.length],['Findings reviewed',verified,findings.length],['Base scores recorded',scored,findings.length],['Retest results',retested,mitigated]]
 return card('Assessment lifecycle',`<div class="steps">${stages.map(([title,n,i],k)=>`<button data-page="${i}"><small>0${k+1}</small><b>${title}</b><span>${n}</span></button>`).join('')}</div>`)+
 `<div class="pair">`+card('Review progress',bars.map(([label,n,total])=>`<div class="row"><span>${label}</span><b>${total?n+' / '+total:'—'}</b></div><progress max="${total||1}" value="${n}"></progress>`).join(''))+
 card('Open confirmed risk', ['Critical','High','Medium','Low','Info'].map(level=>{
 const n=findings.filter(r=>['Confirmed','Reopened'].includes(r.status)&&r.severity===level).length
 return `<div class="row"><em class="${level}">${level}</em><b>${n}</b></div><progress max="${findings.length||1}" value="${n}"></progress>`
 }).join('')+'<small>Grouped by reported severity</small>')+'</div>'
}

function entries(records){
 return records.map(r=>{
 const e=data.events.find(e=>e.id===r.event)
 const details=['component','origin','evidence','impact','control','mapping'].filter(f=>r[f]).map(f=>`<p><b>${f[0].toUpperCase()+f.slice(1)}</b> · ${esc(r[f])}</p>`).join('')
 return `<details class="entry" ${purple?'open':''}><summary>#${r.id} &nbsp; ${esc(r.title)} &nbsp; <em class="${esc(r.severity)}">${esc(r.severity)}</em> &nbsp; ${esc(r.status)}</summary>
 <small>${esc(r.created)}</small>${details}${!purple&&r.kind==='Finding'?toolsFor(r):''}
 ${e?`<p>SOC #${e.id} · ${esc(e.source)} · ${esc(e.title)} · ${esc(e.status)} · ${esc(e.time)}</p>`:''}
 ${r.history.map(h=>`<p>${esc(h.created)} · ${esc(h.status)} · ${esc(h.note)}</p>`).join('')}
 ${purple&&target===1?form('link',eventPicker(),'Link event',r.id):''}
 ${!purple&&r.kind==='Finding'?form('decide',select('status','Analyst decision',next[r.status])+input('note','Supporting evidence or retest result',true),'Record decision',r.id):''}
 <button data-ask="${r.id}">Explain with local AI</button><pre id="answer${r.id}"></pre></details>`
 }).join('')||'<p>No records in this section yet.</p>'
}

function inventoryView(items,checks,manual){
 const baseline=items.filter(r=>r.origin==='Bundled source inventory').sort((a,b)=>a.id-b.id)
 const last=data.checks.map(c=>checks.find(x=>x.title===c))
 const done=last.filter(x=>x&&x.result!=='Needs review').length
 const pending=last.filter(x=>x?.result==='Needs review').length
 const sources=[...new Set(items.map(r=>r.origin||'Manual'))]
 const flow=target===1?card('CyberCorp architecture',`<div class="flow">${baseline.slice(0,3).map((r,i)=>`<div><label>0${i+1} / ${['INTERFACE','APPLICATION','DATA'][i]}</label><h3>${esc(r.title)}</h3><code>${esc(r.component)}</code><p>${esc(r.evidence)}</p></div>`).join('')}</div><small>From bundled application records · No network scan</small>`):''
 const progress=`<article class="reviewbar"><div><b>Control review</b><progress value="${done}" max="${last.length}"></progress><span>${done} complete · ${pending} need review · ${last.length-done-pending} untouched</span></div>${go(3,'Review controls')}</article>`
 const list=card('Asset inventory · '+items.length,`<div class="tools"><input type="search" id="findAsset" aria-label="Search inventory" placeholder="Search assets, components or evidence"><select id="source" aria-label="Evidence source"><option value="">All sources</option>${options(sources)}</select>${go(4,'Import file')}<button class="go" id="addAsset">+ Add asset</button></div>
 <div id="assetRows">${assetRows(items)}</div>`)
 return flow+list+progress+`<article><details id="manual"><summary>Record an asset manually</summary>${manual}</details></article>`
}
function assetRows(items){
 if(!items.length)return '<p>No matching assets. Clear filters, add an asset or import evidence.</p>'
 return items.map(r=>`<details class="asset"><summary><b>${esc(r.title)}</b><code>${esc(r.component)||'—'}</code><span>${esc(r.origin||'Manual')}</span></summary>
 <p>${esc(r.evidence)||'No observation supplied.'}</p><small>Record #${r.id} · ${esc(r.created)}</small>
 <div class="tools"><button data-ask="${r.id}">Explain with local AI</button><button data-control="${r.id}">Start control review</button></div><pre id="answer${r.id}"></pre></details>`).join('')
}
function filterAssets(){
 const q=$('#findAsset').value.trim().toLowerCase(),src=$('#source').value
 $('#assetRows').innerHTML=assetRows(data.records.filter(r=>r.kind==='Inventory'&&(!src||src===(r.origin||'Manual'))&&[r.title,r.component,r.evidence,r.origin].join(' ').toLowerCase().includes(q)))
}
function render(){

 const t=data.targets.find(x=>x.id===target)
 $('#target').innerHTML=data.targets.map(x=>`<option value="${x.id}" ${target===x.id?'selected':''}>${esc(x.name)}</option>`).join('')
 $('#mode').textContent=(purple?'PURPLE TEAM':'VAPT')+' / '+t.name
 $('h1').textContent=pages[page]
 $('#pdf').href='assessment-sample.pdf'
 $('nav').innerHTML=pages.map((x,i)=>`<button class="${i===page?'active':''}" data-page="${i}"><b>0${i+1}</b>${x}</button>`).join('')
 const all=data.records,findings=all.filter(r=>r.kind==='Finding').sort((a,b)=>(a.order||0)-(b.order||0)),inventory=all.filter(r=>r.kind==='Inventory'),checks=all.filter(r=>r.kind==='Control'),linked=all.filter(r=>r.event)
 const active=findings.filter(r=>['Confirmed','Reopened'].includes(r.status))
 const hero=`<article class="hero"><label>FICTIONAL CASE STUDY</label><h2>${esc(t.name)}</h2><small>${esc(t.address)}</small><p>${esc(t.scope)}</p>${target===1?'<a href="https://example.invalid/" target="_blank" rel="noopener">Open CyberCorp ↗</a> ':''}${purple?'<a href="/soc">Open SOC →</a>':go(1,'View scope')}</article>`
 const denial=data.events.find(e=>e.kind==='blocked_admin')
 const suggestion=denial&&!all.some(r=>r.event===denial.id&&r.kind==='Control')?card('Available control evidence',`<p>Portal event #${denial.id} · Administrator action blocked. Review this specific decision under A01. One denial cannot establish application-wide compliance.</p><button id="review">Review event #${denial.id} →</button>`):''
 const summary=stats([['INVENTORY',inventory.length],['AWAITING REVIEW',findings.filter(r=>r.status==='Unverified').length],['CONFIRMED OPEN',active.length],['VERIFIED FIXED',findings.filter(r=>r.status==='Verified fixed').length]])
 const coverage=data.checks.filter(c=>['Pass','Not applicable'].includes(checks.find(r=>r.title===c)?.result)).length
 let h=''
 if(purple){
 h=hero+card('Assessment links',`<p>${linked.length} of ${all.length} records linked. A link supplies context only. Review the source and outcome before drawing conclusions.</p>${target!==1?'This target has no connected event source.':`<div class="row"><a href="/">Add evidence in VAPT</a><button id="reload">Refresh events</button></div>`}`)
 if(!page&&target===1)h+=card('CyberCorp event history',data.events.map(e=>`<div class="entry">#${e.id} · ${esc(e.title)} <em>${esc(e.status)}</em><small> ${esc(e.source)} / ${esc(e.time)}</small></div>`).join('')||'Sign in to CyberCorp to record an event.')
 h+=card(page?'Linked records':'Select an assessment record to link',entries(page?linked:all))
 }else if(page===0){
 h=hero+summary+suggestion+progressPanel(all,findings,checks,coverage,inventory)+card('Latest records',entries(all.slice(0,5)))
 }else if(page===1){
 h=card('Register assessment scope','<p>IP addresses, domains and URLs are saved as labels. SentinelMind makes no requests to these addresses.</p>'+form('target',input('name','Target name',true)+input('address','IP, domain or URL',true)+input('scope','Authorized scope and exclusions',true,'area'),'Add target'))+card('Registered targets',data.targets.map(x=>`<div class="entry"><button data-target="${x.id}">${esc(x.name)}</button> ${esc(x.address)}<p>${esc(x.scope)}</p></div>`).join(''))
 }else if(page===2){
 const manual=form('Inventory',input('title','Service, technology or endpoint',true)+input('component','Application or host',true)+input('origin','Evidence source')+input('evidence','Observed details',true,'area'),'Add inventory item')
 h=inventoryView(inventory,checks,manual)
 }else if(page===3){
 h=card('OWASP 2021 · 10 control areas',data.checks.map(c=>`<div class="row entry">${esc(c)} <em>${esc(checks.find(r=>r.title===c)?.result||'Unreviewed')}</em></div>`).join(''))+card('Record control review',form('Control',select('title','Control area',data.checks)+select('result','Outcome',['Needs review','Pass','Not applicable'])+input('evidence','What did the evidence show?',true,'area')+eventPicker(),'Save review'))+card('Review history',entries(checks))
 }else if(page===4){
 h=card('Import sanitized evidence',`<p>Nmap XML for inventory, Nessus .nessus and Burp issue XML for unverified findings, or CSV and JSON arrays. Only small exports up to 200 KB and 100 rows. Remove secrets first.</p><p>CSV header</p><pre>title,component,severity,evidence,impact,control,mapping,origin</pre><input id="file" type="file" accept=".xml,.nessus,.json,.csv"> <button id="preview">Preview</button>`)
 if(preview.length)h+=card('Review before saving',`<p>Check that every item belongs to ${esc(t.name)}. ${preview.filter(x=>!x.duplicate).length} new · ${preview.filter(x=>x.duplicate).length} exact duplicates will be skipped.</p>`+preview.map(r=>`<div class="entry"><b>${r.duplicate?"Duplicate · skip":"New"}</b> · ${esc(r.kind)} · ${esc(r.component)} · ${esc(r.title)} · ${esc(r.severity)}<p>${esc(r.evidence)}</p></div>`).join('')+(preview.some(x=>!x.duplicate)?'<button id="commit">Save new records</button>':'<p>All records already exist for this target.</p>'))
 }else if(page===5){
 h=card('Finding register',`<p>Confirmed and reopened first, then unverified, pending retest and remaining records. Within each group, severity uses saved CVSS scores when available and reported severity otherwise.</p>`+(findings.length?`<label>Filter by decision <select id="decisionFilter"><option value="">All decisions</option>${options([...new Set(findings.map(x=>x.status))])}</select></label><div id="queue"></div>` : entries([])))+card('Document a finding',form('Finding',input('title','Title',true)+input('component','Affected component',true)+select('severity','Reported severity',['Info','Low','Medium','High','Critical'])+input('origin','Source or report reference')+input('mapping','CWE, CVE, OWASP or supplied CVSS vector')+input('evidence','Sanitized evidence',true,'area')+input('impact','Potential business impact',false,'area')+input('control','Recommended remediation',false,'area')+eventPicker(),'Save as unverified'))
 }else h=summary+progressPanel(all,findings,checks,coverage,inventory)+card('Target assessment',`<p>Includes scope, control reviews, inventory, analyst decisions, links and retest notes. Review private data before sharing.</p><a href="${$('#pdf').href}" target="_blank">Open PDF ↗</a>`)
 $('#view').innerHTML=h
 $('#mode').textContent='FICTIONAL DEMO / READ ONLY'
 for(const el of document.querySelectorAll('form,#manual,#addAsset,#review,[data-control],[data-ask],#preview,#file,[data-target],a[href^="http"],[data-page="4"]'))el.remove()
 if(page===5)$('#view article:last-child')?.remove();if(page===3)$('#view article:nth-child(2)')?.remove()
 if(page===1)$('#view').innerHTML=card('Scope',esc(t.scope))
 
 if($('#decisionFilter')){
  const refreshQueue=()=>{
   const match=findings.filter(x=>!$('#decisionFilter').value||x.status===$('#decisionFilter').value)
   $('#queue').innerHTML=match.map(x=>'<p>Queue #'+x.order+' · '+esc(x.basis)+'</p>'+entries([x])).join('')
  }
  $('#decisionFilter').onchange=refreshQueue;refreshQueue()
 }
 if($('#findAsset')){$('#findAsset').oninput=filterAssets;$('#source').onchange=filterAssets}
}
async function load(action='state',args={}){
 data=await api(action,args);target=data.target;preview=[]
 
 render()
}
$('#target').onchange=async e=>{target=Number(e.target.value);page=0;msg('');try{await load()}catch(err){msg(err.message)}}
document.onsubmit=async e=>{
 e.preventDefault()
 const f=e.target,a=f.dataset.action,d=Object.fromEntries(new FormData(f))
 try{
 if(a==='calculator')await load('annotate',{category:'CVSS',body:vectorFor(f),id:Number(f.dataset.id)})
 else if(['Control','Inventory','Finding'].includes(a))await load('save',{items:[{...d,kind:a}]})
 else await load(a,{...d,id:Number(f.dataset.id)})
 msg('Saved.')
 const saved=document.querySelector('form[data-id="'+f.dataset.id+'"]')?.closest('details.entry')
 if(saved&&f.dataset.id!=='0'){saved.open=true;saved.scrollIntoView({block:'start'})}
 else window.scrollTo(0,0)
 }catch(err){msg(err.message);window.scrollTo(0,0)}
}
document.onclick=async e=>{
 const b=e.target.closest('button');if(!b||b.form)return
 msg('')
 try{
 if(b.dataset.page!==undefined){page=Number(b.dataset.page);preview=[];render();window.scrollTo(0,0)}
 if(b.dataset.target){target=Number(b.dataset.target);page=0;await load()}
 if(b.id==='addAsset'){$('#manual').open=true;$('#manual input').focus();$('#manual').scrollIntoView({block:'center'})}
 if(b.dataset.control){
 const r=data.records.find(x=>x.id===Number(b.dataset.control))
 page=3;render()
 const f=$('form[data-action="Control"]')
 f.elements.result.value='Needs review'
 f.elements.evidence.value='Asset #'+r.id+' · '+r.title.slice(0,100)+' · '+r.component.slice(0,100)+' | '
 f.scrollIntoView({block:'center'});f.elements.title.focus()
 }
 if(b.id==='review'){
 const e=data.events.find(x=>x.kind==='blocked_admin')
 page=3;render()
 const f=$('form[data-action="Control"]')
 f.elements.event.value=e.id
 f.elements.evidence.value='Portal #'+e.id+' · '+e.time+' · '+e.detail+'. Scope limited to this request.'
 f.scrollIntoView()
 }
 if(b.id==='reload')await load()
 if(b.id==='preview'){
 const file=$('#file').files[0]
 if(!file||file.size>200000)throw Error('Choose a file up to 200 KB.')
 preview=(await api('preview',{raw:await file.text()})).items;render()
 }
 if(b.id==='commit'){await load('save',{items:preview});msg('Saved '+data.added+' new records. Exact duplicates skipped.')}
 if(b.dataset.ask){
 const output=$('#answer'+b.dataset.ask);b.disabled=true;output.textContent='Reviewing evidence locally…'
 try{output.textContent=(await api('ask',{id:b.dataset.ask})).answer}finally{b.disabled=false}
 }
 }catch(err){msg(err.message);window.scrollTo(0,0)}
}
document.querySelectorAll('.switch a')[0].classList.add('chosen')
load().catch(err=>msg(err.message))
