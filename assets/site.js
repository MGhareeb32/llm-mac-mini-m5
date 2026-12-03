const $=id=>document.getElementById(id);
const e=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const trialLink=(id,label)=>`<a href="#matrix/${e(id)}">${e(label)}</a>`;
const siteTitle=document.title;
const models=Object.fromEntries(study.models.map(m=>[m.id,m]));
const modelOrder=Object.keys(models);
const name=id=>models[id]?.label??id;
function orderedModels(ids){
 const included=new Set(ids);
 return modelOrder.filter(id=>included.has(id));
}
const modelChip=(label,place)=>`<span class="model-chip chip-${e(place)}" title="${e(place)} model">${e(label)}</span>`;
const modelBadge=id=>modelChip(name(id),models[id].where);
const tasks=study.areas.flatMap(area=>area.tasks.map(t=>({...t,area})));
const mach=study.machines;
const select=(id,label,options,value)=>`<label>${e(label)}<select class="field" id="${id}">${options.map(([key,text])=>`<option value="${e(key)}"${String(key)===String(value)?' selected':''}>${e(text)}</option>`).join('')}</select></label>`;
function groupedTable(heads,groups){
 const bodies=groups.map(({label,rows})=>{
  const title=label?`<tr class="group-title"><th scope="rowgroup" colspan="${heads.length}">${e(label)}</th></tr>`:'';
  return `<tbody>${title}${rows.map(row=>`<tr>${row.map(v=>`<td>${v??'—'}</td>`).join('')}</tr>`).join('')}</tbody>`;
 }).join('');
 return `<div class="scroll table-glass" tabindex="0" aria-label="Scrollable comparison"><table><thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>${bodies}</table></div>`;
}
const table=(heads,rows)=>groupedTable(heads,[{rows}]);
const tag=label=>`<span class="tag ${e(label)}">${e(label)}</span>`;
function prepareSlides(initial = 0){
 const panes=[...$('main').querySelectorAll(':scope > .slide')];
 const bar=document.createElement('div');
 bar.className='slide-nav tab-strip glass';
 bar.setAttribute('role','group');
 bar.setAttribute('aria-label','Slides in this section');
 const activate=index=>{
  panes.forEach((pane,i)=>{
   pane.hidden=i!==index;
   bar.children[i].setAttribute('aria-pressed',String(i===index));
  });
 };
 panes.forEach((pane,i)=>{
  const button=document.createElement('button');
  button.className='segment';
  button.textContent=pane.getAttribute('aria-label');
  pane.id='slide-'+i;
  button.setAttribute('aria-controls',pane.id);
  button.onclick=()=>activate(i);
  bar.append(button);
 });
 panes[0].before(bar);
 activate(initial);
 return bar;
}
const workloadLabels = {
 gameplay:'Gameplay code', agents:'Agent roles', research:'Research', writing:'Writing',
 render:'Rendering', ui:'UI', art:'Art', '3d':'3D', sfx:'Sound', video:'Video'
};
function workloadTabs(id, panelId, value, onChange){
 const options=study.areas.map(a=>[a.id,workloadLabels[a.id]||a.title]);
 const bar=$(id), panel=$(panelId);
 bar.setAttribute('role','tablist');
 bar.setAttribute('aria-label','Workload');
 panel.setAttribute('role','tabpanel');
 panel.tabIndex=0;
 bar.innerHTML=options.map(([key,label])=>
  `<button class="segment" role="tab" id="${id}-${key}" data-workload="${e(key)}" aria-controls="${panelId}">${e(label)}</button>`
 ).join('');
 const buttons=[...bar.children];
 function activate(button){
  for(const tab of buttons){
   const active=tab===button;
   tab.setAttribute('aria-selected',String(active));
   tab.tabIndex=active?0:-1;
  }
  panel.setAttribute('aria-labelledby',button.id);
  onChange(button.dataset.workload);
 }
 buttons.forEach((button,i)=>{
  button.onclick=()=>activate(button);
  button.onkeydown=event=>{
   const next={ArrowLeft:(i+buttons.length-1)%buttons.length,ArrowRight:(i+1)%buttons.length,Home:0,End:buttons.length-1}[event.key];
   if(next===undefined)return;
   event.preventDefault();
   buttons[next].focus();
   activate(buttons[next]);
  };
 });
 activate(buttons.find(b=>b.dataset.workload===value)||buttons[0]);
}
function score(value){
 const text=String(value??'');
 const triple=/^(\d+)\/(\d+)\/(\d+)$/.exec(text);
 if(triple)return triple.slice(1).reduce((sum,n)=>sum+Number(n),0)/15;
 const fraction=/^(\d+(?:\.\d+)?)\s*\/\s*(\d+)(?:$| \(ui only\))/.exec(text);
 return fraction?Number(fraction[1])/Number(fraction[2]):null;
}
function graded(run){
 if(!run)return null;
 return score(run.score)??(run.score==='pass'?1:run.score==='fail'?0:null);
}
function comparisonCells(labels,values,lower=false){
 const valid=values.filter(Number.isFinite);
 const bestValue=lower?Math.min(...valid):Math.max(...valid);
 const worstValue=lower?Math.max(...valid):Math.min(...valid);
 return labels.map((label,i)=>{
  if(!Number.isFinite(values[i]))return e(label??'—');
  const winner=values[i]===bestValue;
  const tone=winner?'leading':values[i]===worstValue?'trailing':'middle';
  const element=winner?'strong':'span';
  return `<${element} class="number ${tone}">${e(label)}</${element}>`;
 });
}
function scoreCells(runs){
 const hasRatings=runs.some(x=>x&&score(x.score)!==null);
 return comparisonCells(runs.map(x=>x?.score),runs.map(x=>hasRatings?score(x?.score):graded(x)));
}
function best(t,id){
 const runs=t.attempts.filter(x=>x.model===id);
 const rated=runs.filter(x=>score(x.score)!==null);
 return (rated.length?rated:runs).sort((a,b)=>(graded(b)??-1)-(graded(a)??-1))[0];
}
function jobCost(job,model){
 const parts=(jobParts[job]||[]).map(id=>studyCharges[id]).filter(part=>Object.hasOwn(part.usd,model));
 const local=models[model].where==='local';
 const amount=parts.length?parts.reduce((sum,part)=>sum+part.usd[model],0):local?0:null;
 const estimated=parts.some(part=>part.estimated);
 let label=amount==null?'Unpriced':(estimated?'≈':'')+unitPrice(amount);
 if(job==='browser3d'&&model==='opus')label+=' tracked';
 const breakdown=parts.map(part=>part.label+' '+(part.estimated?'≈':'')+unitPrice(part.usd[model])).join(' + ');
 const note=breakdown||(local?'All model inference ran locally. Mac hardware and electricity are separate.':'The study recorded usage without a dollar price.');
 return {amount,estimated,label,note};
}
function taskSpend(task,costs){
 if(costs.some(cost=>cost.amount==null))return 'Study total · Unpriced';
 const total=costs.reduce((sum,cost)=>sum+cost.amount,0);
 const label=task.id==='planning'?'Parent job':'All models';
 return label+' · '+(costs.some(cost=>cost.estimated)?'≈':'')+unitPrice(total);
}
function scoreCost(score,amount,title){
 return `${score}<sub class="score-cost" title="${e(title)}">${amount}</sub>`;
}
const projectName=project=>project.id==='browser3d'?'3D asset browser':'Animation editor';
function projectResults(project){
 const title=projectName(project);
 const total=project.total;
 const totals=project.runs.map(run=>run.passed);
 const ratings=comparisonCells(totals.map(value=>value+'/'+total),totals);
 const costs=project.runs.map(run=>jobCost(project.id,run.model));
 const amounts=comparisonCells(costs.map(c=>c.label),costs.map(c=>c.amount),true);
 const results=project.runs.map((run,i)=>{
  const {outcome}=run;
  const demo='#projects/'+project.id+'/'+run.id;
  const cost=costs[i],stages=projectStages[project.id][run.model];
  const scope=stages===1?'1 recorded stage':stages+' recorded stages';
  return `<a class="project-result pick-row" href="${e(demo)}" target="_blank" rel="noopener" aria-label="Open ${e(title)} by ${e(name(run.model))}, ${e(cost.label)} in API usage across ${e(scope)} (new tab)"><div class="sectionline">${modelBadge(run.model)}<span class="project-score">${scoreCost(ratings[i],amounts[i],cost.note)}</span></div><p>${e(outcome)}</p><div class="project-action"><small>${e(run.id)} · ${e(scope)}</small><span>Open project ↗</span></div></a>`;
 }).join('');
 return `<section class="glass panel project"><h2>${title}</h2><p>${e(project.goal)}</p><div class="pick-list">${results}</div><p class="small job-note"><b>Opus</b> · ${e(jobCost(project.id,'opus').note)}. ${e(costNotes[project.id]||'')}</p></section>`;
}
function projectViewer(project,run){
 const src=run.site+'/index.html?v=polish1';
 const title=projectName(project);
 document.title=title+' · '+name(run.model)+' | '+siteTitle;
 $('main').innerHTML=`<section class="demo-frame"><div class="demo-toolbar glass"><div>${modelBadge(run.model)} <span>${e(title)}</span></div><a class="action" href="#projects">← Agent Projects</a></div><iframe src="${e(src)}" title="${e(title+' by '+name(run.model))}" allowfullscreen></iframe></section>`;
}
function projects(){
 $('main').innerHTML=`<section class="slide project-slide"><p class="slide-note glass">Scores show each model’s best graded build. Prices include API usage across its recorded stages, branches and reviews. ≈ marks a study-rate estimate. Mac hardware and electricity are separate.</p><div class="project-columns">${study.scenarios.map(projectResults).join('')}</div></section>`;
}
let selectedRole='task';
let matrixArea='gameplay';
let machineMode='hardware';
const ompRoles = [
 {id:'main', label:'main', model:'opus', purpose:'Coordinate a whole project.', projects:['browser3d','vrm']},
 {id:'plan', label:'plan', model:'opus', purpose:'Plan a change before implementing it.', examples:['planning','e4-lockstep']},
 {id:'task', label:'task', model:'sonnet', purpose:'Delegate a code change. The study recommends Sonnet across small edits and repo-wide work.', examples:['omp-edit','p7-color','e4-rename','e4-perf','e4-helpers','e4-lockstep']},
 {id:'vision', label:'vision / advisor', model:'opus', purpose:'Review screenshots for real defects.', examples:['e2-review','ui-review']},
 {id:'smol', label:'smol', model:'haiku', purpose:'Handle a short writing or lookup job. The local option depends on the job.', examples:['p1-commit','scout']},
 {id:'commit', label:'commit', model:'haiku', purpose:'Write a commit message from a diff.', examples:['p1-commit']},
 {id:'scout', label:'scout', model:'haiku', purpose:'Trace a code path with read-only tools.', examples:['scout']}
];
const exampleNames={
 'planning':'Plan a multiplayer lockstep change','e4-lockstep':'Implement the first lockstep step',
 'omp-edit':'Edit two files','p7-color':'Add color helpers to one C file','e4-rename':'Rename a setting across four files',
 'e4-perf':'Find and fix performance problems','e4-helpers':'Extract duplicated helpers',
 'e2-review':'Review three game screens','ui-review':'Review a dropdown menu',
 'p1-commit':'Summarize a 25K-token diff','scout':'Trace the backtick keypress'
};
function localTieModels(role){
 const examples=(role.examples||[]).map(id=>tasks.find(t=>t.id===id));
 if(!examples.length||!examples.every(t=>t?.winner==='tie'&&t.local?.model))return [];
 return orderedModels(examples.map(t=>t.local.model));
}
function roleExample(id){
 const t=tasks.find(t=>t.id===id);
 const verdict={tie:'Tie · prefer Mac',cloud:'Cloud wins',local:'Mac wins'}[t.winner];
 return `<a class="example-row pick-row" href="#matrix/${e(id)}"><span>${e(exampleNames[id])}</span><span class="tag ${e(t.winner)}">${verdict}</span><span aria-hidden="true">→</span></a>`;
}
function roleCard(role){
 const examples=role.projects?role.projects.map(id=>{
  const project=study.scenarios.find(s=>s.id===id);
  const run=project.runs.find(r=>r.model===role.model);
  const label=id==='browser3d'?'Build a 3D asset browser':'Build an animation editor';
  return `<a class="example-row pick-row" href="#projects/${e(id)}/${e(run.id)}" target="_blank" rel="noopener" aria-label="${label} with ${e(name(role.model))} (new tab)"><span>${label}</span><span aria-hidden="true">↗</span></a>`;
 }).join(''):role.examples.map(roleExample).join('');
 const local=localTieModels(role);
 const recommendation=local.length?`<span>Mac pick ${local.map(modelBadge).join(' ')}</span><span>Cloud option ${modelBadge(role.model)}</span>`:`<span>Cloud pick ${modelBadge(role.model)}</span>`;
 return `<div class="current"><h2>${e(role.label)}</h2><p>${e(role.purpose)}</p><div class="context">${recommendation}</div><h3>Examples</h3><div class="pick-list">${examples}</div></div>`;
}
const baselineMiniPrice=2999;
function compareMacs(){
 const labels={mini16:'M5 Pro mini',mini20:'M5 Pro mini',studio:'M5 Max Studio',m6:'M6 mini'};
 const configs={
  mini16:{cpu:15,gpu:16,ram:64,bandwidth:307,price:baselineMiniPrice},
  mini20:{cpu:18,gpu:20,ram:64,bandwidth:307,price:3199},
  studio:{cpu:18,gpu:40,ram:128,bandwidth:614,price:5399},
  m6:{cpu:12,gpu:12,ram:32,bandwidth:170,price:1799}
 };
 const machines=['m6','mini16','mini20','studio'].map(id=>mach.machines.find(m=>m.id===id));
 const columns=machines.map(m=>configs[m.id]);
 const specRows=[['CPU cores','cpu'],['GPU cores','gpu'],['Unified memory (GB)','ram'],['Bandwidth (GB/s)','bandwidth']].map(([label,key])=>{
  const values=columns.map(c=>c[key]);
  return [label,...comparisonCells(values,values)];
 });
 const prices=comparisonCells(columns.map(c=>cash(c.price)),columns.map(c=>c.price),true);
 specRows.push(['Price (USD)',...prices]);
 const headers=['Mac',...machines.map(m=>`${labels[m.id]}${m.id==='mini16'?'<span class="baseline-label">Baseline</span>':''}`)];
 const models=[],media=[];
 const benchmarkPrefixes={q36:'Qwen3.6',g31:'Gemma 31B',ltx:'LTX'};
 for(const row of modelOrder.flatMap(id=>mach.scaled.filter(row=>row.model===id))){
  const time=row.workload.startsWith('LTX');
  const baseline=Number(row.mini16.replaceAll(',',''));
  const results=machines.map(m=>{
   if(time&&m.id==='m6')return {label:'Doesn’t fit',value:null,ratio:null};
   const [first,scaled]=row[m.id].split(' = ');
   const label=scaled??first;
   const value=Number(label.replaceAll(',',''));
   const ratio=scaled?parseFloat(first):value/baseline;
   return {label,value,ratio};
  });
  const cells=comparisonCells(results.map(r=>r.label),results.map(r=>r.value),time);
  const target=time?media:models;
  const prefix=benchmarkPrefixes[row.model];
  const metric=prefix&&row.workload.startsWith(prefix+' ')?row.workload.slice(prefix.length+1):row.workload;
  target.push([modelBadge(row.model)+' '+e(metric),...cells.map((cell,i)=>{
   const ratio=results[i].ratio;
   return ratio===null?cell:`${cell}<small class="relative-metric">${e(ratio)}×</small>`;
  })]);
 }
 const inference=[['Decode throughput','decode_x'],['Prompt processing','prefill_x']].map(([label,key])=>{
  const ratios=machines.map(m=>m[key]);
  return [label,...comparisonCells(ratios.map(v=>v.replace('-','–')+'×'),ratios.map(parseFloat))];
 });
 const groups=[
  {label:'Hardware & price',rows:specRows},
  {label:'General inference · relative to baseline',rows:inference},
  {label:'Model benchmarks',rows:models},
  {label:'Media generation',rows:media}
 ];
 return `<section class="glass panel mac-comparison"><div class="sectionline section-tools"><h2>Compare Macs</h2>${segmented("machineMode","Mac comparison",[["hardware","Hardware"],["fits","What fits"]],machineMode)}</div><div id="hardwarePanel" class="hardware-panel"><p class="small">M5 Pro mini (16-core GPU) is the measured 1× baseline. Other Macs are estimates.</p>${groupedTable(headers,groups)}<p class="small">Bold marks the best value. Multipliers compare throughput or video render time. Prices are for 1 TB at Apple US, before tax, on Dec 3, 2026.</p></div><div id="fitPanel" class="fit-panel" hidden>${fitPanel()}</div></section>`;
}
function routes(){
 $('main').innerHTML=`<section class="slide home-split" aria-label="Mac comparison and OMP roles">${compareMacs()}<section class="glass panel home-roles"><div class="sectionline"><h2>OMP roles</h2></div><div class="router task-mappings"><aside class="finder"><div id="roleList" class="pick-list"></div></aside><section id="roleCard" aria-label="Selected role and examples" aria-live="polite"></section></div></section></section>`;
 const showMachine=mode=>{
  machineMode=mode;
  $('hardwarePanel').hidden=mode!=='hardware';
  $('fitPanel').hidden=mode!=='fits';
 };
 wireSegments('machineMode',showMachine);
 showMachine(machineMode);
 $('roleList').innerHTML=ompRoles.map(role=>{
  const local=localTieModels(role);
  const picks=local.length?local:[role.model];
  return `<button class="pick-row" data-role="${role.id}" aria-controls="roleCard"><span class="role-name">${e(role.label)}</span><small class="role-chips">${picks.map(modelBadge).join(' ')}</small></button>`;
 }).join('');
 const showRole=id=>{
  selectedRole=id;
  for(const row of $('roleList').children)row.setAttribute('aria-pressed',String(row.dataset.role===id));
  $('roleCard').innerHTML=roleCard(ompRoles.find(r=>r.id===id));
  $('roleCard').scrollTop=0;
 };
 for(const button of $('roleList').children)button.onclick=()=>showRole(button.dataset.role);
 showRole(selectedRole);
}
const captionOwners=[
 ['Gemma 4 31B + MTP','g31-mtp'],['Gemma 4 31B+MTP','g31-mtp'],['Gemma consensus','g31-mtp'],['Gemma 4 31B','g31'],
 ['Qwen-Image-Edit','qimg-edit'],['Qwen-Image','qimg'],['Qwen3.6','q36'],['Coder-Next','cnx'],['Inkling-2-Mini','ink'],
 ['Haiku','haiku'],['Sonnet','sonnet'],['Opus','opus'],['Klein','klein'],['Z-Image','zimg'],['gpt-image-2','gptimg'],
 ['rembg','rembg'],['BRIA','hf-rmbg'],['Hunyuan3D-2mini','hy3d'],['Hunyuan3D-2 hosted','hf-hy3d'],['Wan','wan']
];
function mediaOwner(item,t,ids){
 const matches=ids.filter(id=>t.attempts.some(x=>x.model===id&&x.src===item.src));
 if(matches.length===1)return matches[0];
 const prefix=captionOwners.find(([label])=>item.cap?.startsWith(label));
 if(prefix)return ids.includes(prefix[1])?prefix[1]:null;
 const place=/^(local|hosted|cloud) /i.exec(item.cap)?.[1].toLowerCase();
 const candidates=ids.filter(id=>models[id].where===place);
 return candidates.length===1?candidates[0]:null;
}
const assetPath=path=>'media/'+path.split('/').map(encodeURIComponent).join('/');
function gallery(items){
 return items.map(m=>{
  const url=e(assetPath(m.src)),label=e(m.cap||m.src);
  if(m.kind==='img')return `<figure><a class="inset gallery-visual" href="${url}"><img loading="lazy" src="${e(assetPath(m.thumb||m.src))}" alt="${label}"></a><figcaption>${label}</figcaption></figure>`;
  if(m.kind==='video')return `<figure><div class="inset gallery-visual"><video controls preload="none" src="${url}"></video></div><figcaption>${label}</figcaption></figure>`;
  if(m.kind==='audio')return `<figure><${m.kind} controls preload="none" src="${url}"></${m.kind}><figcaption>${label}</figcaption></figure>`;
  return `<a href="${url}">${label}</a>`;
 }).join('');
}
function detail(t){
 const ids=orderedModels(t.attempts.map(x=>x.model));
 const media=(t.media||[]).map(item=>({item,owner:mediaOwner(item,t,ids)}));
 const shared=media.filter(m=>!m.owner).map(m=>m.item);
 const topScores=scoreCells(ids.map(id=>best(t,id)));
 const entries=ids.map((id,i)=>{
  const runs=t.attempts.filter(x=>x.model===id);
  const top=best(t,id);
  const cost=jobCost(t.id,id);
  const own=media.filter(m=>m.owner===id).map(m=>m.item);
  const metric=(label,key,lower)=>[label,...comparisonCells(runs.map(x=>x[key]),runs.map(x=>x.score==='invalid'?null:x[key]),lower)];
  const rows=[
   ['Score',...scoreCells(runs)],
   metric('Wall time (s)','time_s',true),metric('Decode (tok/s)','tps',false),metric('Peak memory (GB)','peak_gb',true),
   ['Outcome',...runs.map(x=>e(x.result||'—'))],['Setup',...runs.map(x=>e(x.setup||'—'))],
   ['Output',...runs.map(x=>x.src?`<a href="${e(assetPath(x.src))}">Open file</a>`:'—')]
  ];
  const outcome=trialOutcomes[t.id+'/'+id];
  const output=own.find(m=>m.src===outcome?.src);
  const others=own.filter(m=>m!==output);
  let artifact;
  if(output&&['img','audio','video'].includes(output.kind)){
   artifact=`<div class="trial-gallery">${gallery([{...output,thumb:output.src}])}</div>`;
  }else if(outcome){
   const url=e(assetPath(outcome.src));
   artifact=`<a href="${url}">${e(outcome.label)}</a><pre class="inset artifact-preview" data-preview="${url}">Loading artifact…</pre>`;
  }else if(t.id==='parallel'){
   artifact=`<p>${e(top.result)}</p>`;
  }else{
   artifact=`<p>No output file available. ${e(top.result)}</p>`;
  }
  return `<details class="model-record disclosure"><summary>${modelBadge(id)}${tag(models[id].where)}<span>${scoreCost(topScores[i],e(cost.label),cost.note)}</span><span class="run-preview">${e(top.result)}</span></summary>
   <div class="inside"><p class="small job-note"><b>Job API cost · ${e(cost.label)}</b> · ${e(cost.note)}</p><section class="inset final-artifact"><h3>${t.id==='parallel'?'Measured outcome':'Final artifact'}</h3>${artifact}</section>
   <div class="run-columns"><details class="inset disclosure"><summary>Recorded runs (${runs.length})</summary>${table(['Measurement',...runs.map((_,i)=>'Run '+(i+1))],rows)}</details>
   <details class="inset disclosure"><summary>Inputs &amp; other files</summary><p>${e(t.experiment)}</p>${shared.length?`<h4>Shared trial files</h4><div class="trial-gallery">${gallery(shared)}</div>`:''}${others.length?`<h4>Other model artifacts</h4><div class="trial-gallery">${gallery(others)}</div>`:''}</details></div></div></details>`;
 }).join('');
 return `<section class="glass panel trialdetail"><div class="sectionline"><span class="kicker">Trial record · ${e(t.area.title)}</span>${tag(t.winner)}</div><h2>${e(t.title)}</h2><p>${e(t.why)}</p><p class="small job-note"><b>${e(taskSpend(t,ids.map(id=>jobCost(t.id,id))))}</b> · API usage. ${e(costNotes[t.id]||'Includes recorded attempts and branches.')} Mac hardware and electricity are separate.</p><div class="pick-list">${entries}</div></section>`;
}
function evidence(taskId){
 const chosen=tasks.find(t=>t.id===taskId);
 if(chosen)matrixArea=chosen.area.id;
 $('main').innerHTML=`<section class="slide" aria-label="All models"><div class="glass panel matrix-panel"><div id="matrixTabs" class="workload-tabs tab-strip inset"></div><div id="matrixPage"><div id="matrixBody"></div></div></div></section>${chosen?`<section class="slide" aria-label="Trial details">${detail(chosen)}</section>`:''}`;
 workloadTabs('matrixTabs','matrixPage',matrixArea,area=>{
  matrixArea=area;
  const group=tasks.filter(t=>t.area.id===area);
  const verdict=`<div class="matrix-verdict inset">${tag(group[0].area.verdict)} <span>${e(group[0].area.conclusion)}</span></div>`;
  const tested=orderedModels(group.flatMap(t=>t.attempts.map(run=>run.model)));
  const headers=['Task','Study verdict',...tested.map(id=>`${modelBadge(id)}<small class="model-place">${e(models[id].where)}</small>`)];
  const rows=group.map(t=>{
   const runs=tested.map(id=>best(t,id));
   const costs=tested.map((id,i)=>runs[i]?jobCost(t.id,id):null);
   const scores=scoreCells(runs);
   const amounts=comparisonCells(costs.map(c=>c?.label),costs.map(c=>c?.amount),true);
   const label=trialLink(t.id,t.title)+`<small class="model-place">${e(taskSpend(t,costs.filter(Boolean)))}</small>`;
   const cells=scores.map((score,i)=>costs[i]?scoreCost(score,amounts[i],costs[i].note):score);
   return [label,tag(t.winner),...cells];
  });
  $('matrixBody').innerHTML=verdict+table(headers,rows)+`<p class="small">Below each score is that model’s job API cost, including retries and branches. ≈ means estimated at study rates. Mac hardware and electricity are separate. A dash means untested. The study can call a tie when outcomes are comparable. Bold marks the best score and lowest known spend. ${e(study.scale)}.</p>`;
 });
 $('matrixBody').onclick=event=>{
   const row=event.target.closest('tbody tr');
   if(!row||window.getSelection()?.toString())return;
   const target=row.querySelector('a');
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   if(location.hash===target.hash)evidence(target.hash.slice('#matrix/'.length));
   else location.hash=target.hash;
 };
 if(chosen){
  prepareSlides(1);
  for(const preview of document.querySelectorAll('[data-preview]')){
   const record=preview.closest('details');
   const load=async()=>{
    if(!record.open)return;
    record.removeEventListener('toggle',load);
    try{
     const response=await fetch(preview.dataset.preview);
     if(!response.ok)throw new Error();
     const content=await response.text();
     preview.textContent=content.trim()?content:'The recorded file is empty.';
    }catch{
     preview.textContent='Preview unavailable. Open the file below.';
     record.addEventListener('toggle',load);
    }
   };
   record.addEventListener('toggle',load);
  }
 }
}
const cash=(n,digits=2)=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:digits});
const storageKey='mac-study-quiz-v2-switchboard';
const defaultCloudBill='300';
function newQuiz(previous){
 const draw=roundPools.map((pool,i)=>{
  const choices=pool.filter(round=>round.id!==previous?.draw?.[i]);
  return choices[Math.floor(Math.random()*choices.length)].id;
 });
 return {draw,answers:[],sides:draw.map(()=>Math.random()<.5?'l':'c'),revealing:false,
  bill:previous?.bill??defaultCloudBill,price:previous?.price??String(baselineMiniPrice),power:previous?.power??'5',
  mix:validTaskMix(previous?.mix),mode:'share',part:null,months:previous?.months??36};
}
function restoreQuiz(){
 const initial=newQuiz();
 try{
  const saved=JSON.parse(sessionStorage.getItem(storageKey));
  if(!Array.isArray(saved?.answers)||saved.answers.length>roundPools.length) return initial;
  if(!Array.isArray(saved.sides)||saved.sides.length!==roundPools.length) return initial;
  const draw=saved.draw??roundPools.map(pool=>pool[0].id);
  if(!Array.isArray(draw)||draw.length!==roundPools.length) return initial;
  if(!roundPools.every((pool,i)=>pool.some(round=>round.id===draw[i]))) return initial;
  return {
   ...initial,...saved,draw,mix:validTaskMix(saved.mix),mode:saved.mode==='tasks'?'tasks':'share',
   bill:saved.bill===''?defaultCloudBill:(saved.bill??defaultCloudBill),
   price:saved.price||initial.price,
   revealing:saved.revealing===true&&saved.answers.length>0
  };
 }catch{
  return initial;
 }
}
let q=restoreQuiz();
function selectedRounds(){return roundPools.map((pool,i)=>pool.find(round=>round.id===q.draw[i]))}
function saveQuiz(){try{sessionStorage.setItem(storageKey,JSON.stringify(q))}catch{}}
function quiz(revealInPlace=false){
 const rounds=selectedRounds();
 saveQuiz();
 if(!q.revealing&&q.answers.length===rounds.length){quizResults();return}
 const i=q.answers.length-(q.revealing?1:0),r=rounds[i];
 const sides=[q.sides[i],q.sides[i]==='l'?'c':'l'];
 const pick=q.answers[i];
 const identity=side=>{
  const local=side==='l',model=local?r.local:r.cloud;
  return `<span class="quiz-identity">${local?'Mac':'Cloud'} ${modelChip(model,local?'local':'cloud')}</span>`;
 };
 const result=pick==='both'?'Both outputs work for you.':pick==='neither'?'You’d use neither output.':`You chose ${pick==='l'?r.local+' on Mac':r.cloud+' in the cloud'}.`;
 const controls=q.revealing
  ? `<div class="quiz-result glass"><div id="roundFinding"><strong>${e(result)}</strong><p>${e(r.note)}</p></div><button class="action primary" id="nextRound" aria-describedby="roundFinding">${i===rounds.length-1?'See break-even':'Next comparison'} →</button></div>`
  : '<div class="vote glass"><button class="action" data-answer="both">Either works</button><button class="action" data-answer="neither">Neither works</button></div>';
 if(revealInPlace){
  document.querySelector('.quiz-progress progress').value=q.answers.length;
  document.querySelectorAll('.quiz-output').forEach((card,j)=>{
   const side=sides[j];
   card.classList.toggle('picked',pick===side||pick==='both');
   card.querySelector('.output-heading').insertAdjacentHTML('beforeend',identity(side));
   card.querySelector('[data-answer]').remove();
  });
  document.querySelector('.vote').outerHTML=controls;
 }else{
  const cards=sides.map((side,j)=>{
   const letter=j?'B':'A';
   const chosen=pick===side||pick==='both';
   const content=r[side]?`<pre class="inset" tabindex="0" aria-label="Output ${letter}">${e(r[side])}</pre>`:`<div class="quiz-visual inset"><img src="${e(r.images[side])}" alt="Output ${letter} for this trial"></div>`;
   const action=q.revealing?'':`<button class="action primary" data-answer="${side}">Choose ${letter}</button>`;
   return `<article class="glass panel quiz-output${chosen?' picked':''}"><div class="output-heading"><strong>Output ${letter}</strong>${q.revealing?identity(side):''}</div>${content}${action}</article>`;
  }).join('');
  $('main').innerHTML=`<div class="intro glass"><div class="quiz-progress"><span>Comparison ${i+1} of ${rounds.length}</span><progress aria-label="Comparisons answered" value="${q.answers.length}" max="${rounds.length}"></progress></div><h1>${e(r.title)}</h1><p>${e(r.brief)}</p></div><div class="outputs">${cards}</div>${controls}`;
 }

 if(q.revealing){
  $('nextRound').onclick=()=>{
   q.revealing=false;saveQuiz();quiz();
   ($('bill')||$('main')).focus({preventScroll:true});
  };
 }else{
  document.querySelectorAll('[data-answer]').forEach(button=>button.onclick=()=>{
   q.answers.push(button.dataset.answer);q.revealing=true;quiz(true);
   $('nextRound').focus({preventScroll:true});
  });
 }
}
function chart(bill,price,monthly,months){
 const max=Math.max(bill*months,price+monthly*months,1);
 const y=value=>100*(1-value/max);
 const abbrev=v=>v>=1000000?(v/1e6).toFixed(1)+'M':v>=1000?(v/1e3).toFixed(1)+'k':Math.round(v);
 const ticks=[0,1,2,3];
 const amounts=ticks.map(i=>`<span>$${abbrev(max*(3-i)/3)}</span>`).join('');
 const horizon=ticks.map(i=>`<span>${months*i/3} mo</span>`).join('');
 const grid=ticks.map(i=>`M0 ${100*i/3}h100`).join(' ');
 const cross=bill>monthly?price/(bill-monthly):-1;
 const marker=cross>=0&&cross<=months?`<path class="crossing" d="M${100*cross/months} ${y(cross*bill)}h0"/>`:'';
 return `<div class="cost-chart" role="img" aria-label="Cloud total ${cash(bill*months)}, Mac plus remaining cloud ${cash(price+monthly*months)} over ${months} months">
  <div class="cost-axis">${amounts}</div>
  <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><path class="gridline" d="${grid}"/><path class="cloudline" d="M0 100L100 ${y(bill*months)}"/><path class="macline" d="M0 ${y(price)}L100 ${y(price+monthly*months)}"/>${marker}</svg>
  <div class="time-axis">${horizon}</div></div>`;
}
function picksTable(rounds){
 const rows=rounds.map((round,i)=>{
  const macFirst=q.sides[i]==='l';
  const pick=q.answers[i];
  const badge=side=>side==='l'?modelChip(round.local,'local'):modelChip(round.cloud,'cloud');
  const output=side=>(pick===side||pick==='both')?`<strong>${badge(side)}</strong>`:badge(side);
  const preferred=pick==='both'?'Either':pick==='neither'?'Neither':badge(pick);
  return [
   trialLink(round.source,round.title),
   (macFirst?'A · ':'B · ')+output('l'),
   (macFirst?'B · ':'A · ')+output('c'),
   preferred,e(round.note)
  ];
 });
 return table(['Trial','Mac output','Cloud output','You preferred','Study finding'],rows);
}

function calculatorFields(){
 return `<div class="glass panel"><h2>Your numbers</h2>
  <div class="formfields">
   <label>Current cloud bill · USD/month
    <input id="bill" class="field" type="number" required min="0" max="1000000" step="any" placeholder="Enter monthly bill" value="${e(q.bill)}">
   </label>
   <details class="inset disclosure"><summary>Assumptions</summary><div class="inside">
    <label>Mac purchase price · USD
     <input id="price" class="field" type="number" required min="0" max="1000000" step="any" value="${e(q.price)}">
     <small>Default: M5 Pro mini, 16-core GPU · ${cash(baselineMiniPrice)}</small>
    </label>
    ${select('shareMode','Estimate savings from',[['share','Share of my cloud bill'],['tasks','Monthly tasks moved to Mac']],q.mode)}
    <div id="shareEditor"><label>Local share of bill <b id="pct"></b><input type="range" min="0" max="100" id="part" value="${q.part}"></label>
    <p class="small">Your quiz picks set the starting percentage. Adjust it to match the charges you could drop.</p></div>
    ${taskMixEditor()}
    <label>Local running cost · USD/month<input id="power" class="field" type="number" min="0" max="1000000" step="any" value="${e(q.power)}"></label>
   </div></details>
  </div></div>`;
}

function updateProjection(){
 const amounts=['price','bill','power'];
 for(const field of amounts) q[field]=$(field).value;
 q.part=Number($('part').value);
 q.months=Number($('months').value);
 q.mode=$('shareMode').value;
 $('shareEditor').hidden=q.mode!=='share';
 $('mixEditor').hidden=q.mode!=='tasks';
 const estimated=Object.entries(q.mix).reduce((total,[key,count])=>total+mixValue(key,count),0);
 $('mixValue').textContent=Object.keys(q.mix).length?`${unitPrice(estimated)} in cloud use per month. Savings are capped at your cloud bill.`:'Set a monthly count to include a task.';
 $('pct').textContent=q.part+'%';
 saveQuiz();

 const graph=$('graph');
 if(q.bill===''){
  graph.textContent='Enter your monthly cloud bill to see the projection.';
  return;
 }
 if(q.power===''||amounts.some(field=>!$(field).validity.valid)){
  graph.textContent='Use amounts between $0 and $1,000,000 for the bill, price, and running cost.';
  return;
 }
 const bill=Number(q.bill),price=Number(q.price);
 const displaced=q.mode==='tasks'?Math.min(bill,estimated):bill*q.part/100;
 const saving=displaced-Number(q.power);
 const running=bill-saving,difference=q.months*saving-price;
 let headline='No payback at this rate';
 if(saving>0) headline=price===0?'Savings start immediately':`Break-even in ${Math.ceil(price/saving)} months`;
 else if(price===0&&saving===0) headline='Costs stay equal';
 graph.innerHTML=`<h2>${headline}</h2><div class="legend"><span>Cloud only</span><span>Mac + cloud</span></div>
  ${chart(bill,price,running,q.months)}
  <p><b>${cash(Math.abs(difference))}</b> ${difference>=0?'saved':'extra cost'} over ${q.months} months.</p>
  <p class="small">Cloud · ${cash(bill*q.months)} &nbsp; Mac + remaining cloud · ${cash(price+running*q.months)}</p>`;
}

function quizResults(){
 const rounds=selectedRounds();
 const count=q.answers.filter(answer=>answer==='l'||answer==='both').length;
 const share=Math.round(100*count/rounds.length);
 q.part??=share;
 $('main').innerHTML=`<section class="slide" aria-label="Break-even">
  <p class="slide-note glass">You’d use the Mac result for ${count} of ${rounds.length} tasks. Your graph starts at ${share}% local.</p>
  <div class="hardware">${calculatorFields()}
   <div class="glass panel graph"><div class="sectionline"><div class="kicker">Cumulative spend</div>
    ${select('months','Horizon',[[12,'1 year'],[36,'3 years'],[60,'5 years']],q.months)}
   </div><div id="graph" class="inset" aria-live="polite"></div></div>
  </div>
 </section>
 <section class="slide glass panel picks" aria-label="Your picks">${picksTable(rounds)}</section>`;
 const nav=prepareSlides();
 const toolbar=document.createElement('div');
 toolbar.className='quiz-results-toolbar';
 nav.before(toolbar);
 toolbar.append(nav);
 toolbar.insertAdjacentHTML('beforeend','<button id="restart" class="action">Retake quiz ↻</button>');
 drawMix();
 $('mixAdd').onclick=()=>{
  if(!$('mixCount').reportValidity())return;
  q.mix[$('mixChoice').value]=Number($('mixCount').value);
  drawMix();updateProjection();
 };
 $('mixChoice').onchange=()=>{$('mixCount').value=q.mix[$('mixChoice').value]??1};
 for(const id of ['price','bill','power','part','months','shareMode']) $(id).oninput=updateProjection;
 updateProjection();
 $('restart').onclick=()=>{
  q=newQuiz(q);
  quiz();
  window.scrollTo(0,0);
  $('main').focus({preventScroll:true});
 };
}
function render(){
 const [requested,id,runId]=location.hash.slice(1).split('/');
 const section=({routes:'roles',roles:'roles',matrix:'matrix',projects:'projects',setup:'setup',quiz:'quiz',machines:'roles',home:'roles'})[requested]||'roles';
 const project=section==='projects'&&study.scenarios.find(p=>p.id===id);
 const run=project&&project.runs.find(r=>r.id===runId&&r.site);
 document.body.classList.toggle('viewing-demo',Boolean(run));
 document.title=siteTitle;
 if(run){projectViewer(project,run);return}
 const sections=[['matrix','Matrix'],['projects','Agent Projects'],['setup','Setup'],['quiz','Blind quiz']];
 const homeLink=document.querySelector('.brand');
 if(section==='roles')homeLink.setAttribute('aria-current','page');
 else homeLink.removeAttribute('aria-current');
 $('nav').innerHTML=sections.map(([key,label])=>`<a class="segment" href="#${key}" ${section===key?'aria-current="page"':''}>${label}</a>`).join('');
 window.scrollTo(0,0);
 if(section==='roles')routes();
 else if(section==='matrix')evidence(id);
 else if(section==='projects')projects();
 else if(section==='setup')setupPage(id);
 else if(section==='quiz')quiz();
}
window.addEventListener('hashchange',()=>{
 render();
 $('main').focus({preventScroll:true});
});
render();
