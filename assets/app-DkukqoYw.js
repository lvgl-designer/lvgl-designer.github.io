const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index.html-n278hPsB.js","assets/subscribe-CmRtVw-F.js","assets/index.html-B9q8dWN4.js","assets/index.html-CKsQJAYw.js","assets/anyui-mac-BzmRAfcE.js","assets/get-started.html-BiP47GGd.js","assets/anyui-simulator-9x0RPKL1.js","assets/3_resource.html-CXevk4oB.js","assets/anyui-resource-fonts-C8bGQmra.js","assets/4_composite.html-j3o914V2.js","assets/anyui-composite-setting-DbIjVhZS.js","assets/5_hide_lock.html-B3o1IU2z.js","assets/anyui-lock-CTL_SKZJ.js","assets/7_scr_mgmt.html--WmhUpnS.js","assets/navigate_bar-DDhDZBVs.js","assets/design.html-By5AH5cM.js","assets/widget-alignment-DGu6OLsq.js","assets/flag-and-state.html-Cj09bqTS.js","assets/state_modify-CMqySAna.js","assets/font.html-Cd8rAKo4.js","assets/project_config_font-C_1GGsQV.js","assets/font_library_create-Co3fWVri.js","assets/globalcomponents.html-BRliBj5y.js","assets/global_status_bar-2NVXGzc8.js","assets/release-v0.15.0.html-DqTwgEOx.js","assets/v0.15.0-1-D6gXMNN7.js","assets/release-v0.37.0.html-Dna9C6rJ.js","assets/v0.37.0_build-tool-config--olv5u6D.js","assets/agent.html-n-v1soV3.js","assets/agent.zh-Dzad1bcV.js","assets/index.html-DC5MzM2t.js","assets/get-started.html-CDJ1H8ih.js","assets/layout.html-DPxz6pJd.js","assets/flex_layout_example-Cu2JcUp5.js","assets/screen_animation.html-J_3G3wd9.js","assets/anim_scr_apply-B7V5zab7.js","assets/widget_animation.html-CxOqR5FQ.js","assets/anim_widget_apply2-LPsiB8hz.js","assets/0_intro.html-C-PB7MIJ.js","assets/hoc-bar-DrWIOkMT.js","assets/1_statebtn.html-AbmvZF_o.js","assets/statebtn-square--BBYt9UZ.js","assets/2_labelslider.html-BWwLCjUu.js","assets/labelslider-setting-full-DoQ9x0_I.js","assets/font-library.html-ovh6s9_e.js","assets/3_resource.html-CWLGUbZ2.js","assets/4_composite.html-D3N6N2uP.js","assets/5_hide_lock.html-Dxh8qhn6.js","assets/7_scr_mgmt.html-DXBf8R5c.js","assets/design.html-CCBYvkTo.js","assets/flag-and-state.html-x18pgVBa.js","assets/font.html-CHNOmjDK.js","assets/globalcomponents.html-CZoLzrYK.js","assets/agent.html-DheE1vW8.js","assets/release-v0.15.0.html-CkUoJUKh.js","assets/release-v0.37.0.html-D4bppAXY.js","assets/screen_animation.html-Bix6h6U_.js","assets/widget_animation.html-oaEuUi96.js","assets/0_intro.html-CxcdVJiH.js","assets/1_statebtn.html-DilDb7oB.js","assets/2_labelslider.html-DIo9Vq6k.js","assets/layout.html-9I6IhlSS.js","assets/font-library.html-B5T0xtAx.js"])))=>i.map(i=>d[i]);
/**
* @vue/shared v3.5.19
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function Jo(e){const n=Object.create(null);for(const t of e.split(","))n[t]=1;return t=>t in n}const we={},_t=[],_n=()=>{},as=()=>!1,li=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Qo=e=>e.startsWith("onUpdate:"),ze=Object.assign,Xo=(e,n)=>{const t=e.indexOf(n);t>-1&&e.splice(t,1)},vc=Object.prototype.hasOwnProperty,me=(e,n)=>vc.call(e,n),ae=Array.isArray,Lt=e=>Zi(e)==="[object Map]",rs=e=>Zi(e)==="[object Set]",re=e=>typeof e=="function",Ve=e=>typeof e=="string",Fn=e=>typeof e=="symbol",Ee=e=>e!==null&&typeof e=="object",ss=e=>(Ee(e)||re(e))&&re(e.then)&&re(e.catch),ls=Object.prototype.toString,Zi=e=>ls.call(e),yc=e=>Zi(e).slice(8,-1),cs=e=>Zi(e)==="[object Object]",ea=e=>Ve(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,kt=Jo(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Yi=e=>{const n=Object.create(null);return t=>n[t]||(n[t]=e(t))},wc=/-(\w)/g,en=Yi(e=>e.replace(wc,(n,t)=>t?t.toUpperCase():"")),bc=/\B([A-Z])/g,Qn=Yi(e=>e.replace(bc,"-$1").toLowerCase()),ci=Yi(e=>e.charAt(0).toUpperCase()+e.slice(1)),go=Yi(e=>e?`on${ci(e)}`:""),qn=(e,n)=>!Object.is(e,n),mo=(e,...n)=>{for(let t=0;t<e.length;t++)e[t](...n)},ds=(e,n,t,i=!1)=>{Object.defineProperty(e,n,{configurable:!0,enumerable:!1,writable:i,value:t})},_c=e=>{const n=parseFloat(e);return isNaN(n)?e:n},Lc=e=>{const n=Ve(e)?Number(e):NaN;return isNaN(n)?e:n};let ja;const Ji=()=>ja||(ja=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ot(e){if(ae(e)){const n={};for(let t=0;t<e.length;t++){const i=e[t],o=Ve(i)?Ic(i):Ot(i);if(o)for(const a in o)n[a]=o[a]}return n}else if(Ve(e)||Ee(e))return e}const kc=/;(?![^(]*\))/g,Ec=/:([^]+)/,Sc=/\/\*[^]*?\*\//g;function Ic(e){const n={};return e.replace(Sc,"").split(kc).forEach(t=>{if(t){const i=t.split(Ec);i.length>1&&(n[i[0].trim()]=i[1].trim())}}),n}function Je(e){let n="";if(Ve(e))n=e;else if(ae(e))for(let t=0;t<e.length;t++){const i=Je(e[t]);i&&(n+=i+" ")}else if(Ee(e))for(const t in e)e[t]&&(n+=t+" ");return n.trim()}function fo(e){if(!e)return null;let{class:n,style:t}=e;return n&&!Ve(n)&&(e.class=Je(n)),t&&(e.style=Ot(t)),e}const Cc="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",xc=Jo(Cc);function us(e){return!!e||e===""}const hs=e=>!!(e&&e.__v_isRef===!0),Ie=e=>Ve(e)?e:e==null?"":ae(e)||Ee(e)&&(e.toString===ls||!re(e.toString))?hs(e)?Ie(e.value):JSON.stringify(e,ps,2):String(e),ps=(e,n)=>hs(n)?ps(e,n.value):Lt(n)?{[`Map(${n.size})`]:[...n.entries()].reduce((t,[i,o],a)=>(t[vo(i,a)+" =>"]=o,t),{})}:rs(n)?{[`Set(${n.size})`]:[...n.values()].map(t=>vo(t))}:Fn(n)?vo(n):Ee(n)&&!ae(n)&&!cs(n)?String(n):n,vo=(e,n="")=>{var t;return Fn(e)?`Symbol(${(t=e.description)!=null?t:n})`:e};/**
* @vue/reactivity v3.5.19
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let $e;class Tc{constructor(n=!1){this.detached=n,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=$e,!n&&$e&&(this.index=($e.scopes||($e.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let n,t;if(this.scopes)for(n=0,t=this.scopes.length;n<t;n++)this.scopes[n].pause();for(n=0,t=this.effects.length;n<t;n++)this.effects[n].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let n,t;if(this.scopes)for(n=0,t=this.scopes.length;n<t;n++)this.scopes[n].resume();for(n=0,t=this.effects.length;n<t;n++)this.effects[n].resume()}}run(n){if(this._active){const t=$e;try{return $e=this,n()}finally{$e=t}}}on(){++this._on===1&&(this.prevScope=$e,$e=this)}off(){this._on>0&&--this._on===0&&($e=this.prevScope,this.prevScope=void 0)}stop(n){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!n){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function gs(){return $e}function Vc(e,n=!1){$e&&$e.cleanups.push(e)}let ke;const yo=new WeakSet;class ms{constructor(n){this.fn=n,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,$e&&$e.active&&$e.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,yo.has(this)&&(yo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||vs(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Fa(this),ys(this);const n=ke,t=pn;ke=this,pn=!0;try{return this.fn()}finally{ws(this),ke=n,pn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let n=this.deps;n;n=n.nextDep)ia(n);this.deps=this.depsTail=void 0,Fa(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?yo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){zo(this)&&this.run()}get dirty(){return zo(this)}}let fs=0,Nt,Ht;function vs(e,n=!1){if(e.flags|=8,n){e.next=Ht,Ht=e;return}e.next=Nt,Nt=e}function na(){fs++}function ta(){if(--fs>0)return;if(Ht){let n=Ht;for(Ht=void 0;n;){const t=n.next;n.next=void 0,n.flags&=-9,n=t}}let e;for(;Nt;){let n=Nt;for(Nt=void 0;n;){const t=n.next;if(n.next=void 0,n.flags&=-9,n.flags&1)try{n.trigger()}catch(i){e||(e=i)}n=t}}if(e)throw e}function ys(e){for(let n=e.deps;n;n=n.nextDep)n.version=-1,n.prevActiveLink=n.dep.activeLink,n.dep.activeLink=n}function ws(e){let n,t=e.depsTail,i=t;for(;i;){const o=i.prevDep;i.version===-1?(i===t&&(t=o),ia(i),Ac(i)):n=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=o}e.deps=n,e.depsTail=t}function zo(e){for(let n=e.deps;n;n=n.nextDep)if(n.dep.version!==n.version||n.dep.computed&&(bs(n.dep.computed)||n.dep.version!==n.version))return!0;return!!e._dirty}function bs(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Jt)||(e.globalVersion=Jt,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!zo(e))))return;e.flags|=2;const n=e.dep,t=ke,i=pn;ke=e,pn=!0;try{ys(e);const o=e.fn(e._value);(n.version===0||qn(o,e._value))&&(e.flags|=128,e._value=o,n.version++)}catch(o){throw n.version++,o}finally{ke=t,pn=i,ws(e),e.flags&=-3}}function ia(e,n=!1){const{dep:t,prevSub:i,nextSub:o}=e;if(i&&(i.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=i,e.nextSub=void 0),t.subs===e&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let a=t.computed.deps;a;a=a.nextDep)ia(a,!0)}!n&&!--t.sc&&t.map&&t.map.delete(t.key)}function Ac(e){const{prevDep:n,nextDep:t}=e;n&&(n.nextDep=t,e.prevDep=void 0),t&&(t.prevDep=n,e.nextDep=void 0)}let pn=!0;const _s=[];function Dn(){_s.push(pn),pn=!1}function zn(){const e=_s.pop();pn=e===void 0?!0:e}function Fa(e){const{cleanup:n}=e;if(e.cleanup=void 0,n){const t=ke;ke=void 0;try{n()}finally{ke=t}}}let Jt=0;class Rc{constructor(n,t){this.sub=n,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Qi{constructor(n){this.computed=n,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(n){if(!ke||!pn||ke===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==ke)t=this.activeLink=new Rc(ke,this),ke.deps?(t.prevDep=ke.depsTail,ke.depsTail.nextDep=t,ke.depsTail=t):ke.deps=ke.depsTail=t,Ls(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=ke.depsTail,t.nextDep=void 0,ke.depsTail.nextDep=t,ke.depsTail=t,ke.deps===t&&(ke.deps=i)}return t}trigger(n){this.version++,Jt++,this.notify(n)}notify(n){na();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{ta()}}}function Ls(e){if(e.dep.sc++,e.sub.flags&4){const n=e.dep.computed;if(n&&!e.dep.subs){n.flags|=20;for(let i=n.deps;i;i=i.nextDep)Ls(i)}const t=e.dep.subs;t!==e&&(e.prevSub=t,t&&(t.nextSub=e)),e.dep.subs=e}}const Fi=new WeakMap,rt=Symbol(""),jo=Symbol(""),Qt=Symbol("");function qe(e,n,t){if(pn&&ke){let i=Fi.get(e);i||Fi.set(e,i=new Map);let o=i.get(t);o||(i.set(t,o=new Qi),o.map=i,o.key=t),o.track()}}function An(e,n,t,i,o,a){const r=Fi.get(e);if(!r){Jt++;return}const s=l=>{l&&l.trigger()};if(na(),n==="clear")r.forEach(s);else{const l=ae(e),c=l&&ea(t);if(l&&t==="length"){const d=Number(i);r.forEach((u,p)=>{(p==="length"||p===Qt||!Fn(p)&&p>=d)&&s(u)})}else switch((t!==void 0||r.has(void 0))&&s(r.get(t)),c&&s(r.get(Qt)),n){case"add":l?c&&s(r.get("length")):(s(r.get(rt)),Lt(e)&&s(r.get(jo)));break;case"delete":l||(s(r.get(rt)),Lt(e)&&s(r.get(jo)));break;case"set":Lt(e)&&s(r.get(rt));break}}ta()}function Oc(e,n){const t=Fi.get(e);return t&&t.get(n)}function mt(e){const n=pe(e);return n===e?n:(qe(n,"iterate",Qt),dn(e)?n:n.map(Fe))}function Xi(e){return qe(e=pe(e),"iterate",Qt),e}const Pc={__proto__:null,[Symbol.iterator](){return wo(this,Symbol.iterator,Fe)},concat(...e){return mt(this).concat(...e.map(n=>ae(n)?mt(n):n))},entries(){return wo(this,"entries",e=>(e[1]=Fe(e[1]),e))},every(e,n){return En(this,"every",e,n,void 0,arguments)},filter(e,n){return En(this,"filter",e,n,t=>t.map(Fe),arguments)},find(e,n){return En(this,"find",e,n,Fe,arguments)},findIndex(e,n){return En(this,"findIndex",e,n,void 0,arguments)},findLast(e,n){return En(this,"findLast",e,n,Fe,arguments)},findLastIndex(e,n){return En(this,"findLastIndex",e,n,void 0,arguments)},forEach(e,n){return En(this,"forEach",e,n,void 0,arguments)},includes(...e){return bo(this,"includes",e)},indexOf(...e){return bo(this,"indexOf",e)},join(e){return mt(this).join(e)},lastIndexOf(...e){return bo(this,"lastIndexOf",e)},map(e,n){return En(this,"map",e,n,void 0,arguments)},pop(){return zt(this,"pop")},push(...e){return zt(this,"push",e)},reduce(e,...n){return Ma(this,"reduce",e,n)},reduceRight(e,...n){return Ma(this,"reduceRight",e,n)},shift(){return zt(this,"shift")},some(e,n){return En(this,"some",e,n,void 0,arguments)},splice(...e){return zt(this,"splice",e)},toReversed(){return mt(this).toReversed()},toSorted(e){return mt(this).toSorted(e)},toSpliced(...e){return mt(this).toSpliced(...e)},unshift(...e){return zt(this,"unshift",e)},values(){return wo(this,"values",Fe)}};function wo(e,n,t){const i=Xi(e),o=i[n]();return i!==e&&!dn(e)&&(o._next=o.next,o.next=()=>{const a=o._next();return a.value&&(a.value=t(a.value)),a}),o}const Dc=Array.prototype;function En(e,n,t,i,o,a){const r=Xi(e),s=r!==e&&!dn(e),l=r[n];if(l!==Dc[n]){const u=l.apply(e,a);return s?Fe(u):u}let c=t;r!==e&&(s?c=function(u,p){return t.call(this,Fe(u),p,e)}:t.length>2&&(c=function(u,p){return t.call(this,u,p,e)}));const d=l.call(r,c,i);return s&&o?o(d):d}function Ma(e,n,t,i){const o=Xi(e);let a=t;return o!==e&&(dn(e)?t.length>3&&(a=function(r,s,l){return t.call(this,r,s,l,e)}):a=function(r,s,l){return t.call(this,r,Fe(s),l,e)}),o[n](a,...i)}function bo(e,n,t){const i=pe(e);qe(i,"iterate",Qt);const o=i[n](...t);return(o===-1||o===!1)&&oa(t[0])?(t[0]=pe(t[0]),i[n](...t)):o}function zt(e,n,t=[]){Dn(),na();const i=pe(e)[n].apply(e,t);return ta(),zn(),i}const zc=Jo("__proto__,__v_isRef,__isVue"),ks=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Fn));function jc(e){Fn(e)||(e=String(e));const n=pe(this);return qe(n,"has",e),n.hasOwnProperty(e)}class Es{constructor(n=!1,t=!1){this._isReadonly=n,this._isShallow=t}get(n,t,i){if(t==="__v_skip")return n.__v_skip;const o=this._isReadonly,a=this._isShallow;if(t==="__v_isReactive")return!o;if(t==="__v_isReadonly")return o;if(t==="__v_isShallow")return a;if(t==="__v_raw")return i===(o?a?Vs:Ts:a?xs:Cs).get(n)||Object.getPrototypeOf(n)===Object.getPrototypeOf(i)?n:void 0;const r=ae(n);if(!o){let l;if(r&&(l=Pc[t]))return l;if(t==="hasOwnProperty")return jc}const s=Reflect.get(n,t,Oe(n)?n:i);return(Fn(t)?ks.has(t):zc(t))||(o||qe(n,"get",t),a)?s:Oe(s)?r&&ea(t)?s:s.value:Ee(s)?o?no(s):ut(s):s}}class Ss extends Es{constructor(n=!1){super(!1,n)}set(n,t,i,o){let a=n[t];if(!this._isShallow){const l=Zn(a);if(!dn(i)&&!Zn(i)&&(a=pe(a),i=pe(i)),!ae(n)&&Oe(a)&&!Oe(i))return l||(a.value=i),!0}const r=ae(n)&&ea(t)?Number(t)<n.length:me(n,t),s=Reflect.set(n,t,i,Oe(n)?n:o);return n===pe(o)&&(r?qn(i,a)&&An(n,"set",t,i):An(n,"add",t,i)),s}deleteProperty(n,t){const i=me(n,t);n[t];const o=Reflect.deleteProperty(n,t);return o&&i&&An(n,"delete",t,void 0),o}has(n,t){const i=Reflect.has(n,t);return(!Fn(t)||!ks.has(t))&&qe(n,"has",t),i}ownKeys(n){return qe(n,"iterate",ae(n)?"length":rt),Reflect.ownKeys(n)}}class Is extends Es{constructor(n=!1){super(!0,n)}set(n,t){return!0}deleteProperty(n,t){return!0}}const Fc=new Ss,Mc=new Is,Gc=new Ss(!0),Wc=new Is(!0),Fo=e=>e,bi=e=>Reflect.getPrototypeOf(e);function Uc(e,n,t){return function(...i){const o=this.__v_raw,a=pe(o),r=Lt(a),s=e==="entries"||e===Symbol.iterator&&r,l=e==="keys"&&r,c=o[e](...i),d=t?Fo:n?Mi:Fe;return!n&&qe(a,"iterate",l?jo:rt),{next(){const{value:u,done:p}=c.next();return p?{value:u,done:p}:{value:s?[d(u[0]),d(u[1])]:d(u),done:p}},[Symbol.iterator](){return this}}}}function _i(e){return function(...n){return e==="delete"?!1:e==="clear"?void 0:this}}function Nc(e,n){const t={get(o){const a=this.__v_raw,r=pe(a),s=pe(o);e||(qn(o,s)&&qe(r,"get",o),qe(r,"get",s));const{has:l}=bi(r),c=n?Fo:e?Mi:Fe;if(l.call(r,o))return c(a.get(o));if(l.call(r,s))return c(a.get(s));a!==r&&a.get(o)},get size(){const o=this.__v_raw;return!e&&qe(pe(o),"iterate",rt),Reflect.get(o,"size",o)},has(o){const a=this.__v_raw,r=pe(a),s=pe(o);return e||(qn(o,s)&&qe(r,"has",o),qe(r,"has",s)),o===s?a.has(o):a.has(o)||a.has(s)},forEach(o,a){const r=this,s=r.__v_raw,l=pe(s),c=n?Fo:e?Mi:Fe;return!e&&qe(l,"iterate",rt),s.forEach((d,u)=>o.call(a,c(d),c(u),r))}};return ze(t,e?{add:_i("add"),set:_i("set"),delete:_i("delete"),clear:_i("clear")}:{add(o){!n&&!dn(o)&&!Zn(o)&&(o=pe(o));const a=pe(this);return bi(a).has.call(a,o)||(a.add(o),An(a,"add",o,o)),this},set(o,a){!n&&!dn(a)&&!Zn(a)&&(a=pe(a));const r=pe(this),{has:s,get:l}=bi(r);let c=s.call(r,o);c||(o=pe(o),c=s.call(r,o));const d=l.call(r,o);return r.set(o,a),c?qn(a,d)&&An(r,"set",o,a):An(r,"add",o,a),this},delete(o){const a=pe(this),{has:r,get:s}=bi(a);let l=r.call(a,o);l||(o=pe(o),l=r.call(a,o)),s&&s.call(a,o);const c=a.delete(o);return l&&An(a,"delete",o,void 0),c},clear(){const o=pe(this),a=o.size!==0,r=o.clear();return a&&An(o,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(o=>{t[o]=Uc(o,e,n)}),t}function eo(e,n){const t=Nc(e,n);return(i,o,a)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?i:Reflect.get(me(t,o)&&o in i?t:i,o,a)}const Hc={get:eo(!1,!1)},Bc={get:eo(!1,!0)},$c={get:eo(!0,!1)},qc={get:eo(!0,!0)},Cs=new WeakMap,xs=new WeakMap,Ts=new WeakMap,Vs=new WeakMap;function Kc(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Zc(e){return e.__v_skip||!Object.isExtensible(e)?0:Kc(yc(e))}function ut(e){return Zn(e)?e:to(e,!1,Fc,Hc,Cs)}function As(e){return to(e,!1,Gc,Bc,xs)}function no(e){return to(e,!0,Mc,$c,Ts)}function Yc(e){return to(e,!0,Wc,qc,Vs)}function to(e,n,t,i,o){if(!Ee(e)||e.__v_raw&&!(n&&e.__v_isReactive))return e;const a=Zc(e);if(a===0)return e;const r=o.get(e);if(r)return r;const s=new Proxy(e,a===2?i:t);return o.set(e,s),s}function st(e){return Zn(e)?st(e.__v_raw):!!(e&&e.__v_isReactive)}function Zn(e){return!!(e&&e.__v_isReadonly)}function dn(e){return!!(e&&e.__v_isShallow)}function oa(e){return e?!!e.__v_raw:!1}function pe(e){const n=e&&e.__v_raw;return n?pe(n):e}function Jc(e){return!me(e,"__v_skip")&&Object.isExtensible(e)&&ds(e,"__v_skip",!0),e}const Fe=e=>Ee(e)?ut(e):e,Mi=e=>Ee(e)?no(e):e;function Oe(e){return e?e.__v_isRef===!0:!1}function Pe(e){return Rs(e,!1)}function _e(e){return Rs(e,!0)}function Rs(e,n){return Oe(e)?e:new Qc(e,n)}class Qc{constructor(n,t){this.dep=new Qi,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?n:pe(n),this._value=t?n:Fe(n),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(n){const t=this._rawValue,i=this.__v_isShallow||dn(n)||Zn(n);n=i?n:pe(n),qn(n,t)&&(this._rawValue=n,this._value=i?n:Fe(n),this.dep.trigger())}}function J(e){return Oe(e)?e.value:e}function ve(e){return re(e)?e():J(e)}const Xc={get:(e,n,t)=>n==="__v_raw"?e:J(Reflect.get(e,n,t)),set:(e,n,t,i)=>{const o=e[n];return Oe(o)&&!Oe(t)?(o.value=t,!0):Reflect.set(e,n,t,i)}};function Os(e){return st(e)?e:new Proxy(e,Xc)}class ed{constructor(n){this.__v_isRef=!0,this._value=void 0;const t=this.dep=new Qi,{get:i,set:o}=n(t.track.bind(t),t.trigger.bind(t));this._get=i,this._set=o}get value(){return this._value=this._get()}set value(n){this._set(n)}}function Ps(e){return new ed(e)}function aa(e){const n=ae(e)?new Array(e.length):{};for(const t in e)n[t]=zs(e,t);return n}class nd{constructor(n,t,i){this._object=n,this._key=t,this._defaultValue=i,this.__v_isRef=!0,this._value=void 0}get value(){const n=this._object[this._key];return this._value=n===void 0?this._defaultValue:n}set value(n){this._object[this._key]=n}get dep(){return Oc(pe(this._object),this._key)}}class td{constructor(n){this._getter=n,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}}function Ds(e,n,t){return Oe(e)?e:re(e)?new td(e):Ee(e)&&arguments.length>1?zs(e,n,t):Pe(e)}function zs(e,n,t){const i=e[n];return Oe(i)?i:new nd(e,n,t)}class id{constructor(n,t,i){this.fn=n,this.setter=t,this._value=void 0,this.dep=new Qi(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Jt-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&ke!==this)return vs(this,!0),!0}get value(){const n=this.dep.track();return bs(this),n&&(n.version=this.dep.version),this._value}set value(n){this.setter&&this.setter(n)}}function od(e,n,t=!1){let i,o;return re(e)?i=e:(i=e.get,o=e.set),new id(i,o,t)}const Li={},Gi=new WeakMap;let it;function ad(e,n=!1,t=it){if(t){let i=Gi.get(t);i||Gi.set(t,i=[]),i.push(e)}}function rd(e,n,t=we){const{immediate:i,deep:o,once:a,scheduler:r,augmentJob:s,call:l}=t,c=w=>o?w:dn(w)||o===!1||o===0?Rn(w,1):Rn(w);let d,u,p,g,y=!1,b=!1;if(Oe(e)?(u=()=>e.value,y=dn(e)):st(e)?(u=()=>c(e),y=!0):ae(e)?(b=!0,y=e.some(w=>st(w)||dn(w)),u=()=>e.map(w=>{if(Oe(w))return w.value;if(st(w))return c(w);if(re(w))return l?l(w,2):w()})):re(e)?n?u=l?()=>l(e,2):e:u=()=>{if(p){Dn();try{p()}finally{zn()}}const w=it;it=d;try{return l?l(e,3,[g]):e(g)}finally{it=w}}:u=_n,n&&o){const w=u,M=o===!0?1/0:o;u=()=>Rn(w(),M)}const k=gs(),I=()=>{d.stop(),k&&k.active&&Xo(k.effects,d)};if(a&&n){const w=n;n=(...M)=>{w(...M),I()}}let S=b?new Array(e.length).fill(Li):Li;const m=w=>{if(!(!(d.flags&1)||!d.dirty&&!w))if(n){const M=d.run();if(o||y||(b?M.some((Q,D)=>qn(Q,S[D])):qn(M,S))){p&&p();const Q=it;it=d;try{const D=[M,S===Li?void 0:b&&S[0]===Li?[]:S,g];S=M,l?l(n,3,D):n(...D)}finally{it=Q}}}else d.run()};return s&&s(m),d=new ms(u),d.scheduler=r?()=>r(m,!1):m,g=w=>ad(w,!1,d),p=d.onStop=()=>{const w=Gi.get(d);if(w){if(l)l(w,4);else for(const M of w)M();Gi.delete(d)}},n?i?m(!0):S=d.run():r?r(m.bind(null,!0),!0):d.run(),I.pause=d.pause.bind(d),I.resume=d.resume.bind(d),I.stop=I,I}function Rn(e,n=1/0,t){if(n<=0||!Ee(e)||e.__v_skip||(t=t||new Set,t.has(e)))return e;if(t.add(e),n--,Oe(e))Rn(e.value,n,t);else if(ae(e))for(let i=0;i<e.length;i++)Rn(e[i],n,t);else if(rs(e)||Lt(e))e.forEach(i=>{Rn(i,n,t)});else if(cs(e)){for(const i in e)Rn(e[i],n,t);for(const i of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,i)&&Rn(e[i],n,t)}return e}/**
* @vue/runtime-core v3.5.19
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function di(e,n,t,i){try{return i?e(...i):e()}catch(o){ui(o,n,t)}}function gn(e,n,t,i){if(re(e)){const o=di(e,n,t,i);return o&&ss(o)&&o.catch(a=>{ui(a,n,t)}),o}if(ae(e)){const o=[];for(let a=0;a<e.length;a++)o.push(gn(e[a],n,t,i));return o}}function ui(e,n,t,i=!0){const o=n?n.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:r}=n&&n.appContext.config||we;if(n){let s=n.parent;const l=n.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;s;){const d=s.ec;if(d){for(let u=0;u<d.length;u++)if(d[u](e,l,c)===!1)return}s=s.parent}if(a){Dn(),di(a,null,10,[e,l,c]),zn();return}}sd(e,t,o,i,r)}function sd(e,n,t,i=!0,o=!1){if(o)throw e;console.error(e)}const Ye=[];let wn=-1;const Et=[];let Hn=null,yt=0;const js=Promise.resolve();let Wi=null;function hi(e){const n=Wi||js;return e?n.then(this?e.bind(this):e):n}function ld(e){let n=wn+1,t=Ye.length;for(;n<t;){const i=n+t>>>1,o=Ye[i],a=Xt(o);a<e||a===e&&o.flags&2?n=i+1:t=i}return n}function ra(e){if(!(e.flags&1)){const n=Xt(e),t=Ye[Ye.length-1];!t||!(e.flags&2)&&n>=Xt(t)?Ye.push(e):Ye.splice(ld(n),0,e),e.flags|=1,Fs()}}function Fs(){Wi||(Wi=js.then(Ms))}function cd(e){ae(e)?Et.push(...e):Hn&&e.id===-1?Hn.splice(yt+1,0,e):e.flags&1||(Et.push(e),e.flags|=1),Fs()}function Ga(e,n,t=wn+1){for(;t<Ye.length;t++){const i=Ye[t];if(i&&i.flags&2){if(e&&i.id!==e.uid)continue;Ye.splice(t,1),t--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Ui(e){if(Et.length){const n=[...new Set(Et)].sort((t,i)=>Xt(t)-Xt(i));if(Et.length=0,Hn){Hn.push(...n);return}for(Hn=n,yt=0;yt<Hn.length;yt++){const t=Hn[yt];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}Hn=null,yt=0}}const Xt=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Ms(e){try{for(wn=0;wn<Ye.length;wn++){const n=Ye[wn];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),di(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;wn<Ye.length;wn++){const n=Ye[wn];n&&(n.flags&=-2)}wn=-1,Ye.length=0,Ui(),Wi=null,(Ye.length||Et.length)&&Ms()}}let We=null,Gs=null;function Ni(e){const n=We;return We=e,Gs=e&&e.type.__scopeId||null,n}function xe(e,n=We,t){if(!n||e._n)return e;const i=(...o)=>{i._d&&Xa(-1);const a=Ni(n);let r;try{r=e(...o)}finally{Ni(a),i._d&&Xa(1)}return r};return i._n=!0,i._c=!0,i._d=!0,i}function Hi(e,n){if(We===null)return e;const t=ro(We),i=e.dirs||(e.dirs=[]);for(let o=0;o<n.length;o++){let[a,r,s,l=we]=n[o];a&&(re(a)&&(a={mounted:a,updated:a}),a.deep&&Rn(r),i.push({dir:a,instance:t,value:r,oldValue:void 0,arg:s,modifiers:l}))}return e}function bn(e,n,t,i){const o=e.dirs,a=n&&n.dirs;for(let r=0;r<o.length;r++){const s=o[r];a&&(s.oldValue=a[r].value);let l=s.dir[i];l&&(Dn(),gn(l,t,8,[e.el,s,e,n]),zn())}}const dd=Symbol("_vte"),Ws=e=>e.__isTeleport,Vn=Symbol("_leaveCb"),ki=Symbol("_enterCb");function ud(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return nn(()=>{e.isMounted=!0}),la(()=>{e.isUnmounting=!0}),e}const sn=[Function,Array],Us={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:sn,onEnter:sn,onAfterEnter:sn,onEnterCancelled:sn,onBeforeLeave:sn,onLeave:sn,onAfterLeave:sn,onLeaveCancelled:sn,onBeforeAppear:sn,onAppear:sn,onAfterAppear:sn,onAppearCancelled:sn},Ns=e=>{const n=e.subTree;return n.component?Ns(n.component):n},hd={name:"BaseTransition",props:Us,setup(e,{slots:n}){const t=Gn(),i=ud();return()=>{const o=n.default&&$s(n.default(),!0);if(!o||!o.length)return;const a=Hs(o),r=pe(e),{mode:s}=r;if(i.isLeaving)return _o(a);const l=Wa(a);if(!l)return _o(a);let c=Mo(l,r,i,t,u=>c=u);l.type!==Me&&ei(l,c);let d=t.subTree&&Wa(t.subTree);if(d&&d.type!==Me&&!at(l,d)&&Ns(t).type!==Me){let u=Mo(d,r,i,t);if(ei(d,u),s==="out-in"&&l.type!==Me)return i.isLeaving=!0,u.afterLeave=()=>{i.isLeaving=!1,t.job.flags&8||t.update(),delete u.afterLeave,d=void 0},_o(a);s==="in-out"&&l.type!==Me?u.delayLeave=(p,g,y)=>{const b=Bs(i,d);b[String(d.key)]=d,p[Vn]=()=>{g(),p[Vn]=void 0,delete c.delayedLeave,d=void 0},c.delayedLeave=()=>{y(),delete c.delayedLeave,d=void 0}}:d=void 0}else d&&(d=void 0);return a}}};function Hs(e){let n=e[0];if(e.length>1){for(const t of e)if(t.type!==Me){n=t;break}}return n}const pd=hd;function Bs(e,n){const{leavingVNodes:t}=e;let i=t.get(n.type);return i||(i=Object.create(null),t.set(n.type,i)),i}function Mo(e,n,t,i,o){const{appear:a,mode:r,persisted:s=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:d,onEnterCancelled:u,onBeforeLeave:p,onLeave:g,onAfterLeave:y,onLeaveCancelled:b,onBeforeAppear:k,onAppear:I,onAfterAppear:S,onAppearCancelled:m}=n,w=String(e.key),M=Bs(t,e),Q=(V,P)=>{V&&gn(V,i,9,P)},D=(V,P)=>{const H=P[1];Q(V,P),ae(V)?V.every(L=>L.length<=1)&&H():V.length<=1&&H()},E={mode:r,persisted:s,beforeEnter(V){let P=l;if(!t.isMounted)if(a)P=k||l;else return;V[Vn]&&V[Vn](!0);const H=M[w];H&&at(e,H)&&H.el[Vn]&&H.el[Vn](),Q(P,[V])},enter(V){let P=c,H=d,L=u;if(!t.isMounted)if(a)P=I||c,H=S||d,L=m||u;else return;let z=!1;const j=V[ki]=U=>{z||(z=!0,U?Q(L,[V]):Q(H,[V]),E.delayedLeave&&E.delayedLeave(),V[ki]=void 0)};P?D(P,[V,j]):j()},leave(V,P){const H=String(e.key);if(V[ki]&&V[ki](!0),t.isUnmounting)return P();Q(p,[V]);let L=!1;const z=V[Vn]=j=>{L||(L=!0,P(),j?Q(b,[V]):Q(y,[V]),V[Vn]=void 0,M[H]===e&&delete M[H])};M[H]=e,g?D(g,[V,z]):z()},clone(V){const P=Mo(V,n,t,i,o);return o&&o(P),P}};return E}function _o(e){if(pi(e))return e=Jn(e),e.children=null,e}function Wa(e){if(!pi(e))return Ws(e.type)&&e.children?Hs(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:n,children:t}=e;if(t){if(n&16)return t[0];if(n&32&&re(t.default))return t.default()}}function ei(e,n){e.shapeFlag&6&&e.component?(e.transition=n,ei(e.component.subTree,n)):e.shapeFlag&128?(e.ssContent.transition=n.clone(e.ssContent),e.ssFallback.transition=n.clone(e.ssFallback)):e.transition=n}function $s(e,n=!1,t){let i=[],o=0;for(let a=0;a<e.length;a++){let r=e[a];const s=t==null?r.key:String(t)+String(r.key!=null?r.key:a);r.type===be?(r.patchFlag&128&&o++,i=i.concat($s(r.children,n,s))):(n||r.type!==Me)&&i.push(s!=null?Jn(r,{key:s}):r)}if(o>1)for(let a=0;a<i.length;a++)i[a].patchFlag=-2;return i}/*! #__NO_SIDE_EFFECTS__ */function ce(e,n){return re(e)?ze({name:e.name},n,{setup:e}):e}function sa(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Ua(e){const n=Gn(),t=_e(null);if(n){const o=n.refs===we?n.refs={}:n.refs;Object.defineProperty(o,e,{enumerable:!0,get:()=>t.value,set:a=>t.value=a})}return t}function St(e,n,t,i,o=!1){if(ae(e)){e.forEach((y,b)=>St(y,n&&(ae(n)?n[b]:n),t,i,o));return}if(lt(i)&&!o){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&St(e,n,t,i.component.subTree);return}const a=i.shapeFlag&4?ro(i.component):i.el,r=o?null:a,{i:s,r:l}=e,c=n&&n.r,d=s.refs===we?s.refs={}:s.refs,u=s.setupState,p=pe(u),g=u===we?as:y=>me(p,y);if(c!=null&&c!==l){if(Ve(c))d[c]=null,g(c)&&(u[c]=null);else if(Oe(c)){c.value=null;const y=n;y.k&&(d[y.k]=null)}}if(re(l))di(l,s,12,[r,d]);else{const y=Ve(l),b=Oe(l);if(y||b){const k=()=>{if(e.f){const I=y?g(l)?u[l]:d[l]:l.value;if(o)ae(I)&&Xo(I,a);else if(ae(I))I.includes(a)||I.push(a);else if(y)d[l]=[a],g(l)&&(u[l]=d[l]);else{const S=[a];l.value=S,e.k&&(d[e.k]=S)}}else y?(d[l]=r,g(l)&&(u[l]=r)):b&&(l.value=r,e.k&&(d[e.k]=r))};r?(k.id=-1,an(k,t)):k()}}}let Na=!1;const ft=()=>{Na||(console.error("Hydration completed but contains mismatches."),Na=!0)},gd=e=>e.namespaceURI.includes("svg")&&e.tagName!=="foreignObject",md=e=>e.namespaceURI.includes("MathML"),Ei=e=>{if(e.nodeType===1){if(gd(e))return"svg";if(md(e))return"mathml"}},bt=e=>e.nodeType===8;function fd(e){const{mt:n,p:t,o:{patchProp:i,createText:o,nextSibling:a,parentNode:r,remove:s,insert:l,createComment:c}}=e,d=(m,w)=>{if(!w.hasChildNodes()){t(null,m,w),Ui(),w._vnode=m;return}u(w.firstChild,m,null,null,null),Ui(),w._vnode=m},u=(m,w,M,Q,D,E=!1)=>{E=E||!!w.dynamicChildren;const V=bt(m)&&m.data==="[",P=()=>b(m,w,M,Q,D,V),{type:H,ref:L,shapeFlag:z,patchFlag:j}=w;let U=m.nodeType;w.el=m,j===-2&&(E=!1,w.dynamicChildren=null);let T=null;switch(H){case dt:U!==3?w.children===""?(l(w.el=o(""),r(m),m),T=m):T=P():(m.data!==w.children&&(ft(),m.data=w.children),T=a(m));break;case Me:S(m)?(T=a(m),I(w.el=m.content.firstChild,m,M)):U!==8||V?T=P():T=a(m);break;case $t:if(V&&(m=a(m),U=m.nodeType),U===1||U===3){T=m;const ee=!w.children.length;for(let B=0;B<w.staticCount;B++)ee&&(w.children+=T.nodeType===1?T.outerHTML:T.data),B===w.staticCount-1&&(w.anchor=T),T=a(T);return V?a(T):T}else P();break;case be:V?T=y(m,w,M,Q,D,E):T=P();break;default:if(z&1)(U!==1||w.type.toLowerCase()!==m.tagName.toLowerCase())&&!S(m)?T=P():T=p(m,w,M,Q,D,E);else if(z&6){w.slotScopeIds=D;const ee=r(m);if(V?T=k(m):bt(m)&&m.data==="teleport start"?T=k(m,m.data,"teleport end"):T=a(m),n(w,ee,null,M,Q,Ei(ee),E),lt(w)&&!w.type.__asyncResolved){let B;V?(B=le(be),B.anchor=T?T.previousSibling:ee.lastChild):B=m.nodeType===3?jn(""):le("div"),B.el=m,w.component.subTree=B}}else z&64?U!==8?T=P():T=w.type.hydrate(m,w,M,Q,D,E,e,g):z&128&&(T=w.type.hydrate(m,w,M,Q,Ei(r(m)),D,E,e,u))}return L!=null&&St(L,null,Q,w),T},p=(m,w,M,Q,D,E)=>{E=E||!!w.dynamicChildren;const{type:V,props:P,patchFlag:H,shapeFlag:L,dirs:z,transition:j}=w,U=V==="input"||V==="option";if(U||H!==-1){z&&bn(w,null,M,"created");let T=!1;if(S(m)){T=ll(null,j)&&M&&M.vnode.props&&M.vnode.props.appear;const B=m.content.firstChild;if(T){const de=B.getAttribute("class");de&&(B.$cls=de),j.beforeEnter(B)}I(B,m,M),w.el=m=B}if(L&16&&!(P&&(P.innerHTML||P.textContent))){let B=g(m.firstChild,w,m,M,Q,D,E);for(;B;){Si(m,1)||ft();const de=B;B=B.nextSibling,s(de)}}else if(L&8){let B=w.children;B[0]===`
`&&(m.tagName==="PRE"||m.tagName==="TEXTAREA")&&(B=B.slice(1)),m.textContent!==B&&(Si(m,0)||ft(),m.textContent=w.children)}if(P){if(U||!E||H&48){const B=m.tagName.includes("-");for(const de in P)(U&&(de.endsWith("value")||de==="indeterminate")||li(de)&&!kt(de)||de[0]==="."||B)&&i(m,de,null,P[de],void 0,M)}else if(P.onClick)i(m,"onClick",null,P.onClick,void 0,M);else if(H&4&&st(P.style))for(const B in P.style)P.style[B]}let ee;(ee=P&&P.onVnodeBeforeMount)&&ln(ee,M,w),z&&bn(w,null,M,"beforeMount"),((ee=P&&P.onVnodeMounted)||z||T)&&ml(()=>{ee&&ln(ee,M,w),T&&j.enter(m),z&&bn(w,null,M,"mounted")},Q)}return m.nextSibling},g=(m,w,M,Q,D,E,V)=>{V=V||!!w.dynamicChildren;const P=w.children,H=P.length;for(let L=0;L<H;L++){const z=V?P[L]:P[L]=cn(P[L]),j=z.type===dt;m?(j&&!V&&L+1<H&&cn(P[L+1]).type===dt&&(l(o(m.data.slice(z.children.length)),M,a(m)),m.data=z.children),m=u(m,z,Q,D,E,V)):j&&!z.children?l(z.el=o(""),M):(Si(M,1)||ft(),t(null,z,M,null,Q,D,Ei(M),E))}return m},y=(m,w,M,Q,D,E)=>{const{slotScopeIds:V}=w;V&&(D=D?D.concat(V):V);const P=r(m),H=g(a(m),w,P,M,Q,D,E);return H&&bt(H)&&H.data==="]"?a(w.anchor=H):(ft(),l(w.anchor=c("]"),P,H),H)},b=(m,w,M,Q,D,E)=>{if(Si(m.parentElement,1)||ft(),w.el=null,E){const H=k(m);for(;;){const L=a(m);if(L&&L!==H)s(L);else break}}const V=a(m),P=r(m);return s(m),t(null,w,P,V,M,Q,Ei(P),D),M&&(M.vnode.el=w.el,pl(M,w.el)),V},k=(m,w="[",M="]")=>{let Q=0;for(;m;)if(m=a(m),m&&bt(m)&&(m.data===w&&Q++,m.data===M)){if(Q===0)return a(m);Q--}return m},I=(m,w,M)=>{const Q=w.parentNode;Q&&Q.replaceChild(m,w);let D=M;for(;D;)D.vnode.el===w&&(D.vnode.el=D.subTree.el=m),D=D.parent},S=m=>m.nodeType===1&&m.tagName==="TEMPLATE";return[d,u]}const Ha="data-allow-mismatch",vd={0:"text",1:"children",2:"class",3:"style",4:"attribute"};function Si(e,n){if(n===0||n===1)for(;e&&!e.hasAttribute(Ha);)e=e.parentElement;const t=e&&e.getAttribute(Ha);if(t==null)return!1;if(t==="")return!0;{const i=t.split(",");return n===0&&i.includes("children")?!0:i.includes(vd[n])}}Ji().requestIdleCallback;Ji().cancelIdleCallback;function yd(e,n){if(bt(e)&&e.data==="["){let t=1,i=e.nextSibling;for(;i;){if(i.nodeType===1){if(n(i)===!1)break}else if(bt(i))if(i.data==="]"){if(--t===0)break}else i.data==="["&&t++;i=i.nextSibling}}else n(e)}const lt=e=>!!e.type.__asyncLoader;/*! #__NO_SIDE_EFFECTS__ */function wd(e){re(e)&&(e={loader:e});const{loader:n,loadingComponent:t,errorComponent:i,delay:o=200,hydrate:a,timeout:r,suspensible:s=!0,onError:l}=e;let c=null,d,u=0;const p=()=>(u++,c=null,g()),g=()=>{let y;return c||(y=c=n().catch(b=>{if(b=b instanceof Error?b:new Error(String(b)),l)return new Promise((k,I)=>{l(b,()=>k(p()),()=>I(b),u+1)});throw b}).then(b=>y!==c&&c?c:(b&&(b.__esModule||b[Symbol.toStringTag]==="Module")&&(b=b.default),d=b,b)))};return ce({name:"AsyncComponentWrapper",__asyncLoader:g,__asyncHydrate(y,b,k){let I=!1;(b.bu||(b.bu=[])).push(()=>I=!0);const S=()=>{I||k()},m=a?()=>{const w=a(S,M=>yd(y,M));w&&(b.bum||(b.bum=[])).push(w)}:S;d?m():g().then(()=>!b.isUnmounted&&m())},get __asyncResolved(){return d},setup(){const y=Ge;if(sa(y),d)return()=>Lo(d,y);const b=m=>{c=null,ui(m,y,13,!i)};if(s&&y.suspense||Tt)return g().then(m=>()=>Lo(m,y)).catch(m=>(b(m),()=>i?le(i,{error:m}):null));const k=Pe(!1),I=Pe(),S=Pe(!!o);return o&&setTimeout(()=>{S.value=!1},o),r!=null&&setTimeout(()=>{if(!k.value&&!I.value){const m=new Error(`Async component timed out after ${r}ms.`);b(m),I.value=m}},r),g().then(()=>{k.value=!0,y.parent&&pi(y.parent.vnode)&&y.parent.update()}).catch(m=>{b(m),I.value=m}),()=>{if(k.value&&d)return Lo(d,y);if(I.value&&i)return le(i,{error:I.value});if(t&&!S.value)return le(t)}}})}function Lo(e,n){const{ref:t,props:i,children:o,ce:a}=n.vnode,r=le(e,i,o);return r.ref=t,r.ce=a,delete n.vnode.ce,r}const pi=e=>e.type.__isKeepAlive;function bd(e,n){qs(e,"a",n)}function _d(e,n){qs(e,"da",n)}function qs(e,n,t=Ge){const i=e.__wdc||(e.__wdc=()=>{let o=t;for(;o;){if(o.isDeactivated)return;o=o.parent}return e()});if(io(n,i,t),t){let o=t.parent;for(;o&&o.parent;)pi(o.parent.vnode)&&Ld(i,n,t,o),o=o.parent}}function Ld(e,n,t,i){const o=io(n,e,i,!0);oo(()=>{Xo(i[n],o)},t)}function io(e,n,t=Ge,i=!1){if(t){const o=t[e]||(t[e]=[]),a=n.__weh||(n.__weh=(...r)=>{Dn();const s=gi(t),l=gn(n,t,e,r);return s(),zn(),l});return i?o.unshift(a):o.push(a),a}}const Mn=e=>(n,t=Ge)=>{(!Tt||e==="sp")&&io(e,(...i)=>n(...i),t)},kd=Mn("bm"),nn=Mn("m"),Ed=Mn("bu"),Sd=Mn("u"),la=Mn("bum"),oo=Mn("um"),Id=Mn("sp"),Cd=Mn("rtg"),xd=Mn("rtc");function Td(e,n=Ge){io("ec",e,n)}const Vd="components";function Ks(e,n){return Rd(Vd,e,!0,n)||e}const Ad=Symbol.for("v-ndc");function Rd(e,n,t=!0,i=!1){const o=We||Ge;if(o){const a=o.type;{const s=vu(a,!1);if(s&&(s===n||s===en(n)||s===ci(en(n))))return a}const r=Ba(o[e]||a[e],n)||Ba(o.appContext[e],n);return!r&&i?a:r}}function Ba(e,n){return e&&(e[n]||e[en(n)]||e[ci(en(n))])}function Yn(e,n,t,i){let o;const a=t,r=ae(e);if(r||Ve(e)){const s=r&&st(e);let l=!1,c=!1;s&&(l=!dn(e),c=Zn(e),e=Xi(e)),o=new Array(e.length);for(let d=0,u=e.length;d<u;d++)o[d]=n(l?c?Mi(Fe(e[d])):Fe(e[d]):e[d],d,void 0,a)}else if(typeof e=="number"){o=new Array(e);for(let s=0;s<e;s++)o[s]=n(s+1,s,void 0,a)}else if(Ee(e))if(e[Symbol.iterator])o=Array.from(e,(s,l)=>n(s,l,void 0,a));else{const s=Object.keys(e);o=new Array(s.length);for(let l=0,c=s.length;l<c;l++){const d=s[l];o[l]=n(e[d],d,l,a)}}else o=[];return o}function Od(e,n){for(let t=0;t<n.length;t++){const i=n[t];if(ae(i))for(let o=0;o<i.length;o++)e[i[o].name]=i[o].fn;else i&&(e[i.name]=i.key?(...o)=>{const a=i.fn(...o);return a&&(a.key=i.key),a}:i.fn)}return e}function Se(e,n,t={},i,o){if(We.ce||We.parent&&lt(We.parent)&&We.parent.ce)return n!=="default"&&(t.name=n),N(),Ce(be,null,[le("slot",t,i&&i())],64);let a=e[n];a&&a._c&&(a._d=!1),N();const r=a&&Zs(a(t)),s=t.key||r&&r.key,l=Ce(be,{key:(s&&!Fn(s)?s:`_${n}`)+(!r&&i?"_fb":"")},r||(i?i():[]),r&&e._===1?64:-2);return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),a&&a._c&&(a._d=!0),l}function Zs(e){return e.some(n=>ti(n)?!(n.type===Me||n.type===be&&!Zs(n.children)):!0)?e:null}const Go=e=>e?yl(e)?ro(e):Go(e.parent):null,Bt=ze(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Go(e.parent),$root:e=>Go(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Js(e),$forceUpdate:e=>e.f||(e.f=()=>{ra(e.update)}),$nextTick:e=>e.n||(e.n=hi.bind(e.proxy)),$watch:e=>eu.bind(e)}),ko=(e,n)=>e!==we&&!e.__isScriptSetup&&me(e,n),Pd={get({_:e},n){if(n==="__v_skip")return!0;const{ctx:t,setupState:i,data:o,props:a,accessCache:r,type:s,appContext:l}=e;let c;if(n[0]!=="$"){const g=r[n];if(g!==void 0)switch(g){case 1:return i[n];case 2:return o[n];case 4:return t[n];case 3:return a[n]}else{if(ko(i,n))return r[n]=1,i[n];if(o!==we&&me(o,n))return r[n]=2,o[n];if((c=e.propsOptions[0])&&me(c,n))return r[n]=3,a[n];if(t!==we&&me(t,n))return r[n]=4,t[n];Wo&&(r[n]=0)}}const d=Bt[n];let u,p;if(d)return n==="$attrs"&&qe(e.attrs,"get",""),d(e);if((u=s.__cssModules)&&(u=u[n]))return u;if(t!==we&&me(t,n))return r[n]=4,t[n];if(p=l.config.globalProperties,me(p,n))return p[n]},set({_:e},n,t){const{data:i,setupState:o,ctx:a}=e;return ko(o,n)?(o[n]=t,!0):i!==we&&me(i,n)?(i[n]=t,!0):me(e.props,n)||n[0]==="$"&&n.slice(1)in e?!1:(a[n]=t,!0)},has({_:{data:e,setupState:n,accessCache:t,ctx:i,appContext:o,propsOptions:a,type:r}},s){let l,c;return!!(t[s]||e!==we&&s[0]!=="$"&&me(e,s)||ko(n,s)||(l=a[0])&&me(l,s)||me(i,s)||me(Bt,s)||me(o.config.globalProperties,s)||(c=r.__cssModules)&&c[s])},defineProperty(e,n,t){return t.get!=null?e._.accessCache[n]=0:me(t,"value")&&this.set(e,n,t.value,null),Reflect.defineProperty(e,n,t)}};function $a(e){return ae(e)?e.reduce((n,t)=>(n[t]=null,n),{}):e}let Wo=!0;function Dd(e){const n=Js(e),t=e.proxy,i=e.ctx;Wo=!1,n.beforeCreate&&qa(n.beforeCreate,e,"bc");const{data:o,computed:a,methods:r,watch:s,provide:l,inject:c,created:d,beforeMount:u,mounted:p,beforeUpdate:g,updated:y,activated:b,deactivated:k,beforeDestroy:I,beforeUnmount:S,destroyed:m,unmounted:w,render:M,renderTracked:Q,renderTriggered:D,errorCaptured:E,serverPrefetch:V,expose:P,inheritAttrs:H,components:L,directives:z,filters:j}=n;if(c&&zd(c,i,null),r)for(const ee in r){const B=r[ee];re(B)&&(i[ee]=B.bind(t))}if(o){const ee=o.call(t,t);Ee(ee)&&(e.data=ut(ee))}if(Wo=!0,a)for(const ee in a){const B=a[ee],de=re(B)?B.bind(t,t):re(B.get)?B.get.bind(t,t):_n,Ae=!re(B)&&re(B.set)?B.set.bind(t):_n,je=O({get:de,set:Ae});Object.defineProperty(i,ee,{enumerable:!0,configurable:!0,get:()=>je.value,set:He=>je.value=He})}if(s)for(const ee in s)Ys(s[ee],i,t,ee);if(l){const ee=re(l)?l.call(t):l;Reflect.ownKeys(ee).forEach(B=>{Kn(B,ee[B])})}d&&qa(d,e,"c");function T(ee,B){ae(B)?B.forEach(de=>ee(de.bind(t))):B&&ee(B.bind(t))}if(T(kd,u),T(nn,p),T(Ed,g),T(Sd,y),T(bd,b),T(_d,k),T(Td,E),T(xd,Q),T(Cd,D),T(la,S),T(oo,w),T(Id,V),ae(P))if(P.length){const ee=e.exposed||(e.exposed={});P.forEach(B=>{Object.defineProperty(ee,B,{get:()=>t[B],set:de=>t[B]=de,enumerable:!0})})}else e.exposed||(e.exposed={});M&&e.render===_n&&(e.render=M),H!=null&&(e.inheritAttrs=H),L&&(e.components=L),z&&(e.directives=z),V&&sa(e)}function zd(e,n,t=_n){ae(e)&&(e=Uo(e));for(const i in e){const o=e[i];let a;Ee(o)?"default"in o?a=Ue(o.from||i,o.default,!0):a=Ue(o.from||i):a=Ue(o),Oe(a)?Object.defineProperty(n,i,{enumerable:!0,configurable:!0,get:()=>a.value,set:r=>a.value=r}):n[i]=a}}function qa(e,n,t){gn(ae(e)?e.map(i=>i.bind(n.proxy)):e.bind(n.proxy),n,t)}function Ys(e,n,t,i){let o=i.includes(".")?ul(t,i):()=>t[i];if(Ve(e)){const a=n[e];re(a)&&Ke(o,a)}else if(re(e))Ke(o,e.bind(t));else if(Ee(e))if(ae(e))e.forEach(a=>Ys(a,n,t,i));else{const a=re(e.handler)?e.handler.bind(t):n[e.handler];re(a)&&Ke(o,a,e)}}function Js(e){const n=e.type,{mixins:t,extends:i}=n,{mixins:o,optionsCache:a,config:{optionMergeStrategies:r}}=e.appContext,s=a.get(n);let l;return s?l=s:!o.length&&!t&&!i?l=n:(l={},o.length&&o.forEach(c=>Bi(l,c,r,!0)),Bi(l,n,r)),Ee(n)&&a.set(n,l),l}function Bi(e,n,t,i=!1){const{mixins:o,extends:a}=n;a&&Bi(e,a,t,!0),o&&o.forEach(r=>Bi(e,r,t,!0));for(const r in n)if(!(i&&r==="expose")){const s=jd[r]||t&&t[r];e[r]=s?s(e[r],n[r]):n[r]}return e}const jd={data:Ka,props:Za,emits:Za,methods:Wt,computed:Wt,beforeCreate:Ze,created:Ze,beforeMount:Ze,mounted:Ze,beforeUpdate:Ze,updated:Ze,beforeDestroy:Ze,beforeUnmount:Ze,destroyed:Ze,unmounted:Ze,activated:Ze,deactivated:Ze,errorCaptured:Ze,serverPrefetch:Ze,components:Wt,directives:Wt,watch:Md,provide:Ka,inject:Fd};function Ka(e,n){return n?e?function(){return ze(re(e)?e.call(this,this):e,re(n)?n.call(this,this):n)}:n:e}function Fd(e,n){return Wt(Uo(e),Uo(n))}function Uo(e){if(ae(e)){const n={};for(let t=0;t<e.length;t++)n[e[t]]=e[t];return n}return e}function Ze(e,n){return e?[...new Set([].concat(e,n))]:n}function Wt(e,n){return e?ze(Object.create(null),e,n):n}function Za(e,n){return e?ae(e)&&ae(n)?[...new Set([...e,...n])]:ze(Object.create(null),$a(e),$a(n??{})):n}function Md(e,n){if(!e)return n;if(!n)return e;const t=ze(Object.create(null),e);for(const i in n)t[i]=Ze(e[i],n[i]);return t}function Qs(){return{app:null,config:{isNativeTag:as,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Gd=0;function Wd(e,n){return function(i,o=null){re(i)||(i=ze({},i)),o!=null&&!Ee(o)&&(o=null);const a=Qs(),r=new WeakSet,s=[];let l=!1;const c=a.app={_uid:Gd++,_component:i,_props:o,_container:null,_context:a,_instance:null,version:wu,get config(){return a.config},set config(d){},use(d,...u){return r.has(d)||(d&&re(d.install)?(r.add(d),d.install(c,...u)):re(d)&&(r.add(d),d(c,...u))),c},mixin(d){return a.mixins.includes(d)||a.mixins.push(d),c},component(d,u){return u?(a.components[d]=u,c):a.components[d]},directive(d,u){return u?(a.directives[d]=u,c):a.directives[d]},mount(d,u,p){if(!l){const g=c._ceVNode||le(i,o);return g.appContext=a,p===!0?p="svg":p===!1&&(p=void 0),u&&n?n(g,d):e(g,d,p),l=!0,c._container=d,d.__vue_app__=c,ro(g.component)}},onUnmount(d){s.push(d)},unmount(){l&&(gn(s,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(d,u){return a.provides[d]=u,c},runWithContext(d){const u=ct;ct=c;try{return d()}finally{ct=u}}};return c}}let ct=null;function Kn(e,n){if(Ge){let t=Ge.provides;const i=Ge.parent&&Ge.parent.provides;i===t&&(t=Ge.provides=Object.create(i)),t[e]=n}}function Ue(e,n,t=!1){const i=Gn();if(i||ct){let o=ct?ct._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return t&&re(n)?n.call(i&&i.proxy):n}}function Xs(){return!!(Gn()||ct)}const el={},nl=()=>Object.create(el),tl=e=>Object.getPrototypeOf(e)===el;function Ud(e,n,t,i=!1){const o={},a=nl();e.propsDefaults=Object.create(null),il(e,n,o,a);for(const r in e.propsOptions[0])r in o||(o[r]=void 0);t?e.props=i?o:As(o):e.type.props?e.props=o:e.props=a,e.attrs=a}function Nd(e,n,t,i){const{props:o,attrs:a,vnode:{patchFlag:r}}=e,s=pe(o),[l]=e.propsOptions;let c=!1;if((i||r>0)&&!(r&16)){if(r&8){const d=e.vnode.dynamicProps;for(let u=0;u<d.length;u++){let p=d[u];if(ao(e.emitsOptions,p))continue;const g=n[p];if(l)if(me(a,p))g!==a[p]&&(a[p]=g,c=!0);else{const y=en(p);o[y]=No(l,s,y,g,e,!1)}else g!==a[p]&&(a[p]=g,c=!0)}}}else{il(e,n,o,a)&&(c=!0);let d;for(const u in s)(!n||!me(n,u)&&((d=Qn(u))===u||!me(n,d)))&&(l?t&&(t[u]!==void 0||t[d]!==void 0)&&(o[u]=No(l,s,u,void 0,e,!0)):delete o[u]);if(a!==s)for(const u in a)(!n||!me(n,u))&&(delete a[u],c=!0)}c&&An(e.attrs,"set","")}function il(e,n,t,i){const[o,a]=e.propsOptions;let r=!1,s;if(n)for(let l in n){if(kt(l))continue;const c=n[l];let d;o&&me(o,d=en(l))?!a||!a.includes(d)?t[d]=c:(s||(s={}))[d]=c:ao(e.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,r=!0)}if(a){const l=pe(t),c=s||we;for(let d=0;d<a.length;d++){const u=a[d];t[u]=No(o,l,u,c[u],e,!me(c,u))}}return r}function No(e,n,t,i,o,a){const r=e[t];if(r!=null){const s=me(r,"default");if(s&&i===void 0){const l=r.default;if(r.type!==Function&&!r.skipFactory&&re(l)){const{propsDefaults:c}=o;if(t in c)i=c[t];else{const d=gi(o);i=c[t]=l.call(null,n),d()}}else i=l;o.ce&&o.ce._setProp(t,i)}r[0]&&(a&&!s?i=!1:r[1]&&(i===""||i===Qn(t))&&(i=!0))}return i}const Hd=new WeakMap;function ol(e,n,t=!1){const i=t?Hd:n.propsCache,o=i.get(e);if(o)return o;const a=e.props,r={},s=[];let l=!1;if(!re(e)){const d=u=>{l=!0;const[p,g]=ol(u,n,!0);ze(r,p),g&&s.push(...g)};!t&&n.mixins.length&&n.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}if(!a&&!l)return Ee(e)&&i.set(e,_t),_t;if(ae(a))for(let d=0;d<a.length;d++){const u=en(a[d]);Ya(u)&&(r[u]=we)}else if(a)for(const d in a){const u=en(d);if(Ya(u)){const p=a[d],g=r[u]=ae(p)||re(p)?{type:p}:ze({},p),y=g.type;let b=!1,k=!0;if(ae(y))for(let I=0;I<y.length;++I){const S=y[I],m=re(S)&&S.name;if(m==="Boolean"){b=!0;break}else m==="String"&&(k=!1)}else b=re(y)&&y.name==="Boolean";g[0]=b,g[1]=k,(b||me(g,"default"))&&s.push(u)}}const c=[r,s];return Ee(e)&&i.set(e,c),c}function Ya(e){return e[0]!=="$"&&!kt(e)}const ca=e=>e==="_"||e==="_ctx"||e==="$stable",da=e=>ae(e)?e.map(cn):[cn(e)],Bd=(e,n,t)=>{if(n._n)return n;const i=xe((...o)=>da(n(...o)),t);return i._c=!1,i},al=(e,n,t)=>{const i=e._ctx;for(const o in e){if(ca(o))continue;const a=e[o];if(re(a))n[o]=Bd(o,a,i);else if(a!=null){const r=da(a);n[o]=()=>r}}},rl=(e,n)=>{const t=da(n);e.slots.default=()=>t},sl=(e,n,t)=>{for(const i in n)(t||!ca(i))&&(e[i]=n[i])},$d=(e,n,t)=>{const i=e.slots=nl();if(e.vnode.shapeFlag&32){const o=n._;o?(sl(i,n,t),t&&ds(i,"_",o,!0)):al(n,i)}else n&&rl(e,n)},qd=(e,n,t)=>{const{vnode:i,slots:o}=e;let a=!0,r=we;if(i.shapeFlag&32){const s=n._;s?t&&s===1?a=!1:sl(o,n,t):(a=!n.$stable,al(n,o)),r=n}else n&&(rl(e,n),r={default:1});if(a)for(const s in o)!ca(s)&&r[s]==null&&delete o[s]},an=ml;function Kd(e){return Zd(e,fd)}function Zd(e,n){const t=Ji();t.__VUE__=!0;const{insert:i,remove:o,patchProp:a,createElement:r,createText:s,createComment:l,setText:c,setElementText:d,parentNode:u,nextSibling:p,setScopeId:g=_n,insertStaticContent:y}=e,b=(h,f,_,R=null,C=null,A=null,q=void 0,W=null,G=!!f.dynamicChildren)=>{if(h===f)return;h&&!at(h,f)&&(R=x(h),He(h,C,A,!0),h=null),f.patchFlag===-2&&(G=!1,f.dynamicChildren=null);const{type:F,ref:oe,shapeFlag:Y}=f;switch(F){case dt:k(h,f,_,R);break;case Me:I(h,f,_,R);break;case $t:h==null&&S(f,_,R,q);break;case be:L(h,f,_,R,C,A,q,W,G);break;default:Y&1?M(h,f,_,R,C,A,q,W,G):Y&6?z(h,f,_,R,C,A,q,W,G):(Y&64||Y&128)&&F.process(h,f,_,R,C,A,q,W,G,X)}oe!=null&&C?St(oe,h&&h.ref,A,f||h,!f):oe==null&&h&&h.ref!=null&&St(h.ref,null,A,h,!0)},k=(h,f,_,R)=>{if(h==null)i(f.el=s(f.children),_,R);else{const C=f.el=h.el;f.children!==h.children&&c(C,f.children)}},I=(h,f,_,R)=>{h==null?i(f.el=l(f.children||""),_,R):f.el=h.el},S=(h,f,_,R)=>{[h.el,h.anchor]=y(h.children,f,_,R,h.el,h.anchor)},m=({el:h,anchor:f},_,R)=>{let C;for(;h&&h!==f;)C=p(h),i(h,_,R),h=C;i(f,_,R)},w=({el:h,anchor:f})=>{let _;for(;h&&h!==f;)_=p(h),o(h),h=_;o(f)},M=(h,f,_,R,C,A,q,W,G)=>{f.type==="svg"?q="svg":f.type==="math"&&(q="mathml"),h==null?Q(f,_,R,C,A,q,W,G):V(h,f,C,A,q,W,G)},Q=(h,f,_,R,C,A,q,W)=>{let G,F;const{props:oe,shapeFlag:Y,transition:ne,dirs:se}=h;if(G=h.el=r(h.type,A,oe&&oe.is,oe),Y&8?d(G,h.children):Y&16&&E(h.children,G,null,R,C,Eo(h,A),q,W),se&&bn(h,null,R,"created"),D(G,h,h.scopeId,q,R),oe){for(const Le in oe)Le!=="value"&&!kt(Le)&&a(G,Le,null,oe[Le],A,R);"value"in oe&&a(G,"value",null,oe.value,A),(F=oe.onVnodeBeforeMount)&&ln(F,R,h)}se&&bn(h,null,R,"beforeMount");const he=ll(C,ne);he&&ne.beforeEnter(G),i(G,f,_),((F=oe&&oe.onVnodeMounted)||he||se)&&an(()=>{F&&ln(F,R,h),he&&ne.enter(G),se&&bn(h,null,R,"mounted")},C)},D=(h,f,_,R,C)=>{if(_&&g(h,_),R)for(let A=0;A<R.length;A++)g(h,R[A]);if(C){let A=C.subTree;if(f===A||gl(A.type)&&(A.ssContent===f||A.ssFallback===f)){const q=C.vnode;D(h,q,q.scopeId,q.slotScopeIds,C.parent)}}},E=(h,f,_,R,C,A,q,W,G=0)=>{for(let F=G;F<h.length;F++){const oe=h[F]=W?Bn(h[F]):cn(h[F]);b(null,oe,f,_,R,C,A,q,W)}},V=(h,f,_,R,C,A,q)=>{const W=f.el=h.el;let{patchFlag:G,dynamicChildren:F,dirs:oe}=f;G|=h.patchFlag&16;const Y=h.props||we,ne=f.props||we;let se;if(_&&Xn(_,!1),(se=ne.onVnodeBeforeUpdate)&&ln(se,_,f,h),oe&&bn(f,h,_,"beforeUpdate"),_&&Xn(_,!0),(Y.innerHTML&&ne.innerHTML==null||Y.textContent&&ne.textContent==null)&&d(W,""),F?P(h.dynamicChildren,F,W,_,R,Eo(f,C),A):q||B(h,f,W,null,_,R,Eo(f,C),A,!1),G>0){if(G&16)H(W,Y,ne,_,C);else if(G&2&&Y.class!==ne.class&&a(W,"class",null,ne.class,C),G&4&&a(W,"style",Y.style,ne.style,C),G&8){const he=f.dynamicProps;for(let Le=0;Le<he.length;Le++){const fe=he[Le],Xe=Y[fe],Be=ne[fe];(Be!==Xe||fe==="value")&&a(W,fe,Xe,Be,C,_)}}G&1&&h.children!==f.children&&d(W,f.children)}else!q&&F==null&&H(W,Y,ne,_,C);((se=ne.onVnodeUpdated)||oe)&&an(()=>{se&&ln(se,_,f,h),oe&&bn(f,h,_,"updated")},R)},P=(h,f,_,R,C,A,q)=>{for(let W=0;W<f.length;W++){const G=h[W],F=f[W],oe=G.el&&(G.type===be||!at(G,F)||G.shapeFlag&198)?u(G.el):_;b(G,F,oe,null,R,C,A,q,!0)}},H=(h,f,_,R,C)=>{if(f!==_){if(f!==we)for(const A in f)!kt(A)&&!(A in _)&&a(h,A,f[A],null,C,R);for(const A in _){if(kt(A))continue;const q=_[A],W=f[A];q!==W&&A!=="value"&&a(h,A,W,q,C,R)}"value"in _&&a(h,"value",f.value,_.value,C)}},L=(h,f,_,R,C,A,q,W,G)=>{const F=f.el=h?h.el:s(""),oe=f.anchor=h?h.anchor:s("");let{patchFlag:Y,dynamicChildren:ne,slotScopeIds:se}=f;se&&(W=W?W.concat(se):se),h==null?(i(F,_,R),i(oe,_,R),E(f.children||[],_,oe,C,A,q,W,G)):Y>0&&Y&64&&ne&&h.dynamicChildren?(P(h.dynamicChildren,ne,_,C,A,q,W),(f.key!=null||C&&f===C.subTree)&&cl(h,f,!0)):B(h,f,_,oe,C,A,q,W,G)},z=(h,f,_,R,C,A,q,W,G)=>{f.slotScopeIds=W,h==null?f.shapeFlag&512?C.ctx.activate(f,_,R,q,G):j(f,_,R,C,A,q,G):U(h,f,G)},j=(h,f,_,R,C,A,q)=>{const W=h.component=hu(h,R,C);if(pi(h)&&(W.ctx.renderer=X),pu(W,!1,q),W.asyncDep){if(C&&C.registerDep(W,T,q),!h.el){const G=W.subTree=le(Me);I(null,G,f,_),h.placeholder=G.el}}else T(W,h,f,_,C,A,q)},U=(h,f,_)=>{const R=f.component=h.component;if(au(h,f,_))if(R.asyncDep&&!R.asyncResolved){ee(R,f,_);return}else R.next=f,R.update();else f.el=h.el,R.vnode=f},T=(h,f,_,R,C,A,q)=>{const W=()=>{if(h.isMounted){let{next:Y,bu:ne,u:se,parent:he,vnode:Le}=h;{const tn=dl(h);if(tn){Y&&(Y.el=Le.el,ee(h,Y,q)),tn.asyncDep.then(()=>{h.isUnmounted||W()});return}}let fe=Y,Xe;Xn(h,!1),Y?(Y.el=Le.el,ee(h,Y,q)):Y=Le,ne&&mo(ne),(Xe=Y.props&&Y.props.onVnodeBeforeUpdate)&&ln(Xe,he,Y,Le),Xn(h,!0);const Be=So(h),hn=h.subTree;h.subTree=Be,b(hn,Be,u(hn.el),x(hn),h,C,A),Y.el=Be.el,fe===null&&pl(h,Be.el),se&&an(se,C),(Xe=Y.props&&Y.props.onVnodeUpdated)&&an(()=>ln(Xe,he,Y,Le),C)}else{let Y;const{el:ne,props:se}=f,{bm:he,m:Le,parent:fe,root:Xe,type:Be}=h,hn=lt(f);if(Xn(h,!1),he&&mo(he),!hn&&(Y=se&&se.onVnodeBeforeMount)&&ln(Y,fe,f),Xn(h,!0),ne&&ye){const tn=()=>{h.subTree=So(h),ye(ne,h.subTree,h,C,null)};hn&&Be.__asyncHydrate?Be.__asyncHydrate(ne,h,tn):tn()}else{Xe.ce&&Xe.ce._def.shadowRoot!==!1&&Xe.ce._injectChildStyle(Be);const tn=h.subTree=So(h);b(null,tn,_,R,h,C,A),f.el=tn.el}if(Le&&an(Le,C),!hn&&(Y=se&&se.onVnodeMounted)){const tn=f;an(()=>ln(Y,fe,tn),C)}(f.shapeFlag&256||fe&&lt(fe.vnode)&&fe.vnode.shapeFlag&256)&&h.a&&an(h.a,C),h.isMounted=!0,f=_=R=null}};h.scope.on();const G=h.effect=new ms(W);h.scope.off();const F=h.update=G.run.bind(G),oe=h.job=G.runIfDirty.bind(G);oe.i=h,oe.id=h.uid,G.scheduler=()=>ra(oe),Xn(h,!0),F()},ee=(h,f,_)=>{f.component=h;const R=h.vnode.props;h.vnode=f,h.next=null,Nd(h,f.props,R,_),qd(h,f.children,_),Dn(),Ga(h),zn()},B=(h,f,_,R,C,A,q,W,G=!1)=>{const F=h&&h.children,oe=h?h.shapeFlag:0,Y=f.children,{patchFlag:ne,shapeFlag:se}=f;if(ne>0){if(ne&128){Ae(F,Y,_,R,C,A,q,W,G);return}else if(ne&256){de(F,Y,_,R,C,A,q,W,G);return}}se&8?(oe&16&&Qe(F,C,A),Y!==F&&d(_,Y)):oe&16?se&16?Ae(F,Y,_,R,C,A,q,W,G):Qe(F,C,A,!0):(oe&8&&d(_,""),se&16&&E(Y,_,R,C,A,q,W,G))},de=(h,f,_,R,C,A,q,W,G)=>{h=h||_t,f=f||_t;const F=h.length,oe=f.length,Y=Math.min(F,oe);let ne;for(ne=0;ne<Y;ne++){const se=f[ne]=G?Bn(f[ne]):cn(f[ne]);b(h[ne],se,_,null,C,A,q,W,G)}F>oe?Qe(h,C,A,!0,!1,Y):E(f,_,R,C,A,q,W,G,Y)},Ae=(h,f,_,R,C,A,q,W,G)=>{let F=0;const oe=f.length;let Y=h.length-1,ne=oe-1;for(;F<=Y&&F<=ne;){const se=h[F],he=f[F]=G?Bn(f[F]):cn(f[F]);if(at(se,he))b(se,he,_,null,C,A,q,W,G);else break;F++}for(;F<=Y&&F<=ne;){const se=h[Y],he=f[ne]=G?Bn(f[ne]):cn(f[ne]);if(at(se,he))b(se,he,_,null,C,A,q,W,G);else break;Y--,ne--}if(F>Y){if(F<=ne){const se=ne+1,he=se<oe?f[se].el:R;for(;F<=ne;)b(null,f[F]=G?Bn(f[F]):cn(f[F]),_,he,C,A,q,W,G),F++}}else if(F>ne)for(;F<=Y;)He(h[F],C,A,!0),F++;else{const se=F,he=F,Le=new Map;for(F=he;F<=ne;F++){const on=f[F]=G?Bn(f[F]):cn(f[F]);on.key!=null&&Le.set(on.key,F)}let fe,Xe=0;const Be=ne-he+1;let hn=!1,tn=0;const Dt=new Array(Be);for(F=0;F<Be;F++)Dt[F]=0;for(F=se;F<=Y;F++){const on=h[F];if(Xe>=Be){He(on,C,A,!0);continue}let yn;if(on.key!=null)yn=Le.get(on.key);else for(fe=he;fe<=ne;fe++)if(Dt[fe-he]===0&&at(on,f[fe])){yn=fe;break}yn===void 0?He(on,C,A,!0):(Dt[yn-he]=F+1,yn>=tn?tn=yn:hn=!0,b(on,f[yn],_,null,C,A,q,W,G),Xe++)}const Pa=hn?Yd(Dt):_t;for(fe=Pa.length-1,F=Be-1;F>=0;F--){const on=he+F,yn=f[on],Da=f[on+1],za=on+1<oe?Da.el||Da.placeholder:R;Dt[F]===0?b(null,yn,_,za,C,A,q,W,G):hn&&(fe<0||F!==Pa[fe]?je(yn,_,za,2):fe--)}}},je=(h,f,_,R,C=null)=>{const{el:A,type:q,transition:W,children:G,shapeFlag:F}=h;if(F&6){je(h.component.subTree,f,_,R);return}if(F&128){h.suspense.move(f,_,R);return}if(F&64){q.move(h,f,_,X);return}if(q===be){i(A,f,_);for(let Y=0;Y<G.length;Y++)je(G[Y],f,_,R);i(h.anchor,f,_);return}if(q===$t){m(h,f,_);return}if(R!==2&&F&1&&W)if(R===0)W.beforeEnter(A),i(A,f,_),an(()=>W.enter(A),C);else{const{leave:Y,delayLeave:ne,afterLeave:se}=W,he=()=>{h.ctx.isUnmounted?o(A):i(A,f,_)},Le=()=>{A._isLeaving&&A[Vn](!0),Y(A,()=>{he(),se&&se()})};ne?ne(A,he,Le):Le()}else i(A,f,_)},He=(h,f,_,R=!1,C=!1)=>{const{type:A,props:q,ref:W,children:G,dynamicChildren:F,shapeFlag:oe,patchFlag:Y,dirs:ne,cacheIndex:se}=h;if(Y===-2&&(C=!1),W!=null&&(Dn(),St(W,null,_,h,!0),zn()),se!=null&&(f.renderCache[se]=void 0),oe&256){f.ctx.deactivate(h);return}const he=oe&1&&ne,Le=!lt(h);let fe;if(Le&&(fe=q&&q.onVnodeBeforeUnmount)&&ln(fe,f,h),oe&6)vn(h.component,_,R);else{if(oe&128){h.suspense.unmount(_,R);return}he&&bn(h,null,f,"beforeUnmount"),oe&64?h.type.remove(h,f,_,X,R):F&&!F.hasOnce&&(A!==be||Y>0&&Y&64)?Qe(F,f,_,!1,!0):(A===be&&Y&384||!C&&oe&16)&&Qe(G,f,_),R&&Wn(h)}(Le&&(fe=q&&q.onVnodeUnmounted)||he)&&an(()=>{fe&&ln(fe,f,h),he&&bn(h,null,f,"unmounted")},_)},Wn=h=>{const{type:f,el:_,anchor:R,transition:C}=h;if(f===be){Un(_,R);return}if(f===$t){w(h);return}const A=()=>{o(_),C&&!C.persisted&&C.afterLeave&&C.afterLeave()};if(h.shapeFlag&1&&C&&!C.persisted){const{leave:q,delayLeave:W}=C,G=()=>q(_,A);W?W(h.el,A,G):G()}else A()},Un=(h,f)=>{let _;for(;h!==f;)_=p(h),o(h),h=_;o(f)},vn=(h,f,_)=>{const{bum:R,scope:C,job:A,subTree:q,um:W,m:G,a:F}=h;Ja(G),Ja(F),R&&mo(R),C.stop(),A&&(A.flags|=8,He(q,h,f,_)),W&&an(W,f),an(()=>{h.isUnmounted=!0},f)},Qe=(h,f,_,R=!1,C=!1,A=0)=>{for(let q=A;q<h.length;q++)He(h[q],f,_,R,C)},x=h=>{if(h.shapeFlag&6)return x(h.component.subTree);if(h.shapeFlag&128)return h.suspense.next();const f=p(h.anchor||h.el),_=f&&f[dd];return _?p(_):f};let Z=!1;const $=(h,f,_)=>{h==null?f._vnode&&He(f._vnode,null,null,!0):b(f._vnode||null,h,f,null,null,null,_),f._vnode=h,Z||(Z=!0,Ga(),Ui(),Z=!1)},X={p:b,um:He,m:je,r:Wn,mt:j,mc:E,pc:B,pbc:P,n:x,o:e};let ue,ye;return n&&([ue,ye]=n(X)),{render:$,hydrate:ue,createApp:Wd($,ue)}}function Eo({type:e,props:n},t){return t==="svg"&&e==="foreignObject"||t==="mathml"&&e==="annotation-xml"&&n&&n.encoding&&n.encoding.includes("html")?void 0:t}function Xn({effect:e,job:n},t){t?(e.flags|=32,n.flags|=4):(e.flags&=-33,n.flags&=-5)}function ll(e,n){return(!e||e&&!e.pendingBranch)&&n&&!n.persisted}function cl(e,n,t=!1){const i=e.children,o=n.children;if(ae(i)&&ae(o))for(let a=0;a<i.length;a++){const r=i[a];let s=o[a];s.shapeFlag&1&&!s.dynamicChildren&&((s.patchFlag<=0||s.patchFlag===32)&&(s=o[a]=Bn(o[a]),s.el=r.el),!t&&s.patchFlag!==-2&&cl(r,s)),s.type===dt&&s.patchFlag!==-1&&(s.el=r.el),s.type===Me&&!s.el&&(s.el=r.el)}}function Yd(e){const n=e.slice(),t=[0];let i,o,a,r,s;const l=e.length;for(i=0;i<l;i++){const c=e[i];if(c!==0){if(o=t[t.length-1],e[o]<c){n[i]=o,t.push(i);continue}for(a=0,r=t.length-1;a<r;)s=a+r>>1,e[t[s]]<c?a=s+1:r=s;c<e[t[a]]&&(a>0&&(n[i]=t[a-1]),t[a]=i)}}for(a=t.length,r=t[a-1];a-- >0;)t[a]=r,r=n[r];return t}function dl(e){const n=e.subTree.component;if(n)return n.asyncDep&&!n.asyncResolved?n:dl(n)}function Ja(e){if(e)for(let n=0;n<e.length;n++)e[n].flags|=8}const Jd=Symbol.for("v-scx"),Qd=()=>Ue(Jd);function Xd(e,n){return ua(e,null,n)}function Ke(e,n,t){return ua(e,n,t)}function ua(e,n,t=we){const{immediate:i,deep:o,flush:a,once:r}=t,s=ze({},t),l=n&&i||!n&&a!=="post";let c;if(Tt){if(a==="sync"){const g=Qd();c=g.__watcherHandles||(g.__watcherHandles=[])}else if(!l){const g=()=>{};return g.stop=_n,g.resume=_n,g.pause=_n,g}}const d=Ge;s.call=(g,y,b)=>gn(g,d,y,b);let u=!1;a==="post"?s.scheduler=g=>{an(g,d&&d.suspense)}:a!=="sync"&&(u=!0,s.scheduler=(g,y)=>{y?g():ra(g)}),s.augmentJob=g=>{n&&(g.flags|=4),u&&(g.flags|=2,d&&(g.id=d.uid,g.i=d))};const p=rd(e,n,s);return Tt&&(c?c.push(p):l&&p()),p}function eu(e,n,t){const i=this.proxy,o=Ve(e)?e.includes(".")?ul(i,e):()=>i[e]:e.bind(i,i);let a;re(n)?a=n:(a=n.handler,t=n);const r=gi(this),s=ua(o,a.bind(i),t);return r(),s}function ul(e,n){const t=n.split(".");return()=>{let i=e;for(let o=0;o<t.length&&i;o++)i=i[t[o]];return i}}const nu=(e,n)=>n==="modelValue"||n==="model-value"?e.modelModifiers:e[`${n}Modifiers`]||e[`${en(n)}Modifiers`]||e[`${Qn(n)}Modifiers`];function tu(e,n,...t){if(e.isUnmounted)return;const i=e.vnode.props||we;let o=t;const a=n.startsWith("update:"),r=a&&nu(i,n.slice(7));r&&(r.trim&&(o=t.map(d=>Ve(d)?d.trim():d)),r.number&&(o=t.map(_c)));let s,l=i[s=go(n)]||i[s=go(en(n))];!l&&a&&(l=i[s=go(Qn(n))]),l&&gn(l,e,6,o);const c=i[s+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,gn(c,e,6,o)}}function hl(e,n,t=!1){const i=n.emitsCache,o=i.get(e);if(o!==void 0)return o;const a=e.emits;let r={},s=!1;if(!re(e)){const l=c=>{const d=hl(c,n,!0);d&&(s=!0,ze(r,d))};!t&&n.mixins.length&&n.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!a&&!s?(Ee(e)&&i.set(e,null),null):(ae(a)?a.forEach(l=>r[l]=null):ze(r,a),Ee(e)&&i.set(e,r),r)}function ao(e,n){return!e||!li(n)?!1:(n=n.slice(2).replace(/Once$/,""),me(e,n[0].toLowerCase()+n.slice(1))||me(e,Qn(n))||me(e,n))}function So(e){const{type:n,vnode:t,proxy:i,withProxy:o,propsOptions:[a],slots:r,attrs:s,emit:l,render:c,renderCache:d,props:u,data:p,setupState:g,ctx:y,inheritAttrs:b}=e,k=Ni(e);let I,S;try{if(t.shapeFlag&4){const w=o||i,M=w;I=cn(c.call(M,w,d,u,g,p,y)),S=s}else{const w=n;I=cn(w.length>1?w(u,{attrs:s,slots:r,emit:l}):w(u,null)),S=n.props?s:iu(s)}}catch(w){qt.length=0,ui(w,e,1),I=le(Me)}let m=I;if(S&&b!==!1){const w=Object.keys(S),{shapeFlag:M}=m;w.length&&M&7&&(a&&w.some(Qo)&&(S=ou(S,a)),m=Jn(m,S,!1,!0))}return t.dirs&&(m=Jn(m,null,!1,!0),m.dirs=m.dirs?m.dirs.concat(t.dirs):t.dirs),t.transition&&ei(m,t.transition),I=m,Ni(k),I}const iu=e=>{let n;for(const t in e)(t==="class"||t==="style"||li(t))&&((n||(n={}))[t]=e[t]);return n},ou=(e,n)=>{const t={};for(const i in e)(!Qo(i)||!(i.slice(9)in n))&&(t[i]=e[i]);return t};function au(e,n,t){const{props:i,children:o,component:a}=e,{props:r,children:s,patchFlag:l}=n,c=a.emitsOptions;if(n.dirs||n.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Qa(i,r,c):!!r;if(l&8){const d=n.dynamicProps;for(let u=0;u<d.length;u++){const p=d[u];if(r[p]!==i[p]&&!ao(c,p))return!0}}}else return(o||s)&&(!s||!s.$stable)?!0:i===r?!1:i?r?Qa(i,r,c):!0:!!r;return!1}function Qa(e,n,t){const i=Object.keys(n);if(i.length!==Object.keys(e).length)return!0;for(let o=0;o<i.length;o++){const a=i[o];if(n[a]!==e[a]&&!ao(t,a))return!0}return!1}function pl({vnode:e,parent:n},t){for(;n;){const i=n.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.el=e.el),i===e)(e=n.vnode).el=t,n=n.parent;else break}}const gl=e=>e.__isSuspense;function ml(e,n){n&&n.pendingBranch?ae(e)?n.effects.push(...e):n.effects.push(e):cd(e)}const be=Symbol.for("v-fgt"),dt=Symbol.for("v-txt"),Me=Symbol.for("v-cmt"),$t=Symbol.for("v-stc"),qt=[];let rn=null;function N(e=!1){qt.push(rn=e?null:[])}function ru(){qt.pop(),rn=qt[qt.length-1]||null}let ni=1;function Xa(e,n=!1){ni+=e,e<0&&rn&&n&&(rn.hasOnce=!0)}function fl(e){return e.dynamicChildren=ni>0?rn||_t:null,ru(),ni>0&&rn&&rn.push(e),e}function te(e,n,t,i,o,a){return fl(ie(e,n,t,i,o,a,!0))}function Ce(e,n,t,i,o){return fl(le(e,n,t,i,o,!0))}function ti(e){return e?e.__v_isVNode===!0:!1}function at(e,n){return e.type===n.type&&e.key===n.key}const vl=({key:e})=>e??null,Oi=({ref:e,ref_key:n,ref_for:t})=>(typeof e=="number"&&(e=""+e),e!=null?Ve(e)||Oe(e)||re(e)?{i:We,r:e,k:n,f:!!t}:e:null);function ie(e,n=null,t=null,i=0,o=null,a=e===be?0:1,r=!1,s=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:n,key:n&&vl(n),ref:n&&Oi(n),scopeId:Gs,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:i,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:We};return s?(ha(l,t),a&128&&e.normalize(l)):t&&(l.shapeFlag|=Ve(t)?8:16),ni>0&&!r&&rn&&(l.patchFlag>0||a&6)&&l.patchFlag!==32&&rn.push(l),l}const le=su;function su(e,n=null,t=null,i=0,o=null,a=!1){if((!e||e===Ad)&&(e=Me),ti(e)){const s=Jn(e,n,!0);return t&&ha(s,t),ni>0&&!a&&rn&&(s.shapeFlag&6?rn[rn.indexOf(e)]=s:rn.push(s)),s.patchFlag=-2,s}if(yu(e)&&(e=e.__vccOpts),n){n=Pi(n);let{class:s,style:l}=n;s&&!Ve(s)&&(n.class=Je(s)),Ee(l)&&(oa(l)&&!ae(l)&&(l=ze({},l)),n.style=Ot(l))}const r=Ve(e)?1:gl(e)?128:Ws(e)?64:Ee(e)?4:re(e)?2:0;return ie(e,n,t,i,o,r,a,!0)}function Pi(e){return e?oa(e)||tl(e)?ze({},e):e:null}function Jn(e,n,t=!1,i=!1){const{props:o,ref:a,patchFlag:r,children:s,transition:l}=e,c=n?cu(o||{},n):o,d={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&vl(c),ref:n&&n.ref?t&&a?ae(a)?a.concat(Oi(n)):[a,Oi(n)]:Oi(n):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:n&&e.type!==be?r===-1?16:r|16:r,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Jn(e.ssContent),ssFallback:e.ssFallback&&Jn(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&i&&ei(d,l.clone(d)),d}function jn(e=" ",n=0){return le(dt,null,e,n)}function lu(e,n){const t=le($t,null,e);return t.staticCount=n,t}function Re(e="",n=!1){return n?(N(),Ce(Me,null,e)):le(Me,null,e)}function cn(e){return e==null||typeof e=="boolean"?le(Me):ae(e)?le(be,null,e.slice()):ti(e)?Bn(e):le(dt,null,String(e))}function Bn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Jn(e)}function ha(e,n){let t=0;const{shapeFlag:i}=e;if(n==null)n=null;else if(ae(n))t=16;else if(typeof n=="object")if(i&65){const o=n.default;o&&(o._c&&(o._d=!1),ha(e,o()),o._c&&(o._d=!0));return}else{t=32;const o=n._;!o&&!tl(n)?n._ctx=We:o===3&&We&&(We.slots._===1?n._=1:(n._=2,e.patchFlag|=1024))}else re(n)?(n={default:n,_ctx:We},t=32):(n=String(n),i&64?(t=16,n=[jn(n)]):t=8);e.children=n,e.shapeFlag|=t}function cu(...e){const n={};for(let t=0;t<e.length;t++){const i=e[t];for(const o in i)if(o==="class")n.class!==i.class&&(n.class=Je([n.class,i.class]));else if(o==="style")n.style=Ot([n.style,i.style]);else if(li(o)){const a=n[o],r=i[o];r&&a!==r&&!(ae(a)&&a.includes(r))&&(n[o]=a?[].concat(a,r):r)}else o!==""&&(n[o]=i[o])}return n}function ln(e,n,t,i=null){gn(e,n,7,[t,i])}const du=Qs();let uu=0;function hu(e,n,t){const i=e.type,o=(n?n.appContext:e.appContext)||du,a={uid:uu++,vnode:e,type:i,parent:n,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Tc(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(o.provides),ids:n?n.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:ol(i,o),emitsOptions:hl(i,o),emit:null,emitted:null,propsDefaults:we,inheritAttrs:i.inheritAttrs,ctx:we,data:we,props:we,attrs:we,slots:we,refs:we,setupState:we,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=n?n.root:a,a.emit=tu.bind(null,a),e.ce&&e.ce(a),a}let Ge=null;const Gn=()=>Ge||We;let $i,Ho;{const e=Ji(),n=(t,i)=>{let o;return(o=e[t])||(o=e[t]=[]),o.push(i),a=>{o.length>1?o.forEach(r=>r(a)):o[0](a)}};$i=n("__VUE_INSTANCE_SETTERS__",t=>Ge=t),Ho=n("__VUE_SSR_SETTERS__",t=>Tt=t)}const gi=e=>{const n=Ge;return $i(e),e.scope.on(),()=>{e.scope.off(),$i(n)}},er=()=>{Ge&&Ge.scope.off(),$i(null)};function yl(e){return e.vnode.shapeFlag&4}let Tt=!1;function pu(e,n=!1,t=!1){n&&Ho(n);const{props:i,children:o}=e.vnode,a=yl(e);Ud(e,i,a,n),$d(e,o,t||n);const r=a?gu(e,n):void 0;return n&&Ho(!1),r}function gu(e,n){const t=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Pd);const{setup:i}=t;if(i){Dn();const o=e.setupContext=i.length>1?fu(e):null,a=gi(e),r=di(i,e,0,[e.props,o]),s=ss(r);if(zn(),a(),(s||e.sp)&&!lt(e)&&sa(e),s){if(r.then(er,er),n)return r.then(l=>{nr(e,l)}).catch(l=>{ui(l,e,0)});e.asyncDep=r}else nr(e,r)}else wl(e)}function nr(e,n,t){re(n)?e.type.__ssrInlineRender?e.ssrRender=n:e.render=n:Ee(n)&&(e.setupState=Os(n)),wl(e)}function wl(e,n,t){const i=e.type;e.render||(e.render=i.render||_n);{const o=gi(e);Dn();try{Dd(e)}finally{zn(),o()}}}const mu={get(e,n){return qe(e,"get",""),e[n]}};function fu(e){const n=t=>{e.exposed=t||{}};return{attrs:new Proxy(e.attrs,mu),slots:e.slots,emit:e.emit,expose:n}}function ro(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Os(Jc(e.exposed)),{get(n,t){if(t in n)return n[t];if(t in Bt)return Bt[t](e)},has(n,t){return t in n||t in Bt}})):e.proxy}function vu(e,n=!0){return re(e)?e.displayName||e.name:e.name||n&&e.__name}function yu(e){return re(e)&&"__vccOpts"in e}const O=(e,n)=>od(e,n,Tt);function K(e,n,t){const i=arguments.length;return i===2?Ee(n)&&!ae(n)?ti(n)?le(e,null,[n]):le(e,n):le(e,null,n):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&ti(t)&&(t=[t]),le(e,n,t))}const wu="3.5.19";/**
* @vue/runtime-dom v3.5.19
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Bo;const tr=typeof window<"u"&&window.trustedTypes;if(tr)try{Bo=tr.createPolicy("vue",{createHTML:e=>e})}catch{}const bl=Bo?e=>Bo.createHTML(e):e=>e,bu="http://www.w3.org/2000/svg",_u="http://www.w3.org/1998/Math/MathML",Tn=typeof document<"u"?document:null,ir=Tn&&Tn.createElement("template"),Lu={insert:(e,n,t)=>{n.insertBefore(e,t||null)},remove:e=>{const n=e.parentNode;n&&n.removeChild(e)},createElement:(e,n,t,i)=>{const o=n==="svg"?Tn.createElementNS(bu,e):n==="mathml"?Tn.createElementNS(_u,e):t?Tn.createElement(e,{is:t}):Tn.createElement(e);return e==="select"&&i&&i.multiple!=null&&o.setAttribute("multiple",i.multiple),o},createText:e=>Tn.createTextNode(e),createComment:e=>Tn.createComment(e),setText:(e,n)=>{e.nodeValue=n},setElementText:(e,n)=>{e.textContent=n},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Tn.querySelector(e),setScopeId(e,n){e.setAttribute(n,"")},insertStaticContent(e,n,t,i,o,a){const r=t?t.previousSibling:n.lastChild;if(o&&(o===a||o.nextSibling))for(;n.insertBefore(o.cloneNode(!0),t),!(o===a||!(o=o.nextSibling)););else{ir.innerHTML=bl(i==="svg"?`<svg>${e}</svg>`:i==="mathml"?`<math>${e}</math>`:e);const s=ir.content;if(i==="svg"||i==="mathml"){const l=s.firstChild;for(;l.firstChild;)s.appendChild(l.firstChild);s.removeChild(l)}n.insertBefore(s,t)}return[r?r.nextSibling:n.firstChild,t?t.previousSibling:n.lastChild]}},Nn="transition",jt="animation",ii=Symbol("_vtc"),_l={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},ku=ze({},Us,_l),Eu=e=>(e.displayName="Transition",e.props=ku,e),pa=Eu((e,{slots:n})=>K(pd,Su(e),n)),et=(e,n=[])=>{ae(e)?e.forEach(t=>t(...n)):e&&e(...n)},or=e=>e?ae(e)?e.some(n=>n.length>1):e.length>1:!1;function Su(e){const n={};for(const L in e)L in _l||(n[L]=e[L]);if(e.css===!1)return n;const{name:t="v",type:i,duration:o,enterFromClass:a=`${t}-enter-from`,enterActiveClass:r=`${t}-enter-active`,enterToClass:s=`${t}-enter-to`,appearFromClass:l=a,appearActiveClass:c=r,appearToClass:d=s,leaveFromClass:u=`${t}-leave-from`,leaveActiveClass:p=`${t}-leave-active`,leaveToClass:g=`${t}-leave-to`}=e,y=Iu(o),b=y&&y[0],k=y&&y[1],{onBeforeEnter:I,onEnter:S,onEnterCancelled:m,onLeave:w,onLeaveCancelled:M,onBeforeAppear:Q=I,onAppear:D=S,onAppearCancelled:E=m}=n,V=(L,z,j,U)=>{L._enterCancelled=U,nt(L,z?d:s),nt(L,z?c:r),j&&j()},P=(L,z)=>{L._isLeaving=!1,nt(L,u),nt(L,g),nt(L,p),z&&z()},H=L=>(z,j)=>{const U=L?D:S,T=()=>V(z,L,j);et(U,[z,T]),ar(()=>{nt(z,L?l:a),Sn(z,L?d:s),or(U)||rr(z,i,b,T)})};return ze(n,{onBeforeEnter(L){et(I,[L]),Sn(L,a),Sn(L,r)},onBeforeAppear(L){et(Q,[L]),Sn(L,l),Sn(L,c)},onEnter:H(!1),onAppear:H(!0),onLeave(L,z){L._isLeaving=!0;const j=()=>P(L,z);Sn(L,u),L._enterCancelled?(Sn(L,p),cr()):(cr(),Sn(L,p)),ar(()=>{L._isLeaving&&(nt(L,u),Sn(L,g),or(w)||rr(L,i,k,j))}),et(w,[L,j])},onEnterCancelled(L){V(L,!1,void 0,!0),et(m,[L])},onAppearCancelled(L){V(L,!0,void 0,!0),et(E,[L])},onLeaveCancelled(L){P(L),et(M,[L])}})}function Iu(e){if(e==null)return null;if(Ee(e))return[Io(e.enter),Io(e.leave)];{const n=Io(e);return[n,n]}}function Io(e){return Lc(e)}function Sn(e,n){n.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[ii]||(e[ii]=new Set)).add(n)}function nt(e,n){n.split(/\s+/).forEach(i=>i&&e.classList.remove(i));const t=e[ii];t&&(t.delete(n),t.size||(e[ii]=void 0))}function ar(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let Cu=0;function rr(e,n,t,i){const o=e._endId=++Cu,a=()=>{o===e._endId&&i()};if(t!=null)return setTimeout(a,t);const{type:r,timeout:s,propCount:l}=xu(e,n);if(!r)return i();const c=r+"end";let d=0;const u=()=>{e.removeEventListener(c,p),a()},p=g=>{g.target===e&&++d>=l&&u()};setTimeout(()=>{d<l&&u()},s+1),e.addEventListener(c,p)}function xu(e,n){const t=window.getComputedStyle(e),i=y=>(t[y]||"").split(", "),o=i(`${Nn}Delay`),a=i(`${Nn}Duration`),r=sr(o,a),s=i(`${jt}Delay`),l=i(`${jt}Duration`),c=sr(s,l);let d=null,u=0,p=0;n===Nn?r>0&&(d=Nn,u=r,p=a.length):n===jt?c>0&&(d=jt,u=c,p=l.length):(u=Math.max(r,c),d=u>0?r>c?Nn:jt:null,p=d?d===Nn?a.length:l.length:0);const g=d===Nn&&/\b(transform|all)(,|$)/.test(i(`${Nn}Property`).toString());return{type:d,timeout:u,propCount:p,hasTransform:g}}function sr(e,n){for(;e.length<n.length;)e=e.concat(e);return Math.max(...n.map((t,i)=>lr(t)+lr(e[i])))}function lr(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function cr(){return document.body.offsetHeight}function Tu(e,n,t){const i=e[ii];i&&(n=(n?[n,...i]:[...i]).join(" ")),n==null?e.removeAttribute("class"):t?e.setAttribute("class",n):e.className=n}const qi=Symbol("_vod"),Ll=Symbol("_vsh"),Ki={beforeMount(e,{value:n},{transition:t}){e[qi]=e.style.display==="none"?"":e.style.display,t&&n?t.beforeEnter(e):Ft(e,n)},mounted(e,{value:n},{transition:t}){t&&n&&t.enter(e)},updated(e,{value:n,oldValue:t},{transition:i}){!n!=!t&&(i?n?(i.beforeEnter(e),Ft(e,!0),i.enter(e)):i.leave(e,()=>{Ft(e,!1)}):Ft(e,n))},beforeUnmount(e,{value:n}){Ft(e,n)}};function Ft(e,n){e.style.display=n?e[qi]:"none",e[Ll]=!n}const Vu=Symbol(""),Au=/(^|;)\s*display\s*:/;function Ru(e,n,t){const i=e.style,o=Ve(t);let a=!1;if(t&&!o){if(n)if(Ve(n))for(const r of n.split(";")){const s=r.slice(0,r.indexOf(":")).trim();t[s]==null&&Di(i,s,"")}else for(const r in n)t[r]==null&&Di(i,r,"");for(const r in t)r==="display"&&(a=!0),Di(i,r,t[r])}else if(o){if(n!==t){const r=i[Vu];r&&(t+=";"+r),i.cssText=t,a=Au.test(t)}}else n&&e.removeAttribute("style");qi in e&&(e[qi]=a?i.display:"",e[Ll]&&(i.display="none"))}const dr=/\s*!important$/;function Di(e,n,t){if(ae(t))t.forEach(i=>Di(e,n,i));else if(t==null&&(t=""),n.startsWith("--"))e.setProperty(n,t);else{const i=Ou(e,n);dr.test(t)?e.setProperty(Qn(i),t.replace(dr,""),"important"):e[i]=t}}const ur=["Webkit","Moz","ms"],Co={};function Ou(e,n){const t=Co[n];if(t)return t;let i=en(n);if(i!=="filter"&&i in e)return Co[n]=i;i=ci(i);for(let o=0;o<ur.length;o++){const a=ur[o]+i;if(a in e)return Co[n]=a}return n}const hr="http://www.w3.org/1999/xlink";function pr(e,n,t,i,o,a=xc(n)){i&&n.startsWith("xlink:")?t==null?e.removeAttributeNS(hr,n.slice(6,n.length)):e.setAttributeNS(hr,n,t):t==null||a&&!us(t)?e.removeAttribute(n):e.setAttribute(n,a?"":Fn(t)?String(t):t)}function gr(e,n,t,i,o){if(n==="innerHTML"||n==="textContent"){t!=null&&(e[n]=n==="innerHTML"?bl(t):t);return}const a=e.tagName;if(n==="value"&&a!=="PROGRESS"&&!a.includes("-")){const s=a==="OPTION"?e.getAttribute("value")||"":e.value,l=t==null?e.type==="checkbox"?"on":"":String(t);(s!==l||!("_value"in e))&&(e.value=l),t==null&&e.removeAttribute(n),e._value=t;return}let r=!1;if(t===""||t==null){const s=typeof e[n];s==="boolean"?t=us(t):t==null&&s==="string"?(t="",r=!0):s==="number"&&(t=0,r=!0)}try{e[n]=t}catch{}r&&e.removeAttribute(o||n)}function Pu(e,n,t,i){e.addEventListener(n,t,i)}function Du(e,n,t,i){e.removeEventListener(n,t,i)}const mr=Symbol("_vei");function zu(e,n,t,i,o=null){const a=e[mr]||(e[mr]={}),r=a[n];if(i&&r)r.value=i;else{const[s,l]=ju(n);if(i){const c=a[n]=Gu(i,o);Pu(e,s,c,l)}else r&&(Du(e,s,r,l),a[n]=void 0)}}const fr=/(?:Once|Passive|Capture)$/;function ju(e){let n;if(fr.test(e)){n={};let i;for(;i=e.match(fr);)e=e.slice(0,e.length-i[0].length),n[i[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):Qn(e.slice(2)),n]}let xo=0;const Fu=Promise.resolve(),Mu=()=>xo||(Fu.then(()=>xo=0),xo=Date.now());function Gu(e,n){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;gn(Wu(i,t.value),n,5,[i])};return t.value=e,t.attached=Mu(),t}function Wu(e,n){if(ae(n)){const t=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{t.call(e),e._stopped=!0},n.map(i=>o=>!o._stopped&&i&&i(o))}else return n}const vr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Uu=(e,n,t,i,o,a)=>{const r=o==="svg";n==="class"?Tu(e,i,r):n==="style"?Ru(e,t,i):li(n)?Qo(n)||zu(e,n,t,i,a):(n[0]==="."?(n=n.slice(1),!0):n[0]==="^"?(n=n.slice(1),!1):Nu(e,n,i,r))?(gr(e,n,i),!e.tagName.includes("-")&&(n==="value"||n==="checked"||n==="selected")&&pr(e,n,i,r,a,n!=="value")):e._isVueCE&&(/[A-Z]/.test(n)||!Ve(i))?gr(e,en(n),i,a,n):(n==="true-value"?e._trueValue=i:n==="false-value"&&(e._falseValue=i),pr(e,n,i,r))};function Nu(e,n,t,i){if(i)return!!(n==="innerHTML"||n==="textContent"||n in e&&vr(n)&&re(t));if(n==="spellcheck"||n==="draggable"||n==="translate"||n==="autocorrect"||n==="form"||n==="list"&&e.tagName==="INPUT"||n==="type"&&e.tagName==="TEXTAREA")return!1;if(n==="width"||n==="height"){const o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return vr(n)&&Ve(t)?!1:n in e}const Hu={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Bu=(e,n)=>{const t=e._withKeys||(e._withKeys={}),i=n.join(".");return t[i]||(t[i]=o=>{if(!("key"in o))return;const a=Qn(o.key);if(n.some(r=>r===a||Hu[r]===a))return e(o)})},$u=ze({patchProp:Uu},Lu);let To,yr=!1;function qu(){return To=yr?To:Kd($u),yr=!0,To}const Ku=(...e)=>{const n=qu().createApp(...e),{mount:t}=n;return n.mount=i=>{const o=Yu(i);if(o)return t(o,!0,Zu(o))},n};function Zu(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Yu(e){return Ve(e)?document.querySelector(e):e}var mi=e=>/^[a-z][a-z0-9+.-]*:/.test(e)||e.startsWith("//"),Ju=/.md((\?|#).*)?$/,Qu=(e,n="/")=>mi(e)||e.startsWith("/")&&!e.startsWith(n)&&!Ju.test(e),fi=e=>/^(https?:)?\/\//.test(e),wr=e=>{if(!e||e.endsWith("/"))return e;let n=e.replace(/(^|\/)README.md$/i,"$1index.html");return n.endsWith(".md")?n=`${n.substring(0,n.length-3)}.html`:n.endsWith(".html")||(n=`${n}.html`),n.endsWith("/index.html")&&(n=n.substring(0,n.length-10)),n},Xu="http://.",eh=(e,n)=>{if(!e.startsWith("/")&&n){const t=n.slice(0,n.lastIndexOf("/"));return wr(new URL(`${t}/${e}`,Xu).pathname)}return wr(e)},nh=(e,n)=>{const t=Object.keys(e).sort((i,o)=>{const a=o.split("/").length-i.split("/").length;return a!==0?a:o.length-i.length});for(const i of t)if(n.startsWith(i))return i;return"/"},th=/(#|\?)/,kl=e=>{const[n,...t]=e.split(th);return{pathname:n,hashAndQueries:t.join("")}},ih=["link","meta","script","style","noscript","template"],oh=["title","base"],ah=([e,n,t])=>oh.includes(e)?e:ih.includes(e)?e==="meta"&&n.name?`${e}.${n.name}`:e==="template"&&n.id?`${e}.${n.id}`:JSON.stringify([e,Object.entries(n).map(([i,o])=>typeof o=="boolean"?o?[i,""]:null:[i,o]).filter(i=>i!=null).sort(([i],[o])=>i.localeCompare(o)),t]):null,rh=e=>{const n=new Set,t=[];return e.forEach(i=>{const o=ah(i);o&&!n.has(o)&&(n.add(o),t.push(i))}),t},sh=e=>e.endsWith("/")||e.endsWith(".html")?e:`${e}/`,El=e=>e.endsWith("/")?e.slice(0,-1):e,Sl=e=>e.startsWith("/")?e.slice(1):e,ga=e=>Object.prototype.toString.call(e)==="[object Object]",un=e=>typeof e=="string";const lh="modulepreload",ch=function(e){return"/"+e},br={},v=function(n,t,i){let o=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),s=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));o=Promise.allSettled(t.map(l=>{if(l=ch(l),l in br)return;br[l]=!0;const c=l.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${d}`))return;const u=document.createElement("link");if(u.rel=c?"stylesheet":lh,c||(u.as="script"),u.crossOrigin="",u.href=l,s&&u.setAttribute("nonce",s),document.head.appendChild(u),c)return new Promise((p,g)=>{u.addEventListener("load",p),u.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${l}`)))})}))}function a(r){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=r,window.dispatchEvent(s),!s.defaultPrevented)throw r}return o.then(r=>{for(const s of r||[])s.status==="rejected"&&a(s.reason);return n().catch(a)})},dh=JSON.parse("{}"),uh=Object.fromEntries([["/",{loader:()=>v(()=>import("./index.html-n278hPsB.js"),__vite__mapDeps([0,1])),meta:{title:"anyui-LIVE — LVGL UI Designer"}}],["/get-started.html",{loader:()=>v(()=>import("./get-started.html-DFKVqZNe.js"),[]),meta:{title:"Legacy Redirect"}}],["/zh/",{loader:()=>v(()=>import("./index.html-B9q8dWN4.js"),__vite__mapDeps([2,1])),meta:{title:"anyui-LIVE — LVGL 界面设计器"}}],["/zh/get-started.html",{loader:()=>v(()=>import("./get-started.html-DGHLdHrA.js"),[]),meta:{title:"旧地址跳转"}}],["/docs/anyui/",{loader:()=>v(()=>import("./index.html-CKsQJAYw.js"),__vite__mapDeps([3,4,1])),meta:{title:"LVGL Master Designer"}}],["/docs/anyui/get-started.html",{loader:()=>v(()=>import("./get-started.html-BiP47GGd.js"),__vite__mapDeps([5,6])),meta:{title:"Getting Started"}}],["/docs/anyui/guide/0_installation.html",{loader:()=>v(()=>import("./0_installation.html-BNCX-o5I.js"),[]),meta:{title:"Installation"}}],["/docs/anyui/guide/100_transplant.html",{loader:()=>v(()=>import("./100_transplant.html-CnmzKmDF.js"),[]),meta:{title:"Code Transplant"}}],["/docs/anyui/guide/10_image_fs.html",{loader:()=>v(()=>import("./10_image_fs.html-C50UtcC7.js"),[]),meta:{title:"Use External Image File as Source"}}],["/docs/anyui/guide/1_intro.html",{loader:()=>v(()=>import("./1_intro.html-DJIWiU7F.js"),[]),meta:{title:"Introduction"}}],["/docs/anyui/guide/3_resource.html",{loader:()=>v(()=>import("./3_resource.html-CXevk4oB.js"),__vite__mapDeps([7,8])),meta:{title:"Resource Management"}}],["/docs/anyui/guide/4_composite.html",{loader:()=>v(()=>import("./4_composite.html-j3o914V2.js"),__vite__mapDeps([9,10])),meta:{title:"Template Component"}}],["/docs/anyui/guide/5_hide_lock.html",{loader:()=>v(()=>import("./5_hide_lock.html-B3o1IU2z.js"),__vite__mapDeps([11,12])),meta:{title:"Hide and Lock"}}],["/docs/anyui/guide/7_scr_mgmt.html",{loader:()=>v(()=>import("./7_scr_mgmt.html--WmhUpnS.js"),__vite__mapDeps([13,14])),meta:{title:"Screen Management"}}],["/docs/anyui/guide/9_comm.html",{loader:()=>v(()=>import("./9_comm.html-JMM_jHcr.js"),[]),meta:{title:"Communication Commands and Events"}}],["/docs/anyui/guide/",{loader:()=>v(()=>import("./index.html-CJ6E3LnI.js"),[]),meta:{title:"Documentation"}}],["/docs/anyui/guide/build_mode.html",{loader:()=>v(()=>import("./build_mode.html-DKK4uPV3.js"),[]),meta:{title:"Build Mode"}}],["/docs/anyui/guide/design.html",{loader:()=>v(()=>import("./design.html-By5AH5cM.js"),__vite__mapDeps([15,16])),meta:{title:"Design"}}],["/docs/anyui/guide/faq.html",{loader:()=>v(()=>import("./faq.html-DozNoy8f.js"),[]),meta:{title:"FAQ"}}],["/docs/anyui/guide/flag-and-state.html",{loader:()=>v(()=>import("./flag-and-state.html-Cj09bqTS.js"),__vite__mapDeps([17,18])),meta:{title:"Flag and State"}}],["/docs/anyui/guide/font.html",{loader:()=>v(()=>import("./font.html-Cd8rAKo4.js"),__vite__mapDeps([19,20,21])),meta:{title:"Font"}}],["/docs/anyui/guide/globalcomponents.html",{loader:()=>v(()=>import("./globalcomponents.html-BRliBj5y.js"),__vite__mapDeps([22,23])),meta:{title:"Global Components"}}],["/docs/anyui/release/release-latest.html",{loader:()=>v(()=>import("./release-latest.html-b1BPy6U6.js"),[]),meta:{title:"Latest Release"}}],["/docs/anyui/release/release-v0.13.0.html",{loader:()=>v(()=>import("./release-v0.13.0.html-Nw5SpqSy.js"),[]),meta:{title:"0.13.0"}}],["/docs/anyui/release/release-v0.13.1.html",{loader:()=>v(()=>import("./release-v0.13.1.html-ezlxAPLH.js"),[]),meta:{title:"0.13.1"}}],["/docs/anyui/release/release-v0.14.0.html",{loader:()=>v(()=>import("./release-v0.14.0.html-BhMAlAqu.js"),[]),meta:{title:"0.14.0"}}],["/docs/anyui/release/release-v0.15.0.html",{loader:()=>v(()=>import("./release-v0.15.0.html-DqTwgEOx.js"),__vite__mapDeps([24,25])),meta:{title:"0.15.0"}}],["/docs/anyui/release/release-v0.16.0.html",{loader:()=>v(()=>import("./release-v0.16.0.html-Tmj01awc.js"),[]),meta:{title:"0.16.0"}}],["/docs/anyui/release/release-v0.17.0.html",{loader:()=>v(()=>import("./release-v0.17.0.html-Dmaj2wpX.js"),[]),meta:{title:"0.17.0"}}],["/docs/anyui/release/release-v0.17.1.html",{loader:()=>v(()=>import("./release-v0.17.1.html-CqpWgeBu.js"),[]),meta:{title:"0.17.1"}}],["/docs/anyui/release/release-v0.18.0.html",{loader:()=>v(()=>import("./release-v0.18.0.html-D4S-Z3Oq.js"),[]),meta:{title:"0.18.0"}}],["/docs/anyui/release/release-v0.20.0.html",{loader:()=>v(()=>import("./release-v0.20.0.html-CeLZKdX2.js"),[]),meta:{title:"0.20.0"}}],["/docs/anyui/release/release-v0.21.0.html",{loader:()=>v(()=>import("./release-v0.21.0.html-BNrQuP86.js"),[]),meta:{title:"0.21.0"}}],["/docs/anyui/release/release-v0.22.0.html",{loader:()=>v(()=>import("./release-v0.22.0.html-Dzu4-wTB.js"),[]),meta:{title:"0.22.0"}}],["/docs/anyui/release/release-v0.25.0.html",{loader:()=>v(()=>import("./release-v0.25.0.html-DnI7MXF8.js"),[]),meta:{title:"0.25.0"}}],["/docs/anyui/release/release-v0.26.0.html",{loader:()=>v(()=>import("./release-v0.26.0.html-CbnkRxBQ.js"),[]),meta:{title:"0.26.0"}}],["/docs/anyui/release/release-v0.27.0.html",{loader:()=>v(()=>import("./release-v0.27.0.html-CIsS9SaN.js"),[]),meta:{title:"0.27.0"}}],["/docs/anyui/release/release-v0.28.0.html",{loader:()=>v(()=>import("./release-v0.28.0.html-DGng1VdG.js"),[]),meta:{title:"0.28.0"}}],["/docs/anyui/release/release-v0.30.0.html",{loader:()=>v(()=>import("./release-v0.30.0.html-COPvJCui.js"),[]),meta:{title:"0.30.0"}}],["/docs/anyui/release/release-v0.32.0.html",{loader:()=>v(()=>import("./release-v0.32.0.html-Df-QvM1J.js"),[]),meta:{title:"0.32.0"}}],["/docs/anyui/release/release-v0.33.0.html",{loader:()=>v(()=>import("./release-v0.33.0.html-DaPf_jdG.js"),[]),meta:{title:"0.33.0"}}],["/docs/anyui/release/release-v0.33.1.html",{loader:()=>v(()=>import("./release-v0.33.1.html-36_4iAl4.js"),[]),meta:{title:"0.33.1"}}],["/docs/anyui/release/release-v0.34.0.html",{loader:()=>v(()=>import("./release-v0.34.0.html-BLSfDVG3.js"),[]),meta:{title:"0.34.0"}}],["/docs/anyui/release/release-v0.35.0.html",{loader:()=>v(()=>import("./release-v0.35.0.html-BQ3Bxtrh.js"),[]),meta:{title:"0.35.0"}}],["/docs/anyui/release/release-v0.36.0.html",{loader:()=>v(()=>import("./release-v0.36.0.html-Cf8cxOrg.js"),[]),meta:{title:"0.36.0"}}],["/docs/anyui/release/release-v0.37.0.html",{loader:()=>v(()=>import("./release-v0.37.0.html-Dna9C6rJ.js"),__vite__mapDeps([26,27])),meta:{title:"0.37.0"}}],["/docs/anyui/release/release-v0.38.0.html",{loader:()=>v(()=>import("./release-v0.38.0.html-amKp2FXE.js"),[]),meta:{title:"0.38.0"}}],["/docs/anyui/release/release-v0.39.0.html",{loader:()=>v(()=>import("./release-v0.39.0.html-Bwqv-Rpi.js"),[]),meta:{title:"0.39.0"}}],["/docs/anyui/release/release-v0.40.0.html",{loader:()=>v(()=>import("./release-v0.40.0.html-DM0nrIty.js"),[]),meta:{title:"0.40.0"}}],["/docs/anyui/release/release-v0.40.1.html",{loader:()=>v(()=>import("./release-v0.40.1.html-D2qGnXK4.js"),[]),meta:{title:"Latest Release"}}],["/docs/anyui-LIVE/guide/",{loader:()=>v(()=>import("./index.html-BKc305Vk.js"),[]),meta:{title:"anyui-LIVE Guide"}}],["/docs/anyui-LIVE/guide/agent.html",{loader:()=>v(()=>import("./agent.html-n-v1soV3.js"),__vite__mapDeps([28,29])),meta:{title:"Agent"}}],["/docs/anyui-LIVE/guide/data-safety.html",{loader:()=>v(()=>import("./data-safety.html-DNmXfUmQ.js"),[]),meta:{title:"Data safety"}}],["/docs/anyui-LIVE/guide/desktop.html",{loader:()=>v(()=>import("./desktop.html-vpEdh8_s.js"),[]),meta:{title:"Desktop"}}],["/docs/anyui-LIVE/guide/faq.html",{loader:()=>v(()=>import("./faq.html-Y_mRRD70.js"),[]),meta:{title:"FAQ"}}],["/docs/anyui-LIVE/guide/get-started.html",{loader:()=>v(()=>import("./get-started.html-BkGbRCG1.js"),[]),meta:{title:"Get Started"}}],["/docs/anyui-LIVE/guide/introduction.html",{loader:()=>v(()=>import("./introduction.html-C9WatO_4.js"),[]),meta:{title:"Introduction"}}],["/docs/anyui-LIVE/guide/workspace.html",{loader:()=>v(()=>import("./workspace.html-BXArNeMx.js"),[]),meta:{title:"Workspace"}}],["/zh/docs/anyui/",{loader:()=>v(()=>import("./index.html-DC5MzM2t.js"),__vite__mapDeps([30,4,1])),meta:{title:"LVGL设计大师"}}],["/zh/docs/anyui/get-started.html",{loader:()=>v(()=>import("./get-started.html-CDJ1H8ih.js"),__vite__mapDeps([31,6])),meta:{title:"快速开始"}}],["/docs/anyui/guide/advanced/layout.html",{loader:()=>v(()=>import("./layout.html-DPxz6pJd.js"),__vite__mapDeps([32,33])),meta:{title:"Layout"}}],["/docs/anyui/guide/animation/12_lottie.html",{loader:()=>v(()=>import("./12_lottie.html-BYbxI-n6.js"),[]),meta:{title:"Lottie Animation"}}],["/docs/anyui/guide/animation/gif.html",{loader:()=>v(()=>import("./gif.html-Wz-kDvTE.js"),[]),meta:{title:"GIF Animated Image"}}],["/docs/anyui/guide/animation/screen_animation.html",{loader:()=>v(()=>import("./screen_animation.html-J_3G3wd9.js"),__vite__mapDeps([34,35])),meta:{title:"Screen Load Animation"}}],["/docs/anyui/guide/animation/widget_animation.html",{loader:()=>v(()=>import("./widget_animation.html-CxOqR5FQ.js"),__vite__mapDeps([36,37])),meta:{title:"Widget Animation"}}],["/docs/anyui/guide/hoc/0_intro.html",{loader:()=>v(()=>import("./0_intro.html-C-PB7MIJ.js"),__vite__mapDeps([38,39])),meta:{title:"Introduction"}}],["/docs/anyui/guide/hoc/1_statebtn.html",{loader:()=>v(()=>import("./1_statebtn.html-AbmvZF_o.js"),__vite__mapDeps([40,41])),meta:{title:"State Button"}}],["/docs/anyui/guide/hoc/2_labelslider.html",{loader:()=>v(()=>import("./2_labelslider.html-BWwLCjUu.js"),__vite__mapDeps([42,43])),meta:{title:"Label Slider"}}],["/docs/anyui/guide/hoc/3_valueslider.html",{loader:()=>v(()=>import("./3_valueslider.html-DCinAbl5.js"),[]),meta:{title:"Value Slider"}}],["/docs/anyui/guide/hoc/4_checkgroup.html",{loader:()=>v(()=>import("./4_checkgroup.html-zqVyNIY1.js"),[]),meta:{title:"Check Group & Radio Group"}}],["/docs/anyui/guide/hoc/5_drawer.html",{loader:()=>v(()=>import("./5_drawer.html-lNvnXgMQ.js"),[]),meta:{title:"Drawer"}}],["/docs/anyui/guide/hoc/6_statusbar.html",{loader:()=>v(()=>import("./6_statusbar.html-DsgaowrR.js"),[]),meta:{title:"StatusBar"}}],["/docs/anyui/guide/hoc/7_navigatebar.html",{loader:()=>v(()=>import("./7_navigatebar.html-D0g7sw1A.js"),[]),meta:{title:"NavigateBar"}}],["/docs/anyui/guide/hoc/",{loader:()=>v(()=>import("./index.html-Dbs4K8FB.js"),[]),meta:{title:"Higher Order Components"}}],["/docs/anyui-LIVE/guide/Subject/animation.html",{loader:()=>v(()=>import("./animation.html-DAHVosqH.js"),[]),meta:{title:"Animation"}}],["/docs/anyui-LIVE/guide/Subject/codegen.html",{loader:()=>v(()=>import("./codegen.html-CSadYFnu.js"),[]),meta:{title:"Codegen"}}],["/docs/anyui-LIVE/guide/Subject/custom-code.html",{loader:()=>v(()=>import("./custom-code.html-BpkXwJ1d.js"),[]),meta:{title:"User custom code"}}],["/docs/anyui-LIVE/guide/Subject/dynamic-display-size.html",{loader:()=>v(()=>import("./dynamic-display-size.html-BNVyr42l.js"),[]),meta:{title:"Dynamic Display Size Change"}}],["/docs/anyui-LIVE/guide/Subject/dynamic-lvgl-version.html",{loader:()=>v(()=>import("./dynamic-lvgl-version.html-4uIYeL2k.js"),[]),meta:{title:"Dynamic LVGL version"}}],["/docs/anyui-LIVE/guide/Subject/font-library.html",{loader:()=>v(()=>import("./font-library.html-ovh6s9_e.js"),__vite__mapDeps([44,21])),meta:{title:"Font Library"}}],["/docs/anyui-LIVE/guide/Subject/global-style.html",{loader:()=>v(()=>import("./global-style.html-O0kceCUx.js"),[]),meta:{title:"Global style"}}],["/docs/anyui-LIVE/guide/Subject/image.html",{loader:()=>v(()=>import("./image.html-kmHnlt5Y.js"),[]),meta:{title:"Image"}}],["/docs/anyui-LIVE/guide/Subject/layout.html",{loader:()=>v(()=>import("./layout.html-CfhCb8f3.js"),[]),meta:{title:"Layout"}}],["/docs/anyui-LIVE/guide/Subject/override-screen-size.html",{loader:()=>v(()=>import("./override-screen-size.html-9Mv2Dknj.js"),[]),meta:{title:"Override screen size"}}],["/docs/anyui-LIVE/guide/Subject/simulator.html",{loader:()=>v(()=>import("./simulator.html-BDsXOCxW.js"),[]),meta:{title:"Simulator"}}],["/docs/anyui-LIVE/guide/Subject/symbol.html",{loader:()=>v(()=>import("./symbol.html-bDV7f0h2.js"),[]),meta:{title:"Symbol"}}],["/docs/anyui-LIVE/guide/Subject/translation.html",{loader:()=>v(()=>import("./translation.html-ByYcXrIQ.js"),[]),meta:{title:"Translation"}}],["/docs/anyui-LIVE/guide/Subject/transplant.html",{loader:()=>v(()=>import("./transplant.html-DLiZvXxR.js"),[]),meta:{title:"Transplant"}}],["/docs/anyui-LIVE/guide/editor/CodeViewer.html",{loader:()=>v(()=>import("./CodeViewer.html-ByeaULgI.js"),[]),meta:{title:"Code Viewer"}}],["/docs/anyui-LIVE/guide/editor/DisplayLayers.html",{loader:()=>v(()=>import("./DisplayLayers.html-ChRWqLW1.js"),[]),meta:{title:"Display Layers"}}],["/docs/anyui-LIVE/guide/editor/EventFlowOverview.html",{loader:()=>v(()=>import("./EventFlowOverview.html-Fm0AwpNG.js"),[]),meta:{title:"Event Flow Overview"}}],["/docs/anyui-LIVE/guide/editor/HistoryPanel.html",{loader:()=>v(()=>import("./HistoryPanel.html-CEQzSVnW.js"),[]),meta:{title:"History"}}],["/docs/anyui-LIVE/guide/editor/Inspector.html",{loader:()=>v(()=>import("./Inspector.html-Cf1Fh45j.js"),[]),meta:{title:"Inspector"}}],["/docs/anyui-LIVE/guide/editor/Navigator.html",{loader:()=>v(()=>import("./Navigator.html-Dnb4rSft.js"),[]),meta:{title:"Navigator"}}],["/docs/anyui-LIVE/guide/editor/Overview.html",{loader:()=>v(()=>import("./Overview.html-BYVDJjti.js"),[]),meta:{title:"Overview"}}],["/docs/anyui-LIVE/guide/editor/Resource.html",{loader:()=>v(()=>import("./Resource.html-C40xJRw7.js"),[]),meta:{title:"Resource management"}}],["/docs/anyui-LIVE/guide/editor/Settings.html",{loader:()=>v(()=>import("./Settings.html-D_Fed0o1.js"),[]),meta:{title:"Settings"}}],["/docs/anyui-LIVE/guide/editor/Shortcuts.html",{loader:()=>v(()=>import("./Shortcuts.html-CZbCZAXH.js"),[]),meta:{title:"Keyboard shortcuts"}}],["/docs/anyui-LIVE/guide/editor/Statusbar.html",{loader:()=>v(()=>import("./Statusbar.html-CA-euJ_T.js"),[]),meta:{title:"Statusbar"}}],["/docs/anyui-LIVE/guide/editor/Toolbar.html",{loader:()=>v(()=>import("./Toolbar.html-CpY_qwOg.js"),[]),meta:{title:"Toolbar"}}],["/docs/anyui-LIVE/guide/editor/canvas.html",{loader:()=>v(()=>import("./canvas.html-DFO4Ih42.js"),[]),meta:{title:"Canvas"}}],["/docs/anyui-LIVE/guide/editor/preview.html",{loader:()=>v(()=>import("./preview.html-g5jhUVa3.js"),[]),meta:{title:"Preview"}}],["/zh/docs/anyui/guide/0_installation.html",{loader:()=>v(()=>import("./0_installation.html-Bmc1T2Tm.js"),[]),meta:{title:"安装"}}],["/zh/docs/anyui/guide/100_transplant.html",{loader:()=>v(()=>import("./100_transplant.html-DyrfPpaT.js"),[]),meta:{title:"代码移植"}}],["/zh/docs/anyui/guide/10_image_fs.html",{loader:()=>v(()=>import("./10_image_fs.html-CzicNWiU.js"),[]),meta:{title:"使用外部图像文件作为源"}}],["/zh/docs/anyui/guide/1_intro.html",{loader:()=>v(()=>import("./1_intro.html-CGA2z_qJ.js"),[]),meta:{title:"介绍"}}],["/zh/docs/anyui/guide/3_resource.html",{loader:()=>v(()=>import("./3_resource.html-CWLGUbZ2.js"),__vite__mapDeps([45,8])),meta:{title:"资源管理"}}],["/zh/docs/anyui/guide/4_composite.html",{loader:()=>v(()=>import("./4_composite.html-D3N6N2uP.js"),__vite__mapDeps([46,10])),meta:{title:"模板组件"}}],["/zh/docs/anyui/guide/5_hide_lock.html",{loader:()=>v(()=>import("./5_hide_lock.html-Dxh8qhn6.js"),__vite__mapDeps([47,12])),meta:{title:"隐藏和锁定"}}],["/zh/docs/anyui/guide/7_scr_mgmt.html",{loader:()=>v(()=>import("./7_scr_mgmt.html-DXBf8R5c.js"),__vite__mapDeps([48,14])),meta:{title:"屏幕管理"}}],["/zh/docs/anyui/guide/9_comm.html",{loader:()=>v(()=>import("./9_comm.html-o8SuNo6a.js"),[]),meta:{title:"通信命令和事件"}}],["/zh/docs/anyui/guide/",{loader:()=>v(()=>import("./index.html-DvVFJdXK.js"),[]),meta:{title:"文档"}}],["/zh/docs/anyui/guide/build_mode.html",{loader:()=>v(()=>import("./build_mode.html-C3fuKTD5.js"),[]),meta:{title:"构建模式"}}],["/zh/docs/anyui/guide/design.html",{loader:()=>v(()=>import("./design.html-CCBYvkTo.js"),__vite__mapDeps([49,16])),meta:{title:"设计"}}],["/zh/docs/anyui/guide/faq.html",{loader:()=>v(()=>import("./faq.html-C_TAYs9i.js"),[]),meta:{title:"常见问题"}}],["/zh/docs/anyui/guide/flag-and-state.html",{loader:()=>v(()=>import("./flag-and-state.html-x18pgVBa.js"),__vite__mapDeps([50,18])),meta:{title:"标志与状态"}}],["/zh/docs/anyui/guide/font.html",{loader:()=>v(()=>import("./font.html-CHNOmjDK.js"),__vite__mapDeps([51,20,21])),meta:{title:"字体"}}],["/zh/docs/anyui/guide/globalcomponents.html",{loader:()=>v(()=>import("./globalcomponents.html-CZoLzrYK.js"),__vite__mapDeps([52,23])),meta:{title:"全局组件"}}],["/zh/docs/anyui-LIVE/guide/",{loader:()=>v(()=>import("./index.html-BckCzrH9.js"),[]),meta:{title:"anyui-LIVE 指南"}}],["/zh/docs/anyui-LIVE/guide/agent.html",{loader:()=>v(()=>import("./agent.html-DheE1vW8.js"),__vite__mapDeps([53,29])),meta:{title:"智能体"}}],["/zh/docs/anyui-LIVE/guide/data-safety.html",{loader:()=>v(()=>import("./data-safety.html-IyzWBSit.js"),[]),meta:{title:"数据安全"}}],["/zh/docs/anyui-LIVE/guide/desktop.html",{loader:()=>v(()=>import("./desktop.html-B7afDGGt.js"),[]),meta:{title:"桌面版"}}],["/zh/docs/anyui-LIVE/guide/faq.html",{loader:()=>v(()=>import("./faq.html-BYDJusq2.js"),[]),meta:{title:"常见问题"}}],["/zh/docs/anyui-LIVE/guide/get-started.html",{loader:()=>v(()=>import("./get-started.html-NdlbrkZq.js"),[]),meta:{title:"快速开始"}}],["/zh/docs/anyui-LIVE/guide/introduction.html",{loader:()=>v(()=>import("./introduction.html-dvPXZVxM.js"),[]),meta:{title:"介绍"}}],["/zh/docs/anyui-LIVE/guide/workspace.html",{loader:()=>v(()=>import("./workspace.html-Bvq_sd-3.js"),[]),meta:{title:"工作区"}}],["/zh/docs/anyui/release/release-latest.html",{loader:()=>v(()=>import("./release-latest.html-8ng1nVv7.js"),[]),meta:{title:"最新发布"}}],["/zh/docs/anyui/release/release-v0.13.0.html",{loader:()=>v(()=>import("./release-v0.13.0.html-BfL9kUEm.js"),[]),meta:{title:"0.13.0"}}],["/zh/docs/anyui/release/release-v0.13.1.html",{loader:()=>v(()=>import("./release-v0.13.1.html-CP-j5OGP.js"),[]),meta:{title:"0.13.1"}}],["/zh/docs/anyui/release/release-v0.14.0.html",{loader:()=>v(()=>import("./release-v0.14.0.html-JiHB8IHC.js"),[]),meta:{title:"0.14.0"}}],["/zh/docs/anyui/release/release-v0.15.0.html",{loader:()=>v(()=>import("./release-v0.15.0.html-CkUoJUKh.js"),__vite__mapDeps([54,25])),meta:{title:"0.15.0"}}],["/zh/docs/anyui/release/release-v0.16.0.html",{loader:()=>v(()=>import("./release-v0.16.0.html-C1q4iJNa.js"),[]),meta:{title:"0.16.0"}}],["/zh/docs/anyui/release/release-v0.17.0.html",{loader:()=>v(()=>import("./release-v0.17.0.html-BRp9gg7b.js"),[]),meta:{title:"0.17.0"}}],["/zh/docs/anyui/release/release-v0.17.1.html",{loader:()=>v(()=>import("./release-v0.17.1.html-DT7dfSLd.js"),[]),meta:{title:"0.17.1"}}],["/zh/docs/anyui/release/release-v0.18.0.html",{loader:()=>v(()=>import("./release-v0.18.0.html-aMXAjhNU.js"),[]),meta:{title:"0.18.0"}}],["/zh/docs/anyui/release/release-v0.20.0.html",{loader:()=>v(()=>import("./release-v0.20.0.html-s80Q20RD.js"),[]),meta:{title:"0.20.0"}}],["/zh/docs/anyui/release/release-v0.21.0.html",{loader:()=>v(()=>import("./release-v0.21.0.html-BQWlWLGG.js"),[]),meta:{title:"0.21.0"}}],["/zh/docs/anyui/release/release-v0.22.0.html",{loader:()=>v(()=>import("./release-v0.22.0.html-CBAWrcQH.js"),[]),meta:{title:"0.22.0"}}],["/zh/docs/anyui/release/release-v0.25.0.html",{loader:()=>v(()=>import("./release-v0.25.0.html-CBkWb7Zu.js"),[]),meta:{title:"0.25.0"}}],["/zh/docs/anyui/release/release-v0.26.0.html",{loader:()=>v(()=>import("./release-v0.26.0.html-DpDAt_Ep.js"),[]),meta:{title:"0.26.0"}}],["/zh/docs/anyui/release/release-v0.27.0.html",{loader:()=>v(()=>import("./release-v0.27.0.html-CvE3dwea.js"),[]),meta:{title:"0.27.0"}}],["/zh/docs/anyui/release/release-v0.28.0.html",{loader:()=>v(()=>import("./release-v0.28.0.html-CQDJMzhb.js"),[]),meta:{title:"0.28.0"}}],["/zh/docs/anyui/release/release-v0.30.0.html",{loader:()=>v(()=>import("./release-v0.30.0.html-21m_Ab1z.js"),[]),meta:{title:"0.30.0"}}],["/zh/docs/anyui/release/release-v0.32.0.html",{loader:()=>v(()=>import("./release-v0.32.0.html-DvbpMpTx.js"),[]),meta:{title:"0.32.0"}}],["/zh/docs/anyui/release/release-v0.33.0.html",{loader:()=>v(()=>import("./release-v0.33.0.html-CQWDrH8a.js"),[]),meta:{title:"0.33.0"}}],["/zh/docs/anyui/release/release-v0.33.1.html",{loader:()=>v(()=>import("./release-v0.33.1.html-0l4byMdQ.js"),[]),meta:{title:"0.33.1"}}],["/zh/docs/anyui/release/release-v0.34.0.html",{loader:()=>v(()=>import("./release-v0.34.0.html-CkFjT5XC.js"),[]),meta:{title:"0.34.0"}}],["/zh/docs/anyui/release/release-v0.35.0.html",{loader:()=>v(()=>import("./release-v0.35.0.html-Bnr1cSFt.js"),[]),meta:{title:"0.35.0"}}],["/zh/docs/anyui/release/release-v0.36.0.html",{loader:()=>v(()=>import("./release-v0.36.0.html-DuC9-tBq.js"),[]),meta:{title:"0.36.0"}}],["/zh/docs/anyui/release/release-v0.37.0.html",{loader:()=>v(()=>import("./release-v0.37.0.html-D4bppAXY.js"),__vite__mapDeps([55,27])),meta:{title:"0.37.0"}}],["/zh/docs/anyui/release/release-v0.38.0.html",{loader:()=>v(()=>import("./release-v0.38.0.html-DjtCgJI5.js"),[]),meta:{title:"0.38.0"}}],["/zh/docs/anyui/release/release-v0.39.0.html",{loader:()=>v(()=>import("./release-v0.39.0.html-Dn_cWDRc.js"),[]),meta:{title:"0.39.0"}}],["/zh/docs/anyui/release/release-v0.40.0.html",{loader:()=>v(()=>import("./release-v0.40.0.html-CDbuvfEC.js"),[]),meta:{title:"0.40.0"}}],["/zh/docs/anyui/release/release-v0.40.1.html",{loader:()=>v(()=>import("./release-v0.40.1.html-BUQXP9CI.js"),[]),meta:{title:"最新发布"}}],["/zh/docs/anyui/guide/animation/12_lottie.html",{loader:()=>v(()=>import("./12_lottie.html-Bg29aT6V.js"),[]),meta:{title:"Lottie动画"}}],["/zh/docs/anyui/guide/animation/gif.html",{loader:()=>v(()=>import("./gif.html-DtPugorM.js"),[]),meta:{title:"GIF动画图像"}}],["/zh/docs/anyui/guide/animation/screen_animation.html",{loader:()=>v(()=>import("./screen_animation.html-Bix6h6U_.js"),__vite__mapDeps([56,35])),meta:{title:"屏幕加载动画"}}],["/zh/docs/anyui/guide/animation/widget_animation.html",{loader:()=>v(()=>import("./widget_animation.html-oaEuUi96.js"),__vite__mapDeps([57,37])),meta:{title:"组件动画"}}],["/zh/docs/anyui/guide/hoc/0_intro.html",{loader:()=>v(()=>import("./0_intro.html-CxcdVJiH.js"),__vite__mapDeps([58,39])),meta:{title:"介绍"}}],["/zh/docs/anyui/guide/hoc/1_statebtn.html",{loader:()=>v(()=>import("./1_statebtn.html-DilDb7oB.js"),__vite__mapDeps([59,41])),meta:{title:"状态按钮"}}],["/zh/docs/anyui/guide/hoc/2_labelslider.html",{loader:()=>v(()=>import("./2_labelslider.html-DIo9Vq6k.js"),__vite__mapDeps([60,43])),meta:{title:"标签滑块"}}],["/zh/docs/anyui/guide/hoc/3_valueslider.html",{loader:()=>v(()=>import("./3_valueslider.html-co5OEDWY.js"),[]),meta:{title:"数值滑块"}}],["/zh/docs/anyui/guide/hoc/4_checkgroup.html",{loader:()=>v(()=>import("./4_checkgroup.html-DnihrtbH.js"),[]),meta:{title:"复选框组和单选框组"}}],["/zh/docs/anyui/guide/hoc/5_drawer.html",{loader:()=>v(()=>import("./5_drawer.html-jNtBm5Sn.js"),[]),meta:{title:"抽屉"}}],["/zh/docs/anyui/guide/hoc/6_statusbar.html",{loader:()=>v(()=>import("./6_statusbar.html-CIw4CvIw.js"),[]),meta:{title:"状态栏"}}],["/zh/docs/anyui/guide/hoc/7_navigatebar.html",{loader:()=>v(()=>import("./7_navigatebar.html-B0z2-6vH.js"),[]),meta:{title:"导航栏"}}],["/zh/docs/anyui/guide/hoc/",{loader:()=>v(()=>import("./index.html-BHnjIpNE.js"),[]),meta:{title:"高阶组件"}}],["/zh/docs/anyui/guide/advanced/layout.html",{loader:()=>v(()=>import("./layout.html-9I6IhlSS.js"),__vite__mapDeps([61,33])),meta:{title:"布局"}}],["/zh/docs/anyui-LIVE/guide/Subject/animation.html",{loader:()=>v(()=>import("./animation.html-MQ_hWG0F.js"),[]),meta:{title:"动画"}}],["/zh/docs/anyui-LIVE/guide/Subject/codegen.html",{loader:()=>v(()=>import("./codegen.html-B9nMlkY_.js"),[]),meta:{title:"代码生成"}}],["/zh/docs/anyui-LIVE/guide/Subject/custom-code.html",{loader:()=>v(()=>import("./custom-code.html-J5Hfh0TX.js"),[]),meta:{title:"用户自定义代码"}}],["/zh/docs/anyui-LIVE/guide/Subject/dynamic-display-size.html",{loader:()=>v(()=>import("./dynamic-display-size.html-B3GLJl1e.js"),[]),meta:{title:"动态显示尺寸变更"}}],["/zh/docs/anyui-LIVE/guide/Subject/dynamic-lvgl-version.html",{loader:()=>v(()=>import("./dynamic-lvgl-version.html-D5ItdoDQ.js"),[]),meta:{title:"动态 LVGL 版本"}}],["/zh/docs/anyui-LIVE/guide/Subject/font-library.html",{loader:()=>v(()=>import("./font-library.html-B5T0xtAx.js"),__vite__mapDeps([62,21])),meta:{title:"字体库"}}],["/zh/docs/anyui-LIVE/guide/Subject/global-style.html",{loader:()=>v(()=>import("./global-style.html-C8Eq1JcE.js"),[]),meta:{title:"全局样式"}}],["/zh/docs/anyui-LIVE/guide/Subject/image.html",{loader:()=>v(()=>import("./image.html-DqaQyg7O.js"),[]),meta:{title:"图片"}}],["/zh/docs/anyui-LIVE/guide/Subject/layout.html",{loader:()=>v(()=>import("./layout.html-Vm6LNC63.js"),[]),meta:{title:"布局"}}],["/zh/docs/anyui-LIVE/guide/Subject/override-screen-size.html",{loader:()=>v(()=>import("./override-screen-size.html-OREr1WnP.js"),[]),meta:{title:"重置屏幕尺寸"}}],["/zh/docs/anyui-LIVE/guide/Subject/simulator.html",{loader:()=>v(()=>import("./simulator.html-CGU0Nx03.js"),[]),meta:{title:"模拟器"}}],["/zh/docs/anyui-LIVE/guide/Subject/symbol.html",{loader:()=>v(()=>import("./symbol.html-CQJ1Ub8f.js"),[]),meta:{title:"符号"}}],["/zh/docs/anyui-LIVE/guide/Subject/translation.html",{loader:()=>v(()=>import("./translation.html-kJBF7Mlq.js"),[]),meta:{title:"国际化"}}],["/zh/docs/anyui-LIVE/guide/Subject/transplant.html",{loader:()=>v(()=>import("./transplant.html-D28w7nyH.js"),[]),meta:{title:"移植"}}],["/zh/docs/anyui-LIVE/guide/editor/CodeViewer.html",{loader:()=>v(()=>import("./CodeViewer.html-CJ0yRzaC.js"),[]),meta:{title:"代码查看器"}}],["/zh/docs/anyui-LIVE/guide/editor/DisplayLayers.html",{loader:()=>v(()=>import("./DisplayLayers.html-BUxaKnLC.js"),[]),meta:{title:"显示图层"}}],["/zh/docs/anyui-LIVE/guide/editor/EventFlowOverview.html",{loader:()=>v(()=>import("./EventFlowOverview.html-CxcZu6_f.js"),[]),meta:{title:"事件流总览"}}],["/zh/docs/anyui-LIVE/guide/editor/HistoryPanel.html",{loader:()=>v(()=>import("./HistoryPanel.html-DLzvjyvq.js"),[]),meta:{title:"历史"}}],["/zh/docs/anyui-LIVE/guide/editor/Inspector.html",{loader:()=>v(()=>import("./Inspector.html-CLEGEHOC.js"),[]),meta:{title:"检查器"}}],["/zh/docs/anyui-LIVE/guide/editor/Navigator.html",{loader:()=>v(()=>import("./Navigator.html-_hReGZDJ.js"),[]),meta:{title:"导航栏"}}],["/zh/docs/anyui-LIVE/guide/editor/Overview.html",{loader:()=>v(()=>import("./Overview.html-DqucFUPD.js"),[]),meta:{title:"概览"}}],["/zh/docs/anyui-LIVE/guide/editor/Resource.html",{loader:()=>v(()=>import("./Resource.html-B3lLu8e-.js"),[]),meta:{title:"资源管理"}}],["/zh/docs/anyui-LIVE/guide/editor/Settings.html",{loader:()=>v(()=>import("./Settings.html-D2tANafh.js"),[]),meta:{title:"设置"}}],["/zh/docs/anyui-LIVE/guide/editor/Shortcuts.html",{loader:()=>v(()=>import("./Shortcuts.html-Do9e4iDy.js"),[]),meta:{title:"键盘快捷键"}}],["/zh/docs/anyui-LIVE/guide/editor/Statusbar.html",{loader:()=>v(()=>import("./Statusbar.html-BYkQ2-1U.js"),[]),meta:{title:"状态栏"}}],["/zh/docs/anyui-LIVE/guide/editor/Toolbar.html",{loader:()=>v(()=>import("./Toolbar.html-BxNOKwpw.js"),[]),meta:{title:"工具栏"}}],["/zh/docs/anyui-LIVE/guide/editor/canvas.html",{loader:()=>v(()=>import("./canvas.html-D87CGpaV.js"),[]),meta:{title:"画布"}}],["/zh/docs/anyui-LIVE/guide/editor/preview.html",{loader:()=>v(()=>import("./preview.html-CWNj5JBs.js"),[]),meta:{title:"预览"}}],["/404.html",{loader:()=>v(()=>import("./404.html-BSwBx21f.js"),[]),meta:{title:""}}]]);/*!
  * vue-router v4.5.1
  * (c) 2025 Eduardo San Martin Morote
  * @license MIT
  */const wt=typeof document<"u";function Il(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function hh(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&Il(e.default)}const ge=Object.assign;function Vo(e,n){const t={};for(const i in n){const o=n[i];t[i]=mn(o)?o.map(e):e(o)}return t}const Kt=()=>{},mn=Array.isArray,Cl=/#/g,ph=/&/g,gh=/\//g,mh=/=/g,fh=/\?/g,xl=/\+/g,vh=/%5B/g,yh=/%5D/g,Tl=/%5E/g,wh=/%60/g,Vl=/%7B/g,bh=/%7C/g,Al=/%7D/g,_h=/%20/g;function ma(e){return encodeURI(""+e).replace(bh,"|").replace(vh,"[").replace(yh,"]")}function Lh(e){return ma(e).replace(Vl,"{").replace(Al,"}").replace(Tl,"^")}function $o(e){return ma(e).replace(xl,"%2B").replace(_h,"+").replace(Cl,"%23").replace(ph,"%26").replace(wh,"`").replace(Vl,"{").replace(Al,"}").replace(Tl,"^")}function kh(e){return $o(e).replace(mh,"%3D")}function Eh(e){return ma(e).replace(Cl,"%23").replace(fh,"%3F")}function Sh(e){return e==null?"":Eh(e).replace(gh,"%2F")}function oi(e){try{return decodeURIComponent(""+e)}catch{}return""+e}const Ih=/\/$/,Ch=e=>e.replace(Ih,"");function Ao(e,n,t="/"){let i,o={},a="",r="";const s=n.indexOf("#");let l=n.indexOf("?");return s<l&&s>=0&&(l=-1),l>-1&&(i=n.slice(0,l),a=n.slice(l+1,s>-1?s:n.length),o=e(a)),s>-1&&(i=i||n.slice(0,s),r=n.slice(s,n.length)),i=Ah(i??n,t),{fullPath:i+(a&&"?")+a+r,path:i,query:o,hash:oi(r)}}function xh(e,n){const t=n.query?e(n.query):"";return n.path+(t&&"?")+t+(n.hash||"")}function _r(e,n){return!n||!e.toLowerCase().startsWith(n.toLowerCase())?e:e.slice(n.length)||"/"}function Th(e,n,t){const i=n.matched.length-1,o=t.matched.length-1;return i>-1&&i===o&&Vt(n.matched[i],t.matched[o])&&Rl(n.params,t.params)&&e(n.query)===e(t.query)&&n.hash===t.hash}function Vt(e,n){return(e.aliasOf||e)===(n.aliasOf||n)}function Rl(e,n){if(Object.keys(e).length!==Object.keys(n).length)return!1;for(const t in e)if(!Vh(e[t],n[t]))return!1;return!0}function Vh(e,n){return mn(e)?Lr(e,n):mn(n)?Lr(n,e):e===n}function Lr(e,n){return mn(n)?e.length===n.length&&e.every((t,i)=>t===n[i]):e.length===1&&e[0]===n}function Ah(e,n){if(e.startsWith("/"))return e;if(!e)return n;const t=n.split("/"),i=e.split("/"),o=i[i.length-1];(o===".."||o===".")&&i.push("");let a=t.length-1,r,s;for(r=0;r<i.length;r++)if(s=i[r],s!==".")if(s==="..")a>1&&a--;else break;return t.slice(0,a).join("/")+"/"+i.slice(r).join("/")}const xn={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};var ai;(function(e){e.pop="pop",e.push="push"})(ai||(ai={}));var Zt;(function(e){e.back="back",e.forward="forward",e.unknown=""})(Zt||(Zt={}));function Rh(e){if(!e)if(wt){const n=document.querySelector("base");e=n&&n.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),Ch(e)}const Oh=/^[^#]+#/;function Ph(e,n){return e.replace(Oh,"#")+n}function Dh(e,n){const t=document.documentElement.getBoundingClientRect(),i=e.getBoundingClientRect();return{behavior:n.behavior,left:i.left-t.left-(n.left||0),top:i.top-t.top-(n.top||0)}}const so=()=>({left:window.scrollX,top:window.scrollY});function zh(e){let n;if("el"in e){const t=e.el,i=typeof t=="string"&&t.startsWith("#"),o=typeof t=="string"?i?document.getElementById(t.slice(1)):document.querySelector(t):t;if(!o)return;n=Dh(o,e)}else n=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(n):window.scrollTo(n.left!=null?n.left:window.scrollX,n.top!=null?n.top:window.scrollY)}function kr(e,n){return(history.state?history.state.position-n:-1)+e}const qo=new Map;function jh(e,n){qo.set(e,n)}function Fh(e){const n=qo.get(e);return qo.delete(e),n}let Mh=()=>location.protocol+"//"+location.host;function Ol(e,n){const{pathname:t,search:i,hash:o}=n,a=e.indexOf("#");if(a>-1){let s=o.includes(e.slice(a))?e.slice(a).length:1,l=o.slice(s);return l[0]!=="/"&&(l="/"+l),_r(l,"")}return _r(t,e)+i+o}function Gh(e,n,t,i){let o=[],a=[],r=null;const s=({state:p})=>{const g=Ol(e,location),y=t.value,b=n.value;let k=0;if(p){if(t.value=g,n.value=p,r&&r===y){r=null;return}k=b?p.position-b.position:0}else i(g);o.forEach(I=>{I(t.value,y,{delta:k,type:ai.pop,direction:k?k>0?Zt.forward:Zt.back:Zt.unknown})})};function l(){r=t.value}function c(p){o.push(p);const g=()=>{const y=o.indexOf(p);y>-1&&o.splice(y,1)};return a.push(g),g}function d(){const{history:p}=window;p.state&&p.replaceState(ge({},p.state,{scroll:so()}),"")}function u(){for(const p of a)p();a=[],window.removeEventListener("popstate",s),window.removeEventListener("beforeunload",d)}return window.addEventListener("popstate",s),window.addEventListener("beforeunload",d,{passive:!0}),{pauseListeners:l,listen:c,destroy:u}}function Er(e,n,t,i=!1,o=!1){return{back:e,current:n,forward:t,replaced:i,position:window.history.length,scroll:o?so():null}}function Wh(e){const{history:n,location:t}=window,i={value:Ol(e,t)},o={value:n.state};o.value||a(i.value,{back:null,current:i.value,forward:null,position:n.length-1,replaced:!0,scroll:null},!0);function a(l,c,d){const u=e.indexOf("#"),p=u>-1?(t.host&&document.querySelector("base")?e:e.slice(u))+l:Mh()+e+l;try{n[d?"replaceState":"pushState"](c,"",p),o.value=c}catch(g){console.error(g),t[d?"replace":"assign"](p)}}function r(l,c){const d=ge({},n.state,Er(o.value.back,l,o.value.forward,!0),c,{position:o.value.position});a(l,d,!0),i.value=l}function s(l,c){const d=ge({},o.value,n.state,{forward:l,scroll:so()});a(d.current,d,!0);const u=ge({},Er(i.value,l,null),{position:d.position+1},c);a(l,u,!1),i.value=l}return{location:i,state:o,push:s,replace:r}}function Uh(e){e=Rh(e);const n=Wh(e),t=Gh(e,n.state,n.location,n.replace);function i(a,r=!0){r||t.pauseListeners(),history.go(a)}const o=ge({location:"",base:e,go:i,createHref:Ph.bind(null,e)},n,t);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>n.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>n.state.value}),o}function Nh(e){return typeof e=="string"||e&&typeof e=="object"}function Pl(e){return typeof e=="string"||typeof e=="symbol"}const Dl=Symbol("");var Sr;(function(e){e[e.aborted=4]="aborted",e[e.cancelled=8]="cancelled",e[e.duplicated=16]="duplicated"})(Sr||(Sr={}));function At(e,n){return ge(new Error,{type:e,[Dl]:!0},n)}function In(e,n){return e instanceof Error&&Dl in e&&(n==null||!!(e.type&n))}const Ir="[^/]+?",Hh={sensitive:!1,strict:!1,start:!0,end:!0},Bh=/[.+*?^${}()[\]/\\]/g;function $h(e,n){const t=ge({},Hh,n),i=[];let o=t.start?"^":"";const a=[];for(const c of e){const d=c.length?[]:[90];t.strict&&!c.length&&(o+="/");for(let u=0;u<c.length;u++){const p=c[u];let g=40+(t.sensitive?.25:0);if(p.type===0)u||(o+="/"),o+=p.value.replace(Bh,"\\$&"),g+=40;else if(p.type===1){const{value:y,repeatable:b,optional:k,regexp:I}=p;a.push({name:y,repeatable:b,optional:k});const S=I||Ir;if(S!==Ir){g+=10;try{new RegExp(`(${S})`)}catch(w){throw new Error(`Invalid custom RegExp for param "${y}" (${S}): `+w.message)}}let m=b?`((?:${S})(?:/(?:${S}))*)`:`(${S})`;u||(m=k&&c.length<2?`(?:/${m})`:"/"+m),k&&(m+="?"),o+=m,g+=20,k&&(g+=-8),b&&(g+=-20),S===".*"&&(g+=-50)}d.push(g)}i.push(d)}if(t.strict&&t.end){const c=i.length-1;i[c][i[c].length-1]+=.7000000000000001}t.strict||(o+="/?"),t.end?o+="$":t.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const r=new RegExp(o,t.sensitive?"":"i");function s(c){const d=c.match(r),u={};if(!d)return null;for(let p=1;p<d.length;p++){const g=d[p]||"",y=a[p-1];u[y.name]=g&&y.repeatable?g.split("/"):g}return u}function l(c){let d="",u=!1;for(const p of e){(!u||!d.endsWith("/"))&&(d+="/"),u=!1;for(const g of p)if(g.type===0)d+=g.value;else if(g.type===1){const{value:y,repeatable:b,optional:k}=g,I=y in c?c[y]:"";if(mn(I)&&!b)throw new Error(`Provided param "${y}" is an array but it is not repeatable (* or + modifiers)`);const S=mn(I)?I.join("/"):I;if(!S)if(k)p.length<2&&(d.endsWith("/")?d=d.slice(0,-1):u=!0);else throw new Error(`Missing required param "${y}"`);d+=S}}return d||"/"}return{re:r,score:i,keys:a,parse:s,stringify:l}}function qh(e,n){let t=0;for(;t<e.length&&t<n.length;){const i=n[t]-e[t];if(i)return i;t++}return e.length<n.length?e.length===1&&e[0]===80?-1:1:e.length>n.length?n.length===1&&n[0]===80?1:-1:0}function zl(e,n){let t=0;const i=e.score,o=n.score;for(;t<i.length&&t<o.length;){const a=qh(i[t],o[t]);if(a)return a;t++}if(Math.abs(o.length-i.length)===1){if(Cr(i))return 1;if(Cr(o))return-1}return o.length-i.length}function Cr(e){const n=e[e.length-1];return e.length>0&&n[n.length-1]<0}const Kh={type:0,value:""},Zh=/[a-zA-Z0-9_]/;function Yh(e){if(!e)return[[]];if(e==="/")return[[Kh]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function n(g){throw new Error(`ERR (${t})/"${c}": ${g}`)}let t=0,i=t;const o=[];let a;function r(){a&&o.push(a),a=[]}let s=0,l,c="",d="";function u(){c&&(t===0?a.push({type:0,value:c}):t===1||t===2||t===3?(a.length>1&&(l==="*"||l==="+")&&n(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),a.push({type:1,value:c,regexp:d,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):n("Invalid state to consume buffer"),c="")}function p(){c+=l}for(;s<e.length;){if(l=e[s++],l==="\\"&&t!==2){i=t,t=4;continue}switch(t){case 0:l==="/"?(c&&u(),r()):l===":"?(u(),t=1):p();break;case 4:p(),t=i;break;case 1:l==="("?t=2:Zh.test(l)?p():(u(),t=0,l!=="*"&&l!=="?"&&l!=="+"&&s--);break;case 2:l===")"?d[d.length-1]=="\\"?d=d.slice(0,-1)+l:t=3:d+=l;break;case 3:u(),t=0,l!=="*"&&l!=="?"&&l!=="+"&&s--,d="";break;default:n("Unknown state");break}}return t===2&&n(`Unfinished custom RegExp for param "${c}"`),u(),r(),o}function Jh(e,n,t){const i=$h(Yh(e.path),t),o=ge(i,{record:e,parent:n,children:[],alias:[]});return n&&!o.record.aliasOf==!n.record.aliasOf&&n.children.push(o),o}function Qh(e,n){const t=[],i=new Map;n=Ar({strict:!1,end:!0,sensitive:!1},n);function o(u){return i.get(u)}function a(u,p,g){const y=!g,b=Tr(u);b.aliasOf=g&&g.record;const k=Ar(n,u),I=[b];if("alias"in u){const w=typeof u.alias=="string"?[u.alias]:u.alias;for(const M of w)I.push(Tr(ge({},b,{components:g?g.record.components:b.components,path:M,aliasOf:g?g.record:b})))}let S,m;for(const w of I){const{path:M}=w;if(p&&M[0]!=="/"){const Q=p.record.path,D=Q[Q.length-1]==="/"?"":"/";w.path=p.record.path+(M&&D+M)}if(S=Jh(w,p,k),g?g.alias.push(S):(m=m||S,m!==S&&m.alias.push(S),y&&u.name&&!Vr(S)&&r(u.name)),jl(S)&&l(S),b.children){const Q=b.children;for(let D=0;D<Q.length;D++)a(Q[D],S,g&&g.children[D])}g=g||S}return m?()=>{r(m)}:Kt}function r(u){if(Pl(u)){const p=i.get(u);p&&(i.delete(u),t.splice(t.indexOf(p),1),p.children.forEach(r),p.alias.forEach(r))}else{const p=t.indexOf(u);p>-1&&(t.splice(p,1),u.record.name&&i.delete(u.record.name),u.children.forEach(r),u.alias.forEach(r))}}function s(){return t}function l(u){const p=np(u,t);t.splice(p,0,u),u.record.name&&!Vr(u)&&i.set(u.record.name,u)}function c(u,p){let g,y={},b,k;if("name"in u&&u.name){if(g=i.get(u.name),!g)throw At(1,{location:u});k=g.record.name,y=ge(xr(p.params,g.keys.filter(m=>!m.optional).concat(g.parent?g.parent.keys.filter(m=>m.optional):[]).map(m=>m.name)),u.params&&xr(u.params,g.keys.map(m=>m.name))),b=g.stringify(y)}else if(u.path!=null)b=u.path,g=t.find(m=>m.re.test(b)),g&&(y=g.parse(b),k=g.record.name);else{if(g=p.name?i.get(p.name):t.find(m=>m.re.test(p.path)),!g)throw At(1,{location:u,currentLocation:p});k=g.record.name,y=ge({},p.params,u.params),b=g.stringify(y)}const I=[];let S=g;for(;S;)I.unshift(S.record),S=S.parent;return{name:k,path:b,params:y,matched:I,meta:ep(I)}}e.forEach(u=>a(u));function d(){t.length=0,i.clear()}return{addRoute:a,resolve:c,removeRoute:r,clearRoutes:d,getRoutes:s,getRecordMatcher:o}}function xr(e,n){const t={};for(const i of n)i in e&&(t[i]=e[i]);return t}function Tr(e){const n={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Xh(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(n,"mods",{value:{}}),n}function Xh(e){const n={},t=e.props||!1;if("component"in e)n.default=t;else for(const i in e.components)n[i]=typeof t=="object"?t[i]:t;return n}function Vr(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function ep(e){return e.reduce((n,t)=>ge(n,t.meta),{})}function Ar(e,n){const t={};for(const i in e)t[i]=i in n?n[i]:e[i];return t}function np(e,n){let t=0,i=n.length;for(;t!==i;){const a=t+i>>1;zl(e,n[a])<0?i=a:t=a+1}const o=tp(e);return o&&(i=n.lastIndexOf(o,i-1)),i}function tp(e){let n=e;for(;n=n.parent;)if(jl(n)&&zl(e,n)===0)return n}function jl({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function ip(e){const n={};if(e===""||e==="?")return n;const i=(e[0]==="?"?e.slice(1):e).split("&");for(let o=0;o<i.length;++o){const a=i[o].replace(xl," "),r=a.indexOf("="),s=oi(r<0?a:a.slice(0,r)),l=r<0?null:oi(a.slice(r+1));if(s in n){let c=n[s];mn(c)||(c=n[s]=[c]),c.push(l)}else n[s]=l}return n}function Rr(e){let n="";for(let t in e){const i=e[t];if(t=kh(t),i==null){i!==void 0&&(n+=(n.length?"&":"")+t);continue}(mn(i)?i.map(a=>a&&$o(a)):[i&&$o(i)]).forEach(a=>{a!==void 0&&(n+=(n.length?"&":"")+t,a!=null&&(n+="="+a))})}return n}function op(e){const n={};for(const t in e){const i=e[t];i!==void 0&&(n[t]=mn(i)?i.map(o=>o==null?null:""+o):i==null?i:""+i)}return n}const ap=Symbol(""),Or=Symbol(""),lo=Symbol(""),fa=Symbol(""),Ko=Symbol("");function Mt(){let e=[];function n(i){return e.push(i),()=>{const o=e.indexOf(i);o>-1&&e.splice(o,1)}}function t(){e=[]}return{add:n,list:()=>e.slice(),reset:t}}function $n(e,n,t,i,o,a=r=>r()){const r=i&&(i.enterCallbacks[o]=i.enterCallbacks[o]||[]);return()=>new Promise((s,l)=>{const c=p=>{p===!1?l(At(4,{from:t,to:n})):p instanceof Error?l(p):Nh(p)?l(At(2,{from:n,to:p})):(r&&i.enterCallbacks[o]===r&&typeof p=="function"&&r.push(p),s())},d=a(()=>e.call(i&&i.instances[o],n,t,c));let u=Promise.resolve(d);e.length<3&&(u=u.then(c)),u.catch(p=>l(p))})}function Ro(e,n,t,i,o=a=>a()){const a=[];for(const r of e)for(const s in r.components){let l=r.components[s];if(!(n!=="beforeRouteEnter"&&!r.instances[s]))if(Il(l)){const d=(l.__vccOpts||l)[n];d&&a.push($n(d,t,i,r,s,o))}else{let c=l();a.push(()=>c.then(d=>{if(!d)throw new Error(`Couldn't resolve component "${s}" at "${r.path}"`);const u=hh(d)?d.default:d;r.mods[s]=d,r.components[s]=u;const g=(u.__vccOpts||u)[n];return g&&$n(g,t,i,r,s,o)()}))}}return a}function Pr(e){const n=Ue(lo),t=Ue(fa),i=O(()=>{const l=J(e.to);return n.resolve(l)}),o=O(()=>{const{matched:l}=i.value,{length:c}=l,d=l[c-1],u=t.matched;if(!d||!u.length)return-1;const p=u.findIndex(Vt.bind(null,d));if(p>-1)return p;const g=Dr(l[c-2]);return c>1&&Dr(d)===g&&u[u.length-1].path!==g?u.findIndex(Vt.bind(null,l[c-2])):p}),a=O(()=>o.value>-1&&dp(t.params,i.value.params)),r=O(()=>o.value>-1&&o.value===t.matched.length-1&&Rl(t.params,i.value.params));function s(l={}){if(cp(l)){const c=n[J(e.replace)?"replace":"push"](J(e.to)).catch(Kt);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:i,href:O(()=>i.value.href),isActive:a,isExactActive:r,navigate:s}}function rp(e){return e.length===1?e[0]:e}const sp=ce({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Pr,setup(e,{slots:n}){const t=ut(Pr(e)),{options:i}=Ue(lo),o=O(()=>({[zr(e.activeClass,i.linkActiveClass,"router-link-active")]:t.isActive,[zr(e.exactActiveClass,i.linkExactActiveClass,"router-link-exact-active")]:t.isExactActive}));return()=>{const a=n.default&&rp(n.default(t));return e.custom?a:K("a",{"aria-current":t.isExactActive?e.ariaCurrentValue:null,href:t.href,onClick:t.navigate,class:o.value},a)}}}),lp=sp;function cp(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const n=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(n))return}return e.preventDefault&&e.preventDefault(),!0}}function dp(e,n){for(const t in n){const i=n[t],o=e[t];if(typeof i=="string"){if(i!==o)return!1}else if(!mn(o)||o.length!==i.length||i.some((a,r)=>a!==o[r]))return!1}return!0}function Dr(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const zr=(e,n,t)=>e??n??t,up=ce({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:n,slots:t}){const i=Ue(Ko),o=O(()=>e.route||i.value),a=Ue(Or,0),r=O(()=>{let c=J(a);const{matched:d}=o.value;let u;for(;(u=d[c])&&!u.components;)c++;return c}),s=O(()=>o.value.matched[r.value]);Kn(Or,O(()=>r.value+1)),Kn(ap,s),Kn(Ko,o);const l=Pe();return Ke(()=>[l.value,s.value,e.name],([c,d,u],[p,g,y])=>{d&&(d.instances[u]=c,g&&g!==d&&c&&c===p&&(d.leaveGuards.size||(d.leaveGuards=g.leaveGuards),d.updateGuards.size||(d.updateGuards=g.updateGuards))),c&&d&&(!g||!Vt(d,g)||!p)&&(d.enterCallbacks[u]||[]).forEach(b=>b(c))},{flush:"post"}),()=>{const c=o.value,d=e.name,u=s.value,p=u&&u.components[d];if(!p)return jr(t.default,{Component:p,route:c});const g=u.props[d],y=g?g===!0?c.params:typeof g=="function"?g(c):g:null,k=K(p,ge({},y,n,{onVnodeUnmounted:I=>{I.component.isUnmounted&&(u.instances[d]=null)},ref:l}));return jr(t.default,{Component:k,route:c})||k}}});function jr(e,n){if(!e)return null;const t=e(n);return t.length===1?t[0]:t}const hp=up;function pp(e){const n=Qh(e.routes,e),t=e.parseQuery||ip,i=e.stringifyQuery||Rr,o=e.history,a=Mt(),r=Mt(),s=Mt(),l=_e(xn);let c=xn;wt&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const d=Vo.bind(null,x=>""+x),u=Vo.bind(null,Sh),p=Vo.bind(null,oi);function g(x,Z){let $,X;return Pl(x)?($=n.getRecordMatcher(x),X=Z):X=x,n.addRoute(X,$)}function y(x){const Z=n.getRecordMatcher(x);Z&&n.removeRoute(Z)}function b(){return n.getRoutes().map(x=>x.record)}function k(x){return!!n.getRecordMatcher(x)}function I(x,Z){if(Z=ge({},Z||l.value),typeof x=="string"){const f=Ao(t,x,Z.path),_=n.resolve({path:f.path},Z),R=o.createHref(f.fullPath);return ge(f,_,{params:p(_.params),hash:oi(f.hash),redirectedFrom:void 0,href:R})}let $;if(x.path!=null)$=ge({},x,{path:Ao(t,x.path,Z.path).path});else{const f=ge({},x.params);for(const _ in f)f[_]==null&&delete f[_];$=ge({},x,{params:u(f)}),Z.params=u(Z.params)}const X=n.resolve($,Z),ue=x.hash||"";X.params=d(p(X.params));const ye=xh(i,ge({},x,{hash:Lh(ue),path:X.path})),h=o.createHref(ye);return ge({fullPath:ye,hash:ue,query:i===Rr?op(x.query):x.query||{}},X,{redirectedFrom:void 0,href:h})}function S(x){return typeof x=="string"?Ao(t,x,l.value.path):ge({},x)}function m(x,Z){if(c!==x)return At(8,{from:Z,to:x})}function w(x){return D(x)}function M(x){return w(ge(S(x),{replace:!0}))}function Q(x){const Z=x.matched[x.matched.length-1];if(Z&&Z.redirect){const{redirect:$}=Z;let X=typeof $=="function"?$(x):$;return typeof X=="string"&&(X=X.includes("?")||X.includes("#")?X=S(X):{path:X},X.params={}),ge({query:x.query,hash:x.hash,params:X.path!=null?{}:x.params},X)}}function D(x,Z){const $=c=I(x),X=l.value,ue=x.state,ye=x.force,h=x.replace===!0,f=Q($);if(f)return D(ge(S(f),{state:typeof f=="object"?ge({},ue,f.state):ue,force:ye,replace:h}),Z||$);const _=$;_.redirectedFrom=Z;let R;return!ye&&Th(i,X,$)&&(R=At(16,{to:_,from:X}),je(X,X,!0,!1)),(R?Promise.resolve(R):P(_,X)).catch(C=>In(C)?In(C,2)?C:Ae(C):B(C,_,X)).then(C=>{if(C){if(In(C,2))return D(ge({replace:h},S(C.to),{state:typeof C.to=="object"?ge({},ue,C.to.state):ue,force:ye}),Z||_)}else C=L(_,X,!0,h,ue);return H(_,X,C),C})}function E(x,Z){const $=m(x,Z);return $?Promise.reject($):Promise.resolve()}function V(x){const Z=Un.values().next().value;return Z&&typeof Z.runWithContext=="function"?Z.runWithContext(x):x()}function P(x,Z){let $;const[X,ue,ye]=gp(x,Z);$=Ro(X.reverse(),"beforeRouteLeave",x,Z);for(const f of X)f.leaveGuards.forEach(_=>{$.push($n(_,x,Z))});const h=E.bind(null,x,Z);return $.push(h),Qe($).then(()=>{$=[];for(const f of a.list())$.push($n(f,x,Z));return $.push(h),Qe($)}).then(()=>{$=Ro(ue,"beforeRouteUpdate",x,Z);for(const f of ue)f.updateGuards.forEach(_=>{$.push($n(_,x,Z))});return $.push(h),Qe($)}).then(()=>{$=[];for(const f of ye)if(f.beforeEnter)if(mn(f.beforeEnter))for(const _ of f.beforeEnter)$.push($n(_,x,Z));else $.push($n(f.beforeEnter,x,Z));return $.push(h),Qe($)}).then(()=>(x.matched.forEach(f=>f.enterCallbacks={}),$=Ro(ye,"beforeRouteEnter",x,Z,V),$.push(h),Qe($))).then(()=>{$=[];for(const f of r.list())$.push($n(f,x,Z));return $.push(h),Qe($)}).catch(f=>In(f,8)?f:Promise.reject(f))}function H(x,Z,$){s.list().forEach(X=>V(()=>X(x,Z,$)))}function L(x,Z,$,X,ue){const ye=m(x,Z);if(ye)return ye;const h=Z===xn,f=wt?history.state:{};$&&(X||h?o.replace(x.fullPath,ge({scroll:h&&f&&f.scroll},ue)):o.push(x.fullPath,ue)),l.value=x,je(x,Z,$,h),Ae()}let z;function j(){z||(z=o.listen((x,Z,$)=>{if(!vn.listening)return;const X=I(x),ue=Q(X);if(ue){D(ge(ue,{replace:!0,force:!0}),X).catch(Kt);return}c=X;const ye=l.value;wt&&jh(kr(ye.fullPath,$.delta),so()),P(X,ye).catch(h=>In(h,12)?h:In(h,2)?(D(ge(S(h.to),{force:!0}),X).then(f=>{In(f,20)&&!$.delta&&$.type===ai.pop&&o.go(-1,!1)}).catch(Kt),Promise.reject()):($.delta&&o.go(-$.delta,!1),B(h,X,ye))).then(h=>{h=h||L(X,ye,!1),h&&($.delta&&!In(h,8)?o.go(-$.delta,!1):$.type===ai.pop&&In(h,20)&&o.go(-1,!1)),H(X,ye,h)}).catch(Kt)}))}let U=Mt(),T=Mt(),ee;function B(x,Z,$){Ae(x);const X=T.list();return X.length?X.forEach(ue=>ue(x,Z,$)):console.error(x),Promise.reject(x)}function de(){return ee&&l.value!==xn?Promise.resolve():new Promise((x,Z)=>{U.add([x,Z])})}function Ae(x){return ee||(ee=!x,j(),U.list().forEach(([Z,$])=>x?$(x):Z()),U.reset()),x}function je(x,Z,$,X){const{scrollBehavior:ue}=e;if(!wt||!ue)return Promise.resolve();const ye=!$&&Fh(kr(x.fullPath,0))||(X||!$)&&history.state&&history.state.scroll||null;return hi().then(()=>ue(x,Z,ye)).then(h=>h&&zh(h)).catch(h=>B(h,x,Z))}const He=x=>o.go(x);let Wn;const Un=new Set,vn={currentRoute:l,listening:!0,addRoute:g,removeRoute:y,clearRoutes:n.clearRoutes,hasRoute:k,getRoutes:b,resolve:I,options:e,push:w,replace:M,go:He,back:()=>He(-1),forward:()=>He(1),beforeEach:a.add,beforeResolve:r.add,afterEach:s.add,onError:T.add,isReady:de,install(x){const Z=this;x.component("RouterLink",lp),x.component("RouterView",hp),x.config.globalProperties.$router=Z,Object.defineProperty(x.config.globalProperties,"$route",{enumerable:!0,get:()=>J(l)}),wt&&!Wn&&l.value===xn&&(Wn=!0,w(o.location).catch(ue=>{}));const $={};for(const ue in xn)Object.defineProperty($,ue,{get:()=>l.value[ue],enumerable:!0});x.provide(lo,Z),x.provide(fa,As($)),x.provide(Ko,l);const X=x.unmount;Un.add(x),x.unmount=function(){Un.delete(x),Un.size<1&&(c=xn,z&&z(),z=null,l.value=xn,Wn=!1,ee=!1),X()}}};function Qe(x){return x.reduce((Z,$)=>Z.then(()=>V($)),Promise.resolve())}return vn}function gp(e,n){const t=[],i=[],o=[],a=Math.max(n.matched.length,e.matched.length);for(let r=0;r<a;r++){const s=n.matched[r];s&&(e.matched.find(c=>Vt(c,s))?i.push(s):t.push(s));const l=e.matched[r];l&&(n.matched.find(c=>Vt(c,l))||o.push(l))}return[t,i,o]}function pt(){return Ue(lo)}function gt(e){return Ue(fa)}var va=Symbol(""),fn=()=>{const e=Ue(va);if(!e)throw new Error("useClientData() is called without provider.");return e},mp=()=>fn().pageComponent,ya=()=>fn().pageData,vi=()=>fn().pageFrontmatter,fp=()=>fn().pageHead,wa=()=>fn().pageLang,vp=()=>fn().pageLayout,Fl=()=>fn().routeLocale,Ml=()=>fn().routePath,yp=()=>fn().routes,wp=()=>fn().siteData,zi=_e([]),yi=e=>{zi.value.push(e),oo(()=>{zi.value=zi.value.filter(n=>n!==e)})},bp=Symbol(""),Zo=_e(dh),It=_e(uh),Gl=(e,n)=>{const t=eh(e,n);if(It.value[t])return t;const i=encodeURI(t);if(It.value[i])return i;const o=Zo.value[t]||Zo.value[i];return o||t},ri=(e,n)=>{const{pathname:t,hashAndQueries:i}=kl(e),o=Gl(t,n),a=o+i;return It.value[o]?{...It.value[o],path:a,notFound:!1}:{...It.value["/404.html"],path:a,notFound:!0}},_p=(e,n)=>{const{pathname:t,hashAndQueries:i}=kl(e);return Gl(t,n)+i},Lp=e=>{if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget){const n=e.currentTarget.getAttribute("target");if(n!=null&&n.match(/\b_blank\b/i))return}return e.preventDefault(),!0}},co=ce({name:"RouteLink",props:{to:{type:String,required:!0},active:Boolean,activeClass:{type:String,default:"route-link-active"}},slots:Object,setup(e,{slots:n}){const t=pt(),i=gt(),o=O(()=>e.to.startsWith("#")||e.to.startsWith("?")?e.to:`/${_p(e.to,i.path).substring(1)}`);return()=>K("a",{class:["route-link",{[e.activeClass]:e.active}],href:o.value,onClick:(a={})=>{Lp(a)&&t.push(e.to).catch()}},n.default())}}),kp=ce({name:"AutoLink",props:{config:{type:Object,required:!0}},slots:Object,setup(e,{slots:n}){const t=Ds(e,"config"),i=gt(),o=wp(),a=O(()=>mi(t.value.link)),r=O(()=>t.value.target||(a.value?"_blank":void 0)),s=O(()=>r.value==="_blank"),l=O(()=>!a.value&&!s.value),c=O(()=>t.value.rel||(s.value?"noopener noreferrer":null)),d=O(()=>t.value.ariaLabel??t.value.text),u=O(()=>{if(t.value.exact)return!1;const g=Object.keys(o.value.locales);return g.length?g.every(y=>y!==t.value.link):t.value.link!=="/"}),p=O(()=>l.value?t.value.activeMatch?(t.value.activeMatch instanceof RegExp?t.value.activeMatch:new RegExp(t.value.activeMatch,"u")).test(i.path):u.value?i.path.startsWith(t.value.link):i.path===t.value.link:!1);return()=>{const{before:g,after:y,default:b}=n,k=(b==null?void 0:b(t.value))??[g==null?void 0:g(t.value),t.value.text,y==null?void 0:y(t.value)];return l.value?K(co,{class:"auto-link",to:t.value.link,active:p.value,"aria-label":d.value},()=>k):K("a",{class:"auto-link external-link",href:t.value.link,"aria-label":d.value,rel:c.value,target:r.value},k)}}}),ba=ce({name:"ClientOnly",setup(e,n){const t=Pe(!1);return nn(()=>{t.value=!0}),()=>{var i,o;return t.value?(o=(i=n.slots).default)==null?void 0:o.call(i):null}}}),Ii=e=>{zi.value.forEach(n=>n(e))},_a=ce({name:"Content",props:{path:{type:String,required:!1,default:""}},setup(e){const n=mp(),t=O(()=>{if(!e.path)return n.value;const o=ri(e.path);return wd(async()=>o.loader().then(({comp:a})=>a))}),i=vi();return Ke(i,()=>{Ii("updated")},{deep:!0,flush:"post"}),()=>K(t.value,{onVnodeMounted:()=>{Ii("mounted")},onVnodeUpdated:()=>{Ii("updated")},onVnodeBeforeUnmount:()=>{Ii("beforeUnmount")}})}}),Ep="Layout",Sp="en-US",tt=ut({resolveLayouts:e=>e.reduce((n,t)=>({...n,...t.layouts}),{}),resolvePageHead:(e,n,t)=>{const i=un(n.description)?n.description:t.description,o=[...Array.isArray(n.head)?n.head:[],...t.head,["title",{},e],["meta",{name:"description",content:i}]];return rh(o)},resolvePageHeadTitle:(e,n)=>[e.title,n.title].filter(t=>!!t).join(" | "),resolvePageLang:(e,n)=>e.lang||n.lang||Sp,resolvePageLayout:(e,n)=>{const t=un(e.frontmatter.layout)?e.frontmatter.layout:Ep;if(!n[t])throw new Error(`[vuepress] Cannot resolve layout: ${t}`);return n[t]},resolveRouteLocale:(e,n)=>nh(e,decodeURI(n)),resolveSiteLocaleData:({base:e,locales:n,...t},i)=>{var o;return{...t,...n[i],head:[...((o=n[i])==null?void 0:o.head)??[],...t.head]}}}),kn=(e={})=>e,La=e=>fi(e)?e:`/${Sl(e)}`,Ip=Object.defineProperty,Cp=(e,n)=>{for(var t in n)Ip(e,t,{get:n[t],enumerable:!0})},xp={};Cp(xp,{COMPONENT_STATE_TYPE:()=>Tp,INSPECTOR_ID:()=>Vp,INSPECTOR_LABEL:()=>Ap,INSPECTOR_NODES:()=>Rp,INSPECTOR_STATE_SECTION_NAME:()=>Op,PLUGIN_ID:()=>Wl,PLUGIN_LABEL:()=>ka});var Wl="org.vuejs.vuepress",ka="VuePress",Tp=ka,Vp=Wl,Ap=ka,Fr={id:"INTERNAL",label:"Internal",keys:["layouts","routes","redirects"]},Mr={id:"SITE",label:"Site",keys:["siteData","siteLocaleData"]},Gr={id:"ROUTE",label:"Route",keys:["routePath","routeLocale"]},Wr={id:"PAGE",label:"Page",keys:["pageData","pageFrontmatter","pageLang","pageHead","pageHeadTitle","pageLayout","pageComponent"]},Rp={[Fr.id]:Fr,[Mr.id]:Mr,[Gr.id]:Gr,[Wr.id]:Wr},Op="State";function uo(e){return gs()?(Vc(e),!0):!1}const Ct=new WeakMap,Ul=(...e)=>{var n;const t=e[0],i=(n=Gn())==null?void 0:n.proxy;if(i==null&&!Xs())throw new Error("injectLocal must be called in setup");return i&&Ct.has(i)&&t in Ct.get(i)?Ct.get(i)[t]:Ue(...e)};function Pp(e,n){var t;const i=(t=Gn())==null?void 0:t.proxy;if(i==null)throw new Error("provideLocal must be called in setup");Ct.has(i)||Ct.set(i,Object.create(null));const o=Ct.get(i);return o[e]=n,Kn(e,n)}const Ea=typeof window<"u"&&typeof document<"u";typeof WorkerGlobalScope<"u"&&globalThis instanceof WorkerGlobalScope;const Dp=e=>e!=null,zp=Object.prototype.toString,jp=e=>zp.call(e)==="[object Object]",ht=()=>{};function Fp(...e){if(e.length!==1)return Ds(...e);const n=e[0];return typeof n=="function"?no(Ps(()=>({get:n,set:ht}))):Pe(n)}function Sa(e,n){function t(...i){return new Promise((o,a)=>{Promise.resolve(e(()=>n.apply(this,i),{fn:n,thisArg:this,args:i})).then(o).catch(a)})}return t}const Nl=e=>e();function Mp(e,n={}){let t,i,o=ht;const a=l=>{clearTimeout(l),o(),o=ht};let r;return l=>{const c=ve(e),d=ve(n.maxWait);return t&&a(t),c<=0||d!==void 0&&d<=0?(i&&(a(i),i=void 0),Promise.resolve(l())):new Promise((u,p)=>{o=n.rejectOnCancel?p:u,r=l,d&&!i&&(i=setTimeout(()=>{t&&a(t),i=void 0,u(r())},d)),t=setTimeout(()=>{i&&a(i),i=void 0,u(l())},c)})}}function Gp(...e){let n=0,t,i=!0,o=ht,a,r,s,l,c;!Oe(e[0])&&typeof e[0]=="object"?{delay:r,trailing:s=!0,leading:l=!0,rejectOnCancel:c=!1}=e[0]:[r,s=!0,l=!0,c=!1]=e;const d=()=>{t&&(clearTimeout(t),t=void 0,o(),o=ht)};return p=>{const g=ve(r),y=Date.now()-n,b=()=>a=p();return d(),g<=0?(n=Date.now(),b()):(y>g&&(l||!i)?(n=Date.now(),b()):s&&(a=new Promise((k,I)=>{o=c?I:k,t=setTimeout(()=>{n=Date.now(),i=!0,k(b()),d()},Math.max(0,g-y))})),!l&&!t&&(t=setTimeout(()=>i=!0,g)),i=!1,a)}}function Wp(e=Nl,n={}){const{initialState:t="active"}=n,i=Fp(t==="active");function o(){i.value=!1}function a(){i.value=!0}const r=(...s)=>{i.value&&e(...s)};return{isActive:no(i),pause:o,resume:a,eventFilter:r}}function Up(e){let n;function t(){return n||(n=e()),n}return t.reset=async()=>{const i=n;n=void 0,i&&await i},t}function Ur(e){return e.endsWith("rem")?Number.parseFloat(e)*16:Number.parseFloat(e)}function Yt(e){return Array.isArray(e)?e:[e]}function Np(e){return Gn()}function Hl(e,n=200,t={}){return Sa(Mp(n,t),e)}function Hp(e,n=200,t=!1,i=!0,o=!1){return Sa(Gp(n,t,i,o),e)}function Bp(e,n,t={}){const{eventFilter:i=Nl,...o}=t;return Ke(e,Sa(i,n),o)}function $p(e,n,t={}){const{eventFilter:i,initialState:o="active",...a}=t,{eventFilter:r,pause:s,resume:l,isActive:c}=Wp(i,{initialState:o});return{stop:Bp(e,n,{...a,eventFilter:r}),pause:s,resume:l,isActive:c}}function ho(e,n=!0,t){Np()?nn(e,t):n?e():hi(e)}function qp(e,n,t={}){const{immediate:i=!0,immediateCallback:o=!1}=t,a=_e(!1);let r;function s(){r&&(clearTimeout(r),r=void 0)}function l(){a.value=!1,s()}function c(...d){o&&e(),s(),a.value=!0,r=setTimeout(()=>{a.value=!1,r=void 0,e(...d)},ve(n))}return i&&(a.value=!0,Ea&&c()),uo(l),{isPending:Yc(a),start:c,stop:l}}function Ia(e=!1,n={}){const{truthyValue:t=!0,falsyValue:i=!1}=n,o=Oe(e),a=_e(e);function r(s){if(arguments.length)return a.value=s,a.value;{const l=ve(t);return a.value=a.value===l?ve(i):l,a.value}}return o?r:[a,r]}function Ca(e,n,t){return Ke(e,n,{...t,immediate:!0})}const Ln=Ea?window:void 0,Bl=Ea?window.navigator:void 0;function On(e){var n;const t=ve(e);return(n=t==null?void 0:t.$el)!=null?n:t}function Ne(...e){const n=[],t=()=>{n.forEach(s=>s()),n.length=0},i=(s,l,c,d)=>(s.addEventListener(l,c,d),()=>s.removeEventListener(l,c,d)),o=O(()=>{const s=Yt(ve(e[0])).filter(l=>l!=null);return s.every(l=>typeof l!="string")?s:void 0}),a=Ca(()=>{var s,l;return[(l=(s=o.value)==null?void 0:s.map(c=>On(c)))!=null?l:[Ln].filter(c=>c!=null),Yt(ve(o.value?e[1]:e[0])),Yt(J(o.value?e[2]:e[1])),ve(o.value?e[3]:e[2])]},([s,l,c,d])=>{if(t(),!(s!=null&&s.length)||!(l!=null&&l.length)||!(c!=null&&c.length))return;const u=jp(d)?{...d}:d;n.push(...s.flatMap(p=>l.flatMap(g=>c.map(y=>i(p,g,y,u)))))},{flush:"post"}),r=()=>{a(),t()};return uo(t),r}function Kp(){const e=_e(!1),n=Gn();return n&&nn(()=>{e.value=!0},n),e}function wi(e){const n=Kp();return O(()=>(n.value,!!e()))}function Zp(e,n,t={}){const{window:i=Ln,...o}=t;let a;const r=wi(()=>i&&"MutationObserver"in i),s=()=>{a&&(a.disconnect(),a=void 0)},l=O(()=>{const p=ve(e),g=Yt(p).map(On).filter(Dp);return new Set(g)}),c=Ke(l,p=>{s(),r.value&&p.size&&(a=new MutationObserver(n),p.forEach(g=>a.observe(g,o)))},{immediate:!0,flush:"post"}),d=()=>a==null?void 0:a.takeRecords(),u=()=>{c(),s()};return uo(u),{isSupported:r,stop:u,takeRecords:d}}const Yp=Symbol("vueuse-ssr-width");function Jp(){const e=Xs()?Ul(Yp,null):null;return typeof e=="number"?e:void 0}function xa(e,n={}){const{window:t=Ln,ssrWidth:i=Jp()}=n,o=wi(()=>t&&"matchMedia"in t&&typeof t.matchMedia=="function"),a=_e(typeof i=="number"),r=_e(),s=_e(!1),l=c=>{s.value=c.matches};return Xd(()=>{if(a.value){a.value=!o.value;const c=ve(e).split(",");s.value=c.some(d=>{const u=d.includes("not all"),p=d.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),g=d.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);let y=!!(p||g);return p&&y&&(y=i>=Ur(p[1])),g&&y&&(y=i<=Ur(g[1])),u?!y:y});return}o.value&&(r.value=t.matchMedia(ve(e)),s.value=r.value.matches)}),Ne(r,"change",l,{passive:!0}),O(()=>s.value)}function Nr(e,n={}){const{controls:t=!1,navigator:i=Bl}=n,o=wi(()=>i&&"permissions"in i),a=_e(),r=typeof e=="string"?{name:e}:e,s=_e(),l=()=>{var d,u;s.value=(u=(d=a.value)==null?void 0:d.state)!=null?u:"prompt"};Ne(a,"change",l,{passive:!0});const c=Up(async()=>{if(o.value){if(!a.value)try{a.value=await i.permissions.query(r)}catch{a.value=void 0}finally{l()}if(t)return pe(a.value)}});return c(),t?{state:s,isSupported:o,query:c}:s}function Qp(e={}){const{navigator:n=Bl,read:t=!1,source:i,copiedDuring:o=1500,legacy:a=!1}=e,r=wi(()=>n&&"clipboard"in n),s=Nr("clipboard-read"),l=Nr("clipboard-write"),c=O(()=>r.value||a),d=_e(""),u=_e(!1),p=qp(()=>u.value=!1,o,{immediate:!1});async function g(){let S=!(r.value&&I(s.value));if(!S)try{d.value=await n.clipboard.readText()}catch{S=!0}S&&(d.value=k())}c.value&&t&&Ne(["copy","cut"],g,{passive:!0});async function y(S=ve(i)){if(c.value&&S!=null){let m=!(r.value&&I(l.value));if(!m)try{await n.clipboard.writeText(S)}catch{m=!0}m&&b(S),d.value=S,u.value=!0,p.start()}}function b(S){const m=document.createElement("textarea");m.value=S??"",m.style.position="absolute",m.style.opacity="0",document.body.appendChild(m),m.select(),document.execCommand("copy"),m.remove()}function k(){var S,m,w;return(w=(m=(S=document==null?void 0:document.getSelection)==null?void 0:S.call(document))==null?void 0:m.toString())!=null?w:""}function I(S){return S==="granted"||S==="prompt"}return{isSupported:c,text:d,copied:u,copy:y}}const Ci=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},xi="__vueuse_ssr_handlers__",Xp=eg();function eg(){return xi in Ci||(Ci[xi]=Ci[xi]||{}),Ci[xi]}function ng(e,n){return Xp[e]||n}function tg(e){return xa("(prefers-color-scheme: dark)",e)}function ig(e){return e==null?"any":e instanceof Set?"set":e instanceof Map?"map":e instanceof Date?"date":typeof e=="boolean"?"boolean":typeof e=="string"?"string":typeof e=="object"?"object":Number.isNaN(e)?"any":"number"}const og={boolean:{read:e=>e==="true",write:e=>String(e)},object:{read:e=>JSON.parse(e),write:e=>JSON.stringify(e)},number:{read:e=>Number.parseFloat(e),write:e=>String(e)},any:{read:e=>e,write:e=>String(e)},string:{read:e=>e,write:e=>String(e)},map:{read:e=>new Map(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e.entries()))},set:{read:e=>new Set(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e))},date:{read:e=>new Date(e),write:e=>e.toISOString()}},Hr="vueuse-storage";function Ta(e,n,t,i={}){var o;const{flush:a="pre",deep:r=!0,listenToStorageChanges:s=!0,writeDefaults:l=!0,mergeDefaults:c=!1,shallow:d,window:u=Ln,eventFilter:p,onError:g=j=>{console.error(j)},initOnMounted:y}=i,b=(d?_e:Pe)(typeof n=="function"?n():n),k=O(()=>ve(e));if(!t)try{t=ng("getDefaultStorage",()=>{var j;return(j=Ln)==null?void 0:j.localStorage})()}catch(j){g(j)}if(!t)return b;const I=ve(n),S=ig(I),m=(o=i.serializer)!=null?o:og[S],{pause:w,resume:M}=$p(b,j=>P(j),{flush:a,deep:r,eventFilter:p});Ke(k,()=>L(),{flush:a});let Q=!1;const D=j=>{y&&!Q||L(j)},E=j=>{y&&!Q||z(j)};u&&s&&(t instanceof Storage?Ne(u,"storage",D,{passive:!0}):Ne(u,Hr,E)),y?ho(()=>{Q=!0,L()}):L();function V(j,U){if(u){const T={key:k.value,oldValue:j,newValue:U,storageArea:t};u.dispatchEvent(t instanceof Storage?new StorageEvent("storage",T):new CustomEvent(Hr,{detail:T}))}}function P(j){try{const U=t.getItem(k.value);if(j==null)V(U,null),t.removeItem(k.value);else{const T=m.write(j);U!==T&&(t.setItem(k.value,T),V(U,T))}}catch(U){g(U)}}function H(j){const U=j?j.newValue:t.getItem(k.value);if(U==null)return l&&I!=null&&t.setItem(k.value,m.write(I)),I;if(!j&&c){const T=m.read(U);return typeof c=="function"?c(T,I):S==="object"&&!Array.isArray(T)?{...I,...T}:T}else return typeof U!="string"?U:m.read(U)}function L(j){if(!(j&&j.storageArea!==t)){if(j&&j.key==null){b.value=I;return}if(!(j&&j.key!==k.value)){w();try{const U=m.write(b.value);(j===void 0||(j==null?void 0:j.newValue)!==U)&&(b.value=H(j))}catch(U){g(U)}finally{j?hi(M):M()}}}}function z(j){L(j.detail)}return b}function ag(e,n,t={}){const{window:i=Ln,...o}=t;let a;const r=wi(()=>i&&"ResizeObserver"in i),s=()=>{a&&(a.disconnect(),a=void 0)},l=O(()=>{const u=ve(e);return Array.isArray(u)?u.map(p=>On(p)):[On(u)]}),c=Ke(l,u=>{if(s(),r.value&&i){a=new ResizeObserver(n);for(const p of u)p&&a.observe(p,o)}},{immediate:!0,flush:"post"}),d=()=>{s(),c()};return uo(d),{isSupported:r,stop:d}}function rg(e,n={width:0,height:0},t={}){const{window:i=Ln,box:o="content-box"}=t,a=O(()=>{var u,p;return(p=(u=On(e))==null?void 0:u.namespaceURI)==null?void 0:p.includes("svg")}),r=_e(n.width),s=_e(n.height),{stop:l}=ag(e,([u])=>{const p=o==="border-box"?u.borderBoxSize:o==="content-box"?u.contentBoxSize:u.devicePixelContentBoxSize;if(i&&a.value){const g=On(e);if(g){const y=g.getBoundingClientRect();r.value=y.width,s.value=y.height}}else if(p){const g=Yt(p);r.value=g.reduce((y,{inlineSize:b})=>y+b,0),s.value=g.reduce((y,{blockSize:b})=>y+b,0)}else r.value=u.contentRect.width,s.value=u.contentRect.height},t);ho(()=>{const u=On(e);u&&(r.value="offsetWidth"in u?u.offsetWidth:n.width,s.value="offsetHeight"in u?u.offsetHeight:n.height)});const c=Ke(()=>On(e),u=>{r.value=u?n.width:0,s.value=u?n.height:0});function d(){l(),c()}return{width:r,height:s,stop:d}}const Br=1;function sg(e,n={}){const{throttle:t=0,idle:i=200,onStop:o=ht,onScroll:a=ht,offset:r={left:0,right:0,top:0,bottom:0},observe:s={mutation:!1},eventListenerOptions:l={capture:!1,passive:!0},behavior:c="auto",window:d=Ln,onError:u=V=>{console.error(V)}}=n,p=typeof s=="boolean"?{mutation:s}:s,g=_e(0),y=_e(0),b=O({get(){return g.value},set(V){I(V,void 0)}}),k=O({get(){return y.value},set(V){I(void 0,V)}});function I(V,P){var H,L,z,j;if(!d)return;const U=ve(e);if(!U)return;(z=U instanceof Document?d.document.body:U)==null||z.scrollTo({top:(H=ve(P))!=null?H:k.value,left:(L=ve(V))!=null?L:b.value,behavior:ve(c)});const T=((j=U==null?void 0:U.document)==null?void 0:j.documentElement)||(U==null?void 0:U.documentElement)||U;b!=null&&(g.value=T.scrollLeft),k!=null&&(y.value=T.scrollTop)}const S=_e(!1),m=ut({left:!0,right:!1,top:!0,bottom:!1}),w=ut({left:!1,right:!1,top:!1,bottom:!1}),M=V=>{S.value&&(S.value=!1,w.left=!1,w.right=!1,w.top=!1,w.bottom=!1,o(V))},Q=Hl(M,t+i),D=V=>{var P;if(!d)return;const H=((P=V==null?void 0:V.document)==null?void 0:P.documentElement)||(V==null?void 0:V.documentElement)||On(V),{display:L,flexDirection:z,direction:j}=getComputedStyle(H),U=j==="rtl"?-1:1,T=H.scrollLeft;w.left=T<g.value,w.right=T>g.value;const ee=Math.abs(T*U)<=(r.left||0),B=Math.abs(T*U)+H.clientWidth>=H.scrollWidth-(r.right||0)-Br;L==="flex"&&z==="row-reverse"?(m.left=B,m.right=ee):(m.left=ee,m.right=B),g.value=T;let de=H.scrollTop;V===d.document&&!de&&(de=d.document.body.scrollTop),w.top=de<y.value,w.bottom=de>y.value;const Ae=Math.abs(de)<=(r.top||0),je=Math.abs(de)+H.clientHeight>=H.scrollHeight-(r.bottom||0)-Br;L==="flex"&&z==="column-reverse"?(m.top=je,m.bottom=Ae):(m.top=Ae,m.bottom=je),y.value=de},E=V=>{var P;if(!d)return;const H=(P=V.target.documentElement)!=null?P:V.target;D(H),S.value=!0,Q(V),a(V)};return Ne(e,"scroll",t?Hp(E,t,!0,!1):E,l),ho(()=>{try{const V=ve(e);if(!V)return;D(V)}catch(V){u(V)}}),p!=null&&p.mutation&&e!=null&&e!==d&&e!==document&&Zp(e,()=>{const V=ve(e);V&&D(V)},{attributes:!0,childList:!0,subtree:!0}),Ne(e,"scrollend",M,l),{x:b,y:k,isScrolling:S,arrivedState:m,directions:w,measure(){const V=ve(e);d&&V&&D(V)}}}function lg(e={}){const{window:n=Ln,...t}=e;return sg(n,t)}function cg(e={}){const{window:n=Ln,initialWidth:t=Number.POSITIVE_INFINITY,initialHeight:i=Number.POSITIVE_INFINITY,listenOrientation:o=!0,includeScrollbar:a=!0,type:r="inner"}=e,s=_e(t),l=_e(i),c=()=>{if(n)if(r==="outer")s.value=n.outerWidth,l.value=n.outerHeight;else if(r==="visual"&&n.visualViewport){const{width:u,height:p,scale:g}=n.visualViewport;s.value=Math.round(u*g),l.value=Math.round(p*g)}else a?(s.value=n.innerWidth,l.value=n.innerHeight):(s.value=n.document.documentElement.clientWidth,l.value=n.document.documentElement.clientHeight)};c(),ho(c);const d={passive:!0};if(Ne("resize",c,d),n&&r==="visual"&&n.visualViewport&&Ne(n.visualViewport,"resize",c,d),o){const u=xa("(orientation: portrait)");Ke(u,()=>c())}return{width:s,height:l}}const $r=async(e,n)=>{const{path:t,query:i}=e.currentRoute.value,{scrollBehavior:o}=e.options;e.options.scrollBehavior=void 0,await e.replace({path:t,query:i,hash:n}),e.options.scrollBehavior=o},dg=({headerLinkSelector:e,headerAnchorSelector:n,delay:t,offset:i=5})=>{const o=pt();Ne("scroll",Hl(()=>{var y,b;const r=Math.max(window.scrollY,document.documentElement.scrollTop,document.body.scrollTop);if(Math.abs(r-0)<i){$r(o,"");return}const l=window.innerHeight+r,c=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight),d=Math.abs(c-l)<i,u=Array.from(document.querySelectorAll(e)),g=Array.from(document.querySelectorAll(n)).filter(k=>u.some(I=>I.hash===k.hash));for(let k=0;k<g.length;k++){const I=g[k],S=g[k+1],m=r>=(((y=I.parentElement)==null?void 0:y.offsetTop)??0)-i,w=!S||r<(((b=S.parentElement)==null?void 0:b.offsetTop)??0)-i;if(!(m&&w))continue;const Q=decodeURIComponent(o.currentRoute.value.hash),D=decodeURIComponent(I.hash);if(Q===D)return;if(d){for(let E=k+1;E<g.length;E++)if(Q===decodeURIComponent(g[E].hash))return}$r(o,D);return}},t))},ug="a.vp-sidebar-item",hg=".header-anchor",pg=300,gg=5,mg=kn({setup(){dg({headerLinkSelector:ug,headerAnchorSelector:hg,delay:pg,offset:gg})}}),fg=Object.freeze(Object.defineProperty({__proto__:null,default:mg},Symbol.toStringTag,{value:"Module"})),$l=[...new Array(6)].map((e,n)=>`[vp-content] h${n+1}`).join(","),vg=(e,n=2)=>{if(n===!1)return[];const[t,i]=typeof n=="number"?[n,n]:n==="deep"?[2,6]:n,o=e.filter(r=>r.level>=t&&r.level<=i),a=[];e:for(let r=0;r<o.length;r++){const s=o[r];if(r===0)a.push(s);else{for(let l=r-1;l>=0;l--){const c=o[l];if(c.level<s.level){c.children.push(s);continue e}}a.push(s)}}return a},yg=(e,n=[])=>{let t;if(n.length){const i=e.cloneNode(!0);i.querySelectorAll(n.join(",")).forEach(o=>{o.remove()}),t=i.textContent||""}else t=e.textContent||"";return t.trim()},wg=(e=$l,n=[])=>Array.from(document.querySelectorAll(e)).filter(t=>t.id&&t.hasChildNodes()).map(t=>({element:t,title:yg(t,n),link:`#${t.id}`,slug:t.id,level:Number(t.tagName[1]),children:[]})),bg=({selector:e=$l,levels:n=2,ignore:t=[]}={})=>vg(wg(e,t),n),_g=e=>e instanceof Element?document.activeElement===e&&(["TEXTAREA","SELECT","INPUT"].includes(e.tagName)||e.hasAttribute("contenteditable")):!1,Lg=(e,n)=>n.some(t=>{if(un(t))return t===e.key;const{key:i,ctrl:o=!1,shift:a=!1,alt:r=!1}=t;return i===e.key&&o===e.ctrlKey&&a===e.shiftKey&&r===e.altKey}),ql=(e,n)=>{var i;const t=(i=Gn())==null?void 0:i.appContext.components;return t?e in t||en(e)in t||ci(en(e))in t:!1},po=e=>{const n=Fl();return O(()=>ve(e)[n.value]??{})},kg=(e,n)=>{Ne("keydown",i=>{const o=ve(e);o!=null&&o.length&&Lg(i,o)&&!_g(i.target)&&(i.preventDefault(),n())})},Eg=()=>{const e=yp();return O(()=>Object.keys(e.value))},Sg=e=>typeof e<"u",Kl=(e,n)=>un(e)&&e.startsWith(n),{keys:Ig}=Object,Zl=e=>Kl(e,"/")&&e[1]!=="/",Yl=e=>!Qu(e)&&!mi(e);var Cg={"/":{backToTop:"Back to top"},"/zh/":{backToTop:"返回顶部"}};const xg=ce({name:"BackToTop",setup(){const e=vi(),n=po(Cg),t=_e(),{height:i}=rg(t),{height:o}=cg(),{y:a}=lg(),r=O(()=>(e.value.backToTop??!0)&&a.value>100),s=O(()=>a.value/(i.value-o.value)*100);return nn(()=>{t.value=document.body}),()=>K(pa,{name:"back-to-top"},()=>r.value?K("button",{type:"button",class:"vp-back-to-top-button","aria-label":n.value.backToTop,onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}},[K("span",{class:"vp-scroll-progress",role:"progressbar","aria-labelledby":"loadinglabel","aria-valuenow":s.value},K("svg",K("circle",{cx:"26",cy:"26",r:"24",fill:"none",stroke:"currentColor","stroke-width":"4","stroke-dasharray":`${Math.PI*s.value*.48} ${Math.PI*(100-s.value)*.48}`}))),K("div",{class:"back-to-top-icon"})]):null)}}),Tg=kn({rootComponents:[xg]}),Vg=Object.freeze(Object.defineProperty({__proto__:null,default:Tg},Symbol.toStringTag,{value:"Module"})),Ag=/language-(shellscript|shell|bash|sh|zsh)/,Rg=({duration:e=2e3,locales:n,selector:t,showInMobile:i,ignoreSelector:o=[],transform:a})=>{const r=xa("(max-width: 419px)"),s=O(()=>!r.value||i),l=po(n),c=y=>{var k;if(y.hasAttribute("copy-code"))return;const b=document.createElement("button");b.type="button",b.classList.add("vp-copy-code-button"),b.setAttribute("aria-label",l.value.copy),b.setAttribute("data-copied",l.value.copied),(k=y.parentElement)==null||k.insertBefore(b,y),y.setAttribute("copy-code","")},d=()=>{document.body.classList.toggle("no-copy-code",!s.value),s.value&&document.querySelectorAll(t.join(",")).forEach(c)};Ca(s,d,{flush:"post"}),yi(y=>{y!=="beforeUnmount"&&d()});const{copy:u}=Qp({legacy:!0}),p=new WeakMap,g=async(y,b,k)=>{const I=b.cloneNode(!0);o.length&&I.querySelectorAll(o.join(",")).forEach(w=>{w.remove()}),a&&a(I);let S=I.textContent||"";if(Ag.test(y.className)&&(S=S.replace(/^ *(\$|>) /gm,"")),await u(S),e<=0)return;k.classList.add("copied"),clearTimeout(p.get(k));const m=setTimeout(()=>{k.classList.remove("copied"),k.blur(),p.delete(k)},e);p.set(k,m)};Ne("click",y=>{const b=y.target;if(s.value&&b.matches('div[class*="language-"] > button.vp-copy-code-button')){const k=b.parentElement,I=b.nextElementSibling;if(!k||!I)return;g(k,I,b)}})};var Og=[],Pg={"/":{copy:"Copy code",copied:"Copied"},"/zh/":{copy:"复制代码",copied:"已复制"}},Dg=['[vp-content] div[class*="language-"] pre'];const zg=kn({setup:()=>{Rg({selector:Dg,ignoreSelector:Og,locales:Pg,duration:2e3,showInMobile:!1})}}),jg=Object.freeze(Object.defineProperty({__proto__:null,default:zg},Symbol.toStringTag,{value:"Module"})),Fg=kn({setup(){Ne("beforeprint",()=>{document.querySelectorAll("details").forEach(e=>{e.open=!0})})}}),Mg=Object.freeze(Object.defineProperty({__proto__:null,default:Fg},Symbol.toStringTag,{value:"Module"}));var qr={provider:null,pattern:{},repo:""};const Kr=typeof qr>"u"?{}:qr,Gg=(e,n)=>!e||fi(e)?e:n==="github"?`https://github.com/${e}`:n==="gitee"?`https://gitee.com/${e}`:e,Wg=/#(\d+)/g,Ug=(e=!0)=>{const n=vi(),t=wa(),i=ya(),{pattern:o={},provider:a}=Kr,r=Gg(Kr.repo,a);return O(()=>{var l;if(n.value.changelog===!1||!ve(e))return[];const s=new Intl.DateTimeFormat(t.value,{dateStyle:"short"});return(((l=i.value.git)==null?void 0:l.changelog)??[]).map(c=>{const d={date:s.format(c.time),...c};return o.issue&&r&&(d.message=d.message.replace(Wg,(u,p)=>`<a href="${o.issue.replace(":issue",p).replace(":repo",r)}" target="_blank" rel="noopener noreferrer">${u}</a>`)),o.commit&&r&&(d.commitUrl=o.commit.replace(":hash",d.hash).replace(":repo",r)),o.tag&&r&&d.tag&&(d.tagUrl=o.tag.replace(":tag",d.tag).replace(":repo",r)),d})})},Jl=(e=!0)=>{const n=vi(),t=ya();return O(()=>{var i;return n.value.contributors===!1||!ve(e)?[]:((i=t.value.git)==null?void 0:i.contributors)??[]})};var Zr={"/":{contributors:"Contributors",changelog:"Changelog",timeOn:"on",viewChangelog:"View All Changelog",latestUpdateAt:"Last Updated:"},"/zh/":{contributors:"贡献者",changelog:"更新日志",timeOn:"于",viewChangelog:"查看所有更新日志",latestUpdateAt:"最近更新："}};const Ng=typeof Zr>"u"?{}:Zr,Va=()=>po(Ng),Ql=(e=!0)=>{const n=wa(),t=Va(),i=ya();return O(()=>{var s,l,c;if(!ve(e))return null;const o=((s=i.value.git)==null?void 0:s.updatedTime)??((c=(l=i.value.git)==null?void 0:l.changelog)==null?void 0:c[0].time);if(!o)return null;const a=new Date(o),r=new Intl.DateTimeFormat(n.value,{dateStyle:"short",timeStyle:"short"}).format(o);return{date:a,text:r,iso:a.toISOString(),locale:t.value.latestUpdateAt}})},Xl=({level:e=2,text:n,anchor:t})=>K(`h${e||2}`,{id:t,tabindex:"-1"},K("a",{href:`#${t}`,class:"header-anchor"},K("span",n))),Hg=({name:e,url:n,avatar:t})=>K(n?"a":"span",{href:n,target:"_blank",rel:"noreferrer",class:"vp-contributor"},[t?K("img",{src:t,alt:"",class:"vp-contributor-avatar"}):null,K("span",{class:"vp-contributor-name"},e)]),Bg=ce({name:"GitContributors",props:{title:String,headerLevel:{type:Number,default:2}},setup(e){const n=Jl(),t=Va();return()=>n.value.length?[K(Xl,{level:e.headerLevel,anchor:"doc-contributors",text:e.title||t.value.contributors}),K("div",{class:"vp-contributors"},n.value.map(i=>K(Hg,i)))]:null}}),$g=ce({name:"GitChangelog",props:{title:String,headerLevel:{type:Number,default:2}},setup(e){const n=Ug(),t=Va(),i=Ql(),[o,a]=Ia(),r=()=>K("div",{class:"vp-changelog-header",onClick:()=>a()},[K("div",{class:"vp-latest-updated"},[K("span",{class:"vp-changelog-icon"}),K("span",{"data-allow-mismatch":""},i.value.text)]),K("div",[K("span",{class:"vp-changelog-menu-icon"}),K("span",t.value.viewChangelog)])]),s=({item:c})=>K("li",{class:"vp-changelog-item-tag"},K("div",[K("a",{class:"vp-changelog-tag"},K("code",c.tag)),K("span",{class:"vp-changelog-date","data-allow-mismatch":""},[t.value.timeOn," ",K("time",{datetime:new Date(c.time).toISOString()},c.date)])])),l=({item:c})=>K("li",{class:"vp-changelog-item-commit"},[K(c.commitUrl?"a":"span",{class:"vp-changelog-hash",href:c.commitUrl,target:"_blank",rel:"noreferrer"},[K("code",c.hash.slice(0,5))]),K("span",{class:"vp-changelog-divider"},"-"),K("span",{class:"vp-changelog-message",innerHTML:c.message}),K("span",{class:"vp-changelog-date","data-allow-mismatch":""},[t.value.timeOn||"on"," ",K("time",{datetime:new Date(c.time).toISOString()},c.date)])]);return()=>n.value.length?[K(Xl,{level:e.headerLevel,anchor:"doc-changelog",text:e.title||t.value.changelog}),K("div",{class:["vp-changelog-wrapper",{active:o.value}]},[K(r),K("ul",{class:"vp-changelog-list"},[n.value.map(c=>c.tag?K(s,{item:c,key:c.tag}):K(l,{item:c,key:c.hash}))])])]:null}}),qg={enhance:({app:e})=>{e.component("GitContributors",Bg),e.component("GitChangelog",$g)}},Kg=Object.freeze(Object.defineProperty({__proto__:null,default:qg},Symbol.toStringTag,{value:"Module"}));/*! medium-zoom 1.1.0 | MIT License | https://github.com/francoischalifour/medium-zoom */var ot=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Ti=function(n){return n.tagName==="IMG"},Zg=function(n){return NodeList.prototype.isPrototypeOf(n)},ji=function(n){return n&&n.nodeType===1},Yr=function(n){var t=n.currentSrc||n.src;return t.substr(-4).toLowerCase()===".svg"},Jr=function(n){try{return Array.isArray(n)?n.filter(Ti):Zg(n)?[].slice.call(n).filter(Ti):ji(n)?[n].filter(Ti):typeof n=="string"?[].slice.call(document.querySelectorAll(n)).filter(Ti):[]}catch{throw new TypeError(`The provided selector is invalid.
Expects a CSS selector, a Node element, a NodeList or an array.
See: https://github.com/francoischalifour/medium-zoom`)}},Yg=function(n){var t=document.createElement("div");return t.classList.add("medium-zoom-overlay"),t.style.background=n,t},Jg=function(n){var t=n.getBoundingClientRect(),i=t.top,o=t.left,a=t.width,r=t.height,s=n.cloneNode(),l=window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0,c=window.pageXOffset||document.documentElement.scrollLeft||document.body.scrollLeft||0;return s.removeAttribute("id"),s.style.position="absolute",s.style.top=i+l+"px",s.style.left=o+c+"px",s.style.width=a+"px",s.style.height=r+"px",s.style.transform="",s},vt=function(n,t){var i=ot({bubbles:!1,cancelable:!1,detail:void 0},t);if(typeof window.CustomEvent=="function")return new CustomEvent(n,i);var o=document.createEvent("CustomEvent");return o.initCustomEvent(n,i.bubbles,i.cancelable,i.detail),o},Qg=function e(n){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=window.Promise||function(L){function z(){}L(z,z)},o=function(L){var z=L.target;if(z===V){y();return}m.indexOf(z)!==-1&&b({target:z})},a=function(){if(!(M||!E.original)){var L=window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0;Math.abs(Q-L)>D.scrollOffset&&setTimeout(y,150)}},r=function(L){var z=L.key||L.keyCode;(z==="Escape"||z==="Esc"||z===27)&&y()},s=function(){var L=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},z=L;if(L.background&&(V.style.background=L.background),L.container&&L.container instanceof Object&&(z.container=ot({},D.container,L.container)),L.template){var j=ji(L.template)?L.template:document.querySelector(L.template);z.template=j}return D=ot({},D,z),m.forEach(function(U){U.dispatchEvent(vt("medium-zoom:update",{detail:{zoom:P}}))}),P},l=function(){var L=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return e(ot({},D,L))},c=function(){for(var L=arguments.length,z=Array(L),j=0;j<L;j++)z[j]=arguments[j];var U=z.reduce(function(T,ee){return[].concat(T,Jr(ee))},[]);return U.filter(function(T){return m.indexOf(T)===-1}).forEach(function(T){m.push(T),T.classList.add("medium-zoom-image")}),w.forEach(function(T){var ee=T.type,B=T.listener,de=T.options;U.forEach(function(Ae){Ae.addEventListener(ee,B,de)})}),P},d=function(){for(var L=arguments.length,z=Array(L),j=0;j<L;j++)z[j]=arguments[j];E.zoomed&&y();var U=z.length>0?z.reduce(function(T,ee){return[].concat(T,Jr(ee))},[]):m;return U.forEach(function(T){T.classList.remove("medium-zoom-image"),T.dispatchEvent(vt("medium-zoom:detach",{detail:{zoom:P}}))}),m=m.filter(function(T){return U.indexOf(T)===-1}),P},u=function(L,z){var j=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return m.forEach(function(U){U.addEventListener("medium-zoom:"+L,z,j)}),w.push({type:"medium-zoom:"+L,listener:z,options:j}),P},p=function(L,z){var j=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return m.forEach(function(U){U.removeEventListener("medium-zoom:"+L,z,j)}),w=w.filter(function(U){return!(U.type==="medium-zoom:"+L&&U.listener.toString()===z.toString())}),P},g=function(){var L=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},z=L.target,j=function(){var T={width:document.documentElement.clientWidth,height:document.documentElement.clientHeight,left:0,top:0,right:0,bottom:0},ee=void 0,B=void 0;if(D.container)if(D.container instanceof Object)T=ot({},T,D.container),ee=T.width-T.left-T.right-D.margin*2,B=T.height-T.top-T.bottom-D.margin*2;else{var de=ji(D.container)?D.container:document.querySelector(D.container),Ae=de.getBoundingClientRect(),je=Ae.width,He=Ae.height,Wn=Ae.left,Un=Ae.top;T=ot({},T,{width:je,height:He,left:Wn,top:Un})}ee=ee||T.width-D.margin*2,B=B||T.height-D.margin*2;var vn=E.zoomedHd||E.original,Qe=Yr(vn)?ee:vn.naturalWidth||ee,x=Yr(vn)?B:vn.naturalHeight||B,Z=vn.getBoundingClientRect(),$=Z.top,X=Z.left,ue=Z.width,ye=Z.height,h=Math.min(Math.max(ue,Qe),ee)/ue,f=Math.min(Math.max(ye,x),B)/ye,_=Math.min(h,f),R=(-X+(ee-ue)/2+D.margin+T.left)/_,C=(-$+(B-ye)/2+D.margin+T.top)/_,A="scale("+_+") translate3d("+R+"px, "+C+"px, 0)";E.zoomed.style.transform=A,E.zoomedHd&&(E.zoomedHd.style.transform=A)};return new i(function(U){if(z&&m.indexOf(z)===-1){U(P);return}var T=function je(){M=!1,E.zoomed.removeEventListener("transitionend",je),E.original.dispatchEvent(vt("medium-zoom:opened",{detail:{zoom:P}})),U(P)};if(E.zoomed){U(P);return}if(z)E.original=z;else if(m.length>0){var ee=m;E.original=ee[0]}else{U(P);return}if(E.original.dispatchEvent(vt("medium-zoom:open",{detail:{zoom:P}})),Q=window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0,M=!0,E.zoomed=Jg(E.original),document.body.appendChild(V),D.template){var B=ji(D.template)?D.template:document.querySelector(D.template);E.template=document.createElement("div"),E.template.appendChild(B.content.cloneNode(!0)),document.body.appendChild(E.template)}if(E.original.parentElement&&E.original.parentElement.tagName==="PICTURE"&&E.original.currentSrc&&(E.zoomed.src=E.original.currentSrc),document.body.appendChild(E.zoomed),window.requestAnimationFrame(function(){document.body.classList.add("medium-zoom--opened")}),E.original.classList.add("medium-zoom-image--hidden"),E.zoomed.classList.add("medium-zoom-image--opened"),E.zoomed.addEventListener("click",y),E.zoomed.addEventListener("transitionend",T),E.original.getAttribute("data-zoom-src")){E.zoomedHd=E.zoomed.cloneNode(),E.zoomedHd.removeAttribute("srcset"),E.zoomedHd.removeAttribute("sizes"),E.zoomedHd.removeAttribute("loading"),E.zoomedHd.src=E.zoomed.getAttribute("data-zoom-src"),E.zoomedHd.onerror=function(){clearInterval(de),console.warn("Unable to reach the zoom image target "+E.zoomedHd.src),E.zoomedHd=null,j()};var de=setInterval(function(){E.zoomedHd.complete&&(clearInterval(de),E.zoomedHd.classList.add("medium-zoom-image--opened"),E.zoomedHd.addEventListener("click",y),document.body.appendChild(E.zoomedHd),j())},10)}else if(E.original.hasAttribute("srcset")){E.zoomedHd=E.zoomed.cloneNode(),E.zoomedHd.removeAttribute("sizes"),E.zoomedHd.removeAttribute("loading");var Ae=E.zoomedHd.addEventListener("load",function(){E.zoomedHd.removeEventListener("load",Ae),E.zoomedHd.classList.add("medium-zoom-image--opened"),E.zoomedHd.addEventListener("click",y),document.body.appendChild(E.zoomedHd),j()})}else j()})},y=function(){return new i(function(L){if(M||!E.original){L(P);return}var z=function j(){E.original.classList.remove("medium-zoom-image--hidden"),document.body.removeChild(E.zoomed),E.zoomedHd&&document.body.removeChild(E.zoomedHd),document.body.removeChild(V),E.zoomed.classList.remove("medium-zoom-image--opened"),E.template&&document.body.removeChild(E.template),M=!1,E.zoomed.removeEventListener("transitionend",j),E.original.dispatchEvent(vt("medium-zoom:closed",{detail:{zoom:P}})),E.original=null,E.zoomed=null,E.zoomedHd=null,E.template=null,L(P)};M=!0,document.body.classList.remove("medium-zoom--opened"),E.zoomed.style.transform="",E.zoomedHd&&(E.zoomedHd.style.transform=""),E.template&&(E.template.style.transition="opacity 150ms",E.template.style.opacity=0),E.original.dispatchEvent(vt("medium-zoom:close",{detail:{zoom:P}})),E.zoomed.addEventListener("transitionend",z)})},b=function(){var L=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},z=L.target;return E.original?y():g({target:z})},k=function(){return D},I=function(){return m},S=function(){return E.original},m=[],w=[],M=!1,Q=0,D=t,E={original:null,zoomed:null,zoomedHd:null,template:null};Object.prototype.toString.call(n)==="[object Object]"?D=n:(n||typeof n=="string")&&c(n),D=ot({margin:0,background:"#fff",scrollOffset:40,container:null,template:null},D);var V=Yg(D.background);document.addEventListener("click",o),document.addEventListener("keyup",r),document.addEventListener("scroll",a),window.addEventListener("resize",y);var P={open:g,close:y,toggle:b,update:s,clone:l,attach:c,detach:d,on:u,off:p,getOptions:k,getImages:I,getZoomedImage:S};return P};function Xg(e,n){n===void 0&&(n={});var t=n.insertAt;if(!(typeof document>"u")){var i=document.head||document.getElementsByTagName("head")[0],o=document.createElement("style");o.type="text/css",t==="top"&&i.firstChild?i.insertBefore(o,i.firstChild):i.appendChild(o),o.styleSheet?o.styleSheet.cssText=e:o.appendChild(document.createTextNode(e))}}var em=".medium-zoom-overlay{position:fixed;top:0;right:0;bottom:0;left:0;opacity:0;transition:opacity .3s;will-change:opacity}.medium-zoom--opened .medium-zoom-overlay{cursor:pointer;cursor:zoom-out;opacity:1}.medium-zoom-image{cursor:pointer;cursor:zoom-in;transition:transform .3s cubic-bezier(.2,0,.2,1)!important}.medium-zoom-image--hidden{visibility:hidden}.medium-zoom-image--opened{position:relative;cursor:pointer;cursor:zoom-out;will-change:transform}";Xg(em);const ec=Symbol("mediumZoom"),nm=()=>{const e=Ue(ec);if(!e)throw new Error("useMediumZoom() is called without provider.");return e};var tm={};const im="[vp-content] > img, [vp-content] :not(a) > img",om=tm,am=kn({enhance({app:e}){const n=Qg(om);n.refresh=(t=im)=>{n.detach(),n.attach(t)},e.provide(ec,n)},setup(){const e=nm();yi(n=>{n!=="beforeUnmount"&&e.refresh()})}}),rm=Object.freeze(Object.defineProperty({__proto__:null,default:am},Symbol.toStringTag,{value:"Module"}));/**
 * NProgress, (c) 2013, 2014 Rico Sta. Cruz - http://ricostacruz.com/nprogress
 * @license MIT
 */const Qr=(e,n)=>{e.classList.add(n)},Xr=(e,n)=>{e.classList.remove(n)},sm=e=>{var n;(n=e==null?void 0:e.parentNode)==null||n.removeChild(e)},Oo=(e,n,t)=>e<n?n:e>t?t:e,es=e=>(-1+e)*100,lm=(()=>{const e=[],n=()=>{const t=e.shift();t&&t(n)};return t=>{e.push(t),e.length===1&&n()}})(),cm=e=>e.replace(/^-ms-/,"ms-").replace(/-([\da-z])/gi,(n,t)=>t.toUpperCase()),Vi=(()=>{const e=["Webkit","O","Moz","ms"],n={},t=a=>{const{style:r}=document.body;if(a in r)return a;const s=a.charAt(0).toUpperCase()+a.slice(1);let l=e.length;for(;l--;){const c=`${e[l]}${s}`;if(c in r)return c}return a},i=a=>{const r=cm(a);return n[r]??(n[r]=t(r))},o=(a,r,s)=>{a.style[i(r)]=s};return(a,r)=>{for(const s in r){const l=r[s];Object.hasOwn(r,s)&&Sg(l)&&o(a,s,l)}}})(),Cn={minimum:.08,easing:"ease",speed:200,trickleRate:.02,trickleSpeed:800,barSelector:'[role="bar"]',parent:"body",template:'<div class="bar" role="bar"></div>'},Te={percent:null,isRendered:()=>!!document.getElementById("nprogress"),set:e=>{const{speed:n,easing:t}=Cn,i=Te.isStarted(),o=Oo(e,Cn.minimum,1);Te.percent=o===1?null:o;const a=Te.render(!i),r=a.querySelector(Cn.barSelector);return a.offsetWidth,lm(s=>{Vi(r,{transform:`translate3d(${es(o)}%,0,0)`,transition:`all ${n}ms ${t}`}),o===1?(Vi(a,{transition:"none",opacity:"1"}),a.offsetWidth,setTimeout(()=>{Vi(a,{transition:`all ${n}ms linear`,opacity:"0"}),setTimeout(()=>{Te.remove(),s()},n)},n)):setTimeout(()=>{s()},n)}),Te},isStarted:()=>typeof Te.percent=="number",start:()=>{Te.percent||Te.set(0);const e=()=>{setTimeout(()=>{Te.percent&&(Te.trickle(),e())},Cn.trickleSpeed)};return e(),Te},done:e=>!e&&!Te.percent?Te:Te.increase(.3+.5*Math.random()).set(1),increase:e=>{let{percent:n}=Te;return n?(n=Oo(n+(typeof e=="number"?e:(1-n)*Oo(Math.random()*n,.1,.95)),0,.994),Te.set(n)):Te.start()},trickle:()=>Te.increase(Math.random()*Cn.trickleRate),render:e=>{if(Te.isRendered())return document.getElementById("nprogress");Qr(document.documentElement,"nprogress-busy");const n=document.createElement("div");n.id="nprogress",n.innerHTML=Cn.template;const t=n.querySelector(Cn.barSelector),i=document.querySelector(Cn.parent),o=e?"-100":es(Te.percent??0);return Vi(t,{transition:"all 0 linear",transform:`translate3d(${o}%,0,0)`}),i&&(i!==document.body&&Qr(i,"nprogress-custom-parent"),i.appendChild(n)),n},remove:()=>{Xr(document.documentElement,"nprogress-busy"),Xr(document.querySelector(Cn.parent),"nprogress-custom-parent"),sm(document.getElementById("nprogress"))}},dm=()=>{nn(()=>{const e=pt(),n=new Set;n.add(e.currentRoute.value.path),e.beforeEach(t=>{n.has(t.path)||Te.start()}),e.afterEach(t=>{n.add(t.path),Te.done()})})},um=kn({setup(){dm()}}),hm=Object.freeze(Object.defineProperty({__proto__:null,default:um},Symbol.toStringTag,{value:"Module"})),pm=({selector:e='div[class*="language-"].has-collapsed-lines > .collapsed-lines'}={})=>{Ne("click",n=>{const t=n.target;if(t.matches(e)){const i=t.parentElement;i!=null&&i.classList.toggle("collapsed")&&i.scrollIntoView({block:"center",behavior:"instant"})}})},gm={setup(){pm()}},mm=Object.freeze(Object.defineProperty({__proto__:null,default:gm},Symbol.toStringTag,{value:"Module"})),fm="VUEPRESS_CODE_TAB_STORE",Ai=Ta(fm,{}),vm=ce({name:"CodeTabs",props:{active:{type:Number,default:0},data:{type:Array,required:!0},id:{type:String,required:!0},tabId:String},slots:Object,setup(e,{slots:n}){const t=Pe(e.active),i=_e([]),o=()=>{e.tabId&&(Ai.value[e.tabId]=e.data[t.value].id)},a=(c=t.value)=>{t.value=c<i.value.length-1?c+1:0,i.value[t.value].focus()},r=(c=t.value)=>{t.value=c>0?c-1:i.value.length-1,i.value[t.value].focus()},s=(c,d)=>{c.key===" "||c.key==="Enter"?(c.preventDefault(),t.value=d):c.key==="ArrowRight"?(c.preventDefault(),a()):c.key==="ArrowLeft"&&(c.preventDefault(),r()),e.tabId&&(Ai.value[e.tabId]=e.data[t.value].id)},l=()=>{if(e.tabId){const c=e.data.findIndex(({id:d})=>Ai.value[e.tabId]===d);if(c!==-1)return c}return e.active};return nn(()=>{t.value=l(),Ke(()=>e.tabId&&Ai.value[e.tabId],(c,d)=>{if(e.tabId&&c!==d){const u=e.data.findIndex(({id:p})=>p===c);u!==-1&&(t.value=u)}})}),()=>e.data.length?K("div",{class:"vp-code-tabs"},[K("div",{class:"vp-code-tabs-nav",role:"tablist"},e.data.map(({id:c},d)=>{const u=d===t.value;return K("button",{type:"button",ref:p=>{p&&(i.value[d]=p)},class:["vp-code-tab-nav",{active:u}],role:"tab","aria-controls":`codetab-${e.id}-${d}`,"aria-selected":u,onClick:()=>{t.value=d,o()},onKeydown:p=>{s(p,d)}},n[`title${d}`]({value:c,isActive:u}))})),e.data.map(({id:c},d)=>{const u=d===t.value;return K("div",{class:["vp-code-tab",{active:u}],id:`codetab-${e.id}-${d}`,role:"tabpanel","aria-expanded":u},[K("div",{class:"vp-code-tab-title"},n[`title${d}`]({value:c,isActive:u})),n[`tab${d}`]({value:c,isActive:u})])})]):null}}),ym="VUEPRESS_TAB_STORE",Po=Ta(ym,{}),wm=ce({name:"Tabs",props:{active:{type:Number,default:0},data:{type:Array,required:!0},id:{type:String,required:!0},tabId:String},slots:Object,setup(e,{slots:n}){const t=Pe(e.active),i=_e([]),o=()=>{e.tabId&&(Po.value[e.tabId]=e.data[t.value].id)},a=(c=t.value)=>{t.value=c<i.value.length-1?c+1:0,i.value[t.value].focus()},r=(c=t.value)=>{t.value=c>0?c-1:i.value.length-1,i.value[t.value].focus()},s=(c,d)=>{c.key===" "||c.key==="Enter"?(c.preventDefault(),t.value=d):c.key==="ArrowRight"?(c.preventDefault(),a()):c.key==="ArrowLeft"&&(c.preventDefault(),r()),o()},l=()=>{if(e.tabId){const c=e.data.findIndex(({id:d})=>Po.value[e.tabId]===d);if(c!==-1)return c}return e.active};return nn(()=>{t.value=l(),Ke(()=>e.tabId&&Po.value[e.tabId],(c,d)=>{if(e.tabId&&c!==d){const u=e.data.findIndex(({id:p})=>p===c);u!==-1&&(t.value=u)}})}),()=>e.data.length?K("div",{class:"vp-tabs"},[K("div",{class:"vp-tabs-nav",role:"tablist"},e.data.map(({id:c},d)=>{const u=d===t.value;return K("button",{type:"button",ref:p=>{p&&(i.value[d]=p)},class:["vp-tab-nav",{active:u}],role:"tab","aria-controls":`tab-${e.id}-${d}`,"aria-selected":u,onClick:()=>{t.value=d,o()},onKeydown:p=>{s(p,d)}},n[`title${d}`]({value:c,isActive:u}))})),e.data.map(({id:c},d)=>{const u=d===t.value;return K("div",{class:["vp-tab",{active:u}],id:`tab-${e.id}-${d}`,role:"tabpanel","aria-expanded":u},[K("div",{class:"vp-tab-title"},n[`title${d}`]({value:c,isActive:u})),n[`tab${d}`]({value:c,isActive:u})])})]):null}}),bm={enhance:({app:e})=>{e.component("CodeTabs",vm),e.component("Tabs",wm)}},_m=Object.freeze(Object.defineProperty({__proto__:null,default:bm},Symbol.toStringTag,{value:"Module"})),Lm=JSON.parse(`{"logo":"/img/logo.svg","lastUpdated":false,"contributors":false,"locales":{"/":{"selectLanguageText":"语言","selectLanguageName":"English","navbar":[{"text":"anyui-LIVE","link":"/"},{"text":"anyui","link":"/docs/anyui/"},{"text":"Feedback","link":"https://gitee.com/anyui/anyui/issues"}],"sidebar":{"/docs/anyui/get-started":[{"text":"Getting Started","children":["/docs/anyui/get-started.md"]}],"/docs/anyui/guide/":[{"text":"Setup","children":["/docs/anyui/guide/0_installation.md"]},{"text":"Core Concepts","children":["/docs/anyui/guide/1_intro.md","/docs/anyui/guide/design.md","/docs/anyui/guide/font.md","/docs/anyui/guide/5_hide_lock.md","/docs/anyui/guide/3_resource.md","/docs/anyui/guide/flag-and-state.md"]},{"text":"Animation","children":["/docs/anyui/guide/animation/widget_animation.md","/docs/anyui/guide/animation/screen_animation.md","/docs/anyui/guide/animation/gif.md","/docs/anyui/guide/animation/12_lottie.md"]},{"text":"Higher Order Component","children":["/docs/anyui/guide/hoc/1_statebtn.md","/docs/anyui/guide/hoc/2_labelslider.md","/docs/anyui/guide/hoc/3_valueslider.md","/docs/anyui/guide/hoc/4_checkgroup.md","/docs/anyui/guide/hoc/6_statusbar.md","/docs/anyui/guide/hoc/7_navigatebar.md","/docs/anyui/guide/hoc/5_drawer.md"]},{"text":"Advanced Features","children":["/docs/anyui/guide/advanced/layout.md","/docs/anyui/guide/10_image_fs.md","/docs/anyui/guide/4_composite.md","/docs/anyui/guide/globalcomponents.md","/docs/anyui/guide/7_scr_mgmt.md","/docs/anyui/guide/9_comm.md"]},{"text":"Development","children":["/docs/anyui/guide/build_mode.md","/docs/anyui/guide/100_transplant.md"]},{"text":"Technical Support","children":["/docs/anyui/guide/faq.md"]}],"/docs/anyui/release/":[{"text":"Release Notes","children":["/docs/anyui/release/release-latest.md","/docs/anyui/release/release-v0.40.0.md","/docs/anyui/release/release-v0.39.0.md","/docs/anyui/release/release-v0.38.0.md","/docs/anyui/release/release-v0.37.0.md","/docs/anyui/release/release-v0.36.0.md","/docs/anyui/release/release-v0.35.0.md","/docs/anyui/release/release-v0.34.0.md","/docs/anyui/release/release-v0.33.1.md","/docs/anyui/release/release-v0.33.0.md","/docs/anyui/release/release-v0.32.0.md","/docs/anyui/release/release-v0.30.0.md","/docs/anyui/release/release-v0.28.0.md","/docs/anyui/release/release-v0.27.0.md","/docs/anyui/release/release-v0.26.0.md","/docs/anyui/release/release-v0.25.0.md","/docs/anyui/release/release-v0.22.0.md","/docs/anyui/release/release-v0.21.0.md","/docs/anyui/release/release-v0.20.0.md","/docs/anyui/release/release-v0.18.0.md","/docs/anyui/release/release-v0.17.1.md","/docs/anyui/release/release-v0.17.0.md","/docs/anyui/release/release-v0.16.0.md","/docs/anyui/release/release-v0.15.0.md","/docs/anyui/release/release-v0.14.0.md","/docs/anyui/release/release-v0.13.1.md","/docs/anyui/release/release-v0.13.0.md"]}],"/docs/anyui-LIVE/guide/":[{"text":"Introduction","children":["/docs/anyui-LIVE/guide/introduction.md"]},{"text":"Get Started","children":["/docs/anyui-LIVE/guide/get-started.md"]},{"text":"Workspace","children":["/docs/anyui-LIVE/guide/workspace.md"]},{"text":"Editor","children":["/docs/anyui-LIVE/guide/editor/Overview.md","/docs/anyui-LIVE/guide/editor/Toolbar.md","/docs/anyui-LIVE/guide/editor/Navigator.md","/docs/anyui-LIVE/guide/editor/Inspector.md","/docs/anyui-LIVE/guide/editor/DisplayLayers.md","/docs/anyui-LIVE/guide/editor/EventFlowOverview.md","/docs/anyui-LIVE/guide/editor/Statusbar.md","/docs/anyui-LIVE/guide/editor/Settings.md","/docs/anyui-LIVE/guide/editor/Shortcuts.md","/docs/anyui-LIVE/guide/editor/canvas.md","/docs/anyui-LIVE/guide/editor/preview.md","/docs/anyui-LIVE/guide/editor/Resource.md","/docs/anyui-LIVE/guide/editor/CodeViewer.md","/docs/anyui-LIVE/guide/editor/HistoryPanel.md"]},"/docs/anyui-LIVE/guide/agent.md","/docs/anyui-LIVE/guide/desktop.md","/docs/anyui-LIVE/guide/data-safety.md",{"text":"Subjects","children":["/docs/anyui-LIVE/guide/Subject/image.md","/docs/anyui-LIVE/guide/Subject/font-library.md","/docs/anyui-LIVE/guide/Subject/layout.md","/docs/anyui-LIVE/guide/Subject/symbol.md","/docs/anyui-LIVE/guide/Subject/animation.md","/docs/anyui-LIVE/guide/Subject/global-style.md","/docs/anyui-LIVE/guide/Subject/dynamic-lvgl-version.md","/docs/anyui-LIVE/guide/Subject/dynamic-display-size.md","/docs/anyui-LIVE/guide/Subject/override-screen-size.md","/docs/anyui-LIVE/guide/Subject/codegen.md","/docs/anyui-LIVE/guide/Subject/custom-code.md","/docs/anyui-LIVE/guide/Subject/transplant.md","/docs/anyui-LIVE/guide/Subject/simulator.md","/docs/anyui-LIVE/guide/Subject/translation.md"]},"/docs/anyui-LIVE/guide/faq.md"]}},"/zh/":{"selectLanguageText":"Languages","selectLanguageName":"中文","navbar":[{"text":"anyui-LIVE","link":"/zh/"},{"text":"anyui","link":"/zh/docs/anyui/"},{"text":"反馈问题","link":"https://gitee.com/anyui/anyui/issues"}],"sidebar":{"/zh/docs/anyui/get-started":[{"text":"快速开始","children":["/zh/docs/anyui/get-started.md"]}],"/zh/docs/anyui/guide/":[{"text":"安装","children":["/zh/docs/anyui/guide/0_installation.md"]},{"text":"核心概念","children":["/zh/docs/anyui/guide/1_intro.md","/zh/docs/anyui/guide/design.md","/zh/docs/anyui/guide/font.md","/zh/docs/anyui/guide/5_hide_lock.md","/zh/docs/anyui/guide/3_resource.md","/zh/docs/anyui/guide/flag-and-state.md"]},{"text":"动画","children":["/zh/docs/anyui/guide/animation/widget_animation.md","/zh/docs/anyui/guide/animation/screen_animation.md","/zh/docs/anyui/guide/animation/gif.md","/zh/docs/anyui/guide/animation/12_lottie.md"]},{"text":"高阶组件","children":["/zh/docs/anyui/guide/hoc/1_statebtn.md","/zh/docs/anyui/guide/hoc/2_labelslider.md","/zh/docs/anyui/guide/hoc/3_valueslider.md","/zh/docs/anyui/guide/hoc/4_checkgroup.md","/zh/docs/anyui/guide/hoc/6_statusbar.md","/zh/docs/anyui/guide/hoc/7_navigatebar.md","/zh/docs/anyui/guide/hoc/5_drawer.md"]},{"text":"高级功能","children":["/zh/docs/anyui/guide/advanced/layout.md","/zh/docs/anyui/guide/10_image_fs.md","/zh/docs/anyui/guide/4_composite.md","/zh/docs/anyui/guide/globalcomponents.md","/zh/docs/anyui/guide/7_scr_mgmt.md","/zh/docs/anyui/guide/9_comm.md"]},{"text":"开发","children":["/zh/docs/anyui/guide/build_mode.md","/zh/docs/anyui/guide/100_transplant.md"]},{"text":"技术支持","children":["/zh/docs/anyui/guide/faq.md"]}],"/zh/docs/anyui/release/":[{"text":"版本说明","children":["/zh/docs/anyui/release/release-latest.md","/zh/docs/anyui/release/release-v0.40.0.md","/zh/docs/anyui/release/release-v0.39.0.md","/zh/docs/anyui/release/release-v0.38.0.md","/zh/docs/anyui/release/release-v0.37.0.md","/zh/docs/anyui/release/release-v0.36.0.md","/zh/docs/anyui/release/release-v0.35.0.md","/zh/docs/anyui/release/release-v0.34.0.md","/zh/docs/anyui/release/release-v0.33.1.md","/zh/docs/anyui/release/release-v0.33.0.md","/zh/docs/anyui/release/release-v0.32.0.md","/zh/docs/anyui/release/release-v0.30.0.md","/zh/docs/anyui/release/release-v0.28.0.md","/zh/docs/anyui/release/release-v0.27.0.md","/zh/docs/anyui/release/release-v0.26.0.md","/zh/docs/anyui/release/release-v0.25.0.md","/zh/docs/anyui/release/release-v0.22.0.md","/zh/docs/anyui/release/release-v0.21.0.md","/zh/docs/anyui/release/release-v0.20.0.md","/zh/docs/anyui/release/release-v0.18.0.md","/zh/docs/anyui/release/release-v0.17.1.md","/zh/docs/anyui/release/release-v0.17.0.md","/zh/docs/anyui/release/release-v0.16.0.md","/zh/docs/anyui/release/release-v0.15.0.md","/zh/docs/anyui/release/release-v0.14.0.md","/zh/docs/anyui/release/release-v0.13.1.md","/zh/docs/anyui/release/release-v0.13.0.md"]}],"/zh/docs/anyui-LIVE/guide/":[{"text":"介绍","children":["/zh/docs/anyui-LIVE/guide/introduction.md"]},{"text":"快速开始","children":["/zh/docs/anyui-LIVE/guide/get-started.md"]},{"text":"工作区","children":["/zh/docs/anyui-LIVE/guide/workspace.md"]},{"text":"编辑器","children":["/zh/docs/anyui-LIVE/guide/editor/Overview.md","/zh/docs/anyui-LIVE/guide/editor/Toolbar.md","/zh/docs/anyui-LIVE/guide/editor/Navigator.md","/zh/docs/anyui-LIVE/guide/editor/Inspector.md","/zh/docs/anyui-LIVE/guide/editor/DisplayLayers.md","/zh/docs/anyui-LIVE/guide/editor/EventFlowOverview.md","/zh/docs/anyui-LIVE/guide/editor/Statusbar.md","/zh/docs/anyui-LIVE/guide/editor/Settings.md","/zh/docs/anyui-LIVE/guide/editor/Shortcuts.md","/zh/docs/anyui-LIVE/guide/editor/canvas.md","/zh/docs/anyui-LIVE/guide/editor/preview.md","/zh/docs/anyui-LIVE/guide/editor/Resource.md","/zh/docs/anyui-LIVE/guide/editor/CodeViewer.md","/zh/docs/anyui-LIVE/guide/editor/HistoryPanel.md"]},"/zh/docs/anyui-LIVE/guide/agent.md","/zh/docs/anyui-LIVE/guide/desktop.md","/zh/docs/anyui-LIVE/guide/data-safety.md",{"text":"主题","children":["/zh/docs/anyui-LIVE/guide/Subject/image.md","/zh/docs/anyui-LIVE/guide/Subject/font-library.md","/zh/docs/anyui-LIVE/guide/Subject/layout.md","/zh/docs/anyui-LIVE/guide/Subject/symbol.md","/zh/docs/anyui-LIVE/guide/Subject/animation.md","/zh/docs/anyui-LIVE/guide/Subject/global-style.md","/zh/docs/anyui-LIVE/guide/Subject/dynamic-lvgl-version.md","/zh/docs/anyui-LIVE/guide/Subject/dynamic-display-size.md","/zh/docs/anyui-LIVE/guide/Subject/override-screen-size.md","/zh/docs/anyui-LIVE/guide/Subject/codegen.md","/zh/docs/anyui-LIVE/guide/Subject/custom-code.md","/zh/docs/anyui-LIVE/guide/Subject/transplant.md","/zh/docs/anyui-LIVE/guide/Subject/simulator.md","/zh/docs/anyui-LIVE/guide/Subject/translation.md"]},"/zh/docs/anyui-LIVE/guide/faq.md"]}}},"colorMode":"auto","colorModeSwitch":true,"navbar":[],"repo":null,"selectLanguageText":"Languages","selectLanguageAriaLabel":"Select language","sidebar":"heading","sidebarDepth":2,"editLink":true,"editLinkText":"Edit this page","contributorsText":"Contributors","notFound":["There's nothing here.","How did we get here?","That's a Four-Oh-Four.","Looks like we've got some broken links."],"backToHome":"Take me home","openInNewWindow":"open in new window","toggleColorMode":"toggle color mode","toggleSidebar":"toggle sidebar"}`),km=Pe(Lm),nc=()=>km,tc=Symbol(""),Em=()=>{const e=Ue(tc);if(!e)throw new Error("useThemeLocaleData() is called without provider.");return e},Sm=(e,n)=>{const{locales:t,...i}=e;return{...i,...t==null?void 0:t[n]}},Im=kn({enhance({app:e}){const n=nc(),t=e._context.provides[va],i=O(()=>Sm(n.value,t.routeLocale.value));e.provide(tc,i),Object.defineProperties(e.config.globalProperties,{$theme:{get(){return n.value}},$themeLocale:{get(){return i.value}}})}}),Cm=Object.freeze(Object.defineProperty({__proto__:null,default:Im},Symbol.toStringTag,{value:"Module"})),De=()=>{const{pageData:e,pageFrontmatter:n,pageLang:t,siteData:i,siteLocaleData:o,...a}=fn();return{...a,page:e,frontmatter:n,lang:t,site:i,siteLocale:o,theme:nc(),themeLocale:Em()}},ic=Symbol(""),xm=e=>{const n=(t=e.value)=>{const i=window.document.documentElement;i.dataset.theme=t?"dark":"light"};nn(()=>{Ca(e,n)}),oo(()=>{n()})},Aa=()=>{const e=Ue(ic);if(!e)throw new Error("useDarkMode() is called without provider.");return e},Tm=()=>{const{themeLocale:e}=De(),n=tg(),t=Ta("vuepress-color-scheme",e.value.colorMode),i=O({get(){return e.value.colorModeSwitch?t.value==="auto"?n.value:t.value==="dark":e.value.colorMode==="dark"},set(o){o===n.value?t.value="auto":t.value=o?"dark":"light"}});Kn(ic,i),xm(i)},oc=Symbol("headers"),Vm=()=>{const e=Ul(oc);if(!e)throw new Error("useHeaders() is called without provider.");return e},Am=()=>{const{frontmatter:e,themeLocale:n}=De(),t=Pe([]),i=O(()=>e.value.sidebarDepth??n.value.sidebarDepth??2),o=()=>{if(i.value<=0){t.value=[];return}t.value=bg({levels:[2,i.value+1],ignore:[".vp-badge"]})};Pp(oc,t),yi(a=>{a==="beforeUnmount"?t.value=[]:o()})};let Do=null,Gt=null;const Rm={wait:()=>Do,pending:()=>{Do=new Promise(e=>{Gt=e})},resolve:()=>{Gt==null||Gt(),Do=null,Gt=null}},ac=()=>Rm,Rt=(e,n)=>{const{notFound:t,meta:i,path:o}=ri(e,n);return t?{text:o,link:o}:{text:i.title||o,link:o}},xt=(e="",n="")=>Zl(n)||mi(n)?n:`${sh(e)}${n}`,Om=e=>({text:e.title,link:e.link,children:Ra(e.children)}),Ra=e=>e?e.map(n=>Om(n)):[],rc=(e,n)=>[{text:e.title,children:Ra(n)}],sc=(e,n,t,i="")=>{const o=(a,r)=>{var l;const s=un(a)?Rt(xt(r,a)):un(a.link)?{...a,link:Yl(a.link)?Rt(xt(r,a.link)).link:a.link}:a;if("children"in s)return{...s,children:s.children.map(c=>o(c,xt(r,s.prefix)))};if(s.link===t){const c=((l=n[0])==null?void 0:l.level)===1?n[0].children:n;return{...s,children:Ra(c)}}return s};return e.map(a=>o(a,i))},Pm=(e,n,t,i)=>{const o=Ig(e).sort((a,r)=>r.length-a.length);for(const a of o)if(Kl(decodeURI(i),a)){const r=e[a];return r?r==="heading"?rc(n,t):sc(r,t,i,a):[]}return console.warn(`${decodeURI(i)} is missing sidebar config.`),[]},lc=Symbol("sidebarItems"),Oa=()=>{const e=Ue(lc);if(!e)throw new Error("useSidebarItems() is called without provider.");return e},Dm=(e,n,t,i,o)=>e===!1?[]:e==="heading"?rc(n,o):Array.isArray(e)?sc(e,o,t,i):ga(e)?Pm(e,n,o,t):[],zm=()=>{const{frontmatter:e,page:n,routeLocale:t,themeLocale:i}=De(),o=Vm(),a=Ml(),r=O(()=>e.value.home?!1:e.value.sidebar??i.value.sidebar??"heading"),s=O(()=>Dm(r.value,n.value,a.value,t.value,o.value));Kn(lc,s)},jm=ce({__name:"Badge",props:{type:{default:"tip"},text:{default:""},vertical:{default:void 0}},setup(e){return(n,t)=>(N(),te("span",{class:Je(["vp-badge",n.type]),style:Ot({verticalAlign:n.vertical})},[Se(n.$slots,"default",{},()=>[jn(Ie(n.text),1)])],6))}}),Fm=ce({__name:"VPFadeSlideYTransition",emits:["beforeEnter","beforeLeave"],setup(e){return(n,t)=>(N(),Ce(pa,{name:"vp-fade-slide-y",mode:"out-in",onBeforeEnter:t[0]||(t[0]=i=>n.$emit("beforeEnter")),onBeforeLeave:t[1]||(t[1]=i=>n.$emit("beforeLeave"))},{default:xe(()=>[Se(n.$slots,"default")]),_:3}))}}),Mm={key:0,class:"vp-features"},Gm=ce({__name:"VPHomeFeatures",setup(e){const{frontmatter:n}=De(),t=O(()=>n.value.features??[]);return(i,o)=>t.value.length?(N(),te("div",Mm,[(N(!0),te(be,null,Yn(t.value,a=>(N(),te("div",{key:a.title,class:"vp-feature"},[ie("h2",null,Ie(a.title),1),ie("p",null,Ie(a.details),1)]))),128))])):Re("",!0)}}),Wm=["innerHTML"],Um=["textContent"],Nm=ce({__name:"VPHomeFooter",setup(e){const n=vi(),t=O(()=>n.value.footer),i=O(()=>n.value.footerHtml);return(o,a)=>t.value?(N(),te(be,{key:0},[i.value?(N(),te("div",{key:0,class:"vp-footer","vp-footer":"",innerHTML:t.value},null,8,Wm)):(N(),te("div",{key:1,class:"vp-footer","vp-footer":"",textContent:Ie(t.value)},null,8,Um))],64)):Re("",!0)}}),Pn=ce({__name:"VPAutoLink",props:{config:{}},setup(e){return(n,t)=>(N(),Ce(J(kp),{config:n.config},Od({before:xe(()=>[Se(n.$slots,"before",fo(Pi(n.config)))]),after:xe(()=>[Se(n.$slots,"after",fo(Pi(n.config)))]),_:2},[n.$slots.default?{name:"default",fn:xe(()=>[Se(n.$slots,"default",fo(Pi(n.config)))]),key:"0"}:void 0]),1032,["config"]))}}),Hm={class:"vp-hero"},Bm={key:0,id:"main-title"},$m={key:1,class:"vp-hero-description"},qm={key:2,class:"vp-hero-actions"},Km=ce({__name:"VPHomeHero",setup(e){const{frontmatter:n,siteLocale:t}=De(),i=Aa(),o=O(()=>n.value.heroText===null?null:n.value.heroText||t.value.title||"Hello"),a=O(()=>n.value.tagline===null?null:n.value.tagline||t.value.description||"Welcome to your VuePress site"),r=O(()=>i.value&&n.value.heroImageDark!==void 0?n.value.heroImageDark:n.value.heroImage),s=O(()=>n.value.heroAlt||o.value||"hero"),l=O(()=>n.value.heroHeight??280),c=O(()=>Array.isArray(n.value.actions)?n.value.actions.map(({type:u="primary",...p})=>({type:u,...p})):[]),d=()=>{if(!r.value)return null;const u=K("img",{class:"vp-hero-image",src:La(r.value),alt:s.value,height:l.value});return n.value.heroImageDark===void 0?u:K(ba,()=>u)};return(u,p)=>(N(),te("header",Hm,[le(d),o.value?(N(),te("h1",Bm,Ie(o.value),1)):Re("",!0),a.value?(N(),te("p",$m,Ie(a.value),1)):Re("",!0),c.value.length?(N(),te("p",qm,[(N(!0),te(be,null,Yn(c.value,g=>(N(),Ce(Pn,{key:g.text,class:Je(["vp-hero-action-button",[g.type]]),config:g},null,8,["class","config"]))),128))])):Re("",!0)]))}}),Zm={class:"vp-home"},Ym={"vp-content":""},Jm=ce({__name:"VPHome",setup(e){return(n,t)=>(N(),te("main",Zm,[le(Km),le(Gm),ie("div",Ym,[le(J(_a))]),le(Nm)]))}}),Qm=["aria-hidden"],Xm=ce({__name:"VPNavbarBrand",setup(e){const{routeLocale:n,siteLocale:t,themeLocale:i}=De(),o=Aa(),a=O(()=>i.value.home||n.value),r=O(()=>t.value.title),s=O(()=>o.value&&i.value.logoDark!==void 0?i.value.logoDark:i.value.logo),l=O(()=>i.value.logoAlt??r.value),c=O(()=>r.value.toLocaleUpperCase().trim()===l.value.toLocaleUpperCase().trim()),d=()=>{if(!s.value)return null;const u=K("img",{class:"vp-site-logo",src:La(s.value),alt:l.value});return i.value.logoDark===void 0?u:K(ba,()=>u)};return(u,p)=>(N(),Ce(J(co),{to:a.value},{default:xe(()=>[le(d),r.value?(N(),te("span",{key:0,class:Je(["vp-site-name",{"vp-hide-mobile":s.value}]),"aria-hidden":c.value},Ie(r.value),11,Qm)):Re("",!0)]),_:1},8,["to"]))}}),cc=ce({__name:"VPDropdownTransition",setup(e){const n=i=>{i.style.height=`${i.scrollHeight}px`},t=i=>{i.style.height=""};return(i,o)=>(N(),Ce(pa,{name:"vp-dropdown",onEnter:n,onAfterEnter:t,onBeforeLeave:n},{default:xe(()=>[Se(i.$slots,"default")]),_:3}))}}),ef=["aria-label"],nf={class:"title"},tf=["aria-label"],of={class:"title"},af={class:"vp-navbar-dropdown"},rf={class:"vp-navbar-dropdown-subtitle"},sf={key:1},lf={class:"vp-navbar-dropdown-subitem-wrapper"},cf=ce({__name:"VPNavbarDropdown",props:{config:{}},setup(e){const n=e,{config:t}=aa(n),[i,o]=Ia(),a=O(()=>t.value.ariaLabel||t.value.text),r=(l,c)=>c[c.length-1]===l,s=l=>{l.detail===0?o():o(!1)};return yi(()=>{o(!1)}),(l,c)=>(N(),te("div",{class:Je(["vp-navbar-dropdown-wrapper",{open:J(i)}])},[ie("button",{class:"vp-navbar-dropdown-title",type:"button","aria-label":a.value,onClick:s},[ie("span",nf,Ie(J(t).text),1),c[1]||(c[1]=ie("span",{class:"arrow down"},null,-1))],8,ef),ie("button",{class:"vp-navbar-dropdown-title-mobile",type:"button","aria-label":a.value,onClick:c[0]||(c[0]=()=>J(o)())},[ie("span",of,Ie(J(t).text),1),ie("span",{class:Je(["arrow",J(i)?"down":"right"])},null,2)],8,tf),le(cc,null,{default:xe(()=>[Hi(ie("ul",af,[(N(!0),te(be,null,Yn(J(t).children,d=>(N(),te("li",{key:d.text,class:"vp-navbar-dropdown-item"},["children"in d?(N(),te(be,{key:0},[ie("h4",rf,[d.link?(N(),Ce(Pn,{key:0,config:d,onFocusout:()=>{r(d,J(t).children)&&d.children.length===0&&(i.value=!1)}},null,8,["config","onFocusout"])):(N(),te("span",sf,Ie(d.text),1))]),ie("ul",lf,[(N(!0),te(be,null,Yn(d.children,u=>(N(),te("li",{key:u.link,class:"vp-navbar-dropdown-subitem"},[le(Pn,{config:u,onFocusout:()=>{r(u,d.children)&&r(d,J(t).children)&&J(o)(!1)}},null,8,["config","onFocusout"])]))),128))])],64)):(N(),Ce(Pn,{key:1,config:d,onFocusout:()=>{r(d,J(t).children)&&J(o)(!1)}},null,8,["config","onFocusout"]))]))),128))],512),[[Ki,J(i)]])]),_:1})],2))}}),dc=(e,n="")=>un(e)?Rt(xt(n,e)):"children"in e?{...e,children:e.children.map(t=>dc(t,xt(n,e.prefix)))}:{...e,link:Yl(e.link)?Rt(xt(n,e.link)).link:e.link},df=()=>{const{themeLocale:e}=De();return O(()=>(e.value.navbar||[]).map(n=>dc(n)))},uc=e=>!fi(e)||e.includes("github.com")?"GitHub":e.includes("bitbucket.org")?"Bitbucket":e.includes("gitlab.com")?"GitLab":e.includes("gitee.com")?"Gitee":null,uf=()=>{const{themeLocale:e}=De(),n=O(()=>e.value.repo),t=O(()=>n.value?uc(n.value):null),i=O(()=>n.value&&!fi(n.value)?`https://github.com/${n.value}`:n.value),o=O(()=>i.value?e.value.repoLabel?e.value.repoLabel:t.value===null?"Source":t.value:null);return O(()=>!i.value||!o.value?[]:[{text:o.value,link:i.value}])},hf=()=>{const e=gt(),n=Eg(),{routeLocale:t,site:i,siteLocale:o,theme:a,themeLocale:r}=De();return O(()=>{const s=Object.keys(i.value.locales);if(s.length<2)return[];const l=e.path,c=e.fullPath;return[{text:`${r.value.selectLanguageText}`,ariaLabel:`${r.value.selectLanguageAriaLabel??r.value.selectLanguageText}`,children:s.map(u=>{var I,S;const p=((I=i.value.locales)==null?void 0:I[u])??{},g=((S=a.value.locales)==null?void 0:S[u])??{},y=`${p.lang}`,b=g.selectLanguageName??y;if(y===o.value.lang)return{text:b,activeMatch:".",link:e.fullPath};const k=l.replace(t.value,u);return{text:b,link:n.value.some(m=>m===k)?c.replace(l,k):g.home??u}})}]})},pf="719px",gf={mobile:pf};var si;(function(e){e.Mobile="mobile"})(si||(si={}));const mf={[si.Mobile]:Number.parseInt(gf.mobile.replace("px",""),10)},hc=(e,n)=>{const t=mf[e];Number.isInteger(t)&&(Ne("orientationchange",()=>{n(t)},!1),Ne("resize",()=>{n(t)},!1),nn(()=>{n(t)}))},ff=["aria-label"],pc=ce({__name:"VPNavbarItems",setup(e){const{themeLocale:n}=De(),t=df(),i=hf(),o=uf(),a=Pe(!1),r=O(()=>n.value.navbarLabel??"site navigation"),s=O(()=>[...t.value,...i.value,...o.value]);return hc(si.Mobile,l=>{a.value=window.innerWidth<l}),(l,c)=>s.value.length?(N(),te("nav",{key:0,class:"vp-navbar-items","aria-label":r.value},[(N(!0),te(be,null,Yn(s.value,d=>(N(),te("div",{key:d.text,class:"vp-navbar-item"},["children"in d?(N(),Ce(cf,{key:0,class:Je({mobile:a.value}),config:d},null,8,["class","config"])):(N(),Ce(Pn,{key:1,config:d},null,8,["config"]))]))),128))],8,ff)):Re("",!0)}}),Pt=(e,n)=>{const t=e.__vccOpts||e;for(const[i,o]of n)t[i]=o;return t},vf={},yf={class:"dark-icon",viewBox:"0 0 32 32"};function wf(e,n){return N(),te("svg",yf,[...n[0]||(n[0]=[ie("path",{d:"M13.502 5.414a15.075 15.075 0 0 0 11.594 18.194a11.113 11.113 0 0 1-7.975 3.39c-.138 0-.278.005-.418 0a11.094 11.094 0 0 1-3.2-21.584M14.98 3a1.002 1.002 0 0 0-.175.016a13.096 13.096 0 0 0 1.825 25.981c.164.006.328 0 .49 0a13.072 13.072 0 0 0 10.703-5.555a1.01 1.01 0 0 0-.783-1.565A13.08 13.08 0 0 1 15.89 4.38A1.015 1.015 0 0 0 14.98 3z",fill:"currentColor"},null,-1)])])}const bf=Pt(vf,[["render",wf]]),_f={},Lf={class:"light-icon",viewBox:"0 0 32 32"};function kf(e,n){return N(),te("svg",Lf,[...n[0]||(n[0]=[lu('<path d="M16 12.005a4 4 0 1 1-4 4a4.005 4.005 0 0 1 4-4m0-2a6 6 0 1 0 6 6a6 6 0 0 0-6-6z" fill="currentColor"></path><path d="M5.394 6.813l1.414-1.415l3.506 3.506L8.9 10.318z" fill="currentColor"></path><path d="M2 15.005h5v2H2z" fill="currentColor"></path><path d="M5.394 25.197L8.9 21.691l1.414 1.415l-3.506 3.505z" fill="currentColor"></path><path d="M15 25.005h2v5h-2z" fill="currentColor"></path><path d="M21.687 23.106l1.414-1.415l3.506 3.506l-1.414 1.414z" fill="currentColor"></path><path d="M25 15.005h5v2h-5z" fill="currentColor"></path><path d="M21.687 8.904l3.506-3.506l1.414 1.415l-3.506 3.505z" fill="currentColor"></path><path d="M15 2.005h2v5h-2z" fill="currentColor"></path>',9)])])}const Ef=Pt(_f,[["render",kf]]),Sf=["title"],If=ce({__name:"VPToggleColorModeButton",setup(e){const{themeLocale:n}=De(),t=Aa(),i=()=>{t.value=!t.value};return(o,a)=>(N(),te("button",{type:"button",class:"vp-toggle-color-mode-button",title:J(n).toggleColorMode,onClick:i},[Hi(le(Ef,null,null,512),[[Ki,!J(t)]]),Hi(le(bf,null,null,512),[[Ki,J(t)]])],8,Sf))}}),Cf=["title"],xf=ce({__name:"VPToggleSidebarButton",emits:["toggle"],setup(e){const{themeLocale:n}=De();return(t,i)=>(N(),te("div",{class:"vp-toggle-sidebar-button",title:J(n).toggleSidebar,"aria-expanded":"false",role:"button",tabindex:"0",onClick:i[0]||(i[0]=o=>t.$emit("toggle"))},[...i[1]||(i[1]=[ie("div",{class:"icon","aria-hidden":"true"},[ie("span"),ie("span"),ie("span")],-1)])],8,Cf))}}),Tf={ref:"navbar-brand"},Vf=ce({__name:"VPNavbar",emits:["toggleSidebar"],setup(e){const n=ql("SearchBox")?Ks("SearchBox"):()=>null,{themeLocale:t}=De(),i=Ua("navbar"),o=Ua("navbar-brand"),a=Pe(0),r=O(()=>a.value?{maxWidth:`${a.value}px`}:{}),s=(l,c)=>{var p;const d=(p=l==null?void 0:l.ownerDocument.defaultView)==null?void 0:p.getComputedStyle(l,null)[c],u=Number.parseInt(d,10);return Number.isNaN(u)?0:u};return hc(si.Mobile,l=>{var d;const c=s(i.value,"paddingLeft")+s(i.value,"paddingRight");window.innerWidth<l?a.value=0:a.value=i.value.offsetWidth-c-(((d=o.value)==null?void 0:d.offsetWidth)??0)}),(l,c)=>(N(),te("header",{ref_key:"navbar",ref:i,class:"vp-navbar","vp-navbar":""},[le(xf,{onToggle:c[0]||(c[0]=d=>l.$emit("toggleSidebar"))}),ie("span",Tf,[le(Xm)],512),ie("div",{class:"vp-navbar-items-wrapper",style:Ot(r.value)},[Se(l.$slots,"before"),le(pc,{class:"vp-hide-mobile"}),Se(l.$slots,"after"),J(t).colorModeSwitch?(N(),Ce(If,{key:0})):Re("",!0),le(J(n))],4)],512))}}),Af={},Rf={class:"edit-icon",viewBox:"0 0 1024 1024"};function Of(e,n){return N(),te("svg",Rf,[...n[0]||(n[0]=[ie("g",{fill:"currentColor"},[ie("path",{d:"M430.818 653.65a60.46 60.46 0 0 1-50.96-93.281l71.69-114.012 7.773-10.365L816.038 80.138A60.46 60.46 0 0 1 859.225 62a60.46 60.46 0 0 1 43.186 18.138l43.186 43.186a60.46 60.46 0 0 1 0 86.373L588.879 565.55l-8.637 8.637-117.466 68.234a60.46 60.46 0 0 1-31.958 11.229z"}),ie("path",{d:"M728.802 962H252.891A190.883 190.883 0 0 1 62.008 771.98V296.934a190.883 190.883 0 0 1 190.883-192.61h267.754a60.46 60.46 0 0 1 0 120.92H252.891a69.962 69.962 0 0 0-69.098 69.099V771.98a69.962 69.962 0 0 0 69.098 69.098h475.911A69.962 69.962 0 0 0 797.9 771.98V503.363a60.46 60.46 0 1 1 120.922 0V771.98A190.883 190.883 0 0 1 728.802 962z"})],-1)])])}const Pf=Pt(Af,[["render",Of]]),Df={GitHub:":repo/edit/:branch/:path",GitLab:":repo/-/edit/:branch/:path",Gitee:":repo/edit/:branch/:path",Bitbucket:":repo/src/:branch/:path?mode=edit&spa=0&at=:branch&fileviewer=file-view-default"},zf=({docsRepo:e,editLinkPattern:n})=>{if(n)return n;const t=uc(e);return t!==null?Df[t]:null},jf=({docsRepo:e,docsBranch:n,docsDir:t,filePathRelative:i,editLinkPattern:o})=>{if(!i)return null;const a=zf({docsRepo:e,editLinkPattern:o});return a?a.replace(/:repo/,fi(e)?e:`https://github.com/${e}`).replace(/:branch/,n).replace(/:path/,Sl(`${El(t)}/${i}`)):null},Ff=()=>{const{frontmatter:e,page:n,themeLocale:t}=De();return O(()=>{if(!(e.value.editLink??t.value.editLink??!0))return null;const{repo:o,docsRepo:a=o,docsBranch:r="main",docsDir:s="",editLinkText:l}=t.value;if(!a)return null;const c=jf({docsRepo:a,docsBranch:r,docsDir:s,filePathRelative:n.value.filePathRelative,editLinkPattern:e.value.editLinkPattern??t.value.editLinkPattern});return c?{text:l??"Edit this page",link:c}:null})},Mf={class:"vp-page-meta"},Gf={key:0,class:"vp-meta-item edit-link"},Wf={class:"vp-meta-item git-info"},Uf={key:0,class:"vp-meta-item last-updated"},Nf={class:"meta-item-label"},Hf=["datetime"],Bf={key:1,class:"vp-meta-item contributors"},$f={class:"meta-item-label"},qf={class:"meta-item-info"},Kf=["title"],Zf=ce({__name:"VPPageMeta",setup(e){const{frontmatter:n,themeLocale:t}=De(),i=Jl(()=>n.value.contributors??t.value.contributors??!0),o=Ff(),a=Ql(()=>n.value.lastUpdated??t.value.lastUpdated??!0);return(r,s)=>(N(),te("footer",Mf,[J(o)?(N(),te("div",Gf,[le(Pn,{class:"label",config:J(o)},{before:xe(()=>[le(Pf)]),_:1},8,["config"])])):Re("",!0),ie("div",Wf,[J(a)?(N(),te("div",Uf,[ie("span",Nf,Ie(J(t).lastUpdatedText??J(a).locale)+": ",1),ie("time",{class:"meta-item-info",datetime:J(a).iso,"data-allow-mismatch":""},Ie(J(a).text),9,Hf)])):Re("",!0),J(i).length?(N(),te("div",Bf,[ie("span",$f,Ie(J(t).contributorsText)+": ",1),ie("span",qf,[(N(!0),te(be,null,Yn(J(i),(l,c)=>(N(),te(be,{key:c},[ie("span",{class:"contributor",title:`email: ${l.email}`},Ie(l.name),9,Kf),c!==J(i).length-1?(N(),te(be,{key:0},[jn(", ")],64)):Re("",!0)],64))),128))])])):Re("",!0)])]))}}),Yf=()=>{const e=pt(),n=gt();return t=>{t&&(Zl(t)?n.fullPath!==t&&e.push(t):mi(t)?window.open(t):e.push(encodeURI(t)))}},ns=(e,n)=>e===!1?!1:un(e)?Rt(e,n):ga(e)?{...e,link:Rt(e.link,n).link}:null,Yo=(e,n,t)=>{const i=e.findIndex(a=>a.link===n);if(i!==-1){const a=e[i+t];return a?a.link?a:"prefix"in a&&!ri(a.prefix).notFound?{...a,link:a.prefix}:null:null}for(const a of e)if("children"in a){const r=Yo(a.children,n,t);if(r)return r}const o=e.findIndex(a=>"prefix"in a&&a.prefix===n);if(o!==-1){const a=e[o+t];return a?a.link?a:"prefix"in a&&!ri(a.prefix).notFound?{...a,link:a.prefix}:null:null}return null},Jf=()=>{const{frontmatter:e,themeLocale:n}=De(),t=Oa(),i=Ml(),o=O(()=>{const r=ns(e.value.prev,i.value);return r===!1?null:r??(n.value.prev===!1?null:Yo(t.value,i.value,-1))}),a=O(()=>{const r=ns(e.value.next,i.value);return r===!1?null:r??(n.value.next===!1?null:Yo(t.value,i.value,1))});return{prevLink:o,nextLink:a}},Qf=["aria-label"],Xf={class:"hint"},ev={class:"link"},nv={class:"external-link"},tv={class:"hint"},iv={class:"link"},ov={class:"external-link"},av=ce({__name:"VPPageNav",setup(e){const{themeLocale:n}=De(),t=Yf(),{prevLink:i,nextLink:o}=Jf(),a=O(()=>n.value.pageNavbarLabel??"page navigation");return Ne("keydown",r=>{r.altKey&&(r.key==="ArrowRight"?o.value&&(t(o.value.link),r.preventDefault()):r.key==="ArrowLeft"&&i.value&&(t(i.value.link),r.preventDefault()))}),(r,s)=>J(i)||J(o)?(N(),te("nav",{key:0,class:"vp-page-nav","aria-label":a.value},[J(i)?(N(),Ce(Pn,{key:0,class:"prev",config:J(i)},{default:xe(()=>[ie("div",Xf,[s[0]||(s[0]=ie("span",{class:"arrow left"},null,-1)),jn(" "+Ie(J(n).prev??"Prev"),1)]),ie("div",ev,[ie("span",nv,Ie(J(i).text),1)])]),_:1},8,["config"])):Re("",!0),J(o)?(N(),Ce(Pn,{key:1,class:"next",config:J(o)},{default:xe(()=>[ie("div",tv,[jn(Ie(J(n).next??"Next")+" ",1),s[1]||(s[1]=ie("span",{class:"arrow right"},null,-1))]),ie("div",iv,[ie("span",ov,Ie(J(o).text),1)])]),_:1},8,["config"])):Re("",!0)],8,Qf)):Re("",!0)}}),rv={class:"vp-page"},sv={"vp-content":""},lv=ce({__name:"VPPage",setup(e){return(n,t)=>(N(),te("main",rv,[Se(n.$slots,"top"),ie("div",sv,[Se(n.$slots,"content-top"),le(J(_a)),Se(n.$slots,"content-bottom")]),le(Zf),le(av),Se(n.$slots,"bottom")]))}}),ts=e=>decodeURI(e).replace(/#.*$/,"").replace(/(index)?\.(md|html)$/,""),cv=(e,n)=>{if(n.hash===e)return!0;const t=ts(n.path),i=ts(e);return t===i},gc=(e,n)=>e.link&&cv(e.link,n)?!0:"children"in e?e.children.some(t=>gc(t,n)):!1,dv={class:"vp-sidebar-children"},uv=ce({__name:"VPSidebarItem",props:{item:{},depth:{default:0}},setup(e){const n=e,{item:t,depth:i}=aa(n),o=gt(),a=pt(),r=O(()=>t.value.collapsible),s=O(()=>gc(t.value,o)),l=O(()=>({"vp-sidebar-item":!0,"vp-sidebar-heading":i.value===0,active:s.value,collapsible:r.value})),c=O(()=>r.value?s.value:!0),[d,u]=Ia(c.value),p=y=>{r.value&&(y.preventDefault(),u())},g=a.afterEach(()=>{hi(()=>{d.value=c.value})});return la(()=>{g()}),(y,b)=>{const k=Ks("VPSidebarItem",!0);return N(),te("li",null,[J(t).link?(N(),Ce(Pn,{key:0,class:Je(l.value),config:J(t)},{after:xe(()=>[r.value?(N(),te("span",{key:0,class:Je(["arrow",J(d)?"down":"right"])},null,2)):Re("",!0)]),_:1},8,["class","config"])):(N(),te("p",{key:1,tabindex:"0",class:Je(l.value),onClick:p,onKeydown:Bu(p,["enter"])},[jn(Ie(J(t).text)+" ",1),r.value?(N(),te("span",{key:0,class:Je(["arrow",J(d)?"down":"right"])},null,2)):Re("",!0)],34)),"children"in J(t)&&J(t).children.length?(N(),Ce(cc,{key:2},{default:xe(()=>[Hi(ie("ul",dv,[(N(!0),te(be,null,Yn(J(t).children,I=>(N(),Ce(k,{key:`${J(i)}${I.text}${I.link}`,item:I,depth:J(i)+1},null,8,["item","depth"]))),128))],512),[[Ki,J(d)]])]),_:1})):Re("",!0)])}}}),hv={key:0,class:"vp-sidebar-items"},pv=ce({__name:"VPSidebarItems",setup(e){const n=gt(),t=Oa();return nn(()=>{Ke(()=>n.hash,i=>{const o=document.querySelector(".vp-sidebar");if(!o)return;const a=document.querySelector(`.vp-sidebar .vp-sidebar-item.auto-link[href="${n.path}${i}"]`);if(!a)return;const{top:r,height:s}=o.getBoundingClientRect(),{top:l,height:c}=a.getBoundingClientRect();l<r?a.scrollIntoView(!0):l+c>r+s&&a.scrollIntoView(!1)})}),(i,o)=>J(t).length?(N(),te("ul",hv,[(N(!0),te(be,null,Yn(J(t),a=>(N(),Ce(uv,{key:`${a.text}${a.link}`,item:a},null,8,["item"]))),128))])):Re("",!0)}}),gv={class:"vp-sidebar","vp-sidebar":""},mv=ce({__name:"VPSidebar",setup(e){return(n,t)=>(N(),te("aside",gv,[le(pc),Se(n.$slots,"top"),le(pv),Se(n.$slots,"bottom")]))}}),fv=ce({__name:"Layout",setup(e){const{frontmatter:n,page:t,themeLocale:i}=De(),o=O(()=>n.value.navbar??i.value.navbar??!0),a=Oa(),r=Pe(!1),s=k=>{r.value=typeof k=="boolean"?k:!r.value},l={x:0,y:0},c=k=>{l.x=k.changedTouches[0].clientX,l.y=k.changedTouches[0].clientY},d=k=>{const I=k.changedTouches[0].clientX-l.x,S=k.changedTouches[0].clientY-l.y;Math.abs(I)>Math.abs(S)&&Math.abs(I)>40&&(I>0&&l.x<=80?s(!0):s(!1))},u=O(()=>n.value.externalLinkIcon??i.value.externalLinkIcon??!0),p=O(()=>[{"no-navbar":!o.value,"no-sidebar":!a.value.length,"sidebar-open":r.value,"external-link-icon":u.value},n.value.pageClass]);yi(()=>{s(!1)});const g=ac(),y=g.resolve,b=g.pending;return(k,I)=>(N(),te("div",{class:Je(["vp-theme-container",p.value]),"vp-container":"",onTouchstart:c,onTouchend:d},[Se(k.$slots,"navbar",{},()=>[o.value?(N(),Ce(Vf,{key:0,onToggleSidebar:s},{before:xe(()=>[Se(k.$slots,"navbar-before")]),after:xe(()=>[Se(k.$slots,"navbar-after")]),_:3})):Re("",!0)]),ie("div",{class:"vp-sidebar-mask",onClick:I[0]||(I[0]=S=>s(!1))}),Se(k.$slots,"sidebar",{},()=>[le(mv,null,{top:xe(()=>[Se(k.$slots,"sidebar-top")]),bottom:xe(()=>[Se(k.$slots,"sidebar-bottom")]),_:3})]),Se(k.$slots,"page",{},()=>[le(Fm,{onBeforeEnter:J(y),onBeforeLeave:J(b)},{default:xe(()=>[J(n).home?(N(),Ce(Jm,{key:0})):(N(),Ce(lv,{key:J(t).path},{top:xe(()=>[Se(k.$slots,"page-top")]),"content-top":xe(()=>[Se(k.$slots,"page-content-top")]),"content-bottom":xe(()=>[Se(k.$slots,"page-content-bottom")]),bottom:xe(()=>[Se(k.$slots,"page-bottom")]),_:3}))]),_:3},8,["onBeforeEnter","onBeforeLeave"])])],34))}}),vv={class:"vp-theme-container","vp-container":""},yv={class:"page"},wv={"vp-content":""},bv=ce({__name:"NotFound",setup(e){const{routeLocale:n,themeLocale:t}=De(),i=O(()=>t.value.notFound??["Not Found"]),o=()=>i.value[Math.floor(Math.random()*i.value.length)],a=O(()=>t.value.home??n.value),r=O(()=>t.value.backToHome??"Back to home");return(s,l)=>(N(),te("div",vv,[ie("main",yv,[ie("div",wv,[l[0]||(l[0]=ie("h1",null,"404",-1)),ie("blockquote",null,Ie(o()),1),le(J(co),{to:a.value},{default:xe(()=>[jn(Ie(r.value),1)]),_:1},8,["to"])])])]))}}),_v=Pt(bv,[["__scopeId","data-v-30fc94a0"]]),Lv=kn({enhance({app:e,router:n}){ql("Badge")||e.component("Badge",jm);const t=n.options.scrollBehavior;n.options.scrollBehavior=async(...i)=>(await ac().wait(),t(...i))},setup(){Tm(),Am(),zm()},layouts:{Layout:fv,NotFound:_v}}),kv=Object.freeze(Object.defineProperty({__proto__:null,default:Lv},Symbol.toStringTag,{value:"Module"})),Ev=[{title:"anyui-LIVE — LVGL UI Designer",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Video Demo",slug:"video-demo",link:"#video-demo",children:[]},{level:2,title:"Core Features",slug:"core-features",link:"#core-features",children:[{level:3,title:"Lightweight & Zero-Installation, Ready for Direct Online Use",slug:"lightweight-zero-installation-ready-for-direct-online-use",link:"#lightweight-zero-installation-ready-for-direct-online-use",children:[]},{level:3,title:"Desktop App for Local Workflow",slug:"desktop-app-for-local-workflow",link:"#desktop-app-for-local-workflow",children:[]},{level:3,title:"Automatic System Updates",slug:"automatic-system-updates",link:"#automatic-system-updates",children:[]},{level:3,title:"Cross-Platform Compatibility",slug:"cross-platform-compatibility",link:"#cross-platform-compatibility",children:[]},{level:3,title:"Native Rendering Support",slug:"native-rendering-support",link:"#native-rendering-support",children:[]},{level:3,title:"Live Preview Support",slug:"live-preview-support",link:"#live-preview-support",children:[]},{level:3,title:"Dynamic LVGL Version Switching",slug:"dynamic-lvgl-version-switching",link:"#dynamic-lvgl-version-switching",children:[]},{level:3,title:"Dynamic Screen-Size Support",slug:"dynamic-screen-size-support",link:"#dynamic-screen-size-support",children:[]}]},{level:2,title:"Built-in AI Agent",slug:"built-in-ai-agent",link:"#built-in-ai-agent",children:[]},{level:2,title:"Contact Us",slug:"contact-us",link:"#contact-us",children:[]}],path:"/",pathLocale:"/",extraFields:["anyui-LIVE — LVGL UI Designer",`
  🚀 New
  Agent of anyui-LIVE is available!
  Try now →


Overview
anyui-LIVE is a visual environment for LVGL product delivery, available in the browser and as a desktop app. It combines project workspace management, a live editor, preview tooling, code generation, and a local simulator, so teams can move from UI design to deployable output inside one product-focused workflow.
Video Demo

Core Features
Lightweight &amp; Zero-Installation, Ready for Direct Online Use
Unlike other LVGL design tools that often weigh hundreds of megabytes or even gigabytes, anyui-LIVE runs directly in your browser with no installation required.
Desktop App for Local Workflow
When you need to work closer to your codebase, the anyui-LIVE desktop app exports generated sources straight into project folders for each LVGL version and builds the simulator from the editor. Desktop and browser versions share the same projects and design workflow.
Automatic System Updates
Tired of re‑downloading and reinstalling for bug fixes and new feature releases? In the browser, no need: updates are delivered automatically. The desktop app is updated by installing the latest release.
Cross-Platform Compatibility
Works on Windows, macOS and Linux — in the browser (Chrome recommended), or as the desktop app.
Native Rendering Support
Components render natively in real time during editing, delivering device-accurate output for true WYSIWYG (What-You-See-Is-What-You-Get).
Live Preview Support
Not just visuals, component behaviors can also be previewed in real time.
Dynamic LVGL Version Switching
Want to compare visuals and performance across different LVGL versions for one project? Easily switch between versions for live previews.
Dynamic Screen-Size Support
No full redesign required if your target display dimensions change after you finish your design. Update the project's screen size in the editor and let flex layouts adapt the interface.
Built-in AI Agent
anyui-LIVE ships a built-in AI agent that integrates with the editor, so agent-built interfaces follow the exact same layout, style, and code generation pipeline as hand-built ones.

Builds real LVGL UIs — the agent creates, updates, and deletes actual widgets, and the result exports through the normal code generation flow.
Planning &amp; approval first — every widget change starts from a plan you review and approve before the agent changes your design.
Version-aware LVGL knowledge — the agent composes valid components for the LVGL version your project targets.
Grounded in your project — the agent reads the current screen, selection, and project configuration as context, then applies changes incrementally with progress reporting.
Bring your own model — connect the LLM endpoint you already use; credentials are stored encrypted on your device.

Open the Agent panel inside the editor, describe the screen you need, and start from an approved plan.
Get started with anyui-LIVE to set up a workspace, open the editor, and generate product-ready LVGL output.
Contact Us

  
    
    Cooperation
  
  
    
    WeChat Group
  
  
    
    QQ Group
  
  
    
    Subscribe
  

`,"anyui-LIVE"]},{title:"anyui-LIVE — LVGL 界面设计器",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"核心功能",slug:"核心功能",link:"#核心功能",children:[{level:3,title:"轻量级、零安装，直接在线使用",slug:"轻量级、零安装-直接在线使用",link:"#轻量级、零安装-直接在线使用",children:[]},{level:3,title:"桌面应用，贴近本地工程",slug:"桌面应用-贴近本地工程",link:"#桌面应用-贴近本地工程",children:[]},{level:3,title:"自动更新",slug:"自动更新",link:"#自动更新",children:[]},{level:3,title:"跨平台兼容",slug:"跨平台兼容",link:"#跨平台兼容",children:[]},{level:3,title:"原生渲染支持",slug:"原生渲染支持",link:"#原生渲染支持",children:[]},{level:3,title:"实时预览支持",slug:"实时预览支持",link:"#实时预览支持",children:[]},{level:3,title:"动态 LVGL 版本切换",slug:"动态-lvgl-版本切换",link:"#动态-lvgl-版本切换",children:[]},{level:3,title:"动态屏幕尺寸支持",slug:"动态屏幕尺寸支持",link:"#动态屏幕尺寸支持",children:[]}]},{level:2,title:"内置智能AI助手",slug:"内置智能ai助手",link:"#内置智能ai助手",children:[]},{level:2,title:"联系我们",slug:"联系我们",link:"#联系我们",children:[]}],path:"/zh/",pathLocale:"/zh/",extraFields:["anyui-LIVE — LVGL 界面设计器",`
  🚀 新功能
  anyui-LIVE 智能AI助手来了！
  马上体验 →


概述
anyui-LIVE 是一个面向 LVGL 产品交付的可视化环境，同时提供浏览器版与桌面应用。它将项目工作区管理、实时编辑器、预览能力、代码生成与本地模拟器整合在同一套产品工作流中，帮助团队从界面设计走到可部署输出。

核心功能
轻量级、零安装，直接在线使用
与其他动辄数百 MB 甚至 GB 的 LVGL 设计工具不同，anyui-LIVE 直接在浏览器中运行，无需安装任何软件。
桌面应用，贴近本地工程
需要更贴近代码库地工作时，可使用 anyui-LIVE 桌面应用：它会把各 LVGL 版本生成的源码直接导出到项目文件夹，并可在编辑器中构建模拟器。桌面版与浏览器版共用同一套项目与设计流程。
自动更新
还在为修复 Bug 和新功能反复下载、重新安装而烦恼吗？浏览器版无需如此，更新会自动完成；桌面应用则以新版本形式安装更新。
跨平台兼容
支持 Windows、macOS 和 Linux —— 在浏览器中运行（推荐使用 Chrome），或使用桌面应用。
原生渲染支持
编辑过程中组件以原生方式渲染，输出结果与真实设备一致，真正做到「所见即所得」(WYSIWYG)。
实时预览支持
不仅是视觉效果，组件的交互行为也能实时预览。
动态 LVGL 版本切换
想对比同一个项目在不同 LVGL 版本下的视觉效果与性能表现？轻松切换版本即可进行实时预览。
动态屏幕尺寸支持
设计完成后，如果目标显示尺寸发生变化，也无需重新设计。在编辑器中更新项目的屏幕尺寸，弹性布局会随之自动适配界面。
内置智能AI助手
anyui-LIVE 内置智能 AI 助手，与编辑器无缝集成，因此由 Agent 构建的界面在布局、样式与代码生成流程上与手工设计完全一致。

构建真实的 LVGL 界面 —— Agent 会创建、更新和删除真实组件，产物可走正常的代码生成流程导出。
先规划、再审批 —— 任何组件变更都会先给出计划，经你确认后 Agent 才会改动设计。
贴合目标版本 —— Agent 依据项目所选 LVGL 版本生成合法、版本正确的组件。
贴合当前项目 —— Agent 会读取当前页面、选中项与项目配置作为上下文，并逐步应用变更、实时汇报进度。
自带模型接入 —— 可接入你已有的 LLM 端点，凭据加密保存在本地设备上。

在编辑器内打开 Agent 面板，描述你需要的界面，即可从一份经过审批的计划开始构建。
开始使用 anyui-LIVE，从工作区创建项目、进入编辑器并生成面向产品交付的 LVGL 输出。
联系我们

  
    
    合作咨询
  
  
    
    微信交流群
  
  
    
    QQ交流群
  
  
    
    公众号
  

`,"anyui-LIVE"]},{title:"LVGL Master Designer",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[{level:3,title:"Core Capabilities",slug:"core-capabilities",link:"#core-capabilities",children:[]}]},{level:2,title:"Contact Us",slug:"contact-us",link:"#contact-us",children:[]}],path:"/docs/anyui/",pathLocale:"/",extraFields:["LVGL Master Designer",`
🚀 anyui-LIVE Desktop is officially available. Read the latest release note and switch to the next-generation live and online anyui-LIVE workflow.


  

Overview
anyui is a comprehensive visual development environment specifically designed for LVGL (Light and Versatile Graphics Library). It provides developers and embedded systems engineers with tools to design, prototype, and generate production-ready user interfaces without manual code implementation.
Core Capabilities

High-Efficiency Design: Create sophisticated UIs in record time with intuitive tools
Automated Resource Management: Smart handling of images, fonts, and multimedia assets
Advanced Component Architecture: Build complex interfaces using higher-order components
One-Click Generation: Export code and run simulations with a single operation
Streamlined Workflow: Accelerate development from design to deployment seamlessly

Get started with anyui to streamline your embedded UI development workflow.
Contact Us

  
    
    Cooperation
  
  
    
    WeChat Group
  
  
    
    QQ Group
  
  
    
    Subscribe
  

`]},{title:"Getting Started",headers:[{level:2,title:"Installation",slug:"installation",link:"#installation",children:[]},{level:2,title:"Project Creation",slug:"project-creation",link:"#project-creation",children:[]},{level:2,title:"Design Environment Layout",slug:"design-environment-layout",link:"#design-environment-layout",children:[]},{level:2,title:"Design Workflow",slug:"design-workflow",link:"#design-workflow",children:[]},{level:2,title:"Code Generation",slug:"code-generation",link:"#code-generation",children:[]},{level:2,title:"Simulation",slug:"simulation",link:"#simulation",children:[]},{level:2,title:"Project Persistence",slug:"project-persistence",link:"#project-persistence",children:[]},{level:2,title:"Next Steps",slug:"next-steps",link:"#next-steps",children:[]}],path:"/docs/anyui/get-started.html",pathLocale:"/",extraFields:["Getting Started",`This guide provides concise instructions to help you quickly get started with anyui for LVGL UI development.
Installation
For detailed installation instructions, please refer to the Installation guide.
Project Creation

Warning
Please make sure the project path does not contain spaces and non-ASCII characters, e.g. Chinese characters.
Examples:
✓ C:\\anyui_projects\\my_project
✗ C:\\anyui projects\\my_project
✗ C:\\anyui_projects\\应用123

After launching the application, click the &quot;+&quot; button to start creating a new project using the create wizard to configure your project settings:

Configure your project with the following parameters:

Select your target platform specification, Simulator



Choose from predefined templates or initialize a blank project, EmptyUI



Assign a unique project name
Configure color depth to match your display hardware capabilities
Set screen dimensions according to your target display specifications
Select the LVGL baseline version


Design Environment Layout
After entering the project editor, the interface consists of the following elements:

Menu bar at the top
Sidebar on the left
Toolbar beneath the menu
Properties panel on the right
Status bar at the bottom
Design canvas in the center
Widgetbar docked besdide the canvas


Design Workflow
Begin your UI design by dragging and dropping components from the widget library, arranging them on the canvas, and editing their properties.

The development environment provides:

Widget Library: Repository of available UI components for drag-and-drop operations
Design Canvas: Primary workspace for UI layout and design
Properties Inspector: Configuration panel for selected component attributes
Component Hierarchy: Tree view of the current UI component structure

Code Generation
After completing your design, generate code for your project by clicking the &quot;Generate Code&quot; button in the toolbar.

Click &quot;Generate Code&quot; to generate code for your project and switch to the &quot;Code&quot; tab to view the generated code.


Simulation
Preview your design by clicking the &quot;Simulate&quot; button to launch a local simulation.

Project Persistence
All design work remains in memory during your session. Save your project to persistently store your work for future editing.
Next Steps

Documentation - Comprehensive documentation for components and advanced features
Higher Order Components - Advanced UI patterns and composite components
Asset Management - Resource pipeline and optimization strategies
Multi-screen Applications - Complex application architecture patterns

For technical issues and troubleshooting, consult the FAQ section or contact technical support through official channels.
`]},{title:"Installation",headers:[{level:2,title:"Windows 10+",slug:"windows-10",link:"#windows-10",children:[]},{level:2,title:"Mac (x86)",slug:"mac-x86",link:"#mac-x86",children:[]},{level:2,title:"Linux",slug:"linux",link:"#linux",children:[]}],path:"/docs/anyui/guide/0_installation.html",pathLocale:"/",extraFields:["Installation",`Windows 10+
Download the executable file from the Latest Release and run it, and follow the wizard instructions.

Warning
Make sure the installation directory does not contain spaces and non-ASCII characters, as this may cause issues with the building and simulation processes.
Examples:
✓ C:\\app\\anyui
✗ C:\\app\\anyui应用
✗ C:\\Program Files\\anyui


Warning
Installation failures may occur due to insufficient privileges. In such cases, execute the setup wizard with administrator privileges.


Warning
anyui requires the WebView2 runtime, which is typically pre-installed on Windows 10+ systems. However, early Windows 10 releases may require manual installation.
Refer to WebView2 Runtime Installation for detailed installation instructions.

Mac (x86)
Install the application by double-clicking the image file and dragging it to the Applications folder.

Warning
The simulator requires SDL2, which may not be installed on your system. Install SDL2 using the following terminal command:
brew install sdl2


Linux
The Linux version is currently under development. Please check back for updates.

Info
For organizations requiring Linux support, please contact our team to express your interest and requirements.

`]},{title:"Code Transplant",headers:[{level:2,title:"Summary",slug:"summary",link:"#summary",children:[]},{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Transplant Process",slug:"transplant-process",link:"#transplant-process",children:[{level:3,title:"UI Code",slug:"ui-code",link:"#ui-code",children:[]},{level:3,title:"SDK",slug:"sdk",link:"#sdk",children:[]},{level:3,title:"Dummy Code",slug:"dummy-code",link:"#dummy-code",children:[]},{level:3,title:"lv_conf.h",slug:"lv-conf-h",link:"#lv-conf-h",children:[]}]}],path:"/docs/anyui/guide/100_transplant.html",pathLocale:"/",extraFields:["Code Transplant",`Summary
To移植 your anyui project to a target device:

Copy the generated code to your project and invoke setupUI() to initialize the UI
Copy the SDK code to your project as needed
Replace dummy implementations with device-specific code as required

Overview
While anyui primarily focuses on UI design, the generated UI code should maintain independence from underlying hardware and development tools such as Keil.
Additionally, anyui provides an SDK that can be utilized and extended for screen management and hardware communication.
Transplant Process
UI Code
All UI code is generated within the {root}/generated directory, including screen implementations and converted assets (images, fonts, lotties).
This code is automatically generated and should not be manually modified.
SDK
The SDK implementation resides in the {root}/sdk directory, providing utilities for screen management and hardware communication.
The SDK can be extended to address specific requirements.

Warning
The SDK code may be updated in future releases to provide additional features. Any custom modifications will require conflict resolution during updates.

Dummy Code
Dummy implementations are located in {root}/simulator/dummy.c, providing placeholder functionality that must be replaced with device-specific implementations.
The dummy code includes:

Handlers for communication commands originating from the UI
File system driver implementations for external storage (when external image files are used as sources)
Timer implementations for time and battery status updates (for demonstration purposes only; replace with actual implementations or remove as needed)

lv_conf.h
Maintain a device-specific copy of the lv_conf.h file with at least the following configurations:
/*
 * Required configurations
*/
#define LV_HOR_RES_MAX (?) // Horizontal resolution
#define LV_VER_RES_MAX (?) // Vertical resolution
#define LV_COLOR_DEPTH 16
/*Size of the memory available for 'lv_mem_alloc()' in bytes (&gt;= 2kB)*/
#define LV_MEM_SIZE (?) // Memory size in bytes

/*
 * Optional configurations as needed
 */
#define LV_USE_LOG 1 // Enable log

#define LV_USE_FS_STDIO 1 // Enable file system
#define LV_USE_PNG 1 // Enable PNG decoder
#define LV_USE_JPEG 1 // Enable JPEG decoder
#define LV_USE_BMP 1 // Enable BMP decoder
#define LV_USE_GIF 1 // Enable GIF decoder

#define LV_USE_BTN 1 // Enable button
#define LV_USE_IMG 1 // Enable image
#define LV_USE_LABEL 1 // Enable label
// Additional components as required

/*
 * Device-specific exclusions
 */;
//#define USE_SIMULATOR

`]},{title:"Use External Image File as Source",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Configuration",slug:"configuration",link:"#configuration",children:[{level:3,title:"Enable External Image Support",slug:"enable-external-image-support",link:"#enable-external-image-support",children:[]},{level:3,title:"File System Driver Implementation",slug:"file-system-driver-implementation",link:"#file-system-driver-implementation",children:[]}]},{level:2,title:"Important Considerations",slug:"important-considerations",link:"#important-considerations",children:[]}],path:"/docs/anyui/guide/10_image_fs.html",pathLocale:"/",extraFields:["Use External Image File as Source",`Overview
Images can be embedded as variables within the application. Besides that, they can be loaded from external storage. This allows for greater flexibility, such as updating images without requiring application rebuilds.
Beginning with v0.28.0, external image file support has been implemented.
Configuration
Enable External Image Support

Navigate to Project → Project Config...
Enable Use External Image File
Configure the Path Prefix
Define decoder support in lv_conf.h:

#define LV_USE_FS_STDIO 1 // Enable file system support

#define LV_USE_PNG 1      // Enable PNG decoder
#define LV_USE_JPEG 1     // Enable JPEG decoder
#define LV_USE_BMP 1      // Enable BMP decoder

File System Driver Implementation
Implement and register a file system driver for file I/O operations.
A reference implementation for the simulator is provided, which can be adapted for custom implementations:
/* File system callbacks for LVGL */
static void *fs_open(lv_fs_drv_t *drv, const char *path, lv_fs_mode_t mode) {
  LV_UNUSED(drv);
  const char *flags = (mode == LV_FS_MODE_WR) ? &quot;wb&quot; : &quot;rb&quot;;
  return fopen(path, flags);
}

static lv_fs_res_t fs_close(lv_fs_drv_t *drv, void *file) {
  LV_UNUSED(drv);
  fclose((FILE *)file);
  return LV_FS_RES_OK;
}

static lv_fs_res_t fs_read(lv_fs_drv_t *drv, void *file, void *buf,
                           uint32_t btr, uint32_t *br) {
  LV_UNUSED(drv);
  *br = fread(buf, 1, btr, (FILE *)file);
  return (*br &gt; 0) ? LV_FS_RES_OK : LV_FS_RES_UNKNOWN;
}

static lv_fs_res_t fs_seek(lv_fs_drv_t *drv, void *file, uint32_t pos,
                           lv_fs_whence_t whence) {
  LV_UNUSED(drv);
  int origin = (whence == LV_FS_SEEK_SET)   ? SEEK_SET
               : (whence == LV_FS_SEEK_CUR) ? SEEK_CUR
                                            : SEEK_END;
  fseek((FILE *)file, pos, origin);
  return LV_FS_RES_OK;
}

static lv_fs_res_t fs_tell(lv_fs_drv_t *drv, void *file, uint32_t *pos) {
  LV_UNUSED(drv);
  *pos = ftell((FILE *)file);
  return LV_FS_RES_OK;
}

/* Register the file system */
void register_fs() {
  static lv_fs_drv_t fs_drv;
  lv_fs_drv_init(&amp;fs_drv);
  fs_drv.letter = 'S'; // Drive letter
  fs_drv.open_cb = fs_open;
  fs_drv.close_cb = fs_close;
  fs_drv.read_cb = fs_read;
  fs_drv.seek_cb = fs_seek;
  fs_drv.tell_cb = fs_tell;
  lv_fs_drv_register(&amp;fs_drv);
}

Register the file system by calling register_fs() in main():
int main() {
  ...
  register_fs();
  ...
}

Enable simulation by defining USE_SIMULATOR in lv_conf.h within the simulator folder:
#define USE_SIMULATOR

Important Considerations

Info
If image loading fails due to memory allocation issues, increase LV_MEM_SIZE in lv_conf.h:
#  define LV_MEM_SIZE    (? * 1024U * 1024U)          /*[bytes]*/



Warning

All images must be located in the configured Path Prefix directory on the target device
Image component dimensions must match the source image dimensions, as the original image will be displayed without scaling


`]},{title:"Introduction",headers:[{level:2,title:"Component",slug:"component",link:"#component",children:[{level:3,title:"Basic Component",slug:"basic-component",link:"#basic-component",children:[]},{level:3,title:"Higher Order Component",slug:"higher-order-component",link:"#higher-order-component",children:[]},{level:3,title:"Template Component",slug:"template-component",link:"#template-component",children:[]},{level:3,title:"Global Component",slug:"global-component",link:"#global-component",children:[]}]},{level:2,title:"Property",slug:"property",link:"#property",children:[]},{level:2,title:"Style",slug:"style",link:"#style",children:[]},{level:2,title:"Action",slug:"action",link:"#action",children:[]},{level:2,title:"Command",slug:"command",link:"#command",children:[]},{level:2,title:"Event",slug:"event",link:"#event",children:[]}],path:"/docs/anyui/guide/1_intro.html",pathLocale:"/",extraFields:["Introduction",`Component
Components serve as the fundamental building blocks of applications developed with anyui.
To effectively utilize anyui's capabilities, understanding the following component concepts is essential for UI design and implementation.
Basic Component
Basic Components are native UI elements provided directly by LVGL. As anyui is a graphic design tool that generates LVGL code, it inherits core LVGL concepts including properties, styles, and events.
Refer to LVGL Documentation for comprehensive information about native components.
Higher Order Component
Higher Order Components (HoCs) are composite components extended by anyui. Built upon Basic Components, HoCs encapsulate predefined behaviors and styling patterns. These components offer enhanced flexibility and significantly reduce development time when implementing complex user interfaces.
See Higher Order Component for implementation details and usage guidelines.
Template Component
Template Components are user-defined custom components. Users can persist modified properties and styles of existing components as reusable templates, enabling consistent UI elements across different sections of a project.
Refer to Template Component for detailed usage instructions.
Global Component
Global Components provide project-wide component sharing capabilities. Modifications to a Global Component's properties or styles automatically propagate to all instances of that component throughout the project.
A common use case is implementing a consistent Status Bar across multiple application views.
Property
Properties define the initial state of components. They are essential for configuring component appearance. Properties are categorized to common properties and widget specific properties. For example, width, height, x, y are common properties for all components, while arc_width are widget specific properties for components with Arc.
Style
Styles define the visual appearance of components. They are used to customize component properties such as background, border, padding and so on.
Component in different states can have different styles. For example, a button can have different styles for normal, pressed, disabled and so on.
Action
Actions represent LVGL events triggered by user interactions, also referred to as User Events. Examples include button presses, slider adjustments, and touch gestures.
Actions can be configured to modify component properties dynamically, switch to another screen, or trigger an animation, etc.
You can configure any action for any component, as long as LVGL supports. Also, you can configure actions for the same trigger and same target in order to achieve sequential execution. For example, with some button click, you can first remove hidden flag of a widget then play an animation to show it. It's highly flexible and allows you to create complex user interactions.
Command
Commands are messages transmitted from the upper layers (Application/UI) to lower layers (SDK/Hardware). Typical command examples include Bluetooth connection requests, WiFi configuration, and time synchronization operations.
Command is extended by anyui for communication between upper layers and lower layers.
Refer to Command for comprehensive command documentation.
Event
Events are asynchronous notifications originating from lower layers (SDK/Hardware) directed to upper layers (Application/UI), also known as System Events. Common event types include battery level changes, sensor data updates, and network status notifications.
Event is extended by anyui for communication between upper layers and lower layers.
Refer to Event for comprehensive event documentation.
`]},{title:"Resource Management",headers:[{level:2,title:"Image Management",slug:"image-management",link:"#image-management",children:[]},{level:2,title:"Font Management",slug:"font-management",link:"#font-management",children:[]},{level:2,title:"Lottie Management",slug:"lottie-management",link:"#lottie-management",children:[]}],path:"/docs/anyui/guide/3_resource.html",pathLocale:"/",extraFields:["Resource Management",`Image Management
The resource management system enables importing and utilization of application assets. Images can be imported through the resource interface and subsequently assigned to component properties.

After importing an image, it can be assigned to a component property by selecting the image from the resource interface. and anyui will automatically load the image and display it in the component.
At code generation stage, anyui will automatically generate the corresponding code for the image.

Warning
Users are responsible for ensuring they have the necessary rights and permissions for any images imported and used within the application.

Font Management
Custom fonts can be imported to enhance the typographic presentation of the application. Imported fonts are available for selection within component property configurations.

After importing a font, you can select it from the font dropdown menu in the component property configuration, and the font will be applied to the component.
At code generation stage, anyui will automatically generate the corresponding code for the font.

Warning
Users are responsible for ensuring they have the necessary rights and permissions for any fonts imported and used within the application.

Lottie Management
Lottie animations can be imported to enhance the visual presentation of the application. Imported animations are available for selection within component property configurations.

Warning
Users are responsible for ensuring they have the necessary rights and permissions for any Lottie animations they import and use within the application.

`]},{title:"Template Component",headers:[{level:2,title:"Save Template Component",slug:"save-template-component",link:"#save-template-component",children:[]},{level:2,title:"Modify Template Component",slug:"modify-template-component",link:"#modify-template-component",children:[]}],path:"/docs/anyui/guide/4_composite.html",pathLocale:"/",extraFields:["Template Component",`Template components are user-defined component templates. Users can persist modified properties and styles of components as reusable template components.
Template components can encapsulate subcomponents, allowing entire container hierarchies with their child components to be saved as a single template.
Save Template Component
To create a template component, select the desired component, right-click, and choose &quot;Save as Template Component&quot; from the context menu.

Template components can be utilized in the same manner as standard components.
Modify Template Component
For existing template components, users can modify the name or delete the template through the template component settings interface.


Warning
Template components only preserve component properties and styles, excluding event handlers and behaviors.

`]},{title:"Hide and Lock",headers:[{level:2,title:"Hide and Show Components",slug:"hide-and-show-components",link:"#hide-and-show-components",children:[{level:3,title:"Hidden Component Interactions",slug:"hidden-component-interactions",link:"#hidden-component-interactions",children:[]}]},{level:2,title:"Lock and Unlock Components",slug:"lock-and-unlock-components",link:"#lock-and-unlock-components",children:[]}],path:"/docs/anyui/guide/5_hide_lock.html",pathLocale:"/",extraFields:["Hide and Lock",`Hide and Show Components
Component visibility management serves several purposes in the design workflow:

Focus on specific components by temporarily concealing others
Preserve partially completed components without displaying them
Isolate problematic components during debugging
Evaluate component retention decisions without permanent deletion

The hide functionality provides a non-destructive approach to temporarily remove components from view while preserving their properties and structure for later use.
Components can be hidden through multiple interfaces:

Right-click context menu on the component tree or canvas
Click the visibility toggle  in the component tree

Hidden components can be restored using the same interaction patterns.

Info
Starting from v0.21.0, component visibility states are persisted when the project is saved.


Warning
We strive to deliver a &quot;What You See Is What You Get&quot; experience, so hidden components are intentionally excluded from code generation and build processes.
However, this exclusion may lead to some side effects:


If a hidden component is still referenced by other components, it will cause the build process to fail. For instance, if a hidden component is used as an event target or its properties are accessed in the code.


This behavior applies to both widgets and screens.



Hidden Component Interactions
Hidden components maintain limited functionality within the design environment:
Available Operations:

Hover over entries in the component tree to highlight their position on the canvas
Select entries in the component tree to modify their attributes and styles


Warning
While hidden components remain selectable in the component tree for property modifications, editing invisible components is not recommended as it can lead to unintended design inconsistencies.

Restricted Operations:

Canvas hover highlighting and selection
Drag selection on the canvas
Alignment operations with hidden components


Info
Hidden components are excluded from code generation and build processes, effectively treating them as non-existent in the output.
For screens marked as hidden, they are not included in code generation and build processes despite not being visually concealed in the editor.

Lock and Unlock Components
Component locking prevents unintended modifications when working with complex interfaces containing numerous components.
Components can be locked using several methods:

Click the lock icon  in the component tree
Right-click context menu with the Lock option
System menu navigation: Edit → Lock

Locked components can be unlocked using the corresponding inverse operations.

Info
Component locking is a session-only state that resets upon project reload. Locked components will be automatically unlocked when the project is reopened.

`]},{title:"Screen Management",headers:[{level:2,title:"Enable Screen Management",slug:"enable-screen-management",link:"#enable-screen-management",children:[]},{level:2,title:"Configure Main Screen",slug:"configure-main-screen",link:"#configure-main-screen",children:[]},{level:2,title:"Implement Navigation",slug:"implement-navigation",link:"#implement-navigation",children:[]},{level:2,title:"Create Screen Transitions",slug:"create-screen-transitions",link:"#create-screen-transitions",children:[]}],path:"/docs/anyui/guide/7_scr_mgmt.html",pathLocale:"/",extraFields:["Screen Management",`Modern applications typically consist of multiple screens, including a primary screen and several sub-screens. Users navigate from the main screen to sub-screens and subsequently return to the main screen. Without proper screen management, manual screen switching would be required.
Beginning with v0.25.0, the following features were introduced to support screen management:

Screen Management configuration
NavigateBar component
Main screen attribute

This feature is disabled by default. To enable screen management:
Enable Screen Management
Access Project → Project Config → Screen Management

Configure Main Screen
The main screen serves as the application entry point.
When a screen is designated as the Main screen, all other screens are treated as sub-screens.

Implement Navigation
Add the NavigateBar to sub-screens by expanding the WidgetBar and locating the new NavigateBar component in the Higher Order Component category. Drag and drop it to screens other than the Main screen. Typically, it is positioned below the status bar of a screen.
The Back action of the NavigateBar returns to the previous screen.

Create Screen Transitions
Add a button to the main screen and configure the Clicked action to load the desired sub-screen as previously implemented.
Upon clicking the button, the sub-screen will load and display. Clicking the back button on the sub-screen will return to the main screen.
`]},{title:"Communication Commands and Events",headers:[{level:2,title:"Communication Commands",slug:"communication-commands",link:"#communication-commands",children:[]},{level:2,title:"Communication Events",slug:"communication-events",link:"#communication-events",children:[{level:3,title:"Status and Action of Communication Events",slug:"status-and-action-of-communication-events",link:"#status-and-action-of-communication-events",children:[]}]},{level:2,title:"Default Available Commands and Events",slug:"default-available-commands-and-events",link:"#default-available-commands-and-events",children:[]}],path:"/docs/anyui/guide/9_comm.html",pathLocale:"/",extraFields:["Communication Commands and Events",`Communication commands and events provide a mechanism for interaction between the application layer and the underlying hardware layer of the device.
Communication Commands
Communication Commands (Comm Commands) represent requests transmitted from the upper layer to the lower layer.
User inputs are ultimately converted to instructions that direct the device to perform specific actions.
For example, when a user clicks a button, the button sends a request to the lower layer to instruct the device to establish a WiFi connection. Comm Commands provide the mechanism for wrapping and transmitting these requests to the lower layer.
Comm Commands provide the capability to send requests but do not encompass business logic implementation. Device manufacturers are responsible for implementing the business logic and determining the available command set.
Communication Events
Communication Events (Comm Events) represent notifications transmitted from the lower layer to the upper layer.
When events occur in the lower layer, notifications are sent to the upper layer to trigger UI updates.
For example, when a device establishes a WiFi connection, the device sends a notification to the upper layer to update the UI. Comm Events provide the mechanism for wrapping and transmitting these notifications to the upper layer.
Comm Events provide the capability to send notifications but do not encompass business logic implementation. Device manufacturers are responsible for implementing the business logic and determining the available event set.
Status and Action of Communication Events
From a UI perspective, events typically require updates to labels, icons, or other visual elements based on specific conditions.
For communication events, status and action configurations simplify UI updates. Status and corresponding actions can be configured as needed.
For example:
To configure an image component to receive a Bluetooth status event and display appropriate icons for connected and disconnected states:


Right-click on the image component and add a Comm Event for BT Status Changed


Configure the event status:

Status: 0 (BT disconnected)
Action: Set image for BT disconnected state
Status: 1 (BT connected)
Action: Set image for BT connected state




Info
The appropriate status codes are determined by your device provider. Refer to your device documentation for available status codes. These codes are defined by the lower layer business logic.

Default Available Commands and Events
While Communication Commands and Events are device-specific, default implementations are provided for common use cases:


Time update


Bluetooth connected/disconnected


WiFi connected/disconnected


Battery level changed

These represent device commands/events with simulated implementations that must be replaced with actual device-specific implementations.



Drawer opened/closed

This represents a UI command/event rather than a device event.



These commands and events are available upon project creation and can be used directly or modified to accommodate specific business logic requirements.

Info
Communication commands and events are tightly coupled with device capabilities. For comprehensive device support, coordinate with your device provider to enable built-in support.

`]},{title:"Documentation",headers:[{level:2,title:"Setup",slug:"setup",link:"#setup",children:[]},{level:2,title:"Core Concepts",slug:"core-concepts",link:"#core-concepts",children:[]},{level:2,title:"Higher Order Component",slug:"higher-order-component",link:"#higher-order-component",children:[]},{level:2,title:"Animation",slug:"animation",link:"#animation",children:[]},{level:2,title:"Advanced Features",slug:"advanced-features",link:"#advanced-features",children:[]},{level:2,title:"Development",slug:"development",link:"#development",children:[]},{level:2,title:"Technical Support",slug:"technical-support",link:"#technical-support",children:[]},{level:2,title:"Documentation Structure",slug:"documentation-structure",link:"#documentation-structure",children:[]}],path:"/docs/anyui/guide/",pathLocale:"/",extraFields:["Documentation",`This documentation provides comprehensive technical guidance for developing LVGL user interfaces using anyui's visual development environment.
Setup
Begin with environment configuration and project initialization.

Installation - Platform-specific installation procedures

Core Concepts
Fundamental principles underlying anyui's design methodology.

Introduction - Understanding the component system framework
Design - Component positioning, arrangement strategies, and design tools
Hide and Lock - Component visibility and edit state management
Resource Management - Resource management for images, fonts, and multimedia
Flag and State - Widget flags and states management

Higher Order Component
Advanced component patterns for sophisticated UI implementations.

State Button - Button with multiple states and visual feedback
Label Slider - Slider with integrated value labels
Value Slider - Slider with customizable value display
Check Group &amp; Radio Group - Group of related checkboxes with mutual exclusion
StatusBar - Application status display component
NavigateBar - Application navigation component
Drawer - Sliding panel for additional content

Animation
Animation support for widget and screen switch.

Widget Animation - Widget animation management and application
Screen Load Animation - Screen load animation management and application
GIF Animation - GIF image support and decoder functionality in LVGL
Lottie Animation - Vector-based animation implementation

Advanced Features
Specialized features for complex applications and multimedia integration.

Layout - Flexible layout system for complex UI arrangements
Template Component - Reusable component template creation and management
Global Components - Cross-screen component sharing and synchronization
Screen Management - Complex application screen management
Communication Commands and Events - Component interaction patterns and event handling
Use External Image File as Source - External image file support for flexible image management

Development
Professional development processes and deployment strategies.

Build Mode - Build system configuration and optimization
Code Transplant - Cross-platform deployment procedures

Technical Support
Troubleshooting resources and technical assistance.

FAQ - Common issues and resolution procedures


Documentation Structure
This documentation follows a progressive learning path from fundamental concepts to advanced implementation techniques. New users should follow the sections sequentially, while experienced developers may navigate directly to specific topics using the sidebar navigation.
`]},{title:"Build Mode",headers:[{level:2,title:"Full",slug:"full",link:"#full",children:[]},{level:2,title:"Incremental",slug:"incremental",link:"#incremental",children:[]},{level:2,title:"Mini",slug:"mini",link:"#mini",children:[]}],path:"/docs/anyui/guide/build_mode.html",pathLocale:"/",extraFields:["Build Mode",`Build Mode
The platform provides three distinct build modes optimized for different development scenarios:
Full
Performs a complete project rebuild. The following operations are executed:

✓ Clean all generated files
✓ Generate source code for screens
✓ Convert resources (images/fonts/lotties)
✓ Compile the entire project
✓ Execute the project

This mode is recommended for initial builds or when top-level header files (e.g., lv_conf.h) have been modified.
Incremental
Performs an incremental project build. The following operations are executed:

✓ Clean generated files
✓ Generate source code for screens
✓ Convert resources (images/fonts/lotties)
✓ Compile auto-generated source files
✓ Execute the project

This mode is suitable for most development workflows, except when top-level header files (e.g., lv_conf.h) have been modified.
Mini
Performs a minimal project build. The following operations are executed:

✗ Clean generated files
✗ Convert resources (images/fonts/lotties)
✓ Generate source code for screens
✓ Compile auto-generated source files
✓ Execute the project

This mode is appropriate when no resources have been modified, specifically when:

Image references for components remain unchanged
Text content, font sizes, or font families for components remain unchanged
Lottie references for components remain unchanged


Warning
The &quot;Mini&quot; mode is not suitable for initial project builds.

`]},{title:"Design",headers:[{level:2,title:"Create Components",slug:"create-components",link:"#create-components",children:[]},{level:2,title:"Select Components",slug:"select-components",link:"#select-components",children:[]},{level:2,title:"Multi-Select Components",slug:"multi-select-components",link:"#multi-select-components",children:[]},{level:2,title:"Move Components",slug:"move-components",link:"#move-components",children:[]},{level:2,title:"Resize Components",slug:"resize-components",link:"#resize-components",children:[{level:3,title:"Proportional Resizing",slug:"proportional-resizing",link:"#proportional-resizing",children:[]}]},{level:2,title:"Duplicate Components",slug:"duplicate-components",link:"#duplicate-components",children:[]},{level:2,title:"Delete Components",slug:"delete-components",link:"#delete-components",children:[]},{level:2,title:"Align Components",slug:"align-components",link:"#align-components",children:[]},{level:2,title:"Zoom Controls",slug:"zoom-controls",link:"#zoom-controls",children:[]},{level:2,title:"Move Canvas",slug:"move-canvas",link:"#move-canvas",children:[]}],path:"/docs/anyui/guide/design.html",pathLocale:"/",extraFields:["Design",`anyui provides an intuitive visual design environment for creating sophisticated user interfaces. The platform offers drag-and-drop functionality with precise component layout controls, enabling efficient UI development.
Create Components
Initialize your interface by adding components from the widget library. Drag the required components onto the canvas to begin prototyping and constructing your user interface according to your design specifications.
Select Components
Click on any component to select it. Upon selection, the component's properties, styles, and event handlers become accessible in the side panel, allowing for detailed customization of all design aspects.
Multi-Select Components
There're several ways to select multiple components:

Holding the Ctrl/Cmd key while clicking on each desired component on the canvas.
Holding and dragging the mouse to select multiple components.
Holding the Shift key while clicking on each desired component on the widget tree to select a range of components, or Ctrl/Cmd key while clicking on widget tree node to select components continuously.

The selected components are visually distinguished with orange highlighting for clear identification.

Move Components
Reposition components by clicking and dragging them across the canvas. During movement, alignment guidelines automatically appear near the edges or centers of adjacent components and the canvas boundaries, ensuring precise component placement.

Resize Components
Adjust component dimensions by clicking and dragging their edges or corners. Alignment guidelines assist in maintaining consistent sizing and positioning throughout the design process.
Proportional Resizing
Maintain component aspect ratios during resizing by holding the Ctrl/Command key while dragging. This ensures proportional scaling without distortion.
Duplicate Components
Efficiently create multiple similar components by selecting the source component and holding the Option/Alt key while dragging to the desired location. This feature is particularly useful for creating consistent UI elements such as menu items, buttons, or repeated design patterns.
Delete Components
Remove components from the design by selecting them and pressing the Delete key, or by accessing the &quot;Delete&quot; option through the context menu.
Align Components
With multiple components selected, utilize the alignment tools in the alignment panel, located above the screen area. These tools provide precise alignment controls that ensure consistent spacing and positioning for a professional appearance.

Zoom Controls
Easily zoom in and out of the design canvas by Ctrl/Cmd + mouse wheel, or utilize the zoom controls available in the toolbar.
Pressing the zoom reset button will restore the canvas to a 100% zoom level.
Move Canvas
Move canvas by dragging the canvas area beyond the screen boundaries.
When the mouse cursor is positioned within the screen area, the default drag behavior enables multi-selection of components. However, holding the Spacebar key temporarily switches to canvas moving mode until the mouse button is released.
`]},{title:"FAQ",headers:[{level:2,title:"Build and Run",slug:"build-and-run",link:"#build-and-run",children:[{level:3,title:"Why do I encounter build errors even with an empty project on Windows?",slug:"why-do-i-encounter-build-errors-even-with-an-empty-project-on-windows",link:"#why-do-i-encounter-build-errors-even-with-an-empty-project-on-windows",children:[]},{level:3,title:"Why does it take a long time to build the project?",slug:"why-does-it-take-a-long-time-to-build-the-project",link:"#why-does-it-take-a-long-time-to-build-the-project",children:[]},{level:3,title:"Why are all the projects missing after upgrading to v0.37.0?",slug:"why-are-all-the-projects-missing-after-upgrading-to-v0-37-0",link:"#why-are-all-the-projects-missing-after-upgrading-to-v0-37-0",children:[]},{level:3,title:"Why does the project build and run successfully on Windows but fail after upgrading to v0.37.0?",slug:"why-does-the-project-build-and-run-successfully-on-windows-but-fail-after-upgrading-to-v0-37-0",link:"#why-does-the-project-build-and-run-successfully-on-windows-but-fail-after-upgrading-to-v0-37-0",children:[]},{level:3,title:"How to change screen dimensions after project creation?",slug:"how-to-change-screen-dimensions-after-project-creation",link:"#how-to-change-screen-dimensions-after-project-creation",children:[]}]}],path:"/docs/anyui/guide/faq.html",pathLocale:"/",extraFields:["FAQ",`Build and Run
Why do I encounter build errors even with an empty project on Windows?
Please ensure that:

You have installed the latest version of anyui. Latest Release
The installation path does not contain whitespace ( ), or non-ASCII characters; Chinese characters are a common example of such cases.


Info
✓ C:\\app\\anyui
✗ C:\\app\\anyui应用
✗ C:\\Program Files\\anyui


The project path does not contain whitespace ( ), or non-ASCII characters; Chinese characters are a common example of such cases.


Info
✓ C:\\anyui_projects\\my_project
✗ C:\\anyui projects\\my_project
✗ C:\\anyui_projects\\应用123

Why does it take a long time to build the project?

Please ensure that you have installed the latest version of anyui. Latest Release
We offer three build modes: Full, Incremental, and Mini. Please refer to Build Modes to choose the most suitable mode for your requirements.

Why are all the projects missing after upgrading to v0.37.0?
Starting from v0.37.0, we introduced a brand-new workspace management system for projects, and we no longer use a fixed directory for project storage. You need to manually &quot;import&quot; your existing projects into the new workspace. The paths of your old projects remain unchanged, but they must be added to the workspace explicitly.
As for the new created projects, they'll automatically be added to the workspace.
Why does the project build and run successfully on Windows but fail after upgrading to v0.37.0?
Since v0.37.0, we have implemented a new workspace management system and updated the build toolchain configuration, which includes some breaking changes.

If you continue to install anyui on your system disk, your existing projects should work as before.
If you have changed the installation directory to a non-system disk, you will need to perform some manual steps to make your old projects work:

Create a new project, then copy the Makefile from this new project to replace the one in your old project.




Warning
Please make sure to backup your project before performing these steps.

How to change screen dimensions after project creation?
Start from v1.0.0, you can change the screen dimensions in the project configuration.
Navigate to Project config… → Screen, enter the desired dimensions, and save the configuration.
`]},{title:"Flag and State",headers:[{level:2,title:"Flag",slug:"flag",link:"#flag",children:[{level:3,title:"Initial Flags",slug:"initial-flags",link:"#initial-flags",children:[]},{level:3,title:"Modifying Flags",slug:"modifying-flags",link:"#modifying-flags",children:[]}]},{level:2,title:"State",slug:"state",link:"#state",children:[{level:3,title:"Initial States",slug:"initial-states",link:"#initial-states",children:[]},{level:3,title:"Modifying States",slug:"modifying-states",link:"#modifying-states",children:[]}]}],path:"/docs/anyui/guide/flag-and-state.html",pathLocale:"/",extraFields:["Flag and State",`Flag and State
Flag
A Flag represents a capability that an LVGL widget possesses. For example, the clickable flag indicates whether a widget can respond to click events. A classic example of a clickable widget is a button, while a label is typically non-clickable by default.
For more detailed information about flags, please refer to the LVGL documentation.
Initial Flags
When a widget is created, it has predefined initial flags. For instance, a button is clickable by default, whereas a label is not. These initial flags can be modified according to your requirements.
You can view and modify a widget's flags (add, remove, or toggle) using the widget inspector. For example, to make a button non-clickable, set its clickable flag to false. Conversely, you can enable clickability for a label by setting its clickable flag to true.

Modifying Flags
Flags can be modified (added, removed, or toggled) through actions or events. For example, you could make a button non-clickable after it is clicked by setting its clickable flag to false in the click event handler. While specific scenarios may vary, this demonstrates the flexibility of flag management.

State
Widgets can exist in different states, which dynamically change based on user interaction. Consider a button: it initially starts in the &quot;default&quot; state, and when clicked by a user, it can dynamically transition to &quot;focused&quot;, &quot;pressed&quot;, and &quot;checked&quot; states (if the checkable flag is enabled).
For more detailed information about states, please refer to the LVGL documentation.
Initial States
When a widget is created, it has predefined initial states. For example, a checkbox is unchecked by default. These initial states can be modified according to your needs.
You can view and modify (add, remove, or toggle) a widget's states using the widget inspector. For instance, to make a checkbox checked by default, set its checked state to true.

Modifying States
LVGL handles state transitions automatically based on user interactions for typical widgets. For example, when a user clicks a checkbox, LVGL updates its checked state to true, and when the user unchecks it, the state changes to false. For buttons, if the checkable flag is enabled, the checked state will update accordingly. If the checkable flag is disabled, the checked state will remain unchanged.
For widgets like labels, which are not checkable by default, the checked state is not automatically managed by LVGL. However, you can enable the checkable flag for a label and manually control its checked state (setting it to true or false) according to your application logic.
States can also be modified (added, removed, or toggled) through custom actions or events. For example, you could programmatically set a button to the checked state after it is clicked by updating its checked state to true in the click event handler.

`]},{title:"Font",headers:[],path:"/docs/anyui/guide/font.html",pathLocale:"/",extraFields:["Font",`Follow these steps to use a font.


Add the font in Font Management.


Go to Project config... -&gt; Font.




Create a font library.



Fill in the font library settings.

Font name: The name of the font library. It is also part of the generated font variable name.
Font asset: The font file used by this library. Add it to Font Management first.
Font size: The font size to use.
Bpp: Bits per pixel for the font.
Letters: Preset letters included in the font.
Range: Character range included in the font.
Symbols: Additional characters included in the font.
Flags: Extra options for font conversion. The default value is --no-compress --no-prefilter.

--no-compress: Do not compress the font.
--no-prefilter: Do not prefilter the font.





For most users, the most important items are:

Font name: Use a meaningful name.
Font asset: Select the correct font file.
Range and/or Symbols: At least one of them must not be empty.

If you are not familiar with the other options, keep their default values.
`]},{title:"Global Components",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Global Status Bar",slug:"global-status-bar",link:"#global-status-bar",children:[{level:3,title:"Enable Global Status Bar",slug:"enable-global-status-bar",link:"#enable-global-status-bar",children:[]},{level:3,title:"Global Component View",slug:"global-component-view",link:"#global-component-view",children:[]}]},{level:2,title:"Video Demonstration",slug:"video-demonstration",link:"#video-demonstration",children:[]},{level:2,title:"How long does it take to implement a global status bar?",slug:"how-long-does-it-take-to-implement-a-global-status-bar",link:"#how-long-does-it-take-to-implement-a-global-status-bar",children:[]}],path:"/docs/anyui/guide/globalcomponents.html",pathLocale:"/",extraFields:["Global Components",`Overview
Global components are reusable components that maintain consistent appearance and behavior across an entire application. Modifications to global components are automatically propagated to all instances throughout the project. A typical implementation is a status bar that appears uniformly across all screens.
Global Status Bar
The Global Status Bar functions similarly to the Status Bar in the Higher Order Component category. The primary distinction is that the Global Status Bar maintains project-wide consistency, with any modifications automatically applied to all instances.
Enable Global Status Bar
To enable Global Status Bar:

Access the screen's attribute panel
Enable the Global Status Bar option


Global Component View
To edit Global Status Bar:

Go to menu: View -&gt; Global Component
Enter the edit view for global status bar, then you can edit the status bar's appearance.

Video Demonstration
How long does it take to implement a global status bar?

`]},{title:"Latest Release",headers:[{level:2,title:"Official Launch of anyui-LIVE Desktop",slug:"official-launch-of-anyui-live-desktop",link:"#official-launch-of-anyui-live-desktop",children:[{level:3,title:"Key Highlights",slug:"key-highlights",link:"#key-highlights",children:[]},{level:3,title:"Recommended Direction",slug:"recommended-direction",link:"#recommended-direction",children:[]}]}],path:"/docs/anyui/release/release-latest.html",pathLocale:"/",extraFields:["Latest Release",`Official Launch of anyui-LIVE Desktop
We are officially launching the anyui-LIVE desktop application.
anyui-LIVE is the next generation of anyui: a live, online workflow for LVGL delivery that keeps the speed of the browser experience while adding native desktop capabilities for local project work.
Key Highlights

Same core editing workflow as the web app. Work with the same workspace, editor, preview, resources, and code generation pipeline used in anyui-LIVE online.
Direct local project output. Export generated code straight into your project folder instead of downloading and unpacking ZIP files.
Built-in simulator project setup. Create ready-to-build LVGL simulator projects for supported target versions from the desktop app.
Local build and run support. Build and launch the simulator from the desktop workflow, with bundled Windows toolchain support.
Preservation of manual edits. Regeneration keeps hand-edited sources such as custom event logic instead of overwriting them blindly.

Recommended Direction
For new work and ongoing day-to-day delivery, we recommend switching to anyui-LIVE. It is now the primary evolution path for teams that want a live, online workflow with native desktop integration when local access and simulator execution are needed.
Download anyui-LIVE Desktop
See the desktop guide for the official download page and platform-specific installer links for Windows and macOS.
`,"LVGL","HMI","UI","embedded application","modal components","interface","design","release"]},{title:"0.13.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.13.0.html",pathLocale:"/",extraFields:["0.13.0",`Release Notes

Add &quot;About&quot; for system information
Optimize performance
Fix zoom in/out compatibility issue
Reduce build time of project for both incemental build and full build
Improve UI/UX
Misc items

Windows-v0.13.0
Mac-v0.13.0
`,"release"]},{title:"0.13.1",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.13.1.html",pathLocale:"/",extraFields:["0.13.1",`Release Notes

Fix style of some attrbiute editor

Windows-v0.13.1
Mac-v0.13.1
`,"release"]},{title:"0.14.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.14.0.html",pathLocale:"/",extraFields:["0.14.0",`Release Notes

Support Portrait mode when creating a new project
Support adjustable of SideBar, CodeBox, LogBox and attribute editor
Other improvement

Windows-v0.14.0
Mac-v0.14.0
`,"release"]},{title:"0.15.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.15.0.html",pathLocale:"/",extraFields:["0.15.0",`Release Notes

Support new version check, and show update icon on toolbar if avaiable



Other improvements

Windows-v0.15.0
Mac-v0.15.0
`,"release"]},{title:"0.16.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.16.0.html",pathLocale:"/",extraFields:["0.16.0",`Release Notes

Add new resolution support, 480 x 320
Support draggable widget bar
Improve setting dialog, and add config for direction of widget bar
Improve event editor
Improve Slider &amp; DropdownList &amp; Bar widgets
Improve context menu position
Add Rename to Menu
Add back Save as custom to Menu
Fix &quot;value of pos/size of widget could be doulbe type&quot; issue
Other improvements

Windows-v0.16.0
Mac-v0.16.0
`,"release"]},{title:"0.17.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.17.0.html",pathLocale:"/",extraFields:["0.17.0",`Release Notes

Support new resolutions: 720x720, 480x480
Support style brush
Support drag &amp; select multiple widgets from all directions
Support zoom in max 5 times
Highlight components when mouse over
Prevent name conflicts when duplicating components
Prevent navigate back by default when Backspace pressed
Other imporvements &amp; bug fixes

Windows-v0.17.0
Mac-v0.17.0
`,"release"]},{title:"0.17.1",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.17.1.html",pathLocale:"/",extraFields:["0.17.1",`Release Notes

Go directly to open the project after it's being created
Verify if project name existed when creating new project
Fix color depth issue when creating new project
Fix project name can't be deleted completely when creating new project

Windows-v0.17.1
Mac-v0.17.1
`,"release"]},{title:"0.18.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.18.0.html",pathLocale:"/",extraFields:["0.18.0",`Release Notes

Support batch uploading of image/font files
Support verification of file names when uploading images
Support verification of component name
Support verification of project name when creating new project
Prevent user from selecting duplicate &quot;action + target&quot; when creating events
Improve toolbar of Create
Improve project list
Improve resource management
Fix the operation of accidentally triggering the copy of components when switching between windows with &quot;Alt + Tab&quot; on Windows OS
Fix several issues regarding code generation

Windows-v0.18.0
Mac-v0.18.0
`,"release"]},{title:"0.20.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.20.0.html",pathLocale:"/",extraFields:["0.20.0",`Release Notes

Add Higher Order Components (HoC)

State Button: provide multiple states when clicking, with images &amp; labels changed in different state
Label Slider: provide a slider with for each slide tick, and multiple images &amp; labels changed when slider value changed
Value Slider: provide a slider with a value attached, and multiple image &amp; labels changed when value changed


Support HoC editing
Detect non-existed images reference and highlight referred widget if they are not found
Support copy &amp; paste screen
Support *.otf fonts import
Add type and category in widget's attribute
Add visible in widget &amp; screen's attribute, and able to hide widget or screen from code generation &amp; build &amp; run
Distinguish between no image selected and selected image not found in image attribute
Fix paste screen into another screen accidentally
Fix widget tree scroll issue
Remove generated files before code generation &amp; build run
Other fixes and improvements

Windows-v0.20.0
Mac-v0.20.0
`,"release"]},{title:"0.21.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.21.0.html",pathLocale:"/",extraFields:["0.21.0",`Release Notes

Support Lottie animation
Add Lottie resource management
Widget hide &amp; show state can be kept if project is saved
Add context menu for screen list
Support &quot;Show only current&quot; and &quot;Show all&quot; for screen list
Support highlight for widget when hovering in widget tree even widget is hidden
Apply font family for font resource list item
Fix accidently copy &amp; paste widget when trying to copy &amp; paste attribute text content
Other fixes and improvements

Windows-v0.21.0
Mac-v0.21.0
`,"release"]},{title:"0.22.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.22.0.html",pathLocale:"/",extraFields:["0.22.0",` -->

Release Notes

Add new widgets: Animimg (Animated Image) and Roller
Add new higher order components: Check Group and Radio Group, capable of state self-managed
Highlight screens when image/font/lottie reference is not found
Fix slider knob position issue for Labelslider
Fix font add/remove causing data re-init issue
Other fixes and improvements

Windows-v0.22.0
Mac-v0.22.0
`,"release"]},{title:"0.25.0",headers:[{level:2,title:"5 minutes to create a LVGL app framework",slug:"_5-minutes-to-create-a-lvgl-app-framework",link:"#_5-minutes-to-create-a-lvgl-app-framework",children:[]},{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]},{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/docs/anyui/release/release-v0.25.0.html",pathLocale:"/",extraFields:["0.25.0",`5 minutes to create a LVGL app framework

Windows-v0.25.0 Download
Mac-v0.25.0 Download
Release Notes

Support screen management, and config option for enable/disable
Add new higher order components: Drawer, StatusBar, NavigateBar
Introduce global components: global status bar, which can be applied to all screens
Support communication command and event to interact with lower layer (hardware)
Support undo/redo for higher order components editing
Support undo/redo for global components editing
Support custom resolution when creating new project
Other fixes and improvements


Info
Communication command and event is strongly binded with the device, if you want to use full support of the device's capability, let your device provider contact us, we can provide builtin support for the device.


Warning
This version is not compatible with previous versions. So, if the project is created with previous versions, you'll encounter some issues with this release.
Follow the instructions below to upgrade old projets.


Create a new project with the new version (v0.25.0)


Copy below files from new project to old project in the same path:


image folder under generated folder


sdk folder under project root


dummy.c/dummy.h file under simulator folder


Makefile under simulator folder
If you've changed your local Makefile, you need to modify it to make sure sdk and dummy.c file are included in building.





版本说明

支持屏幕管理，并提供启用/禁用的配置选项
添加新的高阶组件：抽屉（Drawer）、状态栏（StatusBar）、导航栏（NavigateBar）
引入全局组件：全局状态栏，可应用于所有屏幕
支持与底层（硬件）交互的通信命令和事件
支持高阶组件编辑时撤销/重做功能
支持全局组件编辑时撤销/重做功能
创建新项目时支持自定义分辨率
其他修复和改进


Info
通信命令与事件与设备强关联，如果你想要使用设备的全部能力，让你的设备供应商与我们联系，我们可为该设备提供内置支持


Warning
此版本与旧版本不兼容。因此，如果项目是用旧版本创建的，在使用此版本时会遇到一些问题。
请按照以下中的说明来升级旧项目:


使用新版本（v0.25.0）创建一个新项目。


按相同路径，将以下文件从新项目复制到旧项目中：


generated 文件夹下的 image 文件夹


项目根目录下的 sdk 文件夹


simulator 文件夹下的 dummy.c/dummy.h 文件


simulator 文件夹下的 Makefile 文件
如果你此前修改过本地的 Makefile，就需要再次调整，确保构建过程中包含 sdk 和 dummy.c 文件。





Windows-v0.25.0 Download
Mac-v0.25.0 Download
`,"release"]},{title:"0.26.0",headers:[{level:2,title:"Create a circular display app supporting screen swipe gesture",slug:"create-a-circular-display-app-supporting-screen-swipe-gesture",link:"#create-a-circular-display-app-supporting-screen-swipe-gesture",children:[]},{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.26.0.html",pathLocale:"/",extraFields:["0.26.0",`Create a circular display app supporting screen swipe gesture

Windows-v0.26.0 Download
Mac-v0.26.0 Download
Release Notes

Support circle display shape for new project
Support Arc widget
Support swipe gesture for screen
Hide StatusBar &amp; NaivigateBar &amp; Drawer if display shape is circle
Other fixes and improvements

`,"release"]},{title:"0.27.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.27.0.html",pathLocale:"/",extraFields:["0.27.0",`
Release Notes

Change way of dragging components, and improve
Add &quot;Mini&quot; mode of building for speedy building if no resource changed
Fix incremental build not taking effect on Windows
Fix crash white screencrash  issue when loading invalid lottie json file
Fix component hovering highlighted issue in HoC editor
Disable showing of context menu by default when &quot;Ctrl+mouse&quot; is pressed on Windows
Add more tools for components alignment
Remove unsupported application template
Other fixes and improvements

Windows-v0.27.0 Download
Mac-v0.27.0 Download
`,"release"]},{title:"0.28.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.28.0.html",pathLocale:"/",extraFields:["0.28.0",`
Release Notes

Support external image from file system
Support .gif animated image
Unify multi-selection behavior of widgets for screen canvas &amp; widget tree
Support hide/show &quot;Container&quot; widget and its children together
Support drag &amp; drop multiple widgets in widget tree
Support drag &amp; select widgets inside &quot;Container&quot; widget
New copied &amp; pasted widget will be placed on top layer, instead of bottom layer
&quot;Delete&quot; key to delete selected widgets directly
Other fixes and improvements

Windows-v0.28.0 Download
Mac-v0.28.0 Download
`,"release"]},{title:"0.30.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.30.0.html",pathLocale:"/",extraFields:["0.30.0",`
Release Notes

Re-design props &amp; styles panel of widget
Enable more actions for user action &amp; system event action
Support custom code for user action &amp; system event action
Support multi-selection of images
Other fixes and improvements


Warning
Break changes:


The data type of user actions have been changed, so you need to re-configure the user actions.
e.g. If you have configured the CLICK action of a button to load a screen, you need to re-configure it.


The old data of user action probably will cause wrong code generation, if you found some wired code generated, please check if the user action is correctly configured.



Windows-v0.30.0 Download
Mac-v0.30.0 Download
`,"release"]},{title:"0.32.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.32.0.html",pathLocale:"/",extraFields:["0.32.0",`
Release Notes

Support LVGL v9
Support global widget search
Other fixes and improvements

Windows-v0.32.0 Download
Mac-v0.32.0 Download
`,"release"]},{title:"0.33.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.33.0.html",pathLocale:"/",extraFields:["0.33.0",`
Release Notes

Add full screen mode to maximize canvas edit area
Add QR code widget
Re-design toolbar
Other fixes and improvements

Windows-v0.33.0 Download
Mac-v0.33.0 Download
`,"release"]},{title:"0.33.1",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.33.1.html",pathLocale:"/",extraFields:["0.33.1",`Release Notes

Fix: image display error under 16bit color depth
Fix: widget layers changed when dragging into container
Fix: widget background color mighted be changed when some other widget dragged into container and overlapped
Fix: screen background cannot be changed
Other fixes and optimizations

Windows-v0.33.1 Download
Mac-v0.33.1 Download
`,"LVGL","HMI","UI","嵌入式应用，模态组件，界面，设计，release"]},{title:"0.34.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.34.0.html",pathLocale:"/",extraFields:["0.34.0",`Release Notes

Add new widget: Tabview
Add new widget: Meter
Add new widget: Line
Add new widget: Chart
Add search and enable resize for WidgetBar
Re-design StatusBar and add message box for warning and error messages
Attributes take effect only when user &quot;Enter&quot; or &quot;Blur&quot; of input
Add &quot;toggle&quot; for Button
Fix: style state change of widget
Fix: undo &amp; redo issue for some operations
Fix: long_mode for Button, Label and Imgbtn
Fix: UI issue of Image/Bar/Slider/Imgbtn/Switch/Arc
Other fixes and optimizations

Windows-v0.34.0 Download
Mac-v0.34.0 Download
`,"LVGL","HMI","UI","嵌入式应用，模态组件，界面，设计，release"]},{title:"0.35.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]}],path:"/docs/anyui/release/release-v0.35.0.html",pathLocale:"/",extraFields:["0.35.0",`Release Notes

Add new widget: Spinner
Support gradient color for background
Support color picker
Support image for Qrcode
Fix Tabview issue
Fix NavigateBar code generation issue
Other fixes and improvements

Windows-v0.35.0 Download
Mac-v0.35.0 Download
`,"LVGL","HMI","UI","嵌入式应用，模态组件，界面，设计，release"]},{title:"0.36.0",headers:[{level:2,title:"Release Notes",slug:"release-notes",link:"#release-notes",children:[]},{level:2,title:"Video Demo",slug:"video-demo",link:"#video-demo",children:[]}],path:"/docs/anyui/release/release-v0.36.0.html",pathLocale:"/",extraFields:["0.36.0",`Release Notes

Add new widget: Led
Add new widget: Table
Support canvas zooming by mouse wheel
Support canvas moving by mouse
Support canvas reset by Zoom button
Improve screens preview thumbnails
Other fixes and improvements

Video Demo

Windows-v0.36.0
Mac-v0.36.0
`,"LVGL","HMI","UI","嵌入式应用，模态组件，界面，设计，release"]},{title:"0.37.0",headers:[{level:2,title:"Key Features",slug:"key-features",link:"#key-features",children:[]},{level:2,title:"Build Toolchain Configuration",slug:"build-toolchain-configuration",link:"#build-toolchain-configuration",children:[{level:3,title:"Windows Build Toolchain",slug:"windows-build-toolchain",link:"#windows-build-toolchain",children:[]},{level:3,title:"macOS Build Toolchain",slug:"macos-build-toolchain",link:"#macos-build-toolchain",children:[]}]},{level:2,title:"Download",slug:"download",link:"#download",children:[]}],path:"/docs/anyui/release/release-v0.37.0.html",pathLocale:"/",extraFields:["0.37.0",`anyui v0.37.0 Release Notes
In this release, we've focused on reducing the package size and providing more flexibility in configuring the build toolchain. These improvements make anyui more efficient and customizable for different development environments.
Key Features

Support custom installation path
Support custom project path when creating new projects
Reduce package size to one-third of the original and make build toolchain configurable

Build Toolchain Configuration
Starting with v0.37.0, we've significantly improved the distribution method of the build toolchain to reduce package size and provide more configuration flexibility:
Windows Build Toolchain
Previously packaged as part of the application bundle, the Windows build toolchain is now provided as a standalone package that can be downloaded and configured independently. This approach reduces the main application package size by approximately two-thirds while giving you more control over your development environment.


Info
Build toolchain is only needed when building projects. If you only need code generation, you can skip this step.


Warning
If you encounter issues after upgrading to v0.37.0, please refer to FAQ to see if it's a known issue.

macOS Build Toolchain
For macOS users, no additional configuration is required. The system already includes the necessary build tools (such as Clang and Make) as part of the standard development environment. These native tools will be automatically detected and used by anyui without any additional setup.
Download
Windows-v0.37.0
macOS-v0.37.0
Download Windows Build Toolchain
`,"LVGL","HMI","UI","embedded application","modal components","interface","design","release"]},{title:"0.38.0",headers:[{level:2,title:"v0.38.0 Release Notes",slug:"v0-38-0-release-notes",link:"#v0-38-0-release-notes",children:[]},{level:2,title:"Key Improvements",slug:"key-improvements",link:"#key-improvements",children:[]},{level:2,title:"Download",slug:"download",link:"#download",children:[]}],path:"/docs/anyui/release/release-v0.38.0.html",pathLocale:"/",extraFields:["0.38.0",`v0.38.0 Release Notes
In this release, we've focused on improving the user experience in the designer, particularly around canvas navigation and widget management. We've also addressed several key issues that were affecting project builds and simulator startup.
Key Improvements

Integrate build toolchains for Windows
Canvas Zoom Behavior

Add Ctrl/Command + mouse wheel to zoom
Remove mouse wheel zoom to avoid accidentally zooming
Remove Ctrl/Command + mouse wheel to move canvas vertically
Remove Shift + mouse wheel to move canvas horizontally


Widget Bar Enhancement

Make widget bar dock to left of the canvas
Mouse wheel to scroll widget bar for more widgets


Add search bar to screens
Add search bar to widgets
Enable resize for widget bar when fully expanded
Fix v9 project build might fail issue
Fix simulator startup might fail issue
Other fixes and improvements

Download
Windows-v0.38.0
macOS-v0.38.0
`,"LVGL","HMI","UI","embedded application","modal components","interface","design","release"]},{title:"0.39.0",headers:[{level:2,title:"v0.39.0 Release Notes",slug:"v0-39-0-release-notes",link:"#v0-39-0-release-notes",children:[{level:3,title:"Key Improvements",slug:"key-improvements",link:"#key-improvements",children:[]},{level:3,title:"Download",slug:"download",link:"#download",children:[]}]}],path:"/docs/anyui/release/release-v0.39.0.html",pathLocale:"/",extraFields:["0.39.0",`v0.39.0 Release Notes
In this release, we've focused on fixing bugs and improving the user experience.
Key Improvements

Fix simulator might not auto start on some Windows systems issue
Fix image are not able to be loaded on some Windows systems issue
Fix drag &amp; drop Higher Order Components cause white screen issue
Fix gif conversion issue
Other fixes and improvements

Download
Windows-v0.39.0
macOS-v0.39.0
`,"LVGL","HMI","UI","embedded application","modal components","interface","design","release"]},{title:"0.40.0",headers:[{level:2,title:"v0.40.0 Release Notes",slug:"v0-40-0-release-notes",link:"#v0-40-0-release-notes",children:[{level:3,title:"Key Improvements",slug:"key-improvements",link:"#key-improvements",children:[]},{level:3,title:"Download",slug:"download",link:"#download",children:[]}]}],path:"/docs/anyui/release/release-v0.40.0.html",pathLocale:"/",extraFields:["0.40.0",`v0.40.0 Release Notes
This release marks a significant update to anyui, featuring major improvements in layout management, animation support, event handling, component functionality, and UI/UX enhancements.
Key Improvements
Animation


Support widget animation and animation management.
Check Widget Animation for more details.


Support screen switch animation and animation management.
Check Screen Animation for more details.


Flex layout

Support flex layout for Container
Support for different coordinate and size units (pixel/percentage) for components
Support &quot;auto&quot; size for Container, Label and Checkbox

Event handling

Support all events for widgets for customization
Support for multiple events with same trigger and target

Check Event Handling for more details.
Flags and states

Support initial flags/states for widgets
Support dynamic flags/states for widgets

Check Flag and State for more details.
SDK

Support APIs for animation
Enhance code portability to device

Widget improvements

Support more properties to customize widgets
Support default values for widget styles

Global components


Add global components edit view
Check Global Components for more details.


Code generation improvements

More structured code generation

Fixes and improvements

Fix reported issues on anyui issues
Other fixes and improvements

Download
Windows-v0.40.0
macOS-v0.40.0
`,"LVGL","HMI","UI","embedded application","modal components","interface","design","release"]},{title:"Latest Release",headers:[{level:2,title:"v0.40.1 Release Notes",slug:"v0-40-1-release-notes",link:"#v0-40-1-release-notes",children:[]}],path:"/docs/anyui/release/release-v0.40.1.html",pathLocale:"/",extraFields:["Latest Release",`v0.40.1 Release Notes
This release fix potential build error.
Windows-v0.40.1
macOS-v0.40.1
`,"LVGL","HMI","UI","embedded application","modal components","interface","design","release"]},{title:"anyui-LIVE Guide",headers:[{level:2,title:"Introduction",slug:"introduction",link:"#introduction",children:[]},{level:2,title:"Get Started",slug:"get-started",link:"#get-started",children:[]},{level:2,title:"Workspace",slug:"workspace",link:"#workspace",children:[]},{level:2,title:"Editor",slug:"editor",link:"#editor",children:[]},{level:2,title:"Agent",slug:"agent",link:"#agent",children:[]},{level:2,title:"Desktop",slug:"desktop",link:"#desktop",children:[]},{level:2,title:"Subjects",slug:"subjects",link:"#subjects",children:[]},{level:2,title:"Help",slug:"help",link:"#help",children:[]}],path:"/docs/anyui-LIVE/guide/",pathLocale:"/",extraFields:["anyui-LIVE Guide",`This section collects anyui-LIVE specific guidance. Use the documentation index below to explore each subject and workflow.
Introduction

Introduction - what anyui-LIVE is

Get Started

Get Started - prerequisites, setup, and initial steps

Workspace

Workspace - workspace configuration and setup

Editor

Overview - the editor interface and its components
Toolbar - view, preview, and document commands
Canvas - placing, selecting, and arranging widgets
Navigator - navigating the screens and widgets of a project
Inspector - widget properties, events, and the history tab
Display Layers - using persistent layers for shared backgrounds, overlays, and system UI
Event Flow Overview - review event handlers as canvas links, a list, and a screen flow map
History - reviewing and reverting edit history
Preview - preview functionality and usage
Statusbar - editing state and the bottom panel
Settings - editor and project configuration
Keyboard shortcuts - the mouse and keyboard operations the editor answers to
Resource management - importing images and fonts
Code viewer - reading the generated LVGL source

Agent

Agent - natural-language UI building with the integrated agent

Desktop

Desktop - the native desktop app, with all web capabilities plus local export and simulation

Subjects

Image - image handling, optimization, and usage
Font library - font library creation and typography
Symbol - reusable components, linked instances, and direct-child event targets
Animation - property timelines, playback options, and the events that start them
Layout - flex layout for arranging child widgets
Global style - project-wide style values shared across widgets
Dynamic LVGL version - switching the LVGL runtime version at runtime
Dynamic Display Size Change - change the display size in the editor and adapt the UI with responsive layout
Override screen size - overriding the display resolution at runtime
Codegen - code generation and configuration
User custom code - the code you write yourself, and how exports keep it
Transplant - migration and integration with other systems
Simulator - running the application on a local machine
Translation - interface text in multiple languages

Help

FAQ - answers to common questions, including interrupted connections

`,"anyui-LIVE"]},{title:"Agent",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Accessing the agent",slug:"accessing-the-agent",link:"#accessing-the-agent",children:[]},{level:2,title:"LLM model configuration",slug:"llm-model-configuration",link:"#llm-model-configuration",children:[]},{level:2,title:"Building a UI with the agent",slug:"building-a-ui-with-the-agent",link:"#building-a-ui-with-the-agent",children:[]},{level:2,title:"Conversation history",slug:"conversation-history",link:"#conversation-history",children:[]},{level:2,title:"Agent settings",slug:"agent-settings",link:"#agent-settings",children:[{level:3,title:"Max iterations",slug:"max-iterations",link:"#max-iterations",children:[]}]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/agent.html",pathLocale:"/",extraFields:["Agent",`The agent is an AI assistant built into the editor. It is deeply integrated with the editing environment: it stays aware of the current editor context and edits the document to update the user interface for you.
Overview
The agent runs as a panel inside the editor, so it works on the document you are editing rather than on a detached copy:

It receives the current editor context, including the document, the current selection, and the runtime version.
It creates, updates, and deletes widgets by editing the document, so the canvas reflects every change immediately.
It can navigate and manage screens, align and arrange widgets, and review the document's edit history.
Every change is an ordinary document edit, so it can be reviewed and undone with the toolbar's undo/redo commands or the inspector's history tab.

Accessing the agent
Click the Agent icon in the toolbar to open the agent panel. The icon sits in the preview bar, next to the preview toggle and the runtime version selector.

LLM model configuration
Configure the model the agent uses in the agent panel's settings. When no API key is stored yet, the panel shows a prompt that opens the same configuration dialog.

Open the model settings from the agent panel.
Select a provider and a model from the available options.
Enter the API key for that provider and save.

Recommended providers:



Provider
Models




DeepSeek
Recommended. Use the DeepSeek series models.


Qianwen
Recommended. Use the Qwen series models.



Other providers are also available; pick one you already have API access to.
API keys are encrypted before they are stored and are decrypted automatically when the editor starts, so there is no passphrase to unlock. See the FAQ for model selection and connectivity issues.

Warning
Avoid using a VPN connection. Enterprise VPNs, proxies, and antivirus software can reset long-lived connections, which interrupts the streaming channel between the agent and the model and makes the agent display an offline status.

Building a UI with the agent

Open the agent panel from the toolbar.
Describe the UI you want in natural language: the screens, widgets, text, and layout you need.
The agent reads the current context and makes a plan, then executes the plan after it's confirmed.
Review the result on the canvas. If it is not what you want, keep the conversation going or undo the change from the toolbar.

Because the agent edits the same document you do, changes appear on the canvas as they are applied, and the document stays the single source of truth for code generation.
Conversation history
Your conversations with the agent are stored automatically, so they stay available after you close the panel or reload the editor. Use the agent panel's toolbar to review previous conversations.
Agent settings
The agent settings are opened from the agent panel's settings (the gear icon in its toolbar); they are separate from the editor's settings dialog:



Setting
Description




Max iterations
Maximum number of model turns the agent may run before stopping. The default is 10, and the allowed range is 1-50.


Require user approval
When on, every agent widget operation (create, update, or delete) pauses for your explicit approval before it runs. Default is off.



Max iterations
A complex request can need more turns than the current limit allows. If the conversation stops because the limit was reached:

Type continue in the agent input to let the agent carry on from where it stopped.
Increase Max iterations in the agent settings if your requests regularly need more turns.

Related guides

Toolbar - where the agent panel is opened from.
Settings - editor configuration.
FAQ - model selection and offline connection issues.
Overview - the editor interface the agent edits.
Codegen - how the edited document becomes generated code.

`,"anyui-LIVE"]},{title:"Data safety",headers:[{level:2,title:"Where your projects are stored",slug:"where-your-projects-are-stored",link:"#where-your-projects-are-stored",children:[]},{level:2,title:"Actions that delete projects permanently",slug:"actions-that-delete-projects-permanently",link:"#actions-that-delete-projects-permanently",children:[{level:3,title:"Removing a project in the workspace",slug:"removing-a-project-in-the-workspace",link:"#removing-a-project-in-the-workspace",children:[]},{level:3,title:"Clearing browsing data",slug:"clearing-browsing-data",link:"#clearing-browsing-data",children:[]},{level:3,title:"Using a private / incognito window",slug:"using-a-private-incognito-window",link:"#using-a-private-incognito-window",children:[]},{level:3,title:"Uninstalling the desktop app with its data",slug:"uninstalling-the-desktop-app-with-its-data",link:"#uninstalling-the-desktop-app-with-its-data",children:[]}]},{level:2,title:"How to protect your work",slug:"how-to-protect-your-work",link:"#how-to-protect-your-work",children:[]},{level:2,title:"If your projects seem to have disappeared",slug:"if-your-projects-seem-to-have-disappeared",link:"#if-your-projects-seem-to-have-disappeared",children:[]},{level:2,title:"Related",slug:"related",link:"#related",children:[]}],path:"/docs/anyui-LIVE/guide/data-safety.html",pathLocale:"/",extraFields:["Data safety",`Your projects are saved in this browser, on this computer. They are not uploaded to an account and not available on another machine: anyui-LIVE has no cloud copy of your projects, so a project that is deleted locally cannot be restored by us.
This page explains where the data lives, which ordinary actions erase it, and how to keep your work safe.
Where your projects are stored
Everything you design — screens, widgets, uploaded images and fonts, project settings — is kept inside the browser you are using, in that browser's local storage for anyui.tech. The desktop app does the same, in its own separate storage on the same computer.
That leads to a few consequences worth knowing:



Situation
What you will see




Same browser, same profile, same computer
All your projects, as you left them


A different browser (Chrome, Edge, Firefox, Safari)
An empty workspace — each browser keeps its own projects


A different profile of the same browser
An empty workspace; each profile keeps its own projects


A private / incognito window
A temporary, empty workspace that disappears when you close it


Another computer or another operating-system account
An empty workspace


The web app vs. the desktop app
Two separate copies; they do not share projects


Reinstalling or moving the desktop app to another folder
Your projects are still there — the install folder holds no project data




We recommend Chrome
anyui-LIVE is best used in Chrome. Your browser is where project data lives, so stay with one browser; switching to another browser does not carry anything over.


Pick one browser and stay in it — or just use the desktop app
Treat &quot;Chrome on this laptop&quot; (or &quot;the desktop app on this laptop&quot;) as where your projects live. Opening the same site in another browser does not bring them along. Chrome calls these isolated stores profiles (the profile button is in the top-right corner of the browser), and a different profile of the same browser is just as empty.

Actions that delete projects permanently
The first one is inside the app; the rest happen in your browser or operating system.
Removing a project in the workspace
Deleting a project from the workspace removes its design, its uploaded resources, and its recovery copy. There is no trash and no undo.
If you may want the design later, keep the project and rename it instead of removing it.
Clearing browsing data
Any of these removes the projects stored by anyui-LIVE:

Clear browsing data with &quot;Cookies and other site data&quot; included (especially with the time range set to All time).
Clear site data / Site settings → Delete data for anyui.tech.
A privacy extension or browser setting that deletes site data when the browser closes.

Clearing the cache alone normally leaves projects in place, but many &quot;clean up my browser&quot; tools and privacy extensions do not make that distinction.

Warning
Never &quot;clear site data&quot; to fix a display or loading problem. It is one of the few actions that can delete every project at once.

Using a private / incognito window
Projects created in a private window are deleted when the window closes. Use a normal window for real work.
Uninstalling the desktop app with its data
On Windows, uninstalling anyui-LIVE keeps your projects by default.

Warning
The silent uninstaller option that also deletes app data (--delete-app-data) permanently removes your projects.

On macOS, deleting the app itself is safe. Deleting the app's data folder is not: ~/Library/Application Support/anyui-LIVE.
Uninstallers, &quot;app cleaner&quot; utilities, and disk-cleanup tools sometimes offer to remove this folder as a leftover. Decline, or make a copy first.
How to protect your work

Use one browser and one profile for anyui-LIVE, and keep using it on that computer. Chrome is recommended.
Export your generated code regularly, and keep the exported files in version control. Be clear about what that copy is: it contains the generated C sources, not the editable project. It preserves what you shipped and lets you rebuild the firmware, but it cannot restore the visual design, the project settings, or resources you never exported.
Do not let browser-cleaning tools touch site data for anyui.tech, and do not let uninstallers or cleaner apps remove the desktop app's data folder listed above.
Do not remove a project you might want later — rename it instead.

If your projects seem to have disappeared
Check these in order; the data is often still present under another context.

Are you in the same browser? The same profile? A private window?
Did you open the desktop app instead of the web app, or the other way round? They keep separate copies — the projects may still be in the other one.
Did you restart the editor while a development server was running on a different port? Projects are tied to the exact address the editor was opened from.
Is someone else signed in to this computer with a different OS account?

While checking, do not clear site data, do not uninstall, and do not run cleanup tools — those steps can turn &quot;not visible&quot; into &quot;deleted&quot;.
Because no copy exists on our servers, we cannot recover a project that was removed locally, and no support request can restore one.
Related

Workspace — creating, renaming, and removing projects.
Desktop — what the desktop app adds, and how it stores work locally.

`,"anyui-LIVE"]},{title:"Desktop",headers:[{level:2,title:"Everything the web app does",slug:"everything-the-web-app-does",link:"#everything-the-web-app-does",children:[]},{level:2,title:"What the desktop app adds",slug:"what-the-desktop-app-adds",link:"#what-the-desktop-app-adds",children:[]},{level:2,title:"What to edit after export",slug:"what-to-edit-after-export",link:"#what-to-edit-after-export",children:[]},{level:2,title:"Download",slug:"download",link:"#download",children:[{level:3,title:"System requirements",slug:"system-requirements",link:"#system-requirements",children:[]}]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/desktop.html",pathLocale:"/",extraFields:["Desktop",`The desktop app brings anyui-LIVE into a native window on your machine. It carries every capability of the web app, and adds direct access to your local disk and a built-in simulator build.
Everything the web app does
The desktop app runs the same editor as the browser version, so nothing changes in your day-to-day workflow:

The same workspace, editor, canvas, preview, resource management, and history.
The same agent for building UIs with natural language.
The same code generation pipeline, so exported projects are identical.

What the desktop app adds
The desktop app can work with files on your machine, which a browser tab cannot:

Write generated code straight into your project folder. Choose an export folder for each LVGL version with the native folder dialog, and the generated sources are saved in place. After the first approval, later exports update the folder silently, with no ZIP downloads to unpack.
Create a ready-to-build simulator project. The app fills a folder on your disk with the LVGL simulator template that matches your target version (8.3.7, 9.2.2, 9.3.0, 9.4.0, 9.5.0, or 9.6.0).
Compile and run the simulator without a terminal. Build and launch the local simulator from the editor, watch a live build log, and stop the build at any time. On Windows, the build toolchain and the SDL2 library come bundled with the app, so you can skip the manual environment setup described in the Simulator guide.
Keep your own edits. Code you hand-edited inside the project folder, such as custom event logic, is preserved when you regenerate.
Stay in sync. Regenerating cleans up files that no longer belong, so deleted screens, fonts, and images really disappear from the folder instead of lingering as stale copies.
Save files natively. Binary artifacts and ZIP exports are saved through a native Save As dialog.
Safe closing. The app asks about unsaved changes before it closes, and links open in your system browser.

What to edit after export
When the desktop app writes files into your project folder, treat them in three groups:



Files
Recommendation




generated/
Auto-generated UI and asset sources. Do not edit these files by hand; update the design in anyui-LIVE and export again.


custom/custom_event.h and custom/custom_event.c
The place for your own event declarations and handler code. These files are meant to be edited, and later exports keep your changes.


Export-root project files such as Makefile, lv_conf.h, and, on LVGL 9, main.c
Project integration files. Edit them when you need to adapt the build, hardware, or simulator configuration for your own project.



What each of these groups keeps of your edits, and how to get the generated version of a file back, is
described in User custom code.
Download
The desktop app ships for macOS and Windows (64-bit). The latest release is v2.5.0. Installers are offered on the cloud drives listed below. Each link opens a shared folder, so pick the installer that matches your platform; Aliyun Drive carries the Windows installer only.



Platform
Google Drive
Aliyun Drive
Baidu Netdisk




Windows (64-bit)
Download
Download
Download


macOS
Download
-
Download



System requirements
Windows (64-bit)

Windows 10 or Windows 11 on x64 hardware.
ARM64 devices run the x64 installer under emulation.
The installer is unsigned. On first run, SmartScreen shows &quot;Windows protected your PC&quot;; choose More info → Run anyway.

macOS

macOS 12.0 (Monterey) or later.
Intel Macs run the app natively.
Apple Silicon Macs run the Intel build through Rosetta 2. A native arm64 build is not published yet.
The build is unsigned, so Gatekeeper blocks the first launch. Control-click the app and choose Open to allow it.

Related guides

Simulator - running the UI on your machine, manually or from the desktop app.
Codegen - how generated code is organized.
Workspace - the workspace the desktop app opens.
Get Started - the core project workflow.

`,"anyui-LIVE"]},{title:"FAQ",headers:[{level:2,title:"Q&A",slug:"q-a",link:"#q-a",children:[{level:3,title:"Question: Why do I encounter the offline error in an agent conversation?",slug:"question-why-do-i-encounter-the-offline-error-in-an-agent-conversation",link:"#question-why-do-i-encounter-the-offline-error-in-an-agent-conversation",children:[]}]}],path:"/docs/anyui-LIVE/guide/faq.html",pathLocale:"/",extraFields:["FAQ",`This page collects answers to the questions anyui-LIVE users ask most often, including how to troubleshoot interrupted or dropped connections.
Q&amp;A
Question: Why do I encounter the offline error in an agent conversation?
Answer: The offline error can occur when enterprise proxies, VPNs, or antivirus software reset long connections after they become idle or reach a connection duration timeout, hence triggering the offline error.
`,"anyui-LIVE"]},{title:"Get Started",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Workflow",slug:"workflow",link:"#workflow",children:[{level:3,title:"1. Create a project",slug:"_1-create-a-project",link:"#_1-create-a-project",children:[]},{level:3,title:"2. Design your UI",slug:"_2-design-your-ui",link:"#_2-design-your-ui",children:[]},{level:3,title:"3. Preview and refine",slug:"_3-preview-and-refine",link:"#_3-preview-and-refine",children:[]},{level:3,title:"4. Save and generate the code",slug:"_4-save-and-generate-the-code",link:"#_4-save-and-generate-the-code",children:[]}]},{level:2,title:"Workflow summary",slug:"workflow-summary",link:"#workflow-summary",children:[]},{level:2,title:"Protect your work",slug:"protect-your-work",link:"#protect-your-work",children:[]}],path:"/docs/anyui-LIVE/guide/get-started.html",pathLocale:"/",extraFields:["Get Started",`Getting started with anyui-LIVE is straightforward. The workflow below guides you from creating a project through to exporting the generated code.
Overview
anyui-LIVE is an intuitive, user-friendly tool for building LVGL-based user interfaces. The entire process requires no prior specialized knowledge, and each step is designed to be self-explanatory.
You can use anyui-LIVE in the browser, or install the desktop app to export generated code straight into a local project folder and build the simulator without a terminal.
Workflow
Follow these steps to create your project and generate the code.
1. Create a project

Visit the anyui-LIVE Workspace
Create a new project by configuring the following settings:

Name – the name of your project
Description – a brief description of your project
Display size – the target screen resolution
Color depth – the bit depth for your display
Target LVGL version – the LVGL version your UI will target
Project path – desktop app only: the folder generated code exports into


After confirming your project settings, you'll be directed to the project editor interface

2. Design your UI

Create widgets using either click-based placement or drag-and-drop functionality
Customize widget appearance by modifying its properties and styles
Configure interactive behavior by adding event handlers
Use the inspector's History tab whenever you want to review or return to an earlier state

3. Preview and refine

Use the preview feature to verify both visual appearance and interactive behavior
Refine your design through iterative adjustments and previews as needed

4. Save and generate the code

Press Save in the toolbar (or Ctrl+S) once your design is complete. With Auto Save on, the editor saves shortly after each edit.
Use Export to regenerate the source bundle. The web app downloads a ZIP archive; the desktop app writes the files into the project's export folder.
In the desktop app, Build and run compiles the exported code and launches the simulator, with the build log in the bottom panel.

Workflow summary



Step
Phase
Description




1
Create project
Configure display size, color depth, target LVGL version, and export folder


2
Design UI
Add widgets and customize their properties, styles, and event handlers


3
Preview &amp; refine
Verify appearance and behavior, then iterate


4
Save &amp; generate
Save the project and export the generated code



Protect your work
Projects are stored on this computer — in your browser or the desktop app — and are not synced to an account. Before you start, read Data safety to learn which actions delete projects permanently.
`,"anyui-LIVE"]},{title:"Introduction",headers:[{level:2,title:"What the name means",slug:"what-the-name-means",link:"#what-the-name-means",children:[]},{level:2,title:"Key features",slug:"key-features",link:"#key-features",children:[]},{level:2,title:"Where to go next",slug:"where-to-go-next",link:"#where-to-go-next",children:[]}],path:"/docs/anyui-LIVE/guide/introduction.html",pathLocale:"/",extraFields:["Introduction",`anyui-LIVE is the next generation of anyui, used to design LVGL interfaces. It runs directly in the browser with nothing to install, and it is also available as a desktop app that writes generated code into a local project folder and builds and runs it there.
anyui-LIVE follows the LVGL design philosophy. Widgets, styles, events, and layout are organised by LVGL's own concepts, so the design on the canvas and the C code you export stay consistent — what you see is genuinely what you get.
What the name means
LIVE carries three meanings.

Long term evolution — anyui-LIVE continues the anyui feature line, and keeps adding capability on top of it.
Always available — Open the workspace and start designing; no particular device is required. Switch to the desktop app when you need to read and write local files.
Up to date — The web app and the desktop app are both kept current with each release, so what you open is the version everyone is on, with no separate upgrade to run. The desktop app also points out a newer release when one is available.

Key features

Across platforms — the web app runs in the browser on any operating system. Native installers are provided today for macOS and Windows (64-bit), and system requirements are listed in the desktop guide.
Multiple LVGL versions — choose the LVGL target version when you create a project. Supported today: 8.3.7, 9.2.2, 9.3.0, 9.4.0, 9.5.0, and 9.6.0, with more to be added.
Consistent with LVGL design concepts — the object model, style properties, events, and flex layout all map onto LVGL's own. The generated code stays readable, and custom code can be maintained and edited directly.
Live rendering and preview — the canvas renders with the LVGL runtime for your target version, so it shows what the device will draw. In preview the interface stays interactive, and clicks, drags, and swipes check real behaviour.
Dynamic version switching — switch a project's LVGL target version at any time, without rebuilding it. Configuration the new version cannot carry is listed as a problem instead of failing silently.
Dynamic screen sizing — change the display size of a project, or give a single screen its own size, and let flex layout adapt the design. See Dynamic display size change and Override screen size.
Shared components (symbols) — build the common parts once as a symbol and reference it from as many screens in the project as you need. Editing the symbol updates every place it is used.
Event flow overview — read a screen's event relationships in the event flow overview: links on the canvas, rows in the panel, or a cross-screen flow map. Click any of them to jump back to that event's configuration.
Problems detection — missing targets, a widget the current version cannot carry, a duplicated name: these are collected in the Problems panel, filtered by severity, and each one locates the control that causes it. The panel is described in Statusbar.
Custom code is preserved — on export, generated code and your own files are kept apart, so regenerating does not overwrite what you wrote by hand; the rules are in User custom code. Before you build, the code viewer shows the generated sources.
Built-in agent — the agent changes the design from a natural-language description. It lists its proposed edits for you first, and writes them only once you approve.
Everyday editing features — dark and light appearance, a Chinese or English interface, undo and redo, edit history, auto save, multi-screen management, display layers, image and font resources, global style values, and keyboard shortcuts.
More features are on the way.

Where to go next

Get Started - from a new project to exported code
Workspace - creating and managing your projects
Editor Overview - the interface and its areas
Desktop - local export folders and building the simulator

`,"anyui-LIVE"]},{title:"Workspace",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Creating project",slug:"creating-project",link:"#creating-project",children:[]},{level:2,title:"Renaming project",slug:"renaming-project",link:"#renaming-project",children:[]},{level:2,title:"Removing project",slug:"removing-project",link:"#removing-project",children:[]},{level:2,title:"Selecting project",slug:"selecting-project",link:"#selecting-project",children:[]},{level:2,title:"Searching projects",slug:"searching-projects",link:"#searching-projects",children:[]},{level:2,title:"Opening project",slug:"opening-project",link:"#opening-project",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/workspace.html",pathLocale:"/",extraFields:["Workspace",`The workspace is anyui-LIVE's project-management surface. It is where you create, remove, select, and open the projects you design and generate. This guide covers the workspace project-management workflow.
Overview
The workspace is the project entry point. Rather than a single global document, anyui-LIVE organizes work into individual projects, each with its own screens, components, resources, and configuration. The workspace lists every project and lets you manage them before opening them in the editor for design.
The current English workspace interface is shown below:

Once a project is open, the screens and resources it contains are described in the image guide, the font library guide, and the codegen guide.
The workspace provides these key capabilities:

Creating new projects.
Renaming and removing existing projects.
Searching and selecting a project to view its basic information.
Opening a project in edit mode.
Downloading the desktop app, in the browser version.

Creating project
Choose New from the workspace view to open the create-project dialog. The dialog collects the configuration for the new project:



Setting
Description




Name
The project name.


Description
An optional project description.


Screen width
Horizontal resolution of the target display.


Screen height
Vertical resolution of the target display.


Color depth
8-bit, 16-bit, or 32-bit color.


Target version
The LVGL version used by the project: 8.3.7, 9.2.2, 9.3.0, 9.4.0, 9.5.0, or 9.6.0.


Project path
Desktop app only: the local folder each version exports into. The target version's folder is required; the others are optional.



The screen size, color depth, and target version defaults come from the project defaults, and screen dimensions are bounded by the supported minimum and maximum resolution. After the project is created, it appears in the project list and can be opened from there.
In the desktop app, creating a project can also fill the chosen folder with the LVGL simulator template that matches the target version, so the project is ready to build.
Renaming project
Open the project card's ... menu and choose Rename to change the project name.
Removing project
To remove a project, use the delete action on its card. A confirmation dialog asks you to confirm the removal.

Warning
Removing a project is irreversible and unrestorable. The project's document, manifest entry, and synchronization records are permanently deleted, together with the uploads the project owns; the shared pool's files stay. There is no undo for this action. See Data safety for the other actions that can delete projects, such as clearing browser site data.

Selecting project
Click a project card to select it. The workspace inspector panel then shows the project's basic information:

A summary strip with the screen size, color depth, LVGL version, and last-updated date.
The project description.
Display settings: screen size, color depth, and target LVGL version.
Export folders per version (desktop app only).
Information: name, project ID, resource scope, creation date, and last-updated date.

The resource scope tells you whether the project reads its own uploads or the pool every project shares, before you open it and look for a file that turns out to live in the other place. See Resource scope.
If a project's document cannot be found, the inspector marks it as unavailable so you can tell the difference between a readable project and one whose data is missing.
Searching projects
Use the toolbar search box to filter the project list by name. The list shows a message when no project matches the query, and the query clears when you start a new search.
Opening project
Double-click a project card, or use its open action, to open the project in the editor and start designing its screens and widgets. Opening a project navigates to the editor route for that project.
Related guides

Image - image resources stored in a project.
Font library - font resources stored in a project.
Dynamic LVGL version - the LVGL runtime version used by a project.
Override screen size - overriding a project's display resolution.
Overview - design screens within a project.
Preview - run a project in live preview.
Codegen - generate code from a project.
Transplant - move generated output to a target device.
Simulator - run the application on a local machine.
Desktop - the native app with local export folders and built-in build.

`,"anyui-LIVE"]},{title:"LVGL设计大师",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[{level:3,title:"核心能力",slug:"核心能力",link:"#核心能力",children:[]}]},{level:2,title:"联系我们",slug:"联系我们",link:"#联系我们",children:[]}],path:"/zh/docs/anyui/",pathLocale:"/zh/",extraFields:["LVGL设计大师",`
🚀 anyui-LIVE 桌面版已正式发布。 查看最新发布说明，并切换到下一代、实时在线的 anyui-LIVE 工作流。


  

概述
anyui 是一个专为LVGL（轻量级多功能图形库）设计的综合性可视化开发环境。它为开发人员和嵌入式系统工程师提供了无需手动编码即可设计、原型制作和生成生产就绪用户界面的工具。
核心能力

高效设计: 使用直观工具快速创建复杂UI
自动化资源管理: 智能处理图像、字体和多媒体资源
高级组件架构: 使用高阶组件构建复杂界面
一键生成: 单次操作导出代码并运行模拟
简化工作流: 加速从设计到部署的开发过程

开始使用 anyui 来简化您的嵌入式UI开发流程。
联系我们

  
    
    合作咨询
  
  
    
    微信交流群
  
  
    
    QQ交流群
  
  
    
    公众号
  

`]},{title:"快速开始",headers:[{level:2,title:"安装",slug:"安装",link:"#安装",children:[]},{level:2,title:"项目创建",slug:"项目创建",link:"#项目创建",children:[]},{level:2,title:"设计环境布局",slug:"设计环境布局",link:"#设计环境布局",children:[]},{level:2,title:"设计工作流程",slug:"设计工作流程",link:"#设计工作流程",children:[]},{level:2,title:"代码生成",slug:"代码生成",link:"#代码生成",children:[]},{level:2,title:"模拟",slug:"模拟",link:"#模拟",children:[]},{level:2,title:"项目持久化",slug:"项目持久化",link:"#项目持久化",children:[]},{level:2,title:"后续步骤",slug:"后续步骤",link:"#后续步骤",children:[]}],path:"/zh/docs/anyui/get-started.html",pathLocale:"/zh/",extraFields:["快速开始",`本指南提供简明的说明，帮助您快速开始使用anyui进行LVGL UI开发。
安装
有关详细的安装说明，请参考安装指南。
项目创建

注意
请确保项目路径不包含空格和中文字符，否则将无法编译成功。
例如：
✓ C:\\anyui_projects\\my_project
✗ C:\\anyui projects\\my_project
✗ C:\\anyui_projects\\应用123

启动应用程序后，点击&quot;+&quot;按钮开始使用创建向导配置项目设置来创建新项目：

使用以下参数配置您的项目：

选择目标平台规格，模拟器



从预定义模板中选择或初始化空白项目，空模板



分配唯一的项目名称
配置颜色深度以匹配您的显示硬件功能
根据目标显示规格设置屏幕尺寸
选择LVGL基线版本


设计环境布局
进入项目编辑器后，界面包含以下元素：

顶部菜单栏
左侧边栏
菜单下方的工具栏
右侧属性面板
底部状态栏
中央设计画布
停靠在画布旁边的组件栏


设计工作流程
通过从组件库中拖放组件、在画布上排列组件并编辑其属性来开始您的UI设计。

开发环境提供：

组件库：用于拖放操作的可用UI组件库
设计画布：UI布局和设计的主要工作区
属性检查器：所选组件属性的配置面板
组件层次结构：当前UI组件结构的树状视图

代码生成
完成设计后，通过点击工具栏中的&quot;生成代码&quot;按钮为您的项目生成代码。

点击&quot;生成代码&quot;为您的项目生成代码，然后切换到&quot;代码&quot;选项卡查看生成的代码。


模拟
通过点击&quot;模拟&quot;按钮启动本地模拟来预览您的设计。

项目持久化
所有设计工作在您的会话期间都保存在内存中。保存您的项目以持久存储您的工作供将来编辑。
后续步骤

文档 - 组件和高级功能的综合文档
高阶组件 - 高级UI模式和复合组件
资源管理 - 资源管道和优化策略
多屏幕应用程序 - 复杂的应用程序架构模式

对于技术问题和故障排除，请参考常见问题部分或通过官方渠道联系技术支持。
`]},{title:"Layout",headers:[{level:2,title:"Flex Layout",slug:"flex-layout",link:"#flex-layout",children:[{level:3,title:"Flex Layout Configuration Steps",slug:"flex-layout-configuration-steps",link:"#flex-layout-configuration-steps",children:[]},{level:3,title:"Flex Layout Example",slug:"flex-layout-example",link:"#flex-layout-example",children:[]}]}],path:"/docs/anyui/guide/advanced/layout.html",pathLocale:"/",extraFields:["Layout",`Layout
Flex Layout
Flex Layout is a powerful layout system that enables the creation of flexible and responsive user interfaces.
Currently, two types of widgets support flex layout:

Container
Screen itself

Flex Layout Configuration Steps

Click on Screen or create a Container component
Set the layout property to flex
Configure flex flow, main align, track align properties
Add padding row/column to adjust space between children
Use percentage-based sizing to ensure children components adapt to the container size
If the children have fixed size, then you can set size of Container to Auto to fit in content


Flex Layout Example
The following example demonstrates a flex layout implementation using nested Container components.
Buttons, dropdowns, and checkboxes are automatically centered within the container without requiring explicit position settings.

`]},{title:"Lottie Animation",headers:[{level:2,title:"LVGL v8",slug:"lvgl-v8",link:"#lvgl-v8",children:[]},{level:2,title:"LVGL v9",slug:"lvgl-v9",link:"#lvgl-v9",children:[]}],path:"/docs/anyui/guide/animation/12_lottie.html",pathLocale:"/",extraFields:["Lottie Animation",`LVGL v8
LVGL v8 does not natively support Lottie animations. Support is provided through third-party libraries. Refer to rlottie integration for implementation details.
The rlottie library has been integrated into anyui, enabling code generation and Lottie animation simulation through the anyui environment. However, rlottie integration is still required for target device deployment.
LVGL v9
Beginning with v9, the Lottie widget utilizes the ThorVG library which is integrated into LVGL. To enable Lottie animations, either LV_USE_THORVG_INTERNAL (to use the built-in ThorVG) or LV_USE_THORVG_EXTERNAL (to link it externally) must be enabled, allowing direct use of Lottie animations in LVGL v9.
anyui uses built-in ThorVG for Lottie implementation and can simulate Lottie animations in the simulator.
For comprehensive details, refer to Lottie of LVGL v9.
`]},{title:"GIF Animated Image",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Configuration",slug:"configuration",link:"#configuration",children:[{level:3,title:"Enable GIF Support",slug:"enable-gif-support",link:"#enable-gif-support",children:[]}]},{level:2,title:"Usage",slug:"usage",link:"#usage",children:[]}],path:"/docs/anyui/guide/animation/gif.html",pathLocale:"/",extraFields:["GIF Animated Image",`Overview
Beginning with v0.28.0, animated GIF image support has been implemented.
Configuration
Enable GIF Support
To enable GIF decoder support, define the following in lv_conf.h:
#define LV_USE_GIF 1      // Enable GIF decoder

Usage
GIF images can be utilized as either embedded variables or external files. For external file implementation, refer to Use External Image File as Source.
`]},{title:"Screen Load Animation",headers:[{level:2,title:"Screen Load Animation Management",slug:"screen-load-animation-management",link:"#screen-load-animation-management",children:[]}],path:"/docs/anyui/guide/animation/screen_animation.html",pathLocale:"/",extraFields:["Screen Load Animation",`Screen Load Animation
anyui provides a unified animation management system specifically for screen transition animations.
Users can create, manage, and apply screen switch animations through this dedicated system.
Screen Load Animation Management
Screen load animation management follows the same workflow as widget animation management.

Apply animations to screen transitions.


`]},{title:"Widget Animation",headers:[{level:2,title:"Widget Animation Management",slug:"widget-animation-management",link:"#widget-animation-management",children:[]}],path:"/docs/anyui/guide/animation/widget_animation.html",pathLocale:"/",extraFields:["Widget Animation",`Widget Animation
anyui provides a unified animation management system for all widgets.
Users can create, manage, and apply animations to widgets through this centralized animation management interface.
Widget Animation Management

Navigate to Animation in the toolbar to access the animation management interface, then switch to the Widget Animation tab.



Create a new animation.


Assign the animation a descriptive name and optional description for better organization.

Edit animation properties.

Users can further customize the animation properties as needed.


View animation management overview.

After creating animations, users can view the complete animation management interface to organize and manage all created animations.


Apply animations to widgets.

Users can now apply the created animation to a widget through the &quot;action&quot; or &quot;event&quot; configuration.


`]},{title:"Introduction",headers:[{level:2,title:"What is a Higher Order Component (HoC)?",slug:"what-is-a-higher-order-component-hoc",link:"#what-is-a-higher-order-component-hoc",children:[{level:3,title:"Capabilities",slug:"capabilities",link:"#capabilities",children:[]},{level:3,title:"Limitations",slug:"limitations",link:"#limitations",children:[]}]},{level:2,title:"Using Higher Order Components",slug:"using-higher-order-components",link:"#using-higher-order-components",children:[]}],path:"/docs/anyui/guide/hoc/0_intro.html",pathLocale:"/",extraFields:["Introduction",`What is a Higher Order Component (HoC)?
A Higher Order Component is a composite component that encapsulates multiple components with predefined behaviors for self-managed UI state control.
Capabilities
HoC components offer the following functionality:

Selection, duplication, deletion, dragging, and movement as a unified entity
Visibility toggling
Visual customization through editing
Predefined behavior management for UI states, such as StateButton which automatically synchronizes image and label updates based on state changes, allowing developers to focus on business logic

Limitations
HoC components have the following restrictions:

Direct resizing is not supported; modifications require changes to wrapped components
Addition, removal, or reordering of encapsulated components is prohibited
Behavioral modification of the HoC is not permitted

Using Higher Order Components
To utilize HoC components:

Expand the WidgetBar to reveal the HoC section:




Drag and drop the desired HoC from the WidgetBar to the screen
Use the HoC as you would a standard component

`]},{title:"State Button",headers:[{level:2,title:"Introduction",slug:"introduction",link:"#introduction",children:[{level:3,title:"Component Structure",slug:"component-structure",link:"#component-structure",children:[]},{level:3,title:"Attributes",slug:"attributes",link:"#attributes",children:[]}]},{level:2,title:"State Button Configuration",slug:"state-button-configuration",link:"#state-button-configuration",children:[]}],path:"/docs/anyui/guide/hoc/1_statebtn.html",pathLocale:"/",extraFields:["State Button",`Introduction
The State Button is a Higher Order Component that provides multi-state functionality for button-like interactions.
A common requirement involves buttons with multiple states that cycle upon user interaction. For example, an air conditioner control might cycle through volume settings: Low → Medium → High → Auto → Low → ... Each state requires distinct visual representations. Standard LVGL components such as Button or Image Button cannot achieve this behavior without extensive custom code development.
The State Button addresses this limitation by enabling configuration of multiple states, with each state supporting distinct images and labels. As the state transitions, the configured visual elements update automatically.
Component Structure
The State Button encapsulates the following components:

Container (x1): Provides the background for the HoC
Images (x3): Display images for each state
Labels (x3): Display labels for each state
Button (x1): Handles user interactions with transparent styling to ensure only images, labels, and background are visible

Attributes
The State Button provides the following configurable attributes:
States
Configure the number of states for the HoC, with each state supporting:

Up to 3 configurable images
Up to 3 configurable labels

Current State
Represents the active state of the HoC. This value can be modified to observe visual changes.
State Button Configuration
By default, the State Button displays one image and one label. To display additional images and labels, right-click the HoC and select Edit to access the HoC editor for configuration modifications.
The default State Button configuration appears as follows:

The default settings are displayed as:

Layout adjustments can be made through the HoC editor, where encapsulated components can be repositioned similar to standard components.
Components that are not required can be hidden. Conversely, default hidden components can be unhidden to enable additional images and labels.
Hidden components are excluded from code generation and build processes, effectively treating them as non-existent.
A fully configured State Button with all components visible appears as:

The corresponding settings are displayed as:

For alternative styling such as a square shape with rounded corners, right-click the component and select Edit to modify the appearance:

While this example may not represent optimal aesthetics, users can customize the design according to their preferences.
After creating a customized State Button, right-click to save it as a Template Component for reuse throughout the project.
`]},{title:"Label Slider",headers:[{level:2,title:"Introduction",slug:"introduction",link:"#introduction",children:[{level:3,title:"Component Structure",slug:"component-structure",link:"#component-structure",children:[]},{level:3,title:"Attributes",slug:"attributes",link:"#attributes",children:[]}]},{level:2,title:"Slider Label",slug:"slider-label",link:"#slider-label",children:[]},{level:2,title:"Configuration",slug:"configuration",link:"#configuration",children:[]}],path:"/docs/anyui/guide/hoc/2_labelslider.html",pathLocale:"/",extraFields:["Label Slider",`Introduction
The Label Slider is a Higher Order Component that extends slider functionality with customizable labels and images.
Using an air conditioner control as an example, the Label Slider provides an elegant solution for volume adjustment. As users drag the slider, the volume level changes accordingly while a highlighted label indicates the current position. Visual indicators can be implemented to represent volume intensity. This component addresses common requirements for intuitive slider-based controls.
Component Structure
The Label Slider encapsulates the following components:

Container (x1): Provides the background for the HoC
Images (x3): Display images for each state
Labels (x3): Display labels for each state
Slider (x1): Handles user interaction

Attributes
The Label Slider provides the following configurable attributes:
States
Configure the number of states for the HoC, with each state supporting:

Up to 3 configurable images
Up to 3 configurable labels

Current State
Represents the active state of the HoC. This value can be modified to observe visual changes.
Slider Label
While up to 3 labels can be configured, one label serves as the slider label with semi-configurable positioning. This label automatically aligns with the slider's current tick position. For vertical sliders, the vertical position is automatically calculated, and for horizontal sliders, the horizontal position is automatically calculated. Users can only adjust the distance between the label and the slider.
Configuration
By default, the Label Slider displays two images and slider labels. To display additional images and labels, right-click the HoC and select Edit to access the HoC editor for configuration modifications.
The default Label Slider configuration appears as follows:

The corresponding settings are displayed as:

To customize the layout of images and labels, right-click and modify them using the same approach as with the State Button.
A fully configured Label Slider with all components visible appears as:

The corresponding settings are displayed as:

`]},{title:"Value Slider",headers:[{level:2,title:"Introduction",slug:"introduction",link:"#introduction",children:[{level:3,title:"Component Structure",slug:"component-structure",link:"#component-structure",children:[]},{level:3,title:"Properties",slug:"properties",link:"#properties",children:[]}]},{level:2,title:"Slider Label",slug:"slider-label",link:"#slider-label",children:[]},{level:2,title:"Configuration",slug:"configuration",link:"#configuration",children:[]}],path:"/docs/anyui/guide/hoc/3_valueslider.html",pathLocale:"/",extraFields:["Value Slider",`Introduction
The Value Slider is a Higher Order Component that extends slider functionality with customizable labels and images. Similar to the Label Slider, it differs by displaying only a single label that shows the current value and follows the slider's tick, rather than displaying a separate label for each tick position.
Component Structure
The Value Slider encapsulates the following components:

Container (x1): Provides the background for the HoC
Images (x3): Display images for each state
Labels (x3): Display labels for each state
Slider (x1): Handles user interaction

Properties
The Value Slider provides the following configurable properties:
States
Configure the number of states for the HoC, with each state supporting:

Up to 3 configurable images
Up to 3 configurable labels

Current State
Represents the active state of the HoC. This value can be modified to observe visual changes.
Slider Label
Similar to the Label Slider, the Value Slider features a Slider Label positioned adjacent to the slider. The label position is automatically calculated to align with the slider's current tick, making position configuration unavailable.
Configuration
By default, the Value Slider displays two images and a slider label. To display additional images and labels, right-click the HoC and select Edit to access the HoC editor for configuration modifications.
The Value Slider's appearance and settings are similar to the Label Slider.
`]},{title:"Check Group & Radio Group",headers:[{level:2,title:"Introduction",slug:"introduction",link:"#introduction",children:[{level:3,title:"Component Structure",slug:"component-structure",link:"#component-structure",children:[]},{level:3,title:"Properties",slug:"properties",link:"#properties",children:[]}]},{level:2,title:"Checkbox Image & Label",slug:"checkbox-image-label",link:"#checkbox-image-label",children:[{level:3,title:"Image",slug:"image",link:"#image",children:[]},{level:3,title:"Label",slug:"label",link:"#label",children:[]}]},{level:2,title:"Video Demonstration",slug:"video-demonstration",link:"#video-demonstration",children:[{level:3,title:"3 Minutes to Create a Complex Checkbox Group - Case 1",slug:"_3-minutes-to-create-a-complex-checkbox-group-case-1",link:"#_3-minutes-to-create-a-complex-checkbox-group-case-1",children:[]},{level:3,title:"3 Minutes to Create a Complex Checkbox Group - Case 2",slug:"_3-minutes-to-create-a-complex-checkbox-group-case-2",link:"#_3-minutes-to-create-a-complex-checkbox-group-case-2",children:[]}]}],path:"/docs/anyui/guide/hoc/4_checkgroup.html",pathLocale:"/",extraFields:["Check Group & Radio Group",`Introduction
The Check Group is a Higher Order Component that provides checkbox and radio group functionality with self-managed state control. This component eliminates the need for custom code to handle UI states such as tracking checked options.
Component Structure
The Check Group encapsulates the following components:

Container (x1): Configures the background for the HoC
Checkbox image (x1): Configures images for checked and unchecked states
Images (x2): Configure images for the options
Checkbox label (x1): Configures text for checked and unchecked states, allowing custom fonts or colors for checked options
Labels (x2): Configures text for the options

Properties
The Check Group provides the following configurable properties:
Options
Configure the number of options for the HoC, with each option supporting:

Up to 3 configurable images
Up to 3 configurable labels

Current Selection
Defines the initial state of the HoC.
Direction
Configures the layout direction as either horizontal or vertical.
Multiple Selection Mode
Determines whether multiple selections are allowed:

Enabled: Checkbox group behavior
Disabled: Radio group behavior

Interval
Configures the spacing between options.
Checkbox Image &amp; Label
Dedicated images and labels are provided for checked and unchecked states.
Image
Configure the image for the checked state. If not configured, the component will use a default image or NULL if no default is specified.
When no default image is configured, it typically indicates the image is not needed and should be hidden.
Label
Configure text styling for checked and unchecked states, such as text color and font when an option is selected. If not configured, the component will use the default label style.
Video Demonstration
3 Minutes to Create a Complex Checkbox Group - Case 1

3 Minutes to Create a Complex Checkbox Group - Case 2

`]},{title:"Drawer",headers:[{level:2,title:"Introduction",slug:"introduction",link:"#introduction",children:[{level:3,title:"Open/Close State",slug:"open-close-state",link:"#open-close-state",children:[]},{level:3,title:"Animation Control",slug:"animation-control",link:"#animation-control",children:[]},{level:3,title:"Positioning",slug:"positioning",link:"#positioning",children:[]},{level:3,title:"Event Handling",slug:"event-handling",link:"#event-handling",children:[]}]}],path:"/docs/anyui/guide/hoc/5_drawer.html",pathLocale:"/",extraFields:["Drawer",`Introduction
The Drawer is a Higher Order Component that provides a collapsible container for displaying and hiding content. A typical use case involves implementing navigation menus.
The Drawer functions as a container component, allowing standard drag-and-drop operations for adding child components.
The Drawer component offers the following advanced features:
Open/Close State
The component supports two states:

Open: Content is visible
Closed: Content is hidden

Animation Control
Transition animations can be configured with customizable duration parameters for both opening and closing actions.
Positioning
The Drawer can be positioned on any of the four screen edges:

Left
Right
Top
Bottom

Event Handling
A built-in event mechanism enables programmatic control of the drawer's open state.
Refer to Communication Command &amp; Event for detailed implementation guidelines.
`]},{title:"StatusBar",headers:[{level:2,title:"Introduction",slug:"introduction",link:"#introduction",children:[]},{level:2,title:"Usage",slug:"usage",link:"#usage",children:[]},{level:2,title:"StatusBar vs Global StatusBar",slug:"statusbar-vs-global-statusbar",link:"#statusbar-vs-global-statusbar",children:[]},{level:2,title:"Communication Commands and Events",slug:"communication-commands-and-events",link:"#communication-commands-and-events",children:[]}],path:"/docs/anyui/guide/hoc/6_statusbar.html",pathLocale:"/",extraFields:["StatusBar",`Introduction
The StatusBar is a Higher Order Component that provides a status display area for text elements such as current time or icon indicators such as WiFi and battery status.
Usage
Right-click on the StatusBar component to configure events for text and icon elements. The default configuration includes:

A label configured to receive time updates
An icon configured to receive battery status updates
An icon configured to receive Bluetooth status updates

StatusBar vs Global StatusBar
There're two types of StatusBar:


Local StatusBar
If you drag and drop the StatusBar component to a screen from WidgetBar, it will be a local StatusBar. The changes made to the StatusBar will only affect the screen where it is placed.


Global StatusBar
If you enable StatusBar thru screen's property panel, it will be a global StatusBar. The changes made to the StatusBar will affect all screens. Refer to Global Components for more information.


Communication Commands and Events
The StatusBar supports commands to initialize icon states during screen setup.
Refer to Communication Command and Event for comprehensive implementation details.
`]},{title:"NavigateBar",headers:[{level:2,title:"Introduction",slug:"introduction",link:"#introduction",children:[]}],path:"/docs/anyui/guide/hoc/7_navigatebar.html",pathLocale:"/",extraFields:["NavigateBar",`Introduction
The NavigateBar is a Higher Order Component that is part of the Screen Management system, providing navigation functionality to return to the previous screen.
Screen Management must be enabled to utilize the NavigateBar component. When disabled, the component will not be visible in the WidgetBar.
If Screen Management is enabled and the NavigateBar is implemented in any screens, subsequently disabling Screen Management will render the NavigateBar non-functional.
Refer to Screen Management for comprehensive configuration details.
`]},{title:"Higher Order Components",headers:[{level:2,title:"Architecture Overview",slug:"architecture-overview",link:"#architecture-overview",children:[]},{level:2,title:"Component Catalog",slug:"component-catalog",link:"#component-catalog",children:[{level:3,title:"Interactive Control Components",slug:"interactive-control-components",link:"#interactive-control-components",children:[]},{level:3,title:"Input and Selection Components",slug:"input-and-selection-components",link:"#input-and-selection-components",children:[]},{level:3,title:"Navigation and Layout Components",slug:"navigation-and-layout-components",link:"#navigation-and-layout-components",children:[]}]},{level:2,title:"Implementation Guidelines",slug:"implementation-guidelines",link:"#implementation-guidelines",children:[]},{level:2,title:"Integration Workflow",slug:"integration-workflow",link:"#integration-workflow",children:[]},{level:2,title:"Implementation Best Practices",slug:"implementation-best-practices",link:"#implementation-best-practices",children:[]}],path:"/docs/anyui/guide/hoc/",pathLocale:"/",extraFields:["Higher Order Components",`Higher Order Components (HoC)
Higher Order Components represent sophisticated composite architectures that encapsulate multiple LVGL components with predefined behavioral patterns and interactions. These components provide engineered solutions for common UI patterns while maintaining configurability and extensibility.
Architecture Overview
HoCs implement abstraction layers over basic LVGL components, providing:

Encapsulated Behavior: Complex interaction logic handled through internal state management
Consistent Interface: Standardized appearance and behavior patterns
Development Efficiency: Reduced implementation time for standard UI patterns
Configuration Flexibility: Comprehensive customization options while maintaining architectural integrity

Component Catalog
Interactive Control Components

State Button - Multi-state button implementation with visual feedback mechanisms
Label Slider - Slider component with integrated value display functionality
Value Slider - Numeric input component with slider control interface

Input and Selection Components

Check Group - Grouped checkbox and radio button control systems

Navigation and Layout Components

Drawer Component - Slide-out navigation panel implementation
Status Bar - System status display component architecture
Navigation Bar - Primary navigation interface component

Implementation Guidelines
Higher Order Components are recommended for the following use cases:

Standard Interface Patterns: Implementation of established UI paradigms such as navigation systems
Complex State Management: Multi-step user interactions requiring sophisticated state handling
Design System Consistency: Maintaining uniform design patterns across application modules
Rapid Development: Accelerated development cycles for standard interface components

Integration Workflow

Identify appropriate HoC components within the component palette
Deploy components to the design canvas using drag-and-drop operations
Configure component parameters through the properties inspector
Apply custom styling to align with application design requirements

Each HoC includes comprehensive technical documentation covering implementation examples, parameter specifications, and customization procedures.
Implementation Best Practices

Component Selection: Choose HoCs that precisely match functional requirements and use cases
Configuration Strategy: Utilize customization parameters while preserving usability and accessibility
Integration Testing: Validate HoC behavior within the target application context and user workflows
Performance Optimization: Monitor resource utilization and rendering performance for complex HoC implementations

For detailed implementation guidance, refer to the HoC Technical Specifications covering architecture patterns and customization procedures.
`]},{title:"Animation",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Creating an animation",slug:"creating-an-animation",link:"#creating-an-animation",children:[]},{level:2,title:"Steps",slug:"steps",link:"#steps",children:[]},{level:2,title:"Playback options",slug:"playback-options",link:"#playback-options",children:[]},{level:2,title:"Playing an animation",slug:"playing-an-animation",link:"#playing-an-animation",children:[]},{level:2,title:"Checking motion in preview",slug:"checking-motion-in-preview",link:"#checking-motion-in-preview",children:[]},{level:2,title:"Version differences",slug:"version-differences",link:"#version-differences",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/animation.html",pathLocale:"/",extraFields:["Animation",`anyui-LIVE lets you animate widget properties over time and start those animations from widget events. This guide explains how to build an animation, how to play it, and what depends on the project's LVGL version.
Overview
An animation is a named asset that belongs to the whole project, so the same animation can be played from any screen and from as many events as you need.



Concept
What it holds
Where you edit it




Animation
A named timeline, plus playback options such as repeat, delay and direction.
Animation tab of the bottom panel


Track
One property of one widget, for example the opacity of a panel.
Animation tab of the bottom panel


Step
One value change on a track: when it begins, how long it runs, which values it moves between, and how it eases.
Animation tab of the bottom panel


Inline animation
A single property, authored directly on the event action that plays it.
Event tab of the inspector


Screen transition
The animation used when the project changes screen.
Event tab of the inspector



Creating an animation

Open the Animation tab of the bottom panel, and select the widget you want to move on the canvas if you have one in mind.
Click + (New animation) at the top of the Animations list. The panel is split into three areas: the animation list on the left, the timeline in the middle, and the editing options on the right.
The new animation starts with one track already filled in - the X position of the widget you selected, moving from 0 to 100 in 300 ms. When a screen or nothing at all was selected, the first widget in the project is used instead. Under Track 1, set the Widget and the Property this track moves.
Click Add step to add a value change, and set its Start (ms), timing, From and To values, and Easing.
Set the animation-wide options under Playback.
Use Add track for another widget or property, and Add step for another movement on the same property, until the animation is complete. Each animation is listed with its size, such as 2 tracks · 800 ms, so you can see what you have without opening it.
Check the result in preview, then confirm it in the exported code with the code view.

Steps
Each step is one movement of one property:



Field
Meaning




Start (ms)
When the step begins, measured from the start of the animation.


Timing
Duration makes the step last exactly Duration (ms). Speed makes it run at Speed (units/s), and its length is worked out for you and shown as Derived duration (ms).


From / To
The value the property moves from and to. Value kind chooses how you write it: Value or Colour for a plain number or color, C code for an expression the exported code uses, or Current value for whatever the widget holds when the animation plays.


Easing
The shape of the movement: Linear, Ease In, Ease Out, Ease In Out, Overshoot, Bounce, Step, or one of the 24 CSS curves.



Things to keep in mind:

A track animates one property, so two of its steps must not start at the same moment; the panel warns when they do.
A step with Speed timing needs literal From and To values; Current value and C code only work with Duration, because the length of a speed step comes from the distance between its two bounds.
A colour property takes colour bounds and a numeric property takes numbers; the panel reports a mismatch.
C code bounds, and Current value on the few properties that have no live read, are resolved only by the exported code. Preview names the endpoint it cannot resolve instead of guessing at it.

Playback options



Option
Meaning




Display Name
The name shown in the animation list.


Code name
The name used in the exported code. Letters, digits and _ only, it cannot start with a digit, and it is at most 16 characters long.


Repeat (-1 = infinite)
How many times the animation plays. -1 plays forever.


Repeat delay (ms)
The wait between repeats.


Play backwards
Play from the end values back to the start values.


Reverse duration (ms)
How long that backwards movement takes.


Reverse delay (ms)
The wait before the backwards movement begins.


Group delay (ms)
The wait before the whole animation starts.


Apply start value early
Put the start values on the widgets as soon as playback begins, instead of waiting out the delay.



An animation can also run actions when it starts and when it finishes, under Callbacks (On start and On complete). Use them to reveal, hide or change a widget once a transition ends. The editor does not check what those two lists contain, so a problem there surfaces in the Build log rather than in the animation panel.
Playing an animation
Animations are started from a widget's events, in the inspector:

Select the widget, open the Event tab, and add an event such as Short Clicked.
Click Add Action and choose Play Animation.
Pick your animation in the Animation field. The action then plays the whole timeline.




Action
What it does




Play Animation
Starts the animation.


Stop Animation
Ends it. Name an animation to stop only that one; clear the Animation field, which then reads Every animation on the target, to stop everything the widget is running.


Pause Animation
Freezes a running animation where it is.


Resume Animation
Continues a paused animation.


Seek Animation
Jumps an animation that has already been started to a Position (ms) and shows that frame.



Play Animation can also work without an animation asset: choose None (plays one property inline) and set the target, property, start and end values, duration, delay, repeat and easing on the action itself. That is the quickest way to try a movement. Click Promote to animation to turn it into a named animation you can reuse and extend with more tracks.
Changing screens is animated the same way: in the Change Screen action, set Fade to the transition you want and give it a Duration.
Checking motion in preview
In preview the Animation tab adds playback controls for the selected animation:

Play, Pause and Stop, with a status line that reads Idle, Playing, Paused, Stopped or Completed.
Head … ms is how far the current play has reached, and Run … ms / … ms puts the span the preview engine runs the animation over next to the length you authored.
Drag the Playhead across the timeline to hold any single frame; the position settles on the nearest 10 ms.
Zoom out, Zoom in and Fit change how much of the timeline you see.

The panel is read-only while a preview is running, so stop the preview to keep editing.
Version differences
What your exported project can do depends on the project's target LVGL version:



Capability
Availability




Play backwards
Every version.


Repeat the whole animation
LVGL 9.2.2 and later. On LVGL 8.3.7 each track repeats on its own instead.


Group delay (ms)
Every version for an animation of one track and one step; LVGL 9.4.0 and later for a multi-track or multi-step animation.


Reverse duration (ms)
Every version for an animation of one track and one step; only LVGL 8.3.7 for a multi-track or multi-step animation.


Pause Animation / Resume Animation
Every version, except an animation of one track and one step on LVGL 8.3.7 and 9.2.2. On LVGL 8.3.7 a paused animation restarts from the beginning instead of continuing.


Seek Animation, and dragging the playhead
Every version, except an animation of one track and one step, which no version can step through.


Repeat count
At most 65534 on LVGL 8.3.7 and at most 4294967294 on the other versions; a larger count is truncated on the device.


The 24 CSS easing curves
LVGL 9.x only. The seven core curves are available everywhere.


Animatable properties
Nearly every property is available on every version. LVGL 8.3.7 has no margins, no per-axis scale or skew, no draw length, no layered opacity and no gradient opacity, so those need LVGL 9.x.


Transform Zoom
The one property that goes the other way: LVGL 8.3.7 has it and no 9.x version does, because LVGL 9.x splits it into scale and skew.



anyui-LIVE keeps what you have authored when you switch versions and tells you what the current version cannot express: a track on a property the version does not have is marked on the timeline, and both that property and an unsupported easing curve are reported in the Problems tab, so you see them before you export.
Preview runs the same animations as the exported project, apart from the value kinds mentioned under Steps and a few options its browser engine does not run yet - playing backwards, waiting before the whole animation, and pausing an animation of one track and one step. When one of them is in the animation you are checking, the Problems tab names the animation and what preview cannot do, and the exported code still carries it.
Related guides

Inspector - widget events and actions.
Preview - run the project and check the motion.
Dynamic LVGL version - the target version that decides what is available.
Codegen - how animations reach the exported code.

`,"anyui-LIVE"]},{title:"Codegen",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Generated output",slug:"generated-output",link:"#generated-output",children:[]},{level:2,title:"Exporting",slug:"exporting",link:"#exporting",children:[]},{level:2,title:"Configuration options",slug:"configuration-options",link:"#configuration-options",children:[]},{level:2,title:"Integration points",slug:"integration-points",link:"#integration-points",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/codegen.html",pathLocale:"/",extraFields:["Codegen",`Codegen converts the canvas design into C source code that runs on the target device. This guide covers code generation features, configuration options, and integration points.
Overview
After designing screens in the editor, anyui-LIVE generates the screen implementations and converts assets into a generated/ directory of output artifacts. The generated code is self-contained and can be integrated into final firmware.
The pipeline is described here; the assets it consumes are defined in the image guide and the font library guide.
Generated output
Codegen produces the following:



Output
Description




Screen source files
C files implementing each screen and the setup_ui() entry point, under generated/.


Asset sources
Converted images and fonts under generated/.


Image files
The picture behind each image whose source type is a file path, written at the path the source names with the drive letter dropped - S:images/logo.png becomes images/logo.png.


Header files
Declarations for screens, components, and generated variables.


Custom event files
custom/custom_event.h and custom/custom_event.c for your own event declarations and handler code.


Project files
Files at the export root, such as Makefile, lv_conf.h, and, on versions that size the window there, main.c.



Most of this output is generated automatically. As a rule, do not edit files under generated/;
regenerate them from the editor instead. The files you are meant to write in are
custom/custom_event.h, custom/custom_event.c, lv_conf.h and main.c, each of which keeps your
code through later exports - see User custom code.
When you export, anyui-LIVE first regenerates the generated sources so the output always reflects the
current design. In the desktop app, this also removes stale generated files from the project folder, so
deleted screens, fonts, and images do not keep compiling.
Exporting

Web app - Export regenerates the source bundle and downloads it as a ZIP archive named after the project, target version, and export time.
Desktop app - Export writes the files into the export folder configured for the target version; the write happens in place, with no ZIP to unpack. See Settings and Desktop.

The desktop app can also compile the exported code and run the simulator; see Simulator.
An image authored as a file path travels as the file rather than as generated C: the export places it next to the generated sources, and a file the folder already holds is left untouched and reported instead of overwritten. The lv_conf.h written beside them registers the file drive and the decoder for each picture format the design reads from a file; an existing header is corrected in place. See File-path sources.
Configuration options
Codegen behavior is controlled through project configuration:



Option
Description




Resolution
Target resolution used when generating screen layout.


Color depth
Stored with the project for runtime configuration (8, 16, or 32 bits). Every picture is read against it: the firmware decodes the formats its generation supports, and one it cannot decode is reported rather than drawn.


LVGL version
LVGL version used for generated code.


Default image source / external file prefix
How a new image source is read, and the folder file paths are written under.


Export folder
Desktop app only: where each version writes its generated sources.



See the Project Settings for where these options are configured.
Integration points
The generated code integrates with the rest of the system through well-defined entry points:

setup_ui() - call this to initialize the UI from your application.
generated/ - copy these files into your project build.

These integration points are the basis of the transplant guide, which explains moving generated code to a target device.
Related guides

Image - how image assets are converted.
Font library - how font libraries are converted.
Workspace - where projects are created and configured.
Overview - the screens that codegen compiles.
Code viewer - reading the generated source inside the editor.
Preview - the simulated code produced by codegen.
Transplant - integrate generated code into a target project.
User custom code - which files are yours to write in, and how exports keep what you put there.
Simulator - run generated code on a local machine.

`,"anyui-LIVE"]},{title:"User custom code",headers:[{level:2,title:"Where your code lives",slug:"where-your-code-lives",link:"#where-your-code-lives",children:[]},{level:2,title:"Call Function",slug:"call-function",link:"#call-function",children:[]},{level:2,title:"lv_conf.h",slug:"lv-conf-h",link:"#lv-conf-h",children:[]},{level:2,title:"main.c",slug:"main-c",link:"#main-c",children:[]},{level:2,title:"Getting the generated files back",slug:"getting-the-generated-files-back",link:"#getting-the-generated-files-back",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/custom-code.html",pathLocale:"/",extraFields:["User custom code",`Most of an exported project is generated from the design, so editing that output is a mistake you
correct by changing the design and generating again. Three places are the exception: they exist for
code you write yourself, and each has its own rule for what the next export keeps. The generated output
as a whole is described in the codegen guide.
The rules below are the desktop app's, where the folder already holds your copies; the web app hands
you a fresh ZIP every time, so folding your own code back into it is a manual merge.
Where your code lives



Place
What you write there
What the next export does




custom/custom_event.h, custom/custom_event.c
The functions a Call Function event action calls.
Adds declarations and stubs for functions the design has newly started to call, and touches nothing else.


lv_conf.h
Firmware features the project settings do not cover - drivers, decoders, fonts, logging, memory.
Corrects the few macros that carry settings the editor owns, and turns on what the design's assets ask for.


main.c
Start-up code, at whatever position in the sequence it belongs.
Corrects the display size handed to hal_init(...), and on LVGL 8 not even that.



Call Function
Call Function is an event action. Choose it on an event row in the Event tab of the
inspector and name the C function to call. The name has to be a legal C
identifier, because the generated code uses it as written, and the generated handler passes it the
event it received:
handle_custom_click(event);

You write the function yourself, in custom/custom_event.c. An export declares it in
custom/custom_event.h and writes an empty body under the declaration, wrapped in a pair of marker
comments, so the project compiles before you have typed a line:
/* anyui:preserve begin handle_custom_click */
void handle_custom_click(lv_event_t * event) {
    (void)event;
}
/* anyui:preserve end handle_custom_click */

Fill that body in and it stays filled in. The merge only ever adds what the design has gained - it does
not rewrite, reorder or delete what the file already holds - and those anyui:preserve markers are how
it tells your code from the skeleton it wrote for you, so keep them where they are. Anything else you
add to the two files, such as helper functions or extra includes, is kept the same way. The custom/
folder sits beside generated/ rather than inside it, so the pass that clears stale generated sources
cannot reach what you write here.
lv_conf.h
This header at the project root is what the firmware builds against: display and input drivers, image
decoders, fonts, log levels, memory sizes. Anything you switch on there is yours, and an export does
not replace the file - it corrects the few lines that carry values the editor owns:



Value the export owns
Applies to




Color depth
Every target version.


Display width and height
LVGL 8 only; LVGL 9 takes its size from main.c.


Native color format
9.6.0, which pairs the format with the depth.


File drive and image decoder
Only when the design uses them - see File-path sources.



Every other byte stays as your copy has it, comments included, which is also why a header saved in a
non-UTF-8 encoding comes through unchanged. Change the resolution or the color depth in the project
settings and the next export moves those values and nothing else.
main.c
The entry point starts LVGL, brings up the simulator display and loads the first screen. Start-up code
the design cannot express goes here, at the position where it has to run: before lv_init() when a
board needs its clock first, after it when something has to be registered with LVGL before the UI is
built, around the hal_init(...) call that sets up the display, or before setup_ui() for state the
screens read at start-up. The file is laid out in the simulator's usual sections - INCLUDES,
DEFINES, TYPEDEFS, STATIC PROTOTYPES, GLOBAL FUNCTIONS - and those are where your own
declarations and helpers belong.
All of it is preserved, because an export claims one value in this file:

LVGL 9 - the two numbers in the hal_init(...) call are corrected to the project's resolution.
The correction finds that call wherever it is made and whatever arguments it carries, so moving it
elsewhere in main() or giving it your own arguments does not hide it. A file with no such call, and
no lv_init() after which to place one, is reported rather than guessed at.
LVGL 8 - nothing. That version reads its size from lv_conf.h, so its entry point calls
hal_init() with no arguments and stays exactly as you left it.

An export also steps back from a copy that clearly belongs to another LVGL version - a folder whose
target version you switched, for instance. It leaves your file untouched and says so, rather than
correcting bytes this target cannot compile.
Getting the generated files back
Because lv_conf.h and main.c are corrected rather than replaced, a project can still drift: a header
edited by another tool, an entry point whose includes no longer match the simulator. In the
desktop app, Settings → Project → Code has a Build Files row: Regenerate
writes the generated files again at the project's current settings, after comparing the folder against
what it would write.

Copies that already match are left untouched.
A copy that holds your changes is kept beside the original as a timestamped .bak file before the
generated version replaces it, so you can diff the two and move your edits across.
The Makefile is rewritten as well and gets no backup; your own build additions belong in
custom/custom.mk, which every generated Makefile includes.
The next build recompiles everything, because the objects already in the folder were built against the
header that has just been replaced.

That row is the only place a backup happens. If you delete one of these files yourself, the next export
simply writes a fresh generated copy, and what you had in it is gone.
Related guides

Codegen - what the generator writes, and where it writes it.
Transplant - moving the generated code into a target project.
Image - the file-path sources that ask lv_conf.h for a file drive.
Simulator - building and running the project these files describe.
Event flow overview - reviewing the handlers that call your functions.
Settings - the export folder behind the Build Files row.

`,"anyui-LIVE"]},{title:"Dynamic Display Size Change",headers:[{level:2,title:"Dynamic display size adjustment",slug:"dynamic-display-size-adjustment",link:"#dynamic-display-size-adjustment",children:[]},{level:2,title:"Responsive layout integration",slug:"responsive-layout-integration",link:"#responsive-layout-integration",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/dynamic-display-size.html",pathLocale:"/",extraFields:["Dynamic Display Size Change",`The display size of a project is not fixed after creation. You can change it in the editor through the project configuration, and the rest of the design follows automatically.
Dynamic display size adjustment
The display size is part of the project configuration. Open the settings dialog from the toolbar and edit the Project settings:



Setting
Description




Screen width
Horizontal resolution of the target display.


Screen height
Vertical resolution of the target display.



As you edit, the Screen Preview shows the resulting resolution and aspect ratio. After you choose Save, all screens and widgets in the project update to the new display size, so you can validate the design against the new dimensions immediately, without recreating or re-importing the project.
Responsive layout integration
Changing the display size works best together with the flex layout. When a container uses a layout, its children are positioned by layout rules instead of at fixed coordinates, so the interface adapts to the new dimensions on its own.
Combined with responsive layout, the design:

Automatically adapts to changes in device dimensions.
Does not need to be redesigned when the device dimensions change. The layout adjusts to the new display size while keeping the interface usable and visually consistent.

Related guides

Settings - configure the project's screen width and height.
Layout - arrange children with flex layout so the UI adapts to size changes.
Override screen size - the display size versus the editor-only design size.
Preview - validate the design at the configured display size.
Dynamic LVGL version - version-dependent capabilities, including live display resizing.
Workspace - the display size configured when a project is created.

`,"anyui-LIVE"]},{title:"Dynamic LVGL version",headers:[{level:2,title:"Supported versions",slug:"supported-versions",link:"#supported-versions",children:[]},{level:2,title:"Selecting the target version",slug:"selecting-the-target-version",link:"#selecting-the-target-version",children:[]},{level:2,title:"Switching the version",slug:"switching-the-version",link:"#switching-the-version",children:[]},{level:2,title:"Automatic adaptation",slug:"automatic-adaptation",link:"#automatic-adaptation",children:[]},{level:2,title:"Version differences",slug:"version-differences",link:"#version-differences",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/dynamic-lvgl-version.html",pathLocale:"/",extraFields:["Dynamic LVGL version",`anyui-LIVE supports different LVGL versions, so you can design and validate your project against the exact LVGL version your firmware will use.
Supported versions
The project targets one of these exact LVGL versions:



Version
Notes




8.3.7
The LVGL 8.x series.


9.2.2
The LVGL 9.x series.


9.3.0
The LVGL 9.x series.


9.4.0
The LVGL 9.x series.


9.5.0
The LVGL 9.x series.


9.6.0
The LVGL 9.x series.



Selecting the target version
The target LVGL version is configured when creating a project in the workspace, and can be changed later in Settings. The Target Version setting is the version used for preview rendering and C code generation.
Switching the version
In the editor, the toolbar provides a runtime version selector. Switch the version at any time, and the editor reloads the design against the newly selected version. A loading indicator is shown while the switch is in progress, and errors are reported so you can retry. Preview re-runs against the newly selected version.
Automatic adaptation
anyui-LIVE adapts automatically to the selected LVGL version. The available properties, styles, and events in the editor reflect the active version, so you only see what that version supports and do not need to know which LVGL APIs exist in each version.
Version differences
Different LVGL versions expose different capabilities, and some APIs may differ between versions, but anyui-LIVE automatically handles these differences. As for differences that can't be automatically handled, anyui-LIVE will notify you with a clear message.
Related guides

Workspace - configure the target version when creating a project.
Settings - change the project's target version.
Overview - the runtime version selector in the toolbar.
Preview - run the project against the active version.
Override screen size - capabilities that differ by version.

`,"anyui-LIVE"]},{title:"Font Library",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Font library management",slug:"font-library-management",link:"#font-library-management",children:[{level:3,title:"Font library settings",slug:"font-library-settings",link:"#font-library-settings",children:[]}]},{level:2,title:"Font library conversion options",slug:"font-library-conversion-options",link:"#font-library-conversion-options",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/font-library.html",pathLocale:"/",extraFields:["Font Library",`This guide covers font library management and the font-related features available in anyui-LIVE.
Overview
anyui-LIVE distinguishes between two related concepts:



Term
Definition




Font
A font file (*.ttf, *.otf, or *.woff) that you import. It typically contains a complete character set for a language, such as English or Chinese.


Font library
A specialized library containing only the partial character set required by the design. It is converted into a C source array and embedded into the generated firmware.



Importing a font file does not by itself make text renderable: you must create a font library that selects the font file and the characters the design needs. Font files are imported in Resource management.
Related resource concepts are covered in the image guide, and the asset pipeline is described in the codegen guide.
Font library management
Manage font libraries in the Font library view:

Import the font file in the Resource view; see Resource management.
Open the Font library view by clicking the Font library button in the view bar.
Create a font library.


Font library settings



Setting
Description




Library name
The name of the font library; also part of the generated font variable name.


Font asset
The font file used by this library. Import the font file in Resource management first.


Font size
The font size used when generating the font library.


Bpp
Bits per pixel for the generated font.


Letters
Preset letters included in the font library.


Range
Character range included in the font library.


Symbols
Additional characters included in the font library.


Flags
Extra options for the font conversion. The default value is --no-compress --no-prefilter.



For most projects, the most important items are:

Library name - use a meaningful name.
Font asset - select the correct font file.
Range and/or Symbols - at least one of them must not be empty.

If you are not familiar with the other options, keep their default values.

Note
The Flags option controls LVGL font conversion:

--no-compress: do not compress the font.
--no-prefilter: do not prefilter the font.


Font library conversion options
At generation time, the font library is converted into a glyph bitmap table. Key conversion options:

Bpp (bits per pixel) - lower values (e.g., 1 or 2) reduce memory usage at the cost of anti-aliasing quality; higher values (e.g., 4) increase quality and memory use.
Range - include only the character codes your UI actually uses to keep the font table small.
Symbols - add specific glyphs (e.g., icons) that are not part of a contiguous range.

Optimizing the character set is the most effective way to reduce ROM usage for font libraries. See the codegen guide for how the emitted font code is integrated into the build.

Warning
You are responsible for ensuring that you have the necessary rights and permissions for every font you import and use.

Related guides

Resource management - import the font files used by font libraries.
Image - manage raster assets alongside font libraries.
Overview - apply typography properties on the canvas.
Preview - verify font rendering before generation.
Codegen - how font libraries become generated code.
Transplant - memory and configuration on the target.
Simulator - run the application on a local machine.

`,"anyui-LIVE"]},{title:"Global style",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Usage",slug:"usage",link:"#usage",children:[]},{level:2,title:"Attention points",slug:"attention-points",link:"#attention-points",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/global-style.html",pathLocale:"/",extraFields:["Global style",`Global styles hold the style values shared by the whole project, so a color, size, or typography change is defined once instead of being repeated on every widget. This guide explains the concept, how to configure global styles, and what to watch out for.
Overview
A project usually repeats itself: the same background color on many panels, the same text color on many labels. Without global styles, each value is typed into the inspector widget by widget, and a theme change means editing every widget one at a time.
Global styles provide the shared baseline under the per-widget properties:



Layer
Scope
Edited in




Global style
Values shared by the whole project.
The Global Styles view (see Usage).


Widget property
The override for one selected widget.
Inspector



Typical scenarios:

Keeping one consistent visual theme across all screens.
Changing a shared value once, instead of per widget.
Reducing repetitive property setup when many screens reuse the same look.

Usage

In the toolbar view bar, select Global Styles.
Set the shared style values. The editable properties follow the active LVGL runtime version, the same way the inspector resolves its property definitions; see Dynamic LVGL version.
Select widgets on the canvas and confirm the shared values are applied.
Verify the result in preview, then check the resolved values in the code view or the codegen output.

Attention points

Do not confuse the Global Styles view with the Global Align snap setting in Settings, which controls canvas alignment behavior.
A widget property overrides the shared baseline for that widget only; changing a global value does not rewrite properties that were already set explicitly on a widget.
Text styles depend on fonts: a color or size only shows up if the glyphs can be rendered, which requires a matching font library. See Font library.
Generated code reflects the resolved styles, and the generated/ output is produced automatically and must not be edited by hand; make style changes in the editor and rebuild. See Codegen.

Related guides

Inspector - per-widget property editing.
Toolbar - the view bar that opens the Global Styles view.
Canvas - widget styles on the design surface.
Font library - the font side of text styles.
Layout - arranging child widgets.
Dynamic LVGL version - the runtime version that defines available properties.
Codegen - how styles land in generated code.

`,"anyui-LIVE"]},{title:"Image",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Importing images",slug:"importing-images",link:"#importing-images",children:[]},{level:2,title:"Image source types",slug:"image-source-types",link:"#image-source-types",children:[]},{level:2,title:"Where the switch appears",slug:"where-the-switch-appears",link:"#where-the-switch-appears",children:[]},{level:2,title:"File-path sources",slug:"file-path-sources",link:"#file-path-sources",children:[]},{level:2,title:"When an image shows nothing",slug:"when-an-image-shows-nothing",link:"#when-an-image-shows-nothing",children:[]},{level:2,title:"Image components",slug:"image-components",link:"#image-components",children:[]},{level:2,title:"Optimization",slug:"optimization",link:"#optimization",children:[{level:3,title:"Format conversion",slug:"format-conversion",link:"#format-conversion",children:[]},{level:3,title:"Memory considerations",slug:"memory-considerations",link:"#memory-considerations",children:[]}]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/image.html",pathLocale:"/",extraFields:["Image",`Images are a core part of every embedded UI. This guide covers how anyui-LIVE handles, optimizes, and uses images across the design, code generation, and target runtime stages.
Overview
anyui-LIVE treats images as first-class resources. An image imported into the project is available to every screen and component, and it is automatically converted and embedded into the generated firmware at build time.
The image pipeline consists of three stages:

Import - add an image from a local file into the resources this project reads.
Reference - assign the image to a component property.
Generation - emit the converted asset into the generated code.

Refer to codegen guide to see how the generated image code is produced.
Importing images
Import images in the Resource view. PNG, JPG and BMP are accepted.

PNG keeps transparency and crisp edges, so it remains the usual choice for interface artwork.
JPG is the smallest file for a photograph or a gradient, but it holds no transparency, so the picture arrives as a solid rectangle.
BMP is uncompressed and therefore the largest of the three. A compressed BMP, or one in a bit depth the target generation cannot read - 9.x takes only 16, 24 and 32 - is refused as a file source, so keep it compiled into the project as an asset.

After import, the image becomes available in the resource picker and can be assigned to any image component property.

Warning
You are responsible for ensuring that you have the necessary rights and permissions for every image you import and use.

Image source types
A picture on a widget is one source pointer, and LVGL reads that pointer in four different ways. Every image row therefore opens with a Source Type switch: state the reading first, and the row below it edits the value in that reading.



Source Type
What the widget displays
The row below it




Image asset
A picture from the project's resource library, converted to a C array and compiled into the firmware.
An image picker over the imported pictures.


File path
A file the firmware opens at run time through a drive letter, such as S:images/logo.png.
The same picker, with the pick stored as a path under the project's file folder.


Symbol
One of LVGL's built-in symbol glyphs, drawn with the font set on the widget.
A list of the built-in glyphs.


Text
Text drawn by the image widget itself, the way a label draws it.
A text field.




Image asset is the reading that compiles the picture into the binary; the other three keep it out of the firmware. Choose a file path when the artwork should stay a file on the device, and a symbol or a text run when the widget should draw type rather than a bitmap.
Symbol and Text are drawn through the label pipeline, so the widget's text styles apply while either is selected - font, color, alignment, and letter spacing.

Where the switch appears



Image slot
Readings it offers




Image widget
All four.


Image Button
One reading for the whole widget: image asset or file path.


Anim Image
One reading for the whole frame strip: image asset or file path.


List entry icons, Meter and Scale needle images, image cells in the record and repeated list editors, and image style properties such as a background image
Image asset or file path, chosen per slot.


A slot whose type you have never touched
The project-wide Default Image Source, which a newly created image widget also starts on.



That default, and the folder file paths are composed under, are both set in the settings dialog. Duplicating or pasting a widget keeps the source type the original states.
File-path sources
A file path names a picture the device reads at run time instead of bytes compiled into the firmware. The path always starts with the drive letter the exported project registers, S:, followed by a folder and the file name:
S:images/logo.png


The folder is the project's External File Prefix, set in the settings dialog. With the prefix images, a picked picture is stored as S:images/&lt;file name&gt;; an empty prefix puts files at the drive root. The prefix is a plain folder name - no drive letter, and no slash at either end.
Picking stays inside the resource library. The file path row opens the same browser as the asset row, so every pick is a picture the project already holds - and the library holds PNG, JPG and BMP pictures. Only the stored value differs.
The preview reads it by file name. The live rendering mounts the S: drive and draws the picture once the project's resources hold a file of that name. A path on a drive the preview does not mount shows nothing on canvas and says so in Problems.
The export carries the file. Exporting writes the picture next to the generated sources, at the path without the drive letter: S:images/logo.png lands at images/logo.png in the export folder, and a web-app ZIP includes it the same way. A file already in that folder is never overwritten - the export completion lists what it left alone.
The firmware is configured for it. The exported lv_conf.h registers the file drive and the decoders these files need, and a header you already own is corrected in place rather than replaced. A first export that adds these settings needs a full build afterwards, because an incremental build has no reason to look at a header it has already compiled.
A picture the device cannot decode is not a file source. A progressive JPEG, a CMYK JPEG, or a BMP that is compressed or in a bit depth the target generation cannot read is decoded on the host when the image is an asset, but the firmware has no decoder that handles it, so the row refuses the pick and says which format to export instead.


Warning
An older desktop app build cannot write these files safely, because it would overwrite a picture already in your export folder. There the image files are withheld and the export, the build log, and the toolbar all tell you to update the app and export again.

When an image shows nothing
LVGL answers a source it cannot honour by drawing nothing, and the preview agrees with the device on that blank, so the Problems tab is where the difference surfaces. Open it from the compliance badge - each row names the widget or the path it belongs to, and says how to fix it.



Report
What to do




File path has no drive letter
Start the path with S:, the drive the exported project registers.


File path drive letter is invalid
Write the drive letter in capitals.


File path uses another drive
One project registers one file drive, so rewrite every path onto it.


Ambiguous image source
A value whose first character sits outside the printable ASCII range is read as a symbol glyph; if you meant a file, name the drive or use an asset with an extension.


Font has no glyph for the source
Assign a font library that covers the characters - this applies to a symbol and a text run alike.


Not rendered in the preview
The path names a drive the preview does not mount; use S:, or check the picture in the exported project.


The export could not ship a file
No library picture matches that path's file name; import it, or point the source at a file the project already holds. The row names the path rather than a widget, because one file can serve several widgets.



Image components
An image placed on a screen references an image this project can read, either one of its own uploads or the shared pool's: see Resource scope. The component exposes the following key properties:



Property
Description




Source Type
How LVGL reads the source: image asset, file path, symbol, or text.


Source / File Path / Symbol / Text
The value itself, edited through whichever row the selected source type shows.


X / Y
Position of the image on the screen.


Width / Height
Display size. When fixed, the source is not scaled.


Opacity
0 (fully transparent) to 255 (fully opaque).


Rotation
Rotation angle in degrees.


Blend mode
Blending mode used when compositing over the background.



Optimization
Optimization reduces ROM size and memory footprint on the target device.
Format conversion
At generation time, anyui-LIVE converts the source image into a C source array optimized for LVGL. Configure the output format in the resource settings:

C array - the image is emitted as a C source array and compiled into the binary.

Images whose source type is a file path, a symbol, or text are not converted into a C array; see Image source types.
Memory considerations
Decoded images are held in RAM while displayed. If the target device runs low on memory, increase LV_MEM_SIZE in lv_conf.h:
#define LV_MEM_SIZE    (8 * 1024U * 1024U)          /*[bytes]*/

Related guides

Resource management - import the images used by image components.
Font library - manage typography alongside image assets.
Overview - assign and edit image properties on the canvas.
Inspector - the property rows an image widget offers.
Settings - the default source type and the external file folder.
Preview - preview image rendering before generation.
Statusbar - the Problems tab that reports an image that cannot draw.
Codegen - how image assets become generated code.

`,"anyui-LIVE"]},{title:"Layout",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Mode",slug:"mode",link:"#mode",children:[]},{level:2,title:"Flex flow",slug:"flex-flow",link:"#flex-flow",children:[]},{level:2,title:"Alignment",slug:"alignment",link:"#alignment",children:[]},{level:2,title:"Gaps",slug:"gaps",link:"#gaps",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/layout.html",pathLocale:"/",extraFields:["Layout",`Layout controls how the children of a container widget are arranged. This guide covers the layout options available in anyui-LIVE and how they behave in the generated LVGL output.
Overview
Every widget can be a layout container. When a container uses a layout, its children are placed automatically according to the layout rules instead of at fixed positions. anyui-LIVE renders layout live on the canvas, so changes are visible immediately and are reflected in preview and in the generated code.
The layout settings are available in the inspector under the Layout group.
Mode
The Mode option selects the layout engine for the container:

None - children are placed manually and are not affected by layout rules.
Flex - children are arranged by a flex container.

Flex flow
Flex flow sets the direction and wrapping strategy of the flex container. It determines whether children lay out as a row, a column, or a wrapped variant:

Row / Row Reverse
Column / Column Reverse
Row Wrap / Row Wrap Reverse
Column Wrap / Column Wrap Reverse

Alignment
The flex container provides three alignment options:

Main align - distributes children along the main axis (the direction of the flex flow): Start, Center, End, Space Evenly, Space Around, or Space Between.
Cross align - aligns children along the cross axis, perpendicular to the flex flow direction.
Track align - aligns wrapped flex tracks when the flow creates multiple rows or columns.

Gaps

Row gap - sets the gap between rows of children.
Column gap - sets the gap between columns of children.

Gap values are non-negative integers, in pixels.
Related guides

Image - assign raster resources to widgets.
Font library - typography and text layout.
Overview - design screens on the canvas.
Preview - validate layout in a live simulation.
Codegen - how layout becomes generated LVGL code.
Override screen size - change the display resolution at runtime.
Dynamic Display Size Change - adapt the interface when the display size changes.

`,"anyui-LIVE"]},{title:"Override screen size",headers:[{level:2,title:"Design time",slug:"design-time",link:"#design-time",children:[]},{level:2,title:"Preview time",slug:"preview-time",link:"#preview-time",children:[]},{level:2,title:"Constraints",slug:"constraints",link:"#constraints",children:[]},{level:2,title:"Memory considerations",slug:"memory-considerations",link:"#memory-considerations",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/override-screen-size.html",pathLocale:"/",extraFields:["Override screen size",`A screen has two sizes: the display size, which matches the target device, and the design size used while you work in the editor. This guide explains how the two relate.
Example scenario used in this guide:

Display size: 800 x 480
Design size: 800 x 600
Widgets: a button placed near the top and an arc placed near the bottom

Design time
While designing, you can enlarge the screen to accommodate more widgets. The enlarged size is an editor-only override: it affects the canvas layout while you work, but it is not the size used for preview.
In this example, the 800 x 600 design size makes both widgets fully visible on the canvas at the same time.

Preview time
When you preview the project, the screen size is set to the display size from the project configuration. Preview therefore reflects the real use case and matches the target device's resolution, instead of the enlarged design canvas.
With the same layout, preview switches back to the display size of 800 x 480. The button near the top remains visible, while the arc near the bottom becomes only partially visible and you need to scroll to see it completely.

Constraints
Screen dimensions are bounded by the supported minimum and maximum resolution: 100 to 4096 pixels for both width and height.
Memory considerations
A larger screen increases the memory footprint of the rendered output. If the target device runs low on memory, increase LV_MEM_SIZE in lv_conf.h, as described in the transplant guide.
Related guides

Workspace - configure the target display size for a project.
Layout - how widgets are arranged on the design canvas.
Overview - design screens in the editor.
Transplant - memory and configuration on the target device.
Simulator - run the application on a local machine.
Dynamic Display Size Change - change the display size and let responsive layout adapt the UI.

`,"anyui-LIVE"]},{title:"Simulator",headers:[{level:2,title:"Setup build environment",slug:"setup-build-environment",link:"#setup-build-environment",children:[{level:3,title:"Windows",slug:"windows",link:"#windows",children:[]},{level:3,title:"macOS",slug:"macos",link:"#macos",children:[]},{level:3,title:"Linux",slug:"linux",link:"#linux",children:[]}]},{level:2,title:"Get a simulator project template",slug:"get-a-simulator-project-template",link:"#get-a-simulator-project-template",children:[{level:3,title:"Desktop app",slug:"desktop-app",link:"#desktop-app",children:[]},{level:3,title:"Manual download",slug:"manual-download",link:"#manual-download",children:[]}]},{level:2,title:"Add the generated code",slug:"add-the-generated-code",link:"#add-the-generated-code",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/simulator.html",pathLocale:"/",extraFields:["Simulator",`If you want to do code level compilation and simulation, you can use the local simulator.
There are two ways to set it up: let the desktop app create and build the simulator for you, or download a template and build it manually as described below.
Setup build environment
The local simulator needs a build toolchain and the SDL2 library.
Windows


Build toolchain
We provide a toolchain that you can download from tools-for-windows. Double click launch-tools-shell.bat to open a command prompt, it'd auto configure the environment variables. In the same command prompt window, cd to go to the simulator project directory to run the simulator.


SDL2
We package the SDL2 library directly in the simulator project directory, so you don't need to install it separately.


macOS


Build toolchain
You need to install C/C++ compiler to compile the simulator code. As macOS already has clang installed, you can skip this step.


SDL2
You can install SDL2 by executing the following command:
brew install sdl2



Linux


Build toolchain
You need to install C/C++ compiler to compile the simulator code. Install them from your distribution's package manager.


SDL2
You can install SDL2 on Linux by executing the following command:


Ubuntu/Debian
sudo apt install libsdl2-dev libsdl2-image-dev libsdl2-ttf-dev



Fedora
sudo dnf install SDL2-devel SDL2_image-devel SDL2_ttf-devel



Other Linux distributions
Search your distribution's package manager to install SDL2.




Get a simulator project template
Desktop app
When you create a project in the desktop app and choose a project path, the app copies the simulator template that matches the target version into the folder. Templates are included for every supported version: 8.3.7, 9.2.2, 9.3.0, 9.4.0, 9.5.0, and 9.6.0.
Manual download
You can also download the template from Simulator Project Template. The template directories are named after the LVGL version, such as v8.3.7 and v9.2.2.
Add the generated code

With the desktop app, set the project's export folder for the target version in Settings, export, then use Build and run in the toolbar. The app writes the generated sources in place and shows the build log in the bottom panel.
Manually, download the generated code from anyui-LIVE, extract it, and copy the generated directory into the downloaded simulator template's version directory.

After that, you can run the simulator manually by executing the following command under the matching version directory:
cd v9.2.2
make &amp;&amp; make run

Use the directory name that matches your project's target version, for example v8.3.7 or v9.6.0.
`,"anyui-LIVE"]},{title:"Symbol",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Creating a symbol",slug:"creating-a-symbol",link:"#creating-a-symbol",children:[]},{level:2,title:"Editing a symbol",slug:"editing-a-symbol",link:"#editing-a-symbol",children:[]},{level:2,title:"Events",slug:"events",link:"#events",children:[]},{level:2,title:"Creating instances",slug:"creating-instances",link:"#creating-instances",children:[]},{level:2,title:"Working with an instance",slug:"working-with-an-instance",link:"#working-with-an-instance",children:[]},{level:2,title:"Saving a symbol with existing instances",slug:"saving-a-symbol-with-existing-instances",link:"#saving-a-symbol-with-existing-instances",children:[]},{level:2,title:"Deleting a symbol",slug:"deleting-a-symbol",link:"#deleting-a-symbol",children:[]},{level:2,title:"Generated code",slug:"generated-code",link:"#generated-code",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/symbol.html",pathLocale:"/",extraFields:["Symbol",`A symbol is a reusable component: you design it once in the symbol library, then place as many linked copies as you need. Editing the symbol updates every copy, while each copy can keep small tweaks of its own.
Overview



Term
Definition




Symbol
A component definition that lives in the symbol library and is edited on its own canvas.


Instance
A linked copy of a symbol, placed on a screen. Instances follow the definition.


Member target
A direct child of a placed symbol instance, addressed in event pickers as &lt;instance&gt;.&lt;child&gt;.



Symbols are useful for repeated interface elements such as headers, cards, toolbars, and buttons that appear on many screens. One design to maintain, one function in the generated code, and identical appearance everywhere.
Creating a symbol

Open the Symbols tab in the navigator, next to Hierarchy.
Click New in the symbol library header. An empty symbol opens on the canvas and the editor switches to symbol editing mode.
Add widgets to the symbol exactly as you would on a screen.
Click the check button in the symbol toolbar to save the definition.

Symbol library actions take effect immediately:

Rename - click the pencil icon on the row.
Reorder - drag a row up or down. The order is also the order symbols appear in the widget palette.
Delete - see Deleting a symbol.

Only the artwork inside the symbol needs to be saved; renaming, reordering, and deleting apply as you do them.
Editing a symbol
Selecting a symbol in the library opens its definition on the canvas and the symbol toolbar above the canvas shows Editing symbol with its name. An amber dot marks unsaved changes.



Control
Behavior




Undo / Redo
Step through changes made in this editing session.


Discard (✕)
Discard unsaved changes and close the editor; asks for confirmation.


Save (✓)
Save the definition and update its instances.



Discard and Save are enabled only while the symbol has unsaved changes.

Note
Symbol edits are not saved automatically. Switching to another symbol, or back to the Hierarchy tab, prompts Discard unsaved changes? when the current definition has unsaved edits. Confirm to return to the last saved version. Library operations (renaming, reordering, deleting) are saved to the project immediately; discarding only affects the current symbol's unsaved edits and does not undo those operations.

An unsaved symbol draft also blocks export: finish with Save or discard with ✕ before building or exporting the project.
Events
The current Symbol implementation separates reusable artwork from interaction ownership:

A Symbol definition stores the reusable widget tree.
Event handlers can only be authored on a placed instance, not inside the Symbol draft.
Event pickers can address the instance root, and also the instance's direct children.

When an event picker reaches into a placed Symbol, it shows the child as &lt;instance&gt;.&lt;child&gt;, such as card_1.title. This is a member target: it names one direct child of that placed instance without exposing the clone id directly.
Use this model when a screen-level widget needs to change part of a placed Symbol, or when you need to bind an event source to one of the instance's direct children.

Note
Only direct children are addressable this way. A deeper grandchild does not get its own &lt;instance&gt;.&lt;child&gt;.&lt;grandchild&gt; path, and Symbols cannot be nested.

Creating instances
Expand the widget bar, and the Symbols group in the widget bar lists every symbol you can place:

Click a tile to add an instance to the active screen or a container on it.
Drag a tile onto the canvas to decide the position yourself.

Every placed copy is linked. To place the same symbol many times, repeat either action.

Note
The palette is read-only in preview mode. Symbols cannot be nested, so you cannot place a Symbol inside another Symbol.

Working with an instance
An instance behaves as a single object on the canvas: its internal widgets are locked, clicking any part of it selects the instance, and the hierarchy shows it as a leaf. To change its content, edit the symbol.
What you can change per instance:



Setting
Behavior




Position
Always set by the instance; where you place it is never taken from the definition.


Display name
Local to the instance and free to edit.


Identifier
Local to the instance; used as the generated C variable name.


Other rows
Shown by Edit Instance in the inspector, see below.



The inspector starts collapsed for an instance and shows only the rows that are clearly local. Above them sit:

Edit Symbol - opens the definition's editor.
More actions (…) - contains Edit Instance, which reveals the rest of the widget rows.

Editing a row to a different value makes that value local to the instance. Local values are sticky: they keep their value the next time the symbol is saved.
Once an instance has local values, the menu offers Reset, which restates the symbol's design over everything this instance changed. Its position, name, identifier, children, and link stay as they are.
Saving a symbol with existing instances
Saving a definition updates every instance:

Values you never touched on an instance follow the new design.
Values you changed on an instance keep your value.
A property you removed on an instance stays removed; a later definition edit does not bring it back.
Event handlers bound on the instance root or its direct children stay with that instance.
Member targets keep working through a normal definition save, because they resolve by the definition child they name instead of by a clone id.
If you remove a direct child that an existing member target used, that target becomes unavailable and needs to be repointed.
Renaming a direct child updates how it is displayed in pickers; the stored reference itself does not need to be rewritten by hand.

Use Reset on an instance when you want it to follow the symbol again.
Deleting a symbol
Deleting a symbol removes its library entry only. While the symbol is still used by instances, the editor refuses with Symbol is still in use, which names the number of widgets involved. Delete those instances first, then delete the symbol.
Generated code
Each symbol becomes one reusable function in the generated output, and instances reuse it rather than duplicating the design:

A definition is emitted as create_symbol_&lt;identifier&gt;(lv_obj_t * parent) in generated/symbols.c and generated/symbols.h.
An untouched instance emits one call plus its position.
An instance with local values emits the call, its position, and only the differences it states.
The children inside an instance are not emitted separately.

When an event targets a direct child of a placed Symbol, generated code keeps that reference tied to the instance rather than emitting a raw clone id. This is why the event picker uses &lt;instance&gt;.&lt;child&gt; names and why those references survive a normal Symbol save.
Prefixing one symbol with create_symbol_ makes it easy to find the code behind each instance; see the codegen guide for the generated file layout.
Related guides

Layout - arrange the widgets inside a symbol.
Image - assign image resources to widgets inside a symbol.
Font library - typography for symbol content.
Codegen - how symbols become generated functions.
Inspector - edit Symbol instances, local overrides, and event rows.
Overview - design screens on the canvas.
Navigator - screens, hierarchy, and the Symbols tab.
Event Flow Overview - inspect event relationships around a Symbol instance.
Preview - verify a symbol's appearance and behavior.

`,"anyui-LIVE"]},{title:"Translation",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Usage",slug:"usage",link:"#usage",children:[]},{level:2,title:"Attention points",slug:"attention-points",link:"#attention-points",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/translation.html",pathLocale:"/",extraFields:["Translation",`Translation keeps the text of one design in multiple languages, so a project can serve different regions without duplicating screens. This guide explains the concept, how to set up translations, and what to watch out for.
Overview
Interface text differs by region: the same label reads differently in Chinese and English. Without translation support, every language needs its own copy of every screen, which is expensive to design and to maintain.
Translation separates the text content from the language currently displayed:



Concept
Meaning




Language
One target display language of the interface text.


Text entry
One piece of interface text, defined per language.



Typical scenarios:

One project serving multiple sales regions or device locales.
Reviewing how every screen reads in a given language from inside the editor.
Keeping translations next to the design, instead of in a separate file that drifts from it.

Usage

Open the translation configuration.
Add the target languages the project needs to support.
Fill in the text of each language for the labels used on your screens.
Switch the active language and check every screen in preview; preview runs the same generated code as the target device.
Build a font library covering the characters of each target language, and confirm the final result in the code view or the codegen output.

Attention points

The editor's own interface language is a separate setting (Language under General in Settings) and does not change project text.
Every language needs glyph coverage: a font file usually carries the full character set of a language, but you still have to build a font library selecting the characters, ranges, and symbols actually used - importing a font file alone does not make text renderable. See Font library.
Translated text is usually longer or wider than the source text and can overflow fixed-size widgets; review every screen in every language, adjusting with flex layout where needed.
When the active language has no text for an entry, the value falls back to another language rather than rendering empty.

Related guides

Font library - rendering the characters of each language.
Layout - adapting screens to different text lengths.
Preview - verifying each language with live rendering.
Codegen - how text lands in generated code.
Dynamic LVGL version - runtime (and language) version switching.

`,"anyui-LIVE"]},{title:"Transplant",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Transplant process",slug:"transplant-process",link:"#transplant-process",children:[{level:3,title:"UI code",slug:"ui-code",link:"#ui-code",children:[]},{level:3,title:"lv_conf.h",slug:"lv-conf-h",link:"#lv-conf-h",children:[]}]},{level:2,title:"Integration with external systems",slug:"integration-with-external-systems",link:"#integration-with-external-systems",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/Subject/transplant.html",pathLocale:"/",extraFields:["Transplant",`Transplant moves the generated anyui-LIVE output onto a target device or integrates it into an existing project. This guide covers migration, transplantation, and integration with other systems.
Overview
anyui-LIVE focuses on UI design, and the generated UI code is designed to stay independent of specific hardware and development tools (such as Keil). The generated code can be moved to any target that satisfies the LVGL requirements.
The output being transplanted is described in the codegen guide, and the code it depends on is described in the image guide and the font library guide.
Transplant process
UI code
All UI code is generated in the generated/ directory, including screen implementations and converted assets (images and fonts); the export root also carries project files such as Makefile and lv_conf.h. To transplant:

Copy the generated code into your project.
Invoke setup_ui() to initialize the UI.
Compile the project for the target toolchain.

This code is automatically generated and should not be manually modified.
lv_conf.h
Maintain a device-specific copy of lv_conf.h with at least the following configurations:

The following three items are mandatory and important:

LV_HOR_RES_MAX and LV_VER_RES_MAX - Display resolution
LV_COLOR_DEPTH - Color depth
LV_MEM_SIZE - Memory size in bytes


Configure resolution

Configure resolution for LVGL v8.x in lv_conf.h

#define LV_HOR_RES_MAX (?) // Horizontal resolution
#define LV_VER_RES_MAX (?) // Vertical resolution


Configure resolution for LVGL v9.x in hal_init(w, h)

hal_init(720, 480); // configure display size to 720 x 480

Configure color depth and memory size in lv_conf.h
/** Required configurations */
#define LV_COLOR_DEPTH 32

/* Size of the memory available for lv_mem_alloc() in bytes */
#define LV_MEM_SIZE (32 * 1024) // Memory size 32KB, adjust as needed

Optional configurations as needed in lv_conf.h
#define LV_USE_BTN 1 // Enable button
#define LV_USE_IMG 1 // Enable image
#define LV_USE_LABEL 1 // Enable label
// Additional components as required

/** Optional configurations as needed */
#define LV_FONT_MONTSERRAT_8 1 // Enable Montserrat 8px font; 0: disable
// Other MONTSERRAT font sizes ...
#define LV_FONT_MONTSERRAT_48 1 // Enable Montserrat 48px font; 0: disable

Integration with external systems
The generated code can be integrated with an existing embedded project:

Application entry - call setup_ui() after LVGL is initialized (lv_init() and hal_init()).

Related guides

Font library - font assets included in the transplant.
Workspace - where projects and export folders are configured.
Overview - the screens that are transplanted.
Codegen - the generated output and entry points.

`,"anyui-LIVE"]},{title:"Code Viewer",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Usage",slug:"usage",link:"#usage",children:[]},{level:2,title:"Attention points",slug:"attention-points",link:"#attention-points",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/CodeViewer.html",pathLocale:"/",extraFields:["Code Viewer",`The code view shows the LVGL source code generated from the current project, so you can read the exact implementation before integrating it. This guide explains the concept, how to use the view, and what to watch out for.
Overview
anyui-LIVE converts the design into C source code; see Codegen. The code view is the in-editor window onto that output: you inspect screen sources, asset sources, project files, and headers without leaving the editor or downloading the project.
It is meant for:

Reviewing what the design compiles down to before committing it to firmware.
Finding the declaration of a screen, widget, or generated variable when wiring application logic.
Confirming that resource conversion produced the expected assets.

The generated output itself - file layout, configuration options, and the setup_ui() integration point - is defined in Codegen.
Usage

In the view bar of the toolbar, select Code. Selecting it triggers a build of the LVGL source code first, so the view appears after the build completes.
Browse the file tree. It mirrors the export: the generated/ directory (screen sources, asset sources, and headers) together with the project files at the export root, such as Makefile, lv_conf.h, and, on versions that size the window there, main.c.
Use the tree's search box to filter files by path, then select a file to read its source.
Use Export in the document bar when you need the whole bundle: it regenerates the source bundle and exports it. The web app downloads a ZIP archive; the desktop app writes the files into the project's export folder.
Copy the generated files into your project build and call setup_ui() - see Transplant.

Attention points

Opening the view always builds first; expect a delay on large projects, and wait for the build instead of switching views repeatedly.
The view mirrors generated output, which is produced automatically and must not be edited by hand: change the design and rebuild instead. See Codegen.
The code depends on the active LVGL runtime version; switching the Runtime version changes the generated code. See Dynamic LVGL version.
Output follows project configuration (resolution, color depth); after changing it in Settings, open the view again to see the regenerated code.
Preview runs the same generated code, so anything you notice in the code view is also what the device will run.

Related guides

Toolbar - the view bar and the export command.
Codegen - what is generated and where.
Preview - running the same generated code live.
Transplant - integrating generated code into a target project.
Simulator - running generated code on a local machine.
Resource - the assets converted into the generated sources.
Desktop - exporting generated code into a local project folder.

`,"anyui-LIVE"]},{title:"Display Layers",headers:[{level:2,title:"What display layers are",slug:"what-display-layers-are",link:"#what-display-layers-are",children:[]},{level:2,title:"What each layer is for",slug:"what-each-layer-is-for",link:"#what-each-layer-is-for",children:[{level:3,title:"Screen layer",slug:"screen-layer",link:"#screen-layer",children:[]},{level:3,title:"Top layer",slug:"top-layer",link:"#top-layer",children:[]},{level:3,title:"System layer",slug:"system-layer",link:"#system-layer",children:[]},{level:3,title:"Bottom layer",slug:"bottom-layer",link:"#bottom-layer",children:[]}]},{level:2,title:"When to use one, and when not",slug:"when-to-use-one-and-when-not",link:"#when-to-use-one-and-when-not",children:[]},{level:2,title:"Authoring a layer in the editor",slug:"authoring-a-layer-in-the-editor",link:"#authoring-a-layer-in-the-editor",children:[{level:3,title:"1. Create the layer's screen from the Navigator",slug:"_1-create-the-layer-s-screen-from-the-navigator",link:"#_1-create-the-layer-s-screen-from-the-navigator",children:[]},{level:3,title:"2. Edit it like any other screen",slug:"_2-edit-it-like-any-other-screen",link:"#_2-edit-it-like-any-other-screen",children:[]},{level:3,title:"3. Keep one screen per layer",slug:"_3-keep-one-screen-per-layer",link:"#_3-keep-one-screen-per-layer",children:[]},{level:3,title:"4. Check the stacking in preview",slug:"_4-check-the-stacking-in-preview",link:"#_4-check-the-stacking-in-preview",children:[]}]},{level:2,title:"Tips",slug:"tips",link:"#tips",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/DisplayLayers.html",pathLocale:"/",extraFields:["Display Layers",`Display layers hold the UI that does not belong to one page but still has to stay visible: a global background, a permanent status bar, a shared mask, a floating hint.
What display layers are
A normal page lives on the active screen, so it leaves when the project switches pages. A display layer belongs to the display itself, so its content keeps drawing while pages change underneath it.
In the editor a layer is authored as a screen of its own: that screen's root is attached to the layer instead of being loaded as a page, so you place widgets, lay them out and style them exactly as you would on a normal screen.
The display stacks four planes, and the Navigator lists them in this top-down order:



Layer
Position
Best for




System layer
Highest
UI that must stay above everything else


Top layer
Above the page
Persistent bars, floating buttons, masks


Screen layer
The page itself
The current page's own content


Bottom layer
Below the page
Global backgrounds and decorative backdrops



This matches how LVGL describes them in Screen Layers and Layers: the top and system layers are transparent and do not receive clicks by default, and the bottom layer sits under the active screen, transparent but still clickable.
What each layer is for
Screen layer
The Screen layer is where your normal pages live. It carries the content of whichever page is currently loaded, and it changes when the project navigates.
Put here:

the layout of a single page
its buttons, lists, forms, and charts
titles, labels, and images that belong to that page only
anything that should enter and leave with the page

If a piece of content is used on one page and does not need to persist, it belongs on the Screen layer.
Top layer
The top layer is drawn above the active screen and is visible on every page, which makes it the natural home for shared UI that is still part of your product rather than the system.
Put here:

a top navigation bar, title bar, or tab bar
a global floating button
a popup host or a mask that covers the page
a banner or status strip that several pages share

The layer's own root does not take clicks, so touches fall through the empty area onto the page below, while the widgets you place on the layer still receive them. That is what lets one layer carry a mask or a popup host.
Note:

The layer root is not scrollable, so do not put content there that needs scrolling to read.
It is transparent by default, so it never hides the page on its own.
If you give it a background colour, set its opacity too - the layer stays see-through otherwise.

System layer
The system layer is drawn above the top layer and has the highest priority. The example LVGL gives for it is the mouse cursor, because that has to stay over everything at all times.
Put here:

a cursor or touch indicator
system-level notices
an urgent overlay that must cover all of your own UI
debug overlays such as performance readouts

When content merely needs to stay fixed, use the top layer. Reach for the system layer only when it must stay above everything.
Note:

Like the top layer, its root is not scrollable and does not take clicks.
It is transparent by default, but anything you place on it covers all of your page UI.
Keep ordinary product content off it.

Bottom layer
The bottom layer sits under the active screen and is available on LVGL 9.x targets only. As LVGL points out, it only shows through where the active screen's background is not fully opaque.
Put here:

a global background image
a fixed decorative plate
anything meant to show through semi-transparent pages
a shared texture or ambience layer

Note:

If the current page paints a fully opaque background, its content is simply not visible - plan for that.
It is not scrollable, but it does receive clicks.
On an 8.x target the New layer menu does not offer it. A document that still places a screen on the bottom layer is reported as Unsupported display layer: preview shows that screen as a normal page, and the export refuses to build it.
Use it for backgrounds, not for foreground controls that have to stay visible.

When to use one, and when not
A display layer is the right tool when:

content has to survive a page switch
several pages share the same overlay
something must stay fixed above or below your normal pages

It is the wrong tool when:

the content belongs to a single page
it should enter and leave together with the page
you only need front-to-back ordering inside one page

A simple rule: if it should follow the page, use a normal screen; if it should stay on the display, use a display layer.
Authoring a layer in the editor
1. Create the layer's screen from the Navigator
The Navigator's screen list sits under a Display layer heading, and the rows under it name the plane you are looking at: System layer, Top layer, Screen layer, Bottom layer. Screen layer is always there; a layer row appears only once a screen lives on that layer.
Open the New layer menu next to the heading and pick the layer you want. The editor creates that layer's screen and puts the canvas on it; the list itself stays on the screens you came from until you pick the new layer's row. Only layers that are still free and that your project's target LVGL version provides are offered, which is why Bottom layer is missing on an 8.x target. Once a layer has its screen, the menu stops offering it.
The screen takes a name after its layer - top_layer_screen, sys_layer_screen, bottom_layer_screen - so you find it by the same name in the tree and in the exported sources, such as setup_top_layer_screen.c.
2. Edit it like any other screen
The canvas shows the layer's own content, marked with a pill such as Editing the Top layer. By default you see that layer's screen on its own rather than stacked over a page; the synthesize toggle at the start of the Display layer heading switches this. Turn it on to composite every layer on the canvas the way the device draws it, and off again to isolate the layer you are editing. Preview always shows the composited result, so the stacking itself is something you confirm there.
Editing works as usual: drop widgets from the widget bar, position them, style them. The layer itself is already sized to the display and stripped of padding, border, rounding and scrolling, so you only add content. If you paint a background on it, give that background an opacity as well.
A layer screen is always exported as a global screen, so the inspector shows no Scope row for it - other pages reference its widgets, and that needs the wider linkage.
3. Keep one screen per layer
Each layer hosts a single persistent root, so it maps to one screen:

The editor cannot place a second screen on a layer. If a project still carries two - from a hand-written document, for instance - the Problems tab reports Display layer already in use. Both are still built and drawn one over the other in screen list order, which is rarely what you meant, so move that content or delete the extra screen.
Pick the layer when you create the screen. Nothing turns a layer screen back into a normal page afterwards, so giving up a layer means deleting its screen with Delete layer.
Leave at least one normal screen in the project. The exported setup_ui() loads the first screen that has no layer, so a project whose every screen is a layer has no page to open on, which the Problems tab reports.
Only screens can sit on a layer. A Symbol is a reusable widget definition, not a page, and has no layer of its own.
The order of the screen list matters: the first screen claiming a layer is the one that owns it, and screens are set up in that order.

4. Check the stacking in preview
Layer content stays put while you move between pages. Preview is where you confirm it actually behaves as intended:

does this content really need to persist across pages
is anything clickable on the page falling under a layer you made interactive
does a top-most hint cover content that should be readable
does the bottom layer's background actually show through your pages
does the shared bar still look right on every page it now spans

Tips

Use layers sparingly. They are made for shared UI, not for holding a large amount of page content.
Prefer the top layer over the system layer. Reserve the system layer for the few things that truly must stay on top.
One responsibility per layer. A background on the bottom layer and shared floating UI on the top layer stays legible; both on one layer does not.
Decide the layer before you design the content. Authoring a bar as a normal page and only later moving it means the structure, the layer expectations and the event targets all have to be revisited.
Keep event handlers on a layer pointed at the layer. A handler that reaches into a widget of one particular page is reported, because the layer outlives the page it reaches into. Switching pages is fine.

Related guides

Overview - the editor interface as a whole.
Navigator - creating and switching screens.
Inspector - editing screen properties.
Canvas - editing layer content on the canvas.
Preview - checking the final stacking behavior.
Dynamic LVGL version - the target version that decides which layers exist.

`,"anyui-LIVE"]},{title:"Event Flow Overview",headers:[{level:2,title:"Canvas overlay",slug:"canvas-overlay",link:"#canvas-overlay",children:[]},{level:2,title:"Jump to the owning handler",slug:"jump-to-the-owning-handler",link:"#jump-to-the-owning-handler",children:[]},{level:2,title:"Events tab",slug:"events-tab",link:"#events-tab",children:[]},{level:2,title:"Flows view",slug:"flows-view",link:"#flows-view",children:[]},{level:2,title:"What the overview is good for",slug:"what-the-overview-is-good-for",link:"#what-the-overview-is-good-for",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/EventFlowOverview.html",pathLocale:"/",extraFields:["Event Flow Overview",`The event flow overview helps you inspect a screen's interaction handlers without opening each widget one by one. It combines a canvas overlay with an audit view in the bottom panel so you can answer three questions quickly:

Which widgets trigger events on this screen
What each handler targets
Which handlers are incomplete, broken, or leave the current screen

The overview is read-only. Use it to inspect and navigate; edit the actual handler in the inspector's Event tab.
Canvas overlay
On the canvas, event flow appears as an overlay layer:

Turn it on from the canvas toolbar with the flow icon.
Use Ctrl/Cmd+Shift+E to toggle it from the keyboard.
Arrows connect a source widget to the widget or screen it affects.
Badges mark handlers that do not produce a normal arrow, such as self-target handlers or screen lifecycle handlers.
Error and warning colors match the document's compliance diagnostics, so broken targets stay visible in the overview.

The overlay is decluttered automatically as you zoom. At low zoom it keeps only the essential paths; at higher zoom it reveals labels for the links you are looking at.
Jump to the owning handler
Every arrow, badge, and overview item can jump back to the handler that owns it:

Click the event-flow item on the canvas or in the panel.
The editor selects the source widget.
The inspector switches to the Event tab.
The owning event row is revealed and highlighted.

This makes the overview a navigation surface rather than a second editor.
Events tab
When this build enables the event overview tab, the bottom panel adds Events next to other audit tabs such as Problems.
The List view shows one row per event action on the active screen, including handlers the canvas cannot draw as normal arrows:

actions with no target, such as call_function or delay
empty or missing targets
screen-level lifecycle handlers
cross-screen actions such as change_screen

You can filter the list by severity to review errors and warnings first.
Pointing at a row links the two surfaces: the row is highlighted in the list, and its handler is brought forward on the canvas while every other path fades back.

Flows view
Inside the Events tab, switch from List to Flows to see cross-screen navigation as a screen map:

each screen becomes a card
each change_screen relation becomes an arrow
card counts show outbound and inbound screen links
clicking a card opens that screen
clicking a flow arrow jumps to the owning handler

Use this view when the question is about screen-to-screen transitions rather than widget-to-widget behavior.
What the overview is good for

Audit a screen after agent-generated edits
Find broken or dangling event targets before export
Understand which widget starts a behavior chain
Trace where a change_screen action leads
Review all handlers on the current screen without hunting through the hierarchy

Related guides

Canvas - where the overlay is drawn
Inspector - where the handler is edited
Statusbar - where the bottom panel lives
Overview - the editor interface as a whole

`,"anyui-LIVE"]},{title:"History",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Usage",slug:"usage",link:"#usage",children:[]},{level:2,title:"Attention points",slug:"attention-points",link:"#attention-points",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/HistoryPanel.html",pathLocale:"/",extraFields:["History",`The history tab lists the edit history of the current document, so you can review past changes and return to an earlier state. This guide explains the concept, how to use it, and what to watch out for.
Overview
Design work is iterative: widgets move, styles change, and screens get restructured. The document bar already offers Undo / Redo to step backward and forward through the edit history; the history tab exposes that same history as a list, so you can see what each step changed instead of undoing repeatedly without knowing why.
The history is one of the three tabs of the inspector, alongside Inspector (widget properties) and Event (interaction handlers).
Use it to:

Review what changed and in which order, including changes made through the agent.
Locate the step you want to return to, rather than pressing undo repeatedly.
Understand the effect of a series of edits before exporting or generating code.

Edits made by the agent are ordinary document edits, so they enter the same history and are reviewed and reverted the same way. See Agent.
Usage

Select the History tab in the inspector.
Read the entries from newest to oldest to see what each step changed. The current position and the undoable/redoable operations are marked.
Select an entry to jump back to that state, or step through the history with Undo / Redo in the document bar.
Confirm the restored result on the canvas and in preview.

Attention points

Undo and redo are locked in preview mode, so the history is not navigable while previewing; return to edit mode first. See Toolbar.
Document history is not the agent Conversation history, which stores past chat sessions browsed from the agent panel's toolbar. Restoring a conversation does not restore document state, and vice versa. See Agent.
History covers document edits in the current session. Removing a project is irreversible and cannot be undone - history is not a backup. See Workspace.
Generated code is produced from the current design state; after restoring an earlier state, rebuild before trusting an open code view or an earlier export. See Codegen.

Related guides

Inspector - widget properties and the history tab.
Toolbar - undo, redo, save, and export in the document bar.
Overview - the editor interface as a whole.
Agent - agent edits and conversation history.
Canvas - seeing the restored state.
Preview - verifying the restored behavior.

`,"anyui-LIVE"]},{title:"Inspector",headers:[{level:2,title:"Single selection",slug:"single-selection",link:"#single-selection",children:[]},{level:2,title:"Variant-aware inspection",slug:"variant-aware-inspection",link:"#variant-aware-inspection",children:[]},{level:2,title:"Multi-selection",slug:"multi-selection",link:"#multi-selection",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/Inspector.html",pathLocale:"/",extraFields:["Inspector",`The inspector shows the properties of the selected widget and lets you edit them. It appears as a side panel in the editor and is split into three tabs:



Tab
Content




Inspector
The properties and styles of the selected widget.


Event
The interaction handlers configured on the selected widget. The event flow overview can jump here from the canvas or bottom panel.


History
The edit history of the document, with the current position marked.



Single selection
When a single widget is selected, the inspector renders the widget's properties, grouped by category. Settings are edited through the relevant control (text input, number, color, selector, and so on) and applied to the widget immediately.
The inspector uses a per-widget inspector component selected from a registry based on the widget type, so each widget type shows only its relevant properties.
When the selected widget is part of a Symbol workflow, the inspector adds Symbol-specific behavior:

Selecting a linked Symbol instance shows Edit Symbol to open the definition.
A pristine instance starts in a collapsed, placement-only view; Edit Instance reveals the rest of the rows.
Once the instance has local overrides, the menu offers Reset so the instance can follow the Symbol definition again.
In event rows, widget pickers can address a placed Symbol's direct children as &lt;instance&gt;.&lt;child&gt;.

See the Symbol guide for the full Symbol workflow.
Variant-aware inspection
The inspector resolves its property definitions against the active LVGL runtime version. As a result, the set of available properties reflects the widget definition for the currently selected runtime version, and switches correctly when the version changes.
Multi-selection

Same-type multi-selection - when multiple widgets of the same type are selected, the inspector shows the shared properties and applies edits to all of them at once. Shared values are marked Shared; values that differ between the widgets are marked Mixed.
Mixed multi-selection - when the selection contains different widget types (or a mixture that cannot be edited together), the inspector shows a summary and disables property editing.

Related guides

Overview - the editor interface as a whole.
Event Flow Overview - review handlers and jump back to the owning event row.
Canvas - select widgets on the canvas for inspection.
History - the edit history tab.
Symbol - edit Symbol instances and use direct-child member targets.

`,"anyui-LIVE"]},{title:"Navigator",headers:[{level:2,title:"Screen list",slug:"screen-list",link:"#screen-list",children:[]},{level:2,title:"Display layer",slug:"display-layer",link:"#display-layer",children:[]},{level:2,title:"Widget tree",slug:"widget-tree",link:"#widget-tree",children:[{level:3,title:"How a parent affects its children",slug:"how-a-parent-affects-its-children",link:"#how-a-parent-affects-its-children",children:[]}]},{level:2,title:"Symbols tab",slug:"symbols-tab",link:"#symbols-tab",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/Navigator.html",pathLocale:"/",extraFields:["Navigator",`The navigator organizes the current project. It lists the project's screens and the widgets inside the active one, and it keeps the reusable components in a Symbols tab.
Screen list
The screen list is the part headed Screens. Selecting a screen makes it the active screen shown on the canvas. The list supports:

New - add a screen. While the list shows a layer that already has its screen, this is unavailable.
Duplicate - copy the selected screen.
Move up / Move down - shift the selected screen within the list.
Delete - remove the selected screen. A project keeps at least one screen, so this is unavailable once a single screen is left.
Search - filter the list by screen name.
Reorder by dragging - drag a screen to a new position. Screens stay side by side; a screen cannot be nested inside another.

One screen is selected at a time, and the list's actions always address the screen you can see in it.
Display layer
Above the screen list sits a Display layer heading with the rows System layer, Top layer, Screen layer, and Bottom layer. These choose which set of screens the list shows:

Screen layer is always there and holds the project's normal pages.
A layer row appears as soon as one screen is authored onto that layer, and disappears when that screen is deleted.
New layer, next to the heading, creates the screen of a layer that is still free and that the project's target LVGL version provides. Delete layer removes the screen the current layer row is showing.
A synthesize toggle sits first among the heading's actions. It is off by default, so the canvas shows only the selected layer's own screen; turn it on to composite every layer on the canvas the way the device draws it. Preview always composites.
Picking a row moves the cursor with you: entering a layer selects its screen, and returning to Screen layer selects the first normal screen.

Screen list order matters for layers as well - the first screen that claims a layer owns it. See the Display Layers guide for what each layer is for and how a layer screen is exported.
Widget tree
Below the screen list, the Widgets tree lists the widgets of the active screen in their hierarchy. It supports:

Selection - click to select a widget; multi-select with Shift/Ctrl/Cmd clicks.
Add from the widget bar - drag a widget from the widget bar and drop it on a row to make it that row's child.
Reparent via drag-and-drop - drag an existing row onto a new parent to change the hierarchy. A drop the widget cannot honour is refused and the tree is left as it was.
Duplicate - duplicate the selected widgets.
Delete - remove the selected widgets.
Search - filter by name, widget type, or id.
Hover highlight - hovering a tree row highlights the matching widget on the canvas (when enabled).

Every row ends with an eye button and a lock button:

Eye hides or shows the widget. A hidden row shows the crossed-out eye in the theme color, and the Inspector reports the state instead of offering its rows.
Lock protects the widget from edits. A locked row shows the lock in the theme color, and the Inspector is covered until you unlock it.

How a parent affects its children
Visibility and lock both reach down the tree, but they behave differently:

Hiding a parent hides its whole subtree on the canvas: its children are not painted, hovered, or selected there. Only the row you hid carries the hidden mark; show it again and the subtree returns.
Locking a parent protects its whole subtree: every descendant is marked locked in the tree, identified as locked by its parent, and the editor refuses edits, moves, deletion, reparenting, and reordering under it. Only the widget that holds the lock wears the lock badge on the canvas, so a locked container marks itself rather than every child inside it.
A locked widget can still hide or show itself and unlock itself. A child that is only locked through a parent cannot unlock itself from its own row; unlock the ancestor first.
Both states are saved with the project.

Names are not edited here: use the Display Name and Identifier Name rows in the Inspector.
Symbols tab
The Symbols tab next to Hierarchy manages reusable components. It lists the project's symbols, and below the library it shows the widget tree of the selected Symbol definition. You create, rename, reorder, and delete Symbols here; selecting a Symbol opens its definition on the canvas, and unsaved drafts are marked in the library.
When a Symbol is placed on a screen, the placed copy stays in that screen's widget tree, while the reusable definition stays in the Symbols tab. See the Symbol guide for the full workflow.
All navigator actions are locked in preview mode.
Related guides

Overview - the editor interface as a whole.
Display Layers - the layers the screen list is grouped by.
Canvas - the visual canvas where screens are designed.
Inspector - renaming a widget and editing what it carries.
Symbol - create reusable components and place their instances.

`,"anyui-LIVE"]},{title:"Overview",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Interface components",slug:"interface-components",link:"#interface-components",children:[{level:3,title:"Toolbar",slug:"toolbar",link:"#toolbar",children:[]},{level:3,title:"Navigator",slug:"navigator",link:"#navigator",children:[]},{level:3,title:"Inspector",slug:"inspector",link:"#inspector",children:[]},{level:3,title:"Display Layers",slug:"display-layers",link:"#display-layers",children:[]},{level:3,title:"Event Flow Overview",slug:"event-flow-overview",link:"#event-flow-overview",children:[]},{level:3,title:"Statusbar",slug:"statusbar",link:"#statusbar",children:[]},{level:3,title:"Canvas",slug:"canvas",link:"#canvas",children:[]},{level:3,title:"Settings",slug:"settings",link:"#settings",children:[]},{level:3,title:"Preview",slug:"preview",link:"#preview",children:[]}]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/Overview.html",pathLocale:"/",extraFields:["Overview",`The editor is the visual design surface where you build the screens and widgets of a project. This guide describes the editor interface and its components.
Overview
Open a project in edit mode to enter the editor. The editor provides a live, drag-and-drop canvas for designing LVGL interfaces. Widgets are placed on the canvas, arranged with alignment guides, and customized through the inspector.
The editor interface is organized into a set of components, each with a dedicated role:



Component
Role




Toolbar
Command actions such as view switching, preview, undo/redo, save, build, export, and settings.


Navigator
Navigate and manage the project's screens, widgets, and Symbols.


Inspector
Inspect widget properties, edit events, work with Symbol instances, and review the edit history.


Display Layers
Manage persistent backgrounds, overlays, and system-level UI across pages.


Event Flow Overview
Review a screen's event handlers as canvas links, a dock list, and a flow map.


Statusbar
Display editing status, document synchronization state, and the bottom panel.


Canvas
The central area with live widget rendering and editing.


Settings
Configure the UI, theme, canvas behavior, and the project.


Preview
Run a live rendering simulation of the project.



Interface components
Toolbar
The toolbar hosts commands for the current document: switching between editor, resource, font library, global styles, and code views; toggling preview and the LVGL runtime version; home, new project, undo/redo, save, build and run, export; and opening settings. See the Toolbar guide.
Navigator
The navigator lists the project's screens and the widgets of the active one, and it keeps the Symbol library. It lets you create, duplicate, reorder, and delete screens, switch the screen list between the display layers, select and re-parent widgets, and manage reusable Symbols. See the Navigator guide.
Inspector
The inspector has three tabs: Inspector for widget properties and styles, Event for interaction handlers, and History for the document edit history. It supports single, multi, and same-type multi-selection, adapts to the active LVGL runtime version, and adds Symbol-specific actions such as Edit Symbol, Edit Instance, and Reset when you select a linked Symbol instance. See the Inspector guide.
Display Layers
Display layers are useful for UI that should stay across page switches, such as shared backgrounds, status bars, floating buttons, and system hints. In the editor they are authored as screens of their own, and you pick which layer a screen goes to when you create it from the Display layer section of the Navigator. See the Display Layers guide.
Event Flow Overview
The event flow overview brings the current screen's event relationships into one place. Use it to read paths on the canvas, audit handlers in the bottom panel, and understand where an interaction starts and where it ends. See the Event Flow Overview guide.
Statusbar
The status bar shows editing state such as the object count, selection, display resolution, save state, runtime version, and last build, together with compliance and runtime status badges that surface the corresponding bottom panel. See the Statusbar guide.
Canvas
The canvas is the central area where widgets are dropped, selected, moved, resized, and arranged. It renders widgets live so design changes are visible immediately. See the Canvas guide.
Settings
The settings dialog groups general (language, theme, canvas, auto save), project (configuration, code), and about configuration. See the Settings guide.
Preview
Clicking the preview button switches the editor to preview mode, which provides a live rendering simulation of widget behavior that matches the final implementation exactly. See the Preview guide.
Related guides

Workspace - create, manage, and open projects.
Display Layers - manage persistent backgrounds, overlays, and system-level UI.
Event Flow Overview - inspect event handlers across the canvas and bottom panel.
Image - assign image resources to widgets.
Font library - apply typography to widgets.
Global style - project-wide style values.
Layout - arrange child widgets with flex layout.
Symbol - build reusable components and target their direct children in events.
Dynamic LVGL version - switch the LVGL runtime version.
Override screen size - override the display resolution at runtime.
Codegen - generate code from editor screens.
Transplant - run editor output on a target device.
Simulator - run editor output on a local machine.

`,"anyui-LIVE"]},{title:"Resource management",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Resource scope",slug:"resource-scope",link:"#resource-scope",children:[]},{level:2,title:"Importing images",slug:"importing-images",link:"#importing-images",children:[]},{level:2,title:"Importing fonts",slug:"importing-fonts",link:"#importing-fonts",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/Resource.html",pathLocale:"/",extraFields:["Resource management",`The Resource view is where you import and manage the external assets a project uses. Resources imported here become available to every screen and component, and are converted and embedded into the generated firmware at build time.
Overview
Switch to the Resource view from the view bar.



Resource type
Description




Image
Raster assets used by image components. PNG, JPG and BMP are accepted.


Font
Font files (*.ttf, *.otf, *.woff) used to build font libraries.



See the codegen guide for how imported resources become generated code.
Resource scope
A project reads its uploads from one of two places:



Scope
What it means




This project
Only this project sees the images and fonts you upload. A new project starts here.


Shared pool
Every project set to the shared pool reads the same uploads, so artwork you reuse across several designs is imported once.



The Resource view lists exactly the scope the project is set to: what you upload here joins that scope, and the image and font pickers offer those same files to every screen. Choose the scope under Settings → Project → Configuration → Resource; see Settings.
Switching the scope copies nothing. Uploads that exist only in the scope you leave stop appearing here, and every reference to them stays broken until you upload those files again in the new scope. A project created before this setting existed reads the shared pool.
Removing a project also removes the uploads it owns. The shared pool keeps its files, and every other project keeps its own.
Importing images

Open the Resource view from the view bar.
Add a PNG, JPG or BMP image file.
The image becomes available in the resource picker and can be assigned to any image component property.


Note
PNG, JPG and BMP are accepted. An upload over 2 MB warns and one over 5 MB is refused; a picture over 4 million pixels warns and one over 16 million is refused. Very large originals take longer to import, enlarge exported artifacts, and consume more RAM after decoding on the target device. If an image exceeds a limit, resize or compress it before importing.

See the image guide for the full image pipeline.
Importing fonts

Open the Resource view from the view bar.
Add a font file: *.ttf, *.otf, or *.woff.
The font file becomes selectable when creating a font library.

A font file contains a complete character set. The characters the design actually uses are selected when you create a font library, which is converted into a C source array.

Note
Uploaded font files larger than 8 MB trigger a warning, and files larger than 12 MB are rejected. Conversion time and runtime memory use rise quickly as fonts grow, so when possible, start from a smaller source font or narrow the character set in the font library.


Warning
You are responsible for ensuring that you have the necessary rights and permissions for every resource you import and use.

Related guides

Toolbar - the view bar used to switch to the Resource view.
Settings - where the resource scope is chosen.
Image - image handling, optimization, and usage.
Font library - create a font library from an imported font file.
Codegen - how resources become generated code.

`,"anyui-LIVE"]},{title:"Settings",headers:[{level:2,title:"General",slug:"general",link:"#general",children:[{level:3,title:"Theme",slug:"theme",link:"#theme",children:[]},{level:3,title:"Canvas",slug:"canvas",link:"#canvas",children:[]},{level:3,title:"Auto Save",slug:"auto-save",link:"#auto-save",children:[]}]},{level:2,title:"Project",slug:"project",link:"#project",children:[{level:3,title:"Configuration",slug:"configuration",link:"#configuration",children:[]},{level:3,title:"Code",slug:"code",link:"#code",children:[]}]},{level:2,title:"Shortcuts",slug:"shortcuts",link:"#shortcuts",children:[]},{level:2,title:"About",slug:"about",link:"#about",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/Settings.html",pathLocale:"/",extraFields:["Settings",`The settings dialog groups the editor's configuration options. It is opened from the toolbar and is organized into general, project, and about sections.
General
General settings apply to the whole editor and take effect immediately:



Setting
Description




Language
The UI language of the editor.


Widget Display Name
Whether widget labels in the tree show the friendly display name or the identifier name.



Theme



Setting
Description




Appearance
Switches between dark and light mode.


Accent Color
The editor accent color: orange, cyan, blue, green, violet, or rose.



Canvas



Setting
Description




Enable Hover Highlight
Highlights the widget under the pointer on the canvas.


Global Align
When on, widgets snap to screen edges and midlines, the parent container, and every widget on the screen. When off, snapping is limited to the parent container and its siblings.



Auto Save
When on, the editor writes your changes into the project's saved session shortly after each edit. When off, nothing is written until you use Save in the toolbar or press Ctrl+S, and leaving the editor or closing the window warns you about unsaved changes.
Project
Project settings configure the current project and its generated code.
Configuration
The configuration panel gathers the project-wide display, version, image, and resource settings, each in its own titled section. Choose Save to apply every value in the panel at once.
Display



Setting
Description




Screen Width
The base width applied to top-level screens when you save.


Screen Height
The base height applied to top-level screens when you save.


Color Depth
The color depth used by the project: 8, 16, or 32 bits.



As you edit, the Screen Preview grouped with these rows shows the resulting resolution, aspect ratio, and color depth, and the values apply to every top-level screen when you save.
LVGL Target Version
The LVGL version used for preview rendering and code generation.
Image



Setting
Description




Default Image Source
The source type a newly created image widget starts on. Image asset compiles the picture into the project; File path stores an external path such as S:images/logo.png. A slot that states its own source type keeps it; every other image row follows this default.


External File Prefix
The folder external image paths are written under. With images, a picked picture becomes S:images/&lt;file name&gt;; empty places files at the drive root. Use a plain folder name - no drive letter, no backslash, and no slash at either end.



The example line under External File Prefix shows exactly what a pick writes, so you can check the path shape before saving. What each source type then does on the device and in the exported project is the subject of the image guide.
Resource
Resource Scope chooses where this project's uploaded images and fonts live: only this project, or a pool shared by every project. Switching the scope moves no file - the confirmation dialog says what that costs: uploads that exist only in the scope you leave stop appearing in this project, and every reference to them stays broken until you upload those files again in the new scope. The change is applied when you choose Save.
Code
Available in the desktop app:



Setting
Description




Export Folders
The local folder each LVGL version exports its generated C sources to. Folder access is approved per computer, so a project opened elsewhere asks once before exporting.


Ask before clearing generated code
Generating code first empties the project folder's generated sources, so a deleted font or image cannot keep compiling. When on, you see what will be removed and can cancel; when off, it clears silently.



Shortcuts
Lists every mouse and keyboard operation the editor answers to. The list is a reference only - bindings are fixed and cannot be edited here. See Keyboard shortcuts for the same list with its caveats.
About
The about section shows host information for diagnostics:

Desktop app version (in the desktop app).
Browser name and version.
Platform.
Build timestamp.

Use Copy info to put this information on the clipboard when reporting an issue.
Related guides

Overview - the editor interface as a whole.
Toolbar - where the settings dialog is opened from.
Keyboard shortcuts - the bindings the Shortcuts section lists.
Codegen - how project configuration affects generated code.

`,"anyui-LIVE"]},{title:"Keyboard shortcuts",headers:[{level:2,title:"Mouse",slug:"mouse",link:"#mouse",children:[]},{level:2,title:"Modifier + mouse",slug:"modifier-mouse",link:"#modifier-mouse",children:[]},{level:2,title:"Keyboard",slug:"keyboard",link:"#keyboard",children:[]},{level:2,title:"Scope and focus",slug:"scope-and-focus",link:"#scope-and-focus",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/Shortcuts.html",pathLocale:"/",extraFields:["Keyboard shortcuts",`Every pointing and keystroke operation the editor answers to, in one place. The same list is readable inside the editor under Settings &gt; Shortcuts, where each entry carries its own note.
Bindings are fixed: nothing here can be rebound yet.
Mouse



Operation
Input




Pan the canvas
Right button + drag


Select a widget
Left button click


Select the screen, or clear the selection
Left button click on empty canvas


Box-select widgets
Left button drag from empty canvas


Move widgets
Left button drag


Resize widgets
Left button drag on a resize handle



A click on empty canvas selects the screen itself. A drag from empty canvas draws a selection box, but only once the pointer has moved a few pixels — a click that misses every widget selects nothing.
Clicking a widget that is already selected keeps the whole selection, so you can drag it. Drag inside the selection box moves everything selected at once.
Widgets that size to their content, or whose geometry their parent owns, show no resize handles.
Panning is the right button's only job on the canvas, which opens no right-click menu, so a right drag always moves the view.
Modifier + mouse



Operation
Input




Zoom in and out
Ctrl/Cmd + mouse wheel


Add or remove one widget
Ctrl/Cmd + left button click


Box-select into the current selection
Ctrl/Cmd + left button drag from empty canvas


Select a range of widgets
Shift + left button click


Resize keeping proportions
Shift + left button drag on a handle



Zooming with the wheel stays anchored under the pointer.
Ctrl/Cmd click takes one widget in or out of the selection without disturbing the rest, and a Ctrl/Cmd box-select adds whatever it catches to that selection instead of replacing it. Shift click extends the selection from the widget you last clicked through to this one.
Keyboard



Operation
Shortcut




Save
Ctrl/Cmd+S


Undo
Ctrl/Cmd+Z


Redo
Ctrl/Cmd+Y or Ctrl/Cmd+Shift+Z


New screen
Ctrl/Cmd+Shift+N


Duplicate the screen
Ctrl/Cmd+Shift+D


Toggle the event-flow layer
Ctrl/Cmd+Shift+E


Delete the selection
Delete or Backspace


Zoom in
Ctrl/Cmd+= or Ctrl/Cmd++


Zoom out
Ctrl/Cmd+-


Reset zoom to 100%
Ctrl/Cmd+0


Select every widget on the screen
Ctrl/Cmd+A


Clear the selection
Esc


Select the next widget
Tab


Select the previous widget
Shift+Tab


Nudge the selection
Arrow keys, or Shift + Arrow keys



Ctrl/Cmd means Control on Windows and Linux and Command on macOS — every binding accepts either, and the two are never distinguished.
Fitting every screen in view and zooming to the selection answer to the zoom controls above the canvas, not to a key. = and + both zoom in, so keyboards that share those two characters on one key need no Shift.
Tab steps one selection forward through the screen's widgets in stacking order and wraps around at the end; Shift+Tab steps backward. Nudging moves one pixel per press, ten with Shift, and snaps to the same alignment guides as a drag.
Scope and focus

Edit mode only. Every canvas gesture and canvas key above is ignored in preview mode. Ctrl/Cmd + mouse wheel is the one exception and still zooms there.
Wheel outside the canvas. Ctrl/Cmd + mouse wheel zooms only while the pointer is over the canvas; in the rest of the editor it scrolls the panel under the pointer instead of zooming the whole page.
Canvas focus. The zoom, select-all, clear-selection, Tab, and arrow keys are handled by the canvas itself, so click in the canvas once before using them.
While you are typing. Save, Undo, and Redo keep working inside a text field. Delete, Backspace, and Ctrl/Cmd+Shift+E do nothing there, so a keystroke cannot edit the canvas underneath you.
Screens are not deleted by a key. Delete on a selected screen is refused; remove screens from the hierarchy tree.
History feedback. An empty undo stack, or one blocked by an open edit session, is reported instead of passing silently.

Related guides

Canvas - placing, selecting, and arranging widgets.
Settings - the dialog that lists these bindings.
Toolbar - the same commands as buttons.
Event Flow Overview - what Ctrl/Cmd+Shift+E shows and hides.
Overview - the editor interface as a whole.

`,"anyui-LIVE"]},{title:"Statusbar",headers:[{level:2,title:"Status information",slug:"status-information",link:"#status-information",children:[]},{level:2,title:"Compliance badge",slug:"compliance-badge",link:"#compliance-badge",children:[]},{level:2,title:"Runtime status badge",slug:"runtime-status-badge",link:"#runtime-status-badge",children:[]},{level:2,title:"Bottom panel",slug:"bottom-panel",link:"#bottom-panel",children:[]},{level:2,title:"Bottom panel tabs",slug:"bottom-panel-tabs",link:"#bottom-panel-tabs",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/Statusbar.html",pathLocale:"/",extraFields:["Statusbar",`The status bar is the footer of the editor. It displays editing status and document synchronization state, and surfaces the relevant bottom panel.
Status information
The status bar shows live editing state, including:

The number of objects in the project.
The number of selected widgets, and whether preview interactions are enabled.
The display resolution and color depth, such as 800×480 @ 16bpp.
The active LVGL runtime version.
Whether the document is saved or has unsaved changes.
The timestamp of the last build.

When the window is narrow, values that no longer fit move into the More status information popover.
Compliance badge
The compliance badge indicates the number of errors and warnings detected in the document. Clicking it opens the Problems tab in the bottom panel.
Runtime status badge
The runtime status badge shows the state of the LVGL runtime.
Bottom panel
The bottom panel is dockable: resize it by dragging its top edge, and close it when it is not needed. It provides:



Tab
Description




Problems
Compliance errors and warnings for the document, with editor and runtime filters.


Events
When enabled in this build, an audit view of screen event handlers with List and Flows views. See Event Flow Overview.


Animation
Author property timelines and the playback options that run them. See Animation.


Build
The simulator build log, with actions to retry, stop, or clear a build. Available in the desktop app.



The compliance badge surfaces the Problems tab, and the toolbar's Build and run action surfaces the Build tab.
Bottom panel tabs
The bottom panel holds whichever of these tabs this build offers:

Problems - the compliance issues found in the document, including the animation issues that name the track or step they belong to.
Events - when enabled, review screen event handlers as a list or cross-screen flow map.
Animation - build property timelines and the playback options that run them.
Build - compile the project and read the build log. Only shown when the editor runs in a shell that can compile.

Related guides

Overview - the editor interface as a whole.
Event Flow Overview - inspect handlers from the dock's Events tab.
Preview - preview mode and runtime state.
Desktop - building and running the simulator from the editor.

`,"anyui-LIVE"]},{title:"Toolbar",headers:[{level:2,title:"View bar",slug:"view-bar",link:"#view-bar",children:[]},{level:2,title:"Preview bar",slug:"preview-bar",link:"#preview-bar",children:[]},{level:2,title:"Document bar",slug:"document-bar",link:"#document-bar",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/Toolbar.html",pathLocale:"/",extraFields:["Toolbar",`The toolbar hosts the command actions for the current document. It is rendered at the top of the editor and is split into three groups: the view bar, the preview bar, and the document bar.
View bar
The view bar lets you switch the central view between the main editor views:



View
Description




Editor
The visual canvas for designing screens and widgets.


Resource
The resource view for importing and managing images and fonts.


Font library
The font library view for creating and managing font libraries.


Global Styles
The view for editing the style values shared by the whole project.


Code
The generated code view. Selecting it triggers a build of the LVGL source code before showing the code.



Preview bar
The preview bar controls preview mode and the active LVGL runtime version:

Preview toggle - switches the editor between edit mode and preview mode. Clicking the play button enters preview; clicking pause returns to edit mode.
Runtime version - selects the LVGL runtime version used by the project. The available versions are LVGL 8.3.7, 9.2.2, 9.3.0, 9.4.0, 9.5.0, and 9.6.0. The selector is disabled while a version switch is in progress.
Agent - opens the agent panel for natural-language UI building; see Agent.

Document bar
The document bar provides document-level commands:



Command
Description




Home
Returns to the workspace.


New
Creates a new project from the workspace.


Undo / Redo
Steps backward and forward through edit history. Both are locked in preview mode.


Save
Writes the current document. A dot on the button marks unsaved changes; the button stays disabled while the document is already saved.


Build and run
Available in the desktop app: compiles what changed and launches the simulator, showing the log in the bottom panel. Use the caret to run a Full rebuild instead, or press the same button again to stop a running build.


Export ZIP
Regenerates the source bundle and exports it. The web app downloads a ZIP archive; the desktop app writes the files into the project's export folder.


Documentation
Opens this documentation site.


Report bug
Opens the issue tracker to report a bug.


Settings
Opens the settings dialog.



When the window is narrow, action groups that no longer fit move into the ... More actions menu. The commands themselves and their availability are unchanged.
Related guides

Overview - the editor interface as a whole.
Preview - preview mode and the LVGL runtime version.
Settings - the settings dialog opened from the toolbar.
Resource management - importing images and fonts.
Global style - project-wide style values.
Agent - the agent panel opened from the preview bar.

`,"anyui-LIVE"]},{title:"Canvas",headers:[{level:2,title:"Creating widgets",slug:"creating-widgets",link:"#creating-widgets",children:[]},{level:2,title:"Selecting widgets",slug:"selecting-widgets",link:"#selecting-widgets",children:[]},{level:2,title:"Arranging widgets",slug:"arranging-widgets",link:"#arranging-widgets",children:[{level:3,title:"Moving",slug:"moving",link:"#moving",children:[]},{level:3,title:"Resizing",slug:"resizing",link:"#resizing",children:[]},{level:3,title:"Aligning",slug:"aligning",link:"#aligning",children:[]},{level:3,title:"Deleting",slug:"deleting",link:"#deleting",children:[]}]},{level:2,title:"Canvas controls",slug:"canvas-controls",link:"#canvas-controls",children:[]},{level:2,title:"Properties, styles, and events",slug:"properties-styles-and-events",link:"#properties-styles-and-events",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/canvas.html",pathLocale:"/",extraFields:["Canvas",`The canvas is the central area of the editor where screens and widgets are designed. Widgets are rendered live, so design changes are visible immediately.
Creating widgets
Add widgets from the widget library by dragging them onto the canvas. Common widgets include buttons, labels, images, sliders, and check boxes.

Image widgets reference the images this project can read; see the image guide.
Label widgets use typography from font libraries; see the font library guide.

Selecting widgets

Click a widget to select it and reveal its properties in the inspector.
Hold Ctrl/Cmd and click to multi-select on the canvas.
Drag a selection rectangle to select multiple widgets.
In the widget tree, hold Shift and click to select a range, or Ctrl/Cmd and click to select continuously.

Selected widgets are highlighted for clear identification.
Arranging widgets
Moving
Drag widgets across the canvas. Alignment guidelines appear automatically near edges or centers of adjacent widgets and the canvas boundaries to assist precise placement.
Resizing
Drag widget edges or corners to resize. Hold Shift while dragging a handle to resize proportionally and preserve the aspect ratio.
Aligning
With multiple widgets selected, use the alignment panel above the screen area to align and distribute them evenly.
Deleting
Select a widget and press Delete.
Canvas controls
The control strip above the canvas provides:

Zoom - use Ctrl/Cmd + mouse wheel, or the zoom controls. Click the percentage to reset to 100%; use the fit button to fit the whole screen in the viewport, and the selection button to zoom to the selected widgets.
Event flow - toggle the event-flow overlay to inspect how handlers connect widgets and screens; see Event Flow Overview.
Pixel grid - toggle the pixel grid overlay for precise placement.
Move canvas - right-click and drag to pan the canvas.

Properties, styles, and events
The inspector organizes widget customization into sections:

Properties - Common widget properties and widget-specific data such as text, image resource, and state.
Styles - visual appearance including colors, sizes, and fonts.
Events - handlers triggered by user interaction, on the inspector's Event tab.

Related guides

Overview - the editor interface as a whole.
Event Flow Overview - inspect event handlers directly on the canvas.
Image - assign image resources to widgets.
Font library - apply typography to widgets.
Layout - arrange child widgets with flex layout.
Inspector - inspect and edit widget properties.
Preview - preview editor output.
Codegen - generate code from editor screens.
Transplant - run editor output on a target device.
Simulator - run editor output on a local machine.

`,"anyui-LIVE"]},{title:"Preview",headers:[{level:2,title:"Overview",slug:"overview",link:"#overview",children:[]},{level:2,title:"Starting a preview",slug:"starting-a-preview",link:"#starting-a-preview",children:[]},{level:2,title:"What preview validates",slug:"what-preview-validates",link:"#what-preview-validates",children:[]},{level:2,title:"Runtime version",slug:"runtime-version",link:"#runtime-version",children:[]},{level:2,title:"Related guides",slug:"related-guides",link:"#related-guides",children:[]}],path:"/docs/anyui-LIVE/guide/editor/preview.html",pathLocale:"/",extraFields:["Preview",`Preview lets you run the current project in a live rendering simulation that matches the final implementation exactly.
Overview
Clicking the preview button in the toolbar switches the editor to preview mode. In preview mode, the editor provides a live rendering simulation of the screens and widget behavior, so you can validate layout, interaction, and resource rendering without generating firmware or flashing a device.
Because preview runs the same generated code as the target, the observed behavior matches the final implementation exactly.
Starting a preview

Open the screen you want to validate in the editor canvas.
Click the preview button in the toolbar to enter preview mode.
Interact with the rendered screen to verify behavior.
Click the pause button to return to edit mode.

What preview validates

Layout - widget positioning, alignment, and responsive behavior.
Rendering - images and fonts.
Interaction - event triggers and responses.
Animation - property timelines, animation actions, and screen transitions.

An image whose source type is a file path is read the way the exported project reads it: the preview mounts the S: drive and draws the picture once the project's resources hold a file of that name. A path on another drive, or a name the library does not hold, draws nothing here and says so in Problems. See File-path sources.
Runtime version
Preview uses the active LVGL runtime version selected in the toolbar (8.3.7, 9.2.2, 9.3.0, 9.4.0, 9.5.0, or 9.6.0). Switching the version re-runs the preview against the corresponding runtime.
Related guides

Overview - the editor interface as a whole.
Canvas - design the screens that preview renders.
Toolbar - the preview button and runtime version selector.
Image - preview image rendering.
Font library - preview typography rendering.
Dynamic LVGL version - the runtime version preview executes on.
Override screen size - the display resolution used by preview.
Codegen - the generated code that preview executes.
Transplant - move preview output to a target device.
Simulator - run preview output on a local machine.

`,"anyui-LIVE"]},{title:"安装",headers:[{level:2,title:"Windows 10+",slug:"windows-10",link:"#windows-10",children:[]},{level:2,title:"Mac (x86)",slug:"mac-x86",link:"#mac-x86",children:[]},{level:2,title:"Linux",slug:"linux",link:"#linux",children:[]}],path:"/zh/docs/anyui/guide/0_installation.html",pathLocale:"/zh/",extraFields:["安装",`Windows 10+
从最新版本下载可执行文件并运行它，然后按照向导指示操作。

注意
确保安装目录不包含空格和中文字符，因为这可能会导致构建和仿真过程出现问题。
例如：
✓ C:\\app\\anyui
✗ C:\\app\\anyui应用
✗ C:\\Program Files\\anyui


注意
由于权限不足，安装可能会失败。在这种情况下，请以管理员权限执行安装向导。


注意
anyui需要WebView2动态库，该动态库通常预装在Windows 10+系统上。但是，早期的Windows 10版本可能需要手动安装。
请参考WebView2动态库安装获取详细的安装说明。

Mac (x86)
通过双击镜像文件并将应用程序拖拽到Applications文件夹来安装应用程序。

注意
模拟器需要SDL2，您的系统上可能未安装。使用以下终端命令安装SDL2：
brew install sdl2


Linux
Linux版本目前正在开发中。敬请期待。

相关信息
对于需要Linux支持的企业组织，请与我们联系。

`]},{title:"代码移植",headers:[{level:2,title:"概要",slug:"概要",link:"#概要",children:[]},{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"移植过程",slug:"移植过程",link:"#移植过程",children:[{level:3,title:"UI代码",slug:"ui代码",link:"#ui代码",children:[]},{level:3,title:"SDK",slug:"sdk",link:"#sdk",children:[]},{level:3,title:"虚拟代码",slug:"虚拟代码",link:"#虚拟代码",children:[]},{level:3,title:"lv_conf.h",slug:"lv-conf-h",link:"#lv-conf-h",children:[]}]}],path:"/zh/docs/anyui/guide/100_transplant.html",pathLocale:"/zh/",extraFields:["代码移植",`概要
要将您的anyui项目移植到目标设备：

将generated代码复制到您的项目并调用setupUI()初始化UI
根据需要将SDK代码复制到您的项目
根据需要将虚拟实现替换为设备特定代码

概述
虽然anyui主要专注于UI设计，但生成的UI代码应保持独立于底层硬件和开发工具（如Keil）。
此外，anyui提供了一个SDK，可用于屏幕管理和硬件通信的扩展。
移植过程
UI代码
所有UI代码都在{root}/generated目录中生成，包括屏幕实现和转换的资产（图像、字体、Lottie）。
此代码是自动生成的，不应手动修改。
SDK
SDK实现在{root}/sdk目录中，为屏幕管理和硬件通信提供实用程序。
SDK可以扩展以满足特定需求。

注意
SDK代码可能在未来的版本中更新以提供更多功能。任何自定义修改在更新期间都需要解决冲突。

虚拟代码
虚拟实现在{root}/simulator/dummy.c中，提供必须替换为设备特定实现的占位符功能。
虚拟代码包括：

处理来自UI的通信命令的处理程序
用于外部存储的文件系统驱动实现（当使用外部图像文件作为源时）
用于时间和电池状态更新的定时器实现（仅用于演示目的；根据需要替换为实际实现或删除）

lv_conf.h
维护设备特定的lv_conf.h文件副本，至少包含以下配置：
/*
 * 必需的配置
*/
#define LV_HOR_RES_MAX (?) // 水平分辨率
#define LV_VER_RES_MAX (?) // 垂直分辨率
#define LV_COLOR_DEPTH 16
/*'lv_mem_alloc()'可用的内存大小（&gt;= 2kB），以字节为单位*/
#define LV_MEM_SIZE (?) // 内存大小（字节）

/*
 * 根据需要的可选配置
 */
#define LV_USE_LOG 1 // 启用日志

#define LV_USE_FS_STDIO 1 // 启用文件系统
#define LV_USE_PNG 1 // 启用PNG解码器
#define LV_USE_JPEG 1 // 启用JPEG解码器
#define LV_USE_BMP 1 // 启用BMP解码器
#define LV_USE_GIF 1 // 启用GIF解码器

#define LV_USE_BTN 1 // 启用按钮
#define LV_USE_IMG 1 // 启用图像
#define LV_USE_LABEL 1 // 启用标签
// 根据需要的其他组件

/*
 * 设备特定的排除
 */;
//#define USE_SIMULATOR

`]},{title:"使用外部图像文件作为源",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"配置",slug:"配置",link:"#配置",children:[{level:3,title:"启用外部图像支持",slug:"启用外部图像支持",link:"#启用外部图像支持",children:[]},{level:3,title:"文件系统驱动程序实现",slug:"文件系统驱动程序实现",link:"#文件系统驱动程序实现",children:[]}]},{level:2,title:"重要注意事项",slug:"重要注意事项",link:"#重要注意事项",children:[]}],path:"/zh/docs/anyui/guide/10_image_fs.html",pathLocale:"/zh/",extraFields:["使用外部图像文件作为源",`概述
图像可以作为变量嵌入到应用程序中。除此之外，它们还可以从外部存储中加载。这允许更大的灵活性，例如在不重新构建应用程序的情况下更新图像。
从v0.28.0开始，已实现外部图像文件支持。
配置
启用外部图像支持

导航到项目 → 项目配置...
启用使用外部图像文件
配置路径前缀
在lv_conf.h中定义解码器支持：

#define LV_USE_FS_STDIO 1 // 启用文件系统支持

#define LV_USE_PNG 1      // 启用PNG解码器
#define LV_USE_JPEG 1     // 启用JPEG解码器
#define LV_USE_BMP 1      // 启用BMP解码器

文件系统驱动程序实现
实现并注册文件系统驱动程序用于文件I/O操作。
为模拟器提供了参考实现，可以针对自定义实现进行调整：
/* LVGL的文件系统回调 */
static void *fs_open(lv_fs_drv_t *drv, const char *path, lv_fs_mode_t mode) {
  LV_UNUSED(drv);
  const char *flags = (mode == LV_FS_MODE_WR) ? &quot;wb&quot; : &quot;rb&quot;;
  return fopen(path, flags);
}

static lv_fs_res_t fs_close(lv_fs_drv_t *drv, void *file) {
  LV_UNUSED(drv);
  fclose((FILE *)file);
  return LV_FS_RES_OK;
}

static lv_fs_res_t fs_read(lv_fs_drv_t *drv, void *file, void *buf,
                           uint32_t btr, uint32_t *br) {
  LV_UNUSED(drv);
  *br = fread(buf, 1, btr, (FILE *)file);
  return (*br &gt; 0) ? LV_FS_RES_OK : LV_FS_RES_UNKNOWN;
}

static lv_fs_res_t fs_seek(lv_fs_drv_t *drv, void *file, uint32_t pos,
                           lv_fs_whence_t whence) {
  LV_UNUSED(drv);
  int origin = (whence == LV_FS_SEEK_SET)   ? SEEK_SET
               : (whence == LV_FS_SEEK_CUR) ? SEEK_CUR
                                            : SEEK_END;
  fseek((FILE *)file, pos, origin);
  return LV_FS_RES_OK;
}

static lv_fs_res_t fs_tell(lv_fs_drv_t *drv, void *file, uint32_t *pos) {
  LV_UNUSED(drv);
  *pos = ftell((FILE *)file);
  return LV_FS_RES_OK;
}

/* 注册文件系统 */
void register_fs() {
  static lv_fs_drv_t fs_drv;
  lv_fs_drv_init(&amp;fs_drv);
  fs_drv.letter = 'S'; // 驱动器字母
  fs_drv.open_cb = fs_open;
  fs_drv.close_cb = fs_close;
  fs_drv.read_cb = fs_read;
  fs_drv.seek_cb = fs_seek;
  fs_drv.tell_cb = fs_tell;
  lv_fs_drv_register(&amp;fs_drv);
}

通过在main()中调用register_fs()来注册文件系统：
int main() {
  ...
  register_fs();
  ...
}

通过在simulator文件夹中的lv_conf.h中定义USE_SIMULATOR来启用模拟：
#define USE_SIMULATOR

重要注意事项

相关信息
如果由于内存分配问题导致图像加载失败，请增加lv_conf.h中的LV_MEM_SIZE：
#  define LV_MEM_SIZE    (? * 1024U * 1024U)          /*[bytes]*/



注意

所有图像必须位于目标设备上配置的路径前缀目录中
图像组件尺寸必须与源图像尺寸匹配，因为原始图像将不进行缩放显示


`]},{title:"介绍",headers:[{level:2,title:"组件",slug:"组件",link:"#组件",children:[{level:3,title:"基础组件",slug:"基础组件",link:"#基础组件",children:[]},{level:3,title:"高阶组件",slug:"高阶组件",link:"#高阶组件",children:[]},{level:3,title:"模板组件",slug:"模板组件",link:"#模板组件",children:[]},{level:3,title:"全局组件",slug:"全局组件",link:"#全局组件",children:[]}]},{level:2,title:"属性",slug:"属性",link:"#属性",children:[]},{level:2,title:"样式",slug:"样式",link:"#样式",children:[]},{level:2,title:"动作",slug:"动作",link:"#动作",children:[]},{level:2,title:"命令",slug:"命令",link:"#命令",children:[]},{level:2,title:"事件",slug:"事件",link:"#事件",children:[]}],path:"/zh/docs/anyui/guide/1_intro.html",pathLocale:"/zh/",extraFields:["介绍",`组件
组件是使用anyui开发的应用程序的基本构建块。
要有效利用anyui的功能，理解以下组件概念对于UI设计和实现至关重要。
基础组件
基础组件是LVGL直接提供的原生UI元素。由于anyui是生成LVGL代码的图形设计工具，它继承了包括属性、样式和事件在内的核心LVGL概念。
请参考LVGL文档获取有关原生组件的综合信息。
高阶组件
高阶组件(HoCs)是anyui扩展的复合组件。基于基础组件构建，HoCs封装了预定义的行为和样式模式。这些组件提供了增强的灵活性，并在实现复杂用户界面时显著减少开发时间。
请参见高阶组件获取实现细节和使用指南。
模板组件
模板组件是用户定义的自定义组件。用户可以将现有组件修改后的属性和样式保存为可重用的模板，从而在整个项目的不同部分启用一致的UI元素。
请参考模板组件获取详细的使用说明。
全局组件
全局组件提供项目范围的组件共享功能。对全局组件属性或样式的修改会自动传播到整个项目中该组件的所有实例。
一个常见的用例是在多个应用程序视图中实现一致的状态栏。
属性
属性定义组件的初始状态，是配置组件外观的关键。属性分为通用属性和特定组件属性。例如，width、height、x、y是所有组件共有的通用属性，而arc_width是Arc组件特有的属性。
样式
样式定义组件的视觉外观，用于定制组件属性，如背景、边框、内边距等。
不同状态的组件可以有不同的样式。例如，按钮可以在正常、按下和禁用状态下有不同的样式。未设置特定状态的样式将自动继承前一个状态的样式。
动作
动作代表由用户交互触发的LVGL事件，也称为用户事件。示例包括按钮按下、滑块调整和触摸手势。
动作可以配置为动态修改组件属性，也可以用于切换到另一个屏幕、触发动画等。
你可以配置任何动作，只要LVGL支持。你可以为相同的触发条件和目标组件配置多个动作，以实现顺序执行。例如，当用户点击按钮时，你可以先移除按钮的hidden标志，然后播放一个动画来显示它。这使得事件配置非常灵活，允许你创建复杂的用户交互。
命令
命令是从上层(应用程序/UI)传输到下层(SDK/硬件)的消息。典型的命令示例包括蓝牙连接请求、WiFi配置和时间同步操作。
anyui扩展了命令用于上层和下层之间的通信。
请参考命令获取综合命令文档。
事件
事件是源自下层(SDK/硬件)指向到上层(应用程序/UI)的异步通知，也称为系统事件。常见的事件类型包括电池电量变化、传感器数据更新和网络状态通知。
anyui扩展了事件用于上层和下层之间的通信。
请参考事件获取综合事件文档。
`]},{title:"资源管理",headers:[{level:2,title:"图像管理",slug:"图像管理",link:"#图像管理",children:[]},{level:2,title:"字体管理",slug:"字体管理",link:"#字体管理",children:[]},{level:2,title:"Lottie动画管理",slug:"lottie动画管理",link:"#lottie动画管理",children:[]}],path:"/zh/docs/anyui/guide/3_resource.html",pathLocale:"/zh/",extraFields:["资源管理",`图像管理
资源管理系统支持导入和使用应用程序资产。可以通过资源界面导入图像，然后将其分配给组件属性。

导入图像后，可以通过从资源界面选择图像将其分配给组件属性，anyui将自动加载图像并在组件中显示。
在代码生成阶段，anyui将自动生成图像的相应代码。

注意
用户应确保其对所导入和使用的图像拥有合法的版权授权，并承担由此产生的所有法律责任。

字体管理
可以导入自定义字体以增强应用程序的排版呈现。导入的字体可在组件属性配置中选择。

导入字体后，您可以从组件属性配置中的字体下拉菜单中选择它，字体将应用于组件。
在代码生成阶段，anyui将自动生成字体的相应代码。

注意
用户应确保其对所导入和使用的字体拥有合法的版权授权，并承担由此产生的所有法律责任。

Lottie动画管理
anyui支持导入Lottie动画，并使用Lottie动画来创建动画效果。
导入Lottie动画后，您可以将其分配给组件属性，anyui将自动加载Lottie动画并显示在组件中。
在代码生成阶段，anyui将自动生成Lottie动画的相应代码。

注意
用户应确保其对所导入和使用的Lottie动画拥有合法的版权授权，并承担由此产生的所有法律责任。

`]},{title:"模板组件",headers:[{level:2,title:"保存模板组件",slug:"保存模板组件",link:"#保存模板组件",children:[]},{level:2,title:"修改模板组件",slug:"修改模板组件",link:"#修改模板组件",children:[]}],path:"/zh/docs/anyui/guide/4_composite.html",pathLocale:"/zh/",extraFields:["模板组件",`模板组件是用户定义的组件模板。用户可以将修改后的组件属性和样式保存为可重用的模板组件。
模板组件可以封装子组件，允许将整个容器层次结构及其子组件保存为单个模板。
保存模板组件
要创建模板组件，请选择所需组件，右键单击，然后从上下文菜单中选择&quot;保存为模板组件&quot;。

模板组件可以像标准组件一样使用。
修改模板组件
对于现有的模板组件，用户可以通过模板组件设置界面修改名称或删除模板。


注意
模板组件仅保留组件属性和样式，不包括事件处理程序和行为。

`]},{title:"隐藏和锁定",headers:[{level:2,title:"隐藏和显示组件",slug:"隐藏和显示组件",link:"#隐藏和显示组件",children:[{level:3,title:"隐藏组件交互",slug:"隐藏组件交互",link:"#隐藏组件交互",children:[]}]},{level:2,title:"锁定和解锁组件",slug:"锁定和解锁组件",link:"#锁定和解锁组件",children:[]}],path:"/zh/docs/anyui/guide/5_hide_lock.html",pathLocale:"/zh/",extraFields:["隐藏和锁定",`隐藏和显示组件
组件可见性管理在设计工作流程中有几个目的：

通过临时隐藏其他组件来专注于特定组件
保留部分完成的组件而不显示它们
在调试期间隔离有问题的组件
评估组件保留决策而不进行永久删除

隐藏功能提供了一种非破坏性的方法来临时从视图中移除组件，同时保留其属性和结构以供以后使用。
可以通过多种界面隐藏组件：

在组件树或画布上右键单击组件的上下文菜单
点击组件树中的可见性切换

可以使用相同的交互模式恢复隐藏的组件。

相关信息
从v0.21.0开始，项目保存时会保留组件可见性状态。


注意
我们致力于提供所见即所得的体验，因此隐藏的组件会被有意地排除在代码生成和构建过程之外。
然而，这种排除可能会带来一些副作用：


如果隐藏的组件仍被其他组件引用，则会导致构建过程失败。例如，若隐藏的组件被用作事件目标或其属性在代码中被访问。


此行为适用于组件和屏幕。



隐藏组件交互
隐藏的组件在设计环境中保持有限的功能：
可用操作：

在组件树中悬停条目以在画布上突出显示其位置
在组件树中选择条目以修改其属性和样式


注意
虽然隐藏的组件在组件树中仍然可选择以进行属性修改，但编辑不可见组件并不推荐，因为它可能导致意外的设计不一致。

受限操作：

画布悬停高亮显示和选择
画布上的拖拽选择
与隐藏组件的对齐操作


相关信息
隐藏的组件被排除在代码生成和构建过程之外，在输出中有效地将它们视为不存在。
对于标记为隐藏的屏幕，尽管在编辑器中没有视觉隐藏，但它们不包含在代码生成和构建过程中。

锁定和解锁组件
组件锁定可防止在处理包含众多组件的复杂界面时发生意外修改。
可以使用以下几种方法锁定组件：

点击组件树中的锁定图标
带有&quot;锁定&quot;选项的右键单击上下文菜单
系统菜单导航：编辑 → 锁定

可以使用相应的逆向操作解锁锁定的组件。

相关信息
组件锁定是仅会话状态，在项目重新加载时重置。锁定的组件在项目重新打开时将自动解锁。

`]},{title:"屏幕管理",headers:[{level:2,title:"启用屏幕管理",slug:"启用屏幕管理",link:"#启用屏幕管理",children:[]},{level:2,title:"配置主屏幕",slug:"配置主屏幕",link:"#配置主屏幕",children:[]},{level:2,title:"实现导航",slug:"实现导航",link:"#实现导航",children:[]},{level:2,title:"创建屏幕转换",slug:"创建屏幕转换",link:"#创建屏幕转换",children:[]}],path:"/zh/docs/anyui/guide/7_scr_mgmt.html",pathLocale:"/zh/",extraFields:["屏幕管理",`现代应用程序通常由多个屏幕组成，包括一个主屏幕和几个子屏幕。用户从主屏幕导航到子屏幕，然后返回主屏幕。如果没有适当的屏幕管理，将需要手动屏幕切换。
从v0.25.0开始，引入了以下功能来支持屏幕管理：

屏幕管理配置
导航栏组件
主屏幕属性

此功能默认禁用。要启用屏幕管理：
启用屏幕管理
访问项目 → 项目配置 → 屏幕管理

配置主屏幕
主屏幕作为应用程序入口点。
当屏幕被指定为主屏幕时，所有其他屏幕被视为子屏幕。

实现导航
通过展开组件栏并在高阶组件类别中找到新的导航栏组件，将其添加到子屏幕。将其拖放到主屏幕以外的屏幕上。通常，它位于屏幕状态栏下方。
导航栏的返回操作返回到上一个屏幕。

创建屏幕转换
向主屏幕添加一个按钮，并配置点击操作以加载所需的子屏幕，如前所述。
点击按钮后，子屏幕将加载并显示。点击子屏幕上的返回按钮将返回到主屏幕。
`]},{title:"通信命令和事件",headers:[{level:2,title:"通信命令",slug:"通信命令",link:"#通信命令",children:[]},{level:2,title:"通信事件",slug:"通信事件",link:"#通信事件",children:[{level:3,title:"通信事件的状态和操作",slug:"通信事件的状态和操作",link:"#通信事件的状态和操作",children:[]}]},{level:2,title:"默认可用命令和事件",slug:"默认可用命令和事件",link:"#默认可用命令和事件",children:[]}],path:"/zh/docs/anyui/guide/9_comm.html",pathLocale:"/zh/",extraFields:["通信命令和事件",`通信命令和事件提供了应用程序层与设备底层硬件层之间交互的机制。
通信命令
通信命令(Comm Commands)代表从上层传输到下层的请求。
用户输入最终转换为指导设备执行特定操作的指令。
例如，当用户点击按钮时，按钮向底层发送请求以指导设备建立WiFi连接。通信命令提供了包装和传输这些请求到底层的机制。
通信命令提供了发送请求的功能，但不包含业务逻辑实现。设备制造商负责实现业务逻辑并确定可用的命令集。
通信事件
通信事件(Comm Events)代表从下层传输到上层的通知。
当下层发生事件时，会发送通知到上层以触发UI更新。
例如，当设备建立WiFi连接时，设备会向上层发送通知以更新UI。通信事件提供了包装和传输这些通知到上层的机制。
通信事件提供了发送通知的功能，但不包含业务逻辑实现。设备制造商负责实现业务逻辑并确定可用的事件集。
通信事件的状态和操作
从UI角度来看，事件通常需要基于特定条件更新标签、图标或其他视觉元素。
对于通信事件，状态和操作配置简化了UI更新。可以根据需要配置状态和相应的操作。
例如：
要配置一个图像组件以接收蓝牙状态事件，并为连接和断开状态显示适当的图标：


右键单击图像组件并为BT状态更改添加通信事件


配置事件状态：

状态：0(BT断开)
操作：为BT断开状态设置图像
状态：1(BT连接)
操作：为BT连接状态设置图像




相关信息
适当的状态代码由您的设备提供商确定。请参考您的设备文档了解可用的状态代码。这些代码由下层业务逻辑定义。

默认可用命令和事件
虽然通信命令和事件是设备特定的，但为常见用例提供了默认实现：


时间更新


蓝牙连接/断开


WiFi连接/断开


电池电量变化

这些代表具有模拟实现的设备命令/事件，必须替换为实际的设备特定实现。



抽屉打开/关闭

这代表UI命令/事件而不是设备事件。



这些命令和事件在项目创建时可用，可直接使用或修改以适应特定的业务逻辑需求。

相关信息
通信命令和事件与设备功能紧密耦合。要获得全面的设备支持，请与您的设备提供商协调以启用内置支持。

`]},{title:"文档",headers:[{level:2,title:"设置",slug:"设置",link:"#设置",children:[]},{level:2,title:"核心概念",slug:"核心概念",link:"#核心概念",children:[]},{level:2,title:"高阶组件",slug:"高阶组件",link:"#高阶组件",children:[]},{level:2,title:"动画",slug:"动画",link:"#动画",children:[]},{level:2,title:"高级功能",slug:"高级功能",link:"#高级功能",children:[]},{level:2,title:"开发",slug:"开发",link:"#开发",children:[]},{level:2,title:"技术支持",slug:"技术支持",link:"#技术支持",children:[]},{level:2,title:"文档结构",slug:"文档结构",link:"#文档结构",children:[]}],path:"/zh/docs/anyui/guide/",pathLocale:"/zh/",extraFields:["文档",`本文档提供了使用anyui可视化开发环境开发LVGL用户界面的综合技术指导。
设置
从环境配置和项目初始化开始。

安装 - 平台特定的安装程序

核心概念
anyui设计方法的基本原理。

介绍 - 理解组件系统框架
设计 - 组件定位、排列策略和设计工具
隐藏和锁定 - 组件可见性和编辑状态管理
资源管理 - 图像、字体和多媒体的资源管理
标志和状态 - 组件标志和状态管理

高阶组件
复杂UI实现的高级组件模式。

状态按钮 - 具有多状态和视觉反馈的按钮
标签滑块 - 带集成值标签的滑块
数值滑块 - 可自定义值显示的滑块
复选框组和单选框组 - 具有互斥关系的相关复选框组
状态栏 - 应用程序状态显示组件
导航栏 - 应用程序导航组件
抽屉 - 用于附加内容的滑动面板

动画

组件动画 - 组件动画管理和应用
屏幕加载动画 - 屏幕加载动画管理和应用
GIF动画 - LVGL中的GIF图像支持和解码器功能
Lottie动画 - 基于矢量的动画实现

高级功能
复杂应用程序和多媒体集成的专门功能。

布局 - 组件定位和排列策略
模板组件 - 可重用组件模板的创建和管理
全局组件 - 跨屏幕组件共享和同步
屏幕管理 - 复杂应用程序屏幕管理
通信命令和事件 - 组件交互模式和事件处理
使用外部图像文件作为源 - 用于灵活图像管理的外部图像文件支持

开发
专业的开发流程和部署策略。

构建模式 - 构建系统配置和优化
代码移植 - 跨平台部署程序

技术支持
故障排除资源和技术援助。

常见问题 - 常见问题和解决程序


文档结构
本文档遵循从基本概念到高级实现技术的渐进式学习路径。新用户应按顺序学习各部分，而有经验的开发人员可以使用侧边栏导航直接跳转到特定主题。
`]},{title:"构建模式",headers:[{level:2,title:"完整",slug:"完整",link:"#完整",children:[]},{level:2,title:"增量",slug:"增量",link:"#增量",children:[]},{level:2,title:"最小",slug:"最小",link:"#最小",children:[]}],path:"/zh/docs/anyui/guide/build_mode.html",pathLocale:"/zh/",extraFields:["构建模式",`构建模式
该平台提供三种针对不同开发场景优化的构建模式：
完整
执行完整的项目重建。执行以下操作：

✓ 清理所有生成的文件
✓ 为屏幕生成源代码
✓ 转换资源（图像/字体/Lottie）
✓ 编译整个项目
✓ 执行项目

当顶级头文件（例如lv_conf.h）已修改时，推荐用于初始构建。
增量
执行增量项目构建。执行以下操作：

✓ 清理生成的文件
✓ 为屏幕生成源代码
✓ 转换资源（图像/字体/Lottie）
✓ 编译自动生成的源文件
✓ 执行项目

此模式适用于大多数开发工作流程，除非顶级头文件（例如lv_conf.h）已修改。
最小
执行最小项目构建。执行以下操作：

✗ 清理生成的文件
✗ 转换资源（图像/字体/Lottie）
✓ 为屏幕生成源代码
✓ 编译自动生成的源文件
✓ 执行项目

当没有资源被修改时，此模式适用，具体来说：

组件的图像引用保持不变
组件的文本内容、字体大小或字体系列保持不变
组件的Lottie引用保持不变


注意
&quot;最小&quot;模式不适用于初始项目构建。

`]},{title:"设计",headers:[{level:2,title:"创建组件",slug:"创建组件",link:"#创建组件",children:[]},{level:2,title:"选择组件",slug:"选择组件",link:"#选择组件",children:[]},{level:2,title:"多选组件",slug:"多选组件",link:"#多选组件",children:[]},{level:2,title:"移动组件",slug:"移动组件",link:"#移动组件",children:[]},{level:2,title:"调整组件大小",slug:"调整组件大小",link:"#调整组件大小",children:[{level:3,title:"比例调整大小",slug:"比例调整大小",link:"#比例调整大小",children:[]}]},{level:2,title:"复制组件",slug:"复制组件",link:"#复制组件",children:[]},{level:2,title:"删除组件",slug:"删除组件",link:"#删除组件",children:[]},{level:2,title:"对齐组件",slug:"对齐组件",link:"#对齐组件",children:[]},{level:2,title:"缩放控制",slug:"缩放控制",link:"#缩放控制",children:[]},{level:2,title:"移动画布",slug:"移动画布",link:"#移动画布",children:[]}],path:"/zh/docs/anyui/guide/design.html",pathLocale:"/zh/",extraFields:["设计",`anyui提供了直观的可视化设计环境，用于创建复杂的用户界面。该平台提供拖放功能和精确的组件布局控制，实现高效的UI开发。
创建组件
通过从组件库添加组件来初始化界面。将所需组件拖拽到画布上，开始根据设计规范进行原型设计和构建用户界面。
选择组件
点击任何组件以选择它。选择后，组件的属性、样式和事件处理程序在侧边栏中变为可访问，允许对所有设计方面进行详细定制。
多选组件
有几种方法可以选择多个组件：

按住Ctrl/Cmd键并点击每个所需组件。
按住并拖动鼠标框选多个组件。
按住Shift键并点击每个所需组件来选择一个范围的组件，或按住Ctrl/Cmd键并点击组件树中的节点来连续选择组件。

选择的组件会以橙色高亮显示，以便清楚识别。

移动组件
通过点击和拖拽组件在画布上重新定位。在移动过程中，对齐辅助线会自动出现在相邻组件和画布边界的边缘或中心附近，确保精确的组件放置。

调整组件大小
通过点击和拖拽组件的边缘或角落来调整组件尺寸。对齐辅助线有助于在整个设计过程中保持一致的尺寸和定位。
比例调整大小
通过在拖拽时按住Ctrl/Command键来保持组件的宽高比。这确保了比例缩放而不会失真。
复制组件
通过选择源组件并在拖拽到所需位置时按住Option/Alt键来高效创建多个相似组件。此功能在创建一致的UI元素（如菜单项、按钮或重复的设计模式）时特别有用。
删除组件
通过选择组件并按Delete键从设计中删除组件，或通过上下文菜单访问&quot;删除&quot;选项。
对齐组件
选择多个组件后，使用位于屏幕区域上方的对齐面板中的对齐工具。这些工具提供精确的对齐控制，确保一致的间距和定位，以获得专业的外观。

缩放控制
通过Ctrl/Cmd + 鼠标滚轮轻松放大和缩小设计画布，或使用工具栏中提供的缩放控件。
按下缩放重置按钮将画布恢复到100%缩放级别。
移动画布
通过拖拽屏幕区域以外的画布区域来移动画布。
当鼠标光标位于屏幕区域内时，默认的拖拽行为启用组件多选。但是，按住空格键会临时切换到画布移动模式，直到释放鼠标按钮。
`]},{title:"常见问题",headers:[{level:2,title:"构建和运行",slug:"构建和运行",link:"#构建和运行",children:[{level:3,title:"为什么即使空项目在Windows上也会遇到构建错误？",slug:"为什么即使空项目在windows上也会遇到构建错误",link:"#为什么即使空项目在windows上也会遇到构建错误",children:[]},{level:3,title:"为什么构建项目需要很长时间？",slug:"为什么构建项目需要很长时间",link:"#为什么构建项目需要很长时间",children:[]},{level:3,title:"为什么升级到 v0.37.0 后所有项目都消失了？",slug:"为什么升级到-v0-37-0-后所有项目都消失了",link:"#为什么升级到-v0-37-0-后所有项目都消失了",children:[]},{level:3,title:"为什么项目在 Windows 上构建和运行成功，但在升级到 v0.37.0 后失败？",slug:"为什么项目在-windows-上构建和运行成功-但在升级到-v0-37-0-后失败",link:"#为什么项目在-windows-上构建和运行成功-但在升级到-v0-37-0-后失败",children:[]},{level:3,title:"如何在项目创建后修改屏幕尺寸？",slug:"如何在项目创建后修改屏幕尺寸",link:"#如何在项目创建后修改屏幕尺寸",children:[]}]}],path:"/zh/docs/anyui/guide/faq.html",pathLocale:"/zh/",extraFields:["常见问题",`构建和运行
为什么即使空项目在Windows上也会遇到构建错误？
请确认：


您已安装了最新版本的anyui。最新版本


安装路径不包含空格( )、或非ASCII字符，中文字符是此类情况的一个常见例子。



相关信息
✓ C:\\app\\anyui
✗ C:\\app\\anyui应用
✗ C:\\Program Files\\anyui


项目路径不包含空格( )、或非ASCII字符，中文字符是此类情况的一个常见例子。


相关信息
✓ C:\\anyui_projects\\my_project
✗ C:\\anyui projects\\my_project
✗ C:\\anyui_projects\\应用123

为什么构建项目需要很长时间？

请确认您已安装了最新版本的 anyui。 最新版本
我们提供了三种构建模式：全量、增量 和 最小。请参考 构建模式 选择最适合您需求的模式。

为什么升级到 v0.37.0 后所有项目都消失了？
从 v0.37.0 开始，我们引入了全新的项目工作区管理系统，不再使用固定的目录进行项目存储。您需要手动将现有项目“导入”到新工作区中。旧项目的路径保持不变，但必须显式添加到工作区中。
至于新建的项目，它们会自动添加到工作区中。
为什么项目在 Windows 上构建和运行成功，但在升级到 v0.37.0 后失败？
自从 v0.37.0 开始，我们实施了新的工作区管理系统，并更新了构建工具链配置，其中包括一些“破坏性”变更。

如果您继续将 anyui 安装在系统盘上，现有项目应该可以像以前一样正常工作。
如果您已将安装目录更改为非系统盘，则需要执行一些手动步骤使旧项目正常工作：

创建一个新项目，然后将该新项目中的 Makefile 复制替换旧项目中的 Makefile。




注意
在执行任何操作之前，请确保备份您的项目。

如何在项目创建后修改屏幕尺寸？
从 v1.0.0 开始，您可以在项目配置中修改屏幕尺寸。
导航到 项目配置… → 屏幕，输入所需的尺寸并保存配置。
`]},{title:"标志与状态",headers:[{level:2,title:"标志（Flag）",slug:"标志-flag",link:"#标志-flag",children:[{level:3,title:"初始标志",slug:"初始标志",link:"#初始标志",children:[]},{level:3,title:"修改标志",slug:"修改标志",link:"#修改标志",children:[]}]},{level:2,title:"状态（State）",slug:"状态-state",link:"#状态-state",children:[{level:3,title:"初始状态",slug:"初始状态",link:"#初始状态",children:[]},{level:3,title:"修改状态",slug:"修改状态",link:"#修改状态",children:[]}]}],path:"/zh/docs/anyui/guide/flag-and-state.html",pathLocale:"/zh/",extraFields:["标志与状态",`标志与状态
标志（Flag）
标志表示LVGL组件具备的某种能力。例如，clickable标志指示组件是否可以响应点击事件。典型的可点击组件是按钮，而标签通常默认是不可点击的。
有关标志的更多详细信息，请参考LVGL文档。
初始标志
当创建组件时，它具有预定义的初始标志。例如，按钮默认是可点击的，而标签则不是。这些初始标志可以根据您的需求进行修改。
您可以使用组件检查器查看和修改组件的标志（添加、移除或切换）。例如，要使按钮不可点击，可以将其clickable标志设置为false。相反，您可以通过将标签的clickable标志设置为true来使其可点击。

修改标志
标志可以通过动作或事件进行修改（添加、移除或切换）。例如，您可以在点击事件处理程序中将按钮的clickable标志设置为false，使按钮在被点击后变为不可点击状态。虽然具体场景可能有所不同，但这展示了标志管理的灵活性。

状态（State）
组件可以存在于不同的状态中，这些状态会根据用户交互动态变化。以按钮为例：它最初处于&quot;默认&quot;状态，当用户点击它时，它可以动态转换为&quot;聚焦&quot;、&quot;按下&quot;和&quot;选中&quot;状态（如果启用了checkable标志）。
有关状态的更多详细信息，请参考LVGL文档。
初始状态
当创建组件时，它具有预定义的初始状态。例如，复选框默认是未选中的。这些初始状态可以根据您的需求进行修改。
您可以使用组件检查器查看和修改（添加、移除或切换）组件的状态。例如，要使复选框默认选中，可以将其checked状态设置为true。

修改状态
LVGL会根据用户交互自动处理典型组件的状态转换。例如，当用户点击复选框时，LVGL会将其checked状态更新为true；当用户取消选中时，状态会更改为false。对于按钮，如果启用了checkable标志，则checked状态会相应更新；如果禁用了checkable标志，则checked状态将保持不变。
对于像标签这样的组件，默认情况下它们不是checkable的，因此checked状态不会由LVGL自动管理。但是，您可以为标签启用checkable标志，并根据应用程序逻辑手动控制其checked状态（将其设置为true或false）。
状态也可以通过自定义动作或事件进行修改（添加、移除或切换）。例如，您可以在点击事件处理程序中将按钮的checked状态更新为true，以在按钮被点击后以编程方式将其设置为选中状态。

`]},{title:"字体",headers:[],path:"/zh/docs/anyui/guide/font.html",pathLocale:"/zh/",extraFields:["字体",`按照以下步骤使用字体。


在 字体管理 中添加字体资源


打开 项目配置... -&gt; 字体




创建字体库



填写字体库配置

字体名称：字体库名称，同时也是生成字体变量名的一部分。
字体资产：字体库使用的字体文件，请先在字体管理中添加。
字体大小：要使用的字体大小。
位深：字体的每像素位数（bits per pixel）。
字符集
范围：字体中包含的字符范围。
符号：字体中包含的额外字符。
标志：字体转换的额外参数，默认值为 --no-compress --no-prefilter。

--no-compress：不压缩字体。
--no-prefilter：不对字体进行预过滤。





对大多数用户来说，最重要的是：

字体名称：使用有意义的名称。
字体资产：选择正确的字体文件。
范围 和/或 符号：至少有一项不能为空。

如果你不熟悉其他选项，保持默认值即可。
`]},{title:"全局组件",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"全局状态栏",slug:"全局状态栏",link:"#全局状态栏",children:[{level:3,title:"启用全局状态栏",slug:"启用全局状态栏",link:"#启用全局状态栏",children:[]},{level:3,title:"全局组件视图",slug:"全局组件视图",link:"#全局组件视图",children:[]}]},{level:2,title:"视频演示",slug:"视频演示",link:"#视频演示",children:[]},{level:2,title:"创建一个系统状态栏需要多久？",slug:"创建一个系统状态栏需要多久",link:"#创建一个系统状态栏需要多久",children:[]}],path:"/zh/docs/anyui/guide/globalcomponents.html",pathLocale:"/zh/",extraFields:["全局组件",`概述
全局组件是在整个应用程序中保持一致外观和行为的可重用组件。对全局组件的修改会自动传播到整个项目中的所有实例。典型实现是在所有屏幕中统一出现的状态栏。
全局状态栏
全局状态栏的功能与高阶组件类别中的状态栏类似。主要区别在于全局状态栏保持项目范围的一致性，任何修改都会自动应用到所有实例。
启用全局状态栏
要启用全局状态栏：

访问屏幕的属性面板
启用全局状态栏选项


全局组件视图
要编辑全局状态栏：

转到菜单：视图 -&gt; 全局组件
进入全局状态栏编辑视图，即可编辑状态栏的外观。

视频演示
创建一个系统状态栏需要多久？

`]},{title:"anyui-LIVE 指南",headers:[{level:2,title:"介绍",slug:"介绍",link:"#介绍",children:[]},{level:2,title:"快速开始",slug:"快速开始",link:"#快速开始",children:[]},{level:2,title:"工作区",slug:"工作区",link:"#工作区",children:[]},{level:2,title:"编辑器",slug:"编辑器",link:"#编辑器",children:[]},{level:2,title:"智能体",slug:"智能体",link:"#智能体",children:[]},{level:2,title:"桌面版",slug:"桌面版",link:"#桌面版",children:[]},{level:2,title:"主题",slug:"主题",link:"#主题",children:[]},{level:2,title:"帮助",slug:"帮助",link:"#帮助",children:[]}],path:"/zh/docs/anyui-LIVE/guide/",pathLocale:"/zh/",extraFields:["anyui-LIVE 指南",`这里收录 anyui-LIVE 的指南内容，各主题与工作流可按下方的文档索引查阅。
介绍

介绍 - anyui-LIVE 是什么

快速开始

快速开始 - 使用前提、环境搭建与初始步骤

工作区

工作区 - 工作区配置与搭建

编辑器

概览 - 编辑器界面及其区域
工具栏 - 视图、预览与文档命令
画布 - 放置、选择与排列组件
导航栏 - 导航项目的界面与组件
检查器 - 组件属性、事件与历史选项卡
显示图层 - 用跨页面常驻的图层组织全局背景、浮层与系统提示
事件流总览 - 通过画布连线、列表和跨屏流转图梳理事件关系
历史 - 回顾与回退编辑历史
预览 - 预览功能与使用场景
状态栏 - 编辑状态与底部面板
设置 - 编辑器与项目配置
键盘快捷键 - 编辑器支持的鼠标与按键操作
资源管理 - 导入图片与字体
代码查看器 - 阅读生成的 LVGL 源代码

智能体

智能体 - 使用内置智能体以自然语言构建界面

桌面版

桌面版 - 桌面应用：具备网页版全部能力，并支持本地导出与本地运行

主题

图片 - 图片处理、优化与使用
字体库 - 字体库创建与排版
符号 - 使用链接实例和直接子组件事件目标构建可复用组件
动画 - 属性时间轴、播放选项，以及触发播放的事件
布局 - 使用弹性布局排列子组件
全局样式 - 全项目共用的样式取值
动态 LVGL 版本 - 运行时切换 LVGL 运行时版本
动态显示尺寸变更 - 在编辑器中修改显示尺寸，并通过响应式布局适配界面
重置屏幕尺寸 - 设计时重置显示分辨率
代码生成 - 代码生成与配置
用户自定义代码 - 由你编写的代码，以及导出如何保留这些改动
移植 - 与其他系统或项目的迁移与集成
模拟器 - 在本地机器上运行应用程序
国际化 - 界面文案的多语言支持

帮助

常见问题 - 常见问题解答，包括连接中断问题

`,"anyui-LIVE"]},{title:"智能体",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"打开智能体",slug:"打开智能体",link:"#打开智能体",children:[]},{level:2,title:"LLM 模型配置",slug:"llm-模型配置",link:"#llm-模型配置",children:[]},{level:2,title:"使用智能体构建界面",slug:"使用智能体构建界面",link:"#使用智能体构建界面",children:[]},{level:2,title:"会话历史",slug:"会话历史",link:"#会话历史",children:[]},{level:2,title:"智能体设置",slug:"智能体设置",link:"#智能体设置",children:[{level:3,title:"最大迭代次数",slug:"最大迭代次数",link:"#最大迭代次数",children:[]}]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/agent.html",pathLocale:"/zh/",extraFields:["智能体",`智能体是内置于编辑器的 AI 助手，能读取编辑器上下文，直接编辑文档来更新界面。
概述
智能体以面板形式运行在编辑器内，处理的就是你正在编辑的文档，而非副本：

读取当前编辑器上下文，包括文档、选中项与运行时版本。
通过编辑文档创建、更新、删除组件，画布实时同步每处改动。
可以导航与管理界面、对齐和排列组件，并查看文档的编辑历史。
每处改动都是普通的文档编辑，可用工具栏的撤销/重做或检查器的历史选项卡复核或回退。

打开智能体
点击工具栏中的智能体图标即可打开智能体面板。图标位于预览栏，紧邻预览开关与运行时版本选择器。

LLM 模型配置
智能体使用的模型在面板的设置中配置。尚未保存 API Key 时，面板会给出提示，并打开同一个配置对话框。

在智能体面板中打开模型设置。
从可用选项中依次选择服务商与模型。
填入该服务商的 API Key 并保存。

国内推荐的服务商：



服务商
模型




DeepSeek
推荐。使用 DeepSeek 系列模型。


Qianwen
推荐。使用 Qwen 系列模型。



也可选择其他服务商，前提是你已具备相应的 API 权限。
API Key 先加密再存储，编辑器启动时自动解密，无需口令解锁。模型选择与连接问题详见常见问题。

注意
请勿使用 VPN 连接。企业 VPN、代理与杀毒软件可能会重置长连接，中断智能体与模型之间的流式通道，导致智能体显示 离线 状态。

使用智能体构建界面

从工具栏打开智能体面板。
用自然语言描述想要的效果：界面结构、组件、文本与布局。
智能体读取当前上下文，依据描述制定计划，确认后开始执行。
在画布上查看结果。不符合预期时，可继续对话，或从工具栏撤销改动。

智能体与你在同一份文档上编辑，改动应用后会立即显示在画布上，文档也始终是代码生成的唯一来源。
会话历史
与智能体的对话会自动保存，关闭面板或重新加载编辑器后依然保留。可通过智能体面板的工具栏查看历史对话。
智能体设置
智能体设置从智能体面板的工具栏（齿轮图标）打开，与编辑器的设置对话框分开：



设置
描述




最大迭代次数
智能体停止前可执行的最大模型轮次。默认 10，允许范围 1-50。


需要用户批准
开启后，智能体的每个组件操作（创建、更新或删除）执行前都需明确批准。默认关闭。



最大迭代次数
复杂需求可能超出当前轮次上限。若对话因达到上限而中断：

在智能体输入框输入 continue，从停止处继续执行。
若任务经常达到轮次上限，请在智能体设置中提高最大迭代次数。

相关指南

工具栏 - 打开智能体面板的入口。
设置 - 编辑器配置。
常见问题 - 模型选择与 离线 连接问题。
概览 - 智能体编辑的编辑器界面。
代码生成 - 编辑后的文档如何生成代码。

`,"anyui-LIVE"]},{title:"数据安全",headers:[{level:2,title:"项目保存在哪里",slug:"项目保存在哪里",link:"#项目保存在哪里",children:[]},{level:2,title:"会永久删除项目的操作",slug:"会永久删除项目的操作",link:"#会永久删除项目的操作",children:[{level:3,title:"在工作区移除项目",slug:"在工作区移除项目",link:"#在工作区移除项目",children:[]},{level:3,title:"清除浏览器数据",slug:"清除浏览器数据",link:"#清除浏览器数据",children:[]},{level:3,title:"使用无痕 / 隐私窗口",slug:"使用无痕-隐私窗口",link:"#使用无痕-隐私窗口",children:[]},{level:3,title:"卸载桌面应用并同时删除数据",slug:"卸载桌面应用并同时删除数据",link:"#卸载桌面应用并同时删除数据",children:[]}]},{level:2,title:"如何保护你的工作",slug:"如何保护你的工作",link:"#如何保护你的工作",children:[]},{level:2,title:"如果项目看起来不见了",slug:"如果项目看起来不见了",link:"#如果项目看起来不见了",children:[]},{level:2,title:"相关",slug:"相关",link:"#相关",children:[]}],path:"/zh/docs/anyui-LIVE/guide/data-safety.html",pathLocale:"/zh/",extraFields:["数据安全",`你的项目保存在当前这台电脑的这个浏览器里。它们不会被上传到账号，也不会出现在另一台电脑上：anyui-LIVE 不在服务器保留项目副本，因此在本机被删除的项目，我们无法帮你找回。
本页说明数据存在哪里、哪些日常操作会把它清掉，以及怎样保护你的工作。
项目保存在哪里
你设计的一切——界面、控件、上传的图片与字体、项目设置——都保存在当前浏览器的本地存储中（对应 anyui.tech 这个站点）。桌面应用同样如此，但它使用的是同一台电脑上另一份独立的存储。
由此带来几种情况：



场景
你会看到




同一个浏览器、同一个个人资料、同一台电脑
所有项目都在，和上次离开时一样


换一个浏览器（Chrome、Edge、Firefox、Safari）
工作区是空的，每个浏览器各自保存自己的项目


同一个浏览器，但换了「个人资料」/「配置文件」
工作区是空的，每个个人资料各自保存自己的项目


无痕 / 隐私窗口
临时的工作区，关闭窗口后即消失


另一台电脑，或系统的另一个用户账户
工作区是空的


网页版与桌面应用
是两份互不相通的副本，项目不共享


重装桌面应用，或把它装到另一个文件夹
项目仍在：安装目录里不存放项目数据




推荐使用 Chrome 浏览器
anyui-LIVE 推荐在 Chrome 中使用。浏览器是项目数据的存放位置，因此请固定使用同一个浏览器；换用其他浏览器不会带过去任何项目。


选一个浏览器，长期使用它；或者直接使用桌面版
把「这台电脑上的 Chrome」或「这台电脑上的桌面应用」当作你项目的所在之处。在另一个浏览器里打开同一个网站，项目不会跟着过去。Chrome 把这类互相隔离的存储单元称为「个人资料」（个人资料按钮位于浏览器右上角），Edge 称为「配置文件」；同一个浏览器的不同个人资料之间同样互不共享。

会永久删除项目的操作
第一项发生在应用内，其余发生在浏览器或操作系统里。
在工作区移除项目
从工作区删除项目，会同时删除它的设计内容、项目内上传的资源以及用于恢复的副本。没有回收站，也无法撤销。
如果你以后可能还想用这个设计，请保留项目并重命名，而不是删除。
清除浏览器数据
以下操作都会清掉 anyui-LIVE 保存的项目：

勾选「Cookie 及其他网站数据」的清除浏览数据（尤其是把时间范围设为全部时间）。
针对 anyui.tech 的清除网站数据 / 网站设置 → 删除数据。
隐私扩展或浏览器设置中的「关闭浏览器时清除网站数据」。

只清缓存通常不会删掉项目，但许多「清理浏览器」工具与隐私扩展并不区分缓存与网站数据。

注意
不要为了排查显示或加载问题去「清除网站数据」。这是少数能一次性删掉全部项目的操作之一。

使用无痕 / 隐私窗口
在无痕窗口中创建的项目会在窗口关闭时被删除。正式工作请使用普通窗口。
卸载桌面应用并同时删除数据
在 Windows 上，卸载 anyui-LIVE 默认会保留项目。

注意
带删除数据参数的静默卸载（--delete-app-data）则会永久删除项目。

在 macOS 上，删除应用本身是安全的，删除应用的数据目录则不是：~/Library/Application Support/anyui-LIVE。
卸载程序、「应用清理」工具和磁盘清理工具可能会把这个目录当作残留文件建议删除。请拒绝，或先做好备份。
如何保护你的工作

固定使用一个浏览器和一个个人资料打开 anyui-LIVE，并且固定在这台电脑上使用。推荐使用 Chrome。
定期导出生成的代码，并把导出的文件纳入版本管理。要清楚这份副本是什么：它包含生成的 C 源码，不是可编辑的项目。它能保住你交付的成果、让你继续编译固件，但无法还原界面设计、项目设置，以及你没有导出过的资源。
不要让浏览器清理工具接触 anyui.tech 的网站数据，也不要让卸载程序或清理工具删除上面列出的桌面应用数据目录。
不要移除以后可能还要用的项目——重命名即可。

如果项目看起来不见了
按顺序检查，数据往往还留在另一个上下文里。

是不是同一个浏览器？同一个个人资料？是不是打开了无痕窗口？
打开的是桌面应用还是网页版？两者各自保存副本，项目可能还在另一边。
是否在开发服务器换了端口后重新打开过编辑器？项目与打开编辑器时的完整地址绑定。
这台电脑上是否有人用另一个系统账户登录？

排查期间不要清除网站数据、不要卸载、不要运行清理工具——这些操作会把「看不见」变成「已删除」。
由于我们的服务器上没有副本，本地被删除的项目无法恢复，任何支持请求都无法将其还原。
相关

工作区 —— 创建、重命名与移除项目。
桌面应用 —— 桌面应用额外提供的能力，以及它如何在本地保存工作。

`,"anyui-LIVE"]},{title:"桌面版",headers:[{level:2,title:"与网页版一致的能力",slug:"与网页版一致的能力",link:"#与网页版一致的能力",children:[]},{level:2,title:"桌面版的增强能力",slug:"桌面版的增强能力",link:"#桌面版的增强能力",children:[]},{level:2,title:"导出后哪些文件可以改",slug:"导出后哪些文件可以改",link:"#导出后哪些文件可以改",children:[]},{level:2,title:"下载",slug:"下载",link:"#下载",children:[{level:3,title:"系统要求",slug:"系统要求",link:"#系统要求",children:[]}]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/desktop.html",pathLocale:"/zh/",extraFields:["桌面版",`桌面版以本地原生窗口运行 anyui-LIVE。它具备网页版的全部能力，并额外提供对本机文件的直接访问与内置的模拟器构建。
与网页版一致的能力
桌面版运行与网页版相同的编辑器，日常工作流完全不变：

相同的工作区、编辑器、画布、预览、资源管理与历史记录。
相同的智能体，用自然语言构建界面。
相同的代码生成流程，导出的工程完全一致。

桌面版的增强能力
桌面版可以直接操作本机文件，这是网页版无法做到的：

生成的代码直接写入工程目录。 通过原生目录选择器为每个 LVGL 版本指定导出文件夹，生成的源码会直接保存到该目录。首次授权后，后续导出会直接更新该目录，无需再下载并解压 ZIP。
创建可直接构建的模拟器工程。 应用会按目标版本（8.3.7、9.2.2、9.3.0、9.4.0、9.5.0 或 9.6.0）在你选定的目录中生成配套的 LVGL 模拟器模板。
无需终端即可编译并运行模拟器。 直接在编辑器中构建、启动本地模拟器，查看实时构建日志，并可随时停止构建。Windows 上，构建工具链与 SDL2 库已随应用打包，可跳过模拟器指南中的手动环境配置。
保留你的手工修改。 重新生成时，你在工程目录中手动编辑过的代码（如自定义事件逻辑）会被保留。
保持目录同步。 重新生成会清理失效文件，已删除的界面、字体与图片会从目录中移除，不会残留旧副本。
原生文件保存。 二进制产物与 ZIP 导出通过原生“另存为”对话框保存。
关闭提醒。 关闭应用前会提示未保存的改动；外部链接在系统浏览器中打开。

导出后哪些文件可以改
桌面版把文件写入你的工程目录后，可按下面三类理解：



文件
建议




generated/
自动生成的界面与资源源码。不要手工修改；应回到 anyui-LIVE 调整设计后重新导出。


custom/custom_event.h 与 custom/custom_event.c
用于编写你自己的事件声明与处理逻辑。这两个文件供你编辑，后续重新导出也会保留其中的修改。


导出根目录下的项目文件，例如 Makefile、lv_conf.h，以及 LVGL 9 中的 main.c
用于项目接入。如需适配自己的构建、硬件或模拟器配置，请修改这些文件。



这三类文件分别会保留哪些改动，以及如何恢复某个文件的生成版本，详见用户自定义代码。
下载
桌面版提供 macOS 和 Windows（64 位）版本。最新版本为 v2.5.0。安装包可通过下面列出的网盘下载，每个链接打开一个共享文件夹，请按你的平台选择对应的安装包；阿里云盘仅提供 Windows 安装包。



平台
Google Drive
阿里云盘
百度网盘




Windows（64 位）
下载
下载
下载


macOS
下载
-
下载



系统要求
Windows（64 位）

Windows 10 或 Windows 11，x64 硬件。
ARM64 设备通过模拟运行 x64 安装包。
安装包未签名。首次运行时 SmartScreen 会提示“Windows 已保护你的电脑”，选择更多信息 → 仍要运行。

macOS

macOS 12.0（Monterey）或更高版本。
Intel 机型原生运行。
Apple Silicon 机型通过 Rosetta 2 运行 Intel 版本，暂未提供原生 arm64 版本。
构建未签名，Gatekeeper 会拦截首次启动。按住 Control 键点按应用，然后选择打开以允许运行。

相关指南

模拟器 - 在本机运行界面，可手动操作或使用桌面版。
代码生成 - 生成代码的组织方式。
工作区 - 桌面版打开的工作区。
快速开始 - 核心项目流程。

`,"anyui-LIVE"]},{title:"常见问题",headers:[{level:2,title:"问答",slug:"问答",link:"#问答",children:[{level:3,title:"问题：智能体对话为什么会出现 离线 错误？",slug:"问题-智能体对话为什么会出现-离线-错误",link:"#问题-智能体对话为什么会出现-离线-错误",children:[]}]}],path:"/zh/docs/anyui-LIVE/guide/faq.html",pathLocale:"/zh/",extraFields:["常见问题",`本页汇总 anyui-LIVE 用户最常遇到的问题，包括连接中断或掉线时的排查方法。
问答
问题：智能体对话为什么会出现 离线 错误？
回答： 长连接空闲过久或达到时长上限时，可能被企业代理、VPN 或杀毒软件重置，从而触发 离线 错误。
`,"anyui-LIVE"]},{title:"快速开始",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"工作流",slug:"工作流",link:"#工作流",children:[{level:3,title:"1. 创建项目",slug:"_1-创建项目",link:"#_1-创建项目",children:[]},{level:3,title:"2. 设计 UI",slug:"_2-设计-ui",link:"#_2-设计-ui",children:[]},{level:3,title:"3. 预览与调整",slug:"_3-预览与调整",link:"#_3-预览与调整",children:[]},{level:3,title:"4. 保存并生成代码",slug:"_4-保存并生成代码",link:"#_4-保存并生成代码",children:[]}]},{level:2,title:"工作流总结",slug:"工作流总结",link:"#工作流总结",children:[]},{level:2,title:"保护你的项目",slug:"保护你的项目",link:"#保护你的项目",children:[]}],path:"/zh/docs/anyui-LIVE/guide/get-started.html",pathLocale:"/zh/",extraFields:["快速开始",`下面的工作流覆盖从创建项目到导出生成代码的完整过程。
概述
anyui-LIVE 用于构建基于 LVGL 的界面。
你可以在浏览器中使用 anyui-LIVE，也可以安装桌面应用，把生成代码直接导出到本地项目文件夹，并可直接构建模拟器，无需使用终端。
工作流
请按照以下步骤创建项目并生成代码。
1. 创建项目

访问 anyui-LIVE 工作区
新建项目时配置以下设置：

名称：项目名称
描述：项目的简短描述
显示尺寸：目标屏幕分辨率
色深：显示屏的位深
目标 LVGL 版本：界面所面向的 LVGL 版本
项目路径：仅桌面应用：生成代码导出的文件夹


确认设置后即进入编辑器界面

2. 设计 UI

点击放置或拖拽，创建组件
修改组件的属性与样式，自定义外观
添加事件处理器，配置交互行为
需要回看或退回较早状态时，使用检查器的 历史 选项卡

3. 预览与调整

通过预览核对视觉效果与交互行为
按需反复调整并预览

4. 保存并生成代码

设计完成后，点击工具栏的 保存（或按 Ctrl+S）。开启自动保存后，编辑器会在每次编辑后自动保存。
使用 导出 重新生成源码包。网页版下载 ZIP 压缩包；桌面应用把文件写入项目的导出文件夹。
在桌面应用中，构建并运行 会编译导出的代码并启动模拟器，构建日志显示在底部面板。

工作流总结



步骤
阶段
说明




1
创建项目
配置显示尺寸、色深、目标 LVGL 版本与导出文件夹


2
设计 UI
添加组件并自定义属性、样式与事件处理器


3
预览与调整
核对外观与行为，反复迭代


4
保存并生成
保存项目并导出生成的代码



保护你的项目
项目保存在本机（浏览器或桌面应用）中，不会通过账号同步。开始设计之前，建议先阅读数据安全，了解哪些操作会永久删除项目。
`,"anyui-LIVE"]},{title:"介绍",headers:[{level:2,title:"LIVE 的含义",slug:"live-的含义",link:"#live-的含义",children:[]},{level:2,title:"主要功能",slug:"主要功能",link:"#主要功能",children:[]},{level:2,title:"下一步",slug:"下一步",link:"#下一步",children:[]}],path:"/zh/docs/anyui-LIVE/guide/introduction.html",pathLocale:"/zh/",extraFields:["介绍",`anyui-LIVE 是 anyui 的下一代产品，用于设计 LVGL 界面。它直接在浏览器中运行，不需要安装；同时也提供桌面版，可以把生成的代码写入本地工程目录并直接编译运行。
anyui-LIVE 沿用 LVGL 的设计理念。控件、样式、事件和布局都按 LVGL 本身的概念组织，画布上的设计与导出的 C 代码保持一致，真正的“所见即所得”。
LIVE 的含义
LIVE 有三层意思：

长期演进：anyui-LIVE 延续 anyui 的功能路线，并在此基础上继续增加新的能力。
随时可用：打开工作区就能开始设计，不依赖特定设备；需要读写本地文件时改用桌面版。
保持最新：网页版和桌面版功能随发布自动更新，打开时就是当前版本，不需要单独升级；桌面版有新版本时会给出提示。

主要功能

跨平台：网页版在各操作系统的浏览器中都能使用。桌面版目前提供 macOS 和 Windows（64 位）安装包，系统要求见桌面版。
支持多个 LVGL 版本：创建项目时选择 LVGL 目标版本，目前支持 8.3.7、9.2.2、9.3.0、9.4.0、9.5.0 和 9.6.0，后续会继续加入新的版本。
与 LVGL 设计概念一致：对象模型、样式属性、事件和弹性布局都对应 LVGL 自身的概念，生成的代码保持可读，用户自定义代码可以直接维护和修改。
实时渲染与预览：画布使用目标版本对应的 LVGL 运行时渲染，显示效果与设备上一致。切换到预览后界面可以进行交互，点击、滑动等都能验证实际行为。
动态切换版本：项目可以随时切换 LVGL 目标版本，不需要重建工程。新版本无法支持的配置会作为问题列出，不会静默失效。
动态调整屏幕尺寸：可以修改项目的显示尺寸，也可以只为单个界面设置不同的尺寸，再由弹性布局完成适配。相关说明见动态显示尺寸变更和重置屏幕尺寸。
可复用组件（符号）：公共部分做成符号后，可以在项目内的多个界面中引用。修改符号，引用它的位置会一起更新。
事件流总览：用事件流总览查看当前界面的事件关系，可以是画布上的连线、面板里的列表，或者跨屏流转图。点击任意一条，都会跳回对应的事件配置。
问题检测：目标缺失、当前版本不支持的控件、名称重复等问题集中在问题面板中，可按严重级别筛选，并直接定位到出问题的控件。面板位置见状态栏。
保留自定义代码：导出时，生成的代码和你自己的文件分开存放，重新生成不会覆盖手写的部分，具体规则见用户自定义代码。构建前可以用代码查看器查看生成的源码。
内置智能体：智能体可以按自然语言描述修改设计。改动会先列出来等你确认，确认后才写入。
日常编辑功能：支持深浅色外观、中英文界面、撤销与重做、编辑历史、自动保存、多界面管理、显示图层、图片和字体资源，以及全局样式和快捷键。
更多功能在持续增加中……

下一步

快速开始 - 从新建项目到导出代码
工作区 - 项目的创建与管理
概览 - 编辑器界面及其区域
桌面版 - 本地导出目录与模拟器构建

`,"anyui-LIVE"]},{title:"工作区",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"创建项目",slug:"创建项目",link:"#创建项目",children:[]},{level:2,title:"重命名项目",slug:"重命名项目",link:"#重命名项目",children:[]},{level:2,title:"移除项目",slug:"移除项目",link:"#移除项目",children:[]},{level:2,title:"选择项目",slug:"选择项目",link:"#选择项目",children:[]},{level:2,title:"搜索项目",slug:"搜索项目",link:"#搜索项目",children:[]},{level:2,title:"打开项目",slug:"打开项目",link:"#打开项目",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/workspace.html",pathLocale:"/zh/",extraFields:["工作区",`工作区是 anyui-LIVE 的项目管理入口，用于创建、移除、选择和打开项目。本指南介绍工作区的项目管理流程。
概述
工作区是项目的起点。anyui-LIVE 不使用单一的全局文档，而是把工作拆分为一个个独立项目，每个项目各自维护界面、组件、资源与配置。全部项目都列在工作区中，可在此统一管理，再打开到编辑器开始设计。
当前中文工作区界面如下：

项目内的界面与资源，详见图片指南、字体库指南与代码生成指南。
工作区提供以下核心功能：

创建新项目。
重命名与移除已有项目。
搜索并选择项目，查看其基本信息。
打开项目，进入编辑模式。
在网页版中下载桌面应用。

创建项目
在工作区点击新建，会打开创建项目对话框，在其中完成新项目的配置：



设置
描述




名称
项目名称。


描述
可选的项目描述。


屏幕宽度
目标显示器的水平分辨率。


屏幕高度
目标显示器的垂直分辨率。


色深
8 位、16 位或 32 位颜色。


目标版本
项目使用的 LVGL 版本：8.3.7、9.2.2、9.3.0、9.4.0、9.5.0 或 9.6.0。


项目路径
仅桌面应用：各版本导出到的本地文件夹。目标版本的文件夹为必填，其余可选。



屏幕尺寸、色深与目标版本的默认值取自项目默认配置，屏幕尺寸受支持的最小、最大分辨率约束。项目创建后会出现在列表中，从这里即可打开。
在桌面应用中，创建项目时还可以把与目标版本匹配的 LVGL 模拟器模板填充到所选文件夹，创建后即可构建。
重命名项目
打开项目卡片上的 ... 菜单，选择 重命名 即可修改项目名称。
移除项目
点击项目卡片上的删除操作，在确认对话框中确认后即可移除项目。

注意
移除项目无法撤销。项目文档、清单条目与同步记录会被永久删除，项目自己拥有的上传文件也一并删除；共享资源池中的文件不受影响。清除浏览器网站数据等其他会删除项目的操作，详见数据安全。

选择项目
单击项目卡片即可选中，工作区的检查器会显示该项目的基本信息：

摘要栏：屏幕尺寸、色深、LVGL 版本与最近更新时间。
项目描述。
显示设置：屏幕尺寸、色深与目标 LVGL 版本。
各版本的导出文件夹（仅桌面应用）。
信息：名称、项目 ID、资源存储范围、创建时间与最近更新时间。

其中的资源存储范围说明本项目读取的是自己的上传，还是所有项目共享的资源池。打开项目之前先看这一行，可以避免在一个项目里找只存在于另一个范围的图片。范围的作用见资源存储范围。
若项目文档缺失，检查器会将其标记为不可用，便于和数据完好的项目区分。
搜索项目
使用工具栏搜索框按名称过滤项目列表。没有匹配项时会显示提示；开始新的搜索时，查询条件会清空。
打开项目
双击项目卡片，或使用其打开操作，即可在编辑器中打开项目，开始设计界面与组件。打开项目后会自动进入该项目的编辑器。
相关指南

图片 - 项目中存放的图片资源。
字体库 - 项目中存放的字体资源。
动态 LVGL 版本 - 项目使用的 LVGL 运行时版本。
重置屏幕尺寸 - 设计时重置屏幕的显示分辨率。
概览 - 在项目内设计界面。
预览 - 在实时预览中运行项目。
代码生成 - 从项目生成代码。
移植 - 将生成的输出迁移到目标设备。
模拟器 - 在本地机器上运行应用。
桌面应用 - 带本地导出文件夹与内置构建的原生应用。

`,"anyui-LIVE"]},{title:"最新发布",headers:[{level:2,title:"anyui-LIVE 桌面应用正式发布",slug:"anyui-live-桌面应用正式发布",link:"#anyui-live-桌面应用正式发布",children:[{level:3,title:"关键亮点",slug:"关键亮点",link:"#关键亮点",children:[]},{level:3,title:"推荐迁移方向",slug:"推荐迁移方向",link:"#推荐迁移方向",children:[]}]}],path:"/zh/docs/anyui/release/release-latest.html",pathLocale:"/zh/",extraFields:["最新发布",`anyui-LIVE 桌面应用正式发布
anyui-LIVE 桌面应用现已正式上线。
anyui-LIVE 是 anyui 的下一代形态。它面向实时、在线的 LVGL 交付流程，保留 anyui-LIVE 网页版的核心体验，同时补充原生桌面能力，满足本地工程协作与模拟器运行需求。
关键亮点

与网页版一致的核心工作流。 延续 anyui-LIVE 在线版的工作区、编辑器、预览、资源管理与代码生成流程。
生成结果直接落地到本地工程目录。 无需反复下载和解压 ZIP，生成代码可直接写入项目文件夹。
内置模拟器工程创建能力。 可按支持的目标版本生成可直接构建的 LVGL 模拟器工程。
支持本地构建与运行。 在桌面工作流中直接构建并启动模拟器，Windows 版本还集成了所需工具链支持。
保留手工修改。 重新生成时会保留你在工程中手写的自定义事件逻辑等源码修改。

推荐迁移方向
对于新项目和日常交付工作，我们建议切换到 anyui-LIVE。它已经成为 anyui 面向实时在线协作与桌面本地集成能力的主要演进方向。
下载 anyui-LIVE 桌面版
请前往桌面版指南查看官方下载页，以及 Windows 与 macOS 的平台安装包入口。
`,"LVGL","HMI","UI","embedded application","模态组件","界面","设计","发布"]},{title:"0.13.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.13.0.html",pathLocale:"/zh/",extraFields:["0.13.0",`版本说明

添加 &quot;关于&quot; 以显示系统信息
优化性能
修复缩放兼容性问题
减少项目的构建时间，包括增量构建和完全构建
改善用户界面 / 用户体验
杂项

Windows-v0.13.0
Mac-v0.13.0
`,"release"]},{title:"0.13.1",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.13.1.html",pathLocale:"/zh/",extraFields:["0.13.1",`版本说明

修复一些属性编辑器的样式

Windows-v0.13.1
Mac-v0.13.1
`,"release"]},{title:"0.14.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.14.0.html",pathLocale:"/zh/",extraFields:["0.14.0",`版本说明

在创建新项目时支持 &quot;竖屏&quot; 模式
支持侧边栏、代码框、日志框和属性编辑器的面板大小调整
其他改进

Windows-v0.14.0
Mac-v0.14.0
`,"release"]},{title:"0.15.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.15.0.html",pathLocale:"/zh/",extraFields:["0.15.0",`版本说明

支持新版本检查，如果有新版本，在工具栏显示更新图标



其它优化

Windows-v0.15.0
Mac-v0.15.0
`,"release"]},{title:"0.16.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.16.0.html",pathLocale:"/zh/",extraFields:["0.16.0",`版本说明

增加新的分辨率支持：480×320
支持可拖动的控件栏
优化设置对话框，并为控件栏的方向添加配置
优化事件编辑器
优化滑块、下拉列表以及条状控件
优化上下文菜单位置
在菜单中添加 &quot;重命名&quot; 选项
在菜单中重新添加 &quot;保存为自定义控件&quot; 选项
修复 &quot;控件的位置 / 尺寸值可能为非整型类型&quot; 的问题
其它优化

Windows-v0.16.0
Mac-v0.16.0
`,"release"]},{title:"0.17.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.17.0.html",pathLocale:"/zh/",extraFields:["0.17.0",`版本说明

支持新分辨率：720×720、480×480
支持样式刷
支持从各个方向拖选多个组件
支持画布最多放大 5 倍
鼠标悬停时突出显示组件
复制组件时防止名称冲突
禁止按下退格键（Backspace）时默认返回上一步操作
其他改进及问题修复

Windows-v0.17.0
Mac-v0.17.0
`,"release"]},{title:"0.17.1",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.17.1.html",pathLocale:"/zh/",extraFields:["0.17.1",`版本说明

在项目创建完成后直接打开该项目
在创建新项目时验证项目名称是否已存在
修复创建新项目时的颜色深度问题
修复创建新项目时项目名称无法完全删除的问题

Windows-v0.17.1
Mac-v0.17.1
`,"release"]},{title:"0.18.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.18.0.html",pathLocale:"/zh/",extraFields:["0.18.0",`版本说明

支持图片字体文件批量上传
支持上传图片时对文件名校验
支持对组件名称校验
支持新建项目时对项目名称校验
防止用户创建事件时选择重复的动作+目标
优化创建工程的工具栏
优化项目列表
优化资源管理
修复Windows下Alt+Tab切换窗口时误触发的复制组件操作
修复生成代码的若干问题

Windows-v0.18.0
Mac-v0.18.0
`,"release"]},{title:"0.20.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.20.0.html",pathLocale:"/zh/",extraFields:["0.20.0",`版本说明

添加高阶组件（HoC）

状态按钮：点击时提供多种状态，在不同状态下图像和标签会发生变化
标签滑块：提供一个滑块，每个刻度都有对应的设置，并且当滑块值改变时，多个图像和标签会随之改变
数值滑块：提供一个带有数值的滑块，当数值改变时，多个图像和标签会相应改变


支持高阶组件编辑
检测不存在的图像引用，如果未找到相关图像则突出显示所引用的组件
支持复制和粘贴屏幕，以及修复意外将屏幕粘贴到另一个屏幕的问题
支持 *.otf 字体导入
在组件的属性中添加 类型 和 类别
在组件和屏幕的属性中添加 可见性，并且能够在代码生成、构建及运行时隐藏组件或屏幕
图片属性中区分未选择图像和所选图像未找到这两种情况
修复组件树滚动问题
在代码生成、构建及运行之前删除生成的文件
其他修复和改进

Windows-v0.20.0
Mac-v0.20.0
`,"release"]},{title:"0.21.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.21.0.html",pathLocale:"/zh/",extraFields:["0.21.0",`版本说明

支持 Lottie 动画
增加 Lottie 资源管理
如果项目被保存，组件的隐藏和显示状态能够得以保留
为屏幕列表添加上下文菜单
对于屏幕列表，支持 &quot;仅显示当前项&quot; 和 &quot;显示全部&quot; 功能
即使组件处于隐藏状态，当鼠标悬停组件树上时也支持对该组件进行高亮显示
对字体资源列表项应用字体样式
修复在复制粘贴属性文本内容时意外复制粘贴组件的问题
其他修复和改进

Windows-v0.21.0
Mac-v0.21.0
`,"release"]},{title:"0.22.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.22.0.html",pathLocale:"/zh/",extraFields:["0.22.0",` -->

版本说明

增加新的组件：动画图片（动态图像）和滚动框
增加新的高阶组件：复选框组和单选框组，具备状态自管理能力
当找不到图像、字体、Lottie动画引用时高亮显示对应的屏幕
修复标签滑块（Labelslider）的滑块旋钮位置问题
修复添加 / 删除字体导致数据重新初始化的问题
其他修复及改进

Windows-v0.22.0
Mac-v0.22.0
`,"release"]},{title:"0.25.0",headers:[{level:2,title:"5分钟搭建一个完整的LVGL应用框架",slug:"_5分钟搭建一个完整的lvgl应用框架",link:"#_5分钟搭建一个完整的lvgl应用框架",children:[]},{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.25.0.html",pathLocale:"/zh/",extraFields:["0.25.0",`5分钟搭建一个完整的LVGL应用框架

版本说明

支持屏幕管理，并提供启用/禁用的配置选项
添加新的高阶组件：抽屉（Drawer）、状态栏（StatusBar）、导航栏（NavigateBar）
引入全局组件：全局状态栏，可应用于所有屏幕
支持与底层（硬件）交互的通信命令和事件
支持高阶组件编辑时撤销/重做功能
支持全局组件编辑时撤销/重做功能
创建新项目时支持自定义分辨率
其他修复和改进


相关信息
通信命令与事件与设备强关联，如果你想要使用设备的全部能力，让你的设备供应商与我们联系，我们可为该设备提供内置支持


注意
此版本与旧版本不兼容。因此，如果项目是用旧版本创建的，在使用此版本时会遇到一些问题。
请按照以下中的说明来升级旧项目:


使用新版本（v0.25.0）创建一个新项目。


按相同路径，将以下文件从新项目复制到旧项目中：


generated 文件夹下的 image 文件夹


项目根目录下的 sdk 文件夹


simulator 文件夹下的 dummy.c/dummy.h 文件


simulator 文件夹下的 Makefile 文件
如果你此前修改过本地的 Makefile，就需要再次调整，确保构建过程中包含 sdk 和 dummy.c 文件。





Windows-v0.25.0 Download
Mac-v0.25.0 Download
`,"release"]},{title:"0.26.0",headers:[{level:2,title:"2分钟创建一个圆形表盘带屏幕滑动操作的应用",slug:"_2分钟创建一个圆形表盘带屏幕滑动操作的应用",link:"#_2分钟创建一个圆形表盘带屏幕滑动操作的应用",children:[]},{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.26.0.html",pathLocale:"/zh/",extraFields:["0.26.0",`2分钟创建一个圆形表盘带屏幕滑动操作的应用

版本说明

创建新项目时，支持圆形显示屏
支持圆弧组件
支持屏幕滑动手势
如果显示屏形状是圆形，组件栏隐藏状态栏、导航栏和抽屉
其他修复和改进

Windows-v0.26.0 Download
Mac-v0.26.0 Download
`,"release"]},{title:"0.27.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.27.0.html",pathLocale:"/zh/",extraFields:["0.27.0",`
版本说明

改变组件拖动方式，改进组件编辑体验
添加 &quot;迷你&quot; 构建模式，在没有资源发生更改时可以快速编译
修复Windows下增量编译未生效的问题
修复加载非法的lottie json文件时崩溃的问题
修复组件编辑时鼠标悬浮高亮的问题
禁止Windows下&quot;Ctrl+鼠标&quot;时默认显示快捷菜单
增加更多用于组件对齐的工具
移除不支持的应用程序模板
其他修复和改进

Windows-v0.27.0 Download
Mac-v0.27.0 Download
`,"release"]},{title:"0.28.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.28.0.html",pathLocale:"/zh/",extraFields:["0.28.0",`
版本说明

支持从文件系统加载外部图片
支持.gif 动画图片
统一屏幕画布和组件树中组件的多项选择行为
支持将 &quot;容器&quot; 组件及其子组件一起隐藏 / 显示
支持在组件树中拖放多个组件
支持在 &quot;容器&quot; 组件内拖动并选择组件
复制粘贴的新组件将放置在顶层，而不是底层
按 &quot;删除&quot; 键可直接删除选定的组件
其他修复和改进

Windows-v0.28.0 Download
Mac-v0.28.0 Download
`,"release"]},{title:"0.30.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.30.0.html",pathLocale:"/zh/",extraFields:["0.30.0",`
版本说明

重新设计组件的属性和样式面板
为用户操作和系统事件操作支持更多动作配置
支持用户操作和系统事件操作自定义代码
支持图片多选
其他修复和改进


注意
破坏性变更：


用户操作的数据类型已更改，需重新配置用户操作。
例如：若已为按钮的CLICK操作配置加载屏幕动作，需重新进行配置。


旧版用户操作数据可能导致错误的代码生成，若发现生成异常代码，请检查用户操作配置是否正确。



Windows-v0.30.0 Download
Mac-v0.30.0 Download
`,"release"]},{title:"0.32.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.32.0.html",pathLocale:"/zh/",extraFields:["0.32.0",`
版本说明

支持 LVGL v9
支持全局组件搜索
其它修复和改进

Windows-v0.32.0 Download
Mac-v0.32.0 Download
`,"release"]},{title:"0.33.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.33.0.html",pathLocale:"/zh/",extraFields:["0.33.0",`
版本说明

增加全屏模式
增加二维码组件
重新设计工具栏
其它修复和优化

Windows-v0.33.0 下载
Mac-v0.33.0 下载
`,"release"]},{title:"0.33.1",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.33.1.html",pathLocale:"/zh/",extraFields:["0.33.1",`版本说明

修复：16位色深下的图像显示错误
修复：将部件拖入容器时图层发生变化的问题
修复：当其他部件被拖入容器并发生重叠时，组件背景色可能被改变的问题
修复：屏幕背景不能被改变的问题
其它修复和优化

Windows-v0.33.1 Download
Mac-v0.33.1 Download
`,"LVGL","HMI","UI","嵌入式应用，模态组件，界面，设计，release"]},{title:"0.34.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.34.0.html",pathLocale:"/zh/",extraFields:["0.34.0",`版本说明

新增部件：标签页
新增部件：表盘
新增部件：直线
新增部件：图表
新增搜索功能, 并支持控件栏缩放
重新设计应用状态栏，并新增消息框用于操作的警告和错误消息
属性仅在用户输入回车后 或 输入框失去焦点时生效
新增按键的&quot;切换状态&quot;属性
修复:组件样式状态改变问题
修复:某些操作的撤销和重做问题
修复:按键、文本、图片按钮的长文本模式问题
修复:图片、进度条、滑动条、图片按键、开关和圆弧的UI问题
其他修复和优化

Windows-v0.34.0 Download
Mac-v0.34.0 Download
`,"LVGL","HMI","UI","嵌入式应用，模态组件，界面，设计，release"]},{title:"0.35.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]}],path:"/zh/docs/anyui/release/release-v0.35.0.html",pathLocale:"/zh/",extraFields:["0.35.0",`版本说明

新增 Spinner 组件
支持背景色渐变
支持取色器
支持 Qrcode 图片
修复 Tabview 组件的错误
修复 NavigateBar 组件的代码生成错误
其他修复和优化

Windows-v0.35.0 Download
Mac-v0.35.0 Download
`,"LVGL","HMI","UI","嵌入式应用，模态组件，界面，设计，release"]},{title:"0.36.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[]},{level:2,title:"视频演示",slug:"视频演示",link:"#视频演示",children:[]}],path:"/zh/docs/anyui/release/release-v0.36.0.html",pathLocale:"/zh/",extraFields:["0.36.0",`版本说明

新增 Led 组件
新增 Table 组件
支持鼠标滚轮缩放画布
支持鼠标拖动画布
支持重置画布
优化屏幕预览缩略图
其他修复和优化

视频演示

Windows-v0.36.0
Mac-v0.36.0
`,"LVGL","HMI","UI","嵌入式应用，模态组件，界面，设计，release"]},{title:"0.37.0",headers:[{level:2,title:"版本说明",slug:"版本说明",link:"#版本说明",children:[{level:3,title:"构建工具链配置",slug:"构建工具链配置",link:"#构建工具链配置",children:[]}]}],path:"/zh/docs/anyui/release/release-v0.37.0.html",pathLocale:"/zh/",extraFields:["0.37.0",`版本说明

支持安装时自定义路径
支持新建项目时自定义项目路径
包体积缩减至原来的三分之一，并使构建工具链可配置

构建工具链配置
从 v0.37.0 版本开始，我们显著改进了构建工具链的分发方式，以减小包大小并提供更多的配置灵活性：

Windows 构建工具链：以前打包为应用程序包的一部分，Windows 构建工具链现在作为一个独立的包提供，可以独立下载和配置。这种方法将主应用程序包的大小减少了大约三分之二，同时为您提供更多对开发环境的控制。



相关信息
构建工具链仅在项目构建时需要。如果您只需要代码生成，可以跳过此步骤。


注意
如果您在升级到 v0.37.0 后遇到问题，请参阅 FAQ 查看是否是已知问题。


macOS 构建工具链：对于 macOS 用户，无需额外配置。系统已经包含了必要的构建工具（如 Clang 和 Make）作为标准开发环境的一部分。这些原生工具会被 anyui 自动检测和使用，无需任何额外设置。

Windows-v0.37.0
macOS-v0.37.0
下载 Windows 构建工具链
`,"LVGL","HMI","UI","嵌入式应用，模态组件，界面，设计，release"]},{title:"0.38.0",headers:[{level:2,title:"v0.38.0 版本说明",slug:"v0-38-0-版本说明",link:"#v0-38-0-版本说明",children:[]},{level:2,title:"主要改进",slug:"主要改进",link:"#主要改进",children:[]},{level:2,title:"下载",slug:"下载",link:"#下载",children:[]}],path:"/zh/docs/anyui/release/release-v0.38.0.html",pathLocale:"/zh/",extraFields:["0.38.0",`v0.38.0 版本说明
在本次发布中，我们专注于改进设计器中的用户体验，特别是在画布导航和组件栏方面。我们也解决了几个影响项目构建和模拟器启动的关键问题。
主要改进

将构建工具链集成到Windows版本中
画布缩放行为

添加 Ctrl/Command + 鼠标滚轮 进行缩放
移除 鼠标滚轮 缩放以避免意外缩放
移除 Ctrl/Command + 鼠标滚轮 垂直移动画布
移除 Shift + 鼠标滚轮 水平移动画布


组件栏增强

使组件栏停靠在画布左侧
使用鼠标滚轮滚动组件栏以查看更多组件


添加屏幕搜索栏
添加组件搜索栏
完全展开时启用调整组件栏大小
修复项目构建可能失败的问题
修复模拟器启动可能失败的问题
其它修复和优化

下载
Windows-v0.38.0
macOS-v0.38.0
`,"LVGL","HMI","UI","嵌入式应用","模态组件","界面","设计","发布"]},{title:"0.39.0",headers:[{level:2,title:"v0.39.0 版本说明",slug:"v0-39-0-版本说明",link:"#v0-39-0-版本说明",children:[{level:3,title:"主要改进",slug:"主要改进",link:"#主要改进",children:[]},{level:3,title:"下载",slug:"下载",link:"#下载",children:[]}]}],path:"/zh/docs/anyui/release/release-v0.39.0.html",pathLocale:"/zh/",extraFields:["0.39.0",`v0.39.0 版本说明
在此次发布中，我们专注于修复错误并改善用户体验。
主要改进

修复了在某些 Windows 系统上模拟器可能无法自动启动的问题
修复了在某些 Windows 系统上图像无法加载的问题
修复了拖放高阶组件导致白屏的问题
修复了 GIF 转换问题
其他修复和改进

下载
Windows-v0.39.0
macOS-v0.39.0
`,"LVGL","HMI","UI","嵌入式应用","模态组件","界面","设计","发布"]},{title:"0.40.0",headers:[{level:2,title:"v0.40.0 版本说明",slug:"v0-40-0-版本说明",link:"#v0-40-0-版本说明",children:[{level:3,title:"主要改进",slug:"主要改进",link:"#主要改进",children:[]},{level:3,title:"下载",slug:"下载",link:"#下载",children:[]}]}],path:"/zh/docs/anyui/release/release-v0.40.0.html",pathLocale:"/zh/",extraFields:["0.40.0",`v0.40.0 版本说明
本次更新为 anyui 带来里程碑式升级：布局管理更灵活、动画系统更强大、事件机制更完善，同时全面增强组件功能与整体 UI/UX 体验。
主要改进
动画


支持组件动画和动画管理。
详情请参考 组件动画。


支持屏幕切换动画和动画管理。
详情请参考 屏幕动画。


弹性布局

支持容器的弹性布局
支持组件的不同坐标和尺寸单位（像素/百分比）
支持容器、标签和复选框的&quot;自动&quot;尺寸

事件处理


支持所有组件的所有事件以进行自定义


支持具有相同触发器和目标的多个事件
详情请参考 事件处理。


标志和状态


支持组件的初始标志/状态


支持组件的动态标志/状态
详情请参考 标志和状态。


SDK

支持动画 API
增强代码可移植性

组件改进

支持更多属性来自定义组件
支持组件样式的默认值

全局组件


添加全局组件编辑视图
详情请参考 全局组件。


代码生成改进

更结构化的代码生成

修复和改进

修复已报告问题 anyui issues
其他修复和改进

下载
Windows-v0.40.0
macOS-v0.40.0
`,"LVGL","HMI","UI","embedded application","模态组件","界面","设计","发布"]},{title:"最新发布",headers:[{level:2,title:"v0.40.1 版本说明",slug:"v0-40-1-版本说明",link:"#v0-40-1-版本说明",children:[{level:3,title:"下载",slug:"下载",link:"#下载",children:[]}]}],path:"/zh/docs/anyui/release/release-v0.40.1.html",pathLocale:"/zh/",extraFields:["最新发布",`v0.40.1 版本说明
该版本修复了潜在的构建错误。
下载
Windows-v0.40.1
macOS-v0.40.1
`,"LVGL","HMI","UI","embedded application","模态组件","界面","设计","发布"]},{title:"Lottie动画",headers:[{level:2,title:"LVGL v8",slug:"lvgl-v8",link:"#lvgl-v8",children:[]},{level:2,title:"LVGL v9",slug:"lvgl-v9",link:"#lvgl-v9",children:[]}],path:"/zh/docs/anyui/guide/animation/12_lottie.html",pathLocale:"/zh/",extraFields:["Lottie动画",`LVGL v8
LVGL v8不原生支持Lottie动画。支持通过第三方库提供。有关实现细节，请参考rlottie集成。
rlottie库已集成到anyui中，通过anyui环境启用代码生成和Lottie动画模拟。但是，目标设备部署仍需要rlottie集成。
LVGL v9
从v9开始，Lottie组件使用集成到LVGL中的ThorVG库。要启用Lottie动画，必须启用LV_USE_THORVG_INTERNAL（使用内置ThorVG）或LV_USE_THORVG_EXTERNAL（外部链接），从而允许在LVGL v9中直接使用Lottie动画。
anyui使用内置ThorVG进行Lottie实现，并能在模拟器中模拟Lottie动画。
有关综合详情，请参考LVGL v9的Lottie。
`]},{title:"GIF动画图像",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"配置",slug:"配置",link:"#配置",children:[{level:3,title:"启用GIF支持",slug:"启用gif支持",link:"#启用gif支持",children:[]}]},{level:2,title:"使用",slug:"使用",link:"#使用",children:[]}],path:"/zh/docs/anyui/guide/animation/gif.html",pathLocale:"/zh/",extraFields:["GIF动画图像",`概述
从v0.28.0开始，已实现动画GIF图像支持。
配置
启用GIF支持
要启用GIF解码器支持，请在lv_conf.h中定义以下内容：
#define LV_USE_GIF 1      // 启用GIF解码器

使用
GIF图像可以作为嵌入变量或外部文件使用。有关外部文件实现，请参考使用外部图像文件作为源。
`]},{title:"屏幕加载动画",headers:[{level:2,title:"屏幕加载动画管理",slug:"屏幕加载动画管理",link:"#屏幕加载动画管理",children:[]}],path:"/zh/docs/anyui/guide/animation/screen_animation.html",pathLocale:"/zh/",extraFields:["屏幕加载动画",`屏幕加载动画
anyui 为屏幕过渡动画提供了专门的统一动画管理系统。
用户可以通过这个专用系统创建、管理和应用屏幕切换动画。
屏幕加载动画管理
屏幕加载动画管理遵循与组件动画管理相同的工作流程。

将动画应用到屏幕过渡。


`]},{title:"组件动画",headers:[{level:2,title:"组件动画管理",slug:"组件动画管理",link:"#组件动画管理",children:[]}],path:"/zh/docs/anyui/guide/animation/widget_animation.html",pathLocale:"/zh/",extraFields:["组件动画",`组件动画
anyui 为所有组件提供了统一的动画管理系统。
用户可以通过这个集中的动画管理界面创建、管理和应用动画效果到组件上。
组件动画管理

导航到工具栏中的 Animation 选项，进入动画管理界面，然后切换到 Widget Animation 标签页。



创建新动画。


为动画分配一个描述性名称和可选的描述，以便更好地组织。

编辑动画属性。

用户可以根据需要进一步自定义动画属性。


查看动画管理概览。

创建动画后，用户可以查看完整的动画管理界面，以组织和管理所有已创建的动画。


将动画应用到组件。

用户现在可以通过 &quot;action&quot; 或 &quot;event&quot; 配置将创建的动画应用到组件上。


`]},{title:"介绍",headers:[{level:2,title:"什么是高阶组件(HoC)？",slug:"什么是高阶组件-hoc",link:"#什么是高阶组件-hoc",children:[{level:3,title:"功能",slug:"功能",link:"#功能",children:[]},{level:3,title:"限制",slug:"限制",link:"#限制",children:[]}]},{level:2,title:"使用高阶组件",slug:"使用高阶组件",link:"#使用高阶组件",children:[]}],path:"/zh/docs/anyui/guide/hoc/0_intro.html",pathLocale:"/zh/",extraFields:["介绍",`什么是高阶组件(HoC)？
高阶组件是封装了具有预定义行为的多个组件的复合组件，用于自管理UI状态控制。
功能
HoC组件提供以下功能：

作为一个统一实体进行选择、复制、删除、拖拽和移动
可见性切换
通过编辑进行视觉自定义
预定义行为管理UI状态，例如状态按钮会根据状态变化自动同步图像和标签更新，使开发人员能够专注于业务逻辑

限制
HoC组件具有以下限制：

不支持直接调整大小；修改需要更改包装的组件
禁止添加、删除或重新排序封装的组件
不允许修改HoC的行为

使用高阶组件
要使用HoC组件：

展开组件栏以显示HoC部分：




从组件栏拖拽所需的HoC到屏幕
像使用标准组件一样使用HoC

`]},{title:"状态按钮",headers:[{level:2,title:"介绍",slug:"介绍",link:"#介绍",children:[{level:3,title:"组件结构",slug:"组件结构",link:"#组件结构",children:[]},{level:3,title:"属性",slug:"属性",link:"#属性",children:[]}]},{level:2,title:"状态按钮配置",slug:"状态按钮配置",link:"#状态按钮配置",children:[]}],path:"/zh/docs/anyui/guide/hoc/1_statebtn.html",pathLocale:"/zh/",extraFields:["状态按钮",`介绍
状态按钮是提供类按钮多状态功能的高阶组件。
常见需求涉及具有多个状态的按钮，这些状态在用户交互时循环。例如，空调控制可能在音量设置之间循环：低 → 中 → 高 → 自动 → 低 → ... 每个状态都需要不同的视觉表示。标准LVGL组件如按钮或图像按钮无法在没有大量自定义代码开发的情况下实现此行为。
状态按钮通过启用多个状态的配置来解决此限制，每个状态支持不同的图像和标签。随着状态的转换，配置的视觉元素会自动更新。
组件结构
状态按钮封装了以下组件：

容器(x1)：为HoC提供背景
图像(x3)：为每个状态显示图像
标签(x3)：为每个状态显示标签
按钮(x1)：处理用户交互，采用透明样式以确保只有图像、标签和背景可见

属性
状态按钮提供以下可配置属性：
状态
配置HoC的状态数量，每个状态支持：

最多3个可配置图像
最多3个可配置标签

当前状态
表示HoC的活动状态。可以修改此值以观察视觉变化。
状态按钮配置
默认情况下，状态按钮显示一个图像和一个标签。要显示其他图像和标签，请右键单击HoC并选择编辑以访问HoC编辑器进行配置修改。
默认状态按钮配置如下所示：

默认设置显示为：

可以通过HoC编辑器进行布局调整，其中封装的组件可以像标准组件一样重新定位。
可以隐藏不需要的组件。相反，可以取消隐藏默认隐藏的组件以启用其他图像和标签。
隐藏的组件被排除在代码生成和构建过程之外，有效地将它们视为不存在。
显示所有组件的完整配置状态按钮如下所示：

相应的设置显示为：

对于带圆角的方形形状等替代样式，请右键单击组件并选择编辑以修改外观：

虽然此示例可能不代表最佳美学效果，但用户可以根据自己的喜好自定义设计。
创建自定义状态按钮后，右键单击将其保存为模板组件以在整个项目中重用。
`]},{title:"标签滑块",headers:[{level:2,title:"介绍",slug:"介绍",link:"#介绍",children:[{level:3,title:"组件结构",slug:"组件结构",link:"#组件结构",children:[]},{level:3,title:"属性",slug:"属性",link:"#属性",children:[]}]},{level:2,title:"滑块标签",slug:"滑块标签",link:"#滑块标签",children:[]},{level:2,title:"配置",slug:"配置",link:"#配置",children:[]}],path:"/zh/docs/anyui/guide/hoc/2_labelslider.html",pathLocale:"/zh/",extraFields:["标签滑块",`介绍
标签滑块是扩展滑块功能的高阶组件，具有可自定义的标签和图像。
以空调控制为例，标签滑块为音量调节提供了优雅的解决方案。当用户拖动滑块时，音量级别相应变化，而突出显示的标签指示当前位置。可以实现视觉指示器来表示音量强度。该组件解决了直观的基于滑块的控制的常见需求。
组件结构
标签滑块封装了以下组件：

容器(x1)：为HoC提供背景
图像(x3)：为每个状态显示图像
标签(x3)：为每个状态显示标签
滑块(x1)：处理用户交互

属性
标签滑块提供以下可配置属性：
状态
配置HoC的状态数量，每个状态支持：

最多3个可配置图像
最多3个可配置标签

当前状态
表示HoC的活动状态。可以修改此值以观察视觉变化。
滑块标签
虽然最多可以配置3个标签，但一个标签作为滑块标签具有半可配置定位。该标签自动与滑块的当前刻度位置对齐。对于垂直滑块，垂直位置自动计算，对于水平滑块，水平位置自动计算。用户只能调整标签与滑块之间的距离。
配置
默认情况下，标签滑块显示两个图像和滑块标签。要显示其他图像和标签，请右键单击HoC并选择编辑以访问HoC编辑器进行配置修改。
默认标签滑块配置如下所示：

相应的设置显示为：

要自定义图像和标签的布局，请右键单击并使用与状态按钮相同的方法进行修改。
显示所有组件的完整配置标签滑块如下所示：

相应的设置显示为：

`]},{title:"数值滑块",headers:[{level:2,title:"介绍",slug:"介绍",link:"#介绍",children:[{level:3,title:"组件结构",slug:"组件结构",link:"#组件结构",children:[]},{level:3,title:"属性",slug:"属性",link:"#属性",children:[]}]},{level:2,title:"滑块标签",slug:"滑块标签",link:"#滑块标签",children:[]},{level:2,title:"配置",slug:"配置",link:"#配置",children:[]}],path:"/zh/docs/anyui/guide/hoc/3_valueslider.html",pathLocale:"/zh/",extraFields:["数值滑块",`介绍
数值滑块是扩展滑块功能的高阶组件，具有可自定义的标签和图像。与标签滑块类似，它通过仅显示一个跟随滑块刻度的单个标签（显示当前值）来区别于为每个刻度位置显示单独标签。
组件结构
数值滑块封装了以下组件：

容器(x1)：为HoC提供背景
图像(x3)：为每个状态显示图像
标签(x3)：为每个状态显示标签
滑块(x1)：处理用户交互

属性
数值滑块提供以下可配置属性：
状态
配置HoC的状态数量，每个状态支持：

最多3个可配置图像
最多3个可配置标签

当前状态
表示HoC的活动状态。可以修改此值以观察视觉变化。
滑块标签
与标签滑块类似，数值滑块具有位于滑块旁边的位置自动计算以与滑块当前刻度对齐的滑块标签，使得位置配置不可用。
配置
默认情况下，数值滑块显示两个图像和一个滑块标签。要显示其他图像和标签，请右键单击HoC并选择编辑以访问HoC编辑器进行配置修改。
数值滑块的外观和设置与标签滑块类似。
`]},{title:"复选框组和单选框组",headers:[{level:2,title:"介绍",slug:"介绍",link:"#介绍",children:[{level:3,title:"组件结构",slug:"组件结构",link:"#组件结构",children:[]},{level:3,title:"属性",slug:"属性",link:"#属性",children:[]}]},{level:2,title:"复选框图像和标签",slug:"复选框图像和标签",link:"#复选框图像和标签",children:[{level:3,title:"图像",slug:"图像",link:"#图像",children:[]},{level:3,title:"标签",slug:"标签",link:"#标签",children:[]}]},{level:2,title:"视频演示",slug:"视频演示",link:"#视频演示",children:[{level:3,title:"3分钟创建复杂复选框组 - 案例1",slug:"_3分钟创建复杂复选框组-案例1",link:"#_3分钟创建复杂复选框组-案例1",children:[]},{level:3,title:"3分钟创建复杂复选框组 - 案例2",slug:"_3分钟创建复杂复选框组-案例2",link:"#_3分钟创建复杂复选框组-案例2",children:[]}]}],path:"/zh/docs/anyui/guide/hoc/4_checkgroup.html",pathLocale:"/zh/",extraFields:["复选框组和单选框组",`介绍
复选框组是提供复选框和单选框组功能的高阶组件，具有自管理状态控制。该组件消除了处理UI状态（如跟踪选中选项）所需的自定义代码。
组件结构
复选框组封装了以下组件：

容器(x1)：配置HoC的背景
复选框图像(x1)：配置选中和未选中状态的图像
图像(x2)：为选项配置图像
复选框标签(x1)：配置选中和未选中状态的文本，允许为选中选项自定义字体或颜色
标签(x2)：为选项配置文本

属性
复选框组提供以下可配置属性：
选项
配置HoC的选项数量，每个选项支持：

最多3个可配置图像
最多3个可配置标签

当前选择
定义HoC的初始状态。
方向
将布局方向配置为水平或垂直。
多选模式
确定是否允许多选：

启用：复选框组行为
禁用：单选框组行为

间隔
配置选项之间的间距。
复选框图像和标签
为选中和未选中状态提供专用图像和标签。
图像
配置选中状态的图像。如果未配置，组件将使用默认图像，如果未指定默认图像则为NULL。
当未配置默认图像时，通常表示不需要该图像，应将其隐藏。
标签
配置选中和未选中状态的文本样式，例如选项被选中时的文本颜色和字体。如果未配置，组件将使用默认标签样式。
视频演示
3分钟创建复杂复选框组 - 案例1

3分钟创建复杂复选框组 - 案例2

`]},{title:"抽屉",headers:[{level:2,title:"介绍",slug:"介绍",link:"#介绍",children:[{level:3,title:"打开/关闭状态",slug:"打开-关闭状态",link:"#打开-关闭状态",children:[]},{level:3,title:"动画控制",slug:"动画控制",link:"#动画控制",children:[]},{level:3,title:"定位",slug:"定位",link:"#定位",children:[]},{level:3,title:"事件处理",slug:"事件处理",link:"#事件处理",children:[]}]}],path:"/zh/docs/anyui/guide/hoc/5_drawer.html",pathLocale:"/zh/",extraFields:["抽屉",`介绍
抽屉是提供可折叠容器以显示和隐藏内容的高阶组件。典型用例涉及实现导航菜单。
抽屉功能作为容器组件，允许标准的拖放操作来添加子组件。
抽屉组件提供以下高级功能：
打开/关闭状态
组件支持两种状态：

打开：内容可见
关闭：内容隐藏

动画控制
可以配置过渡动画，并可自定义打开和关闭操作的持续时间参数。
定位
抽屉可以定位在屏幕的任意四个边缘：

左侧
右侧
顶部
底部

事件处理
内置事件机制支持对抽屉打开状态的编程控制。
有关详细实现指南，请参考通信命令和事件。
`]},{title:"状态栏",headers:[{level:2,title:"介绍",slug:"介绍",link:"#介绍",children:[]},{level:2,title:"使用",slug:"使用",link:"#使用",children:[]},{level:2,title:"状态栏与全局状态栏",slug:"状态栏与全局状态栏",link:"#状态栏与全局状态栏",children:[]},{level:2,title:"通信命令和事件",slug:"通信命令和事件",link:"#通信命令和事件",children:[]}],path:"/zh/docs/anyui/guide/hoc/6_statusbar.html",pathLocale:"/zh/",extraFields:["状态栏",`介绍
状态栏是提供状态显示区域的高阶组件，用于文本元素（如当前时间）或图标指示器（如WiFi和电池状态）。
使用
右键单击状态栏组件以配置文本和图标元素的事件。默认配置包括：

配置为接收时间更新的标签
配置为接收电池状态更新的图标
配置为接收蓝牙状态更新的图标

状态栏与全局状态栏
状态栏有两种类型：


本地状态栏
如果你从控件栏将状态栏组件拖放到某个屏幕中，它将成为本地状态栏。对状态栏所做的更改只会影响放置它的那个屏幕。


全局状态栏
如果你通过屏幕属性面板启用状态栏，它将成为全局状态栏。对状态栏所做的更改将影响所有屏幕。更多信息请参见全局组件。


通信命令和事件
状态栏支持在屏幕设置期间初始化图标状态的命令。
有关综合实现详情，请参考通信命令和事件。
`]},{title:"导航栏",headers:[{level:2,title:"介绍",slug:"介绍",link:"#介绍",children:[]}],path:"/zh/docs/anyui/guide/hoc/7_navigatebar.html",pathLocale:"/zh/",extraFields:["导航栏",`介绍
导航栏是屏幕管理系统的一部分的高阶组件，提供导航功能以返回到上一个屏幕。
必须启用屏幕管理才能使用导航栏组件。禁用时，该组件在组件栏中将不可见。
如果启用屏幕管理并在任何屏幕中实现导航栏，随后禁用屏幕管理将使导航栏失效。
有关综合配置详情，请参考屏幕管理。
`]},{title:"高阶组件",headers:[{level:2,title:"架构概述",slug:"架构概述",link:"#架构概述",children:[]},{level:2,title:"组件目录",slug:"组件目录",link:"#组件目录",children:[{level:3,title:"交互控制组件",slug:"交互控制组件",link:"#交互控制组件",children:[]},{level:3,title:"输入和选择组件",slug:"输入和选择组件",link:"#输入和选择组件",children:[]},{level:3,title:"导航和布局组件",slug:"导航和布局组件",link:"#导航和布局组件",children:[]}]},{level:2,title:"实现指南",slug:"实现指南",link:"#实现指南",children:[]},{level:2,title:"集成工作流",slug:"集成工作流",link:"#集成工作流",children:[]},{level:2,title:"实现最佳实践",slug:"实现最佳实践",link:"#实现最佳实践",children:[]}],path:"/zh/docs/anyui/guide/hoc/",pathLocale:"/zh/",extraFields:["高阶组件",`高阶组件 (HoC)
高阶组件代表复杂的复合架构，它们封装了多个LVGL组件，具有预定义的行为模式和交互。这些组件为常见的UI模式提供工程化解决方案，同时保持可配置性和可扩展性。
架构概述
HoC在基础LVGL组件之上实现抽象层，提供：

封装行为：通过内部状态管理处理复杂的交互逻辑
一致接口：标准化的外观和行为模式
开发效率：减少标准UI模式的实现时间
配置灵活性：全面的自定义选项，同时保持架构完整性

组件目录
交互控制组件

状态按钮 - 具有视觉反馈机制的多状态按钮实现
标签滑块 - 带有集成值显示功能的滑块组件
值滑块 - 带有滑块控制界面的数字输入组件

输入和选择组件

复选框组 - 分组的复选框和单选按钮控制系统

导航和布局组件

抽屉组件 - 滑出式导航面板实现
状态栏 - 系统状态显示组件架构
导航栏 - 主导航界面组件

实现指南
高阶组件推荐用于以下用例：

标准界面模式：实现已建立的UI范例，如导航系统
复杂状态管理：需要复杂状态处理的多步骤用户交互
设计系统一致性：在应用程序模块中保持统一的设计模式
快速开发：加速标准界面组件的开发周期

集成工作流

在组件面板中识别合适的HoC组件
使用拖放操作将组件部署到设计画布上
通过属性检查器配置组件参数
应用自定义样式以符合应用程序设计要求

每个HoC都包含全面的技术文档，涵盖实现示例、参数规范和自定义程序。
实现最佳实践

组件选择：选择与功能需求和用例精确匹配的HoC
配置策略：利用自定义参数，同时保持可用性和可访问性
集成测试：验证HoC在目标应用程序上下文和用户工作流中的行为
性能优化：监控复杂HoC实现的资源利用和渲染性能

有关详细的实现指导，请参阅HoC技术规范，其中涵盖架构模式和自定义程序。
`]},{title:"布局",headers:[{level:2,title:"弹性布局（Flex Layout）",slug:"弹性布局-flex-layout",link:"#弹性布局-flex-layout",children:[{level:3,title:"弹性布局配置步骤",slug:"弹性布局配置步骤",link:"#弹性布局配置步骤",children:[]},{level:3,title:"弹性布局示例",slug:"弹性布局示例",link:"#弹性布局示例",children:[]}]}],path:"/zh/docs/anyui/guide/advanced/layout.html",pathLocale:"/zh/",extraFields:["布局",`布局
弹性布局（Flex Layout）
弹性布局是一种强大的布局系统，能够创建灵活且响应式的用户界面。
当前，有两种类型的组件支持弹性布局：

Container
Screen 本身

弹性布局配置步骤

点击 Screen 或 创建一个新 Container 组件
将 layout 属性设置为 flex
配置 flex flow, main align, track align 属性
添加行/列内边距以调整子组件之间的间距
使用基于百分比的尺寸确保子组件能够自适应容器大小
如果子组件有固定尺寸，则可以将 Container 组件的尺寸设置为 Auto 以适应内容


弹性布局示例
以下示例展示了使用嵌套 Container 组件实现的弹性布局。
按钮、下拉菜单和复选框会自动在容器内居中，无需设置明确的位置。

`]},{title:"动画",headers:[{level:2,title:"概览",slug:"概览",link:"#概览",children:[]},{level:2,title:"新建动画",slug:"新建动画",link:"#新建动画",children:[]},{level:2,title:"关键帧",slug:"关键帧",link:"#关键帧",children:[]},{level:2,title:"播放设置",slug:"播放设置",link:"#播放设置",children:[]},{level:2,title:"播放动画",slug:"播放动画",link:"#播放动画",children:[]},{level:2,title:"在预览中检查动效",slug:"在预览中检查动效",link:"#在预览中检查动效",children:[]},{level:2,title:"版本差异",slug:"版本差异",link:"#版本差异",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/animation.html",pathLocale:"/zh/",extraFields:["动画",`在 anyui-LIVE 里，组件的属性可以随时间变化，组件事件也能触发这些变化。本文介绍动画的编排与播放方式，以及哪些能力取决于项目所选的 LVGL 版本。
概览
动画是整个项目共享的具名资源：同一个动画可以在任意界面中播放，也可以被多个事件反复调用。



概念
指什么
在哪里编辑




动画
一条具名的时间轴，外加重复、延迟、方向等播放选项。
底部面板的 动画 选项卡


轨道
某个组件的某一个属性，例如某个面板的不透明度。
底部面板的 动画 选项卡


关键帧
轨道上的一次数值变化：何时开始、持续多久、从哪个值变到哪个值、用什么缓动。
底部面板的 动画 选项卡


内联动画
直接写在事件操作里的单个属性动画。
检查器的 事件 选项卡


屏幕切换动画
项目切换屏幕时所用的过渡动画。
检查器的 事件 选项卡



新建动画

打开底部面板的 动画 选项卡。若已有目标组件，先在画布上选中它。
点击 动画 列表上方的 +（新建动画）。面板分为三部分：左侧是动画列表，中间是时间轴，右侧是编辑选项。
新建的动画自带一条轨道：所选组件的 X 坐标在 300 毫秒内从 0 移到 100。若当时选中的是界面，或未选中任何组件，则使用项目中的第一个组件。随后在 轨道 1 下修改该轨道的组件和属性。
点击 添加关键帧 增加一段变化，再设置 起始时间（毫秒）、计时方式、起始值 与 结束值，以及 缓动曲线。
在 播放设置 下设置整个动画的播放选项。
如需更改其他组件或属性，点击 添加轨道；若同一条属性上要增加一段变化，点击 添加关键帧。动画列表会在名称旁标出每条动画的规模，例如 2 条轨道 · 800 毫秒，无需展开即可了解大致情况。
先到预览中查看效果，再用代码查看器确认它在导出代码中的呈现方式。

关键帧
每个关键帧描述一次变化：



字段
含义




起始时间（毫秒）
这一段从何时开始，以动画起点为零点计时。


计时方式
选择固定时长时，该段持续完整的时长（毫秒）；选择按速度时，按速度（单位/秒）播放，时长由系统计算并显示为推导时长（毫秒）。


起始值 / 结束值
属性变化的起点与终点。用 取值方式 决定写法：数值 或 颜色 直接填值，C 表达式 填导出代码里原样使用的表达式，当前值 表示播放那一刻组件持有的值。


缓动曲线
变化的形态：Linear、Ease In、Ease Out、Ease In Out、Overshoot、Bounce、Step，另有 24 条内置 CSS 曲线。



需要注意：

一条轨道只动一个属性，同一条轨道上的两个关键帧不能在同一时刻开始；若确实发生重叠，面板会给出警告。
按速度 计时的关键帧必须写出明确的 起始值 与 结束值：当前值 和 C 表达式 只能配合 固定时长 使用，因为按速度计算时长时，需要根据两端取值之间的距离计算。
颜色属性要填颜色，数值属性要填数值，填错会由面板指出。
用 C 表达式 写的取值，加上少数没有实时读取接口的属性上的 当前值，只有导出代码才会解析。预览不会推测，而是直接指出无法解析的取值。

播放设置



选项
含义




显示名
动画列表里显示的名称。


代码名
导出代码里使用的名称：仅限字母、数字与 _，不能以数字开头，最长 16 个字符。


重复次数（-1 = 无限）
动画的播放次数，-1 表示无限重复。


重复间隔（毫秒）
每遍播放之间的等待时间。


整体倒放
按相反顺序从结束值播放到起始值。


倒放时长（毫秒）
倒放阶段的持续时间。


倒放延迟（毫秒）
倒放阶段开始前的等待时间。


整体延迟（毫秒）
整个动画开始前的等待时间。


提前应用起始值
一开始播放就把起始值写到组件上，无需等完延迟。



动画还能在开始和结束时执行动作，见 回调 区的 开始时 与 完成时；常见用法是一段过渡结束后显示、隐藏或修改某个组件。编辑器不会检查这两个动作列表，其中的问题会出现在构建选项卡的日志中。
播放动画
动画由组件事件触发，在检查器里配置：

选中组件，打开 事件 选项卡，添加一个事件，例如 短点击。
点击 添加操作，选择 播放动画。
在 动画 字段里选择已创建的动画，该事件行会播放整条时间轴。




操作
作用




播放动画
开始播放。


停止动画
结束播放。指定动画就只停那一个；清空 动画 后它显示为“目标上的全部动画”，也就是停掉该组件正在运行的所有动画。


暂停动画
把正在播放的动画冻结在当前帧。


继续动画
让已暂停的动画继续播放。


定位动画
把已经开始的动画跳到指定的 位置（毫秒），并显示那一帧。



播放动画 也可以不依赖动画资源：选 无（按单个属性内联播放），直接在当前行里设置目标、属性、起始值、结束值、持续时间、延迟、重复次数和缓动曲线。如需快速测试一段动画，这种方式最方便。之后点击 提升为动画，它就变成一个具名动画，既能复用，也能继续添加轨道。
切换屏幕是同样的做法：在 切换屏幕 操作里把 淡入淡出 设成想要的过渡，再设置 持续时间。
在预览中检查动效
进入预览后，动画 选项卡会为选中的动画提供播放控制：

播放、暂停、停止，外加一行状态：空闲、播放中、已暂停、已停止 或 已完成。
头 … 毫秒 是当前播放到的位置；运行 … 毫秒 / … 毫秒 把预览引擎实际运行的跨度与你编排的时长并列显示。
在时间轴上拖动 播放头 可以停在任意一帧，位置会吸附到最接近的 10 毫秒。
缩小、放大、适应宽度 调整时间轴的显示比例。

预览运行期间该面板为只读状态，如需继续编辑，请先停止预览。
版本差异
导出后的项目支持哪些能力，取决于项目的目标 LVGL 版本：



能力
可用情况




整体倒放
各版本均可。


重复播放整个动画
LVGL 9.2.2 及以后。LVGL 8.3.7 上改成每条轨道各自循环。


整体延迟（毫秒）
单轨道单关键帧的动画各版本均可；多轨道或多关键帧的动画需要 LVGL 9.4.0 及以后。


倒放时长（毫秒）
单轨道单关键帧的动画各版本均可；多轨道或多关键帧的动画只有 LVGL 8.3.7 支持。


暂停动画 / 继续动画
各版本均可；例外是单轨道单关键帧的动画，它在 LVGL 8.3.7 与 9.2.2 上暂停不了。在 LVGL 8.3.7 上暂停后继续，会从头重播。


定位动画 与拖动播放头
各版本均可；例外同样是单轨道单关键帧的动画——任何版本都没法给单个动画逐帧定位。


重复次数上限
LVGL 8.3.7 最高 65534，其余版本最高 4294967294；超出的值会在设备端被截断。


24 条 CSS 缓动曲线
仅 LVGL 9.x；七条基础曲线各版本均可。


可动画的属性
绝大多数属性各版本都有。LVGL 8.3.7 缺少外边距、按轴的缩放与斜切、绘制长度、分层不透明度和渐变不透明度，这些要用 LVGL 9.x。


Transform Zoom
唯一反过来的属性：只有 LVGL 8.3.7 有，LVGL 9.x 已经把它拆成缩放与斜切。



切换版本时，anyui-LIVE 会留下你已经编排好的内容，同时说明当前版本无法表达的部分：轨道用到了该版本没有的属性，时间轴会把这条轨道标注出来；这类属性和不支持的缓动曲线也会写进问题选项卡，导出前就能看到。
预览 播放的动画与导出项目一致，除了“关键帧”一节提到的取值写法，以及少数预览引擎暂不支持的选项——整体倒放、整体延迟，还有暂停单轨道单关键帧的动画。如果你正在检查的动画用到这些选项，问题选项卡会指出具体动画以及预览无法支持的部分，而导出的代码仍按上表执行。
相关指南

检查器 - 组件的事件与操作。
预览 - 运行项目并检查动效。
动态 LVGL 版本 - 决定可用能力的目标版本。
代码生成 - 动画如何进入导出代码。

`,"anyui-LIVE"]},{title:"代码生成",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"生成的输出",slug:"生成的输出",link:"#生成的输出",children:[]},{level:2,title:"导出",slug:"导出",link:"#导出",children:[]},{level:2,title:"配置选项",slug:"配置选项",link:"#配置选项",children:[]},{level:2,title:"集成方式",slug:"集成方式",link:"#集成方式",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/codegen.html",pathLocale:"/zh/",extraFields:["代码生成",`代码生成把画布中的设计转换成可在目标设备上运行的 C 源代码。本指南介绍代码生成的功能、配置选项与集成方式。
概述
在编辑器中完成界面设计后，anyui-LIVE 会生成界面实现，并把转换后的资源写入 generated/ 输出目录。生成的代码自成一体，可以直接集成到项目中使用。
本文只介绍生成流程本身，涉及的资源定义见图片指南与字体库指南。
生成的输出
代码生成会输出以下内容：



输出
描述




界面源文件
实现每个界面以及 setup_ui() 入口的 C 文件，位于 generated/。


资源源码
转换后的图片与字体，位于 generated/。


图片文件
来源类型为文件路径的图片所对应的文件本身，按路径去掉盘符后的位置写出，例如 S:images/logo.png 对应 images/logo.png。


头文件
界面、组件以及生成变量的声明。


自定义事件文件
custom/custom_event.h 与 custom/custom_event.c，用于编写你自己的事件声明与处理逻辑。


项目文件
位于导出根目录，例如 Makefile、lv_conf.h，以及在对应版本中设置窗口尺寸的 main.c。



大部分输出都由工具自动生成。通常不应手动修改 generated/ 下的文件，而应回到编辑器修改设计后重新生成。真正由你编写的是另外四份文件：custom/custom_event.h、custom/custom_event.c、lv_conf.h 与 main.c，各自的保留规则见用户自定义代码。
导出时，anyui-LIVE 会先重新生成源码，因此输出始终对应当前设计。在桌面应用中，这也会同步清理项目文件夹中过期的生成文件，避免已删除的界面、字体与图片继续参与编译。
导出

网页版 - 导出 会重新生成源码包，并下载以项目名、目标版本与导出时间命名的 ZIP 压缩包。
桌面应用 - 导出 会把文件直接写入目标版本对应的导出文件夹，无需解压 ZIP。参见设置与桌面应用。

桌面应用还可以编译导出的代码并运行模拟器，参见模拟器。
来源类型为文件路径的图片，导出时按文件本身写出：文件放在生成源码旁边，文件夹里已有的同名文件不会被覆盖，只会在完成信息里列出。同目录下的 lv_conf.h 会注册文件磁盘，并按设计中以文件读取的图片格式开启对应解码器；你已经改过的头文件只逐项修正，不会整份替换。详细规则见文件路径来源。
配置选项
代码生成的行为由项目配置控制：



选项
描述




分辨率
生成界面布局时使用的目标分辨率。


色深
随项目保存，用于运行时配置（8 位、16 位或 32 位）。图片按该色深读取：固件解码其版本支持的格式，无法解码的会报出问题而不是画在画布上。


LVGL 版本
生成代码时使用的 LVGL 版本。


默认图片来源 / 外部文件路径前缀
新建图片来源按哪种读法处理，以及文件路径写入哪个文件夹。


导出文件夹
仅桌面应用：各版本写入生成源码的位置。



上述选项的配置位置见项目设置。
集成方式
生成代码通过以下入口与系统集成：

setup_ui() - 在你的应用中调用它，初始化界面。
generated/ - 将这些文件复制到你的项目构建中。

将生成代码迁移到目标设备就是围绕这些入口展开的，具体步骤见移植指南。
相关指南

图片 - 图片资源的转换方式。
字体库 - 字体库的转换方式。
工作区 - 创建并配置项目。
概览 - 代码生成所处理的界面。
代码查看器 - 在编辑器中阅读生成的源码。
预览 - 预览执行的生成代码。
移植 - 将生成代码集成到目标项目中。
用户自定义代码 - 哪些文件归你编写，导出又如何保留其中的改动。
模拟器 - 在本地运行生成的代码。

`,"anyui-LIVE"]},{title:"用户自定义代码",headers:[{level:2,title:"代码写在哪里",slug:"代码写在哪里",link:"#代码写在哪里",children:[]},{level:2,title:"调用函数",slug:"调用函数",link:"#调用函数",children:[]},{level:2,title:"lv_conf.h",slug:"lv-conf-h",link:"#lv-conf-h",children:[]},{level:2,title:"main.c",slug:"main-c",link:"#main-c",children:[]},{level:2,title:"恢复编辑器生成的文件",slug:"恢复编辑器生成的文件",link:"#恢复编辑器生成的文件",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/custom-code.html",pathLocale:"/zh/",extraFields:["用户自定义代码",`导出工程的大部分内容由设计生成，手工修改这些生成文件并不能解决问题，需要回到编辑器改设计后重新生成。只有三处例外，它们就是留给你自己写代码的地方，而下一次导出对各自的保留规则并不相同。生成产物的整体结构见代码生成。
下面说的都是桌面应用把文件写入项目文件夹的情形；网页版每次下载的都是全新的 ZIP 压缩包，自己的改动需要手工合并回去。
代码写在哪里



位置
写什么
下一次导出如何处理




custom/custom_event.h、custom/custom_event.c
调用函数事件动作要调用的函数。
只补上设计新增调用所需的声明与空函数体，其余内容不动。


lv_conf.h
项目设置管不到的固件特性，例如驱动、解码器、字体、日志与内存。
只修正编辑器负责的那几个宏，并按设计中的资源需要打开对应开关。


main.c
启动阶段的自定义代码，写在你需要它执行的时机。
只修正传给 hal_init(...) 的显示尺寸；LVGL 8 连这一处也不会改动。



调用函数
调用函数是一种事件动作。在检查器的事件标签页中，为事件添加动作并选择调用函数，再填写要调用的函数名。函数名必须是合法的 C 标识符，生成代码会原样使用；生成的事件处理函数会把收到的事件对象作为参数传给你的函数：
handle_custom_click(event);

函数需要你自己实现，写在 custom/custom_event.c 中。导出时，工具会在 custom/custom_event.h 中加上声明，并在声明下方生成一个空函数体，前后各有一行标记注释。因此即使你还没有实现这个函数，工程也能编译通过：
/* anyui:preserve begin handle_custom_click */
void handle_custom_click(lv_event_t * event) {
    (void)event;
}
/* anyui:preserve end handle_custom_click */

函数体由你填写，之后的每次导出都会保留这段实现。合并只做追加：设计新增了哪些调用，就补上哪些函数，已有内容不会被重写、调整顺序或删除。anyui:preserve 标记注释是工具区分你的代码与它生成的骨架的依据，请勿删除。你在这两个文件中另外加入的内容，例如辅助函数或额外的 #include，同样原样保留。custom/ 目录与 generated/ 目录并列，并不嵌套在其中，生成前清理失效文件的那一步也不会涉及这里。
lv_conf.h
这份位于项目根目录的头文件决定固件的编译配置：显示与输入驱动、图片解码器、字体、日志级别、内存大小等。其中的开关由你决定，导出不会替换这份文件，只会修正归编辑器负责的那几行：



导出负责的值
生效范围




色深
所有目标版本。


显示宽度与高度
仅 LVGL 8，LVGL 9 的尺寸写在 main.c 中。


原生像素格式
仅 9.6.0，该版本的像素格式需与色深成对设置。


文件磁盘与图片解码器
仅当设计用到时，规则见文件路径来源。



其余字节一律按文件现状保留，注释也不例外，即使用非 UTF-8 编码保存的头文件也不会因此被改写。在项目设置中修改分辨率或色深之后，下一次导出只更新对应的几个值，其他内容一概不动。
main.c
入口文件负责初始化 LVGL、初始化模拟器的显示，并加载第一个界面。设计中没有对应设置的启动代码，就按它需要执行的时机写在这里：开发板需要先准备时钟，就写在 lv_init() 之前；需要向 LVGL 登记的内容，就写在 lv_init() 之后、界面搭建之前；显示相关的准备，写在 hal_init(...) 调用的前后；界面启动时要读取的状态，写在 setup_ui() 之前。这份文件沿用了模拟器的常见分段注释——INCLUDES、DEFINES、TYPEDEFS、STATIC PROTOTYPES、GLOBAL FUNCTIONS，自己的声明与辅助函数放进对应段落即可。
这些改动都会被保留，因为导出在这份文件里只负责一个值：

LVGL 9 - 把 hal_init(...) 调用中的两个数字改成项目的分辨率。无论这个调用写在文件的哪个位置、带着什么参数，修正都能找到它，在 main() 中挪动位置或改用自定义参数都不受影响。若文件里既找不到这个调用，也没有可供插入的 lv_init()，导出会在结果中说明，而不会自行猜测插入位置。
LVGL 8 - 不作修改。该版本的尺寸取自 lv_conf.h，入口文件调用的是无参数的 hal_init()，因而完全保留你保存的样子。

如果这份文件明显属于另一个 LVGL 版本（例如你切换过目标版本），导出会放弃这次修正：保留你的文件，并在结果中说明原因，而不去修改一份当前目标版本无法编译的文件。
恢复编辑器生成的文件
正因为 lv_conf.h 与 main.c 只被修正、不被替换，项目文件夹里的文件仍可能与编辑器当前的生成结果不一致：头文件被其他工具改过，入口文件的 #include 与模拟器不再匹配。在桌面应用中，设置 → 项目 → 代码 面板的“构建文件”一行提供重新生成：工具会先把文件夹中的现有文件与将要写出的内容比对，再按项目当前设置写回生成的文件：

内容已经一致的文件不做改动。
只要文件里有你自己的改动，替换前就会在同目录保留一份带时间戳的 .bak 备份，你可以对照两份文件合并改动。
Makefile 同样会被重写，且不留备份；自己的构建扩展请写在 custom/custom.mk 中，生成的 Makefile 都会包含它。
之后的首次构建会重新编译全部内容，因为文件夹中已有的目标文件是按刚刚替换掉的头文件编译的。

只有这一步会做备份。如果自己删除了其中某个文件，下一次导出只会重新生成一份，原有内容不再保留。
相关指南

代码生成 - 生成器输出哪些文件，输出到哪里。
移植 - 把生成代码接入目标工程。
图片 - 需要 lv_conf.h 开启文件磁盘的文件路径来源。
模拟器 - 按这些文件的配置构建并运行工程。
事件流总览 - 查看调用这些函数的事件处理。
设置 - “构建文件”一行所写入的导出文件夹。

`,"anyui-LIVE"]},{title:"动态显示尺寸变更",headers:[{level:2,title:"动态调整显示尺寸",slug:"动态调整显示尺寸",link:"#动态调整显示尺寸",children:[]},{level:2,title:"响应式布局集成",slug:"响应式布局集成",link:"#响应式布局集成",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/dynamic-display-size.html",pathLocale:"/zh/",extraFields:["动态显示尺寸变更",`项目创建后，显示尺寸并非固定不变：在编辑器中修改项目配置即可调整，其余设计会自动跟随更新。
动态调整显示尺寸
显示尺寸是项目配置的一部分。从工具栏打开设置对话框，在项目分组中修改：



设置项
说明




屏幕宽度
目标显示器的水平分辨率。


屏幕高度
目标显示器的垂直分辨率。



编辑过程中，屏幕预览会显示调整后的分辨率与宽高比。选择保存后，项目中的所有界面与组件都会更新为新的显示尺寸，可立即针对新尺寸验证设计，无需重建或重新导入项目。
响应式布局集成
调整显示尺寸时，配合弹性布局使用效果最佳。容器启用布局后，子组件按布局规则自动定位，不再固定于某个坐标，界面因此能自适应新尺寸。
配合响应式布局后，设计可以：

自动适配设备尺寸的变化。
设备尺寸变化时无需重做整个界面：布局会按新的显示尺寸调整，同时保持界面的可用性与视觉一致性。

相关指南

设置 - 配置项目的屏幕宽度与高度。
布局 - 使用弹性布局排列子组件，使界面适配尺寸变化。
重置屏幕尺寸 - 设计时重置屏幕的显示尺寸。
预览 - 按配置的显示尺寸验证设计。
动态 LVGL 版本 - 因版本而异的能力，含实时显示尺寸调整。
工作区 - 创建项目时配置的显示尺寸。

`,"anyui-LIVE"]},{title:"动态 LVGL 版本",headers:[{level:2,title:"支持的版本",slug:"支持的版本",link:"#支持的版本",children:[]},{level:2,title:"选择目标版本",slug:"选择目标版本",link:"#选择目标版本",children:[]},{level:2,title:"切换版本",slug:"切换版本",link:"#切换版本",children:[]},{level:2,title:"自动适配",slug:"自动适配",link:"#自动适配",children:[]},{level:2,title:"版本差异",slug:"版本差异",link:"#版本差异",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/dynamic-lvgl-version.html",pathLocale:"/zh/",extraFields:["动态 LVGL 版本",`anyui-LIVE 支持多个 LVGL 版本，所选版本可与固件使用的版本保持一致，便于针对该版本进行设计和验证。
支持的版本
项目目标版本为以下精确版本之一：



版本
说明




8.3.7
LVGL 8.x 系列。


9.2.2
LVGL 9.x 系列。


9.3.0
LVGL 9.x 系列。


9.4.0
LVGL 9.x 系列。


9.5.0
LVGL 9.x 系列。


9.6.0
LVGL 9.x 系列。



选择目标版本
目标 LVGL 版本在工作区创建项目时配置，之后也可以在设置中修改。目标版本是用于预览渲染与 C 代码生成的版本。
切换版本
编辑器的工具栏提供运行时版本选择器，可随时切换版本。切换后，编辑器会按新选定的版本重新加载设计：过程中显示加载指示，出错则提示以便重试，预览也会按新版本重新运行。
自动适配
anyui-LIVE 会自动适配所选的 LVGL 版本。编辑器中可用的属性、样式与事件始终对应当前激活的版本，你只会看到该版本支持的内容，无需逐一了解各版本的 LVGL API。
版本差异
不同 LVGL 版本提供的能力各不相同，API 可能也不同，但 anyui-LIVE 会自动处理这些差异。无法自动处理的差异会明确提示。
相关指南

工作区 - 创建项目时配置目标版本。
设置 - 修改项目的目标版本。
概览 - 工具栏中的版本选择器。
预览 - 按当前激活的版本运行项目。
重置屏幕尺寸 - 设计时重置屏幕的显示尺寸。

`,"anyui-LIVE"]},{title:"字体库",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"字体库管理",slug:"字体库管理",link:"#字体库管理",children:[{level:3,title:"字体库设置",slug:"字体库设置",link:"#字体库设置",children:[]}]},{level:2,title:"字体库转换选项",slug:"字体库转换选项",link:"#字体库转换选项",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/font-library.html",pathLocale:"/zh/",extraFields:["字体库",`本指南介绍 anyui-LIVE 中的字体库管理与字体相关功能。
概述
anyui-LIVE 区分两个相关概念：



术语
定义




字体
由你导入的字体文件（*.ttf、*.otf 或 *.woff），通常包含某个语言的完整字符集，如英文或中文。


字体库
只包含设计所需部分字符的专用库，会转换为 C 源数组并嵌入生成的固件。



仅导入字体文件还不足以渲染文字：还需创建字体库，指定所用的字体文件和设计需要的字符。字体文件在资源管理中导入。
资源概念参见图片指南，资源处理流程参见代码生成指南。
字体库管理
字体库在字体库视图中管理：

在资源视图中导入字体文件，参见资源管理。
点击视图栏中的字体库按钮，打开字体库视图。
创建字体库。


字体库设置



设置
描述




库名称
字体库的名称；也是生成字体变量名的一部分。


字体资产
此库使用的字体文件。请先在资源管理中导入字体文件。


字号
生成字体库时使用的字号。


Bpp
生成的字体的每像素位数。


字符
字体库中包含的预设字符。


范围
字体库中包含的字符范围。


符号
字体库中包含的额外字符。


标志
字体转换的额外选项。默认值为 --no-compress --no-prefilter。



多数项目只需关注以下几项：

库名称 - 使用有意义的名称。
字体资产 - 选择正确的字体文件。
范围/符号 - 至少其中一项不能为空。

其余选项不熟悉时，保持默认值即可。

注
标志 选项控制 LVGL 的字体转换：

--no-compress：关闭字体压缩。
--no-prefilter：关闭字体预过滤。


字体库转换选项
生成阶段会把字体库转换为字形位图表。关键转换选项：

Bpp（每像素位数） - 取值较低（如 1 或 2）时内存占用小，但抗锯齿质量下降；取值较高（如 4）质量更好，内存也随之增加。
范围 - 只包含界面实际用到的字符码，让字体表保持精简。
符号 - 补充不在连续范围内的字形，如图标。

精简字符集是压缩字体库 ROM 占用最有效的手段。生成的字体代码如何进入构建，参见代码生成指南。

注意
请确认你导入和使用的每个字体都已获得相应授权，相关责任由你自行承担。

相关指南

资源管理 - 导入字体库所需的字体文件。
图片 - 与字体库一同管理位图资源。
概览 - 在画布上应用排版属性。
预览 - 在生成前验证字体渲染。
代码生成 - 字体库如何成为生成代码。
移植 - 目标设备上的内存与配置。
模拟器 - 在本地机器上运行应用程序。

`,"anyui-LIVE"]},{title:"全局样式",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"使用指南",slug:"使用指南",link:"#使用指南",children:[]},{level:2,title:"注意事项",slug:"注意事项",link:"#注意事项",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/global-style.html",pathLocale:"/zh/",extraFields:["全局样式",`全局样式存放整个项目共用的样式取值。颜色、字号、排版这类反复出现的设置只需定义一次，不必逐个组件重复填写。本文介绍它的概念、设置方法和使用时的注意事项。
概述
项目里的样式总在重复：许多面板用同一个背景色，许多标签用同一个文字颜色。没有全局样式时，这些取值要在检查器里逐个组件填写，更换主题时也要逐个修改。
全局样式为单个组件属性提供共用的取值，优先级低于组件自身的设置：



来源
作用范围
在哪里修改




全局样式
整个项目共用的取值
全局样式视图（见下文）


组件属性
单个选中组件自己的取值
检查器



适用场景：

所有界面保持一致的视觉风格。
共用取值改一处即可生效，免去逐个组件修改。
多个界面复用同一套外观时，减少重复的属性设置。

使用指南

在工具栏的视图栏中选择 全局样式。
设置共用的样式取值。可编辑的属性跟随当前激活的 LVGL 运行时版本，与检查器保持一致，参见动态 LVGL 版本。
在画布上选中组件，确认共用取值已经生效。
进入预览查看效果，再到代码查看器或代码生成的输出中核对最终取值。

注意事项

不要把 全局样式 视图与设置里的 全局对齐 混为一谈，后者控制的是画布的对齐行为。
组件上显式设置过的属性，优先级高于全局取值；改动全局样式不会覆盖这些组件自己的设置。
文字样式要以能渲染出字形为前提：颜色和字号再合适，字体缺少对应字形也显示不出来，需要先准备好字体库，参见字体库。
生成代码反映的是最终解析出的样式。generated/ 目录由工具自动生成，不要手工修改；要调整样式，请在编辑器中改好后重新生成，参见代码生成。

相关指南

检查器 - 单个组件的属性编辑。
画布 - 在界面上查看样式效果。
字体库 - 文字样式涉及的字体配置。
布局 - 使用弹性布局排列子组件。
动态 LVGL 版本 - 运行时版本决定可用的属性。
代码生成 - 样式如何进入生成代码。

`,"anyui-LIVE"]},{title:"图片",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"导入图片",slug:"导入图片",link:"#导入图片",children:[]},{level:2,title:"图片来源类型",slug:"图片来源类型",link:"#图片来源类型",children:[]},{level:2,title:"哪些位置有来源类型开关",slug:"哪些位置有来源类型开关",link:"#哪些位置有来源类型开关",children:[]},{level:2,title:"文件路径来源",slug:"文件路径来源",link:"#文件路径来源",children:[]},{level:2,title:"图片没有画出来时",slug:"图片没有画出来时",link:"#图片没有画出来时",children:[]},{level:2,title:"图片组件",slug:"图片组件",link:"#图片组件",children:[]},{level:2,title:"优化",slug:"优化",link:"#优化",children:[{level:3,title:"格式转换",slug:"格式转换",link:"#格式转换",children:[]},{level:3,title:"内存考虑",slug:"内存考虑",link:"#内存考虑",children:[]}]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/image.html",pathLocale:"/zh/",extraFields:["图片",`图片是嵌入式界面的核心组成部分。本指南介绍 anyui-LIVE 在设计、代码生成和目标运行时三个阶段中如何处理、优化和使用图片。
概述
anyui-LIVE 把图片作为核心资源：导入项目的图片可供所有界面和组件复用，构建时会自动转换并嵌入固件。
图片处理流程分为三个阶段：

导入 - 从本地文件将图片加入本项目读取的资源。
引用 - 将图片赋值给组件属性。
生成 - 把转换后的资源写入生成代码。

生成的图片代码如何产生，参见代码生成指南。
导入图片
图片在资源视图中导入，支持 PNG、JPG 与 BMP。

PNG 保留透明通道与清晰边缘，仍是界面素材的常用选择。
JPG 对照片或渐变背景的文件最小，但不含透明信息，图片会以一块实心矩形显示。
BMP 不做压缩，三者中体积最大。带压缩的 BMP，或位深不被目标那一代接受的 BMP（9.x 只认 16、24、32 位），固件无法解码，只能作为内建资产编进工程。

导入后，图片即可在资源选择器中使用，能赋值给任意图片组件属性。

注意
请确认你导入和使用的每张图片都已获得相应授权，相关责任由你自行承担。

图片来源类型
界面上的一处图片在 LVGL 中只是一个来源指针，而这个指针有四种读法。因此每个图片属性都以来源类型开关开头：先确定按哪种读法解释，紧接着的那一行编辑的就是这种读法对应的值。



来源类型
组件显示的内容
下方的编辑行




图片资源
资源库中的图片，转换成 C 数组并编译进固件。
从已导入的图片中选择。


文件路径
运行时由固件按盘符打开的文件，例如 S:images/logo.png。
仍是同一个选择器，但选中结果记录成外部文件路径。


符号
LVGL 内置的符号图标，用组件设置的字体绘制。
内置符号图标列表。


文本
由图片组件自身绘制的文本，绘制方式与标签相同。
文本输入框。




四种读法里只有图片资源会把图片编译进固件，其余三种都把它留在固件之外。想让素材以文件形式留在设备上，就选文件路径；想让组件绘制文字而非位图，就选符号或文本。
符号与文本沿用标签的绘制流程，因此选中这两类时，组件的文本样式同样生效：字体、颜色、对齐与字间距。

哪些位置有来源类型开关



图片所在的位置
可选的读法




图片组件
四种全有。


图片按钮
整个组件共用一种读法：图片资源或文件路径。


动画图片
整组帧共用一种读法：图片资源或文件路径。


列表项图标、仪表与刻度的指针图片、各处逐条编辑的图片单元格，以及背景图片这类图片样式属性
逐个位置选择图片资源或文件路径。


未曾改动过类型的位置
跟随工程的默认图片来源；新建的图片组件也从这里起步。



默认来源类型，以及文件路径所在的文件夹，都在设置对话框中配置。复制或粘贴组件时，沿用原件已选定的来源类型。
文件路径来源
文件路径指向设备在运行时读取的图片，而不是编译进固件的字节。路径开头始终是导出工程注册的盘符 S:，其后依次是文件夹与文件名：
S:images/logo.png


文件夹取自工程的「外部文件路径前缀」，在设置对话框里填写。前缀为 images 时，选中的图片会记录成 S:images/&lt;文件名&gt;；留空则放在盘符根目录。前缀只填文件夹名——不含盘符，两端也不要加斜杠。
选择范围仍是资源库。 文件路径这一行打开的是与图片资源行相同的浏览界面，所以每次选中的都是工程已有的图片，而资源库收的是 PNG、JPG 与 BMP；两者的区别仅在于记录下来的值。
实时预览按文件名取图。 预览会挂载 S: 盘，只要工程资源库里存在同名文件，这张图片就会显示。路径落在预览未挂载的盘符上时，画布上什么都不显示，原因会写进问题选项卡，参见底部面板。
导出会带上这个文件。 导出时，图片写到生成源码旁边，位置是去掉盘符后的路径：S:images/logo.png 落到导出文件夹的 images/logo.png；网页版打包 ZIP 时同样带上它。文件夹里已有的同名文件不会被覆盖，导出完成的信息会列出被保留的文件。
固件配置随之就绪。 导出的 lv_conf.h 会注册文件磁盘，并按这些文件需要的格式开启对应解码器（PNG、JPEG 或 BMP）；如果你已经改过自己的 lv_conf.h，工具只逐项修正，不会整份替换。首次导出若新增了这些配置，请随后做一次完整构建——增量构建看不出头文件已经改动。
设备解不出的图，不能当文件来源。 渐进式 JPEG、CMYK JPEG，或被压缩过的 BMP、位深不被目标那一代接受的 BMP（9.x 只认 16、24、32 位），作为内建资产时由主机解码；固件没有对应的解码器，因此这一行会拒绝选中，并说明改导出哪种格式。


注意
较旧的桌面应用无法安全写入这些文件，因为它会覆盖导出文件夹里已有的图片。这种情况下图片文件不会随工程写出，导出信息、构建日志与工具栏都会提示你更新桌面应用后重新导出。

图片没有画出来时
LVGL 遇到自己无法处理的来源时什么都不画，实时预览与设备在这点上表现一致——画面同样留白，原因却各不相同。要分清是哪一种，就打开问题选项卡，可以从合规徽标进入：每条信息都会指出对应的组件或路径，并给出解决办法。



报告内容
处理方式




文件路径缺少盘符
在路径开头加上导出工程注册的盘符 S:。


文件路径盘符无效
盘符只能是大写字母，请改成大写。


文件路径使用了另一个盘符
一个工程只注册一个文件磁盘，请把各处路径统一改用那个盘符。


图片来源含义不明确
首字符落在可打印 ASCII 之外时，LVGL 会把它当作符号图标来读。如果你指的是文件，请加上盘符，或改用带扩展名的图片资源。


字体缺少对应字形
换用能覆盖这些字符的字体库；符号与文本两种来源都受此约束。


预览不渲染
路径落在预览未挂载的磁盘上。请改用 S:，或到导出工程里查看这张图片。


导出未能携带某个文件
资源库里没有与该路径同名的图片。请导入它，或把路径改为工程已有的文件。这条信息只指出路径而不指出组件，因为同一个文件可能被多处引用。



图片组件
放置到界面上的图片，引用的是本项目可读的图片：本项目自己的上传，或共享资源池中的上传，参见资源存储范围。组件有以下关键属性：



属性
描述




来源类型
LVGL 按哪种读法解析来源：图片资源、文件路径、符号或文本。


来源 / 文件路径 / 符号 / 文本
来源的具体值；显示其中哪一行，由所选的来源类型决定。


X / Y
图片在界面中的位置。


宽度 / 高度
显示尺寸。固定时，图片不会被缩放。


透明度
0（完全透明）到 255（完全不透明）。


旋转
旋转角度（度）。


混合模式
与背景合成时使用的混合模式。



组件尺寸与源图片的像素尺寸一致时，图片按原始尺寸显示，不做缩放。如何在画布上编辑这些属性，参见编辑器指南。
优化
优化用于降低目标设备的 ROM 占用与内存开销。
格式转换
生成阶段，anyui-LIVE 会把源图片转换为针对 LVGL 优化的 C 源数组。输出格式在资源设置中配置：

C 数组 - 图片以 C 源数组形式输出，编译进固件。

来源类型为文件路径、符号或文本的图片不会转成 C 数组，见图片来源类型。
内存考虑
图片解码后会在显示期间占用 RAM。目标设备内存不足时，在 lv_conf.h 中增大 LV_MEM_SIZE：
#define LV_MEM_SIZE    (8 * 1024U * 1024U)          /*[bytes]*/

相关指南

资源管理 - 导入图片组件所需的图片。
字体库 - 与图片资源一同管理排版。
概览 - 在画布上分配与编辑图片属性。
检查器 - 图片组件提供的属性行。
设置 - 默认图片来源与外部文件路径前缀。
预览 - 在生成前预览图片渲染效果。
底部面板 - 在问题选项卡查看无法绘制的图片。
代码生成 - 图片资源如何成为生成代码。

`,"anyui-LIVE"]},{title:"布局",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"模式",slug:"模式",link:"#模式",children:[]},{level:2,title:"弹性流向",slug:"弹性流向",link:"#弹性流向",children:[]},{level:2,title:"对齐",slug:"对齐",link:"#对齐",children:[]},{level:2,title:"间距",slug:"间距",link:"#间距",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/layout.html",pathLocale:"/zh/",extraFields:["布局",`布局决定容器组件的子组件如何排列。本指南介绍 anyui-LIVE 提供的布局选项，以及它们在生成的 LVGL 代码中的表现。
概述
任何组件都可以作为布局容器。容器启用布局后，子组件会按布局规则自动排列，而不再固定在某个位置。anyui-LIVE 在画布上实时渲染布局，改动立即可见，预览和生成的代码也会同步体现。
布局设置位于检查器的布局分组中。
模式
模式选项用于选择容器的布局方式：

无 - 子组件手动摆放，不受布局规则影响。
弹性 - 子组件由弹性容器排列。

弹性流向
弹性流向设置弹性容器的方向与换行策略，决定子组件按行、按列还是按对应的换行变体排列：

行 / 行反向
列 / 列反向
行换行 / 行换行反向
列换行 / 列换行反向

对齐
弹性容器有三种对齐选项：

主轴对齐 - 沿主轴（弹性流向的方向）分布子组件：起始、居中、结束、均匀分布、环绕分布或两端分布。
交叉轴对齐 - 沿交叉轴（垂直于流向）对齐子组件。
轨道对齐 - 流向产生多行或多列时，对齐换行后的弹性轨道。

间距

行间距 - 行与行之间的间隔。
列间距 - 列与列之间的间隔。

间距为非负整数，单位为像素。
相关指南

图片 - 为组件分配位图资源。
字体库 - 排版与文本布局。
概览 - 在画布上设计界面。
预览 - 在实时模拟中验证布局。
代码生成 - 布局如何进入生成的 LVGL 代码。
重置屏幕尺寸 - 设计时重置屏幕的显示尺寸。
动态显示尺寸变更 - 适配显示尺寸的变化。

`,"anyui-LIVE"]},{title:"重置屏幕尺寸",headers:[{level:2,title:"设计时",slug:"设计时",link:"#设计时",children:[]},{level:2,title:"预览时",slug:"预览时",link:"#预览时",children:[]},{level:2,title:"约束",slug:"约束",link:"#约束",children:[]},{level:2,title:"内存考虑",slug:"内存考虑",link:"#内存考虑",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/override-screen-size.html",pathLocale:"/zh/",extraFields:["重置屏幕尺寸",`界面有两种尺寸：与目标设备一致的显示尺寸，以及在编辑器中工作时使用的设计尺寸。本指南说明两者的关系。
全文使用同一个示例场景：

显示尺寸：800×480
设计尺寸：800×600
组件摆放：顶部放置一个按钮，底部放置一个圆弧组件

设计时
设计时可以放大界面，容纳更多组件。放大后的尺寸只作用于编辑器内的画布，不影响预览。
本示例中，设计尺寸改为 800×600 后，两个组件都能在画布中完整显示。

预览时
预览时，界面尺寸会设置为项目配置中的显示尺寸。因此预览更贴近真实使用场景——匹配目标设备的分辨率，而不是放大后的设计画布。
布局不变，预览切回显示尺寸 800×480：顶部按钮依然完整可见，底部的圆弧组件只能显示一部分，需要滚动界面才能看全。

约束
屏幕尺寸受支持的最小与最大分辨率限制：宽和高均为 100 到 4096 像素。
内存考虑
界面越大，渲染输出的内存占用越高。目标设备内存不足时，按移植指南在 lv_conf.h 中增大 LV_MEM_SIZE。
相关指南

工作区 - 为项目配置目标显示尺寸。
布局 - 组件在设计画布上的排列。
概览 - 在编辑器中设计界面。
移植 - 目标设备上的内存与配置。
模拟器 - 在本地机器上运行应用程序。
动态显示尺寸变更 - 修改显示尺寸，并用响应式布局适配界面。

`,"anyui-LIVE"]},{title:"模拟器",headers:[{level:2,title:"设置编译环境",slug:"设置编译环境",link:"#设置编译环境",children:[{level:3,title:"Windows",slug:"windows",link:"#windows",children:[]},{level:3,title:"macOS",slug:"macos",link:"#macos",children:[]},{level:3,title:"Linux",slug:"linux",link:"#linux",children:[]}]},{level:2,title:"获取模拟器项目模板",slug:"获取模拟器项目模板",link:"#获取模拟器项目模板",children:[{level:3,title:"桌面应用",slug:"桌面应用",link:"#桌面应用",children:[]},{level:3,title:"手动下载",slug:"手动下载",link:"#手动下载",children:[]}]},{level:2,title:"添加生成的代码",slug:"添加生成的代码",link:"#添加生成的代码",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/simulator.html",pathLocale:"/zh/",extraFields:["模拟器",`若需在本地编译代码并模拟运行，可使用本地模拟器。
有两种搭建方式：让桌面应用自动创建并构建模拟器，或者下载模板后按下面的步骤手动构建。
设置编译环境
本地模拟器依赖编译工具链和 SDL2 库。
Windows


编译工具链
官方提供了 Windows 工具链，可从 tools-for-windows 下载。双击 launch-tools-shell.bat 打开命令提示符，环境变量会自动配置好；在同一个窗口中 cd 到模拟器项目目录，运行模拟器。


SDL2
模拟器项目目录中已内置 SDL2 库，无需单独安装。


macOS


编译工具链
需安装 C/C++ 编译工具链，用于编译模拟器代码。若 macOS 已装有 clang，可跳过此步。


SDL2
可运行以下命令在 macOS 上安装 SDL2：
brew install sdl2



Linux


编译工具链
需安装 C/C++ 编译工具链，用于编译模拟器代码，从所用发行版的包管理器安装即可。


SDL2
可运行以下命令在 Linux 上安装 SDL2：


Ubuntu/Debian
sudo apt install libsdl2-dev libsdl2-image-dev libsdl2-ttf-dev



Fedora
sudo dnf install SDL2-devel SDL2_image-devel SDL2_ttf-devel



其他 Linux 发行版
在所用发行版的包管理器中搜索 SDL2 并安装。




获取模拟器项目模板
桌面应用
在桌面应用中创建项目并选择项目路径后，应用会把与目标版本匹配的模拟器模板复制到该文件夹。模板包含全部支持的版本：8.3.7、9.2.2、9.3.0、9.4.0、9.5.0 与 9.6.0。
手动下载
官方也提供本地模拟器项目模板，可直接取用，参见模拟器项目模板。模板目录以 LVGL 版本命名，例如 v8.3.7 和 v9.2.2。
添加生成的代码

使用桌面应用时，在设置中为目标版本设置导出文件夹，导出后点击工具栏的 构建并运行。应用会直接写入生成的源码，并在底部面板显示构建日志。
手动操作时，从 anyui-LIVE 下载生成的代码，解压后把 generated 目录复制到下载的模拟器模板的版本目录中。

完成以上步骤后，在对应的版本目录下执行以下命令即可运行模拟器：
cd v9.2.2
make &amp;&amp; make run

请使用与项目目标版本一致的目录名，例如 v8.3.7 或 v9.6.0。
`,"anyui-LIVE"]},{title:"符号",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"创建符号",slug:"创建符号",link:"#创建符号",children:[]},{level:2,title:"编辑符号",slug:"编辑符号",link:"#编辑符号",children:[]},{level:2,title:"事件",slug:"事件",link:"#事件",children:[]},{level:2,title:"创建实例",slug:"创建实例",link:"#创建实例",children:[]},{level:2,title:"使用实例",slug:"使用实例",link:"#使用实例",children:[]},{level:2,title:"保存已有实例的符号",slug:"保存已有实例的符号",link:"#保存已有实例的符号",children:[]},{level:2,title:"删除符号",slug:"删除符号",link:"#删除符号",children:[]},{level:2,title:"生成的代码",slug:"生成的代码",link:"#生成的代码",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/symbol.html",pathLocale:"/zh/",extraFields:["符号",`符号是可复用的组件：在符号库中设计一次，即可在界面上放置多份关联副本。修改符号会同步更新所有副本，同时每个副本仍可保留少量自己的差异。
概述



术语
说明




符号
保存在符号库中的组件定义，在独立的画布上编辑。


实例
放置在界面上的符号副本，会跟随符号定义的改动。


成员目标
事件选择器中显示为 &lt;实例&gt;.&lt;子组件&gt; 的引用，用来指向某个已放置实例的直接子组件。



符号适合页眉、卡片、工具栏、按钮等在多个界面重复出现的元素：只需维护一份设计，生成的代码中也只有一个函数，各处外观保持一致。
创建符号

打开导航栏中的符号选项卡（与层级选项卡相邻）。
点击符号库标题栏的新建按钮。编辑器会新建一个空符号，在画布上打开它，并切换到符号编辑模式。
像在界面上一样，向符号中添加组件。
点击符号工具栏中的确认按钮保存定义。

符号库中的操作会立即生效：

重命名 - 点击行上的铅笔图标。
排序 - 拖动行上移或下移。该顺序同时决定符号在组件面板中的排列顺序。
删除 - 见删除符号。

只有符号内部的设计需要保存；重命名、排序和删除在操作时即生效。
编辑符号
在符号库中选中一个符号后，画布会显示它的定义，画布上方的工具栏显示编辑符号及符号名称。名称旁出现橙色小圆点时，表示存在未保存的更改。



按钮
行为




撤销 / 重做
在本次编辑会话中逐步回退或重做更改。


放弃（✕）
放弃未保存的更改并退出编辑，会有确认提示。


保存（✓）
保存定义，并更新所有实例。



只有存在未保存的更改时，放弃和保存按钮才可用。

注
符号编辑不会自动保存。当前定义存在未保存的更改时，切换到其他符号或返回层级选项卡会弹出放弃未保存的更改确认框，确认后恢复到最后保存的版本。符号库操作（重命名、排序、删除）会立即保存到项目中；放弃只影响当前符号的未保存编辑，不会撤销这些操作。

存在未保存的符号草稿时也无法导出：请先保存或点击**✕**放弃，再构建或导出项目。
事件
当前的符号实现把可复用设计和交互归属分开处理：

符号定义负责保存可复用的组件树。
事件只能配置在已放置的实例上，不能直接配置在符号草稿内部。
事件选择器既可以指向实例根组件，也可以指向该实例的直接子组件。

当事件选择器需要访问某个已放置符号的内部组件时，会把它显示为 &lt;实例&gt;.&lt;子组件&gt;，例如 card_1.title。这就是成员目标：它指向的是该实例的一个直接子组件，而不是直接暴露克隆 id。
当屏幕上的其他组件需要改动某个符号实例中的一部分，或者你希望把事件源绑定到该实例的某个直接子组件时，就使用这种方式。

注
当前只支持直接子组件。更深一层的孙子组件不会获得 &lt;实例&gt;.&lt;子组件&gt;.&lt;孙子组件&gt; 这样的路径，同时符号也不支持嵌套。

创建实例
展开组件栏，组件栏中的符号分组列出了所有可放置的符号：

点击图标，会向当前界面或其中的容器添加一个实例。
将图标拖到画布上，可以自行决定落点。

放置的每一份副本都与符号保持关联。需要放置多份时，重复上述任一操作即可。

注
预览模式下组件栏不可操作；符号不支持嵌套，因此不能在符号内部再放置另一个符号。

使用实例
在画布上，实例作为一个整体处理：内部组件处于锁定状态，点击任意部分都会选中该实例；层级树中只显示该实例本身，不展开内部组件。若要修改其内容，请编辑符号本身。
每个实例可以单独设置的属性：



设置
行为




位置
由实例自身决定，不从符号定义继承。


显示名称
只属于该实例，可自由编辑。


标识符
只属于该实例，会用作生成的 C 变量名。


其他分组
在检查器的编辑实例中显示，见下文。



选中实例时，检查器默认折叠这些分组，只显示确定属于该实例的项。检查器上方有两个操作：

编辑符号 - 打开该符号定义的编辑器。
更多操作（…） - 其中的编辑实例会展开其余组件属性。

将某一项改为不同的值后，该值就只属于此实例。这类本地值会一直保留，之后保存符号时也不会被覆盖。
实例存在本地值后，菜单中会出现重置：将符号定义重新应用到该实例，覆盖实例上的本地修改；位置、名称、标识符、子组件与关联关系保持不变。
保存已有实例的符号
保存定义会更新所有实例：

实例上未改动过的值跟随新设计。
实例上改动过的值保留你的取值。
在实例上删除的属性会保持删除状态，之后修改符号也不会把它恢复。
绑定在实例根组件或其实例直接子组件上的事件处理器会跟着实例一起保留。
成员目标会在正常保存定义后继续工作，因为它按“定义里的哪个直接子组件”来解析，而不是按克隆 id 来解析。
如果你删除了某个已有成员目标正在使用的直接子组件，这个目标就会变成不可用状态，需要重新指定。
如果只是重命名了直接子组件，选择器里的显示名会更新；已保存的引用不需要手工改写。

希望某个实例重新跟随符号时，对该实例使用重置。
删除符号
删除符号只会移除符号库中的条目。只要还有实例在使用该符号，编辑器就会拒绝删除，并提示该符号仍在使用和涉及的组件数量。请先删除这些实例，再删除该符号。
生成的代码
每个符号都会在生成结果中成为一个可复用函数，实例直接复用该函数，而不重复设计内容：

每个定义会在 generated/symbols.c 和 generated/symbols.h 中生成 create_symbol_&lt;标识符&gt;(lv_obj_t * parent) 函数。
未做任何改动的实例只生成一次调用及其位置。
存在本地值的实例会生成调用、位置，以及它自己声明的差异。
实例内部的子组件不会单独生成。

当事件目标指向某个已放置符号的直接子组件时，生成代码会把这类引用保持在“该实例的成员”层级上，而不是写成原始克隆 id。这也是为什么事件选择器显示的是 &lt;实例&gt;.&lt;子组件&gt;，以及这类引用能稳定穿过正常的符号保存流程。
每个实例对应的函数都以 create_symbol_ 开头，便于查找；生成文件的组织方式见代码生成。
相关指南

布局 - 在符号内部排列组件。
图片 - 为符号内部组件指定图片资源。
字体库 - 符号内容的排版。
代码生成 - 符号如何变成生成函数。
检查器 - 编辑符号实例、本地覆盖与事件行。
编辑器概览 - 在画布上设计界面。
导航栏 - 界面、层级与符号选项卡。
事件流总览 - 查看符号实例周围的事件关系。
预览 - 验证符号的外观与行为。

`,"anyui-LIVE"]},{title:"国际化",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"使用指南",slug:"使用指南",link:"#使用指南",children:[]},{level:2,title:"注意事项",slug:"注意事项",link:"#注意事项",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/translation.html",pathLocale:"/zh/",extraFields:["国际化",`国际化让同一份设计的界面文案支持多种语言，项目面向不同地区发布时，不必为每种语言复制一套界面。本文介绍它的概念、配置方法和使用时的注意事项。
概述
界面文案因地区而异，同一个标签在中文和英文下的文案并不相同。缺少国际化支持时，每种语言都要各自维护一套界面，设计与维护成本都较高。
国际化把文案内容与当前显示的语言分开处理：



概念
含义




语言
界面文案的一种目标显示语言


文案条目
一条界面文案，按语言分别填写



适用场景：

同一项目面向多个销售地区或不同的设备语言环境。
在编辑器里直接查看某一语言下所有界面的实际文案。
国际化与设计放在一起维护，避免文案另存一处后逐渐与设计脱节。

使用指南

打开国际化配置。
添加项目需要支持的目标语言。
为界面上用到的文案逐条填写各语言的文本。
切换当前语言，逐个界面在预览中核对；预览运行与目标设备相同的生成代码。
为每种目标语言准备好覆盖其字符集的字体库，再到代码查看器或代码生成的输出中确认最终结果。

注意事项

编辑器自身的界面语言是另一项设置（设置 通用分组下的 语言），切换它不会改动项目文案。
每种语言的文案都要有对应的字形。字体文件通常包含某一语言的完整字符集，但仍需构建字体库并挑选实际用到的字符、范围与符号——仅导入字体文件并不能让文字显示出来，参见字体库。
译文往往比原文更长或更宽，容易超出固定尺寸组件的显示范围；请逐界面、逐语言检查排版，必要时用弹性布局调整。
当前语言缺少某条文案时，会回退到其他语言的文案显示，而不会留空。

相关指南

字体库 - 让各语言的字符得以渲染。
布局 - 适配长短不一的译文。
预览 - 用实时渲染核对每种语言。
代码生成 - 文案如何进入生成代码。
动态 LVGL 版本 - 运行时（及语言）版本切换。

`,"anyui-LIVE"]},{title:"移植",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"移植流程",slug:"移植流程",link:"#移植流程",children:[{level:3,title:"UI 代码",slug:"ui-代码",link:"#ui-代码",children:[]},{level:3,title:"lv_conf.h",slug:"lv-conf-h",link:"#lv-conf-h",children:[]}]},{level:2,title:"与外部系统集成",slug:"与外部系统集成",link:"#与外部系统集成",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/Subject/transplant.html",pathLocale:"/zh/",extraFields:["移植",`移植把 anyui-LIVE 生成的输出迁移到目标设备，或集成到现有项目中。本指南介绍迁移步骤与系统集成方式。
概述
anyui-LIVE 专注于 UI 设计，生成的 UI 代码不绑定特定硬件和开发工具（如 Keil），可迁移到任何满足 LVGL 要求的目标设备。
待移植的输出内容见代码生成指南，其依赖的图片与字体资源见图片指南与字体库指南。
移植流程
UI 代码
所有 UI 代码都生成在 generated/ 目录中，包括界面实现和转换后的资源（图片、字体）；导出根目录还会带上 Makefile、lv_conf.h 等项目文件。移植时：

将 generated/ 代码复制到你的项目中。
调用 setup_ui() 初始化界面。
针对目标工具链编译项目。

此代码由工具自动生成，请勿手动修改。
lv_conf.h
为设备固件单独维护一份 lv_conf.h，至少完成以下配置：

以下三项必须配置：

LV_HOR_RES_MAX 和 LV_VER_RES_MAX - 显示分辨率
LV_COLOR_DEPTH - 色深
LV_MEM_SIZE - 内存大小（字节）


配置分辨率

LVGL 8.x 版本：在 lv_conf.h 中配置分辨率

#define LV_HOR_RES_MAX (?) // 水平分辨率
#define LV_VER_RES_MAX (?) // 垂直分辨率


LVGL 9.x 版本：在 hal_init(w, h) 中配置分辨率

hal_init(720, 480); // 配置显示分辨率为 720×480

在 lv_conf.h 中配置色深与内存大小
/** 必需配置 */
#define LV_COLOR_DEPTH 32 // 色深

/* 可用于 lv_mem_alloc() 的内存大小，单位字节 */
#define LV_MEM_SIZE (32 * 1024) // 内存大小 32KB，根据需要调整

在 lv_conf.h 中配置可选项
/** LVGL 组件 */
#define LV_USE_BTN 1 // 启用按钮
#define LV_USE_IMG 1 // 启用图片
#define LV_USE_LABEL 1 // 启用标签
// 按需添加其他组件

/** 按需的可选配置 */
/** LVGL 内置字体 */
#define LV_FONT_MONTSERRAT_8 1 // 1：启用 Montserrat 8px 字体；0：不启用
// 其他 MONTSERRAT 字体大小 ...
#define LV_FONT_MONTSERRAT_48 1 // 1：启用 Montserrat 48px 字体；0：不启用

与外部系统集成
生成代码可集成到现有嵌入式项目中：

应用入口 - 初始化 LVGL（调用 lv_init() 和 hal_init()）后，再调用 setup_ui()。

相关指南

字体库 - 随移植一起使用的字体资源。
工作区 - 项目与导出文件夹的配置位置。
概览 - 要移植的界面。
代码生成 - 生成的输出与入口。

`,"anyui-LIVE"]},{title:"代码查看器",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"使用指南",slug:"使用指南",link:"#使用指南",children:[]},{level:2,title:"注意事项",slug:"注意事项",link:"#注意事项",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/CodeViewer.html",pathLocale:"/zh/",extraFields:["代码查看器",`代码查看器展示当前项目生成的 LVGL 源代码，在集成到固件之前就能直接读到最终实现。本文介绍它的概念、使用方式和注意事项。
概述
anyui-LIVE 会把设计转换成 C 源代码，详见代码生成。代码查看器就是编辑器内查看这份输出的窗口：不必离开编辑器，也不用下载项目，就能查看界面源文件、资源源码、项目文件与头文件。
常见用途：

把设计写入固件之前，先看看它编译成了什么。
对接应用逻辑时，查找界面、组件或生成变量的声明。
确认资源转换生成了预期的资源文件。

生成流程本身（目录结构、配置选项以及 setup_ui() 的接入方式）在代码生成中说明。
使用指南

在工具栏的视图栏中选择 代码。选中后会先构建 LVGL 源码，构建完成后才显示代码。
浏览文件树。它与导出结构一致：generated/ 目录（界面源文件、资源源码与头文件），以及导出根目录下的项目文件，例如 Makefile、lv_conf.h，以及在对应版本中设置窗口尺寸的 main.c。
使用文件树中的搜索框按路径过滤文件，再选择文件查看源码。
需要整个源码包时，使用文档栏的 导出：它会重新生成源码包并导出。网页版下载 ZIP 压缩包；桌面应用把文件写入项目的导出文件夹。
把生成的文件复制到项目构建里，再调用 setup_ui()，参见移植。

注意事项

打开该视图总会先构建 LVGL 源码，大型项目需要一些时间，请等待构建完成，不要反复切换视图。
视图中的内容是自动生成的产物，不要手工修改；需要改动时请修改设计后重新生成，参见代码生成。
生成结果取决于当前激活的 LVGL 运行时版本，切换 运行时版本 后代码随之变化，参见动态 LVGL 版本。
输出遵循项目配置中的分辨率与色深；在设置里改动后，需重新打开视图查看新生成的代码。
预览运行的是同一份生成代码，在代码查看器里看到的差异，在设备上同样会出现。

相关指南

工具栏 - 视图栏与导出命令。
代码生成 - 生成了什么、放在哪里。
预览 - 实时运行同一份生成代码。
移植 - 将生成代码集成到目标项目。
模拟器 - 在本地机器上运行生成代码。
资源管理 - 转换为生成源码的资源。
桌面应用 - 把生成代码导出到本地项目文件夹。

`,"anyui-LIVE"]},{title:"显示图层",headers:[{level:2,title:"什么是显示图层",slug:"什么是显示图层",link:"#什么是显示图层",children:[]},{level:2,title:"各层分别适合放什么",slug:"各层分别适合放什么",link:"#各层分别适合放什么",children:[{level:3,title:"屏幕图层",slug:"屏幕图层",link:"#屏幕图层",children:[]},{level:3,title:"顶部图层",slug:"顶部图层",link:"#顶部图层",children:[]},{level:3,title:"系统图层",slug:"系统图层",link:"#系统图层",children:[]},{level:3,title:"底部图层",slug:"底部图层",link:"#底部图层",children:[]}]},{level:2,title:"什么时候用，什么时候不用",slug:"什么时候用-什么时候不用",link:"#什么时候用-什么时候不用",children:[]},{level:2,title:"在编辑器里怎么做",slug:"在编辑器里怎么做",link:"#在编辑器里怎么做",children:[{level:3,title:"1. 在导航栏里新建图层屏幕",slug:"_1-在导航栏里新建图层屏幕",link:"#_1-在导航栏里新建图层屏幕",children:[]},{level:3,title:"2. 像编辑普通屏幕一样编辑",slug:"_2-像编辑普通屏幕一样编辑",link:"#_2-像编辑普通屏幕一样编辑",children:[]},{level:3,title:"3. 一个图层只放一个屏幕",slug:"_3-一个图层只放一个屏幕",link:"#_3-一个图层只放一个屏幕",children:[]},{level:3,title:"4. 在预览里确认叠放效果",slug:"_4-在预览里确认叠放效果",link:"#_4-在预览里确认叠放效果",children:[]}]},{level:2,title:"使用建议",slug:"使用建议",link:"#使用建议",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/DisplayLayers.html",pathLocale:"/zh/",extraFields:["显示图层",`显示图层用来放那些不属于某一个页面、却又需要一直显示的内容，例如全局背景、常驻状态栏、通用遮罩、悬浮提示。
什么是显示图层
普通页面挂在活动屏幕上，项目切换到别的页面，它就跟着消失了。显示图层则挂在显示器本身，页面在下面换来换去，图层里的内容始终在绘制。
编辑器把一个图层也当成一个屏幕来编辑：这个屏幕的根对象不装载为页面，而是接到对应图层上。所以摆放组件、调整布局、修改样式，都和你平时编辑普通屏幕一模一样。
显示器上一共叠了四层，导航栏就按这个从上到下的顺序列出它们：



图层
位置
适合放什么




系统图层
最上方
必须始终压住一切内容的元素


顶部图层
在页面之上
常驻状态栏、全局悬浮按钮、遮罩


屏幕图层
页面本身
当前页面自己的内容


底部图层
在页面下方
全局背景、装饰底图



这与 LVGL 官方文档 《Screen Layers》 和 《Layers》 的描述一致：顶部图层和系统图层默认透明、不接收点击；底部图层位于活动屏幕下方，默认透明但可以接收点击。
各层分别适合放什么
屏幕图层
屏幕图层放的就是项目的普通页面，承载当前装载的那个屏幕，项目一跳页它就换掉。
适合放：

单个页面自己的布局
页面里的按钮、列表、表单、图表
只属于这个页面的标题、文字、图片
需要跟着页面一起进出场的内容

一块内容如果只在某个页面用到，不需要跨页面常驻，就放在屏幕图层。
顶部图层
顶部图层画在活动屏幕之上，每个页面都能看到它，因此适合放跨页面复用、但仍属于产品界面的内容。
适合放：

顶部导航栏、标题栏、标签栏
全局悬浮按钮
弹窗宿主、盖住页面的遮罩
多个页面共用的提示条、状态栏

图层自己的根对象不接收点击，所以空白区域的点击会落到下面的页面上，而你放到图层上的组件照常响应。正因为这样，一个图层就能同时担当遮罩或弹窗宿主。
需要注意：

图层根不可滚动，需要滚动才能看完的内容别放上来。
它默认透明，不会自己挡住下面的页面。
给它填了背景色，就要同时设置背景不透明度，否则它仍然是透的。

系统图层
系统图层画在顶部图层之上，优先级最高。LVGL 官方给的典型例子是鼠标光标——这类元素必须永远在所有内容上面。
适合放：

光标、触控指示器
系统级提示
必须压住全部业务界面的紧急覆盖层
性能读数一类的调试浮层

只是&quot;希望固定显示&quot;的内容，放顶部图层就够了；确实要压住一切时才用系统图层。
需要注意：

和顶部图层一样，它的根对象不可滚动、不接收点击。
它默认透明，但放进去的东西会盖在所有业务界面之上。
普通业务内容不要放到这一层。

底部图层
底部图层在活动屏幕下方，只有 LVGL 9.x 目标版本才有。LVGL 文档特别提到：只有当前屏幕的背景不是完全不透明时，底部图层才露得出来。
适合放：

全局背景图
固定的装饰底板
需要通过半透明页面透出来的背景
跨页面共用的底纹、氛围层

需要注意：

当前页面画了完全不透明的背景，底部图层的内容就根本看不见，设计时要提前想到。
它不可滚动，但会接收点击。
8.x 目标版本的新建图层菜单不会提供这一层。如果项目里仍有屏幕占着底部图层，问题面板会报不支持的显示图层：预览按普通页面显示这个屏幕，导出时拒绝构建它。
用它放背景，不要放那些一定要稳定露出的前景交互元素。

什么时候用，什么时候不用
适合用显示图层：

切换页面之后，这块内容还要留着
多个页面共用同一套浮层
需要固定压在页面之上或垫在页面之下

不适合用：

内容只属于某一个页面
元素要跟着页面一起进出场
只是想在页面内部做前后遮挡

一句判断标准：该跟着页面走的，就放在普通屏幕；该一直留在显示器上的，才用显示图层。
在编辑器里怎么做
1. 在导航栏里新建图层屏幕
导航栏的屏幕列表上方是显示图层标题，它下面的系统图层、顶部图层、屏幕图层、底部图层几行，用来切换当前看哪一组屏幕。屏幕图层这一行始终在；某个图层只有存在对应屏幕时才会出现这一行。
点标题旁的新建图层，在菜单里选好目标图层。编辑器随即建好该图层的屏幕，画布也切到它上面；屏幕列表仍停在你原来看的那一组，点一下新出现的图层行才看得到它。菜单只列出还空着、并且项目目标 LVGL 版本支持的图层——这就是 8.x 目标下看不到底部图层的原因。图层一旦被占用，菜单里就不再提供它。
这个屏幕按图层命名：top_layer_screen、sys_layer_screen、bottom_layer_screen。所以在屏幕树里、在导出的源码里（例如 setup_top_layer_screen.c），你都按同一个名字找到它。
2. 像编辑普通屏幕一样编辑
画布显示这个图层自己的内容，并带有&quot;正在编辑顶部图层&quot;这样的标记。默认情况下你看到的是这个图层自己的屏幕，而不是它叠在某个页面上的效果；显示图层标题最前面的合成开关用来切换：打开后在画布上按设备的实际效果叠加所有图层，关闭则回到只显示当前图层的孤立视图。预览始终显示叠加后的效果，所以叠放效果本身要到预览里确认。
编辑操作没有变化：从组件栏拖组件进来、摆位置、调样式。图层本身已经铺满整个显示器，内边距、边框、圆角、滚动都去掉了，你只管往里放内容。如果给它画了背景，记得把背景不透明度也设上。
图层屏幕导出时固定是全局屏幕，因此检查器不显示作用域这一行——别的页面要引用它上面的组件，本就需要更宽的可见性。
3. 一个图层只放一个屏幕
每个图层只持有一个常驻根对象，所以它只对应一个屏幕：

编辑器不会让你把第二个屏幕放到同一个图层上。如果项目里确实出现了两个——通常来自手写的文档数据——问题面板会报显示图层已被占用。两个屏幕都会被导出，并按屏幕列表的先后顺序上下叠着，这一般不是你想要的结果，请把内容挪走或删掉多余的屏幕。
建屏幕的时候就要定好图层。屏幕一旦上了图层，之后没有任何操作能把它改回普通屏幕；要让出图层，只能用标题旁的删除图层删掉这个屏幕。
项目里至少留一个普通屏幕。导出的 setup_ui() 装载的是第一个不带图层的屏幕，如果所有屏幕都占了图层，启动时就没有页面可打开，问题面板会报出来。
只有屏幕能上图层。符号是可复用的组件定义，不是页面，它没有自己的图层。
屏幕列表的顺序有用：列表里先出现的屏幕就是这个图层的占用者，图层的初始化也按这个顺序执行。

4. 在预览里确认叠放效果
在页面之间切换时，图层内容会一直留着。预览里重点检查这几件事：

这块内容是不是真的需要跨页面常驻
页面上原本可点的区域，有没有被设为可点的图层盖住
顶层提示是否压住了本该看清的内容
底部图层的背景，在你的各个页面上是否真能透出来
这条共用栏铺到每个页面上，看起来是否都合适

使用建议

少用、用准：图层是给全局内容准备的，不要拿来装大量页面内容。
顶部图层比系统图层更常用：除非确实需要最高优先级，否则就放顶部图层。
一层只管一件事：底部放背景、顶部放全局浮层，日后好维护；两层内容混在一起就很难读。
先定图层，再设计内容：先按普通屏幕做完、再想把图层挪过去，结构、层级预期、事件目标都得重看一遍。
图层上的事件尽量只指向图层自己：处理器去操作某个具体页面上的组件会被报出来，因为图层比那个页面活得久。跳页这类动作不受影响。

相关指南

概览 - 编辑器整体界面。
导航栏 - 创建和切换屏幕。
检查器 - 修改屏幕的属性。
画布 - 在画布里编辑图层内容。
预览 - 检查图层与页面的叠放效果。
动态 LVGL 版本 - 由目标版本决定有哪些图层。

`,"anyui-LIVE"]},{title:"事件流总览",headers:[{level:2,title:"画布图层",slug:"画布图层",link:"#画布图层",children:[]},{level:2,title:"跳转到所属处理器",slug:"跳转到所属处理器",link:"#跳转到所属处理器",children:[]},{level:2,title:"事件选项卡",slug:"事件选项卡",link:"#事件选项卡",children:[]},{level:2,title:"流转视图",slug:"流转视图",link:"#流转视图",children:[]},{level:2,title:"适合用它做什么",slug:"适合用它做什么",link:"#适合用它做什么",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/EventFlowOverview.html",pathLocale:"/zh/",extraFields:["事件流总览",`事件流总览让你不用逐个点开组件，也能把当前屏幕上的事件关系看清楚。它把画布上的连线图层和底部面板里的审查视图放到一起，帮助你快速回答三个问题：

这个屏幕上有哪些组件会触发事件
每个事件最终会作用到哪里
哪些事件配置不完整、目标已失效，或会跳出当前屏幕

事件流总览本身是只读的，只负责查看和跳转；真正的编辑仍然在检查器的 事件 选项卡里完成。
画布图层
在画布上，事件流会以叠加图层的方式显示：

通过画布工具条上的事件流图标打开或关闭。
使用 Ctrl/Cmd+Shift+E 快捷切换。
箭头会把源组件和它影响到的目标组件或目标屏幕连起来。
有些不会形成普通箭头的事件会显示成徽标，比如指向自身的事件，或挂在屏幕上的生命周期事件。
错误和警告颜色直接复用文档的合规检查结果，因此目标缺失这类问题不会在总览里“消失”。

图层会随着缩放自动控制信息量。缩得比较远时只保留关键连线；放大后才会显示你当前正在关注的那几条连线标签。
跳转到所属处理器
无论是画布上的箭头、徽标，还是面板里的条目，都可以直接跳回它所属的事件：

点击画布或面板中的事件流项。
编辑器会选中源组件。
检查器切换到 事件 选项卡。
对应的事件行会自动展开并高亮。

所以，事件流总览更像是一张“导航图”，而不是另一套事件编辑器。
事件选项卡
如果当前构建启用了事件流总览功能，底部面板会在 问题 等审查标签旁新增 事件。
其中的 列表 视图会按“事件动作”逐行列出当前活动屏幕上的事件，包括那些没法在画布上画成普通箭头的情况：

没有目标组件的动作，例如 call_function、delay
目标为空或目标已丢失
挂在屏幕本身上的生命周期事件
change_screen 这类跨屏动作

你还可以按严重级别筛选，优先处理错误和警告。
把指针停在某一行上，两个区域会同时响应：这一行在列表里高亮，画布上把它对应的那条连线提到最前，其余连线同时变淡。

流转视图
在 事件 选项卡中，从 列表 切换到 流转，就可以把跨屏跳转看成一张屏幕流转图：

每个屏幕显示为一张卡片
每条 change_screen 关系显示为一根箭头
卡片计数显示流出和流入的跨屏连线
点击卡片可打开该屏幕
点击流转箭头可跳到对应事件

如果你想回答的是“屏幕之间怎么流转”，而不是“组件之间怎么联动”，这个视图会更直观。
适合用它做什么

在智能体批量修改后，快速过一遍整个屏幕的事件
在导出前找出失效或悬空的事件目标
理清某条交互链是从哪个组件开始触发的
追踪 change_screen 最终会跳到哪里
不用翻层级树，也能一次性看完当前屏幕的全部事件

相关指南

画布 - 事件流图层的承载区域
检查器 - 实际编辑事件的地方
状态栏 - 底部面板所在位置
概览 - 编辑器整体界面

`,"anyui-LIVE"]},{title:"历史",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"使用指南",slug:"使用指南",link:"#使用指南",children:[]},{level:2,title:"注意事项",slug:"注意事项",link:"#注意事项",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/HistoryPanel.html",pathLocale:"/zh/",extraFields:["历史",`历史选项卡列出当前文档的编辑历史，便于回看此前改了什么，并退回到更早的状态。本文介绍它的概念、使用方式和注意事项。
概述
设计离不开反复调整：组件要挪位置，样式要反复修改，界面结构也可能重排。文档栏里的 撤销 / 重做 能沿编辑历史前进和后退；历史选项卡把这份历史完整列出，先看清楚每一步改了什么，再决定退回哪里。
历史是检查器的三个选项卡之一，另外两个是 检查器（组件属性）与 事件（交互处理）。
常见用途：

回看改动的内容与先后顺序，包括通过智能体做出的改动。
直接定位到要返回的那一步，不必反复点击撤销。
导出或生成代码之前，先理清这一连串编辑带来的影响。

智能体做出的改动就是普通的文档编辑，同样进入这份历史，也按同样的方式复核和回退，参见智能体。
使用指南

在检查器中选择 历史 选项卡。
按从新到旧的顺序查看记录，了解每一步改动了什么；当前所在位置以及可撤销、可重做的操作都会被标出。
选择某条记录可跳回该状态，也可以用文档栏的 撤销 / 重做 逐步前进后退。
在画布和预览中确认回退后的结果。

注意事项

预览模式下会锁定撤销与重做，无法沿历史导航；先退出预览回到编辑模式，参见工具栏。
文档编辑历史与智能体的会话历史是两回事，后者保存的是以往的对话，在智能体面板的工具栏中查看。恢复会话不会恢复文档状态，恢复文档也不会恢复会话，参见智能体。
历史记录的是当前会话中的文档编辑。项目删除后不可恢复，不要把历史当备份，参见工作区。
生成代码来自当前的设计状态。退回更早的状态后请重新生成，此前打开的代码查看器内容和导出的源码包都不再可信，参见代码生成。

相关指南

检查器 - 组件属性与历史选项卡。
工具栏 - 文档栏中的撤销、重做、保存与导出。
概览 - 编辑器整体界面。
智能体 - 智能体改动与会话历史。
画布 - 查看回退后的状态。
预览 - 核对回退后的行为。

`,"anyui-LIVE"]},{title:"检查器",headers:[{level:2,title:"单选",slug:"单选",link:"#单选",children:[]},{level:2,title:"版本感知检查",slug:"版本感知检查",link:"#版本感知检查",children:[]},{level:2,title:"多选",slug:"多选",link:"#多选",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/Inspector.html",pathLocale:"/zh/",extraFields:["检查器",`检查器是编辑器的侧边面板，用于查看并编辑选中组件的属性。它分为三个选项卡：



选项卡
内容




检查器
选中组件的属性与样式。


事件
选中组件上配置的事件处理器。事件流总览 可从画布或底部面板直接跳到这里。


历史
文档的编辑历史，并标出当前位置。



单选
选中单个组件时，检查器按类别分组展示它的属性。各项设置通过对应的输入项（文本框、数字输入、颜色选择、下拉列表等）修改，修改后立即生效。
检查器按组件类型显示对应的属性，每种类型只显示自身相关的属性。
当选中的组件涉及符号工作流时，检查器还会显示符号专用行为：

选中链接的符号实例时，会显示 编辑符号，用于打开对应定义。
一个还没有本地覆盖的实例会先以“只看放置相关字段”的折叠状态显示；编辑实例 用来展开剩余行。
当实例已经有本地覆盖后，菜单里会出现 重置，让它重新跟随符号定义。
在事件行里，组件选择器可以把某个已放置符号的直接子组件显示为 &lt;实例&gt;.&lt;子组件&gt;。

完整的符号使用方式参见 符号指南。
版本感知检查
检查器的可用属性以当前激活的 LVGL 运行时版本为准，切换版本后随之更新。
多选

同类型多选 - 选中多个同类型组件时，检查器显示共有属性，改动会同时应用到所有选中组件。各组件取值相同的属性标记为 共享；取值不同的属性标记为 混合。
混合多选 - 选中的组件类型不同（或无法一起编辑）时，检查器只显示摘要，并禁用属性编辑。

相关指南

概览 - 编辑器整体界面。
事件流总览 - 查看事件关系，并跳回对应的事件行。
画布 - 在画布上选择要检查的组件。
历史 - 编辑历史选项卡。
符号 - 编辑符号实例并使用直接子组件成员目标。

`,"anyui-LIVE"]},{title:"导航栏",headers:[{level:2,title:"屏幕列表",slug:"屏幕列表",link:"#屏幕列表",children:[]},{level:2,title:"显示图层",slug:"显示图层",link:"#显示图层",children:[]},{level:2,title:"组件树",slug:"组件树",link:"#组件树",children:[{level:3,title:"父级对子级的影响",slug:"父级对子级的影响",link:"#父级对子级的影响",children:[]}]},{level:2,title:"符号选项卡",slug:"符号选项卡",link:"#符号选项卡",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/Navigator.html",pathLocale:"/zh/",extraFields:["导航栏",`导航栏用来组织当前项目：一边列出项目的全部屏幕和激活屏幕里的组件，一边在符号选项卡里保管可复用组件。
屏幕列表
标着屏幕的那一段就是屏幕列表。点中某个屏幕，画布就切过去显示它。屏幕列表支持：

新建 - 添加一个屏幕。列表当前显示的图层已经有了自己的屏幕时，这项不可用。
复制 - 复制选中的屏幕。
上移 / 下移 - 让选中的屏幕在列表里换个位置。
删除 - 移除选中的屏幕。项目至少留一个屏幕，只剩一个时这个操作不可用。
搜索 - 按名称筛选列表。
拖动排序 - 把屏幕拖到新的位置。屏幕之间只有并列关系，一个屏幕不能套进另一个屏幕。

一次只能选中一个屏幕，列表上的操作也只针对你在这段列表里看得见的屏幕。
显示图层
屏幕列表上方是显示图层标题，下面的系统图层、顶部图层、屏幕图层、底部图层用来切换列表此刻展示哪一组屏幕：

屏幕图层一直在，项目的普通页面都归它。
某个图层有了对应屏幕，它这一行才出现；那个屏幕被删掉，这一行也就没了。
标题旁的新建图层只在还空着、且项目目标 LVGL 版本支持的图层上可用，选一下就能建出该图层的屏幕；删除图层删掉当前图层行正在显示的那个屏幕。
标题操作里最前面是合成开关，默认关闭：画布只显示当前所选图层自己的屏幕；打开后才按设备的实际效果叠加显示所有图层。预览始终显示叠加效果。
换一行，光标也跟着走：进入某个图层就选中它的屏幕，回到屏幕图层则选中第一个普通屏幕。

屏幕的排列顺序对图层同样有意义——列表里先出现的那个屏幕才是图层的占用者。各层适合放什么、图层屏幕怎么导出，见显示图层指南。
组件树
屏幕列表下方是组件树，按层级列出激活屏幕里的组件。它支持：

选择 - 点击选中单个组件；配合 Shift/Ctrl/Cmd 点击可多选。
从组件栏添加 - 把组件栏里的组件拖到某个节点上，它就成为该节点的子级。
拖放修改父级 - 把已有节点拖到新的父级，改变层级关系；组件放不过去的关系会被拒绝，层级保持原样。
复制 - 复制选中的组件。
删除 - 移除选中的组件。
搜索 - 按名称、组件类型或 ID 筛选。
悬停高亮 - 鼠标悬停在组件树上时，高亮画布中对应的组件（启用后生效）。

每一行末尾都有两个状态按钮：眼睛和锁。

眼睛用来隐藏或显示组件。组件隐藏后，这一行会以主题色显示带斜线的眼睛图标，检查器也改成说明当前状态，不再提供编辑行。
锁用来保护组件不被改动。组件锁定后，这一行会以主题色显示锁图标，检查器被遮罩盖住，直到解锁。

父级对子级的影响
隐藏和锁定都会沿组件树向下影响子级，但两者的表现不同：

隐藏父级会连同整棵子树一起隐藏：子级在画布上不再绘制，也无法在画布上悬停或选中。不过组件树上只有你隐藏的那一行带隐藏标记；重新显示它，整棵子树就一起回来。
锁定父级会保护整棵子树：所有后代在组件树上都显示为锁定，并注明是被父级锁定；编辑器会拒绝针对它们的编辑、移动、删除、更换父级和重新排序。画布上只有持有锁的那个组件显示锁标记，锁住的容器只标记自己，不会把里面每个子级都标一遍。
被锁定的组件仍然可以隐藏或显示自己，也可以解锁自己；如果子级只是被父级锁定，它不能从自己这一行解锁，需要先解锁父级。
隐藏和锁定状态都会随项目一起保存。

改名不在这里做：请到检查器里改显示名和标识符名。
符号选项卡
层级旁的符号选项卡用于管理可复用组件。上方是项目的符号库，下方显示当前选中符号定义的组件树。新建、重命名、排序与删除符号都在这里进行；选中某个符号后，画布会打开它的定义，未保存的草稿也会在库里标出来。
当一个符号被放到屏幕后，放置出来的实例会出现在对应屏幕的组件树中，而可复用定义仍保留在符号选项卡里。完整流程见 符号指南。
预览模式下会锁定全部导航栏操作。
相关指南

概览 - 编辑器整体界面。
显示图层 - 屏幕列表就是按这些图层分组的。
画布 - 设计屏幕的可视化画布。
检查器 - 给组件改名、编辑它携带的内容。
符号 - 创建可复用组件并放置它们的实例。

`,"anyui-LIVE"]},{title:"概览",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"界面组件",slug:"界面组件",link:"#界面组件",children:[{level:3,title:"工具栏",slug:"工具栏",link:"#工具栏",children:[]},{level:3,title:"导航栏",slug:"导航栏",link:"#导航栏",children:[]},{level:3,title:"检查器",slug:"检查器",link:"#检查器",children:[]},{level:3,title:"显示图层",slug:"显示图层",link:"#显示图层",children:[]},{level:3,title:"事件流总览",slug:"事件流总览",link:"#事件流总览",children:[]},{level:3,title:"状态栏",slug:"状态栏",link:"#状态栏",children:[]},{level:3,title:"画布",slug:"画布",link:"#画布",children:[]},{level:3,title:"设置",slug:"设置",link:"#设置",children:[]},{level:3,title:"预览",slug:"预览",link:"#预览",children:[]}]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/Overview.html",pathLocale:"/zh/",extraFields:["概览",`编辑器是可视化的设计界面，用于构建项目的界面与组件。本指南介绍编辑器的界面及其组成部分。
概述
以编辑模式打开项目即进入编辑器。编辑器提供实时渲染、支持拖放的画布，用于设计 LVGL 界面：组件拖到画布上，靠对齐辅助线排布，再到检查器里定制样式与属性。
编辑器界面由以下区域组成，各司其职：



区域
职责




工具栏
视图切换、预览、撤销/重做、保存、构建、导出与设置等命令操作。


导航栏
导航并管理项目的屏幕、组件与符号。


检查器
检查组件属性、编辑事件、处理符号实例，并查看文档编辑历史。


显示图层
管理跨页面常驻的背景、浮层与系统图层内容。


事件流总览
用画布连线、底部面板列表和流转图查看当前屏幕的事件关系。


状态栏
显示编辑状态与文档同步状态，并提供底部面板。


画布
实时渲染并编辑组件的中央区域。


设置
配置界面语言、主题、画布行为与项目。


预览
运行项目的实时渲染模拟。



界面组件
工具栏
工具栏承载当前文档的命令操作：在编辑器、资源、字体库、全局样式与代码视图之间切换；切换预览与 LVGL 运行时版本；主页、新建项目、撤销/重做、保存、构建并运行、导出；以及打开设置。参见工具栏指南。
导航栏
导航栏列出项目的屏幕、激活屏幕里的组件，并保管符号库。你可以在这里新建、复制、重排、删除屏幕，按显示图层切换屏幕列表，选中组件、调整它们的父级，以及管理可复用的符号。参见导航栏指南。
检查器
检查器包含三个选项卡：检查器（组件属性与样式）、事件（交互处理）与历史（文档编辑历史）。它支持单选、多选与同类型多选，并适配当前激活的 LVGL 运行时版本；选中链接的符号实例时，还会显示 编辑符号、编辑实例 和 重置 等专用操作。参见检查器指南。
显示图层
显示图层适合放不属于单个页面、但需要跨页面持续存在的内容，例如全局背景、状态条、悬浮按钮和系统提示。它们在编辑器里同样按屏幕来编辑，屏幕归到哪一层，是在导航栏的显示图层里新建这个屏幕时就定下的。参见显示图层指南。
事件流总览
事件流总览把当前屏幕的事件关系集中展示出来：既能在画布上看连线，也能在底部面板里按列表或跨屏流转图排查。适合快速梳理“谁触发了什么、又影响到了哪里”。参见事件流总览指南。
状态栏
状态栏显示对象数量、选中项、显示分辨率、保存状态、运行时版本与最近构建时间等编辑状态，并提供合规与运行时状态徽标，点击可唤起对应的底部面板。参见状态栏指南。
画布
画布是编辑器的中央区域，组件在此放置、选择、移动、缩放与排列。画布实时渲染组件，设计改动立即可见。参见画布指南。
设置
设置对话框把配置分为通用（语言、主题、画布、自动保存）、项目（配置、代码）与关于几组。参见设置指南。
预览
点击预览按钮可切换到预览模式，组件行为以实时渲染模拟呈现，与最终实现一致。参见预览指南。
相关指南

工作区 - 创建、管理并打开项目。
显示图层 - 管理跨页面常驻的背景、浮层与系统提示。
事件流总览 - 在画布与底部面板中梳理事件关系。
图片 - 为组件分配图片资源。
字体库 - 为组件应用排版。
全局样式 - 项目共享的样式值。
布局 - 使用弹性布局排列子组件。
符号 - 使用可复用组件及其直接子组件事件目标。
动态 LVGL 版本 - 切换 LVGL 运行时版本。
重置屏幕尺寸 - 设计时重置屏幕的显示分辨率。
代码生成 - 从编辑器界面生成代码。
移植 - 在目标设备上运行编辑器输出。
模拟器 - 在本地机器上运行编辑器输出。

`,"anyui-LIVE"]},{title:"资源管理",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"资源存储范围",slug:"资源存储范围",link:"#资源存储范围",children:[]},{level:2,title:"导入图片",slug:"导入图片",link:"#导入图片",children:[]},{level:2,title:"导入字体",slug:"导入字体",link:"#导入字体",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/Resource.html",pathLocale:"/zh/",extraFields:["资源管理",`资源视图用于导入并管理项目使用的外部资产。在此导入的资源可供所有界面与组件使用，构建时会转换并嵌入固件。
概述
在视图栏中切换到资源视图。



资源类型
描述




图片
图片组件使用的位图资产，支持 PNG、JPG 与 BMP。


字体
用于创建字体库的字体文件（*.ttf、*.otf、*.woff）。



导入的资源如何变成生成代码，参见代码生成指南。
资源存储范围
项目的上传资源分处两个范围之一：



范围
描述




仅本项目
只有本项目能看到你上传的图片和字体，新建的项目默认如此。


共享资源池
所有设为共享资源池的项目读取同一批上传，多个设计里复用的素材只需导入一次。



资源视图列出的正是当前项目所处范围内的资源：在此上传的资源归入该范围，图片与字体选择器也只提供这些文件。范围在设置 → 项目 → 配置 → 资源中决定，详见设置。
切换范围不会复制任何文件：只存在于要离开的范围的上传不再出现在这里，指向它们的引用会一直失效，直到在新范围重新上传这些文件。早于该设置创建的项目按共享资源池读取。
移除项目会连同它自己拥有的上传一并删除，共享资源池里的文件与其他项目的资源都不受影响。
导入图片

在视图栏中打开资源视图。
添加 PNG、JPG 或 BMP 图片文件。
图片随即出现在资源选择器中，可赋给任意图片组件属性。


注
支持 PNG、JPG 与 BMP 图片。上传超过 2 MB 会给出提醒，超过 5 MB 会被拒绝；尺寸超过 400 万像素会提醒，超过 1600 万像素会被拒绝。过大的原图会增加导入时间、导出产物体积，并在目标设备解码后占用更多内存。若超出限制，请先压缩或缩小尺寸后再导入。

完整的图片处理流程参见图片指南。
导入字体

在视图栏中打开资源视图。
添加字体文件：*.ttf、*.otf 或 *.woff。
创建字体库时即可选用该字体文件。

字体文件包含完整字符集。设计实际用到的字符在创建字体库时选定，字体库最终转换为 C 源数组。

注
上传字体超过 8 MB 会给出提醒，超过 12 MB 会被拒绝。随着字体体积增大，转换耗时与运行时内存占用都会明显增加。条件允许时，建议优先使用更小的源字体，或在字体库里缩小字符范围。


注意
请确保对导入并使用的每个资源都拥有相应的权利与许可。

相关指南

工具栏 - 用于切换到资源视图的视图栏。
设置 - 在哪里决定资源存储范围。
图片 - 图片处理、优化与使用。
字体库 - 基于导入的字体文件创建字体库。
代码生成 - 资源如何成为生成代码。

`,"anyui-LIVE"]},{title:"设置",headers:[{level:2,title:"通用",slug:"通用",link:"#通用",children:[{level:3,title:"主题",slug:"主题",link:"#主题",children:[]},{level:3,title:"画布",slug:"画布",link:"#画布",children:[]},{level:3,title:"自动保存",slug:"自动保存",link:"#自动保存",children:[]}]},{level:2,title:"项目",slug:"项目",link:"#项目",children:[{level:3,title:"配置",slug:"配置",link:"#配置",children:[]},{level:3,title:"代码",slug:"代码",link:"#代码",children:[]}]},{level:2,title:"快捷键",slug:"快捷键",link:"#快捷键",children:[]},{level:2,title:"关于",slug:"关于",link:"#关于",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/Settings.html",pathLocale:"/zh/",extraFields:["设置",`设置对话框从工具栏打开，集中管理编辑器的配置选项，分为通用、项目与关于三个部分。
通用
通用设置作用于整个编辑器，修改后立即生效：



设置
描述




语言
编辑器的界面语言。


组件显示名称
组件树中的标签使用显示名还是标识符名。



主题



设置
描述




外观
在深色模式与浅色模式之间切换。


强调色
编辑器强调色：橙色、青色、蓝色、绿色、紫色或玫红色。



画布



设置
描述




悬停高亮
在画布上高亮鼠标指针下的组件。


全局对齐
开启时，组件吸附到屏幕边缘与中线、父容器以及屏幕上的所有组件；关闭时，仅吸附到父容器及其兄弟组件。



自动保存
开启后，编辑器会在每次编辑后自动保存改动。关闭后，在工具栏使用保存或按下 Ctrl+S 之前不会写入，离开编辑器或关闭窗口时会提示存在未保存的改动。
项目
项目设置作用于当前项目及其生成的代码。
配置
配置面板把工程级显示、版本、图片与资源设置集中在一处，各自带有标题分区。选择保存即可一次性应用面板中的全部数值。
显示



设置
描述




屏幕宽度
保存时应用到顶层屏幕的基础宽度。


屏幕高度
保存时应用到顶层屏幕的基础高度。


颜色深度
项目使用的颜色深度：8 位、16 位或 32 位。



编辑过程中，与这几行同组的实时屏幕预览会显示最终的分辨率、宽高比与颜色深度，选择保存后应用到所有顶层屏幕。
LVGL 目标版本
用于预览渲染与 C 代码生成的 LVGL 版本。
图片



设置
描述




默认图片来源
新建图片组件采用的来源类型。图片资源把图片编译进工程；文件路径则记录成 S:images/logo.png 这样的外部路径。已自行选定来源类型的位置保持不变，其余图片属性都跟随这一默认值。


外部文件路径前缀
外部图片路径所在的文件夹。填写 images 时，选中的图片会记录成 S:images/&lt;文件名&gt;；留空则放在盘符根目录。这里只填文件夹名——不含盘符，两端也不加斜杠。



外部文件路径前缀下方的示例行会随输入实时显示每次选择将写入的路径，保存前即可确认写法。各来源类型在设备与导出工程中的表现，见图片指南。
资源
资源存储范围决定本项目上传的图片和字体存放在哪里：仅本项目可用，还是所有项目共享的资源池。切换不会移动任何文件——确认对话框会说明这样做的代价：只存在于要离开的范围的上传将不再出现在本项目中，指向它们的引用会一直失效，直到在新范围重新上传这些文件。更改在保存时生效。
代码
在桌面应用中可用：



设置
描述




导出文件夹
各 LVGL 版本生成的 C 源码的导出目录。文件夹授权按电脑记录，因此在其他电脑打开项目时，首次导出会再确认一次。


生成前清空已生成代码
生成代码前会先清空项目文件夹中已生成的源码，避免已删除的字体或图片继续参与编译。开启时会列出将要删除的内容并允许取消；关闭时直接清空。



快捷键
列出编辑器支持的全部鼠标与按键操作。这一页仅供查阅，按键绑定固定，不能在此修改。带说明的完整清单见键盘快捷键。
关于
关于部分列出诊断所需的主机信息：

桌面应用版本（在桌面应用中）。
浏览器名称与版本。
平台。
构建时间戳。

反馈问题时，可使用复制信息把以上内容复制到剪贴板。
相关指南

概览 - 编辑器整体界面。
工具栏 - 打开设置对话框的入口。
键盘快捷键 - 快捷键 分页列出的按键绑定。
代码生成 - 项目配置如何影响生成的代码。

`,"anyui-LIVE"]},{title:"键盘快捷键",headers:[{level:2,title:"鼠标",slug:"鼠标",link:"#鼠标",children:[]},{level:2,title:"修饰键 + 鼠标",slug:"修饰键-鼠标",link:"#修饰键-鼠标",children:[]},{level:2,title:"键盘",slug:"键盘",link:"#键盘",children:[]},{level:2,title:"生效范围与焦点",slug:"生效范围与焦点",link:"#生效范围与焦点",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/Shortcuts.html",pathLocale:"/zh/",extraFields:["键盘快捷键",`这里列出编辑器支持的全部鼠标与按键操作。编辑器内的 设置 &gt; 快捷键 同样列出这些内容，并为每一项附带说明。
这些按键绑定目前是固定的，暂不支持自定义。
鼠标



操作
输入




平移画布
鼠标右键 + 拖动


选中组件
鼠标左键单击


选中屏幕，或清空选区
在画布空白处鼠标左键单击


框选组件
从画布空白处鼠标左键拖动


移动组件
鼠标左键拖动


调整组件大小
在控制柄上鼠标左键拖动



在画布空白处点击即选中屏幕本身。从空白处拖动会拉出选框，但只有指针移动超过若干像素后才会出现，因此未点到组件的单击不会选中任何内容。
点击已经选中的组件会保留整个选区，方便直接拖动；在选框内部拖动可一次性移动全部已选中的组件。
按内容自适应尺寸的组件，以及几何尺寸由父级掌握的组件，不会显示控制柄。
画布上右键的唯一职责就是平移：画布不弹出右键菜单，因此右键拖动始终移动视图。
修饰键 + 鼠标



操作
输入




放大 / 缩小
Ctrl/Cmd + 鼠标滚轮


加入或移出单个组件
Ctrl/Cmd + 鼠标左键单击


框选并追加到当前选区
Ctrl/Cmd + 在画布空白处鼠标左键拖动


范围选择组件
Shift + 鼠标左键单击


等比例调整大小
Shift + 在控制柄上鼠标左键拖动



滚轮缩放以指针位置为锚点。
Ctrl/Cmd 单击可在不改动其余选区的情况下切换某个组件的选中状态；Ctrl/Cmd 框选会把框到的组件追加进这一选区，而不是整体替换。Shift 单击把选区从上一次点击的组件延续到本次点击的组件。
键盘



操作
快捷键




保存
Ctrl/Cmd+S


撤销
Ctrl/Cmd+Z


重做
Ctrl/Cmd+Y 或 Ctrl/Cmd+Shift+Z


新建屏幕
Ctrl/Cmd+Shift+N


复制当前屏幕
Ctrl/Cmd+Shift+D


切换事件流图层
Ctrl/Cmd+Shift+E


删除所选
Delete 或 Backspace


放大
Ctrl/Cmd+= 或 Ctrl/Cmd++


缩小
Ctrl/Cmd+-


重置缩放为 100%
Ctrl/Cmd+0


选中当前屏幕的全部组件
Ctrl/Cmd+A


清空选区
Esc


选中下一个组件
Tab


选中上一个组件
Shift+Tab


微移选区
方向键，或 Shift + 方向键



Ctrl/Cmd 在 Windows 与 Linux 上指 Control，在 macOS 上指 Command；两者都能用，编辑器不加以区分。
让所有屏幕适配视口、缩放到所选都由画布上方的缩放控件承担，没有对应按键。= 与 + 都能放大，因此在二者共用一个键的键盘上无需按 Shift。
Tab 按堆叠顺序在屏幕的组件之间向前移动单个选中项，到达末尾后回到开头；Shift+Tab 向后移动。微移每次一个像素，按住 Shift 为十个像素，并采用与拖动相同的对齐吸附规则。
生效范围与焦点

仅编辑模式。 上述画布手势与画布按键在预览模式下都不响应，唯一的例外是 Ctrl/Cmd + 鼠标滚轮，它在预览中仍然缩放。
画布之外的滚轮。 Ctrl/Cmd + 鼠标滚轮只在指针位于画布内时缩放画布；在编辑器的其他区域，它滚动指针所在的面板，而不会缩放整个页面。
需要画布焦点。 缩放、全选、清空选区、Tab 与方向键由画布自身处理，使用前请先在画布内点击一次。
正在输入时。 保存、撤销、重做在文本框中同样生效；Delete、Backspace 与 Ctrl/Cmd+Shift+E 在文本框中不做任何响应，以免按键改动下方的画布。
屏幕不能用按键删除。 选中屏幕时按 Delete 会被拒绝，请改从层级树中删除屏幕。
历史反馈。 没有可撤销（或可重做）的操作，或进行中的编辑会话挡住了历史记录时，编辑器会给出提示，而不是毫无反应。

相关指南

画布 - 放置、选择与排列组件。
设置 - 在编辑器内查看这份按键清单。
工具栏 - 这些命令对应的按钮。
事件流总览 - Ctrl/Cmd+Shift+E 切换的内容。
概览 - 编辑器整体界面。

`,"anyui-LIVE"]},{title:"状态栏",headers:[{level:2,title:"状态信息",slug:"状态信息",link:"#状态信息",children:[]},{level:2,title:"合规徽标",slug:"合规徽标",link:"#合规徽标",children:[]},{level:2,title:"运行时状态徽标",slug:"运行时状态徽标",link:"#运行时状态徽标",children:[]},{level:2,title:"底部面板",slug:"底部面板",link:"#底部面板",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/Statusbar.html",pathLocale:"/zh/",extraFields:["状态栏",`状态栏位于编辑器底部，显示编辑状态与文档同步状态，并用于唤起对应的底部面板。
状态信息
状态栏实时显示编辑状态，包括：

项目中的对象数量。
选中组件的数量，以及是否已启用预览交互。
显示分辨率与色深，例如 800×480 @ 16bpp。
当前激活的 LVGL 运行时版本。
文档已保存或存在未保存的改动。
最近一次构建的时间戳。

窗口较窄时，放不下的信息会收进 更多状态信息 浮层。
合规徽标
合规徽标显示文档中检测到的错误与警告数量，点击可打开底部面板的问题选项卡。
运行时状态徽标
运行时状态徽标显示 LVGL 运行时的状态。
底部面板
底部面板可停靠：拖动其上边缘可调整高度，不需要时也可以关闭。它提供以下选项卡：



选项卡
描述




问题
文档的合规错误与警告，支持编辑器与运行时过滤；动画方面的问题会指出具体轨道与关键帧。


事件
当前构建启用时提供，用于查看屏幕事件关系，包含 List 与 Flows 两种视图。参见事件流总览。


动画
编排属性动画的时间轴与播放选项。参见动画。


构建
模拟器构建日志，可重试、停止或清空构建；仅在支持编译的桌面应用中显示。



合规徽标唤起问题选项卡，工具栏的构建并运行操作唤起构建选项卡。界面中的选项卡标题为英文：Problems（问题）、Events（事件）、Animation（动画）与 Build（构建）。
相关指南

概览 - 编辑器整体界面。
事件流总览 - 从底部面板的 Events 视图查看事件关系。
预览 - 预览模式与运行时状态。
桌面应用 - 在编辑器中构建并运行模拟器。

`,"anyui-LIVE"]},{title:"工具栏",headers:[{level:2,title:"视图栏",slug:"视图栏",link:"#视图栏",children:[]},{level:2,title:"预览栏",slug:"预览栏",link:"#预览栏",children:[]},{level:2,title:"文档栏",slug:"文档栏",link:"#文档栏",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/Toolbar.html",pathLocale:"/zh/",extraFields:["工具栏",`工具栏位于编辑器顶部，承载当前文档的命令操作，分为视图栏、预览栏与文档栏三组。
视图栏
视图栏用于切换中央区域的编辑器视图：



视图
描述




编辑器
设计界面与组件的可视化画布。


资源
导入与管理图片、字体的资源视图。


字体库
创建与管理字体库的视图。


全局样式
编辑整个项目共享样式值的视图。


代码
生成代码视图。切换到该视图会先构建 LVGL 源码，完成后再显示代码。



预览栏
预览栏控制预览模式与当前激活的 LVGL 运行时版本：

预览开关 - 在编辑模式与预览模式之间切换。点击播放按钮进入预览，点击暂停返回编辑模式。
运行时版本 - 选择项目使用的 LVGL 运行时版本。可选的版本为 LVGL 8.3.7、9.2.2、9.3.0、9.4.0、9.5.0 和 9.6.0。版本切换期间会禁用该选择器。
智能体 - 打开智能体面板，用自然语言构建界面；参见智能体。

文档栏
文档栏提供文档级命令：



命令
描述




主页
返回工作区。


新建
从工作区创建新项目。


撤销 / 重做
沿编辑历史回退与前进，预览模式下均锁定。


保存
写入当前文档。按钮上的圆点表示存在未保存的改动；文档已保存时按钮保持禁用。


构建并运行
在桌面应用中可用：增量编译并启动模拟器，构建日志显示在底部面板。使用下拉箭头可执行完整重建，再次点击该按钮可停止正在进行的构建。


导出 ZIP
重新生成源码包并导出。网页版下载 ZIP 压缩包；桌面应用把文件写入项目的导出文件夹。


文档
打开本文档站点。


反馈问题
打开问题跟踪器反馈问题。


设置
打开设置对话框。



窗口较窄时，放不下的操作组会移入 ... 更多操作菜单，命令本身及其可用状态保持不变。
相关指南

概览 - 编辑器整体界面。
预览 - 预览模式与 LVGL 运行时版本。
设置 - 从工具栏打开的设置对话框。
资源管理 - 导入图片与字体。
全局样式 - 项目共享的样式值。
智能体 - 从预览栏打开的智能体面板。

`,"anyui-LIVE"]},{title:"画布",headers:[{level:2,title:"创建组件",slug:"创建组件",link:"#创建组件",children:[]},{level:2,title:"选择组件",slug:"选择组件",link:"#选择组件",children:[]},{level:2,title:"排列组件",slug:"排列组件",link:"#排列组件",children:[{level:3,title:"移动",slug:"移动",link:"#移动",children:[]},{level:3,title:"缩放",slug:"缩放",link:"#缩放",children:[]},{level:3,title:"对齐",slug:"对齐",link:"#对齐",children:[]},{level:3,title:"删除",slug:"删除",link:"#删除",children:[]}]},{level:2,title:"画布控制",slug:"画布控制",link:"#画布控制",children:[]},{level:2,title:"属性、样式与事件",slug:"属性、样式与事件",link:"#属性、样式与事件",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/canvas.html",pathLocale:"/zh/",extraFields:["画布",`画布是编辑器的中央区域，用于设计界面与组件。组件实时渲染，设计改动立即可见。
创建组件
从组件库把组件拖到画布上即可创建。常见组件有按钮、标签、图片、滑块和复选框。

图片组件引用本项目可读的图片；参见图片指南。
标签组件使用字体库中的排版；参见字体库指南。

选择组件

点击组件即选中，检查器同步显示其属性。
按住 Ctrl/Cmd 点击画布可多选。
拖出选择矩形可框选多个组件。
在组件树中，按住 Shift 点击可选择一段范围，按住 Ctrl/Cmd 点击可连续逐个选择。

选中的组件会高亮显示。
排列组件
移动
拖动组件即可移动。当组件与相邻组件或画布边界对齐时，会自动出现对齐辅助线，帮助精确定位。
缩放
拖动组件的边缘或转角即可缩放。在控制柄上按住 Shift 拖动可等比缩放，保持宽高比。
对齐
多选组件后，用画布上方的对齐面板对齐或均匀分布。
删除
选中组件后按 Delete。
画布控制
画布上方的控制条提供：

缩放 - 使用 Ctrl/Cmd + 鼠标滚轮，或缩放控件；点击百分比可恢复 100%，使用适应按钮让整个界面适配视口，使用选中按钮缩放到选中的组件。
事件流 - 切换事件流图层，查看事件如何连接组件与屏幕；参见事件流总览。
像素网格 - 切换像素网格叠加，便于精确放置。
移动画布 - 按住鼠标右键拖动即可平移画布。

属性、样式与事件
检查器把组件定制分为几个部分：

属性 - 组件通用属性与专属数据，如文本、图片资源和状态。
样式 - 视觉外观，包括颜色、尺寸和字体。
事件 - 用户交互触发的事件处理器，位于检查器的 事件 选项卡。

相关指南

概览 - 编辑器整体界面。
事件流总览 - 直接在画布上查看事件关系。
图片 - 为组件分配图片资源。
字体库 - 为组件应用排版。
布局 - 使用弹性布局排列子组件。
检查器 - 检查并编辑组件属性。
预览 - 预览编辑器输出。
代码生成 - 从编辑器界面生成代码。
移植 - 在目标设备上运行编辑器输出。
模拟器 - 在本地机器上运行编辑器输出。

`,"anyui-LIVE"]},{title:"预览",headers:[{level:2,title:"概述",slug:"概述",link:"#概述",children:[]},{level:2,title:"启动预览",slug:"启动预览",link:"#启动预览",children:[]},{level:2,title:"预览验证的内容",slug:"预览验证的内容",link:"#预览验证的内容",children:[]},{level:2,title:"运行时版本",slug:"运行时版本",link:"#运行时版本",children:[]},{level:2,title:"相关指南",slug:"相关指南",link:"#相关指南",children:[]}],path:"/zh/docs/anyui-LIVE/guide/editor/preview.html",pathLocale:"/zh/",extraFields:["预览",`预览以实时渲染模拟运行当前项目。
概述
点击工具栏中的预览按钮即可进入预览模式。该模式实时渲染界面与组件行为，无需生成固件或烧录设备，就能验证布局、交互与资源渲染。
预览运行与目标设备相同的生成代码，因此所见行为与最终实现一致。
启动预览

在编辑器画布中打开要验证的界面。
点击工具栏中的预览按钮进入预览模式。
操作渲染出的界面，验证行为。
点击暂停按钮返回编辑模式。

预览验证的内容

布局 - 组件定位、对齐与响应式行为。
渲染 - 图片与字体。
交互 - 事件触发与响应。
动画 - 属性时间轴、动画操作与屏幕切换过渡。

来源类型为文件路径的图片，预览按导出工程的方式读取：实时渲染会挂载 S: 盘，只要工程资源库里有同名文件，这张图片就会显示。路径落在其他盘符上，或资源库中没有同名图片时，预览里看不到内容，原因会写进问题选项卡，参见底部面板。具体规则见文件路径来源。
运行时版本
预览运行在工具栏当前选定的 LVGL 运行时版本上（8.3.7、9.2.2、9.3.0、9.4.0、9.5.0 或 9.6.0）；切换版本后，预览会改用对应运行时重新运行。
相关指南

概览 - 编辑器整体界面。
画布 - 设计预览所渲染的界面。
工具栏 - 预览按钮与运行时版本选择器。
图片 - 预览图片渲染。
字体库 - 预览排版渲染。
动态 LVGL 版本 - 预览所运行的运行时版本。
重置屏幕尺寸 - 设计时重置屏幕的显示分辨率。
代码生成 - 预览执行的生成代码。
移植 - 将预览输出迁移到目标设备。
模拟器 - 在本地机器上运行预览输出。

`,"anyui-LIVE"]},{title:"",headers:[],path:"/404.html",pathLocale:"/",extraFields:["",`404 Not Found
`]}],Sv=Pe(Ev),Iv=()=>Sv,Cv=/[^\x00-\x7F]/,xv=e=>e.split(/\s+/g).map(n=>n.trim()).filter(n=>!!n),is=e=>e.replace(/[-/\\^$*+?.()|[\]{}]/g,"\\$&"),os=(e,n)=>{const t=n.join(" "),i=xv(e);if(Cv.test(e))return i.some(a=>t.toLowerCase().includes(a));const o=e.endsWith(" ");return new RegExp(`${i.map((a,r)=>i.length===r+1&&!o?`(?=.*\\b${is(a)})`:`(?=.*\\b${is(a)}\\b)`).join("")}.+`,"gi").test(t)},Tv=({searchIndex:e,routeLocale:n,query:t,maxSuggestions:i})=>{const o=O(()=>e.value.filter(a=>a.pathLocale===n.value));return O(()=>{const a=t.value.trim().toLowerCase();if(!a)return[];const r=[],s=(l,c)=>{os(a,[c.title])&&r.push({link:`${l.path}#${c.slug}`,title:l.title,header:c.title});for(const d of c.children){if(r.length>=i.value)return;s(l,d)}};for(const l of o.value){if(r.length>=i.value)break;if(os(a,[l.title,...l.extraFields])){r.push({link:l.path,title:l.title});continue}for(const c of l.headers){if(r.length>=i.value)break;s(l,c)}}return r})},Vv=e=>{const n=Pe(0);return{focusIndex:n,focusNext:()=>{n.value<e.value.length-1?n.value+=1:n.value=0},focusPrev:()=>{n.value>0?n.value-=1:n.value=e.value.length-1}}},Av=ce({name:"SearchBox",props:{locales:{type:Object,default:()=>({})},hotKeys:Array,maxSuggestions:{type:Number,default:5}},setup(e){const{locales:n,hotKeys:t,maxSuggestions:i}=aa(e),o=po(n),a=pt(),r=Fl(),s=Iv(),l=Pe(null),c=Pe(!1),d=Pe(""),u=Tv({searchIndex:s,routeLocale:r,query:d,maxSuggestions:i}),{focusIndex:p,focusNext:g,focusPrev:y}=Vv(u);kg(t,()=>{var m;(m=l.value)==null||m.focus()});const b=O(()=>c.value&&!!u.value.length),k=()=>{b.value&&y()},I=()=>{b.value&&g()},S=m=>{if(!b.value)return;const w=u.value[m];w&&a.push(w.link).then(()=>{d.value="",p.value=0})};return()=>K("form",{class:"search-box",role:"search"},[K("input",{ref:l,type:"search",placeholder:o.value.placeholder,autocomplete:"off",spellcheck:!1,value:d.value,onFocus:()=>{c.value=!0},onBlur:()=>{c.value=!1},onInput:m=>{d.value=m.target.value},onKeydown:m=>{switch(m.key){case"ArrowUp":{k();break}case"ArrowDown":{I();break}case"Enter":{m.preventDefault(),S(p.value);break}}}}),b.value&&K("ul",{class:"suggestions",onMouseleave:()=>{p.value=-1}},u.value.map(({link:m,title:w,header:M},Q)=>K("li",{class:["suggestion",{focus:p.value===Q}],onMouseenter:()=>{p.value=Q},onMousedown:()=>{S(Q)}},K("a",{href:m,onClick:D=>{D.preventDefault()}},[K("span",{class:"page-title"},w),M&&K("span",{class:"page-header"},`> ${M}`)]))))])}});var Rv=["s","/"],Ov={"/":{placeholder:"Search"},"/zh/":{placeholder:"搜索"}};const Pv=Ov,Dv=Rv,zv=10;var jv=kn({enhance({app:e}){e.component("SearchBox",n=>K(Av,{locales:Pv,hotKeys:Dv,maxSuggestions:zv,...n}))}});const Fv=Object.freeze(Object.defineProperty({__proto__:null,default:jv},Symbol.toStringTag,{value:"Module"})),Mv={class:"custom-footer"},Gv=ce({__name:"CustomFooter",setup(e){return(n,t)=>(N(),te("footer",Mv,[...t[0]||(t[0]=[ie("div",{class:"footer-content"},[jn(" Copyright © 2025 anyui Development Team | 备案信息 "),ie("a",{href:"https://beian.miit.gov.cn/",target:"_blank"},"闽ICP备2024063669号")],-1)])]))}}),mc=Pt(Gv,[["__scopeId","data-v-df7ba8d7"]]),Wv={class:"custom-footer"},Uv=ce({__name:"CustomFooterGitHub",setup(e){return(n,t)=>(N(),te("footer",Wv,[...t[0]||(t[0]=[ie("div",{class:"footer-content"}," Copyright © 2025 anyui Development Team ",-1)])]))}}),fc=Pt(Uv,[["__scopeId","data-v-05494ea2"]]),Nv=ce({__name:"DynamicFooter",setup(e){const n=O(()=>!0);return(t,i)=>n.value?(N(),Ce(fc,{key:0})):(N(),Ce(mc,{key:1}))}}),Hv={class:"legacy-redirect"},Bv=["href"],$v=ce({__name:"LegacyRedirect",props:{to:{}},setup(e){const n=e,t=gt(),i=pt(),o=O(()=>{const r=typeof t.hash=="string"?t.hash:"",s=new URLSearchParams(t.query).toString(),l=s?`?${s}`:"";return`${n.to}${l}${r}`}),a=O(()=>t.path.startsWith("/zh/")?"正在跳转到新的文档地址…":"Redirecting to the new documentation path…");return nn(()=>{i.replace(o.value)}),(r,s)=>(N(),te("div",Hv,[ie("p",null,Ie(a.value),1),ie("p",null,[ie("a",{href:o.value},"Continue to "+Ie(o.value),9,Bv)])]))}}),qv=kn({enhance({app:e}){e.component("DynamicFooter",Nv),e.component("CustomFooter",mc),e.component("CustomFooterGitHub",fc),e.component("LegacyRedirect",$v)},setup(){},rootComponents:[]}),Kv=Object.freeze(Object.defineProperty({__proto__:null,default:qv},Symbol.toStringTag,{value:"Module"})),Ri=[fg,Vg,jg,Mg,Kg,rm,hm,mm,_m,Cm,kv,Fv,Kv].map(e=>e.default).filter(Boolean),Zv=JSON.parse(`{"base":"/","lang":"en-US","title":"","description":"","head":[["link",{"rel":"preconnect","href":"https://fonts.googleapis.com"}],["link",{"rel":"preconnect","href":"https://fonts.gstatic.com","crossorigin":""}],["link",{"href":"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap","rel":"stylesheet"}],["link",{"rel":"icon","type":"image/png","sizes":"16x16","href":"/img/favicon-16x16.png"}],["link",{"rel":"icon","type":"image/png","sizes":"32x32","href":"/img/favicon-32x32.png"}],["link",{"rel":"icon","type":"image/x-icon","href":"/img/favicon.ico"}],["meta",{"name":"theme-color","content":"#4fc08d"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@graph\\":[{\\"@type\\":\\"Organization\\",\\"@id\\":\\"https://anyui.tech/#organization\\",\\"name\\":\\"anyui\\",\\"url\\":\\"https://anyui.tech/\\",\\"logo\\":{\\"@type\\":\\"ImageObject\\",\\"url\\":\\"https://anyui.tech/img/logo.svg\\"},\\"sameAs\\":[\\"https://gitee.com/anyui/anyui\\",\\"https://github.com/lvgl-designer\\"]},{\\"@type\\":\\"WebSite\\",\\"@id\\":\\"https://anyui.tech/#website\\",\\"name\\":\\"anyui\\",\\"url\\":\\"https://anyui.tech/\\",\\"description\\":\\"Unified documentation portal for the anyui-LIVE and anyui LVGL UI designers.\\",\\"inLanguage\\":[\\"en-US\\",\\"zh-CN\\"],\\"publisher\\":{\\"@id\\":\\"https://anyui.tech/#organization\\"}}]}"],["script",{},"\\n      var _hmt = _hmt || [];\\n      (function() {\\n        if (location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {\\n          var hm = document.createElement(\\"script\\");\\n          hm.src = \\"https://hm.baidu.com/hm.js?085d518a1140960eb8c513e825951e25\\";\\n          var s = document.getElementsByTagName(\\"script\\")[0];\\n          s.parentNode.insertBefore(hm, s);\\n        }\\n      })();\\n    "]],"locales":{"/":{"lang":"en-US","title":"anyui","description":"Unified documentation portal for anyui and anyui-LIVE products."},"/zh/":{"lang":"zh-CN","title":"anyui","description":"面向 anyui 与 anyui-LIVE 的统一文档门户。"}}}`);var Ut=_e(Zv),Yv=Uh,Jv=()=>{const e=pp({history:Yv(El("/")),routes:[{name:"vuepress-route",path:"/:catchAll(.*)",components:{}}],scrollBehavior:(n,t,i)=>i||(n.hash?{el:n.hash}:{top:0})});return e.beforeResolve(async(n,t)=>{if(n.path!==t.path||t===xn){const i=ri(n.fullPath);if(i.path!==n.fullPath)return i.path;const o=await i.loader();n.meta={...i.meta,_pageChunk:o}}else n.path===t.path&&(n.meta=t.meta)}),e},Qv=e=>{e.component("ClientOnly",ba),e.component("Content",_a),e.component("RouteLink",co)},Xv=(e,n,t)=>{const i=O(()=>n.currentRoute.value.path),o=Ps((k,I)=>({get(){return k(),n.currentRoute.value.meta._pageChunk},set(S){n.currentRoute.value.meta._pageChunk=S,I()}})),a=O(()=>tt.resolveLayouts(t)),r=O(()=>tt.resolveRouteLocale(Ut.value.locales,i.value)),s=O(()=>tt.resolveSiteLocaleData(Ut.value,r.value)),l=O(()=>o.value.comp),c=O(()=>o.value.data),d=O(()=>c.value.frontmatter),u=O(()=>tt.resolvePageHeadTitle(c.value,s.value)),p=O(()=>tt.resolvePageHead(u.value,d.value,s.value)),g=O(()=>tt.resolvePageLang(c.value,s.value)),y=O(()=>tt.resolvePageLayout(c.value,a.value)),b={layouts:a,pageData:c,pageComponent:l,pageFrontmatter:d,pageHead:p,pageHeadTitle:u,pageLang:g,pageLayout:y,redirects:Zo,routeLocale:r,routePath:i,routes:It,siteData:Ut,siteLocaleData:s};return e.provide(va,b),Object.defineProperties(e.config.globalProperties,{$frontmatter:{get:()=>d.value},$head:{get:()=>p.value},$headTitle:{get:()=>u.value},$lang:{get:()=>g.value},$page:{get:()=>c.value},$routeLocale:{get:()=>r.value},$site:{get:()=>Ut.value},$siteLocale:{get:()=>s.value},$withBase:{get:()=>La}}),b},ey=([e,n,t=""])=>{const i=Object.entries(n).map(([s,l])=>un(l)?`[${s}=${JSON.stringify(l)}]`:l?`[${s}]`:"").join(""),o=`head > ${e}${i}`;return Array.from(document.querySelectorAll(o)).find(s=>s.innerText===t)??null},ny=([e,n,t])=>{if(!un(e))return null;const i=document.createElement(e);return ga(n)&&Object.entries(n).forEach(([o,a])=>{un(a)?i.setAttribute(o,a):a&&i.setAttribute(o,"")}),un(t)&&i.appendChild(document.createTextNode(t)),i},ty=()=>{const e=fp(),n=wa();let t=[];const i=()=>{e.value.forEach(r=>{const s=ey(r);s&&t.push(s)})},o=()=>{const r=[];return e.value.forEach(s=>{const l=ny(s);l&&r.push(l)}),r},a=()=>{document.documentElement.lang=n.value;const r=o();t.forEach((s,l)=>{const c=r.findIndex(d=>s.isEqualNode(d));c===-1?(s.remove(),delete t[l]):r.splice(c,1)}),r.forEach(s=>document.head.appendChild(s)),t=[...t.filter(s=>!!s),...r]};Kn(bp,a),nn(()=>{i(),Ke(e,a,{immediate:!1})})},iy=Ku,oy=async()=>{var t;const e=iy({name:"Vuepress",setup(){var a;ty();for(const r of Ri)(a=r.setup)==null||a.call(r);const i=Ri.flatMap(({rootComponents:r=[]})=>r.map(s=>K(s))),o=vp();return()=>[K(o.value),i]}}),n=Jv();Qv(e),Xv(e,n,Ri);for(const i of Ri)await((t=i.enhance)==null?void 0:t.call(i,{app:e,router:n,siteData:Ut}));return e.use(n),{app:e,router:n}};oy().then(({app:e,router:n})=>{n.isReady().then(()=>{e.mount("#app")})});export{Pt as _,ie as a,lu as b,te as c,oy as createVueApp,le as d,jn as e,N as o,Ks as r,xe as w};
