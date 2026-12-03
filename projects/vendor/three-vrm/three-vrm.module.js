var bo=Object.defineProperty;var d=(l,e)=>bo(l,"name",{value:e,configurable:!0});/*!
 * @pixiv/three-vrm v3.6.1
 * VRM file loader for three.js.
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 */var Ae,ce,pe,Pe,me,fe,z,Le,Ie,be,_e,ge,Ue,Ve,Ce,Oe,ve,Ne,Be,He,De,Fe,ke,We,ze,Ye,Xe,$,te,Ge,Qe,je,qe,Ze,$e,Je,q,Ke,et,tt,nt,it,rt,ot,st,at,lt,ut,dt,ht,ct,pt,mt,ft,_t,gt,vt,Mt,xt,Y,yt,Rt,wt,Ft=d((l,e,t)=>new Promise((n,i)=>{var r=d(s=>{try{a(t.next(s))}catch(u){i(u)}},"fulfilled"),o=d(s=>{try{a(t.throw(s))}catch(u){i(u)}},"rejected"),a=d(s=>s.done?n(s.value):Promise.resolve(s.value).then(r,o),"step");a((t=t.apply(l,e)).next())}),"__async");import*as Uo from"three";import*as xe from"three";import*as Hi from"three";import*as Vo from"three";import*as ye from"three";import*as At from"three";import*as Di from"three";import*as J from"three";import*as C from"three";import*as gn from"three";import*as Pt from"three";import*as O from"three";import*as Fi from"three";import*as V from"three";import*as ki from"three";import*as Co from"three";var S=d((l,e,t)=>new Promise((n,i)=>{var r=d(s=>{try{a(t.next(s))}catch(u){i(u)}},"fulfilled"),o=d(s=>{try{a(t.throw(s))}catch(u){i(u)}},"rejected"),a=d(s=>s.done?n(s.value):Promise.resolve(s.value).then(r,o),"step");a((t=t.apply(l,e)).next())}),"__async2"),vn=(Ae=class extends Uo.Object3D{constructor(e){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${e}`,this.expressionName=e,this.type="VRMExpression",this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.outputWeight?1:0:this.overrideBlink==="blend"?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.outputWeight?1:0:this.overrideLookAt==="blend"?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.outputWeight?1:0:this.overrideMouth==="blend"?this.outputWeight:0}get outputWeight(){return this.isBinary?this.weight>.5?1:0:this.weight}addBind(e){this._binds.push(e)}deleteBind(e){const t=this._binds.indexOf(e);t>=0&&this._binds.splice(t,1)}applyWeight(e){var t;let n=this.outputWeight;n*=(t=e?.multiplier)!=null?t:1,this.isBinary&&n<1&&(n=0),this._binds.forEach(i=>i.applyWeight(n))}clearAppliedWeight(){this._binds.forEach(e=>e.clearAppliedWeight())}},d(Ae,"VRMExpression"),Ae);function Wi(l,e,t){var n,i;const r=l.parser.json,o=(n=r.nodes)==null?void 0:n[e];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;const a=o.mesh;if(a==null)return null;const s=(i=r.meshes)==null?void 0:i[a];if(s==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;const u=s.primitives.length,h=[];return t.traverse(c=>{h.length<u&&c.isMesh&&h.push(c)}),h}d(Wi,"extractPrimitivesInternal");function zi(l,e){return S(this,null,function*(){const t=yield l.parser.getDependency("node",e);return Wi(l,e,t)})}d(zi,"gltfExtractPrimitivesFromNode");function Yi(l){return S(this,null,function*(){const e=yield l.parser.getDependencies("node"),t=new Map;return e.forEach((n,i)=>{const r=Wi(l,i,n);r!=null&&t.set(i,r)}),t})}d(Yi,"gltfExtractPrimitivesFromNodes");var kt={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};function Xi(l){return Math.max(Math.min(l,1),0)}d(Xi,"saturate");var Mn=(ce=class{constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){const e={},t=new Set(Object.values(kt));return Object.entries(this._expressionMap).forEach(([n,i])=>{t.has(n)&&(e[n]=i)}),e}get customExpressionMap(){const e={},t=new Set(Object.values(kt));return Object.entries(this._expressionMap).forEach(([n,i])=>{t.has(n)||(e[n]=i)}),e}copy(e){return this._expressions.concat().forEach(n=>{this.unregisterExpression(n)}),e._expressions.forEach(n=>{this.registerExpression(n)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new ce().copy(this)}getExpression(e){var t;return(t=this._expressionMap[e])!=null?t:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){const t=this._expressions.indexOf(e);t===-1&&console.warn("VRMExpressionManager: The specified expressions is not registered"),this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){var t;const n=this.getExpression(e);return(t=n?.weight)!=null?t:null}setValue(e,t){const n=this.getExpression(e);n&&(n.weight=Xi(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){const t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){const e=this._calculateWeightMultipliers();this._expressions.forEach(t=>{t.clearAppliedWeight()}),this._expressions.forEach(t=>{let n=1;const i=t.expressionName;this.blinkExpressionNames.indexOf(i)!==-1&&(n*=e.blink),this.lookAtExpressionNames.indexOf(i)!==-1&&(n*=e.lookAt),this.mouthExpressionNames.indexOf(i)!==-1&&(n*=e.mouth),t.applyWeight({multiplier:n})})}_calculateWeightMultipliers(){let e=1,t=1,n=1;return this._expressions.forEach(i=>{e-=i.overrideBlinkAmount,t-=i.overrideLookAtAmount,n-=i.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),n=Math.max(0,n),{blink:e,lookAt:t,mouth:n}}},d(ce,"_VRMExpressionManager"),ce),Re={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},Oo={_Color:Re.Color,_EmissionColor:Re.EmissionColor,_ShadeColor:Re.ShadeColor,_RimColor:Re.RimColor,_OutlineColor:Re.OutlineColor},No=new Hi.Color,Gi=(pe=class{constructor({material:e,type:t,targetValue:n,targetAlpha:i}){this.material=e,this.type=t,this.targetValue=n,this.targetAlpha=i??1;const r=this._initColorBindState(),o=this._initAlphaBindState();this._state={color:r,alpha:o}}applyWeight(e){const{color:t,alpha:n}=this._state;if(t!=null){const{propertyName:i,deltaValue:r}=t,o=this.material[i];o?.add(No.copy(r).multiplyScalar(e))}if(n!=null){const{propertyName:i,deltaValue:r}=n;this.material[i]!=null&&(this.material[i]+=r*e)}}clearAppliedWeight(){const{color:e,alpha:t}=this._state;if(e!=null){const{propertyName:n,initialValue:i}=e,r=this.material[n];r?.copy(i)}if(t!=null){const{propertyName:n,initialValue:i}=t;this.material[n]!=null&&(this.material[n]=i)}}_initColorBindState(){var e,t,n;const{material:i,type:r,targetValue:o}=this,a=this._getPropertyNameMap(),s=(t=(e=a?.[r])==null?void 0:e[0])!=null?t:null;if(s==null)return console.warn(`Tried to add a material color bind to the material ${(n=i.name)!=null?n:"(no name)"}, the type ${r} but the material or the type is not supported.`),null;const h=i[s].clone(),c=new Hi.Color(o.r-h.r,o.g-h.g,o.b-h.b);return{propertyName:s,initialValue:h,deltaValue:c}}_initAlphaBindState(){var e,t,n;const{material:i,type:r,targetAlpha:o}=this,a=this._getPropertyNameMap(),s=(t=(e=a?.[r])==null?void 0:e[1])!=null?t:null;if(s==null&&o!==1)return console.warn(`Tried to add a material alpha bind to the material ${(n=i.name)!=null?n:"(no name)"}, the type ${r} but the material or the type does not support alpha.`),null;if(s==null)return null;const u=i[s],h=o-u;return{propertyName:s,initialValue:u,deltaValue:h}}_getPropertyNameMap(){var e,t;return(t=(e=Object.entries(pe._propertyNameMapMap).find(([n])=>this.material[n]===!0))==null?void 0:e[1])!=null?t:null}},d(pe,"_VRMExpressionMaterialColorBind2"),pe);Gi._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};var xn=Gi,Lt=(Pe=class{constructor({primitives:e,index:t,weight:n}){this.primitives=e,this.index=t,this.weight=n}applyWeight(e){this.primitives.forEach(t=>{var n;((n=t.morphTargetInfluences)==null?void 0:n[this.index])!=null&&(t.morphTargetInfluences[this.index]+=this.weight*e)})}clearAppliedWeight(){this.primitives.forEach(e=>{var t;((t=e.morphTargetInfluences)==null?void 0:t[this.index])!=null&&(e.morphTargetInfluences[this.index]=0)})}},d(Pe,"VRMExpressionMorphTargetBind"),Pe),Qi=new Vo.Vector2,ji=(me=class{constructor({material:e,scale:t,offset:n}){var i,r;this.material=e,this.scale=t,this.offset=n;const o=(i=Object.entries(me._propertyNamesMap).find(([a])=>e[a]===!0))==null?void 0:i[1];o==null?(console.warn(`Tried to add a texture transform bind to the material ${(r=e.name)!=null?r:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],o.forEach(a=>{var s;const u=(s=e[a])==null?void 0:s.clone();if(!u)return null;e[a]=u;const h=u.offset.clone(),c=u.repeat.clone(),p=n.clone().sub(h),m=t.clone().sub(c);this._properties.push({name:a,initialOffset:h,deltaOffset:p,initialScale:c,deltaScale:m})}))}applyWeight(e){this._properties.forEach(t=>{const n=this.material[t.name];n!==void 0&&(n.offset.add(Qi.copy(t.deltaOffset).multiplyScalar(e)),n.repeat.add(Qi.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{const t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}},d(me,"_VRMExpressionTextureTransformBind2"),me);ji._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};var yn=ji,Bo=new Set(["1.0","1.0-beta"]),qi=(fe=class{get name(){return"VRMExpressionLoaderPlugin"}constructor(e){this.parser=e}afterRoot(e){return S(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return S(this,null,function*(){const t=yield this._v1Import(e);if(t)return t;const n=yield this._v0Import(e);return n||null})}_v1Import(e){return S(this,null,function*(){var t,n;const i=this.parser.json;if(!(((t=i.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;const o=(n=i.extensions)==null?void 0:n.VRMC_vrm;if(!o)return null;const a=o.specVersion;if(!Bo.has(a))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;const s=o.expressions;if(!s)return null;const u=new Set(Object.values(kt)),h=new Map;s.preset!=null&&Object.entries(s.preset).forEach(([p,m])=>{if(m!=null){if(!u.has(p)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${p}" detected. Ignoring the expression`);return}h.set(p,m)}}),s.custom!=null&&Object.entries(s.custom).forEach(([p,m])=>{if(u.has(p)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${p}". Ignoring the expression`);return}h.set(p,m)});const c=new Mn;return yield Promise.all(Array.from(h.entries()).map(p=>S(this,[p],function*([m,_]){var f,g,v,x,T,w,y;const R=new vn(m);if(e.scene.add(R),R.isBinary=(f=_.isBinary)!=null?f:!1,R.overrideBlink=(g=_.overrideBlink)!=null?g:"none",R.overrideLookAt=(v=_.overrideLookAt)!=null?v:"none",R.overrideMouth=(x=_.overrideMouth)!=null?x:"none",(T=_.morphTargetBinds)==null||T.forEach(E=>S(this,null,function*(){var A;if(E.node===void 0||E.index===void 0)return;const b=yield zi(e,E.node),P=E.index;if(!b.every(L=>Array.isArray(L.morphTargetInfluences)&&P<L.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${_.name} attempts to index morph #${P} but not found.`);return}R.addBind(new Lt({primitives:b,index:P,weight:(A=E.weight)!=null?A:1}))})),_.materialColorBinds||_.textureTransformBinds){const E=[];e.scene.traverse(A=>{const b=A.material;b&&(Array.isArray(b)?E.push(...b):E.push(b))}),(w=_.materialColorBinds)==null||w.forEach(A=>S(this,null,function*(){E.filter(P=>{var L;const U=(L=this.parser.associations.get(P))==null?void 0:L.materials;return A.material===U}).forEach(P=>{R.addBind(new xn({material:P,type:A.type,targetValue:new xe.Color().fromArray(A.targetValue),targetAlpha:A.targetValue[3]}))})})),(y=_.textureTransformBinds)==null||y.forEach(A=>S(this,null,function*(){E.filter(P=>{var L;const U=(L=this.parser.associations.get(P))==null?void 0:L.materials;return A.material===U}).forEach(P=>{var L,U;R.addBind(new yn({material:P,offset:new xe.Vector2().fromArray((L=A.offset)!=null?L:[0,0]),scale:new xe.Vector2().fromArray((U=A.scale)!=null?U:[1,1])}))})}))}c.registerExpression(R)}))),c})}_v0Import(e){return S(this,null,function*(){var t;const n=this.parser.json,i=(t=n.extensions)==null?void 0:t.VRM;if(!i)return null;const r=i.blendShapeMaster;if(!r)return null;const o=new Mn,a=r.blendShapeGroups;if(!a)return o;const s=new Set;return yield Promise.all(a.map(u=>S(this,null,function*(){var h;const c=u.presetName,p=c!=null&&fe.v0v1PresetNameMap[c]||null,m=p??u.name;if(m==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(s.has(m)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${c} has duplicated entries. Ignoring the expression`);return}s.add(m);const _=new vn(m);e.scene.add(_),_.isBinary=(h=u.isBinary)!=null?h:!1,u.binds&&u.binds.forEach(g=>S(this,null,function*(){var v;if(g.mesh===void 0||g.index===void 0)return;const x=[];if((v=n.nodes)==null||v.forEach((w,y)=>{w.mesh===g.mesh&&x.push(y)}),x.length===0){console.warn(`VRMExpressionLoaderPlugin: ${u.name} attempts to bind a morph target to the mesh #${g.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}const T=g.index;yield Promise.all(x.map(w=>S(this,null,function*(){var y;const R=yield zi(e,w);if(!R.every(E=>Array.isArray(E.morphTargetInfluences)&&T<E.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${u.name} attempts to index ${T}th morph but not found.`);return}_.addBind(new Lt({primitives:R,index:T,weight:.01*((y=g.weight)!=null?y:100)}))})))}));const f=u.materialValues;f&&f.length!==0&&f.forEach(g=>{if(g.materialName===void 0||g.propertyName===void 0||g.targetValue===void 0)return;const v=[];e.scene.traverse(T=>{if(T.material){const w=T.material;Array.isArray(w)?v.push(...w.filter(y=>(y.name===g.materialName||y.name===g.materialName+" (Outline)")&&v.indexOf(y)===-1)):w.name===g.materialName&&v.indexOf(w)===-1&&v.push(w)}});const x=g.propertyName;v.forEach(T=>{if(x==="_MainTex_ST"){const y=new xe.Vector2(g.targetValue[0],g.targetValue[1]),R=new xe.Vector2(g.targetValue[2],g.targetValue[3]);R.y=1-R.y-y.y,_.addBind(new yn({material:T,scale:y,offset:R}));return}const w=Oo[x];if(w){_.addBind(new xn({material:T,type:w,targetValue:new xe.Color().fromArray(g.targetValue),targetAlpha:g.targetValue[3]}));return}console.warn(x+" is not supported")})}),o.registerExpression(_)}))),o})}},d(fe,"_VRMExpressionLoaderPlugin2"),fe);qi.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};var Rn=qi,Ho={None:"none",Block:"block",Blend:"blend"},wn=(z=class{constructor(e,t){this._firstPersonOnlyLayer=z.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=z.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=t}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(t=>({meshes:t.meshes.concat(),type:t.type})),this}clone(){return new z(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=z.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:t=z.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=t,this.meshAnnotations.forEach(n=>{n.meshes.forEach(i=>{n.type==="firstPersonOnly"?(i.layers.set(this._firstPersonOnlyLayer),i.traverse(r=>r.layers.set(this._firstPersonOnlyLayer))):n.type==="thirdPersonOnly"?(i.layers.set(this._thirdPersonOnlyLayer),i.traverse(r=>r.layers.set(this._thirdPersonOnlyLayer))):n.type==="auto"&&this._createHeadlessModel(i)})}),this._initializedLayers=!0)}_excludeTriangles(e,t,n,i){let r=0;if(t!=null&&t.length>0)for(let o=0;o<e.length;o+=3){const a=e[o],s=e[o+1],u=e[o+2],h=t[a],c=n[a];if(h[0]>0&&i.includes(c[0])||h[1]>0&&i.includes(c[1])||h[2]>0&&i.includes(c[2])||h[3]>0&&i.includes(c[3]))continue;const p=t[s],m=n[s];if(p[0]>0&&i.includes(m[0])||p[1]>0&&i.includes(m[1])||p[2]>0&&i.includes(m[2])||p[3]>0&&i.includes(m[3]))continue;const _=t[u],f=n[u];_[0]>0&&i.includes(f[0])||_[1]>0&&i.includes(f[1])||_[2]>0&&i.includes(f[2])||_[3]>0&&i.includes(f[3])||(e[r++]=a,e[r++]=s,e[r++]=u)}return r}_createErasedMesh(e,t){const n=new ye.SkinnedMesh(e.geometry.clone(),e.material);n.name=`${e.name}(erase)`,n.frustumCulled=e.frustumCulled,n.layers.set(this._firstPersonOnlyLayer);const i=n.geometry,r=i.getAttribute("skinIndex"),o=r instanceof ye.GLBufferAttribute?[]:r.array,a=[];for(let f=0;f<o.length;f+=4)a.push([o[f],o[f+1],o[f+2],o[f+3]]);const s=i.getAttribute("skinWeight"),u=s instanceof ye.GLBufferAttribute?[]:s.array,h=[];for(let f=0;f<u.length;f+=4)h.push([u[f],u[f+1],u[f+2],u[f+3]]);const c=i.getIndex();if(!c)throw new Error("The geometry doesn't have an index buffer");const p=Array.from(c.array),m=this._excludeTriangles(p,h,a,t),_=[];for(let f=0;f<m;f++)_[f]=p[f];return i.setIndex(_),e.onBeforeRender&&(n.onBeforeRender=e.onBeforeRender),n.bind(new ye.Skeleton(e.skeleton.bones,e.skeleton.boneInverses),new ye.Matrix4),n}_createHeadlessModelForSkinnedMesh(e,t){const n=[];if(t.skeleton.bones.forEach((r,o)=>{this._isEraseTarget(r)&&n.push(o)}),!n.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);const i=this._createErasedMesh(t,n);e.add(i)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer));else{const t=new ye.Group;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(n=>n.type==="SkinnedMesh").forEach(n=>{const i=n;this._createHeadlessModelForSkinnedMesh(t,i)})}else if(e.type==="SkinnedMesh"){const t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}},d(z,"_VRMFirstPerson2"),z);wn.DEFAULT_FIRSTPERSON_ONLY_LAYER=9,wn.DEFAULT_THIRDPERSON_ONLY_LAYER=10;var Tn=wn,Do=new Set(["1.0","1.0-beta"]),En=(Le=class{get name(){return"VRMFirstPersonLoaderPlugin"}constructor(e){this.parser=e}afterRoot(e){return S(this,null,function*(){const t=e.userData.vrmHumanoid;if(t!==null){if(t===void 0)throw new Error("VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");e.userData.vrmFirstPerson=yield this._import(e,t)}})}_import(e,t){return S(this,null,function*(){if(t==null)return null;const n=yield this._v1Import(e,t);if(n)return n;const i=yield this._v0Import(e,t);return i||null})}_v1Import(e,t){return S(this,null,function*(){var n,i;const r=this.parser.json;if(!(((n=r.extensionsUsed)==null?void 0:n.indexOf("VRMC_vrm"))!==-1))return null;const a=(i=r.extensions)==null?void 0:i.VRMC_vrm;if(!a)return null;const s=a.specVersion;if(!Do.has(s))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${s}"`),null;const u=a.firstPerson,h=[],c=yield Yi(e);return Array.from(c.entries()).forEach(([p,m])=>{var _,f;const g=(_=u?.meshAnnotations)==null?void 0:_.find(v=>v.node===p);h.push({meshes:m,type:(f=g?.type)!=null?f:"auto"})}),new Tn(t,h)})}_v0Import(e,t){return S(this,null,function*(){var n;const i=this.parser.json,r=(n=i.extensions)==null?void 0:n.VRM;if(!r)return null;const o=r.firstPerson;if(!o)return null;const a=[],s=yield Yi(e);return Array.from(s.entries()).forEach(([u,h])=>{const c=i.nodes[u],p=o.meshAnnotations?o.meshAnnotations.find(m=>m.mesh===c.mesh):void 0;a.push({meshes:h,type:this._convertV0FlagToV1Type(p?.firstPersonFlag)})}),new Tn(t,a)})}_convertV0FlagToV1Type(e){return e==="FirstPersonOnly"?"firstPersonOnly":e==="ThirdPersonOnly"?"thirdPersonOnly":e==="Both"?"both":"auto"}},d(Le,"VRMFirstPersonLoaderPlugin"),Le),Fo={Auto:"auto",Both:"both",ThirdPersonOnly:"thirdPersonOnly",FirstPersonOnly:"firstPersonOnly"},Zi=new At.Vector3,$i=new At.Vector3,ko=new At.Quaternion,Sn=(Ie=class extends At.Group{constructor(e){super(),this.vrmHumanoid=e,this._boneAxesMap=new Map,Object.values(e.humanBones).forEach(t=>{const n=new At.AxesHelper(1);n.matrixAutoUpdate=!1,n.material.depthTest=!1,n.material.depthWrite=!1,this.add(n),this._boneAxesMap.set(t,n)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(e=>{e.geometry.dispose(),e.material.dispose()})}updateMatrixWorld(e){Array.from(this._boneAxesMap.entries()).forEach(([t,n])=>{t.node.updateWorldMatrix(!0,!1),t.node.matrixWorld.decompose(Zi,ko,$i);const i=Zi.set(.1,.1,.1).divide($i);n.matrix.copy(t.node.matrixWorld).scale(i)}),super.updateMatrixWorld(e)}},d(Ie,"VRMHumanoidHelper"),Ie),Wt=["hips","spine","chest","upperChest","neck","head","leftEye","rightEye","jaw","leftUpperLeg","leftLowerLeg","leftFoot","leftToes","rightUpperLeg","rightLowerLeg","rightFoot","rightToes","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbMetacarpal","leftThumbProximal","leftThumbDistal","leftIndexProximal","leftIndexIntermediate","leftIndexDistal","leftMiddleProximal","leftMiddleIntermediate","leftMiddleDistal","leftRingProximal","leftRingIntermediate","leftRingDistal","leftLittleProximal","leftLittleIntermediate","leftLittleDistal","rightThumbMetacarpal","rightThumbProximal","rightThumbDistal","rightIndexProximal","rightIndexIntermediate","rightIndexDistal","rightMiddleProximal","rightMiddleIntermediate","rightMiddleDistal","rightRingProximal","rightRingIntermediate","rightRingDistal","rightLittleProximal","rightLittleIntermediate","rightLittleDistal"],Wo={Hips:"hips",Spine:"spine",Chest:"chest",UpperChest:"upperChest",Neck:"neck",Head:"head",LeftEye:"leftEye",RightEye:"rightEye",Jaw:"jaw",LeftUpperLeg:"leftUpperLeg",LeftLowerLeg:"leftLowerLeg",LeftFoot:"leftFoot",LeftToes:"leftToes",RightUpperLeg:"rightUpperLeg",RightLowerLeg:"rightLowerLeg",RightFoot:"rightFoot",RightToes:"rightToes",LeftShoulder:"leftShoulder",LeftUpperArm:"leftUpperArm",LeftLowerArm:"leftLowerArm",LeftHand:"leftHand",RightShoulder:"rightShoulder",RightUpperArm:"rightUpperArm",RightLowerArm:"rightLowerArm",RightHand:"rightHand",LeftThumbMetacarpal:"leftThumbMetacarpal",LeftThumbProximal:"leftThumbProximal",LeftThumbDistal:"leftThumbDistal",LeftIndexProximal:"leftIndexProximal",LeftIndexIntermediate:"leftIndexIntermediate",LeftIndexDistal:"leftIndexDistal",LeftMiddleProximal:"leftMiddleProximal",LeftMiddleIntermediate:"leftMiddleIntermediate",LeftMiddleDistal:"leftMiddleDistal",LeftRingProximal:"leftRingProximal",LeftRingIntermediate:"leftRingIntermediate",LeftRingDistal:"leftRingDistal",LeftLittleProximal:"leftLittleProximal",LeftLittleIntermediate:"leftLittleIntermediate",LeftLittleDistal:"leftLittleDistal",RightThumbMetacarpal:"rightThumbMetacarpal",RightThumbProximal:"rightThumbProximal",RightThumbDistal:"rightThumbDistal",RightIndexProximal:"rightIndexProximal",RightIndexIntermediate:"rightIndexIntermediate",RightIndexDistal:"rightIndexDistal",RightMiddleProximal:"rightMiddleProximal",RightMiddleIntermediate:"rightMiddleIntermediate",RightMiddleDistal:"rightMiddleDistal",RightRingProximal:"rightRingProximal",RightRingIntermediate:"rightRingIntermediate",RightRingDistal:"rightRingDistal",RightLittleProximal:"rightLittleProximal",RightLittleIntermediate:"rightLittleIntermediate",RightLittleDistal:"rightLittleDistal"},Ji={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck",leftEye:"head",rightEye:"head",jaw:"head",leftUpperLeg:"hips",leftLowerLeg:"leftUpperLeg",leftFoot:"leftLowerLeg",leftToes:"leftFoot",rightUpperLeg:"hips",rightLowerLeg:"rightUpperLeg",rightFoot:"rightLowerLeg",rightToes:"rightFoot",leftShoulder:"upperChest",leftUpperArm:"leftShoulder",leftLowerArm:"leftUpperArm",leftHand:"leftLowerArm",rightShoulder:"upperChest",rightUpperArm:"rightShoulder",rightLowerArm:"rightUpperArm",rightHand:"rightLowerArm",leftThumbMetacarpal:"leftHand",leftThumbProximal:"leftThumbMetacarpal",leftThumbDistal:"leftThumbProximal",leftIndexProximal:"leftHand",leftIndexIntermediate:"leftIndexProximal",leftIndexDistal:"leftIndexIntermediate",leftMiddleProximal:"leftHand",leftMiddleIntermediate:"leftMiddleProximal",leftMiddleDistal:"leftMiddleIntermediate",leftRingProximal:"leftHand",leftRingIntermediate:"leftRingProximal",leftRingDistal:"leftRingIntermediate",leftLittleProximal:"leftHand",leftLittleIntermediate:"leftLittleProximal",leftLittleDistal:"leftLittleIntermediate",rightThumbMetacarpal:"rightHand",rightThumbProximal:"rightThumbMetacarpal",rightThumbDistal:"rightThumbProximal",rightIndexProximal:"rightHand",rightIndexIntermediate:"rightIndexProximal",rightIndexDistal:"rightIndexIntermediate",rightMiddleProximal:"rightHand",rightMiddleIntermediate:"rightMiddleProximal",rightMiddleDistal:"rightMiddleIntermediate",rightRingProximal:"rightHand",rightRingIntermediate:"rightRingProximal",rightRingDistal:"rightRingIntermediate",rightLittleProximal:"rightHand",rightLittleIntermediate:"rightLittleProximal",rightLittleDistal:"rightLittleIntermediate"};function Ki(l){return l.invert?l.invert():l.inverse(),l}d(Ki,"quatInvertCompat");var ie=new Di.Vector3,re=new Di.Quaternion,An=(be=class{constructor(e){this.humanBones=e,this.restPose=this.getAbsolutePose()}getAbsolutePose(){const e={};return Object.keys(this.humanBones).forEach(t=>{const n=t,i=this.getBoneNode(n);i&&(ie.copy(i.position),re.copy(i.quaternion),e[n]={position:ie.toArray(),rotation:re.toArray()})}),e}getPose(){const e={};return Object.keys(this.humanBones).forEach(t=>{const n=t,i=this.getBoneNode(n);if(!i)return;ie.set(0,0,0),re.identity();const r=this.restPose[n];r?.position&&ie.fromArray(r.position).negate(),r?.rotation&&Ki(re.fromArray(r.rotation)),ie.add(i.position),re.premultiply(i.quaternion),e[n]={position:ie.toArray(),rotation:re.toArray()}}),e}setPose(e){Object.entries(e).forEach(([t,n])=>{const i=t,r=this.getBoneNode(i);if(!r)return;const o=this.restPose[i];o&&(n?.position&&(r.position.fromArray(n.position),o.position&&r.position.add(ie.fromArray(o.position))),n?.rotation&&(r.quaternion.fromArray(n.rotation),o.rotation&&r.quaternion.multiply(re.fromArray(o.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([e,t])=>{const n=this.getBoneNode(e);n&&(t?.position&&n.position.fromArray(t.position),t?.rotation&&n.quaternion.fromArray(t.rotation))})}getBone(e){var t;return(t=this.humanBones[e])!=null?t:void 0}getBoneNode(e){var t,n;return(n=(t=this.humanBones[e])==null?void 0:t.node)!=null?n:null}},d(be,"VRMRig"),be),Pn=new J.Vector3,zo=new J.Quaternion,Yo=new J.Vector3,er=(_e=class extends An{static _setupTransforms(e){const t=new J.Object3D;t.name="VRMHumanoidRig";const n={},i={},r={},o={};Wt.forEach(s=>{var u;const h=e.getBoneNode(s);if(h){const c=new J.Vector3,p=new J.Quaternion;h.updateWorldMatrix(!0,!1),h.matrixWorld.decompose(c,p,Pn),n[s]=c,i[s]=p,r[s]=h.quaternion.clone();const m=new J.Quaternion;(u=h.parent)==null||u.matrixWorld.decompose(Pn,m,Pn),o[s]=m}});const a={};return Wt.forEach(s=>{var u;const h=e.getBoneNode(s);if(h){const c=n[s];let p=s,m;for(;m==null&&(p=Ji[p],p!=null);)m=n[p];const _=new J.Object3D;_.name="Normalized_"+h.name,(p?(u=a[p])==null?void 0:u.node:t).add(_),_.position.copy(c),m&&_.position.sub(m),a[s]={node:_}}}),{rigBones:a,root:t,parentWorldRotations:o,boneRotations:r}}constructor(e){const{rigBones:t,root:n,parentWorldRotations:i,boneRotations:r}=_e._setupTransforms(e);super(t),this.original=e,this.root=n,this._parentWorldRotations=i,this._boneRotations=r}update(){Wt.forEach(e=>{const t=this.original.getBoneNode(e);if(t!=null){const n=this.getBoneNode(e),i=this._parentWorldRotations[e],r=zo.copy(i).invert(),o=this._boneRotations[e];if(t.quaternion.copy(n.quaternion).multiply(i).premultiply(r).multiply(o),e==="hips"){const a=n.getWorldPosition(Yo);t.parent.updateWorldMatrix(!0,!1);const s=t.parent.matrixWorld,u=a.applyMatrix4(s.invert());t.position.copy(u)}}})}},d(_e,"_VRMHumanoidRig"),_e),Ln=(ge=class{get restPose(){return console.warn("VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead."),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,t){var n;this.autoUpdateHumanBones=(n=t?.autoUpdateHumanBones)!=null?n:!0,this._rawHumanBones=new An(e),this._normalizedHumanBones=new er(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new An(e.humanBones),this._normalizedHumanBones=new er(this._rawHumanBones),this}clone(){return new ge(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn("VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead."),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn("VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead."),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn("VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead."),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn("VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead."),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn("VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead."),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn("VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead."),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},d(ge,"_VRMHumanoid"),ge),tr={Hips:"hips",Spine:"spine",Head:"head",LeftUpperLeg:"leftUpperLeg",LeftLowerLeg:"leftLowerLeg",LeftFoot:"leftFoot",RightUpperLeg:"rightUpperLeg",RightLowerLeg:"rightLowerLeg",RightFoot:"rightFoot",LeftUpperArm:"leftUpperArm",LeftLowerArm:"leftLowerArm",LeftHand:"leftHand",RightUpperArm:"rightUpperArm",RightLowerArm:"rightLowerArm",RightHand:"rightHand"},Xo=new Set(["1.0","1.0-beta"]),nr={leftThumbProximal:"leftThumbMetacarpal",leftThumbIntermediate:"leftThumbProximal",rightThumbProximal:"rightThumbMetacarpal",rightThumbIntermediate:"rightThumbProximal"},In=(Ue=class{get name(){return"VRMHumanoidLoaderPlugin"}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot,this.autoUpdateHumanBones=t?.autoUpdateHumanBones}afterRoot(e){return S(this,null,function*(){e.userData.vrmHumanoid=yield this._import(e)})}_import(e){return S(this,null,function*(){const t=yield this._v1Import(e);if(t)return t;const n=yield this._v0Import(e);return n||null})}_v1Import(e){return S(this,null,function*(){var t,n;const i=this.parser.json;if(!(((t=i.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;const o=(n=i.extensions)==null?void 0:n.VRMC_vrm;if(!o)return null;const a=o.specVersion;if(!Xo.has(a))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;const s=o.humanoid;if(!s)return null;const u=s.humanBones.leftThumbIntermediate!=null||s.humanBones.rightThumbIntermediate!=null,h={};s.humanBones!=null&&(yield Promise.all(Object.entries(s.humanBones).map(p=>S(this,[p],function*([m,_]){let f=m;const g=_.node;if(u){const x=nr[f];x!=null&&(f=x)}const v=yield this.parser.getDependency("node",g);if(v==null){console.warn(`A glTF node bound to the humanoid bone ${f} (index = ${g}) does not exist`);return}h[f]={node:v}}))));const c=new Ln(this._ensureRequiredBonesExist(h),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(e.scene.add(c.normalizedHumanBonesRoot),this.helperRoot){const p=new Sn(c);this.helperRoot.add(p),p.renderOrder=this.helperRoot.renderOrder}return c})}_v0Import(e){return S(this,null,function*(){var t;const i=(t=this.parser.json.extensions)==null?void 0:t.VRM;if(!i)return null;const r=i.humanoid;if(!r)return null;const o={};r.humanBones!=null&&(yield Promise.all(r.humanBones.map(s=>S(this,null,function*(){const u=s.bone,h=s.node;if(u==null||h==null)return;if(h<0){console.warn(`A glTF node index for the humanoid bone ${u} is negative (${h}), ignoring this bone.`);return}const c=yield this.parser.getDependency("node",h);if(c==null){console.warn(`A glTF node bound to the humanoid bone ${u} (index = ${h}) does not exist`);return}const p=nr[u],m=p??u;if(o[m]!=null){console.warn(`Multiple bone entries for ${m} detected (index = ${h}), ignoring duplicated entries.`);return}o[m]={node:c}}))));const a=new Ln(this._ensureRequiredBonesExist(o),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(e.scene.add(a.normalizedHumanBonesRoot),this.helperRoot){const s=new Sn(a);this.helperRoot.add(s),s.renderOrder=this.helperRoot.renderOrder}return a})}_ensureRequiredBonesExist(e){const t=Object.values(tr).filter(n=>e[n]==null);if(t.length>0)throw new Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${t.join(", ")}`);return e}},d(Ue,"VRMHumanoidLoaderPlugin"),Ue),ir=(Ve=class extends gn.BufferGeometry{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new gn.BufferAttribute(new Float32Array(195),3),this.setAttribute("position",this._attrPos),this._attrIndex=new gn.BufferAttribute(new Uint16Array(189),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,e=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,e=!0),e&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let e=0;e<64;e++){const t=e/63*this._currentTheta;this._attrPos.setXYZ(e+1,this._currentRadius*Math.sin(t),0,this._currentRadius*Math.cos(t))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<63;e++)this._attrIndex.setXYZ(e*3,0,e+1,e+2);this._attrIndex.needsUpdate=!0}},d(Ve,"FanBufferGeometry"),Ve),Go=(Ce=class extends Pt.BufferGeometry{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new Pt.Vector3,this._currentTail=new Pt.Vector3,this._attrPos=new Pt.BufferAttribute(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Pt.BufferAttribute(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,e=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<32;e++){const t=e/16*Math.PI;this._attrPos.setXYZ(e,Math.cos(t),Math.sin(t),0),this._attrPos.setXYZ(32+e,0,Math.cos(t),Math.sin(t)),this._attrPos.setXYZ(64+e,Math.sin(t),0,Math.cos(t))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<32;e++){const t=(e+1)%32;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(64+e*2,32+e,32+t),this._attrIndex.setXY(128+e*2,64+e,64+t)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},d(Ce,"LineAndSphereBufferGeometry"),Ce),zt=new C.Quaternion,rr=new C.Quaternion,It=new C.Vector3,or=new C.Vector3,sr=Math.sqrt(2)/2,Qo=new C.Quaternion(0,0,-sr,sr),jo=new C.Vector3(0,1,0),ar=(Oe=class extends C.Group{constructor(e){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=e;{const t=new ir;t.radius=.5;const n=new C.MeshBasicMaterial({color:65280,transparent:!0,opacity:.5,side:C.DoubleSide,depthTest:!1,depthWrite:!1});this._meshPitch=new C.Mesh(t,n),this.add(this._meshPitch)}{const t=new ir;t.radius=.5;const n=new C.MeshBasicMaterial({color:16711680,transparent:!0,opacity:.5,side:C.DoubleSide,depthTest:!1,depthWrite:!1});this._meshYaw=new C.Mesh(t,n),this.add(this._meshYaw)}{const t=new Go;t.radius=.1;const n=new C.LineBasicMaterial({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new C.LineSegments(t,n),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(e){const t=C.MathUtils.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=t,this._meshYaw.geometry.update();const n=C.MathUtils.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=n,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(It),this.vrmLookAt.getLookAtWorldQuaternion(zt),zt.multiply(this.vrmLookAt.getFaceFrontQuaternion(rr)),this._meshYaw.position.copy(It),this._meshYaw.quaternion.copy(zt),this._meshPitch.position.copy(It),this._meshPitch.quaternion.copy(zt),this._meshPitch.quaternion.multiply(rr.setFromAxisAngle(jo,t)),this._meshPitch.quaternion.multiply(Qo);const{target:i,autoUpdate:r}=this.vrmLookAt;i!=null&&r&&(i.getWorldPosition(or).sub(It),this._lineTarget.geometry.tail.copy(or),this._lineTarget.geometry.update(),this._lineTarget.position.copy(It)),super.updateMatrixWorld(e)}},d(Oe,"VRMLookAtHelper"),Oe),qo=new Fi.Vector3,Zo=new Fi.Vector3;function bn(l,e){return l.matrixWorld.decompose(qo,e,Zo),e}d(bn,"getWorldQuaternionLite");function Yt(l){return[Math.atan2(-l.z,l.x),Math.atan2(l.y,Math.sqrt(l.x*l.x+l.z*l.z))]}d(Yt,"calcAzimuthAltitude");function lr(l){const e=Math.round(l/2/Math.PI);return l-2*Math.PI*e}d(lr,"sanitizeAngle");var ur=new O.Vector3(0,0,1),$o=new O.Vector3,Jo=new O.Vector3,Ko=new O.Vector3,es=new O.Quaternion,Un=new O.Quaternion,dr=new O.Quaternion,ts=new O.Quaternion,Vn=new O.Euler,hr=(ve=class{constructor(e,t){this.offsetFromHeadBone=new O.Vector3,this.autoUpdate=!0,this.faceFront=new O.Vector3(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new O.Quaternion)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new O.Euler)}getEuler(e){return e.set(O.MathUtils.DEG2RAD*this._pitch,O.MathUtils.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new ve(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){const t=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){const t=this.humanoid.getRawBoneNode("head");return bn(t,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(ur)<.01)return e.copy(this._restHeadWorldQuaternion).invert();const[t,n]=Yt(this.faceFront);return Vn.set(0,.5*Math.PI+t,n,"YZX"),e.setFromEuler(Vn).premultiply(ts.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(Un),this.getFaceFrontQuaternion(dr),e.copy(ur).applyQuaternion(Un).applyQuaternion(dr).applyEuler(this.getEuler(Vn))}lookAt(e){const t=es.copy(this._restHeadWorldQuaternion).multiply(Ki(this.getLookAtWorldQuaternion(Un))),n=this.getLookAtWorldPosition(Jo),i=Ko.copy(e).sub(n).applyQuaternion(t).normalize(),[r,o]=Yt(this.faceFront),[a,s]=Yt(i),u=lr(a-r),h=lr(o-s);this._yaw=O.MathUtils.RAD2DEG*u,this._pitch=O.MathUtils.RAD2DEG*h,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition($o)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}},d(ve,"_VRMLookAt2"),ve);hr.EULER_ORDER="YXZ";var cr=hr,ns=new V.Vector3(0,0,1),G=new V.Quaternion,we=new V.Quaternion,F=new V.Euler(0,0,0,"YXZ"),bt=(Ne=class{constructor(e,t,n,i,r){this.humanoid=e,this.rangeMapHorizontalInner=t,this.rangeMapHorizontalOuter=n,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=r,this.faceFront=new V.Vector3(0,0,1),this._restQuatLeftEye=new V.Quaternion,this._restQuatRightEye=new V.Quaternion,this._restLeftEyeParentWorldQuat=new V.Quaternion,this._restRightEyeParentWorldQuat=new V.Quaternion;const o=this.humanoid.getRawBoneNode("leftEye"),a=this.humanoid.getRawBoneNode("rightEye");o&&(this._restQuatLeftEye.copy(o.quaternion),bn(o.parent,this._restLeftEyeParentWorldQuat)),a&&(this._restQuatRightEye.copy(a.quaternion),bn(a.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(e,t){const n=this.humanoid.getRawBoneNode("leftEye"),i=this.humanoid.getRawBoneNode("rightEye"),r=this.humanoid.getNormalizedBoneNode("leftEye"),o=this.humanoid.getNormalizedBoneNode("rightEye");n&&(t<0?F.x=-V.MathUtils.DEG2RAD*this.rangeMapVerticalDown.map(-t):F.x=V.MathUtils.DEG2RAD*this.rangeMapVerticalUp.map(t),e<0?F.y=-V.MathUtils.DEG2RAD*this.rangeMapHorizontalInner.map(-e):F.y=V.MathUtils.DEG2RAD*this.rangeMapHorizontalOuter.map(e),G.setFromEuler(F),this._getWorldFaceFrontQuat(we),r.quaternion.copy(we).multiply(G).multiply(we.invert()),G.copy(this._restLeftEyeParentWorldQuat),n.quaternion.copy(r.quaternion).multiply(G).premultiply(G.invert()).multiply(this._restQuatLeftEye)),i&&(t<0?F.x=-V.MathUtils.DEG2RAD*this.rangeMapVerticalDown.map(-t):F.x=V.MathUtils.DEG2RAD*this.rangeMapVerticalUp.map(t),e<0?F.y=-V.MathUtils.DEG2RAD*this.rangeMapHorizontalOuter.map(-e):F.y=V.MathUtils.DEG2RAD*this.rangeMapHorizontalInner.map(e),G.setFromEuler(F),this._getWorldFaceFrontQuat(we),o.quaternion.copy(we).multiply(G).multiply(we.invert()),G.copy(this._restRightEyeParentWorldQuat),i.quaternion.copy(o.quaternion).multiply(G).premultiply(G.invert()).multiply(this._restQuatRightEye))}lookAt(e){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");const t=V.MathUtils.RAD2DEG*e.y,n=V.MathUtils.RAD2DEG*e.x;this.applyYawPitch(t,n)}_getWorldFaceFrontQuat(e){if(this.faceFront.distanceToSquared(ns)<.01)return e.identity();const[t,n]=Yt(this.faceFront);return F.set(0,.5*Math.PI+t,n,"YZX"),e.setFromEuler(F)}},d(Ne,"VRMLookAtBoneApplier"),Ne);bt.type="bone";var Xt=(Be=class{constructor(e,t,n,i,r){this.expressions=e,this.rangeMapHorizontalInner=t,this.rangeMapHorizontalOuter=n,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=r}applyYawPitch(e,t){t<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-t))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(t))),e<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-e))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(e)))}lookAt(e){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");const t=ki.MathUtils.RAD2DEG*e.y,n=ki.MathUtils.RAD2DEG*e.x;this.applyYawPitch(t,n)}},d(Be,"VRMLookAtExpressionApplier"),Be);Xt.type="expression";var Cn=(He=class{constructor(e,t){this.inputMaxValue=e,this.outputScale=t}map(e){return this.outputScale*Xi(e/this.inputMaxValue)}},d(He,"VRMLookAtRangeMap"),He),is=new Set(["1.0","1.0-beta"]),Gt=.01,On=(De=class{get name(){return"VRMLookAtLoaderPlugin"}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return S(this,null,function*(){const t=e.userData.vrmHumanoid;if(t===null)return;if(t===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");const n=e.userData.vrmExpressionManager;if(n!==null){if(n===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first");e.userData.vrmLookAt=yield this._import(e,t,n)}})}_import(e,t,n){return S(this,null,function*(){if(t==null||n==null)return null;const i=yield this._v1Import(e,t,n);if(i)return i;const r=yield this._v0Import(e,t,n);return r||null})}_v1Import(e,t,n){return S(this,null,function*(){var i,r,o;const a=this.parser.json;if(!(((i=a.extensionsUsed)==null?void 0:i.indexOf("VRMC_vrm"))!==-1))return null;const u=(r=a.extensions)==null?void 0:r.VRMC_vrm;if(!u)return null;const h=u.specVersion;if(!is.has(h))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${h}"`),null;const c=u.lookAt;if(!c)return null;const p=c.type==="expression"?1:10,m=this._v1ImportRangeMap(c.rangeMapHorizontalInner,p),_=this._v1ImportRangeMap(c.rangeMapHorizontalOuter,p),f=this._v1ImportRangeMap(c.rangeMapVerticalDown,p),g=this._v1ImportRangeMap(c.rangeMapVerticalUp,p);let v;c.type==="expression"?v=new Xt(n,m,_,f,g):v=new bt(t,m,_,f,g);const x=this._importLookAt(t,v);return x.offsetFromHeadBone.fromArray((o=c.offsetFromHeadBone)!=null?o:[0,.06,0]),x})}_v1ImportRangeMap(e,t){var n,i;let r=(n=e?.inputMaxValue)!=null?n:90;const o=(i=e?.outputScale)!=null?i:t;return r<Gt&&(console.warn("VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!"),r=Gt),new Cn(r,o)}_v0Import(e,t,n){return S(this,null,function*(){var i,r,o,a;const u=(i=this.parser.json.extensions)==null?void 0:i.VRM;if(!u)return null;const h=u.firstPerson;if(!h)return null;const c=h.lookAtTypeName==="BlendShape"?1:10,p=this._v0ImportDegreeMap(h.lookAtHorizontalInner,c),m=this._v0ImportDegreeMap(h.lookAtHorizontalOuter,c),_=this._v0ImportDegreeMap(h.lookAtVerticalDown,c),f=this._v0ImportDegreeMap(h.lookAtVerticalUp,c);let g;h.lookAtTypeName==="BlendShape"?g=new Xt(n,p,m,_,f):g=new bt(t,p,m,_,f);const v=this._importLookAt(t,g);return h.firstPersonBoneOffset?v.offsetFromHeadBone.set((r=h.firstPersonBoneOffset.x)!=null?r:0,(o=h.firstPersonBoneOffset.y)!=null?o:.06,-((a=h.firstPersonBoneOffset.z)!=null?a:0)):v.offsetFromHeadBone.set(0,.06,0),v.faceFront.set(0,0,-1),g instanceof bt&&g.faceFront.set(0,0,-1),v})}_v0ImportDegreeMap(e,t){var n,i;const r=e?.curve;JSON.stringify(r)!=="[0,0,0,1,1,1,1,0]"&&console.warn("Curves of LookAtDegreeMap defined in VRM 0.0 are not supported");let o=(n=e?.xRange)!=null?n:90;const a=(i=e?.yRange)!=null?i:t;return o<Gt&&(console.warn("VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!"),o=Gt),new Cn(o,a)}_importLookAt(e,t){const n=new cr(e,t);if(this.helperRoot){const i=new ar(n);this.helperRoot.add(i),i.renderOrder=this.helperRoot.renderOrder}return n}},d(De,"VRMLookAtLoaderPlugin"),De),rs={Bone:"bone",Expression:"expression"};function os(l,e){return typeof l!="string"||l===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(l)&&(e=e.replace(/(^https?:\/\/[^/]+).*/i,"$1")),/^(https?:)?\/\//i.test(l)||/^data:.*,.*$/i.test(l)||/^blob:.*$/i.test(l)?l:e+l)}d(os,"resolveURL");var ss=new Set(["1.0","1.0-beta"]),Nn=(Fe=class{get name(){return"VRMMetaLoaderPlugin"}constructor(e,t){var n,i,r;this.parser=e,this.needThumbnailImage=(n=t?.needThumbnailImage)!=null?n:!1,this.acceptLicenseUrls=(i=t?.acceptLicenseUrls)!=null?i:["https://vrm.dev/licenses/1.0/"],this.acceptV0Meta=(r=t?.acceptV0Meta)!=null?r:!0}afterRoot(e){return S(this,null,function*(){e.userData.vrmMeta=yield this._import(e)})}_import(e){return S(this,null,function*(){const t=yield this._v1Import(e);if(t!=null)return t;const n=yield this._v0Import(e);return n??null})}_v1Import(e){return S(this,null,function*(){var t,n,i;const r=this.parser.json;if(!(((t=r.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;const a=(n=r.extensions)==null?void 0:n.VRMC_vrm;if(a==null)return null;const s=a.specVersion;if(!ss.has(s))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${s}"`),null;const u=a.meta;if(!u)return null;const h=u.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(h))throw new Error(`VRMMetaLoaderPlugin: The license url "${h}" is not accepted`);let p;return this.needThumbnailImage&&u.thumbnailImage!=null&&(p=(i=yield this._extractGLTFImage(u.thumbnailImage))!=null?i:void 0),{metaVersion:"1",name:u.name,version:u.version,authors:u.authors,copyrightInformation:u.copyrightInformation,contactInformation:u.contactInformation,references:u.references,thirdPartyLicenses:u.thirdPartyLicenses,thumbnailImage:p,licenseUrl:u.licenseUrl,avatarPermission:u.avatarPermission,allowExcessivelyViolentUsage:u.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:u.allowExcessivelySexualUsage,commercialUsage:u.commercialUsage,allowPoliticalOrReligiousUsage:u.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:u.allowAntisocialOrHateUsage,creditNotation:u.creditNotation,allowRedistribution:u.allowRedistribution,modification:u.modification,otherLicenseUrl:u.otherLicenseUrl}})}_v0Import(e){return S(this,null,function*(){var t;const i=(t=this.parser.json.extensions)==null?void 0:t.VRM;if(!i)return null;const r=i.meta;if(!r)return null;if(!this.acceptV0Meta)throw new Error("VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false");let o;return this.needThumbnailImage&&r.texture!=null&&r.texture!==-1&&(o=yield this.parser.getDependency("texture",r.texture)),{metaVersion:"0",allowedUserName:r.allowedUserName,author:r.author,commercialUssageName:r.commercialUssageName,contactInformation:r.contactInformation,licenseName:r.licenseName,otherLicenseUrl:r.otherLicenseUrl,otherPermissionUrl:r.otherPermissionUrl,reference:r.reference,sexualUssageName:r.sexualUssageName,texture:o??void 0,title:r.title,version:r.version,violentUssageName:r.violentUssageName}})}_extractGLTFImage(e){return S(this,null,function*(){var t;const i=(t=this.parser.json.images)==null?void 0:t[e];if(i==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${e}] of glTF as a thumbnail but the image doesn't exist`),null;let r=i.uri;if(i.bufferView!=null){const a=yield this.parser.getDependency("bufferView",i.bufferView),s=new Blob([a],{type:i.mimeType});r=URL.createObjectURL(s)}return r==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${e}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new Co.ImageLoader().loadAsync(os(r,this.parser.options.path)).catch(a=>(console.error(a),console.warn("VRMMetaLoaderPlugin: Failed to load a thumbnail image"),null))})}},d(Fe,"VRMMetaLoaderPlugin"),Fe),Bn=(ke=class{constructor(e){this.scene=e.scene,this.meta=e.meta,this.humanoid=e.humanoid,this.expressionManager=e.expressionManager,this.firstPerson=e.firstPerson,this.lookAt=e.lookAt}update(e){this.humanoid.update(),this.lookAt&&this.lookAt.update(e),this.expressionManager&&this.expressionManager.update()}},d(ke,"VRMCore"),ke),as=(We=class{get name(){return"VRMC_vrm"}constructor(e,t){var n,i,r,o,a;this.parser=e;const s=t?.helperRoot,u=t?.autoUpdateHumanBones;this.expressionPlugin=(n=t?.expressionPlugin)!=null?n:new Rn(e),this.firstPersonPlugin=(i=t?.firstPersonPlugin)!=null?i:new En(e),this.humanoidPlugin=(r=t?.humanoidPlugin)!=null?r:new In(e,{helperRoot:s,autoUpdateHumanBones:u}),this.lookAtPlugin=(o=t?.lookAtPlugin)!=null?o:new On(e,{helperRoot:s}),this.metaPlugin=(a=t?.metaPlugin)!=null?a:new Nn(e)}afterRoot(e){return S(this,null,function*(){yield this.metaPlugin.afterRoot(e),yield this.humanoidPlugin.afterRoot(e),yield this.expressionPlugin.afterRoot(e),yield this.lookAtPlugin.afterRoot(e),yield this.firstPersonPlugin.afterRoot(e);const t=e.userData.vrmMeta,n=e.userData.vrmHumanoid;if(t&&n){const i=new Bn({scene:e.scene,expressionManager:e.userData.vrmExpressionManager,firstPerson:e.userData.vrmFirstPerson,humanoid:n,lookAt:e.userData.vrmLookAt,meta:t});e.userData.vrmCore=i}})}},d(We,"VRMCoreLoaderPlugin"),We),pr=(ze=class extends Bn{constructor(e){super(e),this.materials=e.materials,this.springBoneManager=e.springBoneManager,this.nodeConstraintManager=e.nodeConstraintManager}update(e){super.update(e),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(e),this.materials&&this.materials.forEach(t=>{t.update&&t.update(e)})}},d(ze,"VRM"),ze);import*as mr from"three";import*as ls from"three";import*as us from"three";import*as I from"three";import*as ds from"three";var hs=Object.defineProperty,fr=Object.getOwnPropertySymbols,cs=Object.prototype.hasOwnProperty,ps=Object.prototype.propertyIsEnumerable,_r=d((l,e,t)=>e in l?hs(l,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[e]=t,"__defNormalProp"),gr=d((l,e)=>{for(var t in e||(e={}))cs.call(e,t)&&_r(l,t,e[t]);if(fr)for(var t of fr(e))ps.call(e,t)&&_r(l,t,e[t]);return l},"__spreadValues"),oe=d((l,e,t)=>new Promise((n,i)=>{var r=d(s=>{try{a(t.next(s))}catch(u){i(u)}},"fulfilled"),o=d(s=>{try{a(t.throw(s))}catch(u){i(u)}},"rejected"),a=d(s=>s.done?n(s.value):Promise.resolve(s.value).then(r,o),"step");a((t=t.apply(l,e)).next())}),"__async3"),ms={"":3e3,srgb:3001};function fs(l,e){parseInt(us.REVISION,10)>=152?l.colorSpace=e:l.encoding=ms[e]}d(fs,"setTextureColorSpace");var _s=(Ye=class{get pending(){return Promise.all(this._pendings)}constructor(e,t){this._parser=e,this._materialParams=t,this._pendings=[]}assignPrimitive(e,t){t!=null&&(this._materialParams[e]=t)}assignColor(e,t,n){if(t!=null){const i=new ls.Color().fromArray(t);n&&i.convertSRGBToLinear(),this._materialParams[e]=i}}assignTexture(e,t,n){return oe(this,null,function*(){const i=oe(this,null,function*(){if(t!=null){const r=yield this._parser.assignTexture(this._materialParams,e,t);if(r==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}n&&fs(r,"srgb")}});return this._pendings.push(i),i})}assignTextureByIndex(e,t,n){return oe(this,null,function*(){return this.assignTexture(e,t!=null?{index:t}:void 0,n)})}},d(Ye,"GLTFMToonMaterialParamsAssignHelper"),Ye),gs=`// #define PHONG

varying vec3 vViewPosition;

#ifndef FLAT_SHADED
  varying vec3 vNormal;
#endif

#include <common>

// #include <uv_pars_vertex>
#ifdef MTOON_USE_UV
  varying vec2 vUv;

  // COMPAT: pre-r151 uses a common uvTransform
  #if THREE_VRM_THREE_REVISION < 151
    uniform mat3 uvTransform;
  #endif
#endif

// #include <uv2_pars_vertex>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    attribute vec2 uv2;
    varying vec2 vUv2;
    uniform mat3 uv2Transform;
  #endif
#endif

// #include <displacementmap_pars_vertex>
// #include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
  uniform sampler2D outlineWidthMultiplyTexture;
  uniform mat3 outlineWidthMultiplyTextureUvTransform;
#endif

uniform float outlineWidthFactor;

void main() {

  // #include <uv_vertex>
  #ifdef MTOON_USE_UV
    // COMPAT: pre-r151 uses a common uvTransform
    #if THREE_VRM_THREE_REVISION >= 151
      vUv = uv;
    #else
      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
    #endif
  #endif

  // #include <uv2_vertex>
  // COMAPT: pre-r151 uses uv2 for lightMap and aoMap
  #if THREE_VRM_THREE_REVISION < 151
    #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
      vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
    #endif
  #endif

  #include <color_vertex>

  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>

  // we need this to compute the outline properly
  objectNormal = normalize( objectNormal );

  #include <defaultnormal_vertex>

  #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
    vNormal = normalize( transformedNormal );
  #endif

  #include <begin_vertex>

  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // #include <displacementmap_vertex>
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>

  vViewPosition = - mvPosition.xyz;

  #ifdef OUTLINE
    float worldNormalLength = length( transformedNormal );
    vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;

    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
      outlineOffset *= outlineTex;
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      outlineOffset *= vViewPosition.z / projectionMatrix[ 1 ].y;
    #endif

    gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif

  #include <worldpos_vertex>
  // #include <envmap_vertex>
  #include <shadowmap_vertex>
  #include <fog_vertex>

}`,vs=`// #define PHONG

uniform vec3 litFactor;

uniform float opacity;

uniform vec3 shadeColorFactor;
#ifdef USE_SHADEMULTIPLYTEXTURE
  uniform sampler2D shadeMultiplyTexture;
  uniform mat3 shadeMultiplyTextureUvTransform;
#endif

uniform float shadingShiftFactor;
uniform float shadingToonyFactor;

#ifdef USE_SHADINGSHIFTTEXTURE
  uniform sampler2D shadingShiftTexture;
  uniform mat3 shadingShiftTextureUvTransform;
  uniform float shadingShiftTextureScale;
#endif

uniform float giEqualizationFactor;

uniform vec3 parametricRimColorFactor;
#ifdef USE_RIMMULTIPLYTEXTURE
  uniform sampler2D rimMultiplyTexture;
  uniform mat3 rimMultiplyTextureUvTransform;
#endif
uniform float rimLightingMixFactor;
uniform float parametricRimFresnelPowerFactor;
uniform float parametricRimLiftFactor;

#ifdef USE_MATCAPTEXTURE
  uniform vec3 matcapFactor;
  uniform sampler2D matcapTexture;
  uniform mat3 matcapTextureUvTransform;
#endif

uniform vec3 emissive;
uniform float emissiveIntensity;

uniform vec3 outlineColorFactor;
uniform float outlineLightingMixFactor;

#ifdef USE_UVANIMATIONMASKTEXTURE
  uniform sampler2D uvAnimationMaskTexture;
  uniform mat3 uvAnimationMaskTextureUvTransform;
#endif

uniform float uvAnimationScrollXOffset;
uniform float uvAnimationScrollYOffset;
uniform float uvAnimationRotationPhase;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>

// #include <uv_pars_fragment>
#if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
  varying vec2 vUv;
#endif

// #include <uv2_pars_fragment>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    varying vec2 vUv2;
  #endif
#endif

#include <map_pars_fragment>

#ifdef USE_MAP
  uniform mat3 mapUvTransform;
#endif

// #include <alphamap_pars_fragment>

#include <alphatest_pars_fragment>

#include <aomap_pars_fragment>
// #include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>

#ifdef USE_EMISSIVEMAP
  uniform mat3 emissiveMapUvTransform;
#endif

// #include <envmap_common_pars_fragment>
// #include <envmap_pars_fragment>
// #include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>

// #include <bsdfs>
// COMPAT: pre-r151 doesn't have BRDF_Lambert in <common>
#if THREE_VRM_THREE_REVISION < 151
  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
    return RECIPROCAL_PI * diffuseColor;
  }
#endif

#include <lights_pars_begin>

#include <normal_pars_fragment>

// #include <lights_phong_pars_fragment>
varying vec3 vViewPosition;

struct MToonMaterial {
  vec3 diffuseColor;
  vec3 shadeColor;
  float shadingShift;
};

float linearstep( float a, float b, float t ) {
  return clamp( ( t - a ) / ( b - a ), 0.0, 1.0 );
}

/**
 * Convert NdotL into toon shading factor using shadingShift and shadingToony
 */
float getShading(
  const in float dotNL,
  const in float shadow,
  const in float shadingShift
) {
  float shading = dotNL;
  shading = shading + shadingShift;
  shading = linearstep( -1.0 + shadingToonyFactor, 1.0 - shadingToonyFactor, shading );
  shading *= shadow;
  return shading;
}

/**
 * Mix diffuseColor and shadeColor using shading factor and light color
 */
vec3 getDiffuse(
  const in MToonMaterial material,
  const in float shading,
  in vec3 lightColor
) {
  #ifdef DEBUG_LITSHADERATE
    return vec3( BRDF_Lambert( shading * lightColor ) );
  #endif

  vec3 col = lightColor * BRDF_Lambert( mix( material.shadeColor, material.diffuseColor, shading ) );

  // The "comment out if you want to PBR absolutely" line
  #ifdef V0_COMPAT_SHADE
    col = min( col, material.diffuseColor );
  #endif

  return col;
}

// COMPAT: pre-r156 uses a struct GeometricContext
#if THREE_VRM_THREE_REVISION >= 157
  void RE_Direct_MToon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometryNormal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#else
  void RE_Direct_MToon( const in IncidentLight directLight, const in GeometricContext geometry, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometry.normal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in GeometricContext geometry, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#endif

#define RE_Direct RE_Direct_MToon
#define RE_IndirectDiffuse RE_IndirectDiffuse_MToon
#define Material_LightProbeLOD( material ) (0)

#include <shadowmap_pars_fragment>
// #include <bumpmap_pars_fragment>

// #include <normalmap_pars_fragment>
#ifdef USE_NORMALMAP

  uniform sampler2D normalMap;
  uniform mat3 normalMapUvTransform;
  uniform vec2 normalScale;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
#if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

  uniform mat3 normalMatrix;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( TANGENTSPACE_NORMALMAP ) )

  // Per-Pixel Tangent Space Normal Mapping
  // http://hacksoflife.blogspot.ch/2009/11/per-pixel-tangent-space-normal-mapping.html

  // three-vrm specific change: it requires \`uv\` as an input in order to support uv scrolls

  // Temporary compat against shader change @ Three.js r126, r151
  #if THREE_VRM_THREE_REVISION >= 151

    mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

      vec3 q0 = dFdx( eye_pos.xyz );
      vec3 q1 = dFdy( eye_pos.xyz );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = surf_norm;

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

      return mat3( T * scale, B * scale, N );

    }

  #else

    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {

      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = normalize( surf_norm );

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0
      // TODO: Is this still required? Or shall I make a PR about it?
      if ( length( T ) == 0.0 || length( B ) == 0.0 ) {
        return surf_norm;
      }

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );

      return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );

    }

  #endif

#endif

// #include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

// == post correction ==========================================================
void postCorrection() {
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}

// == main procedure ===========================================================
void main() {
  #include <clipping_planes_fragment>

  vec2 uv = vec2(0.5, 0.5);

  #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
    uv = vUv;

    float uvAnimMask = 1.0;
    #ifdef USE_UVANIMATIONMASKTEXTURE
      vec2 uvAnimationMaskTextureUv = ( uvAnimationMaskTextureUvTransform * vec3( uv, 1 ) ).xy;
      uvAnimMask = texture2D( uvAnimationMaskTexture, uvAnimationMaskTextureUv ).b;
    #endif

    float uvRotCos = cos( uvAnimationRotationPhase * uvAnimMask );
    float uvRotSin = sin( uvAnimationRotationPhase * uvAnimMask );
    uv = mat2( uvRotCos, -uvRotSin, uvRotSin, uvRotCos ) * ( uv - 0.5 ) + 0.5;
    uv = uv + vec2( uvAnimationScrollXOffset, uvAnimationScrollYOffset ) * uvAnimMask;
  #endif

  #ifdef DEBUG_UV
    gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
    #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
      gl_FragColor = vec4( uv, 0.0, 1.0 );
    #endif
    return;
  #endif

  vec4 diffuseColor = vec4( litFactor, opacity );
  ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  vec3 totalEmissiveRadiance = emissive * emissiveIntensity;

  #include <logdepthbuf_fragment>

  // #include <map_fragment>
  #ifdef USE_MAP
    vec2 mapUv = ( mapUvTransform * vec3( uv, 1 ) ).xy;
    vec4 sampledDiffuseColor = texture2D( map, mapUv );
    #ifdef DECODE_VIDEO_TEXTURE
      sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
    #endif
    diffuseColor *= sampledDiffuseColor;
  #endif

  // #include <color_fragment>
  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    diffuseColor.rgb *= vColor;
  #endif

  // #include <alphamap_fragment>

  #include <alphatest_fragment>

  // #include <specularmap_fragment>

  // #include <normal_fragment_begin>
  float faceDirection = gl_FrontFacing ? 1.0 : -1.0;

  #ifdef FLAT_SHADED

    vec3 fdx = dFdx( vViewPosition );
    vec3 fdy = dFdy( vViewPosition );
    vec3 normal = normalize( cross( fdx, fdy ) );

  #else

    vec3 normal = normalize( vNormal );

    #ifdef DOUBLE_SIDED

      normal *= faceDirection;

    #endif

  #endif

  #ifdef USE_NORMALMAP

    vec2 normalMapUv = ( normalMapUvTransform * vec3( uv, 1 ) ).xy;

  #endif

  #ifdef USE_NORMALMAP_TANGENTSPACE

    #ifdef USE_TANGENT

      mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn = getTangentFrame( - vViewPosition, normal, normalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn[0] *= faceDirection;
      tbn[1] *= faceDirection;

    #endif

  #endif

  #ifdef USE_CLEARCOAT_NORMALMAP

    #ifdef USE_TANGENT

      mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn2[0] *= faceDirection;
      tbn2[1] *= faceDirection;

    #endif

  #endif

  // non perturbed normal for clearcoat among others

  vec3 nonPerturbedNormal = normal;

  #ifdef OUTLINE
    normal *= -1.0;
  #endif

  // #include <normal_fragment_maps>

  // COMPAT: pre-r151
  // USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
  #if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

    normal = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

    #ifdef FLIP_SIDED

      normal = - normal;

    #endif

    #ifdef DOUBLE_SIDED

      normal = normal * faceDirection;

    #endif

    normal = normalize( normalMatrix * normal );

  // COMPAT: pre-r151
  // USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
  #elif defined( USE_NORMALMAP_TANGENTSPACE ) || defined( TANGENTSPACE_NORMALMAP )

    vec3 mapN = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0;
    mapN.xy *= normalScale;

    // COMPAT: pre-r151
    #if THREE_VRM_THREE_REVISION >= 151 || defined( USE_TANGENT )

      normal = normalize( tbn * mapN );

    #else

      normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN, faceDirection );

    #endif

  #endif

  // #include <emissivemap_fragment>
  #ifdef USE_EMISSIVEMAP
    vec2 emissiveMapUv = ( emissiveMapUvTransform * vec3( uv, 1 ) ).xy;
    totalEmissiveRadiance *= texture2D( emissiveMap, emissiveMapUv ).rgb;
  #endif

  #ifdef DEBUG_NORMAL
    gl_FragColor = vec4( 0.5 + 0.5 * normal, 1.0 );
    return;
  #endif

  // -- MToon: lighting --------------------------------------------------------
  // accumulation
  // #include <lights_phong_fragment>
  MToonMaterial material;

  material.diffuseColor = diffuseColor.rgb;

  material.shadeColor = shadeColorFactor;
  #ifdef USE_SHADEMULTIPLYTEXTURE
    vec2 shadeMultiplyTextureUv = ( shadeMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadeColor *= texture2D( shadeMultiplyTexture, shadeMultiplyTextureUv ).rgb;
  #endif

  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    material.shadeColor.rgb *= vColor;
  #endif

  material.shadingShift = shadingShiftFactor;
  #ifdef USE_SHADINGSHIFTTEXTURE
    vec2 shadingShiftTextureUv = ( shadingShiftTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadingShift += texture2D( shadingShiftTexture, shadingShiftTextureUv ).r * shadingShiftTextureScale;
  #endif

  // #include <lights_fragment_begin>

  // MToon Specific changes:
  // Since we want to take shadows into account of shading instead of irradiance,
  // we had to modify the codes that multiplies the results of shadowmap into color of direct lights.

  // COMPAT: pre-r156 uses a struct GeometricContext
  #if THREE_VRM_THREE_REVISION >= 157
    vec3 geometryPosition = - vViewPosition;
    vec3 geometryNormal = normal;
    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    vec3 geometryClearcoatNormal;

    #ifdef USE_CLEARCOAT

      geometryClearcoatNormal = clearcoatNormal;

    #endif
  #else
    GeometricContext geometry;

    geometry.position = - vViewPosition;
    geometry.normal = normal;
    geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    #ifdef USE_CLEARCOAT

      geometry.clearcoatNormal = clearcoatNormal;

    #endif
  #endif

  IncidentLight directLight;

  // since these variables will be used in unrolled loop, we have to define in prior
  float shadow;

  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

    PointLight pointLight;
    #if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
    PointLightShadow pointLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

      pointLight = pointLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getPointLightInfo( pointLight, geometryPosition, directLight );
      #else
        getPointLightInfo( pointLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
      pointLightShadow = pointLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

    SpotLight spotLight;
    // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS, r144+ uses NUM_SPOT_LIGHT_COORDS
    #if THREE_VRM_THREE_REVISION >= 144
      #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_COORDS > 0
      SpotLightShadow spotLightShadow;
      #endif
    #elif defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
    SpotLightShadow spotLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

      spotLight = spotLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getSpotLightInfo( spotLight, geometryPosition, directLight );
      #else
        getSpotLightInfo( spotLight, geometry, directLight );
      #endif

      shadow = 1.0;
      // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS and vSpotShadowCoord, r144+ uses NUM_SPOT_LIGHT_COORDS and vSpotLightCoord
      // COMPAT: pre-r166 does not have shadowIntensity, r166+ has shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif THREE_VRM_THREE_REVISION >= 144
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
      spotLightShadow = spotLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

    DirectionalLight directionalLight;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow directionalLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

      directionalLight = directionalLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getDirectionalLightInfo( directionalLight, directLight );
      #else
        getDirectionalLightInfo( directionalLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      directionalLightShadow = directionalLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  // #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

  //   RectAreaLight rectAreaLight;

  //   #pragma unroll_loop_start
  //   for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

  //     rectAreaLight = rectAreaLights[ i ];
  //     RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

  //   }
  //   #pragma unroll_loop_end

  // #endif

  #if defined( RE_IndirectDiffuse )

    vec3 iblIrradiance = vec3( 0.0 );

    vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

    // COMPAT: pre-r156 uses a struct GeometricContext
    // COMPAT: pre-r156 doesn't have a define USE_LIGHT_PROBES
    #if THREE_VRM_THREE_REVISION >= 157
      #if defined( USE_LIGHT_PROBES )
        irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
      #endif
    #else
      irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
    #endif

    #if ( NUM_HEMI_LIGHTS > 0 )

      #pragma unroll_loop_start
      for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

        // COMPAT: pre-r156 uses a struct GeometricContext
        #if THREE_VRM_THREE_REVISION >= 157
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
        #else
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
        #endif

      }
      #pragma unroll_loop_end

    #endif

  #endif

  // #if defined( RE_IndirectSpecular )

  //   vec3 radiance = vec3( 0.0 );
  //   vec3 clearcoatRadiance = vec3( 0.0 );

  // #endif

  #include <lights_fragment_maps>
  #include <lights_fragment_end>

  // modulation
  #include <aomap_fragment>

  vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;

  #ifdef DEBUG_LITSHADERATE
    gl_FragColor = vec4( col, diffuseColor.a );
    postCorrection();
    return;
  #endif

  // -- MToon: rim lighting -----------------------------------------
  vec3 viewDir = normalize( vViewPosition );

  #ifndef PHYSICALLY_CORRECT_LIGHTS
    reflectedLight.directSpecular /= PI;
  #endif
  vec3 rimMix = mix( vec3( 1.0 ), reflectedLight.directSpecular, rimLightingMixFactor );

  vec3 rim = parametricRimColorFactor * pow( saturate( 1.0 - dot( viewDir, normal ) + parametricRimLiftFactor ), parametricRimFresnelPowerFactor );

  #ifdef USE_MATCAPTEXTURE
    {
      vec3 x = normalize( vec3( viewDir.z, 0.0, -viewDir.x ) );
      vec3 y = cross( viewDir, x ); // guaranteed to be normalized
      vec2 sphereUv = 0.5 + 0.5 * vec2( dot( x, normal ), -dot( y, normal ) );
      sphereUv = ( matcapTextureUvTransform * vec3( sphereUv, 1 ) ).xy;
      vec3 matcap = texture2D( matcapTexture, sphereUv ).rgb;
      rim += matcapFactor * matcap;
    }
  #endif

  #ifdef USE_RIMMULTIPLYTEXTURE
    vec2 rimMultiplyTextureUv = ( rimMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    rim *= texture2D( rimMultiplyTexture, rimMultiplyTextureUv ).rgb;
  #endif

  col += rimMix * rim;

  // -- MToon: Emission --------------------------------------------------------
  col += totalEmissiveRadiance;

  // #include <envmap_fragment>

  // -- Almost done! -----------------------------------------------------------
  #if defined( OUTLINE )
    col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );
  #endif

  #ifdef OPAQUE
    diffuseColor.a = 1.0;
  #endif

  gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
}
`,vr={None:"none",Normal:"normal",LitShadeRate:"litShadeRate",UV:"uv"},Hn={None:"none",WorldCoordinates:"worldCoordinates",ScreenCoordinates:"screenCoordinates"},Ms={3e3:"",3001:"srgb"};function Dn(l){return parseInt(ds.REVISION,10)>=152?l.colorSpace:Ms[l.encoding]}d(Dn,"getTextureColorSpace");var Mr=(Xe=class extends I.ShaderMaterial{constructor(e={}){var t;super({vertexShader:gs,fragmentShader:vs}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=I.TangentSpaceNormalMap,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=vr.None,this._outlineWidthMode=Hn.None,this._isOutline=!1,e.transparentWithZWrite&&(e.depthWrite=!0),delete e.transparentWithZWrite,e.fog=!0,e.lights=!0,e.clipping=!0,this.uniforms=I.UniformsUtils.merge([I.UniformsLib.common,I.UniformsLib.normalmap,I.UniformsLib.emissivemap,I.UniformsLib.fog,I.UniformsLib.lights,{litFactor:{value:new I.Color(1,1,1)},mapUvTransform:{value:new I.Matrix3},colorAlpha:{value:1},normalMapUvTransform:{value:new I.Matrix3},shadeColorFactor:{value:new I.Color(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new I.Matrix3},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new I.Matrix3},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new I.Color(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new I.Matrix3},parametricRimColorFactor:{value:new I.Color(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new I.Matrix3},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new I.Color(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new I.Matrix3},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new I.Matrix3},outlineWidthFactor:{value:0},outlineColorFactor:{value:new I.Color(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new I.Matrix3},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(t=e.uniforms)!=null?t:{}]),this.setValues(e),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([n,i])=>`${n}:${i}`),this.matcapTexture?`matcapTextureColorSpace:${Dn(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${Dn(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${Dn(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=n=>{const i=parseInt(I.REVISION,10),r=Object.entries(gr(gr({},this._generateDefines()),this.defines)).filter(([o,a])=>!!a).map(([o,a])=>`#define ${o} ${a}`).join(`
`)+`
`;n.vertexShader=r+n.vertexShader,n.fragmentShader=r+n.fragmentShader,i<154&&(n.fragmentShader=n.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(e){this.uniforms.litFactor.value=e}get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get normalMap(){return this.uniforms.normalMap.value}set normalMap(e){this.uniforms.normalMap.value=e}get normalScale(){return this.uniforms.normalScale.value}set normalScale(e){this.uniforms.normalScale.value=e}get emissive(){return this.uniforms.emissive.value}set emissive(e){this.uniforms.emissive.value=e}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(e){this.uniforms.emissiveIntensity.value=e}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(e){this.uniforms.emissiveMap.value=e}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(e){this.uniforms.shadeColorFactor.value=e}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(e){this.uniforms.shadeMultiplyTexture.value=e}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(e){this.uniforms.shadingShiftFactor.value=e}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(e){this.uniforms.shadingShiftTexture.value=e}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(e){this.uniforms.shadingShiftTextureScale.value=e}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(e){this.uniforms.shadingToonyFactor.value=e}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(e){this.uniforms.giEqualizationFactor.value=e}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(e){this.uniforms.matcapFactor.value=e}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(e){this.uniforms.matcapTexture.value=e}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(e){this.uniforms.parametricRimColorFactor.value=e}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(e){this.uniforms.rimMultiplyTexture.value=e}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(e){this.uniforms.rimLightingMixFactor.value=e}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(e){this.uniforms.parametricRimFresnelPowerFactor.value=e}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(e){this.uniforms.parametricRimLiftFactor.value=e}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(e){this.uniforms.outlineWidthMultiplyTexture.value=e}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(e){this.uniforms.outlineWidthFactor.value=e}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(e){this.uniforms.outlineColorFactor.value=e}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(e){this.uniforms.outlineLightingMixFactor.value=e}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(e){this.uniforms.uvAnimationMaskTexture.value=e}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(e){this.uniforms.uvAnimationScrollXOffset.value=e}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(e){this.uniforms.uvAnimationScrollYOffset.value=e}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(e){this.uniforms.uvAnimationRotationPhase.value=e}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(e){this._ignoreVertexColor=e,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(e){this._v0CompatShade=e,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(e){this._debugMode=e,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(e){this._outlineWidthMode=e,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(e){this._isOutline=e,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(e){this._uploadUniformsWorkaround(),this._updateUVAnimation(e)}copy(e){return super.copy(e),this.map=e.map,this.normalMap=e.normalMap,this.emissiveMap=e.emissiveMap,this.shadeMultiplyTexture=e.shadeMultiplyTexture,this.shadingShiftTexture=e.shadingShiftTexture,this.matcapTexture=e.matcapTexture,this.rimMultiplyTexture=e.rimMultiplyTexture,this.outlineWidthMultiplyTexture=e.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=e.uvAnimationMaskTexture,this.normalMapType=e.normalMapType,this.uvAnimationScrollXSpeedFactor=e.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=e.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=e.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=e.ignoreVertexColor,this.v0CompatShade=e.v0CompatShade,this.debugMode=e.debugMode,this.outlineWidthMode=e.outlineWidthMode,this.isOutline=e.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(e){this.uniforms.uvAnimationScrollXOffset.value+=e*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=e*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=e*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){const e=parseInt(I.REVISION,10),t=this.outlineWidthMultiplyTexture!==null,n=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:e,OUTLINE:this._isOutline,MTOON_USE_UV:t||n,MTOON_UVS_VERTEX_ONLY:t&&!n,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===Hn.ScreenCoordinates}}_updateTextureMatrix(e,t){e.value&&(e.value.matrixAutoUpdate&&e.value.updateMatrix(),t.value.copy(e.value.matrix))}},d(Xe,"MToonMaterial"),Xe),xs=new Set(["1.0","1.0-beta"]),xr=($=class{get name(){return $.EXTENSION_NAME}constructor(e,t={}){var n,i,r,o;this.parser=e,this.materialType=(n=t.materialType)!=null?n:Mr,this.renderOrderOffset=(i=t.renderOrderOffset)!=null?i:0,this.v0CompatShade=(r=t.v0CompatShade)!=null?r:!1,this.debugMode=(o=t.debugMode)!=null?o:"none",this._mToonMaterialSet=new Set}beforeRoot(){return oe(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return oe(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,t){const n=this._getMToonExtension(e);return n?this._extendMaterialParams(n,t):null}loadMesh(e){return oe(this,null,function*(){var t;const n=this.parser,r=(t=n.json.meshes)==null?void 0:t[e];if(r==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);const o=r.primitives,a=yield n.loadMesh(e);if(o.length===1){const s=a,u=o[0].material;u!=null&&this._setupPrimitive(s,u)}else{const s=a;for(let u=0;u<o.length;u++){const h=s.children[u],c=o[u].material;c!=null&&this._setupPrimitive(h,c)}}return a})}_removeUnlitExtensionIfMToonExists(){const n=this.parser.json.materials;n?.map((i,r)=>{var o;this._getMToonExtension(r)&&((o=i.extensions)!=null&&o.KHR_materials_unlit)&&delete i.extensions.KHR_materials_unlit})}_getMToonExtension(e){var t,n;const o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}const a=(n=o.extensions)==null?void 0:n[$.EXTENSION_NAME];if(a==null)return;const s=a.specVersion;if(!xs.has(s)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${$.EXTENSION_NAME} specVersion "${s}"`);return}return a}_extendMaterialParams(e,t){return oe(this,null,function*(){var n;delete t.metalness,delete t.roughness;const i=new _s(this.parser,t);i.assignPrimitive("transparentWithZWrite",e.transparentWithZWrite),i.assignColor("shadeColorFactor",e.shadeColorFactor),i.assignTexture("shadeMultiplyTexture",e.shadeMultiplyTexture,!0),i.assignPrimitive("shadingShiftFactor",e.shadingShiftFactor),i.assignTexture("shadingShiftTexture",e.shadingShiftTexture,!0),i.assignPrimitive("shadingShiftTextureScale",(n=e.shadingShiftTexture)==null?void 0:n.scale),i.assignPrimitive("shadingToonyFactor",e.shadingToonyFactor),i.assignPrimitive("giEqualizationFactor",e.giEqualizationFactor),i.assignColor("matcapFactor",e.matcapFactor),i.assignTexture("matcapTexture",e.matcapTexture,!0),i.assignColor("parametricRimColorFactor",e.parametricRimColorFactor),i.assignTexture("rimMultiplyTexture",e.rimMultiplyTexture,!0),i.assignPrimitive("rimLightingMixFactor",e.rimLightingMixFactor),i.assignPrimitive("parametricRimFresnelPowerFactor",e.parametricRimFresnelPowerFactor),i.assignPrimitive("parametricRimLiftFactor",e.parametricRimLiftFactor),i.assignPrimitive("outlineWidthMode",e.outlineWidthMode),i.assignPrimitive("outlineWidthFactor",e.outlineWidthFactor),i.assignTexture("outlineWidthMultiplyTexture",e.outlineWidthMultiplyTexture,!1),i.assignColor("outlineColorFactor",e.outlineColorFactor),i.assignPrimitive("outlineLightingMixFactor",e.outlineLightingMixFactor),i.assignTexture("uvAnimationMaskTexture",e.uvAnimationMaskTexture,!1),i.assignPrimitive("uvAnimationScrollXSpeedFactor",e.uvAnimationScrollXSpeedFactor),i.assignPrimitive("uvAnimationScrollYSpeedFactor",e.uvAnimationScrollYSpeedFactor),i.assignPrimitive("uvAnimationRotationSpeedFactor",e.uvAnimationRotationSpeedFactor),i.assignPrimitive("v0CompatShade",this.v0CompatShade),i.assignPrimitive("debugMode",this.debugMode),yield i.pending})}_setupPrimitive(e,t){const n=this._getMToonExtension(t);if(n){const i=this._parseRenderOrder(n);e.renderOrder=i+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode=="string"&&e.outlineWidthMode!=="none"&&typeof e.outlineWidthFactor=="number"&&e.outlineWidthFactor>0}_generateOutline(e){const t=e.material;if(!(t instanceof mr.Material)||!this._shouldGenerateOutline(t))return;e.material=[t];const n=t.clone();n.name+=" (Outline)",n.isOutline=!0,n.side=mr.BackSide,e.material.push(n);const i=e.geometry,r=i.index?i.index.count:i.attributes.position.count/3;i.addGroup(0,r,0),i.addGroup(0,r,1)}_addToMaterialSet(e){const t=e.material,n=new Set;Array.isArray(t)?t.forEach(i=>n.add(i)):n.add(t);for(const i of n)this._mToonMaterialSet.add(i)}_parseRenderOrder(e){var t;return(e.transparentWithZWrite?0:19)+((t=e.renderQueueOffsetNumber)!=null?t:0)}},d($,"_MToonMaterialLoaderPlugin2"),$);xr.EXTENSION_NAME="VRMC_materials_mtoon";var yr=xr,ys=d((l,e,t)=>new Promise((n,i)=>{var r=d(s=>{try{a(t.next(s))}catch(u){i(u)}},"fulfilled"),o=d(s=>{try{a(t.throw(s))}catch(u){i(u)}},"rejected"),a=d(s=>s.done?n(s.value):Promise.resolve(s.value).then(r,o),"step");a((t=t.apply(l,e)).next())}),"__async4"),Rr=(te=class{get name(){return te.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return ys(this,null,function*(){const n=this._getHDREmissiveMultiplierExtension(e);if(n==null)return;console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");const i=n.emissiveMultiplier;t.emissiveIntensity=i})}_getHDREmissiveMultiplierExtension(e){var t,n;const o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}const a=(n=o.extensions)==null?void 0:n[te.EXTENSION_NAME];if(a!=null)return a}},d(te,"_VRMMaterialsHDREmissiveMultiplierLoaderPlugin2"),te);Rr.EXTENSION_NAME="VRMC_materials_hdr_emissiveMultiplier";var Rs=Rr;import*as ws from"three";var Ts=Object.defineProperty,Es=Object.defineProperties,Ss=Object.getOwnPropertyDescriptors,wr=Object.getOwnPropertySymbols,As=Object.prototype.hasOwnProperty,Ps=Object.prototype.propertyIsEnumerable,Tr=d((l,e,t)=>e in l?Ts(l,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[e]=t,"__defNormalProp2"),Q=d((l,e)=>{for(var t in e||(e={}))As.call(e,t)&&Tr(l,t,e[t]);if(wr)for(var t of wr(e))Ps.call(e,t)&&Tr(l,t,e[t]);return l},"__spreadValues2"),Er=d((l,e)=>Es(l,Ss(e)),"__spreadProps"),Ls=d((l,e,t)=>new Promise((n,i)=>{var r=d(s=>{try{a(t.next(s))}catch(u){i(u)}},"fulfilled"),o=d(s=>{try{a(t.throw(s))}catch(u){i(u)}},"rejected"),a=d(s=>s.done?n(s.value):Promise.resolve(s.value).then(r,o),"step");a((t=t.apply(l,e)).next())}),"__async5");function Te(l){return Math.pow(l,2.2)}d(Te,"gammaEOTF");var Is=(Ge=class{get name(){return"VRMMaterialsV0CompatPlugin"}constructor(e){var t;this.parser=e,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;const n=this.parser.json;n.extensionsUsed=(t=n.extensionsUsed)!=null?t:[],n.extensionsUsed.indexOf("KHR_texture_transform")===-1&&n.extensionsUsed.push("KHR_texture_transform")}beforeRoot(){return Ls(this,null,function*(){var e;const t=this.parser.json,n=(e=t.extensions)==null?void 0:e.VRM,i=n?.materialProperties;i&&(this._populateRenderQueueMap(i),i.forEach((r,o)=>{var a,s;const u=(a=t.materials)==null?void 0:a[o];if(u==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${o}] of glTF but the material doesn't exist`);return}if(r.shader==="VRM/MToon"){const h=this._parseV0MToonProperties(r,u);t.materials[o]=h}else if((s=r.shader)!=null&&s.startsWith("VRM/Unlit")){const h=this._parseV0UnlitProperties(r,u);t.materials[o]=h}else r.shader==="VRM_USE_GLTFSHADER"||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${r.shader}`)}))})}_parseV0MToonProperties(e,t){var n,i,r,o,a,s,u,h,c,p,m,_,f,g,v,x,T,w,y,R,E,A,b,P,L,U,k,Tt,Et,Z,X,Me,St,N,si,ai,li,ui,di,hi,ci,pi,mi,fi,_i,gi,vi,Mi,xi,yi,Ri,wi,Ti,Ei,Si;const Ai=(i=(n=e.keywordMap)==null?void 0:n._ALPHABLEND_ON)!=null?i:!1,eo=((r=e.floatProperties)==null?void 0:r._ZWrite)===1&&Ai,to=this._v0ParseRenderQueue(e),Pi=(a=(o=e.keywordMap)==null?void 0:o._ALPHATEST_ON)!=null?a:!1,no=Ai?"BLEND":Pi?"MASK":"OPAQUE",io=Pi?(u=(s=e.floatProperties)==null?void 0:s._Cutoff)!=null?u:.5:void 0,ro=((c=(h=e.floatProperties)==null?void 0:h._CullMode)!=null?c:2)===0,ne=this._portTextureTransform(e),oo=((m=(p=e.vectorProperties)==null?void 0:p._Color)!=null?m:[1,1,1,1]).map((Bi,Io)=>Io===3?Bi:Te(Bi)),Li=(_=e.textureProperties)==null?void 0:_._MainTex,so=Li!=null?{index:Li,extensions:Q({},ne)}:void 0,ao=(g=(f=e.floatProperties)==null?void 0:f._BumpScale)!=null?g:1,Ii=(v=e.textureProperties)==null?void 0:v._BumpMap,lo=Ii!=null?{index:Ii,scale:ao,extensions:Q({},ne)}:void 0,uo=((T=(x=e.vectorProperties)==null?void 0:x._EmissionColor)!=null?T:[0,0,0,1]).map(Te),bi=(w=e.textureProperties)==null?void 0:w._EmissionMap,ho=bi!=null?{index:bi,extensions:Q({},ne)}:void 0,co=((R=(y=e.vectorProperties)==null?void 0:y._ShadeColor)!=null?R:[.97,.81,.86,1]).map(Te),Ui=(E=e.textureProperties)==null?void 0:E._ShadeTexture,po=Ui!=null?{index:Ui,extensions:Q({},ne)}:void 0;let Bt=(b=(A=e.floatProperties)==null?void 0:A._ShadeShift)!=null?b:0,Ht=(L=(P=e.floatProperties)==null?void 0:P._ShadeToony)!=null?L:.9;Ht=ws.MathUtils.lerp(Ht,1,.5+.5*Bt),Bt=-Bt-(1-Ht);const Vi=(k=(U=e.floatProperties)==null?void 0:U._IndirectLightIntensity)!=null?k:.1,mo=Vi?1-Vi:void 0,fn=(Tt=e.textureProperties)==null?void 0:Tt._SphereAdd,fo=fn!=null?[1,1,1]:void 0,_o=fn!=null?{index:fn}:void 0,go=(Z=(Et=e.floatProperties)==null?void 0:Et._RimLightingMix)!=null?Z:0,Ci=(X=e.textureProperties)==null?void 0:X._RimTexture,vo=Ci!=null?{index:Ci,extensions:Q({},ne)}:void 0,Mo=((St=(Me=e.vectorProperties)==null?void 0:Me._RimColor)!=null?St:[0,0,0,1]).map(Te),xo=(si=(N=e.floatProperties)==null?void 0:N._RimFresnelPower)!=null?si:1,yo=(li=(ai=e.floatProperties)==null?void 0:ai._RimLift)!=null?li:0,Ro=["none","worldCoordinates","screenCoordinates"][(di=(ui=e.floatProperties)==null?void 0:ui._OutlineWidthMode)!=null?di:0];let _n=(ci=(hi=e.floatProperties)==null?void 0:hi._OutlineWidth)!=null?ci:0;_n=.01*_n;const Oi=(pi=e.textureProperties)==null?void 0:pi._OutlineWidthTexture,wo=Oi!=null?{index:Oi,extensions:Q({},ne)}:void 0,To=((fi=(mi=e.vectorProperties)==null?void 0:mi._OutlineColor)!=null?fi:[0,0,0]).map(Te),Eo=((gi=(_i=e.floatProperties)==null?void 0:_i._OutlineColorMode)!=null?gi:0)===1?(Mi=(vi=e.floatProperties)==null?void 0:vi._OutlineLightingMix)!=null?Mi:1:0,Ni=(xi=e.textureProperties)==null?void 0:xi._UvAnimMaskTexture,So=Ni!=null?{index:Ni,extensions:Q({},ne)}:void 0,Ao=(Ri=(yi=e.floatProperties)==null?void 0:yi._UvAnimScrollX)!=null?Ri:0;let Dt=(Ti=(wi=e.floatProperties)==null?void 0:wi._UvAnimScrollY)!=null?Ti:0;Dt!=null&&(Dt=-Dt);const Po=(Si=(Ei=e.floatProperties)==null?void 0:Ei._UvAnimRotation)!=null?Si:0,Lo={specVersion:"1.0",transparentWithZWrite:eo,renderQueueOffsetNumber:to,shadeColorFactor:co,shadeMultiplyTexture:po,shadingShiftFactor:Bt,shadingToonyFactor:Ht,giEqualizationFactor:mo,matcapFactor:fo,matcapTexture:_o,rimLightingMixFactor:go,rimMultiplyTexture:vo,parametricRimColorFactor:Mo,parametricRimFresnelPowerFactor:xo,parametricRimLiftFactor:yo,outlineWidthMode:Ro,outlineWidthFactor:_n,outlineWidthMultiplyTexture:wo,outlineColorFactor:To,outlineLightingMixFactor:Eo,uvAnimationMaskTexture:So,uvAnimationScrollXSpeedFactor:Ao,uvAnimationScrollYSpeedFactor:Dt,uvAnimationRotationSpeedFactor:Po};return Er(Q({},t),{pbrMetallicRoughness:{baseColorFactor:oo,baseColorTexture:so},normalTexture:lo,emissiveTexture:ho,emissiveFactor:uo,alphaMode:no,alphaCutoff:io,doubleSided:ro,extensions:{VRMC_materials_mtoon:Lo}})}_parseV0UnlitProperties(e,t){var n,i,r,o,a;const s=e.shader==="VRM/UnlitTransparentZWrite",u=e.shader==="VRM/UnlitTransparent"||s,h=this._v0ParseRenderQueue(e),c=e.shader==="VRM/UnlitCutout",p=u?"BLEND":c?"MASK":"OPAQUE",m=c?(i=(n=e.floatProperties)==null?void 0:n._Cutoff)!=null?i:.5:void 0,_=this._portTextureTransform(e),f=((o=(r=e.vectorProperties)==null?void 0:r._Color)!=null?o:[1,1,1,1]).map(Te),g=(a=e.textureProperties)==null?void 0:a._MainTex,v=g!=null?{index:g,extensions:Q({},_)}:void 0,x={specVersion:"1.0",transparentWithZWrite:s,renderQueueOffsetNumber:h,shadeColorFactor:f,shadeMultiplyTexture:v};return Er(Q({},t),{pbrMetallicRoughness:{baseColorFactor:f,baseColorTexture:v},alphaMode:p,alphaCutoff:m,extensions:{VRMC_materials_mtoon:x}})}_portTextureTransform(e){var t,n,i,r,o;const a=(t=e.vectorProperties)==null?void 0:t._MainTex;if(a==null)return{};const s=[(n=a?.[0])!=null?n:0,(i=a?.[1])!=null?i:0],u=[(r=a?.[2])!=null?r:1,(o=a?.[3])!=null?o:1];return s[1]=1-u[1]-s[1],{KHR_texture_transform:{offset:s,scale:u}}}_v0ParseRenderQueue(e){var t,n;const i=e.shader==="VRM/UnlitTransparentZWrite",r=((t=e.keywordMap)==null?void 0:t._ALPHABLEND_ON)!=null||e.shader==="VRM/UnlitTransparent"||i,o=((n=e.floatProperties)==null?void 0:n._ZWrite)===1||i;let a=0;if(r){const s=e.renderQueue;s!=null&&(o?a=this._renderQueueMapTransparentZWrite.get(s):a=this._renderQueueMapTransparent.get(s))}return a}_populateRenderQueueMap(e){const t=new Set,n=new Set;e.forEach(i=>{var r,o;const a=i.shader==="VRM/UnlitTransparentZWrite",s=((r=i.keywordMap)==null?void 0:r._ALPHABLEND_ON)!=null||i.shader==="VRM/UnlitTransparent"||a,u=((o=i.floatProperties)==null?void 0:o._ZWrite)===1||a;if(s){const h=i.renderQueue;h!=null&&(u?n.add(h):t.add(h))}}),t.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${t.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),n.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${n.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(t).sort().forEach((i,r)=>{const o=Math.min(Math.max(r-t.size+1,-9),0);this._renderQueueMapTransparent.set(i,o)}),Array.from(n).sort().forEach((i,r)=>{const o=Math.min(Math.max(r,0),9);this._renderQueueMapTransparentZWrite.set(i,o)})}},d(Ge,"VRMMaterialsV0CompatPlugin"),Ge);import*as se from"three";import*as K from"three";import*as Sr from"three";import*as Qt from"three";import*as ae from"three";var Ar=d((l,e,t)=>new Promise((n,i)=>{var r=d(s=>{try{a(t.next(s))}catch(u){i(u)}},"fulfilled"),o=d(s=>{try{a(t.throw(s))}catch(u){i(u)}},"rejected"),a=d(s=>s.done?n(s.value):Promise.resolve(s.value).then(r,o),"step");a((t=t.apply(l,e)).next())}),"__async6"),ee=new se.Vector3,jt=(Qe=class extends se.Group{constructor(e){super(),this._attrPosition=new se.BufferAttribute(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(se.DynamicDrawUsage);const t=new se.BufferGeometry;t.setAttribute("position",this._attrPosition);const n=new se.LineBasicMaterial({color:16711935,depthTest:!1,depthWrite:!1});this._line=new se.Line(t,n),this.add(this._line),this.constraint=e}updateMatrixWorld(e){ee.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,ee.x,ee.y,ee.z),this.constraint.source&&ee.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,ee.x,ee.y,ee.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(e)}},d(Qe,"VRMNodeConstraintHelper"),Qe);function Pr(l,e){return e.set(l.elements[12],l.elements[13],l.elements[14])}d(Pr,"decomposePosition");var bs=new Sr.Vector3,Us=new Sr.Vector3;function Vs(l,e){return l.decompose(bs,e,Us),e}d(Vs,"decomposeRotation");function qt(l){return l.invert?l.invert():l.inverse(),l}d(qt,"quatInvertCompat2");var Zt=(je=class{constructor(e,t){this.destination=e,this.source=t,this.weight=1}},d(je,"VRMNodeConstraint"),je),Cs=new K.Vector3,Os=new K.Vector3,Ns=new K.Vector3,Bs=new K.Quaternion,Hs=new K.Quaternion,Ds=new K.Quaternion,Lr=(qe=class extends Zt{get aimAxis(){return this._aimAxis}set aimAxis(e){this._aimAxis=e,this._v3AimAxis.set(e==="PositiveX"?1:e==="NegativeX"?-1:0,e==="PositiveY"?1:e==="NegativeY"?-1:0,e==="PositiveZ"?1:e==="NegativeZ"?-1:0)}get dependencies(){const e=new Set([this.source]);return this.destination.parent&&e.add(this.destination.parent),e}constructor(e,t){super(e,t),this._aimAxis="PositiveX",this._v3AimAxis=new K.Vector3(1,0,0),this._dstRestQuat=new K.Quaternion}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);const e=Bs.identity(),t=Hs.identity();this.destination.parent&&(Vs(this.destination.parent.matrixWorld,e),qt(t.copy(e)));const n=Cs.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(e),i=Pr(this.source.matrixWorld,Os).sub(Pr(this.destination.matrixWorld,Ns)).normalize(),r=Ds.setFromUnitVectors(n,i).premultiply(t).multiply(e).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(r,this.weight)}},d(qe,"VRMAimConstraint"),qe);function Fs(l,e){const t=[l];let n=l.parent;for(;n!==null;)t.unshift(n),n=n.parent;t.forEach(i=>{e(i)})}d(Fs,"traverseAncestorsFromRoot");var Ir=(Ze=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(e){this._constraints.add(e);let t=this._objectConstraintsMap.get(e.destination);t==null&&(t=new Set,this._objectConstraintsMap.set(e.destination,t)),t.add(e)}deleteConstraint(e){this._constraints.delete(e),this._objectConstraintsMap.get(e.destination).delete(e)}setInitState(){const e=new Set,t=new Set;for(const n of this._constraints)this._processConstraint(n,e,t,i=>i.setInitState())}update(){const e=new Set,t=new Set;for(const n of this._constraints)this._processConstraint(n,e,t,i=>i.update())}_processConstraint(e,t,n,i){if(n.has(e))return;if(t.has(e))throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");t.add(e);const r=e.dependencies;for(const o of r)Fs(o,a=>{const s=this._objectConstraintsMap.get(a);if(s)for(const u of s)this._processConstraint(u,t,n,i)});i(e),n.add(e)}},d(Ze,"VRMNodeConstraintManager"),Ze),ks=new Qt.Quaternion,Ws=new Qt.Quaternion,br=($e=class extends Zt{get dependencies(){return new Set([this.source])}constructor(e,t){super(e,t),this._dstRestQuat=new Qt.Quaternion,this._invSrcRestQuat=new Qt.Quaternion}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),qt(this._invSrcRestQuat.copy(this.source.quaternion))}update(){const e=ks.copy(this._invSrcRestQuat).multiply(this.source.quaternion),t=Ws.copy(this._dstRestQuat).multiply(e);this.destination.quaternion.copy(this._dstRestQuat).slerp(t,this.weight)}},d($e,"VRMRotationConstraint"),$e),zs=new ae.Vector3,Ys=new ae.Quaternion,Xs=new ae.Quaternion,Ur=(Je=class extends Zt{get rollAxis(){return this._rollAxis}set rollAxis(e){this._rollAxis=e,this._v3RollAxis.set(e==="X"?1:0,e==="Y"?1:0,e==="Z"?1:0)}get dependencies(){return new Set([this.source])}constructor(e,t){super(e,t),this._rollAxis="X",this._v3RollAxis=new ae.Vector3(1,0,0),this._dstRestQuat=new ae.Quaternion,this._invDstRestQuat=new ae.Quaternion,this._invSrcRestQuatMulDstRestQuat=new ae.Quaternion}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),qt(this._invDstRestQuat.copy(this._dstRestQuat)),qt(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){const e=Ys.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),t=zs.copy(this._v3RollAxis).applyQuaternion(e),i=Xs.setFromUnitVectors(t,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(e);this.destination.quaternion.copy(this._dstRestQuat).slerp(i,this.weight)}},d(Je,"VRMRollConstraint"),Je),Gs=new Set(["1.0","1.0-beta"]),Vr=(q=class{get name(){return q.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return Ar(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(e){return Ar(this,null,function*(){var t;const n=this.parser.json;if(!(((t=n.extensionsUsed)==null?void 0:t.indexOf(q.EXTENSION_NAME))!==-1))return null;const r=new Ir,o=yield this.parser.getDependencies("node");return o.forEach((a,s)=>{var u;const h=n.nodes[s],c=(u=h?.extensions)==null?void 0:u[q.EXTENSION_NAME];if(c==null)return;const p=c.specVersion;if(!Gs.has(p)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${q.EXTENSION_NAME} specVersion "${p}"`);return}const m=c.constraint;if(m.roll!=null){const _=this._importRollConstraint(a,o,m.roll);r.addConstraint(_)}else if(m.aim!=null){const _=this._importAimConstraint(a,o,m.aim);r.addConstraint(_)}else if(m.rotation!=null){const _=this._importRotationConstraint(a,o,m.rotation);r.addConstraint(_)}}),e.scene.updateMatrixWorld(),r.setInitState(),r})}_importRollConstraint(e,t,n){const{source:i,rollAxis:r,weight:o}=n,a=t[i],s=new Ur(e,a);if(r!=null&&(s.rollAxis=r),o!=null&&(s.weight=o),this.helperRoot){const u=new jt(s);this.helperRoot.add(u)}return s}_importAimConstraint(e,t,n){const{source:i,aimAxis:r,weight:o}=n,a=t[i],s=new Lr(e,a);if(r!=null&&(s.aimAxis=r),o!=null&&(s.weight=o),this.helperRoot){const u=new jt(s);this.helperRoot.add(u)}return s}_importRotationConstraint(e,t,n){const{source:i,weight:r}=n,o=t[i],a=new br(e,o);if(r!=null&&(a.weight=r),this.helperRoot){const s=new jt(a);this.helperRoot.add(s)}return a}},d(q,"_VRMNodeConstraintLoaderPlugin2"),q);Vr.EXTENSION_NAME="VRMC_node_constraint";var Cr=Vr;import*as $t from"three";import*as Jt from"three";import*as Kt from"three";import*as Or from"three";import*as Ee from"three";import*as Ut from"three";import*as en from"three";import*as tn from"three";import*as nn from"three";import*as Vt from"three";import*as Nr from"three";import*as le from"three";import*as Fn from"three";import*as Br from"three";import*as kn from"three";import*as rn from"three";import*as Wn from"three";import*as Hr from"three";import*as B from"three";import*as Qs from"three";import*as js from"three";import*as Dr from"three";import*as D from"three";var on=d((l,e,t)=>new Promise((n,i)=>{var r=d(s=>{try{a(t.next(s))}catch(u){i(u)}},"fulfilled"),o=d(s=>{try{a(t.throw(s))}catch(u){i(u)}},"rejected"),a=d(s=>s.done?n(s.value):Promise.resolve(s.value).then(r,o),"step");a((t=t.apply(l,e)).next())}),"__async7"),sn=(Ke=class{},d(Ke,"VRMSpringBoneColliderShape"),Ke),zn=new Jt.Vector3,ue=new Jt.Vector3,Yn=(et=class extends sn{get type(){return"capsule"}constructor(e){var t,n,i,r;super(),this.offset=(t=e?.offset)!=null?t:new Jt.Vector3(0,0,0),this.tail=(n=e?.tail)!=null?n:new Jt.Vector3(0,0,0),this.radius=(i=e?.radius)!=null?i:0,this.inside=(r=e?.inside)!=null?r:!1}calculateCollision(e,t,n,i){zn.setFromMatrixPosition(e),ue.subVectors(this.tail,this.offset).applyMatrix4(e),ue.sub(zn);const r=ue.lengthSq();i.copy(t).sub(zn);const o=ue.dot(i);o<=0||(r<=o||ue.multiplyScalar(o/r),i.sub(ue));const a=i.length(),s=this.inside?this.radius-n-a:a-n-this.radius;return s<0&&(i.multiplyScalar(1/a),this.inside&&i.negate()),s}},d(et,"VRMSpringBoneColliderShapeCapsule"),et),Xn=new Kt.Vector3,Fr=new Kt.Matrix3,Gn=(tt=class extends sn{get type(){return"plane"}constructor(e){var t,n;super(),this.offset=(t=e?.offset)!=null?t:new Kt.Vector3(0,0,0),this.normal=(n=e?.normal)!=null?n:new Kt.Vector3(0,0,1)}calculateCollision(e,t,n,i){i.setFromMatrixPosition(e),i.negate().add(t),Fr.getNormalMatrix(e),Xn.copy(this.normal).applyNormalMatrix(Fr).normalize();const r=i.dot(Xn)-n;return i.copy(Xn),r}},d(tt,"VRMSpringBoneColliderShapePlane"),tt),qs=new Or.Vector3,Qn=(nt=class extends sn{get type(){return"sphere"}constructor(e){var t,n,i;super(),this.offset=(t=e?.offset)!=null?t:new Or.Vector3(0,0,0),this.radius=(n=e?.radius)!=null?n:0,this.inside=(i=e?.inside)!=null?i:!1}calculateCollision(e,t,n,i){i.subVectors(t,qs.setFromMatrixPosition(e));const r=i.length(),o=this.inside?this.radius-n-r:r-n-this.radius;return o<0&&(i.multiplyScalar(1/r),this.inside&&i.negate()),o}},d(nt,"VRMSpringBoneColliderShapeSphere"),nt),j=new Ee.Vector3,Zs=(it=class extends Ee.BufferGeometry{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new Ee.Vector3,this._currentTail=new Ee.Vector3,this._shape=e,this._attrPos=new Ee.BufferAttribute(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ee.BufferAttribute(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;const t=this._shape.radius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),e=!0);const n=j.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(n)>1e-10&&(this._currentTail.copy(n),e=!0),e&&this._buildPosition()}_buildPosition(){j.copy(this._currentTail).sub(this._currentOffset);const e=j.length()/this._currentRadius;for(let i=0;i<=16;i++){const r=i/16*Math.PI;this._attrPos.setXYZ(i,-Math.sin(r),-Math.cos(r),0),this._attrPos.setXYZ(17+i,e+Math.sin(r),Math.cos(r),0),this._attrPos.setXYZ(34+i,-Math.sin(r),0,-Math.cos(r)),this._attrPos.setXYZ(51+i,e+Math.sin(r),0,Math.cos(r))}for(let i=0;i<32;i++){const r=i/16*Math.PI;this._attrPos.setXYZ(68+i,0,Math.sin(r),Math.cos(r)),this._attrPos.setXYZ(100+i,e,Math.sin(r),Math.cos(r))}const t=Math.atan2(j.y,Math.sqrt(j.x*j.x+j.z*j.z)),n=-Math.atan2(j.z,j.x);this.rotateZ(t),this.rotateY(n),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<34;e++){const t=(e+1)%34;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(68+e*2,34+e,34+t)}for(let e=0;e<32;e++){const t=(e+1)%32;this._attrIndex.setXY(136+e*2,68+e,68+t),this._attrIndex.setXY(200+e*2,100+e,100+t)}this._attrIndex.needsUpdate=!0}},d(it,"ColliderShapeCapsuleBufferGeometry"),it),$s=(rt=class extends Ut.BufferGeometry{constructor(e){super(),this.worldScale=1,this._currentOffset=new Ut.Vector3,this._currentNormal=new Ut.Vector3,this._shape=e,this._attrPos=new Ut.BufferAttribute(new Float32Array(18),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ut.BufferAttribute(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),e=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),e=!0),e&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},d(rt,"ColliderShapePlaneBufferGeometry"),rt),Js=(ot=class extends en.BufferGeometry{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new en.Vector3,this._shape=e,this._attrPos=new en.BufferAttribute(new Float32Array(288),3),this.setAttribute("position",this._attrPos),this._attrIndex=new en.BufferAttribute(new Uint16Array(192),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;const t=this._shape.radius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<32;e++){const t=e/16*Math.PI;this._attrPos.setXYZ(e,Math.cos(t),Math.sin(t),0),this._attrPos.setXYZ(32+e,0,Math.cos(t),Math.sin(t)),this._attrPos.setXYZ(64+e,Math.sin(t),0,Math.cos(t))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<32;e++){const t=(e+1)%32;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(64+e*2,32+e,32+t),this._attrIndex.setXY(128+e*2,64+e,64+t)}this._attrIndex.needsUpdate=!0}},d(ot,"ColliderShapeSphereBufferGeometry"),ot),Ks=new $t.Vector3,an=(st=class extends $t.Group{constructor(e){if(super(),this.matrixAutoUpdate=!1,this.collider=e,this.collider.shape instanceof Qn)this._geometry=new Js(this.collider.shape);else if(this.collider.shape instanceof Yn)this._geometry=new Zs(this.collider.shape);else if(this.collider.shape instanceof Gn)this._geometry=new $s(this.collider.shape);else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");const t=new $t.LineBasicMaterial({color:16711935,depthTest:!1,depthWrite:!1});this._line=new $t.LineSegments(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(e){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);const t=this.matrix.elements;this._geometry.worldScale=Ks.set(t[0],t[1],t[2]).length(),this._geometry.update(),super.updateMatrixWorld(e)}},d(st,"VRMSpringBoneColliderHelper"),st),ea=(at=class extends nn.BufferGeometry{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new nn.Vector3,this._springBone=e,this._attrPos=new nn.BufferAttribute(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new nn.BufferAttribute(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;const t=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<32;e++){const t=e/16*Math.PI;this._attrPos.setXYZ(e,Math.cos(t),Math.sin(t),0),this._attrPos.setXYZ(32+e,0,Math.cos(t),Math.sin(t)),this._attrPos.setXYZ(64+e,Math.sin(t),0,Math.cos(t))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<32;e++){const t=(e+1)%32;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(64+e*2,32+e,32+t),this._attrIndex.setXY(128+e*2,64+e,64+t)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},d(at,"SpringBoneBufferGeometry"),at),ta=new tn.Vector3,kr=(lt=class extends tn.Group{constructor(e){super(),this.matrixAutoUpdate=!1,this.springBone=e,this._geometry=new ea(this.springBone);const t=new tn.LineBasicMaterial({color:16776960,depthTest:!1,depthWrite:!1});this._line=new tn.LineSegments(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(e){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);const t=this.matrix.elements;this._geometry.worldScale=ta.set(t[0],t[1],t[2]).length(),this._geometry.update(),super.updateMatrixWorld(e)}},d(lt,"VRMSpringBoneJointHelper"),lt),na=new le.Vector3(1,0,0),ia=new le.Vector3(0,1,0),ra=new le.Vector3(0,-1,0),jn=new le.Quaternion,ln=(ut=class{get internalTotalRotationCache(){return this._totalRotationCache}constructor(){this.rotation=new le.Quaternion,this._totalRotationCache=new le.Quaternion,this._totalRotationInvCache=new le.Quaternion}internalPrecalcRotation(e,t){t.equals(ra)?jn.setFromAxisAngle(na,Math.PI):jn.setFromUnitVectors(ia,t),this._totalRotationCache.copy(e).multiply(jn).multiply(this.rotation),this._totalRotationInvCache.copy(this._totalRotationCache).invert()}},d(ut,"VRMSpringBoneLimit"),ut),oa=Math.sqrt(Number.EPSILON),qn=(dt=class extends ln{constructor(e){var t,n;super(),this.angle=Nr.MathUtils.clamp((t=e?.angle)!=null?t:Math.PI,0,Math.PI),this.rotation=(n=e?.rotation)!=null?n:new Nr.Quaternion}calculateLimit(e){e.applyQuaternion(this._totalRotationInvCache);const t=Math.cos(this.angle);let n=!1;if(e.y<t){n=!0;const i=1-e.y*e.y;if(i<oa)e.x=0,e.z=Math.sqrt(1-t*t);else{const r=Math.sqrt((1-t*t)/i);e.x*=r,e.z*=r}e.y=t}return e.applyQuaternion(this._totalRotationCache),n}},d(dt,"VRMSpringBoneLimitCone"),dt),un=4,H=4*un,sa=(ht=class extends Fn.BufferGeometry{constructor(e){super(),this._limit=e,this._currentAngle=e.angle,this._attrPos=new Fn.BufferAttribute(new Float32Array(3*(H+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Fn.BufferAttribute(new Uint16Array(2*(H+4)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let e=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,e=!0),e&&this._buildPosition()}_buildPosition(){const e=Math.cos(this._currentAngle),t=Math.sin(this._currentAngle);for(let n=0;n<H;n++){const i=2*Math.PI*(n/H);this._attrPos.setXYZ(n,t*Math.cos(i),e,t*Math.sin(i))}this._attrPos.setXYZ(H,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<H;e++){const t=(e+1)%H;this._attrIndex.setXY(e*2,e,t)}this._attrIndex.setXY(H*2,H,0),this._attrIndex.setXY(H*2+2,H,un),this._attrIndex.setXY(H*2+4,H,2*un),this._attrIndex.setXY(H*2+6,H,3*un),this._attrIndex.needsUpdate=!0}},d(ht,"LimitConeBufferGeometry"),ht),aa=Math.sqrt(Number.EPSILON),Zn=(ct=class extends ln{constructor(e){var t,n;super(),this.angle=Br.MathUtils.clamp((t=e?.angle)!=null?t:Math.PI,0,Math.PI),this.rotation=(n=e?.rotation)!=null?n:new Br.Quaternion}calculateLimit(e){e.applyQuaternion(this._totalRotationInvCache);let t=!1;const n=e.y*e.y+e.z*e.z;if(n<aa)t=!0,e.set(0,1,0);else{if(e.x!==0){t=!0;const r=1/Math.sqrt(n);e.set(0,e.y*r,e.z*r)}const i=Math.cos(this.angle);if(e.y<i){t=!0;const r=Math.sqrt(1-i*i),o=e.z<0?-1:1;e.y=i,e.z=r*o}}return e.applyQuaternion(this._totalRotationCache),t}},d(ct,"VRMSpringBoneLimitHinge"),ct),W=17,la=(pt=class extends kn.BufferGeometry{constructor(e){super(),this._limit=e,this._currentAngle=e.angle,this._attrPos=new kn.BufferAttribute(new Float32Array(3*(W+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new kn.BufferAttribute(new Uint16Array(2*(W+1)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let e=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<W;e++){const t=this._currentAngle*(2*(e/(W-1))-1);this._attrPos.setXYZ(e,0,Math.cos(t),Math.sin(t))}this._attrPos.setXYZ(W,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<W-1;e++)this._attrIndex.setXY(e*2,e,e+1);this._attrIndex.setXY(W*2-2,W-1,W),this._attrIndex.setXY(W*2,W,0),this._attrIndex.needsUpdate=!0}},d(pt,"LimitHingeBufferGeometry"),pt),Wr=Math.sqrt(Number.EPSILON),$n=(mt=class extends ln{constructor(e){var t,n,i;super(),this.pitch=rn.MathUtils.clamp((t=e?.pitch)!=null?t:Math.PI,0,Math.PI),this.yaw=rn.MathUtils.clamp((n=e?.yaw)!=null?n:Math.PI/2,0,Math.PI/2),this.rotation=(i=e?.rotation)!=null?i:new rn.Quaternion}calculateLimit(e){e.applyQuaternion(this._totalRotationInvCache);let t=!1,n;e.y<-1+Wr?n=Math.PI:Math.abs(e.x)>1-Wr?n=0:n=Math.atan2(e.z,e.y);let i=Math.asin(rn.MathUtils.clamp(e.x,-1,1));Math.abs(n)>this.pitch&&(t=!0,n=this.pitch*Math.sign(n)),Math.abs(i)>this.yaw&&(t=!0,i=this.yaw*Math.sign(i));const r=Math.cos(i),o=Math.sin(i);return e.set(o,r*Math.cos(n),r*Math.sin(n)),e.applyQuaternion(this._totalRotationCache),t}},d(mt,"VRMSpringBoneLimitSpherical"),mt),M=17,ua=(ft=class extends Wn.BufferGeometry{constructor(e){super(),this._limit=e,this._currentPitch=e.pitch,this._currentYaw=e.yaw,this._attrPos=new Wn.BufferAttribute(new Float32Array(3*(M+4*(M-1)+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Wn.BufferAttribute(new Uint16Array(2*(5*(M-1)+6)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let e=!1;this._currentPitch!==this._limit.pitch&&(this._currentPitch=this._limit.pitch,e=!0),this._currentYaw!==this._limit.yaw&&(this._currentYaw=this._limit.yaw,e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<M;e++){const t=this._currentPitch*(2*(e/(M-1))-1);this._attrPos.setXYZ(e,0,Math.cos(t),Math.sin(t))}{const e=Math.cos(this._currentYaw),t=Math.sin(this._currentYaw);for(let n=0;n<M-1;n++){const i=this._currentPitch*(2*(n/(M-1))-1),r=Math.cos(i),o=Math.sin(i);this._attrPos.setXYZ(M+n,t,e*r,e*o),this._attrPos.setXYZ(M+2*(M-1)+n,-t,e*r,-e*o)}}{const e=Math.cos(this._currentPitch),t=Math.sin(this._currentPitch);for(let n=0;n<M-1;n++){const i=this._currentYaw*(2*(n/(M-1))-1),r=Math.cos(i),o=Math.sin(i);this._attrPos.setXYZ(M+M-1+n,-o,r*e,r*t),this._attrPos.setXYZ(M+3*(M-1)+n,o,r*e,-r*t)}}this._attrPos.setXYZ(M+4*(M-1),0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<M-1;e++)this._attrIndex.setXY(e*2,e,e+1);for(let e=0;e<4*(M-1);e++){const t=(e+1)%(4*(M-1));this._attrIndex.setXY(2*(M-1+e),M+e,M+t)}this._attrIndex.setXY(2*(5*(M-1)),M+4*(M-1),0),this._attrIndex.setXY(2*(5*(M-1)+1),M+4*(M-1),M-1),this._attrIndex.setXY(2*(5*(M-1)+2),M+4*(M-1),M),this._attrIndex.setXY(2*(5*(M-1)+3),M+4*(M-1),M+(M-1)),this._attrIndex.setXY(2*(5*(M-1)+4),M+4*(M-1),M+2*(M-1)),this._attrIndex.setXY(2*(5*(M-1)+5),M+4*(M-1),M+3*(M-1)),this._attrIndex.needsUpdate=!0}},d(ft,"LimitSphericalBufferGeometry"),ft),zr=new Vt.Vector3,Yr=new Vt.Vector3,dn=(_t=class extends Vt.Group{constructor(e,t){if(super(),this.matrixAutoUpdate=!1,this.limit=e,this.joint=t,this.limit instanceof qn)this._geometry=new sa(this.limit);else if(this.limit instanceof Zn)this._geometry=new la(this.limit);else if(this.limit instanceof $n)this._geometry=new ua(this.limit);else throw new Error("VRMSpringBoneLimitHelper: Unknown limit type detected");const n=new Vt.LineBasicMaterial({color:65535,depthTest:!1,depthWrite:!1});this._line=new Vt.LineSegments(this._geometry,n),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(e){this.joint.bone.updateWorldMatrix(!0,!1),this.joint.bone.getWorldPosition(zr),Yr.setScalar(.5*this.joint.worldSpaceBoneLength),this.matrix.compose(zr,this.limit.internalTotalRotationCache,Yr),this._geometry.update(),super.updateMatrixWorld(e)}},d(_t,"VRMSpringBoneLimitHelper"),_t),hn=(gt=class extends Hr.Object3D{constructor(e){super(),this.colliderMatrix=new Hr.Matrix4,this.shape=e}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),da(this.colliderMatrix,this.matrixWorld,this.shape.offset)}},d(gt,"VRMSpringBoneCollider"),gt);function da(l,e,t){const n=e.elements;l.copy(e),t&&(l.elements[12]=n[0]*t.x+n[4]*t.y+n[8]*t.z+n[12],l.elements[13]=n[1]*t.x+n[5]*t.y+n[9]*t.z+n[13],l.elements[14]=n[2]*t.x+n[6]*t.y+n[10]*t.z+n[14])}d(da,"updateColliderMatrix");var ha=new js.Matrix4;function ca(l){return l.invert?l.invert():l.getInverse(ha.copy(l)),l}d(ca,"mat4InvertCompat");var pa=(vt=class{constructor(e){this._inverseCache=new Qs.Matrix4,this._shouldUpdateInverse=!0,this.matrix=e;const t={set:d((n,i,r)=>(this._shouldUpdateInverse=!0,n[i]=r,!0),"set")};this._originalElements=e.elements,e.elements=new Proxy(e.elements,t)}get inverse(){return this._shouldUpdateInverse&&(ca(this._inverseCache.copy(this.matrix)),this._shouldUpdateInverse=!1),this._inverseCache}revert(){this.matrix.elements=this._originalElements}},d(vt,"Matrix4InverseCache"),vt),ma=new Dr.Vector3,fa=new Dr.Vector3;function _a(l,e){return l.matrixWorld.decompose(ma,e,fa),e}d(_a,"getWorldQuaternionLite2");var Jn=new B.Matrix4,Se=new B.Vector3,Ct=new B.Vector3,cn=new B.Quaternion,Kn=new B.Matrix4,Xr=new B.Matrix4,Ot=new B.Vector3,de=new B.Vector3,Gr=(Mt=class{constructor(e,t,n={},i=[]){this._currentTail=new B.Vector3,this._prevTail=new B.Vector3,this._boneAxis=new B.Vector3,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new B.Matrix4,this._initialLocalRotation=new B.Quaternion,this._initialLocalChildPosition=new B.Vector3;var r,o,a,s,u,h;this.bone=e,this.bone.matrixAutoUpdate=!1,this.child=t,this.settings={hitRadius:(r=n.hitRadius)!=null?r:0,stiffness:(o=n.stiffness)!=null?o:1,gravityPower:(a=n.gravityPower)!=null?a:0,gravityDir:(u=(s=n.gravityDir)==null?void 0:s.clone())!=null?u:new B.Vector3(0,-1,0),dragForce:(h=n.dragForce)!=null?h:.4},this.limit=null,this.colliderGroups=i}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){const e=new Set,t=this.bone.parent;t&&e.add(t);for(let n=0;n<this.colliderGroups.length;n++)for(let i=0;i<this.colliderGroups[n].colliders.length;i++)e.add(this.colliderGroups[n].colliders[i]);return e}get center(){return this._center}set center(e){var t;(t=this._center)!=null&&t.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=e,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new pa(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:Jn}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);const e=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(e),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);const e=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(e),this._prevTail.copy(this._currentTail)}update(e){var t;if(e<=0)return;this._calcWorldSpaceBoneLength(),Kn.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),Xr.copy(Kn).invert(),Ot.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?_a(this.bone.parent,cn):cn.identity(),cn.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(cn,this._boneAxis));const n=Ct.copy(this._boneAxis).transformDirection(Kn);de.copy(this._currentTail).add(Se.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(n,this.settings.stiffness*e).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*e),de.sub(Ot).normalize(),(t=this.limit)==null||t.calculateLimit(de),de.multiplyScalar(this._worldSpaceBoneLength).add(Ot),this._collision(de),this._prevTail.copy(this._currentTail),this._currentTail.copy(de).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,Se.copy(de).applyMatrix4(Xr).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(e){var t;for(let n=0;n<this.colliderGroups.length;n++)for(let i=0;i<this.colliderGroups[n].colliders.length;i++){const r=this.colliderGroups[n].colliders[i],o=r.shape.calculateCollision(r.colliderMatrix,e,this.settings.hitRadius,Se);o<0&&(e.addScaledVector(Se,-o),e.sub(Ot).normalize(),(t=this.limit)==null||t.calculateLimit(e),e.multiplyScalar(this._worldSpaceBoneLength).add(Ot))}}_calcWorldSpaceBoneLength(){Se.setFromMatrixPosition(this.bone.matrixWorld),this.child?Ct.setFromMatrixPosition(this.child.matrixWorld):(Ct.copy(this._initialLocalChildPosition),Ct.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=Se.sub(Ct).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:Jn}_getMatrixWorldToCenter(){return this._center?this._center.userData.inverseCacheProxy.inverse:Jn}},d(Mt,"VRMSpringBoneJoint"),Mt);function ga(l,e){const t=[];let n=l;for(;n!==null;)t.unshift(n),n=n.parent;t.forEach(i=>{e(i)})}d(ga,"traverseAncestorsFromRoot2");function ei(l,e){l.children.forEach(t=>{e(t)||ei(t,e)})}d(ei,"traverseChildrenUntilConditionMet");function va(l){var e;const t=new Map;for(const n of l){let i=n;do{const r=((e=t.get(i))!=null?e:0)+1;if(r===l.size)return i;t.set(i,r),i=i.parent}while(i!==null)}return null}d(va,"lowestCommonAncestor");var ti=(xt=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){const e=new Set;return this._joints.forEach(t=>{t.colliderGroups.forEach(n=>{e.add(n)})}),Array.from(e)}get colliders(){const e=new Set;return this.colliderGroups.forEach(t=>{t.colliders.forEach(n=>{e.add(n)})}),Array.from(e)}addJoint(e){this._joints.add(e);let t=this._objectSpringBonesMap.get(e.bone);t==null&&(t=new Set,this._objectSpringBonesMap.set(e.bone,t)),t.add(e),this._isSortedJointsDirty=!0}addSpringBone(e){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(e)}deleteJoint(e){this._joints.delete(e),this._objectSpringBonesMap.get(e.bone).delete(e),this._isSortedJointsDirty=!0}deleteSpringBone(e){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(e)}setInitState(){this._sortJoints();for(let e=0;e<this._sortedJoints.length;e++){const t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.setInitState()}}reset(){this._sortJoints();for(let e=0;e<this._sortedJoints.length;e++){const t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.reset()}}update(e){this._sortJoints();for(let t=0;t<this._ancestors.length;t++)this._ancestors[t].updateWorldMatrix(t===0,!1);for(let t=0;t<this._sortedJoints.length;t++){const n=this._sortedJoints[t];n.bone.updateMatrix(),n.bone.updateWorldMatrix(!1,!1),n.update(e),ei(n.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;const e=[],t=new Set,n=new Set,i=new Set;for(const o of this._joints)this._insertJointSort(o,t,n,e,i);this._sortedJoints=e;const r=va(i);this._ancestors=[],r&&(this._ancestors.push(r),ei(r,o=>{var a,s;return((s=(a=this._objectSpringBonesMap.get(o))==null?void 0:a.size)!=null?s:0)>0?!0:(this._ancestors.push(o),!1)})),this._isSortedJointsDirty=!1}_insertJointSort(e,t,n,i,r){if(n.has(e))return;if(t.has(e)){this._hasWarnedCircularDependency||(console.warn("VRMSpringBoneManager: Circular dependency detected"),this._hasWarnedCircularDependency=!0);return}t.add(e);const o=e.dependencies;for(const a of o){let s=!1,u=null;ga(a,h=>{const c=this._objectSpringBonesMap.get(h);if(c)for(const p of c)s=!0,this._insertJointSort(p,t,n,i,r);else s||(u=h)}),u&&r.add(u)}i.push(e),n.add(e)}_relevantChildrenUpdated(e){var t,n;return((n=(t=this._objectSpringBonesMap.get(e))==null?void 0:t.size)!=null?n:0)>0?!0:(e.updateWorldMatrix(!1,!1),!1)}},d(xt,"VRMSpringBoneManager"),xt),Qr="VRMC_springBone_extended_collider",ni="VRMC_springBone_limit",Ma=new Set(["1.0","1.0-beta"]),xa=new Set(["1.0"]),ya=new Set(["1.0","1.0-draft"]),jr=(Y=class{get name(){return Y.EXTENSION_NAME}constructor(e,t){var n,i;this.parser=e,this.jointHelperRoot=t?.jointHelperRoot,this.colliderHelperRoot=t?.colliderHelperRoot,this.limitHelperRoot=t?.limitHelperRoot,this.useExtendedColliders=(n=t?.useExtendedColliders)!=null?n:!0,this.useLimits=(i=t?.useLimits)!=null?i:!0}afterRoot(e){return on(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return on(this,null,function*(){const t=yield this._v1Import(e);if(t!=null)return t;const n=yield this._v0Import(e);return n??null})}_v1Import(e){return on(this,null,function*(){var t,n,i,r,o;const a=e.parser.json;if(!(((t=a.extensionsUsed)==null?void 0:t.indexOf(Y.EXTENSION_NAME))!==-1))return null;const u=new ti,h=yield e.parser.getDependencies("node"),c=(n=a.extensions)==null?void 0:n[Y.EXTENSION_NAME];if(!c)return null;const p=c.specVersion;if(!Ma.has(p))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Y.EXTENSION_NAME} specVersion "${p}"`),null;const m=(i=c.colliders)==null?void 0:i.map((f,g)=>{var v,x,T,w,y,R,E,A,b,P,L,U,k,Tt,Et;const Z=h[f.node];if(Z==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${g} attempted to reference a node #${f.node} but not found. Skipping the collider`),null;const X=f.shape,Me=(v=f.extensions)==null?void 0:v[Qr];if(this.useExtendedColliders&&Me!=null){const St=Me.specVersion;if(!xa.has(St))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Qr} specVersion "${St}". Fallbacking to the ${Y.EXTENSION_NAME} definition`);else{const N=Me.shape;if(N.sphere)return this._importSphereCollider(Z,{offset:new D.Vector3().fromArray((x=N.sphere.offset)!=null?x:[0,0,0]),radius:(T=N.sphere.radius)!=null?T:0,inside:(w=N.sphere.inside)!=null?w:!1});if(N.capsule)return this._importCapsuleCollider(Z,{offset:new D.Vector3().fromArray((y=N.capsule.offset)!=null?y:[0,0,0]),radius:(R=N.capsule.radius)!=null?R:0,tail:new D.Vector3().fromArray((E=N.capsule.tail)!=null?E:[0,0,0]),inside:(A=N.capsule.inside)!=null?A:!1});if(N.plane)return this._importPlaneCollider(Z,{offset:new D.Vector3().fromArray((b=N.plane.offset)!=null?b:[0,0,0]),normal:new D.Vector3().fromArray((P=N.plane.normal)!=null?P:[0,0,1])})}}if(X.sphere)return this._importSphereCollider(Z,{offset:new D.Vector3().fromArray((L=X.sphere.offset)!=null?L:[0,0,0]),radius:(U=X.sphere.radius)!=null?U:0,inside:!1});if(X.capsule)return this._importCapsuleCollider(Z,{offset:new D.Vector3().fromArray((k=X.capsule.offset)!=null?k:[0,0,0]),radius:(Tt=X.capsule.radius)!=null?Tt:0,tail:new D.Vector3().fromArray((Et=X.capsule.tail)!=null?Et:[0,0,0]),inside:!1});console.warn(`VRMSpringBoneLoaderPlugin: The collider #${g} has no valid shape. Skipping the collider`)}),_=(r=c.colliderGroups)==null?void 0:r.map((f,g)=>{var v;return{colliders:((v=f.colliders)!=null?v:[]).map(T=>{const w=m?.[T];return w??(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${g} attempted to reference a collider #${T} but not found. Skipping the collider`),null)}).filter(T=>T!=null),name:f.name}});return(o=c.springs)==null||o.forEach((f,g)=>{var v;const x=f.joints;if(x==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring #${g} has no joints. Skipping the spring`);return}const T=(v=f.colliderGroups)==null?void 0:v.map(R=>{const E=_?.[R];return E??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${g} attempted to reference a collider group #${R} but not found. Skipping the collider group`),null)}).filter(R=>R!=null),w=f.center!=null?h[f.center]:void 0;let y;x.forEach(R=>{if(y){const E=y.node,A=h[E],b=R.node,P=h[b],L={hitRadius:y.hitRadius,dragForce:y.dragForce,gravityPower:y.gravityPower,stiffness:y.stiffness,gravityDir:y.gravityDir!=null?new D.Vector3().fromArray(y.gravityDir):void 0},U=this._importJoint(A,P,L,T);w&&(U.center=w);const k=this._tryImportLimitFromSchema(U,y);k&&(U.limit=k),u.addJoint(U)}y=R})}),u.setInitState(),u})}_v0Import(e){return on(this,null,function*(){var t,n,i;const r=e.parser.json;if(!(((t=r.extensionsUsed)==null?void 0:t.indexOf("VRM"))!==-1))return null;const a=(n=r.extensions)==null?void 0:n.VRM,s=a?.secondaryAnimation;if(!s)return null;const u=s?.boneGroups;if(!u)return null;const h=new ti,c=yield e.parser.getDependencies("node"),p=(i=s.colliderGroups)==null?void 0:i.map((m,_)=>{var f;const g=c[m.node];return g==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${_} attempted to reference a node #${m.node} but not found. Skipping the collider group`),null):{colliders:((f=m.colliders)!=null?f:[]).map((x,T)=>{var w,y,R;const E=new D.Vector3(0,0,0);return x.offset&&E.set((w=x.offset.x)!=null?w:0,(y=x.offset.y)!=null?y:0,x.offset.z?-x.offset.z:0),this._importSphereCollider(g,{offset:E,radius:(R=x.radius)!=null?R:0,inside:!1})})}});return u?.forEach((m,_)=>{const f=m.bones;f&&f.forEach(g=>{var v,x,T,w;const y=c[g];if(y==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring bone group #${_} attempted to reference a node #${g} but not found. Skipping the node`);return}const R=new D.Vector3;m.gravityDir?R.set((v=m.gravityDir.x)!=null?v:0,(x=m.gravityDir.y)!=null?x:0,(T=m.gravityDir.z)!=null?T:0):R.set(0,-1,0);const E=m.center!=null?c[m.center]:void 0,A={hitRadius:m.hitRadius,dragForce:m.dragForce,gravityPower:m.gravityPower,stiffness:m.stiffiness,gravityDir:R},b=(w=m.colliderGroups)==null?void 0:w.map(P=>{const L=p?.[P];return L??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${_} attempted to reference a collider group #${P} but not found. Skipping the collider group`),null)}).filter(P=>P!=null);y.traverse(P=>{var L;const U=(L=P.children[0])!=null?L:null,k=this._importJoint(P,U,A,b);E&&(k.center=E),h.addJoint(k)})})}),e.scene.updateMatrixWorld(),h.setInitState(),h})}_importJoint(e,t,n,i){const r=new Gr(e,t,n,i);if(this.jointHelperRoot){const o=new kr(r);this.jointHelperRoot.add(o),o.renderOrder=this.jointHelperRoot.renderOrder}return r}_importSphereCollider(e,t){const n=new Qn(t),i=new hn(n);if(e.add(i),this.colliderHelperRoot){const r=new an(i);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return i}_importCapsuleCollider(e,t){const n=new Yn(t),i=new hn(n);if(e.add(i),this.colliderHelperRoot){const r=new an(i);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return i}_importPlaneCollider(e,t){const n=new Gn(t),i=new hn(n);if(e.add(i),this.colliderHelperRoot){const r=new an(i);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return i}_importLimitCone(e,t){const n=new qn(t);if(this.limitHelperRoot){const i=new dn(n,e);this.limitHelperRoot.add(i),i.renderOrder=this.limitHelperRoot.renderOrder}return n}_importLimitHinge(e,t){const n=new Zn(t);if(this.limitHelperRoot){const i=new dn(n,e);this.limitHelperRoot.add(i),i.renderOrder=this.limitHelperRoot.renderOrder}return n}_importLimitSpherical(e,t){const n=new $n(t);if(this.limitHelperRoot){const i=new dn(n,e);this.limitHelperRoot.add(i),i.renderOrder=this.limitHelperRoot.renderOrder}return n}_tryImportLimitFromSchema(e,t){var n,i,r,o;if(!this.useLimits)return;const a=(n=t.extensions)==null?void 0:n[ni];if(a!=null){const s=a.specVersion;if(!ya.has(s))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${ni} specVersion "${s}". Ignoring the limit`);else{s==="1.0-draft"&&console.warn(`VRMSpringBoneLoaderPlugin: Using a draft spec version of ${ni}: 1.0-draft. Some behaviors may be different. Consider updating the model file.`);const u=a.limit;if(u.cone)return this._importLimitCone(e,{angle:u.cone.angle,rotation:new D.Quaternion().fromArray((i=u.cone.rotation)!=null?i:[0,0,0,1])});if(u.hinge)return this._importLimitHinge(e,{angle:u.hinge.angle,rotation:new D.Quaternion().fromArray((r=u.hinge.rotation)!=null?r:[0,0,0,1])});if(u.spherical)return this._importLimitSpherical(e,{pitch:u.spherical.pitch,yaw:u.spherical.yaw,rotation:new D.Quaternion().fromArray((o=u.spherical.rotation)!=null?o:[0,0,0,1])});console.warn("VRMSpringBoneLoaderPlugin: Unknown limit type. Ignoring the limit");return}}}},d(Y,"_VRMSpringBoneLoaderPlugin2"),Y);jr.EXTENSION_NAME="VRMC_springBone";var qr=jr,Ra=(yt=class{get name(){return"VRMLoaderPlugin"}constructor(e,t){var n,i,r,o,a,s,u,h,c,p;this.parser=e;const m=t?.helperRoot,_=t?.autoUpdateHumanBones;this.expressionPlugin=(n=t?.expressionPlugin)!=null?n:new Rn(e),this.firstPersonPlugin=(i=t?.firstPersonPlugin)!=null?i:new En(e),this.humanoidPlugin=(r=t?.humanoidPlugin)!=null?r:new In(e,{helperRoot:m,autoUpdateHumanBones:_}),this.lookAtPlugin=(o=t?.lookAtPlugin)!=null?o:new On(e,{helperRoot:m}),this.metaPlugin=(a=t?.metaPlugin)!=null?a:new Nn(e),this.mtoonMaterialPlugin=(s=t?.mtoonMaterialPlugin)!=null?s:new yr(e),this.materialsHDREmissiveMultiplierPlugin=(u=t?.materialsHDREmissiveMultiplierPlugin)!=null?u:new Rs(e),this.materialsV0CompatPlugin=(h=t?.materialsV0CompatPlugin)!=null?h:new Is(e),this.springBonePlugin=(c=t?.springBonePlugin)!=null?c:new qr(e,{colliderHelperRoot:m,jointHelperRoot:m}),this.nodeConstraintPlugin=(p=t?.nodeConstraintPlugin)!=null?p:new Cr(e,{helperRoot:m})}beforeRoot(){return Ft(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(e){return Ft(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(e)})}getMaterialType(e){const t=this.mtoonMaterialPlugin.getMaterialType(e);return t??null}extendMaterialParams(e,t){return Ft(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(e,t),yield this.mtoonMaterialPlugin.extendMaterialParams(e,t)})}afterRoot(e){return Ft(this,null,function*(){yield this.metaPlugin.afterRoot(e),yield this.humanoidPlugin.afterRoot(e),yield this.expressionPlugin.afterRoot(e),yield this.lookAtPlugin.afterRoot(e),yield this.firstPersonPlugin.afterRoot(e),yield this.springBonePlugin.afterRoot(e),yield this.nodeConstraintPlugin.afterRoot(e),yield this.mtoonMaterialPlugin.afterRoot(e);const t=e.userData.vrmMeta,n=e.userData.vrmHumanoid;if(t&&n){const i=new pr({scene:e.scene,expressionManager:e.userData.vrmExpressionManager,firstPerson:e.userData.vrmFirstPerson,humanoid:n,lookAt:e.userData.vrmLookAt,meta:t,materials:e.userData.vrmMToonMaterials,springBoneManager:e.userData.vrmSpringBoneManager,nodeConstraintManager:e.userData.vrmNodeConstraintManager});e.userData.vrm=i}})}},d(yt,"VRMLoaderPlugin"),yt);import*as wa from"three";function Ta(l){const e=new Set;return l.traverse(t=>{if(!t.isMesh)return;const n=t;e.add(n)}),e}d(Ta,"collectMeshes");function Zr(l,e,t){if(e.size===1){const o=e.values().next().value;if(o.weight===1)return l[o.index]}const n=new Float32Array(l[0].count*3);let i=0;if(t)i=1;else for(const o of e)i+=o.weight;for(const o of e){const a=l[o.index],s=o.weight/i;for(let u=0;u<a.count;u++)n[u*3+0]+=a.getX(u)*s,n[u*3+1]+=a.getY(u)*s,n[u*3+2]+=a.getZ(u)*s}return new wa.BufferAttribute(n,3)}d(Zr,"combineMorph");function Ea(l){var e;const t=Ta(l.scene),n=new Map,i=(e=l.expressionManager)==null?void 0:e.expressionMap;if(i!=null)for(const[r,o]of Object.entries(i)){const a=new Set;for(const s of o.binds)if(s instanceof Lt){if(s.weight!==0)for(const u of s.primitives){let h=n.get(u);h==null&&(h=new Map,n.set(u,h));let c=h.get(r);c==null&&(c=new Set,h.set(r,c)),c.add(s)}a.add(s)}for(const s of a)o.deleteBind(s)}for(const r of t){const o=n.get(r);if(o==null)continue;const a=r.geometry.morphAttributes;r.geometry.morphAttributes={};const s=r.geometry.clone();r.geometry=s;const u=s.morphTargetsRelative,h=a.position!=null,c=a.normal!=null,p={},m={},_=[];if(h||c){h&&(p.position=[]),c&&(p.normal=[]);let f=0;for(const[g,v]of o)h&&(p.position[f]=Zr(a.position,v,u)),c&&(p.normal[f]=Zr(a.normal,v,u)),i?.[g].addBind(new Lt({index:f,weight:1,primitives:[r]})),m[g]=f,_.push(0),f++}s.morphAttributes=p,r.morphTargetDictionary=m,r.morphTargetInfluences=_}}d(Ea,"combineMorphs");import*as ii from"three";import*as Sa from"three";function pn(l,e,t){if(l.getComponent)return l.getComponent(e,t);{let n=l.array[e*l.itemSize+t];return l.normalized&&(n=Sa.MathUtils.denormalize(n,l.array)),n}}d(pn,"attributeGetComponentCompat");import*as Aa from"three";function $r(l,e,t,n){l.setComponent?l.setComponent(e,t,n):(l.normalized&&(n=Aa.MathUtils.normalize(n,l.array)),l.array[e*l.itemSize+t]=n)}d($r,"attributeSetComponentCompat");function Pa(l){var e;const t=La(l),n=new Set;for(const c of t)n.has(c.geometry)&&(c.geometry=Oa(c.geometry)),n.add(c.geometry);const i=new Map;for(const c of n){const p=c.getAttribute("skinIndex"),m=(e=i.get(p))!=null?e:new Map;i.set(p,m);const _=c.getAttribute("skinWeight"),f=Ia(p,_);m.set(_,f)}const r=new Map;for(const c of t){const p=ba(c,i);r.set(c,p)}const o=[];for(const[c,p]of r){let m=!1;for(const _ of o)if(Ua(p,_.boneInverseMap)){m=!0,_.meshes.add(c);for(const[g,v]of p)_.boneInverseMap.set(g,v);break}m||o.push({boneInverseMap:p,meshes:new Set([c])})}const a=new Map,s=new ri,u=new ri,h=new ri;for(const c of o){const{boneInverseMap:p,meshes:m}=c,_=Array.from(p.keys()),f=Array.from(p.values()),g=new ii.Skeleton(_,f),v=u.getOrCreate(g);for(const x of m){const T=x.geometry.getAttribute("skinIndex"),w=s.getOrCreate(T),y=x.skeleton.bones,R=y.map(b=>h.getOrCreate(b)).join(","),E=`${w};${v};${R}`;let A=a.get(E);A==null&&(A=T.clone(),Va(A,y,_),a.set(E,A)),x.geometry.setAttribute("skinIndex",A)}for(const x of m)x.bind(g,new ii.Matrix4)}}d(Pa,"combineSkeletons");function La(l){const e=new Set;return l.traverse(t=>{if(!t.isSkinnedMesh)return;const n=t;e.add(n)}),e}d(La,"collectSkinnedMeshes");function Ia(l,e){const t=new Set;for(let n=0;n<l.count;n++)for(let i=0;i<l.itemSize;i++){const r=pn(l,n,i);pn(e,n,i)!==0&&t.add(r)}return t}d(Ia,"listUsedIndices");function ba(l,e){const t=new Map,n=l.skeleton,i=l.geometry,r=i.getAttribute("skinIndex"),o=i.getAttribute("skinWeight"),a=e.get(r),s=a?.get(o);if(!s)throw new Error("Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.");for(const u of s)t.set(n.bones[u],n.boneInverses[u]);return t}d(ba,"listUsedBones");function Ua(l,e){for(const[t,n]of l.entries()){const i=e.get(t);if(i!=null&&!Ca(n,i))return!1}return!0}d(Ua,"boneInverseMapIsMergeable");function Va(l,e,t){const n=new Map;for(const r of e)n.set(r,n.size);const i=new Map;for(const[r,o]of t.entries()){const a=n.get(o);i.set(a,r)}for(let r=0;r<l.count;r++)for(let o=0;o<l.itemSize;o++){const a=pn(l,r,o),s=i.get(a);$r(l,r,o,s)}l.needsUpdate=!0}d(Va,"remapSkinIndexAttribute");function Ca(l,e,t){if(t=t||1e-4,l.elements.length!=e.elements.length)return!1;for(let n=0,i=l.elements.length;n<i;n++)if(Math.abs(l.elements[n]-e.elements[n])>t)return!1;return!0}d(Ca,"matrixEquals");var ri=(Rt=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(e){return this._objectIndexMap.get(e)}getOrCreate(e){let t=this._objectIndexMap.get(e);return t==null&&(t=this._index,this._objectIndexMap.set(e,t),this._index++),t}},d(Rt,"ObjectIndexDispatcher"),Rt);function Oa(l){var e,t,n,i;const r=new ii.BufferGeometry;r.name=l.name,r.setIndex(l.index);for(const[o,a]of Object.entries(l.attributes))r.setAttribute(o,a);for(const[o,a]of Object.entries(l.morphAttributes)){const s=o;r.morphAttributes[s]=a.concat()}r.morphTargetsRelative=l.morphTargetsRelative,r.groups=[];for(const o of l.groups)r.addGroup(o.start,o.count,o.materialIndex);return r.boundingSphere=(t=(e=l.boundingSphere)==null?void 0:e.clone())!=null?t:null,r.boundingBox=(i=(n=l.boundingBox)==null?void 0:n.clone())!=null?i:null,r.drawRange.start=l.drawRange.start,r.drawRange.count=l.drawRange.count,r.userData=l.userData,r}d(Oa,"shallowCloneBufferGeometry");function Jr(l){if(Object.values(l).forEach(e=>{e?.isTexture&&e.dispose()}),l.isShaderMaterial){const e=l.uniforms;e&&Object.values(e).forEach(t=>{const n=t.value;n?.isTexture&&n.dispose()})}l.dispose()}d(Jr,"disposeMaterial");function Na(l){const e=l.geometry;e&&e.dispose();const t=l.skeleton;t&&t.dispose();const n=l.material;n&&(Array.isArray(n)?n.forEach(i=>Jr(i)):n&&Jr(n))}d(Na,"dispose");function Ba(l){l.traverse(Na)}d(Ba,"deepDispose");import*as Kr from"three";function Ha(l,e){var t,n;console.warn("VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.");const i=(t=e?.experimentalSameBoneCounts)!=null?t:!1,r=[];l.traverse(s=>{s.type==="SkinnedMesh"&&r.push(s)});const o=new Map;let a=0;for(const s of r){const h=s.geometry.getAttribute("skinIndex");if(o.has(h))continue;const c=new Map,p=new Map;for(let m=0;m<h.count;m++)for(let _=0;_<h.itemSize;_++){const f=pn(h,m,_);let g=c.get(f);g==null&&(g=c.size,c.set(f,g),p.set(g,f)),$r(h,m,_,g)}h.needsUpdate=!0,o.set(h,p),a=Math.max(a,c.size)}for(const s of r){const h=s.geometry.getAttribute("skinIndex"),c=o.get(h),p=[],m=[],_=i?a:c.size;for(let g=0;g<_;g++){const v=(n=c.get(g))!=null?n:0;p.push(s.skeleton.bones[v]),m.push(s.skeleton.boneInverses[v])}const f=new Kr.Skeleton(p,m);s.bind(f,new Kr.Matrix4)}}d(Ha,"removeUnnecessaryJoints");import*as Nt from"three";import{BufferAttribute as oi}from"three";function Da(l,e){const t=l.position.count,n=new Array(t);let i=0;const r=e.array;for(let o=0;o<r.length;o++){const a=r[o];n[a]||(n[a]=!0,i++)}return{isVertexUsed:n,vertexCount:t,verticesUsed:i}}d(Da,"checkIsVertexUsed");function Fa(l){const e=[],t=[];let n=0;for(let i=0;i<l.length;i++)if(l[i]){const r=n++;e[i]=r,t[r]=i}return{originalIndexNewIndexMap:e,newIndexOriginalIndexMap:t}}d(Fa,"buildIndexMapsFromIsVertexUsed");function ka(l,e){var t,n,i,r;e.name=l.name,e.morphTargetsRelative=l.morphTargetsRelative,l.groups.forEach(o=>{e.addGroup(o.start,o.count,o.materialIndex)}),e.boundingBox=(n=(t=l.boundingBox)==null?void 0:t.clone())!=null?n:null,e.boundingSphere=(r=(i=l.boundingSphere)==null?void 0:i.clone())!=null?r:null,e.setDrawRange(l.drawRange.start,l.drawRange.count),e.userData=l.userData}d(ka,"copyGeometryProperties");function Wa(l,e,t){const n=e.array,i=new n.constructor(n.length);for(let r=0;r<n.length;r++){const o=n[r];i[r]=t[o]}l.setIndex(new oi(i,e.itemSize,e.normalized))}d(Wa,"reorganizeIndexAttribute");function mn(l,e,t){const n=l.constructor,i=new n(e.length*t);let r=!0;for(let o=0;o<e.length;o++){const s=e[o]*t,u=o*t;for(let h=0;h<t;h++){const c=l[s+h];i[u+h]=c,r=r&&c===0}}return[i,r]}d(mn,"remapAttributeArray");function za(l){var e;const t=new Map,n=[];for(const[i,r]of Object.entries(l))if(r.isInterleavedBufferAttribute){const o=r,a=o.data,s=(e=t.get(a))!=null?e:[];t.set(a,s),s.push([i,o])}else{const o=r;n.push([i,o])}return[t,n]}d(za,"collectGeometryAttributeGroups");function Ya(l,e,t){const[n,i]=za(e);for(const[r,o]of n){const a=r.array,{stride:s}=r,[u,h]=mn(a,t,s),c=new Nt.InterleavedBuffer(u,s);c.setUsage(r.usage);for(const[p,m]of o){const{itemSize:_,offset:f,normalized:g}=m,v=new Nt.InterleavedBufferAttribute(c,_,f,g);l.setAttribute(p,v)}}for(const[r,o]of i){const a=o.array,{itemSize:s,normalized:u}=o,[h,c]=mn(a,t,s);l.setAttribute(r,new oi(h,s,u))}}d(Ya,"reorganizeGeometryAttributes");function Xa(l){var e;const t=new Map,n=[];for(const[i,r]of Object.entries(l)){const o=i;for(let a=0;a<r.length;a++){const s=r[a];if(s.isInterleavedBufferAttribute){const u=s,h=u.data,c=(e=t.get(h))!=null?e:[];t.set(h,c),c.push([o,a,u])}else{const u=s;n.push([o,a,u])}}}return[t,n]}d(Xa,"collectMorphAttributeGroups");function Ga(l,e,t){var n,i;let r=!0;const[o,a]=Xa(e),s={};for(const[u,h]of o){const c=u.array,{stride:p}=u,[m,_]=mn(c,t,p);r=r&&_;const f=new Nt.InterleavedBuffer(m,p);f.setUsage(u.usage);for(const[g,v,x]of h){const{itemSize:T,offset:w,normalized:y}=x,R=new Nt.InterleavedBufferAttribute(f,T,w,y);(n=s[g])!=null||(s[g]=[]),s[g][v]=R}}for(const[u,h,c]of a){const p=c,m=p.array,{itemSize:_,normalized:f}=p,[g,v]=mn(m,t,_);r=r&&v,(i=s[u])!=null||(s[u]=[]),s[u][h]=new oi(g,_,f)}l.morphAttributes=r?{}:s}d(Ga,"reorganizeMorphAttributes");function Qa(l){const e=new Map;l.traverse(t=>{if(!t.isMesh)return;const n=t,i=n.geometry,r=i.index;if(r==null)return;const o=e.get(i);if(o!=null){n.geometry=o;return}const{isVertexUsed:a,vertexCount:s,verticesUsed:u}=Da(i.attributes,r);if(u===s)return;const{originalIndexNewIndexMap:h,newIndexOriginalIndexMap:c}=Fa(a),p=new Nt.BufferGeometry;ka(i,p),e.set(i,p),Wa(p,r,h),Ya(p,i.attributes,c),Ga(p,i.morphAttributes,c),n.geometry=p}),Array.from(e.keys()).forEach(t=>{t.dispose()})}d(Qa,"removeUnnecessaryVertices");function ja(l){var e;((e=l.meta)==null?void 0:e.metaVersion)==="0"&&(l.scene.rotation.y=Math.PI)}d(ja,"rotateVRM0");var he=(wt=class{constructor(){}},d(wt,"VRMUtils"),wt);he.combineMorphs=Ea,he.combineSkeletons=Pa,he.deepDispose=Ba,he.removeUnnecessaryJoints=Ha,he.removeUnnecessaryVertices=Qa,he.rotateVRM0=ja;/*!
 * @pixiv/three-vrm-core v3.6.1
 * The implementation of core features of VRM, for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-core is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 *//*!
 * @pixiv/three-vrm-materials-mtoon v3.6.1
 * MToon (toon material) module for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-materials-mtoon is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 *//*!
 * @pixiv/three-vrm-materials-hdr-emissive-multiplier v3.6.1
 * Support VRMC_hdr_emissiveMultiplier for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-materials-hdr-emissive-multiplier is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 *//*!
 * @pixiv/three-vrm-materials-v0compat v3.6.1
 * VRM0.0 materials compatibility layer plugin for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-materials-v0compat is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 *//*!
 * @pixiv/three-vrm-node-constraint v3.6.1
 * Node constraint module for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-node-constraint is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 *//*!
 * @pixiv/three-vrm-springbone v3.6.1
 * Spring bone module for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-springbone is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 */export{Mr as MToonMaterial,vr as MToonMaterialDebugMode,yr as MToonMaterialLoaderPlugin,Hn as MToonMaterialOutlineWidthMode,pr as VRM,Lr as VRMAimConstraint,Bn as VRMCore,as as VRMCoreLoaderPlugin,vn as VRMExpression,Rn as VRMExpressionLoaderPlugin,Mn as VRMExpressionManager,xn as VRMExpressionMaterialColorBind,Re as VRMExpressionMaterialColorType,Lt as VRMExpressionMorphTargetBind,Ho as VRMExpressionOverrideType,kt as VRMExpressionPresetName,yn as VRMExpressionTextureTransformBind,Tn as VRMFirstPerson,En as VRMFirstPersonLoaderPlugin,Fo as VRMFirstPersonMeshAnnotationType,Wt as VRMHumanBoneList,Wo as VRMHumanBoneName,Ji as VRMHumanBoneParentMap,Ln as VRMHumanoid,Sn as VRMHumanoidHelper,In as VRMHumanoidLoaderPlugin,Ra as VRMLoaderPlugin,cr as VRMLookAt,bt as VRMLookAtBoneApplier,Xt as VRMLookAtExpressionApplier,ar as VRMLookAtHelper,On as VRMLookAtLoaderPlugin,Cn as VRMLookAtRangeMap,rs as VRMLookAtTypeName,Nn as VRMMetaLoaderPlugin,Zt as VRMNodeConstraint,jt as VRMNodeConstraintHelper,Cr as VRMNodeConstraintLoaderPlugin,Ir as VRMNodeConstraintManager,tr as VRMRequiredHumanBoneName,Ur as VRMRollConstraint,br as VRMRotationConstraint,hn as VRMSpringBoneCollider,an as VRMSpringBoneColliderHelper,sn as VRMSpringBoneColliderShape,Yn as VRMSpringBoneColliderShapeCapsule,Gn as VRMSpringBoneColliderShapePlane,Qn as VRMSpringBoneColliderShapeSphere,Gr as VRMSpringBoneJoint,kr as VRMSpringBoneJointHelper,ln as VRMSpringBoneLimit,qn as VRMSpringBoneLimitCone,dn as VRMSpringBoneLimitHelper,Zn as VRMSpringBoneLimitHinge,$n as VRMSpringBoneLimitSpherical,qr as VRMSpringBoneLoaderPlugin,ti as VRMSpringBoneManager,he as VRMUtils};
