function segmented(id,label,options,active){
 return `<div id="${id}" class="tab-strip inset" role="group" aria-label="${e(label)}">${options.map(([key,title])=>`<button type="button" class="segment" data-choice="${e(key)}" aria-pressed="${key===active}">${e(title)}</button>`).join('')}</div>`;
}

function wireSegments(id,change){
 for(const button of $(id).children)button.onclick=()=>{
  for(const item of $(id).children)item.setAttribute('aria-pressed',String(item===button));
  change(button.dataset.choice);
 };
}

function fitPanel(){
 const pairs=[
  {ids:['q36','g31'],gb:'40',speeds:[42.2,12.7],note:'36% memory free. Swap held steady.'},
  {ids:['q36','ink'],gb:'37.11',speeds:[67.8,51.2],note:'Both models decoded at the same time.'}
 ];
 return `<p class="small">Two model pairs ran together on the measured M5 Pro mini with 64 GB of unified memory.</p>
 <div class="pair-list">${pairs.map(pair=>`<article class="inset pair-card"><div class="sectionline"><span class="role-chips">${orderedModels(pair.ids).map(modelBadge).join(' + ')}</span><strong>${pair.gb} GB</strong></div><p>${pair.ids.map((id,i)=>`${e(name(id))} · <b>${pair.speeds[i]} tok/s</b>`).join(' &nbsp; / &nbsp; ')}</p><p class="small">${pair.note}</p></article>`).join('')}</div>
 <p class="small">Qwen alone reached 124 tok/s in the pairing test. A separate eight-request test on one Qwen model delivered 292 tok/s total, or 38 tok/s per agent. ${trialLink('parallel','See measurements')}</p>
 <details class="inset disclosure fit-notes"><summary>Power, cooling and memory limits</summary><div class="inside"><p>For a 43.85 GB Coder-Next session, run the model on its own. The available oMLX model budget varied from 43.3 to 53.2 GB on this 64 GB Mac.</p><p>During a ten-minute decode loop, the GPU clock held at 1,619 MHz. In the agent projects the whole Mac averaged 30–63 W across runs, with a 103 W peak.</p></div></details>`;
}

function setupPage(selected){
 const ids=orderedModels(Object.keys(setupProfiles));
 const id=ids.includes(selected)?selected:ids[0];
 const profile=setupProfiles[id],trial=tasks.find(t=>t.id===profile.task);
 const group=where=>ids.filter(key=>models[key].where===where).map(key=>`<a class="pick-row recipe-link" href="#setup/${key}" ${key===id?'aria-current="page"':''}>${modelBadge(key)}<small>${e(setupProfiles[key].use)}</small></a>`).join('');
 const guidance=models[id].where==='local'?'Use Terminal on an Apple silicon Mac with Homebrew.':'The study used Claude through OMP.';
 const facts=Object.entries(profile.facts);
 $('main').innerHTML=`<section class="slide setup-layout"><aside class="glass panel recipe-picker" aria-label="Model setup"><h2>Setup</h2><div class="recipe-select">${select('setupModel','Model',ids.map(key=>[key,name(key)]),id)}</div><div class="recipe-list">${['local','cloud'].map(where=>`<h3>${where==='local'?'On your Mac':'In the cloud'}</h3><div class="pick-list">${group(where)}</div>`).join('')}</div></aside>
 <section class="glass panel recipe-detail"><div class="sectionline"><h2>${e(profile.use)}</h2>${modelBadge(id)}</div><p>${guidance} ${trialLink(trial.id,'View trial')}</p>
 ${facts.length?`<dl class="recipe-facts">${facts.map(([label,value])=>`<div><dt>${e(label)}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>`:''}
 <div class="pick-list recipe-steps">${profile.steps.map((s,i)=>`<details class="disclosure recipe-step" name="recipe-step"${i===0?' open':''}><summary>${i+1}. ${e(s.label)}</summary><div class="inside">${s.note?`<p>${e(s.note)}</p>`:''}<div class="snippet inset"><button class="action copy-command" type="button" aria-label="Copy ${e(s.label)}">Copy</button><pre tabindex="0"><code>${e(s.code)}</code></pre></div></div></details>`).join('')}</div></section></section>`;
 $('setupModel').onchange=event=>{location.hash='setup/'+event.target.value};
 for(const button of document.querySelectorAll('.copy-command'))button.onclick=async()=>{
  const code=button.nextElementSibling.firstElementChild;
  try{await navigator.clipboard.writeText(code.textContent);button.textContent='Copied'}
  catch{const range=document.createRange();range.selectNodeContents(code);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);button.textContent='Text selected'}
  setTimeout(()=>{button.textContent='Copy'},1600);
 };
}

function billingUnit(task){
 return ({'i1-icon':'image','e2-review':'3-screen review','ip4-icons':'3-sheet sort'})[task]||'task';
}

function unitPrice(value){return cash(value,4)}

function cloudCostTable(group){
 const priced=group.filter(t=>cloudPrices[t.id]);
 if(!priced.length)return '<p class="empty-cost inset">The study recorded no cloud price for a passing run in this category.</p>';
 const ids=orderedModels(priced.flatMap(t=>Object.keys(cloudPrices[t.id])));
 return table(['Task',...ids.map(modelBadge)],priced.map(t=>{
  const values=ids.map(id=>cloudPrices[t.id][id]);
  const unit=billingUnit(t.id);
  const label=trialLink(t.id,t.title)+(unit==='task'?'':'<small class="model-place">Per '+e(unit)+'</small>');
  return [label,...comparisonCells(values.map(v=>v===undefined?'—':unitPrice(v)),values,true)];
 }));
}

function taskMixEditor(){
 const choices=movableTasks.map(id=>{
  const task=tasks.find(t=>t.id===id);
  return `<optgroup label="${e(task.title)}">${orderedModels(Object.keys(cloudPrices[id])).map(m=>`<option value="${id}/${m}">${e(task.title)} · ${e(name(m))} · ${unitPrice(cloudPrices[id][m])}/${billingUnit(id)}</option>`).join('')}</optgroup>`;
 }).join('');
 return `<div id="mixEditor"><p class="small">Choose cloud tasks you would move to your Mac. Each price uses the unit shown at study rates.</p>
 <label>Task and cloud model<select class="field" id="mixChoice">${choices}</select></label>
 <div class="mix-entry"><label>Units per month<input id="mixCount" type="number" min="1" max="1000000" step="1" value="1" class="field" required></label><button type="button" id="mixAdd" class="action">Set count</button></div>
 <div id="mixRows"></div><p class="small" id="mixValue" aria-live="polite"></p></div>`;
}

function validTaskMix(mix){
 if(!mix||typeof mix!=='object')return {};
 return Object.fromEntries(Object.entries(mix).filter(([key,count])=>{
  const [task,model]=key.split('/');
  return movableTasks.includes(task)&&Object.hasOwn(cloudPrices[task],model)&&key===`${task}/${model}`&&Number.isInteger(count)&&count>0&&count<=1000000;
 }));
}

function mixValue(key,count){
 const [task,model]=key.split('/');
 return cloudPrices[task][model]*count;
}

function drawMix(){
 const rows=Object.entries(q.mix).map(([key,count])=>{
  const [task,model]=key.split('/');
  return `<div class="mix-row"><span>${e(tasks.find(t=>t.id===task).title)} · ${modelBadge(model)}<small>${count} × ${unitPrice(cloudPrices[task][model])} = ${unitPrice(mixValue(key,count))}/mo</small></span><button class="action" type="button" data-remove="${e(key)}" aria-label="Remove ${e(task)} ${e(name(model))}">Remove</button></div>`;
 });
 $('mixRows').innerHTML=rows.join('');
 for(const button of $('mixRows').querySelectorAll('[data-remove]'))button.onclick=()=>{
  delete q.mix[button.dataset.remove];drawMix();updateProjection();$('mixChoice').focus();
 };
}
