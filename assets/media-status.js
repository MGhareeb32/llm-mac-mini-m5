(()=>{
 const selector='img,video';
 const statuses=new WeakMap();
 function statusFor(media){
  let status=statuses.get(media);
  if(status)return status;
  const host=media.parentElement;
  host.classList.add('media-host');
  status=document.createElement('span');
  status.className='media-status';
  status.setAttribute('role','status');
  status.hidden=true;
  host.append(status);
  statuses.set(media,status);
  return status;
 }
 function display(media,state){
  const status=statusFor(media);
  if(status.dataset.state===state)return;
  const type=media.tagName==='IMG'?'image':'video';
  status.dataset.state=state;
  status.hidden=state==='ready';
  status.textContent=state==='loading'?'Loading '+type:state==='error'?'Unable to load '+type:'';
  media.setAttribute('aria-busy',String(state==='loading'));
 }
 function sync(media){
  if(!media.isConnected)return;
  if(media.tagName==='IMG'){
   if(!media.getAttribute('src')&&!media.srcset){display(media,'ready');return}
   display(media,!media.complete?'loading':media.naturalWidth?'ready':'error');
  }else{
   display(media,media.error?'error':media.networkState===media.NETWORK_LOADING&&media.readyState<2?'loading':'ready');
  }
 }
 function scan(node){
  if(node.nodeType!==1||!node.isConnected)return;
  if(node.matches(selector))sync(node);
  else node.querySelectorAll(selector).forEach(sync);
 }
 const observer=new MutationObserver(changes=>{
  for(const change of changes){
   if(change.type==='attributes'){if(change.target.matches(selector))sync(change.target)}
   else for(const node of change.addedNodes)scan(node);
  }
 });
 observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src','srcset']});
 function onMediaEvent(event){
  const media=event.target;
  if(!(media instanceof Element)||!media.matches(selector))return;
  if(media.tagName==='IMG'||event.type==='error'){sync(media);return}
  switch(event.type){
   case 'waiting':
   case 'stalled':
    if(!media.paused&&!media.ended&&media.readyState<3)display(media,'loading');
    break;
   case 'seeking':
    if(media.readyState<3)display(media,'loading');
    break;
   case 'loadstart':case 'emptied':case 'suspend':case 'abort':
    sync(media);break;
   default: display(media,'ready');
  }
 }
 for(const event of ['load','error','loadstart','emptied','waiting','stalled','seeking','loadeddata','canplay','playing','seeked','ended','pause','suspend','abort']){
  document.addEventListener(event,onMediaEvent,true);
 }
 scan(document.body);
})();
