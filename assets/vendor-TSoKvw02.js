const Dn="modulepreload",Ln=function(t){return"/"+t},ht={},et=function(e,n,s){let i=Promise.resolve();if(n&&n.length>0){let a=function(l){return Promise.all(l.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),c=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));i=a(n.map(l=>{if(l=Ln(l),l in ht)return;ht[l]=!0;const f=l.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${u}`))return;const d=document.createElement("link");if(d.rel=f?"stylesheet":Dn,f||(d.as="script"),d.crossOrigin="",d.href=l,c&&d.setAttribute("nonce",c),document.head.appendChild(d),f)return new Promise((w,b)=>{d.addEventListener("load",w),d.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};var ve={exports:{}},_e={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ft;function Pn(){return ft||(ft=1,(function(t){function e(h,m){var g=h.length;h.push(m);e:for(;0<g;){var E=g-1>>>1,A=h[E];if(0<i(A,m))h[E]=m,h[g]=A,g=E;else break e}}function n(h){return h.length===0?null:h[0]}function s(h){if(h.length===0)return null;var m=h[0],g=h.pop();if(g!==m){h[0]=g;e:for(var E=0,A=h.length,ue=A>>>1;E<ue;){var de=2*(E+1)-1,Ee=h[de],K=de+1,he=h[K];if(0>i(Ee,g))K<A&&0>i(he,Ee)?(h[E]=he,h[K]=g,E=K):(h[E]=Ee,h[de]=g,E=de);else if(K<A&&0>i(he,g))h[E]=he,h[K]=g,E=K;else break e}}return m}function i(h,m){var g=h.sortIndex-m.sortIndex;return g!==0?g:h.id-m.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var r=performance;t.unstable_now=function(){return r.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var c=[],l=[],f=1,u=null,d=3,w=!1,b=!1,y=!1,I=!1,k=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function N(h){for(var m=n(l);m!==null;){if(m.callback===null)s(l);else if(m.startTime<=h)s(l),m.sortIndex=m.expirationTime,e(c,m);else break;m=n(l)}}function Z(h){if(y=!1,N(h),!b)if(n(c)!==null)b=!0,U||(U=!0,D());else{var m=n(l);m!==null&&x(Z,m.startTime-h)}}var U=!1,F=-1,S=5,T=-1;function P(){return I?!0:!(t.unstable_now()-T<S)}function O(){if(I=!1,U){var h=t.unstable_now();T=h;var m=!0;try{e:{b=!1,y&&(y=!1,C(F),F=-1),w=!0;var g=d;try{t:{for(N(h),u=n(c);u!==null&&!(u.expirationTime>h&&P());){var E=u.callback;if(typeof E=="function"){u.callback=null,d=u.priorityLevel;var A=E(u.expirationTime<=h);if(h=t.unstable_now(),typeof A=="function"){u.callback=A,N(h),m=!0;break t}u===n(c)&&s(c),N(h)}else s(c);u=n(c)}if(u!==null)m=!0;else{var ue=n(l);ue!==null&&x(Z,ue.startTime-h),m=!1}}break e}finally{u=null,d=g,w=!1}m=void 0}}finally{m?D():U=!1}}}var D;if(typeof R=="function")D=function(){R(O)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,ee=L.port2;L.port1.onmessage=O,D=function(){ee.postMessage(null)}}else D=function(){k(O,0)};function x(h,m){F=k(function(){h(t.unstable_now())},m)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(h){h.callback=null},t.unstable_forceFrameRate=function(h){0>h||125<h?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<h?Math.floor(1e3/h):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_next=function(h){switch(d){case 1:case 2:case 3:var m=3;break;default:m=d}var g=d;d=m;try{return h()}finally{d=g}},t.unstable_requestPaint=function(){I=!0},t.unstable_runWithPriority=function(h,m){switch(h){case 1:case 2:case 3:case 4:case 5:break;default:h=3}var g=d;d=h;try{return m()}finally{d=g}},t.unstable_scheduleCallback=function(h,m,g){var E=t.unstable_now();switch(typeof g=="object"&&g!==null?(g=g.delay,g=typeof g=="number"&&0<g?E+g:E):g=E,h){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=g+A,h={id:f++,callback:m,priorityLevel:h,startTime:g,expirationTime:A,sortIndex:-1},g>E?(h.sortIndex=g,e(l,h),n(c)===null&&h===n(l)&&(y?(C(F),F=-1):y=!0,x(Z,g-E))):(h.sortIndex=A,e(c,h),b||w||(b=!0,U||(U=!0,D()))),h},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(h){var m=d;return function(){var g=d;d=m;try{return h.apply(this,arguments)}finally{d=g}}}})(_e)),_e}var gt;function sa(){return gt||(gt=1,ve.exports=Pn()),ve.exports}/*! Capacitor: https://capacitorjs.com/ - MIT License */var ne;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(ne||(ne={}));class Se extends Error{constructor(e,n,s){super(e),this.message=e,this.code=n,this.data=s}}const Mn=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},On=t=>{const e=t.CapacitorCustomPlatform||null,n=t.Capacitor||{},s=n.Plugins=n.Plugins||{},i=()=>e!==null?e.name:Mn(t),r=()=>i()!=="web",a=u=>{const d=l.get(u);return!!(d!=null&&d.platforms.has(i())||o(u))},o=u=>{var d;return(d=n.PluginHeaders)===null||d===void 0?void 0:d.find(w=>w.name===u)},c=u=>t.console.error(u),l=new Map,f=(u,d={})=>{const w=l.get(u);if(w)return console.warn(`Capacitor plugin "${u}" already registered. Cannot register plugins twice.`),w.proxy;const b=i(),y=o(u);let I;const k=async()=>(!I&&b in d?I=typeof d[b]=="function"?I=await d[b]():I=d[b]:e!==null&&!I&&"web"in d&&(I=typeof d.web=="function"?I=await d.web():I=d.web),I),C=(S,T)=>{var P,O;if(y){const D=y==null?void 0:y.methods.find(L=>T===L.name);if(D)return D.rtype==="promise"?L=>n.nativePromise(u,T.toString(),L):(L,ee)=>n.nativeCallback(u,T.toString(),L,ee);if(S)return(P=S[T])===null||P===void 0?void 0:P.bind(S)}else{if(S)return(O=S[T])===null||O===void 0?void 0:O.bind(S);throw new Se(`"${u}" plugin is not implemented on ${b}`,ne.Unimplemented)}},R=S=>{let T;const P=(...O)=>{const D=k().then(L=>{const ee=C(L,S);if(ee){const x=ee(...O);return T=x==null?void 0:x.remove,x}else throw new Se(`"${u}.${S}()" is not implemented on ${b}`,ne.Unimplemented)});return S==="addListener"&&(D.remove=async()=>T()),D};return P.toString=()=>`${S.toString()}() { [capacitor code] }`,Object.defineProperty(P,"name",{value:S,writable:!1,configurable:!1}),P},N=R("addListener"),Z=R("removeListener"),U=(S,T)=>{const P=N({eventName:S},T),O=async()=>{const L=await P;Z({eventName:S,callbackId:L},T)},D=new Promise(L=>P.then(()=>L({remove:O})));return D.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await O()},D},F=new Proxy({},{get(S,T){switch(T){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return y?U:N;case"removeListener":return Z;default:return R(T)}}});return s[u]=F,l.set(u,{name:u,proxy:F,platforms:new Set([...Object.keys(d),...y?[b]:[]])}),F};return n.convertFileSrc||(n.convertFileSrc=u=>u),n.getPlatform=i,n.handleError=c,n.isNativePlatform=r,n.isPluginAvailable=a,n.registerPlugin=f,n.Exception=Se,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},kn=t=>t.Capacitor=On(t),Ne=kn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),X=Ne.registerPlugin;class ie{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,n){let s=!1;this.listeners[e]||(this.listeners[e]=[],s=!0),this.listeners[e].push(n);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),s&&this.sendRetainedArgumentsForEvent(e);const a=async()=>this.removeListener(e,n);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,s){const i=this.listeners[e];if(!i){if(s){let r=this.retainedEventArguments[e];r||(r=[]),r.push(n),this.retainedEventArguments[e]=r}return}i.forEach(r=>r(n))}hasListeners(e){var n;return!!(!((n=this.listeners[e])===null||n===void 0)&&n.length)}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:s=>{this.notifyListeners(n,s)}}}unimplemented(e="not implemented"){return new Ne.Exception(e,ne.Unimplemented)}unavailable(e="not available"){return new Ne.Exception(e,ne.Unavailable)}async removeListener(e,n){const s=this.listeners[e];if(!s)return;const i=s.indexOf(n);this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(s=>{this.notifyListeners(e,s)}))}}const mt=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),pt=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Nn extends ie{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(s=>{if(s.length<=0)return;let[i,r]=s.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=pt(i).trim(),r=pt(r).trim(),n[i]=r}),n}async setCookie(e){try{const n=mt(e.key),s=mt(e.value),i=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${s||""}${i}; path=${r}; ${a};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}X("CapacitorCookies",{web:()=>new Nn});const Fn=async t=>new Promise((e,n)=>{const s=new FileReader;s.onload=()=>{const i=s.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},s.onerror=i=>n(i),s.readAsDataURL(t)}),Bn=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(i=>i.toLocaleLowerCase()).reduce((i,r,a)=>(i[r]=t[e[a]],i),{})},$n=(t,e=!0)=>t?Object.entries(t).reduce((s,i)=>{const[r,a]=i;let o,c;return Array.isArray(a)?(c="",a.forEach(l=>{o=e?encodeURIComponent(l):l,c+=`${r}=${o}&`}),c.slice(0,-1)):(o=e?encodeURIComponent(a):a,c=`${r}=${o}`),`${s}&${c}`},"").substr(1):null,Un=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),i=Bn(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(i.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[a,o]of Object.entries(t.data||{}))r.set(a,o);n.body=r.toString()}else if(i.includes("multipart/form-data")||t.data instanceof FormData){const r=new FormData;if(t.data instanceof FormData)t.data.forEach((o,c)=>{r.append(c,o)});else for(const o of Object.keys(t.data))r.append(o,t.data[o]);n.body=r;const a=new Headers(n.headers);a.delete("content-type"),n.headers=a}else(i.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class xn extends ie{async request(e){const n=Un(e,e.webFetchExtra),s=$n(e.params,e.shouldEncodeUrlParams),i=s?`${e.url}?${s}`:e.url,r=await fetch(i,n),a=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?e:{};a.includes("application/json")&&(o="json");let c,l;switch(o){case"arraybuffer":case"blob":l=await r.blob(),c=await Fn(l);break;case"json":c=await r.json();break;case"document":case"text":default:c=await r.text()}const f={};return r.headers.forEach((u,d)=>{f[d]=u}),{data:c,headers:f,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}X("CapacitorHttp",{web:()=>new xn});var bt;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(bt||(bt={}));var wt;(function(t){t.StatusBar="StatusBar",t.NavigationBar="NavigationBar"})(wt||(wt={}));class jn extends ie{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}X("SystemBars",{web:()=>new jn});const Hn=X("App",{web:()=>et(()=>Promise.resolve().then(()=>Ei),void 0).then(t=>new t.AppWeb)}),ia=Object.freeze(Object.defineProperty({__proto__:null,App:Hn},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vn=()=>{};var yt={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zn={SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fe=function(t,e){if(!t)throw Wn(e)},Wn=function(t){return new Error("Firebase Database ("+zn.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wt=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},qn=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],a=t[n++],o=t[n++],c=((i&7)<<18|(r&63)<<12|(a&63)<<6|o&63)-65536;e[s++]=String.fromCharCode(55296+(c>>10)),e[s++]=String.fromCharCode(56320+(c&1023))}else{const r=t[n++],a=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|a&63)}}return e.join("")},qt={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],a=i+1<t.length,o=a?t[i+1]:0,c=i+2<t.length,l=c?t[i+2]:0,f=r>>2,u=(r&3)<<4|o>>4;let d=(o&15)<<2|l>>6,w=l&63;c||(w=64,a||(d=64)),s.push(n[f],n[u],n[d],n[w])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Wt(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):qn(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],o=i<t.length?n[t.charAt(i)]:0;++i;const l=i<t.length?n[t.charAt(i)]:64;++i;const u=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||o==null||l==null||u==null)throw new Kn;const d=r<<2|o>>4;if(s.push(d),l!==64){const w=o<<4&240|l>>2;if(s.push(w),u!==64){const b=l<<6&192|u;s.push(b)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Kn extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Gn=function(t){const e=Wt(t);return qt.encodeByteArray(e,!0)},Kt=function(t){return Gn(t).replace(/\./g,"")},Jn=function(t){try{return qt.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yn(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qn=()=>Yn().__FIREBASE_DEFAULTS__,Xn=()=>{if(typeof process>"u"||typeof yt>"u")return;const t=yt.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},Zn=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&Jn(t[1]);return e&&JSON.parse(e)},es=()=>{try{return Vn()||Qn()||Xn()||Zn()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Gt=()=>{var t;return(t=es())==null?void 0:t.config};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ts{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}function tt(){try{return typeof indexedDB=="object"}catch{return!1}}function Jt(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)==null?void 0:r.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ns="FirebaseError";class q extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=ns,Object.setPrototypeOf(this,q.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,be.prototype.create)}}class be{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],a=r?ss(r,s):"Error",o=`${this.serviceName}: ${a} (${i}).`;return new q(i,o,s)}}function ss(t,e){return t.replace(is,(n,s)=>{const i=e[s];return i!=null?String(i):`<${s}?>`})}const is=/\{\$([^}]+)}/g;function ge(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],a=e[i];if(Et(r)&&Et(a)){if(!ge(r,a))return!1}else if(r!==a)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function Et(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rs=1e3,as=2,os=14400*1e3,cs=.5;function Yt(t,e=rs,n=as){const s=e*Math.pow(n,t),i=Math.round(cs*s*(Math.random()-.5)*2);return Math.min(os,s+i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M(t){return t&&t._delegate?t._delegate:t}class Y{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ls{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new ts;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(ds(e))try{this.getOrInitializeService({instanceIdentifier:G})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=G){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=G){return this.instances.has(e)}getOptions(e=G){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,a]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(r);s===o&&a.resolve(i)}return i}onInit(e,n){const s=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(s)??new Set;i.add(e),this.onInitCallbacks.set(s,i);const r=this.instances.get(s);return r&&e(r,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:us(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=G){return this.component?this.component.multipleInstances?e:G:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function us(t){return t===G?void 0:t}function ds(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hs{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new ls(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var p;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(p||(p={}));const fs={debug:p.DEBUG,verbose:p.VERBOSE,info:p.INFO,warn:p.WARN,error:p.ERROR,silent:p.SILENT},gs=p.INFO,ms={[p.DEBUG]:"log",[p.VERBOSE]:"log",[p.INFO]:"info",[p.WARN]:"warn",[p.ERROR]:"error"},ps=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=ms[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Qt{constructor(e){this.name=e,this._logLevel=gs,this._logHandler=ps,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in p))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?fs[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,p.DEBUG,...e),this._logHandler(this,p.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,p.VERBOSE,...e),this._logHandler(this,p.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,p.INFO,...e),this._logHandler(this,p.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,p.WARN,...e),this._logHandler(this,p.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,p.ERROR,...e),this._logHandler(this,p.ERROR,...e)}}const bs=(t,e)=>e.some(n=>t instanceof n);let vt,_t;function ws(){return vt||(vt=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function ys(){return _t||(_t=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Xt=new WeakMap,Be=new WeakMap,Zt=new WeakMap,Ie=new WeakMap,nt=new WeakMap;function Es(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",a)},r=()=>{n(V(t.result)),i()},a=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",a)});return e.then(n=>{n instanceof IDBCursor&&Xt.set(n,t)}).catch(()=>{}),nt.set(e,t),e}function vs(t){if(Be.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",a),t.removeEventListener("abort",a)},r=()=>{n(),i()},a=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",a),t.addEventListener("abort",a)});Be.set(t,e)}let $e={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Be.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Zt.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return V(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function _s(t){$e=t($e)}function Ss(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(Ce(this),e,...n);return Zt.set(s,e.sort?e.sort():[e]),V(s)}:ys().includes(t)?function(...e){return t.apply(Ce(this),e),V(Xt.get(this))}:function(...e){return V(t.apply(Ce(this),e))}}function Is(t){return typeof t=="function"?Ss(t):(t instanceof IDBTransaction&&vs(t),bs(t,ws())?new Proxy(t,$e):t)}function V(t){if(t instanceof IDBRequest)return Es(t);if(Ie.has(t))return Ie.get(t);const e=Is(t);return e!==t&&(Ie.set(t,e),nt.set(e,t)),e}const Ce=t=>nt.get(t);function en(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const a=indexedDB.open(t,e),o=V(a);return s&&a.addEventListener("upgradeneeded",c=>{s(V(a.result),c.oldVersion,c.newVersion,V(a.transaction),c)}),n&&a.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),o.then(c=>{r&&c.addEventListener("close",()=>r()),i&&c.addEventListener("versionchange",l=>i(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}const Cs=["get","getKey","getAll","getAllKeys","count"],As=["put","add","delete","clear"],Ae=new Map;function St(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Ae.get(e))return Ae.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=As.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||Cs.includes(n)))return;const r=async function(a,...o){const c=this.transaction(a,i?"readwrite":"readonly");let l=c.store;return s&&(l=l.index(o.shift())),(await Promise.all([l[n](...o),i&&c.done]))[0]};return Ae.set(e,r),r}_s(t=>({...t,get:(e,n,s)=>St(e,n)||t.get(e,n,s),has:(e,n)=>!!St(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ts{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Rs(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Rs(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Ue="@firebase/app",It="0.14.12";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B=new Qt("@firebase/app"),Ds="@firebase/app-compat",Ls="@firebase/analytics-compat",Ps="@firebase/analytics",Ms="@firebase/app-check-compat",Os="@firebase/app-check",ks="@firebase/auth",Ns="@firebase/auth-compat",Fs="@firebase/database",Bs="@firebase/data-connect",$s="@firebase/database-compat",Us="@firebase/functions",xs="@firebase/functions-compat",js="@firebase/installations",Hs="@firebase/installations-compat",Vs="@firebase/messaging",zs="@firebase/messaging-compat",Ws="@firebase/performance",qs="@firebase/performance-compat",Ks="@firebase/remote-config",Gs="@firebase/remote-config-compat",Js="@firebase/storage",Ys="@firebase/storage-compat",Qs="@firebase/firestore",Xs="@firebase/ai",Zs="@firebase/firestore-compat",ei="firebase",ti="12.13.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xe="[DEFAULT]",ni={[Ue]:"fire-core",[Ds]:"fire-core-compat",[Ps]:"fire-analytics",[Ls]:"fire-analytics-compat",[Os]:"fire-app-check",[Ms]:"fire-app-check-compat",[ks]:"fire-auth",[Ns]:"fire-auth-compat",[Fs]:"fire-rtdb",[Bs]:"fire-data-connect",[$s]:"fire-rtdb-compat",[Us]:"fire-fn",[xs]:"fire-fn-compat",[js]:"fire-iid",[Hs]:"fire-iid-compat",[Vs]:"fire-fcm",[zs]:"fire-fcm-compat",[Ws]:"fire-perf",[qs]:"fire-perf-compat",[Ks]:"fire-rc",[Gs]:"fire-rc-compat",[Js]:"fire-gcs",[Ys]:"fire-gcs-compat",[Qs]:"fire-fst",[Zs]:"fire-fst-compat",[Xs]:"fire-vertex","fire-js":"fire-js",[ei]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const re=new Map,si=new Map,je=new Map;function Ct(t,e){try{t.container.addComponent(e)}catch(n){B.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function se(t){const e=t.name;if(je.has(e))return B.debug(`There were multiple attempts to register component ${e}.`),!1;je.set(e,t);for(const n of re.values())Ct(n,t);for(const n of si.values())Ct(n,t);return!0}function we(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ii={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},z=new be("app","Firebase",ii);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ri{constructor(e,n,s){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Y("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw z.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const At=ti;function ai(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s={name:xe,automaticDataCollectionEnabled:!0,...e},i=s.name;if(typeof i!="string"||!i)throw z.create("bad-app-name",{appName:String(i)});if(n||(n=Gt()),!n)throw z.create("no-options");const r=re.get(i);if(r){if(ge(n,r.options)&&ge(s,r.config))return r;throw z.create("duplicate-app",{appName:i})}const a=new hs(i);for(const c of je.values())a.addComponent(c);const o=new ri(n,s,a);return re.set(i,o),o}function tn(t=xe){const e=re.get(t);if(!e&&t===xe&&Gt())return ai();if(!e)throw z.create("no-app",{appName:t});return e}function ra(){return Array.from(re.values())}function W(t,e,n){let s=ni[t]??t;n&&(s+=`-${n}`);const i=s.match(/\s|\//),r=e.match(/\s|\//);if(i||r){const a=[`Unable to register library "${s}" with version "${e}":`];i&&a.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&r&&a.push("and"),r&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),B.warn(a.join(" "));return}se(new Y(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oi="firebase-heartbeat-database",ci=1,ae="firebase-heartbeat-store";let Te=null;function nn(){return Te||(Te=en(oi,ci,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(ae)}catch(n){console.warn(n)}}}}).catch(t=>{throw z.create("idb-open",{originalErrorMessage:t.message})})),Te}async function li(t){try{const n=(await nn()).transaction(ae),s=await n.objectStore(ae).get(sn(t));return await n.done,s}catch(e){if(e instanceof q)B.warn(e.message);else{const n=z.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});B.warn(n.message)}}}async function Tt(t,e){try{const s=(await nn()).transaction(ae,"readwrite");await s.objectStore(ae).put(e,sn(t)),await s.done}catch(n){if(n instanceof q)B.warn(n.message);else{const s=z.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});B.warn(s.message)}}}function sn(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ui=1024,di=30;class hi{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new gi(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=Rt();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(a=>a.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>di){const a=mi(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){B.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Rt(),{heartbeatsToSend:s,unsentEntries:i}=fi(this._heartbeatsCache.heartbeats),r=Kt(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return B.warn(n),""}}}function Rt(){return new Date().toISOString().substring(0,10)}function fi(t,e=ui){const n=[];let s=t.slice();for(const i of t){const r=n.find(a=>a.agent===i.agent);if(r){if(r.dates.push(i.date),Dt(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Dt(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class gi{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return tt()?Jt().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await li(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Tt(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Tt(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Dt(t){return Kt(JSON.stringify({version:2,heartbeats:t})).length}function mi(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pi(t){se(new Y("platform-logger",e=>new Ts(e),"PRIVATE")),se(new Y("heartbeat",e=>new hi(e),"PRIVATE")),W(Ue,It,t),W(Ue,It,"esm2020"),W("fire-js","")}pi("");var bi="firebase",wi="12.13.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */W(bi,wi,"app");class yi extends ie{constructor(){super(),this.handleVisibilityChange=()=>{const e={isActive:document.hidden!==!0};this.notifyListeners("appStateChange",e),document.hidden?this.notifyListeners("pause",null):this.notifyListeners("resume",null)},document.addEventListener("visibilitychange",this.handleVisibilityChange,!1)}exitApp(){throw this.unimplemented("Not implemented on web.")}async getInfo(){throw this.unimplemented("Not implemented on web.")}async getLaunchUrl(){return{url:""}}async getState(){return{isActive:document.hidden!==!0}}async minimizeApp(){throw this.unimplemented("Not implemented on web.")}async toggleBackButtonHandler(){throw this.unimplemented("Not implemented on web.")}async getAppLanguage(){return{value:navigator.language.split("-")[0].toLowerCase()}}}const Ei=Object.freeze(Object.defineProperty({__proto__:null,AppWeb:yi},Symbol.toStringTag,{value:"Module"})),rn="@firebase/installations",st="0.6.22";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const an=1e4,on=`w:${st}`,cn="FIS_v2",vi="https://firebaseinstallations.googleapis.com/v1",_i=3600*1e3,Si="installations",Ii="Installations";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ci={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},$=new be(Si,Ii,Ci);function ln(t){return t instanceof q&&t.code.includes("request-failed")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function it({projectId:t}){return`${vi}/projects/${t}/installations`}function un(t){return{token:t.token,requestStatus:2,expiresIn:Ai(t.expiresIn),creationTime:Date.now()}}async function rt(t,e){const s=(await e.json()).error;return $.create("request-failed",{requestName:t,serverCode:s.code,serverMessage:s.message,serverStatus:s.status})}function dn({apiKey:t}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":t})}function hn(t,{refreshToken:e}){const n=dn(t);return n.append("Authorization",Ti(e)),n}async function at(t){const e=await t();return e.status>=500&&e.status<600?t():e}function Ai(t){return Number(t.replace("s","000"))}function Ti(t){return`${cn} ${t}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ri({appConfig:t,heartbeatServiceProvider:e},{fid:n}){const s=it(t),i=dn(t),r=e.getImmediate({optional:!0});if(r){const l=await r.getHeartbeatsHeader();l&&i.append("x-firebase-client",l)}const a={fid:n,authVersion:cn,appId:t.appId,sdkVersion:on},o={method:"POST",headers:i,body:JSON.stringify(a)},c=await at(()=>fetch(s,o));if(c.ok){const l=await c.json();return{fid:l.fid||n,registrationStatus:2,refreshToken:l.refreshToken,authToken:un(l.authToken)}}else throw await rt("Create Installation",c)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fn(t){return new Promise(e=>{setTimeout(e,t)})}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Di(t){return btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Li=/^[cdef][\w-]{21}$/,He="";function Pi(){try{const t=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(t),t[0]=112+t[0]%16;const n=Mi(t);return Li.test(n)?n:He}catch{return He}}function Mi(t){return Di(t).substr(0,22)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ye(t){return`${t.appName}!${t.appId}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gn=new Map;function mn(t,e){const n=ye(t);pn(n,e),Oi(n,e)}function pn(t,e){const n=gn.get(t);if(n)for(const s of n)s(e)}function Oi(t,e){const n=ki();n&&n.postMessage({key:t,fid:e}),Ni()}let J=null;function ki(){return!J&&"BroadcastChannel"in self&&(J=new BroadcastChannel("[Firebase] FID Change"),J.onmessage=t=>{pn(t.data.key,t.data.fid)}),J}function Ni(){gn.size===0&&J&&(J.close(),J=null)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fi="firebase-installations-database",Bi=1,Q="firebase-installations-store";let Re=null;function ot(){return Re||(Re=en(Fi,Bi,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(Q)}}})),Re}async function me(t,e){const n=ye(t),i=(await ot()).transaction(Q,"readwrite"),r=i.objectStore(Q),a=await r.get(n);return await r.put(e,n),await i.done,(!a||a.fid!==e.fid)&&mn(t,e.fid),e}async function ct(t){const e=ye(t),s=(await ot()).transaction(Q,"readwrite");await s.objectStore(Q).delete(e),await s.done}async function ce(t,e){const n=ye(t),i=(await ot()).transaction(Q,"readwrite"),r=i.objectStore(Q),a=await r.get(n),o=e(a);return o===void 0?await r.delete(n):await r.put(o,n),await i.done,o&&(!a||a.fid!==o.fid)&&mn(t,o.fid),o}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function lt(t){let e;const n=await ce(t.appConfig,s=>{const i=$i(s),r=Ui(t,i);return e=r.registrationPromise,r.installationEntry});return n.fid===He?{installationEntry:await e}:{installationEntry:n,registrationPromise:e}}function $i(t){const e=t||{fid:Pi(),registrationStatus:0};return bn(e)}function Ui(t,e){if(e.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject($.create("app-offline"));return{installationEntry:e,registrationPromise:i}}const n={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},s=xi(t,n);return{installationEntry:n,registrationPromise:s}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:ji(t)}:{installationEntry:e}}async function xi(t,e){try{const n=await Ri(t,e);return me(t.appConfig,n)}catch(n){throw ln(n)&&n.customData.serverCode===409?await ct(t.appConfig):await me(t.appConfig,{fid:e.fid,registrationStatus:0}),n}}async function ji(t){let e=await Lt(t.appConfig);for(;e.registrationStatus===1;)await fn(100),e=await Lt(t.appConfig);if(e.registrationStatus===0){const{installationEntry:n,registrationPromise:s}=await lt(t);return s||n}return e}function Lt(t){return ce(t,e=>{if(!e)throw $.create("installation-not-found");return bn(e)})}function bn(t){return Hi(t)?{fid:t.fid,registrationStatus:0}:t}function Hi(t){return t.registrationStatus===1&&t.registrationTime+an<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Vi({appConfig:t,heartbeatServiceProvider:e},n){const s=zi(t,n),i=hn(t,n),r=e.getImmediate({optional:!0});if(r){const l=await r.getHeartbeatsHeader();l&&i.append("x-firebase-client",l)}const a={installation:{sdkVersion:on,appId:t.appId}},o={method:"POST",headers:i,body:JSON.stringify(a)},c=await at(()=>fetch(s,o));if(c.ok){const l=await c.json();return un(l)}else throw await rt("Generate Auth Token",c)}function zi(t,{fid:e}){return`${it(t)}/${e}/authTokens:generate`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ut(t,e=!1){let n;const s=await ce(t.appConfig,r=>{if(!wn(r))throw $.create("not-registered");const a=r.authToken;if(!e&&Ki(a))return r;if(a.requestStatus===1)return n=Wi(t,e),r;{if(!navigator.onLine)throw $.create("app-offline");const o=Ji(r);return n=qi(t,o),o}});return n?await n:s.authToken}async function Wi(t,e){let n=await Pt(t.appConfig);for(;n.authToken.requestStatus===1;)await fn(100),n=await Pt(t.appConfig);const s=n.authToken;return s.requestStatus===0?ut(t,e):s}function Pt(t){return ce(t,e=>{if(!wn(e))throw $.create("not-registered");const n=e.authToken;return Yi(n)?{...e,authToken:{requestStatus:0}}:e})}async function qi(t,e){try{const n=await Vi(t,e),s={...e,authToken:n};return await me(t.appConfig,s),n}catch(n){if(ln(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await ct(t.appConfig);else{const s={...e,authToken:{requestStatus:0}};await me(t.appConfig,s)}throw n}}function wn(t){return t!==void 0&&t.registrationStatus===2}function Ki(t){return t.requestStatus===2&&!Gi(t)}function Gi(t){const e=Date.now();return e<t.creationTime||t.creationTime+t.expiresIn<e+_i}function Ji(t){const e={requestStatus:1,requestTime:Date.now()};return{...t,authToken:e}}function Yi(t){return t.requestStatus===1&&t.requestTime+an<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yn(t){const e=t,{installationEntry:n,registrationPromise:s}=await lt(e);return s?s.catch(console.error):ut(e).catch(console.error),n.fid}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function En(t,e=!1){const n=t;return await Qi(n),(await ut(n,e)).token}async function Qi(t){const{registrationPromise:e}=await lt(t);e&&await e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xi(t,e){const n=Zi(t,e),i={method:"DELETE",headers:hn(t,e)},r=await at(()=>fetch(n,i));if(!r.ok)throw await rt("Delete Installation",r)}function Zi(t,{fid:e}){return`${it(t)}/${e}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function er(t){const{appConfig:e}=t,n=await ce(e,s=>{if(!(s&&s.registrationStatus===0))return s});if(n){if(n.registrationStatus===1)throw $.create("delete-pending-registration");if(n.registrationStatus===2)if(navigator.onLine)await Xi(e,n),await ct(e);else throw $.create("app-offline")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tr(t=tn()){return we(t,"installations").getImmediate()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nr(t){if(!t||!t.options)throw De("App Configuration");if(!t.name)throw De("App Name");const e=["projectId","apiKey","appId"];for(const n of e)if(!t.options[n])throw De(n);return{appName:t.name,projectId:t.options.projectId,apiKey:t.options.apiKey,appId:t.options.appId}}function De(t){return $.create("missing-app-config-values",{valueName:t})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vn="installations",sr="installations-internal",ir=t=>{const e=t.getProvider("app").getImmediate(),n=nr(e),s=we(e,"heartbeat");return{app:e,appConfig:n,heartbeatServiceProvider:s,_delete:()=>Promise.resolve()}},rr=t=>{const e=t.getProvider("app").getImmediate(),n=we(e,vn).getImmediate();return{getId:()=>yn(n),getToken:i=>En(n,i)}};function ar(){se(new Y(vn,ir,"PUBLIC")),se(new Y(sr,rr,"PRIVATE"))}ar();W(rn,st);W(rn,st,"esm2020");const Le="@firebase/remote-config",Mt="0.8.3";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _n{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sn="remote-config",Ot=100,kt=250,Nt=500;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const or={"already-initialized":"Remote Config already initialized","registration-window":"Undefined window object. This SDK only supports usage in a browser environment.","registration-project-id":"Undefined project identifier. Check Firebase app initialization.","registration-api-key":"Undefined API key. Check Firebase app initialization.","registration-app-id":"Undefined app identifier. Check Firebase app initialization.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","storage-delete":"Error thrown when deleting from storage. Original error: {$originalErrorMessage}.","fetch-client-network":"Fetch client failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-timeout":'The config fetch request timed out.  Configure timeout using "fetchTimeoutMillis" SDK setting.',"fetch-throttle":'The config fetch request timed out while in an exponential backoff state. Configure timeout using "fetchTimeoutMillis" SDK setting. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.',"fetch-client-parse":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","indexed-db-unavailable":"Indexed DB is not supported by current browser","custom-signal-max-allowed-signals":"Setting more than {$maxSignals} custom signals is not supported.","stream-error":"The stream was not able to connect to the backend: {$originalErrorMessage}.","realtime-unavailable":"The Realtime service is unavailable: {$originalErrorMessage}","update-message-invalid":"The stream invalidation message was unparsable: {$originalErrorMessage}","update-not-fetched":"Unable to fetch the latest config: {$originalErrorMessage}","analytics-unavailable":"Connection to Firebase Analytics failed: {$originalErrorMessage}"},v=new be("remoteconfig","Remote Config",or);function cr(t,e){return t instanceof q&&t.code.indexOf(e)!==-1}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lr=!1,ur="",Ft=0,dr=["1","true","t","yes","y","on"];class Pe{constructor(e,n=ur){this._source=e,this._value=n}asString(){return this._value}asBoolean(){return this._source==="static"?lr:dr.indexOf(this._value.toLowerCase())>=0}asNumber(){if(this._source==="static")return Ft;let e=Number(this._value);return isNaN(e)&&(e=Ft),e}getSource(){return this._source}}class hr{constructor(e){this.storage=e._storage,this.logger=e._logger,this.analyticsProvider=e._analyticsProvider}async updateActiveExperiments(e){const n=await this.storage.getActiveExperiments()||new Set,s=this.createExperimentInfoMap(e);return this.addActiveExperiments(s),this.removeInactiveExperiments(n,s),this.storage.setActiveExperiments(new Set(s.keys()))}createExperimentInfoMap(e){const n=new Map;for(const s of e)n.set(s.experimentId,s);return n}addActiveExperiments(e){const n={};for(const[s,i]of e.entries())n[`firebase${s}`]=i.variantId;this.addExperimentToAnalytics(n)}removeInactiveExperiments(e,n){const s={};for(const i of e)n.has(i)||(s[`firebase${i}`]=null);this.addExperimentToAnalytics(s)}addExperimentToAnalytics(e){if(Object.keys(e).length!==0)try{const n=this.analyticsProvider.getImmediate({optional:!0});n?(n.setUserProperties(e),n.logEvent("set_firebase_experiment_state")):this.logger.warn("Analytics import failed. Verify if you have imported Firebase Analytics in your app code.")}catch(n){throw v.create("analytics-unavailable",{originalErrorMessage:n==null?void 0:n.message})}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fr(t=tn(),e={}){var i,r;t=M(t);const n=we(t,Sn);if(n.isInitialized()){const a=n.getOptions();if(ge(a,e))return n.getImmediate();throw v.create("already-initialized")}n.initialize({options:e});const s=n.getImmediate();return e.initialFetchResponse&&(s._initializePromise=Promise.all([s._storage.setLastSuccessfulFetchResponse(e.initialFetchResponse),s._storage.setActiveConfigEtag(((i=e.initialFetchResponse)==null?void 0:i.eTag)||""),s._storage.setActiveConfigTemplateVersion(e.initialFetchResponse.templateVersion||0),s._storageCache.setLastSuccessfulFetchTimestampMillis(Date.now()),s._storageCache.setLastFetchStatus("success"),s._storageCache.setActiveConfig(((r=e.initialFetchResponse)==null?void 0:r.config)||{})]).then(),s._isInitializationComplete=!0),s}async function In(t){const e=M(t),[n,s]=await Promise.all([e._storage.getLastSuccessfulFetchResponse(),e._storage.getActiveConfigEtag()]);if(!n||!n.config||!n.eTag||!n.templateVersion||n.eTag===s)return!1;const i=new hr(e),r=n.experiments?i.updateActiveExperiments(n.experiments):Promise.resolve();return await Promise.all([e._storageCache.setActiveConfig(n.config),e._storage.setActiveConfigEtag(n.eTag),e._storage.setActiveConfigTemplateVersion(n.templateVersion),r]),!0}function Cn(t){const e=M(t);return e._initializePromise||(e._initializePromise=e._storageCache.loadFromStorage().then(()=>{e._isInitializationComplete=!0})),e._initializePromise}async function An(t){const e=M(t),n=new _n;setTimeout(async()=>{n.abort()},e.settings.fetchTimeoutMillis);const s=e._storageCache.getCustomSignals();s&&e._logger.debug(`Fetching config with custom signals: ${JSON.stringify(s)}`);try{await e._client.fetch({cacheMaxAgeMillis:e.settings.minimumFetchIntervalMillis,signal:n,customSignals:s}),await e._storageCache.setLastFetchStatus("success")}catch(i){const r=cr(i,"fetch-throttle")?"throttle":"failure";throw await e._storageCache.setLastFetchStatus(r),i}}function gr(t){const e=M(t);return yr(e._storageCache.getActiveConfig(),e.defaultConfig).reduce((n,s)=>(n[s]=le(t,s),n),{})}function mr(t,e){return le(M(t),e).asBoolean()}function pr(t,e){return le(M(t),e).asNumber()}function br(t,e){return le(M(t),e).asString()}function le(t,e){const n=M(t);n._isInitializationComplete||n._logger.debug(`A value was requested for key "${e}" before SDK initialization completed. Await on ensureInitialized if the intent was to get a previously activated value.`);const s=n._storageCache.getActiveConfig();return s&&s[e]!==void 0?new Pe("remote",s[e]):n.defaultConfig&&n.defaultConfig[e]!==void 0?new Pe("default",String(n.defaultConfig[e])):(n._logger.debug(`Returning static value for key "${e}". Define a default or remote value if this is unintentional.`),new Pe("static"))}function wr(t,e){const n=M(t);switch(e){case"debug":n._logger.logLevel=p.DEBUG;break;case"silent":n._logger.logLevel=p.SILENT;break;default:n._logger.logLevel=p.ERROR}}function yr(t={},e={}){return Object.keys({...t,...e})}async function Er(t,e){const n=M(t);if(Object.keys(e).length!==0){for(const s in e){if(s.length>kt){n._logger.error(`Custom signal key ${s} is too long, max allowed length is ${kt}.`);return}const i=e[s];if(typeof i=="string"&&i.length>Nt){n._logger.error(`Value supplied for custom signal ${s} is too long, max allowed length is ${Nt}.`);return}}try{await n._storageCache.setCustomSignals(e)}catch(s){n._logger.error(`Error encountered while setting custom signals: ${s}`)}}}function vr(t,e){const n=M(t);return n._realtimeHandler.addObserver(e),()=>{n._realtimeHandler.removeObserver(e)}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _r{constructor(e,n,s,i){this.client=e,this.storage=n,this.storageCache=s,this.logger=i}isCachedDataFresh(e,n){if(!n)return this.logger.debug("Config fetch cache check. Cache unpopulated."),!1;const s=Date.now()-n,i=s<=e;return this.logger.debug(`Config fetch cache check. Cache age millis: ${s}. Cache max age millis (minimumFetchIntervalMillis setting): ${e}. Is cache hit: ${i}.`),i}async fetch(e){const[n,s]=await Promise.all([this.storage.getLastSuccessfulFetchTimestampMillis(),this.storage.getLastSuccessfulFetchResponse()]);if(s&&this.isCachedDataFresh(e.cacheMaxAgeMillis,n))return s;e.eTag=s&&s.eTag;const i=await this.client.fetch(e),r=[this.storageCache.setLastSuccessfulFetchTimestampMillis(Date.now())];return i.status===200&&r.push(this.storage.setLastSuccessfulFetchResponse(i)),await Promise.all(r),i}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sr(t=navigator){return t.languages&&t.languages[0]||t.language}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ir{constructor(e,n,s,i,r,a){this.firebaseInstallations=e,this.sdkVersion=n,this.namespace=s,this.projectId=i,this.apiKey=r,this.appId=a}async fetch(e){const[n,s]=await Promise.all([this.firebaseInstallations.getId(),this.firebaseInstallations.getToken()]),r=`${window.FIREBASE_REMOTE_CONFIG_URL_BASE||"https://firebaseremoteconfig.googleapis.com"}/v1/projects/${this.projectId}/namespaces/${this.namespace}:fetch?key=${this.apiKey}`,a={"Content-Type":"application/json","Content-Encoding":"gzip","If-None-Match":e.eTag||"*"},o={sdk_version:this.sdkVersion,app_instance_id:n,app_instance_id_token:s,app_id:this.appId,language_code:Sr(),custom_signals:e.customSignals},c={method:"POST",headers:a,body:JSON.stringify(o)},l=fetch(r,c),f=new Promise((C,R)=>{e.signal.addEventListener(()=>{const N=new Error("The operation was aborted.");N.name="AbortError",R(N)})});let u;try{await Promise.race([l,f]),u=await l}catch(C){let R="fetch-client-network";throw(C==null?void 0:C.name)==="AbortError"&&(R="fetch-timeout"),v.create(R,{originalErrorMessage:C==null?void 0:C.message})}let d=u.status;const w=u.headers.get("ETag")||void 0;let b,y,I,k;if(u.status===200){let C;try{C=await u.json()}catch(R){throw v.create("fetch-client-parse",{originalErrorMessage:R==null?void 0:R.message})}b=C.entries,y=C.state,I=C.templateVersion,k=C.experimentDescriptions}if(y==="INSTANCE_STATE_UNSPECIFIED"?d=500:y==="NO_CHANGE"?d=304:(y==="NO_TEMPLATE"||y==="EMPTY_CONFIG")&&(b={},k=[]),d!==304&&d!==200)throw v.create("fetch-status",{httpStatus:d});return{status:d,eTag:w,config:b,templateVersion:I,experiments:k}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cr(t,e){return new Promise((n,s)=>{const i=Math.max(e-Date.now(),0),r=setTimeout(n,i);t.addEventListener(()=>{clearTimeout(r),s(v.create("fetch-throttle",{throttleEndTimeMillis:e}))})})}function Ar(t){if(!(t instanceof q)||!t.customData)return!1;const e=Number(t.customData.httpStatus);return e===429||e===500||e===503||e===504}class Tr{constructor(e,n){this.client=e,this.storage=n}async fetch(e){const n=await this.storage.getThrottleMetadata()||{backoffCount:0,throttleEndTimeMillis:Date.now()};return this.attemptFetch(e,n)}async attemptFetch(e,{throttleEndTimeMillis:n,backoffCount:s}){await Cr(e.signal,n);try{const i=await this.client.fetch(e);return await this.storage.deleteThrottleMetadata(),i}catch(i){if(!Ar(i))throw i;const r={throttleEndTimeMillis:Date.now()+Yt(s),backoffCount:s+1};return await this.storage.setThrottleMetadata(r),this.attemptFetch(e,r)}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rr=60*1e3,Dr=720*60*1e3;class Lr{get fetchTimeMillis(){return this._storageCache.getLastSuccessfulFetchTimestampMillis()||-1}get lastFetchStatus(){return this._storageCache.getLastFetchStatus()||"no-fetch-yet"}constructor(e,n,s,i,r,a,o){this.app=e,this._client=n,this._storageCache=s,this._storage=i,this._logger=r,this._realtimeHandler=a,this._analyticsProvider=o,this._isInitializationComplete=!1,this.settings={fetchTimeoutMillis:Rr,minimumFetchIntervalMillis:Dr},this.defaultConfig={}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fe(t,e){const n=t.target.error||void 0;return v.create(e,{originalErrorMessage:n&&(n==null?void 0:n.message)})}const H="app_namespace_store",Pr="firebase_remote_config",Mr=1;function Or(){return new Promise((t,e)=>{try{const n=indexedDB.open(Pr,Mr);n.onerror=s=>{e(fe(s,"storage-open"))},n.onsuccess=s=>{t(s.target.result)},n.onupgradeneeded=s=>{const i=s.target.result;switch(s.oldVersion){case 0:i.createObjectStore(H,{keyPath:"compositeKey"})}}}catch(n){e(v.create("storage-open",{originalErrorMessage:n==null?void 0:n.message}))}})}class Tn{getLastFetchStatus(){return this.get("last_fetch_status")}setLastFetchStatus(e){return this.set("last_fetch_status",e)}getLastSuccessfulFetchTimestampMillis(){return this.get("last_successful_fetch_timestamp_millis")}setLastSuccessfulFetchTimestampMillis(e){return this.set("last_successful_fetch_timestamp_millis",e)}getLastSuccessfulFetchResponse(){return this.get("last_successful_fetch_response")}setLastSuccessfulFetchResponse(e){return this.set("last_successful_fetch_response",e)}getActiveConfig(){return this.get("active_config")}setActiveConfig(e){return this.set("active_config",e)}getActiveConfigEtag(){return this.get("active_config_etag")}setActiveConfigEtag(e){return this.set("active_config_etag",e)}getActiveExperiments(){return this.get("active_experiments")}setActiveExperiments(e){return this.set("active_experiments",e)}getThrottleMetadata(){return this.get("throttle_metadata")}setThrottleMetadata(e){return this.set("throttle_metadata",e)}deleteThrottleMetadata(){return this.delete("throttle_metadata")}getCustomSignals(){return this.get("custom_signals")}getRealtimeBackoffMetadata(){return this.get("realtime_backoff_metadata")}setRealtimeBackoffMetadata(e){return this.set("realtime_backoff_metadata",e)}getActiveConfigTemplateVersion(){return this.get("last_known_template_version")}setActiveConfigTemplateVersion(e){return this.set("last_known_template_version",e)}}class kr extends Tn{constructor(e,n,s,i=Or()){super(),this.appId=e,this.appName=n,this.namespace=s,this.openDbPromise=i}async setCustomSignals(e){const s=(await this.openDbPromise).transaction([H],"readwrite"),i=await this.getWithTransaction("custom_signals",s),r=Rn(e,i||{});return await this.setWithTransaction("custom_signals",r,s),r}async getWithTransaction(e,n){return new Promise((s,i)=>{const r=n.objectStore(H),a=this.createCompositeKey(e);try{const o=r.get(a);o.onerror=c=>{i(fe(c,"storage-get"))},o.onsuccess=c=>{const l=c.target.result;s(l?l.value:void 0)}}catch(o){i(v.create("storage-get",{originalErrorMessage:o==null?void 0:o.message}))}})}async setWithTransaction(e,n,s){return new Promise((i,r)=>{const a=s.objectStore(H),o=this.createCompositeKey(e);try{const c=a.put({compositeKey:o,value:n});c.onerror=l=>{r(fe(l,"storage-set"))},c.onsuccess=()=>{i()}}catch(c){r(v.create("storage-set",{originalErrorMessage:c==null?void 0:c.message}))}})}async get(e){const s=(await this.openDbPromise).transaction([H],"readonly");return this.getWithTransaction(e,s)}async set(e,n){const i=(await this.openDbPromise).transaction([H],"readwrite");return this.setWithTransaction(e,n,i)}async delete(e){const n=await this.openDbPromise;return new Promise((s,i)=>{const a=n.transaction([H],"readwrite").objectStore(H),o=this.createCompositeKey(e);try{const c=a.delete(o);c.onerror=l=>{i(fe(l,"storage-delete"))},c.onsuccess=()=>{s()}}catch(c){i(v.create("storage-delete",{originalErrorMessage:c==null?void 0:c.message}))}})}createCompositeKey(e){return[this.appId,this.appName,this.namespace,e].join()}}class Nr extends Tn{constructor(){super(...arguments),this.storage={}}async get(e){return Promise.resolve(this.storage[e])}async set(e,n){return this.storage[e]=n,Promise.resolve(void 0)}async delete(e){return this.storage[e]=void 0,Promise.resolve()}async setCustomSignals(e){const n=this.storage.custom_signals||{};return this.storage.custom_signals=Rn(e,n),Promise.resolve(this.storage.custom_signals)}}function Rn(t,e){const n={...e,...t},s=Object.fromEntries(Object.entries(n).filter(([i,r])=>r!==null).map(([i,r])=>typeof r=="number"?[i,r.toString()]:[i,r]));if(Object.keys(s).length>Ot)throw v.create("custom-signal-max-allowed-signals",{maxSignals:Ot});return s}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fr{constructor(e){this.storage=e}getLastFetchStatus(){return this.lastFetchStatus}getLastSuccessfulFetchTimestampMillis(){return this.lastSuccessfulFetchTimestampMillis}getActiveConfig(){return this.activeConfig}getCustomSignals(){return this.customSignals}async loadFromStorage(){const e=this.storage.getLastFetchStatus(),n=this.storage.getLastSuccessfulFetchTimestampMillis(),s=this.storage.getActiveConfig(),i=this.storage.getCustomSignals(),r=await e;r&&(this.lastFetchStatus=r);const a=await n;a&&(this.lastSuccessfulFetchTimestampMillis=a);const o=await s;o&&(this.activeConfig=o);const c=await i;c&&(this.customSignals=c)}setLastFetchStatus(e){return this.lastFetchStatus=e,this.storage.setLastFetchStatus(e)}setLastSuccessfulFetchTimestampMillis(e){return this.lastSuccessfulFetchTimestampMillis=e,this.storage.setLastSuccessfulFetchTimestampMillis(e)}setActiveConfig(e){return this.activeConfig=e,this.storage.setActiveConfig(e)}async setCustomSignals(e){this.customSignals=await this.storage.setCustomSignals(e)}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Br{constructor(e){this.allowedEvents_=e,this.listeners_={},Fe(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){Fe(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dt extends Br{static getInstance(){return new dt}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return Fe(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $r="X-Goog-Api-Key",Ur="X-Goog-Firebase-Installations-Auth",Me=8,Bt=3,$t=-1,Ut=0,xt="featureDisabled",jt="retryIntervalSeconds",Ht="latestTemplateVersionNumber";class xr{constructor(e,n,s,i,r,a,o,c,l,f){this.firebaseInstallations=e,this.storage=n,this.sdkVersion=s,this.namespace=i,this.projectId=r,this.apiKey=a,this.appId=o,this.logger=c,this.storageCache=l,this.cachingClient=f,this.observers=new Set,this.isConnectionActive=!1,this.isRealtimeDisabled=!1,this.httpRetriesRemaining=Me,this.isInBackground=!1,this.decoder=new TextDecoder("utf-8"),this.isClosingConnection=!1,this.propagateError=u=>this.observers.forEach(d=>{var w;return(w=d.error)==null?void 0:w.call(d,u)}),this.isStatusCodeRetryable=u=>!u||[408,429,502,503,504].includes(u),this.setRetriesRemaining(),dt.getInstance().on("visible",this.onVisibilityChange,this)}async setRetriesRemaining(){const e=await this.storage.getRealtimeBackoffMetadata(),n=(e==null?void 0:e.numFailedStreams)||0;this.httpRetriesRemaining=Math.max(Me-n,1)}async updateBackoffMetadataWithLastFailedStreamConnectionTime(e){var i;const n=(((i=await this.storage.getRealtimeBackoffMetadata())==null?void 0:i.numFailedStreams)||0)+1,s=Yt(n,6e4,2);await this.storage.setRealtimeBackoffMetadata({backoffEndTimeMillis:new Date(e.getTime()+s),numFailedStreams:n})}async updateBackoffMetadataWithRetryInterval(e){const n=Date.now(),s=e*1e3,i=new Date(n+s);await this.storage.setRealtimeBackoffMetadata({backoffEndTimeMillis:i,numFailedStreams:0}),await this.retryHttpConnectionWhenBackoffEnds()}async closeRealtimeHttpConnection(){if(!this.isClosingConnection){this.isClosingConnection=!0;try{this.reader&&await this.reader.cancel()}catch{this.logger.debug("Failed to cancel the reader, connection was lost.")}finally{this.reader=void 0}this.controller&&(await this.controller.abort(),this.controller=void 0),this.isClosingConnection=!1}}async resetRealtimeBackoff(){await this.storage.setRealtimeBackoffMetadata({backoffEndTimeMillis:new Date(-1),numFailedStreams:0})}resetRetryCount(){this.httpRetriesRemaining=Me}async establishRealtimeConnection(e,n,s,i){const r=await this.storage.getActiveConfigEtag(),a=await this.storage.getActiveConfigTemplateVersion(),o={[$r]:this.apiKey,[Ur]:s,"Content-Type":"application/json",Accept:"application/json","If-None-Match":r||"*","Content-Encoding":"gzip"},c={project:this.projectId,namespace:this.namespace,lastKnownVersionNumber:a,appId:this.appId,sdkVersion:this.sdkVersion,appInstanceId:n};return await fetch(e,{method:"POST",headers:o,body:JSON.stringify(c),signal:i})}getRealtimeUrl(){const n=`${window.FIREBASE_REMOTE_CONFIG_URL_BASE||"https://firebaseremoteconfigrealtime.googleapis.com"}/v1/projects/${this.projectId}/namespaces/${this.namespace}:streamFetchInvalidations?key=${this.apiKey}`;return new URL(n)}async createRealtimeConnection(){const[e,n]=await Promise.all([this.firebaseInstallations.getId(),this.firebaseInstallations.getToken(!1)]);this.controller=new AbortController;const s=this.getRealtimeUrl();return await this.establishRealtimeConnection(s,e,n,this.controller.signal)}async retryHttpConnectionWhenBackoffEnds(){let e=await this.storage.getRealtimeBackoffMetadata();e||(e={backoffEndTimeMillis:new Date($t),numFailedStreams:Ut});const n=new Date(e.backoffEndTimeMillis).getTime(),s=Date.now(),i=Math.max(0,n-s);await this.makeRealtimeHttpConnection(i)}setIsHttpConnectionRunning(e){this.isConnectionActive=e}checkAndSetHttpConnectionFlagIfNotRunning(){const e=this.canEstablishStreamConnection();return e&&this.setIsHttpConnectionRunning(!0),e}fetchResponseIsUpToDate(e,n){return e.config!=null&&e.templateVersion?e.templateVersion>=n:this.storageCache.getLastFetchStatus()==="success"}parseAndValidateConfigUpdateMessage(e){const n=e.indexOf("{"),s=e.indexOf("}",n);return n<0||s<0||n>=s?"":e.substring(n,s+1)}isEventListenersEmpty(){return this.observers.size===0}getRandomInt(e){return Math.floor(Math.random()*e)}executeAllListenerCallbacks(e){this.observers.forEach(n=>n.next(e))}getChangedParams(e,n){const s=new Set,i=new Set(Object.keys(e||{})),r=new Set(Object.keys(n||{}));for(const a of i)(!r.has(a)||e[a]!==n[a])&&s.add(a);for(const a of r)i.has(a)||s.add(a);return s}async fetchLatestConfig(e,n){const s=e-1,i=Bt-s,r=this.storageCache.getCustomSignals();r&&this.logger.debug(`Fetching config with custom signals: ${JSON.stringify(r)}`);const a=new _n;try{const o={cacheMaxAgeMillis:0,signal:a,customSignals:r,fetchType:"REALTIME",fetchAttempt:i},c=await this.cachingClient.fetch(o);let l=await this.storage.getActiveConfig();if(!this.fetchResponseIsUpToDate(c,n)){this.logger.debug("Fetched template version is the same as SDK's current version. Retrying fetch."),await this.autoFetch(s,n);return}if(c.config==null){this.logger.debug("The fetch succeeded, but the backend had no updates.");return}l==null&&(l={});const f=this.getChangedParams(c.config,l);if(f.size===0){this.logger.debug("Config was fetched, but no params changed.");return}const u={getUpdatedKeys(){return new Set(f)}};this.executeAllListenerCallbacks(u)}catch(o){const c=o instanceof Error?o.message:String(o),l=v.create("update-not-fetched",{originalErrorMessage:`Failed to auto-fetch config update: ${c}`});this.propagateError(l)}}async autoFetch(e,n){if(e===0){const r=v.create("update-not-fetched",{originalErrorMessage:"Unable to fetch the latest version of the template."});this.propagateError(r);return}const i=this.getRandomInt(4)*1e3;await new Promise(r=>setTimeout(r,i)),await this.fetchLatestConfig(e,n)}async handleNotifications(e){let n,s="";for(;;){const{done:i,value:r}=await e.read();if(i)break;if(n=this.decoder.decode(r,{stream:!0}),s+=n,n.includes("}")){if(s=this.parseAndValidateConfigUpdateMessage(s),s.length===0)continue;try{const a=JSON.parse(s);if(this.isEventListenersEmpty())break;if(xt in a&&a[xt]===!0){const o=v.create("realtime-unavailable",{originalErrorMessage:"The server is temporarily unavailable. Try again in a few minutes."});this.propagateError(o);break}if(Ht in a){const o=await this.storage.getActiveConfigTemplateVersion(),c=Number(a[Ht]);o&&c>o&&await this.autoFetch(Bt,c)}if(jt in a){const o=Number(a[jt]);await this.updateBackoffMetadataWithRetryInterval(o)}}catch(a){this.logger.debug("Unable to parse latest config update message.",a);const o=a instanceof Error?a.message:String(a);this.propagateError(v.create("update-message-invalid",{originalErrorMessage:o}))}s=""}}}async listenForNotifications(e){try{await this.handleNotifications(e)}catch{this.isInBackground||this.logger.debug("Real-time connection was closed due to an exception.")}}async prepareAndBeginRealtimeHttpStream(){if(!this.checkAndSetHttpConnectionFlagIfNotRunning())return;let e=await this.storage.getRealtimeBackoffMetadata();e||(e={backoffEndTimeMillis:new Date($t),numFailedStreams:Ut});const n=e.backoffEndTimeMillis.getTime();if(Date.now()<n){await this.retryHttpConnectionWhenBackoffEnds();return}let s,i;try{if(s=await this.createRealtimeConnection(),i=s.status,s.ok&&s.body){this.resetRetryCount(),await this.resetRealtimeBackoff();const r=s.body.getReader();this.reader=r,await this.listenForNotifications(r)}}catch(r){this.isInBackground?this.resetRetryCount():this.logger.debug("Exception connecting to real-time RC backend. Retrying the connection...:",r)}finally{await this.closeRealtimeHttpConnection(),this.setIsHttpConnectionRunning(!1);const r=!this.isInBackground&&(i===void 0||this.isStatusCodeRetryable(i));if(r&&await this.updateBackoffMetadataWithLastFailedStreamConnectionTime(new Date),r||s!=null&&s.ok)await this.retryHttpConnectionWhenBackoffEnds();else{const a=`Unable to connect to the server. HTTP status code: ${i}`,o=v.create("stream-error",{originalErrorMessage:a});this.propagateError(o)}}}canEstablishStreamConnection(){const e=this.observers.size>0,n=!this.isRealtimeDisabled,s=!this.isConnectionActive,i=!this.isInBackground;return e&&n&&s&&i}async makeRealtimeHttpConnection(e){if(this.canEstablishStreamConnection()){if(this.httpRetriesRemaining>0)this.httpRetriesRemaining--,await new Promise(n=>setTimeout(n,e)),this.prepareAndBeginRealtimeHttpStream();else if(!this.isInBackground){const n=v.create("stream-error",{originalErrorMessage:"Unable to connect to the server. Check your connection and try again."});this.propagateError(n)}}}async beginRealtime(){this.observers.size>0&&await this.makeRealtimeHttpConnection(0)}addObserver(e){this.observers.add(e),this.beginRealtime()}removeObserver(e){this.observers.has(e)&&this.observers.delete(e)}async onVisibilityChange(e){this.isInBackground=!e,e?e&&await this.beginRealtime():await this.closeRealtimeHttpConnection()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jr(){se(new Y(Sn,t,"PUBLIC").setMultipleInstances(!0)),W(Le,Mt),W(Le,Mt,"esm2020");function t(e,{options:n}){const s=e.getProvider("app").getImmediate(),i=e.getProvider("installations-internal").getImmediate(),r=e.getProvider("analytics-internal"),{projectId:a,apiKey:o,appId:c}=s.options;if(!a)throw v.create("registration-project-id");if(!o)throw v.create("registration-api-key");if(!c)throw v.create("registration-app-id");const l=(n==null?void 0:n.templateId)||"firebase",f=tt()?new kr(c,s.name,l):new Nr,u=new Fr(f),d=new Qt(Le);d.logLevel=p.ERROR;const w=new Ir(i,At,l,a,o,c),b=new Tr(w,f),y=new _r(b,f,u,d),I=new xr(i,f,At,l,a,o,c,d,u,y),k=new Lr(s,y,u,f,d,I,r);return Cn(k),k}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Hr(t){return t=M(t),await An(t),In(t)}async function Vr(){if(!tt())return!1;try{return await Jt()}catch{return!1}}jr();const aa=Object.freeze(Object.defineProperty({__proto__:null,activate:In,ensureInitialized:Cn,fetchAndActivate:Hr,fetchConfig:An,getAll:gr,getBoolean:mr,getNumber:pr,getRemoteConfig:fr,getString:br,getValue:le,isSupported:Vr,onConfigUpdate:vr,setCustomSignals:Er,setLogLevel:wr},Symbol.toStringTag,{value:"Module"})),oa=Object.freeze(Object.defineProperty({__proto__:null,deleteInstallations:er,getId:yn,getInstallations:tr,getToken:En},Symbol.toStringTag,{value:"Module"}));var Ve;(function(t){t.General="General",t.ParentalGuidance="ParentalGuidance",t.Teen="Teen",t.MatureAudience="MatureAudience"})(Ve||(Ve={}));var ze;(function(t){t.SizeChanged="bannerAdSizeChanged",t.Loaded="bannerAdLoaded",t.FailedToLoad="bannerAdFailedToLoad",t.Opened="bannerAdOpened",t.Closed="bannerAdClosed",t.AdImpression="bannerAdImpression"})(ze||(ze={}));var We;(function(t){t.TOP_CENTER="TOP_CENTER",t.CENTER="CENTER",t.BOTTOM_CENTER="BOTTOM_CENTER"})(We||(We={}));var qe;(function(t){t.BANNER="BANNER",t.FULL_BANNER="FULL_BANNER",t.LARGE_BANNER="LARGE_BANNER",t.MEDIUM_RECTANGLE="MEDIUM_RECTANGLE",t.LEADERBOARD="LEADERBOARD",t.ADAPTIVE_BANNER="ADAPTIVE_BANNER",t.SMART_BANNER="SMART_BANNER"})(qe||(qe={}));var Ke;(function(t){t.Loaded="interstitialAdLoaded",t.FailedToLoad="interstitialAdFailedToLoad",t.Showed="interstitialAdShowed",t.FailedToShow="interstitialAdFailedToShow",t.Dismissed="interstitialAdDismissed"})(Ke||(Ke={}));var Ge;(function(t){t.Loaded="onRewardedInterstitialAdLoaded",t.FailedToLoad="onRewardedInterstitialAdFailedToLoad",t.Showed="onRewardedInterstitialAdShowed",t.FailedToShow="onRewardedInterstitialAdFailedToShow",t.Dismissed="onRewardedInterstitialAdDismissed",t.Rewarded="onRewardedInterstitialAdReward"})(Ge||(Ge={}));var Je;(function(t){t.Loaded="onRewardedVideoAdLoaded",t.FailedToLoad="onRewardedVideoAdFailedToLoad",t.Showed="onRewardedVideoAdShowed",t.FailedToShow="onRewardedVideoAdFailedToShow",t.Dismissed="onRewardedVideoAdDismissed",t.Rewarded="onRewardedVideoAdReward"})(Je||(Je={}));var oe;(function(t){t.NOT_REQUIRED="NOT_REQUIRED",t.OBTAINED="OBTAINED",t.REQUIRED="REQUIRED",t.UNKNOWN="UNKNOWN"})(oe||(oe={}));var Ye;(function(t){t[t.DISABLED=0]="DISABLED",t[t.EEA=1]="EEA",t[t.NOT_EEA=2]="NOT_EEA",t[t.US=3]="US",t[t.OTHER=4]="OTHER"})(Ye||(Ye={}));const zr=X("AdMob",{web:()=>et(()=>Promise.resolve().then(()=>Gr),void 0).then(t=>new t.AdMobWeb)}),ca=Object.freeze(Object.defineProperty({__proto__:null,AdMob:zr,get AdmobConsentDebugGeography(){return Ye},get AdmobConsentStatus(){return oe},get BannerAdPluginEvents(){return ze},get BannerAdPosition(){return We},get BannerAdSize(){return qe},get InterstitialAdPluginEvents(){return Ke},get MaxAdContentRating(){return Ve},get RewardAdPluginEvents(){return Je},get RewardInterstitialAdPluginEvents(){return Ge}},Symbol.toStringTag,{value:"Module"})),Wr=X("PushNotifications",{}),la=Object.freeze(Object.defineProperty({__proto__:null,PushNotifications:Wr},Symbol.toStringTag,{value:"Module"}));var Qe;(function(t){t[t.Sunday=1]="Sunday",t[t.Monday=2]="Monday",t[t.Tuesday=3]="Tuesday",t[t.Wednesday=4]="Wednesday",t[t.Thursday=5]="Thursday",t[t.Friday=6]="Friday",t[t.Saturday=7]="Saturday"})(Qe||(Qe={}));const qr=X("LocalNotifications",{web:()=>et(()=>Promise.resolve().then(()=>Yr),void 0).then(t=>new t.LocalNotificationsWeb)}),ua=Object.freeze(Object.defineProperty({__proto__:null,LocalNotifications:qr,get Weekday(){return Qe}},Symbol.toStringTag,{value:"Module"}));var pe;(function(t){t.NOT_REQUIRED="NOT_REQUIRED",t.REQUIRED="REQUIRED",t.UNKNOWN="UNKNOWN"})(pe||(pe={}));class Kr extends ie{async initialize(){console.log("initialize")}async requestTrackingAuthorization(){console.log("requestTrackingAuthorization")}async trackingAuthorizationStatus(){return{status:"authorized"}}async requestConsentInfo(e){return console.log("requestConsentInfo",e),{status:oe.REQUIRED,isConsentFormAvailable:!0,canRequestAds:!0,privacyOptionsRequirementStatus:pe.REQUIRED}}async showPrivacyOptionsForm(){console.log("showPrivacyOptionsForm")}async showConsentForm(){return console.log("showConsentForm"),{status:oe.REQUIRED,canRequestAds:!0,privacyOptionsRequirementStatus:pe.REQUIRED}}async resetConsentInfo(){console.log("resetConsentInfo")}async setApplicationMuted(e){console.log("setApplicationMuted",e)}async setApplicationVolume(e){console.log("setApplicationVolume",e)}async showBanner(e){console.log("showBanner",e)}async hideBanner(){console.log("hideBanner")}async resumeBanner(){console.log("resumeBanner")}async removeBanner(){console.log("removeBanner")}async prepareInterstitial(e){return console.log("prepareInterstitial",e),{adUnitId:e.adId}}async showInterstitial(){console.log("showInterstitial")}async prepareRewardVideoAd(e){return console.log(e),{adUnitId:e.adId}}async showRewardVideoAd(){return{type:"",amount:0}}async prepareRewardInterstitialAd(e){return console.log(e),{adUnitId:e.adId}}async showRewardInterstitialAd(){return{type:"",amount:0}}}const Gr=Object.freeze(Object.defineProperty({__proto__:null,AdMobWeb:Kr},Symbol.toStringTag,{value:"Module"}));class Jr extends ie{constructor(){super(...arguments),this.pending=[],this.deliveredNotifications=[],this.hasNotificationSupport=()=>{if(!("Notification"in window)||!Notification.requestPermission)return!1;if(Notification.permission!=="granted")try{new Notification("")}catch(e){if(e instanceof Error&&e.name==="TypeError")return!1}return!0}}async getDeliveredNotifications(){const e=[];for(const n of this.deliveredNotifications){const s={title:n.title,id:parseInt(n.tag),body:n.body};e.push(s)}return{notifications:e}}async removeDeliveredNotifications(e){for(const n of e.notifications){const s=this.deliveredNotifications.find(i=>i.tag===String(n.id));s==null||s.close(),this.deliveredNotifications=this.deliveredNotifications.filter(()=>!s)}}async removeAllDeliveredNotifications(){for(const e of this.deliveredNotifications)e.close();this.deliveredNotifications=[]}async createChannel(){throw this.unimplemented("Not implemented on web.")}async deleteChannel(){throw this.unimplemented("Not implemented on web.")}async listChannels(){throw this.unimplemented("Not implemented on web.")}async schedule(e){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");for(const n of e.notifications)this.sendNotification(n);return{notifications:e.notifications.map(n=>({id:n.id}))}}async getPending(){return{notifications:this.pending}}async registerActionTypes(){throw this.unimplemented("Not implemented on web.")}async cancel(e){this.pending=this.pending.filter(n=>!e.notifications.find(s=>s.id===n.id))}async areEnabled(){const{display:e}=await this.checkPermissions();return{value:e==="granted"}}async changeExactNotificationSetting(){throw this.unimplemented("Not implemented on web.")}async checkExactNotificationSetting(){throw this.unimplemented("Not implemented on web.")}async requestPermissions(){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");return{display:this.transformNotificationPermission(await Notification.requestPermission())}}async checkPermissions(){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");return{display:this.transformNotificationPermission(Notification.permission)}}transformNotificationPermission(e){switch(e){case"granted":return"granted";case"denied":return"denied";default:return"prompt"}}sendPending(){var e;const n=[],s=new Date().getTime();for(const i of this.pending)!((e=i.schedule)===null||e===void 0)&&e.at&&i.schedule.at.getTime()<=s&&(this.buildNotification(i),n.push(i));this.pending=this.pending.filter(i=>!n.find(r=>r===i))}sendNotification(e){var n;if(!((n=e.schedule)===null||n===void 0)&&n.at){const s=e.schedule.at.getTime()-new Date().getTime();this.pending.push(e),setTimeout(()=>{this.sendPending()},s);return}this.buildNotification(e)}buildNotification(e){const n=new Notification(e.title,{body:e.body,tag:String(e.id)});return n.addEventListener("click",this.onClick.bind(this,e),!1),n.addEventListener("show",this.onShow.bind(this,e),!1),n.addEventListener("close",()=>{this.deliveredNotifications=this.deliveredNotifications.filter(()=>!this)},!1),this.deliveredNotifications.push(n),n}onClick(e){const n={actionId:"tap",notification:e};this.notifyListeners("localNotificationActionPerformed",n)}onShow(e){this.notifyListeners("localNotificationReceived",e)}}const Yr=Object.freeze(Object.defineProperty({__proto__:null,LocalNotificationsWeb:Jr},Symbol.toStringTag,{value:"Module"}));try{self["workbox:window:7.3.0"]&&_()}catch{}function Xe(t,e){return new Promise((function(n){var s=new MessageChannel;s.port1.onmessage=function(i){n(i.data)},t.postMessage(e,[s.port2])}))}function Vt(t,e){(e==null||e>t.length)&&(e=t.length);for(var n=0,s=Array(e);n<e;n++)s[n]=t[n];return s}function Qr(t,e){for(var n=0;n<e.length;n++){var s=e[n];s.enumerable=s.enumerable||!1,s.configurable=!0,"value"in s&&(s.writable=!0),Object.defineProperty(t,Zr(s.key),s)}}function Xr(t,e){var n=typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(n)return(n=n.call(t)).next.bind(n);if(Array.isArray(t)||(n=(function(i,r){if(i){if(typeof i=="string")return Vt(i,r);var a={}.toString.call(i).slice(8,-1);return a==="Object"&&i.constructor&&(a=i.constructor.name),a==="Map"||a==="Set"?Array.from(i):a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?Vt(i,r):void 0}})(t))||e){n&&(t=n);var s=0;return function(){return s>=t.length?{done:!0}:{done:!1,value:t[s++]}}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ze(t,e){return Ze=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,s){return n.__proto__=s,n},Ze(t,e)}function Zr(t){var e=(function(n,s){if(typeof n!="object"||!n)return n;var i=n[Symbol.toPrimitive];if(i!==void 0){var r=i.call(n,s);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(n)})(t,"string");return typeof e=="symbol"?e:e+""}try{self["workbox:core:7.3.0"]&&_()}catch{}var Oe=function(){var t=this;this.promise=new Promise((function(e,n){t.resolve=e,t.reject=n}))};function ke(t,e){var n=location.href;return new URL(t,n).href===new URL(e,n).href}var te=function(t,e){this.type=t,Object.assign(this,e)};function j(t,e,n){return n?e?e(t):t:(t&&t.then||(t=Promise.resolve(t)),e?t.then(e):t)}function ea(){}var ta={type:"SKIP_WAITING"};function zt(t,e){return t&&t.then?t.then(ea):Promise.resolve()}var na=(function(t){function e(r,a){var o,c;return a===void 0&&(a={}),(o=t.call(this)||this).nn={},o.tn=0,o.rn=new Oe,o.en=new Oe,o.on=new Oe,o.un=0,o.an=new Set,o.cn=function(){var l=o.fn,f=l.installing;o.tn>0||!ke(f.scriptURL,o.sn.toString())||performance.now()>o.un+6e4?(o.vn=f,l.removeEventListener("updatefound",o.cn)):(o.hn=f,o.an.add(f),o.rn.resolve(f)),++o.tn,f.addEventListener("statechange",o.ln)},o.ln=function(l){var f=o.fn,u=l.target,d=u.state,w=u===o.vn,b={sw:u,isExternal:w,originalEvent:l};!w&&o.mn&&(b.isUpdate=!0),o.dispatchEvent(new te(d,b)),d==="installed"?o.wn=self.setTimeout((function(){d==="installed"&&f.waiting===u&&o.dispatchEvent(new te("waiting",b))}),200):d==="activating"&&(clearTimeout(o.wn),w||o.en.resolve(u))},o.yn=function(l){var f=o.hn,u=f!==navigator.serviceWorker.controller;o.dispatchEvent(new te("controlling",{isExternal:u,originalEvent:l,sw:f,isUpdate:o.mn})),u||o.on.resolve(f)},o.gn=(c=function(l){var f=l.data,u=l.ports,d=l.source;return j(o.getSW(),(function(){o.an.has(d)&&o.dispatchEvent(new te("message",{data:f,originalEvent:l,ports:u,sw:d}))}))},function(){for(var l=[],f=0;f<arguments.length;f++)l[f]=arguments[f];try{return Promise.resolve(c.apply(this,l))}catch(u){return Promise.reject(u)}}),o.sn=r,o.nn=a,navigator.serviceWorker.addEventListener("message",o.gn),o}var n,s;s=t,(n=e).prototype=Object.create(s.prototype),n.prototype.constructor=n,Ze(n,s);var i=e.prototype;return i.register=function(r){var a=(r===void 0?{}:r).immediate,o=a!==void 0&&a;try{var c=this;return j((function(l,f){var u=l();return u&&u.then?u.then(f):f(u)})((function(){if(!o&&document.readyState!=="complete")return zt(new Promise((function(l){return window.addEventListener("load",l)})))}),(function(){return c.mn=!!navigator.serviceWorker.controller,c.dn=c.pn(),j(c.bn(),(function(l){c.fn=l,c.dn&&(c.hn=c.dn,c.en.resolve(c.dn),c.on.resolve(c.dn),c.dn.addEventListener("statechange",c.ln,{once:!0}));var f=c.fn.waiting;return f&&ke(f.scriptURL,c.sn.toString())&&(c.hn=f,Promise.resolve().then((function(){c.dispatchEvent(new te("waiting",{sw:f,wasWaitingBeforeRegister:!0}))})).then((function(){}))),c.hn&&(c.rn.resolve(c.hn),c.an.add(c.hn)),c.fn.addEventListener("updatefound",c.cn),navigator.serviceWorker.addEventListener("controllerchange",c.yn),c.fn}))})))}catch(l){return Promise.reject(l)}},i.update=function(){try{return this.fn?j(zt(this.fn.update())):j()}catch(r){return Promise.reject(r)}},i.getSW=function(){return this.hn!==void 0?Promise.resolve(this.hn):this.rn.promise},i.messageSW=function(r){try{return j(this.getSW(),(function(a){return Xe(a,r)}))}catch(a){return Promise.reject(a)}},i.messageSkipWaiting=function(){this.fn&&this.fn.waiting&&Xe(this.fn.waiting,ta)},i.pn=function(){var r=navigator.serviceWorker.controller;return r&&ke(r.scriptURL,this.sn.toString())?r:void 0},i.bn=function(){try{var r=this;return j((function(a,o){try{var c=a()}catch(l){return o(l)}return c&&c.then?c.then(void 0,o):c})((function(){return j(navigator.serviceWorker.register(r.sn,r.nn),(function(a){return r.un=performance.now(),a}))}),(function(a){throw a})))}catch(a){return Promise.reject(a)}},(function(r,a,o){return a&&Qr(r.prototype,a),Object.defineProperty(r,"prototype",{writable:!1}),r})(e,[{key:"active",get:function(){return this.en.promise}},{key:"controlling",get:function(){return this.on.promise}}])})((function(){function t(){this.Pn=new Map}var e=t.prototype;return e.addEventListener=function(n,s){this.jn(n).add(s)},e.removeEventListener=function(n,s){this.jn(n).delete(s)},e.dispatchEvent=function(n){n.target=this;for(var s,i=Xr(this.jn(n.type));!(s=i()).done;)(0,s.value)(n)},e.jn=function(n){return this.Pn.has(n)||this.Pn.set(n,new Set),this.Pn.get(n)},t})());const da=Object.freeze(Object.defineProperty({__proto__:null,Workbox:na,WorkboxEvent:te,messageSW:Xe},Symbol.toStringTag,{value:"Module"}));export{Ne as C,et as _,X as a,ia as b,aa as c,oa as d,ca as e,la as f,ra as g,ua as h,ai as i,sa as r,da as w};
