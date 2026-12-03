import {DefaultLoadingManager as manager} from 'three';

const status=document.createElement('span');
status.className='media-status scene-status';
status.setAttribute('role','status');
status.hidden=true;
document.body.append(status);
let failed=false;
manager.onStart=()=>{
 failed=false;
 status.dataset.state='loading';
 status.textContent='Loading scene';
 status.hidden=false;
};
manager.onError=()=>{
 failed=true;
 status.dataset.state='error';
 status.textContent='A scene asset could not be loaded';
};
manager.onLoad=()=>{if(!failed){status.hidden=true;status.textContent=''}};
